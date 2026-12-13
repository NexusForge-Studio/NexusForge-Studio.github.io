/* =====================================================
   NexusForge Studio — courier office data builder
   -----------------------------------------------------
   Regenerates the bundled Econt / Speedy office snapshots
   used by the order page (assets/data/couriers/*.js).

   The snapshots are written as plain <script> files that
   register themselves on window.LL.couriers — NOT .json —
   because fetch() of a local file is blocked by the browser
   when the site is opened straight from disk (file://).

   Sources (both public, no API credentials):
     Econt  — POST https://ee.econt.com/services/Nomenclatures/
              NomenclaturesService.getOffices.json  ({})
     Speedy — GET  https://services.speedy.bg/office_locator_widget_v2/
              offices_list.php?lang=bg&countryId=100

   Usage:  node scripts/build-courier-data.js
   ===================================================== */

"use strict";

const fs = require("node:fs/promises");
const path = require("node:path");

const OUT_DIR = path.join(__dirname, "..", "assets", "data", "couriers");

const trim = (value) => String(value || "").replace(/\s+/g, " ").trim();

const stripPrefix = (address, prefix) => {
  const full = trim(address);
  if (!prefix) return full;
  const head = trim(prefix);
  if (head && full.toLowerCase().startsWith(head.toLowerCase())) {
    return full.slice(head.length).replace(/^[\s,–-]+/, "").trim();
  }
  return full;
};

const byName = (a, b) => a.name.localeCompare(b.name, "bg");

/* -----------------------------------------------------
   Econt
   ----------------------------------------------------- */

async function buildEcont() {
  const response = await fetch("https://ee.econt.com/services/Nomenclatures/NomenclaturesService.getOffices.json", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{}",
  });
  if (!response.ok) throw new Error(`Econt request failed: ${response.status}`);
  const payload = await response.json();

  const cities = new Map();

  for (const office of payload.offices || []) {
    const city = office.address && office.address.city;
    if (!city || !city.id) continue;
    if ((city.country && city.country.code3) !== "BGR") continue;

    if (!cities.has(city.id)) {
      cities.set(city.id, {
        id: city.id,
        name: trim(city.name),
        nameEn: trim(city.nameEn) || trim(city.name),
        postCode: trim(city.postCode),
        offices: [],
      });
    }

    const entry = cities.get(city.id);
    const type = office.isAPS ? "aps" : office.isMPS ? "mps" : "office";

    entry.offices.push({
      id: office.code || String(office.id),
      name: trim(office.name),
      nameEn: trim(office.nameEn) || trim(office.name),
      address: stripPrefix(office.address.fullAddress, city.name),
      addressEn: stripPrefix(office.address.fullAddressEn, city.nameEn),
      type,
    });
  }

  const list = [...cities.values()].sort(byName);
  list.forEach((city) => city.offices.sort(byName));

  return {
    carrier: "econt",
    updated: new Date().toISOString().slice(0, 10),
    source: "https://ee.econt.com/services/Nomenclatures/NomenclaturesService.getOffices.json",
    cities: list,
  };
}

/* -----------------------------------------------------
   Speedy
   ----------------------------------------------------- */

const SPEEDY_SMALL_WORDS = new Set(["общ.", "обл.", "с.", "гр.", "кв.", "жк", "к.к.", "до", "на", "при"]);

const titleCase = (value) =>
  trim(value)
    .toLocaleLowerCase("bg")
    .split(" ")
    .map((word, index) => (index > 0 && SPEEDY_SMALL_WORDS.has(word) ? word : word.charAt(0).toLocaleUpperCase("bg") + word.slice(1)))
    .join(" ");

async function buildSpeedy() {
  const response = await fetch(
    "https://services.speedy.bg/office_locator_widget_v2/offices_list.php?lang=bg&countryId=100",
    { headers: { "user-agent": "Mozilla/5.0 (compatible; NexusForgeStudio/1.0)" } }
  );
  if (!response.ok) throw new Error(`Speedy request failed: ${response.status}`);
  const html = await response.text();

  const decode = (value) =>
    value
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">");

  const pattern = /<div tabindex="0" id="(\d+)" class="divOffice"[^>]*><b>([\s\S]*?)<\/b><br><i>Адрес:<\/i> <b>([\s\S]*?)<\/b>/g;
  const rows = [];
  let match;

  while ((match = pattern.exec(html))) {
    rows.push({ id: match[1], name: trim(decode(match[2])), address: trim(decode(match[3])) });
  }

  /* Addresses of the big cities carry no post code, so the fully cased city
     names are collected from the ones that do and reused as the canonical
     spelling everywhere else. */
  const knownCities = new Map();
  for (const row of rows) {
    const withZip = row.address.match(/^(?:гр\.|с\.|к\.к\.)\s*(.+?)\s*\[(\d+)\]/);
    if (withZip) knownCities.set(trim(withZip[1]).toLocaleLowerCase("bg"), { name: trim(withZip[1]), postCode: withZip[2] });
  }

  const cityFromName = (rawName) => {
    const base = rawName
      .replace(/\s*\[\d+\]\s*$/, "")
      .replace(/\s*\((?:АВТОМАТ|АПТ)\)\s*/i, " ")
      .replace(/\s*\(\d+\)\s*$/i, "")
      .replace(/\s+/g, " ")
      .trim();
    const split = base.search(/\s+[-–]\s+/);
    return (split === -1 ? base : base.slice(0, split)).trim();
  };

  const resolveCity = (raw) => {
    const source = trim(raw);
    const key = source.toLocaleLowerCase("bg");
    if (knownCities.has(key)) return knownCities.get(key);

    // Office names occasionally glue a branch description onto the city name
    // ("ВАРНА ЛИДЛ ВЛ. ВАРНЕНЧИК") — fall back to the longest known city it starts with.
    let guess = "";
    for (const knownKey of knownCities.keys()) {
      if (key.startsWith(`${knownKey} `) && knownKey.length > guess.length) guess = knownKey;
    }
    if (guess) return knownCities.get(guess);

    return { name: titleCase(source), postCode: "" };
  };

  const cities = new Map();

  for (const row of rows) {
    const isAps = /АВТОМАТ/i.test(row.name);
    const city = resolveCity(cityFromName(row.name));

    let street = row.address.replace(/^(?:гр\.|с\.|к\.к\.)\s*/i, "").trim();
    if (street.toLocaleLowerCase("bg").startsWith(city.name.toLocaleLowerCase("bg"))) {
      street = street.slice(city.name.length);
    }
    street = street.replace(/^\s*\[\d+\]\s*/, "").replace(/\s+/g, " ").trim();

    const name = row.name
      .replace(/\s*\(АВТОМАТ\)\s*/i, " ")
      .replace(/\s*\[\d+\]\s*$/, "")
      .replace(/\s+/g, " ")
      .trim();

    const key = city.name.toLocaleLowerCase("bg");
    if (!cities.has(key)) {
      cities.set(key, { name: city.name, postCode: city.postCode, offices: [] });
    }

    /* Speedy publishes Bulgarian only — the English fields are dropped and the
       reader falls back to `name` / `address` (see officeLabel in cart-page.js). */
    cities.get(key).offices.push({
      id: row.id,
      name,
      address: street,
      type: isAps ? "aps" : "office",
    });
  }

  const list = [...cities.values()].sort(byName);
  list.forEach((city) => city.offices.sort(byName));

  return {
    carrier: "speedy",
    updated: new Date().toISOString().slice(0, 10),
    source: "https://services.speedy.bg/office_locator_widget_v2/offices_list.php?lang=bg&countryId=100",
    cities: list,
  };
}

/* -----------------------------------------------------
   Run
   ----------------------------------------------------- */

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  for (const [file, builder] of [
    ["econt-offices.js", buildEcont],
    ["speedy-offices.js", buildSpeedy],
  ]) {
    const data = await builder();
    const target = path.join(OUT_DIR, file);
    const json = `${JSON.stringify(data)}\n`;
    const contents = [
      "/* Generated by scripts/build-courier-data.js — do not edit by hand. */",
      "window.LL = window.LL || {};",
      `(window.LL.couriers = window.LL.couriers || {}).${data.carrier} = ${json.trim()};`,
      "",
    ].join("\n");
    await fs.writeFile(target, contents, "utf8");
    const points = data.cities.reduce((total, city) => total + city.offices.length, 0);
    console.log(
      `${file}: ${data.cities.length} cities, ${points} points, ${(Buffer.byteLength(contents, "utf8") / 1024).toFixed(0)} KB`
    );
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
