/* =====================================================
   NexusForge Studio — Order request page
   ===================================================== */

(function () {
  "use strict";

  const LL = window.LL;
  const $ = LL.$;
  const $$ = LL.$$;
  const esc = LL.escape;
  const money = LL.formatMoney;
  const icon = LL.icon;
  const site = window.SITE;
  const t = (key, vars) => (LL.i18n ? LL.i18n.t(key, vars) : key);

  const state = {
    delivery: "ship",
    contact: "email",
  };

  /* Courier + office selection --------------------------- */

  const COURIER_SOURCES = {
    econt: "assets/data/couriers/econt-offices.js",
    speedy: "assets/data/couriers/speedy-offices.js",
  };

  const courierState = { courier: "", city: -1, office: -1 };
  const courierLoads = {};

  /* Office data registered by the bundled snapshots (see loadCourierData). */
  const courierDataFor = (key) =>
    (key && window.LL && window.LL.couriers && window.LL.couriers[key]) || null;

  const courierBlock = () => $("[data-courier]");
  const carrierSelect = () => $("[data-courier-select]");
  const officesBlock = () => $("[data-courier-offices]");
  const citySelect = () => $("[data-courier-city]");
  const officeSelect = () => $("[data-courier-office]");
  const courierError = () => $("[data-courier-error]");
  const lang = () => (LL.i18n ? LL.i18n.getLang() : "en");

  const reveal = (node, open) => {
    if (!node) return;
    node.classList.toggle("is-open", open);
    node.inert = !open;
  };

  const setCourierError = (message) => {
    const node = courierError();
    if (!node) return;
    node.textContent = message || "";
    node.hidden = !message;
  };

  const courierCarrierName = (key) =>
    key === "econt" ? t("cart.courier.econt") : key === "speedy" ? t("cart.courier.speedy") : "";

  const activeCity = () => {
    const data = courierDataFor(courierState.courier);
    if (!data || courierState.city < 0) return null;
    return data.cities[courierState.city] || null;
  };

  const activeOffice = () => {
    const city = activeCity();
    if (!city || courierState.office < 0) return null;
    return city.offices[courierState.office] || null;
  };

  const cityLabel = (city) => (lang() === "bg" ? city.name : city.nameEn || city.name);

  const officeLabel = (office) => {
    const name = lang() === "bg" ? office.name : office.nameEn || office.name;
    const address = lang() === "bg" ? office.address : office.addressEn || office.address;
    const suffix =
      office.type === "aps" ? t("cart.courier.typeAps") : office.type === "mps" ? t("cart.courier.typeMps") : "";
    return [name, address, suffix].filter(Boolean).join(" · ");
  };

  const officeText = (city, office) => {
    const name = lang() === "bg" ? office.name : office.nameEn || office.name;
    const address = lang() === "bg" ? office.address : office.addressEn || office.address;
    const parts = [name, cityLabel(city)];
    if (address) parts.push(address);
    return `${parts.join(", ")} (${t("cart.courier.officeNumber", { code: office.id })})`;
  };

  const fillCities = () => {
    const select = citySelect();
    if (!select) return;
    if (!courierState.courier) {
      select.innerHTML = `<option value="">${esc(t("cart.courier.cityPlaceholder"))}</option>`;
      select.disabled = true;
      select.value = "";
      return;
    }
    const data = courierDataFor(courierState.courier);
    if (!data) {
      select.innerHTML = `<option value="">${esc(t("cart.courier.loading"))}</option>`;
      select.disabled = true;
      return;
    }
    select.innerHTML = [
      `<option value="">${esc(t("cart.courier.cityPlaceholder"))}</option>`,
      ...data.cities.map((city, index) => `<option value="${index}">${esc(cityLabel(city))}</option>`),
    ].join("");
    select.disabled = false;
    select.value = courierState.city >= 0 ? String(courierState.city) : "";
  };

  const fillOffices = () => {
    const select = officeSelect();
    if (!select) return;
    const city = activeCity();
    if (!city) {
      select.innerHTML = `<option value="">${esc(t("cart.courier.officePlaceholder"))}</option>`;
      select.disabled = true;
      select.value = "";
      return;
    }
    select.innerHTML = [
      `<option value="">${esc(t("cart.courier.officePlaceholder"))}</option>`,
      ...city.offices.map((office, index) => `<option value="${index}">${esc(officeLabel(office))}</option>`),
    ].join("");
    select.disabled = false;
    select.value = courierState.office >= 0 ? String(courierState.office) : "";
  };

  const resetCourierSelects = () => {
    const city = citySelect();
    const office = officeSelect();
    if (city) {
      city.innerHTML = `<option value="">${esc(t("cart.courier.cityPlaceholder"))}</option>`;
      city.disabled = true;
    }
    if (office) {
      office.innerHTML = `<option value="">${esc(t("cart.courier.officePlaceholder"))}</option>`;
      office.disabled = true;
    }
  };

  const syncCourier = () => {
    const open = state.delivery === "ship";
    reveal(courierBlock(), open);
    reveal(officesBlock(), open && Boolean(courierState.courier));
    if (!open) setCourierError("");
  };

  /* The office snapshots are <script> files, not JSON: fetch() of a local file
     is blocked when the site is opened from disk (file://), while a script tag
     works in both cases. Each file registers itself on window.LL.couriers. */
  const loadCourierData = (key) => {
    const cached = courierDataFor(key);
    if (cached) return Promise.resolve(cached);
    if (!courierLoads[key]) {
      courierLoads[key] = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = COURIER_SOURCES[key];
        script.async = true;
        script.onload = () => {
          delete courierLoads[key];
          const data = window.LL && window.LL.couriers && window.LL.couriers[key];
          if (data) resolve(data);
          else reject(new Error(`Courier data ${key}: script loaded without data`));
        };
        script.onerror = () => {
          delete courierLoads[key];
          reject(new Error(`Courier data ${key}: could not load ${COURIER_SOURCES[key]}`));
        };
        document.head.appendChild(script);
      });
    }
    return courierLoads[key];
  };

  const onCarrierChange = async () => {
    const select = carrierSelect();
    if (!select) return;
    courierState.courier = select.value;
    courierState.city = -1;
    courierState.office = -1;
    setCourierError("");
    reveal(officesBlock(), Boolean(courierState.courier));
    render();
    if (!courierState.courier) {
      resetCourierSelects();
      return;
    }

    fillCities();
    fillOffices();

    try {
      await loadCourierData(courierState.courier);
      if (select.value !== courierState.courier) return;
      fillCities();
      fillOffices();
      const city = citySelect();
      if (city) city.focus({ preventScroll: true });
    } catch (error) {
      setCourierError(t("cart.courier.loadError"));
      resetCourierSelects();
    }
  };

  const onCityChange = () => {
    const select = citySelect();
    if (!select) return;
    courierState.city = select.value === "" ? -1 : Number(select.value);
    courierState.office = -1;
    setCourierError("");
    fillOffices();
    render();
    const office = officeSelect();
    if (office && courierState.city >= 0) office.focus({ preventScroll: true });
  };

  const onOfficeChange = () => {
    const select = officeSelect();
    if (!select) return;
    courierState.office = select.value === "" ? -1 : Number(select.value);
    setCourierError("");
    render();
  };

  const validateCourier = () => {
    if (state.delivery !== "ship") return true;
    if (courierState.courier && courierState.city >= 0 && courierState.office >= 0) {
      setCourierError("");
      return true;
    }
    setCourierError(t("cart.courier.required"));
    const target = !courierState.courier ? carrierSelect() : courierState.city < 0 ? citySelect() : officeSelect();
    if (target) target.focus();
    return false;
  };

  const lineHTML = (item) => {
    const title = LL.i18n ? LL.i18n.title(item.product) : item.product.title;
    return `
    <article class="order-line" data-order-line="${esc(item.key)}">
      <a class="order-line__media" href="product.html?p=${esc(item.slug)}">
        <img src="${esc(item.product.images[0].src)}" alt="${esc(title)}" width="400" height="500" loading="lazy">
      </a>
      <div class="order-line__info">
        <div class="order-line__head">
          <div>
            <h3 class="order-line__title"><a href="product.html?p=${esc(item.slug)}">${esc(title)}</a></h3>
            <p class="order-line__options">${(item.detailText || item.optionText || "").split("\n").map(esc).join("<br>")}</p>
          </div>
          <button class="order-line__remove" type="button" data-cart-remove="${esc(item.key)}">${esc(t("cart.remove"))}</button>
        </div>
        <div class="order-line__foot">
          <div class="qty qty--sm">
            <button class="qty__btn" type="button" data-cart-step="-1" data-key="${esc(item.key)}" aria-label="${esc(t("drawer.decrease"))}">${icon("minus")}</button>
            <input class="qty__value" type="number" min="1" max="99" value="${item.qty}" data-cart-qty="${esc(item.key)}" aria-label="${esc(t("drawer.qtyAria", { title }))}">
            <button class="qty__btn" type="button" data-cart-step="1" data-key="${esc(item.key)}" aria-label="${esc(t("drawer.increase"))}">${icon("plus")}</button>
          </div>
          <div class="order-line__prices">
            <span class="order-line__unit">${esc(t("cart.each", { price: money(item.unit) }))}</span>
            <span class="order-line__total">${money(item.lineTotal)}</span>
          </div>
        </div>
      </div>
    </article>
  `;
  };

  const render = () => {
    const summary = LL.cart.summary();
    const itemsMount = $("[data-cart-items]");
    const summaryMount = $("[data-cart-summary]");
    const emptyMount = $("[data-cart-empty]");
    const content = $("[data-cart-content]");
    if (!itemsMount || !summaryMount) return;

    const empty = summary.items.length === 0;
    if (content) content.hidden = empty;
    if (emptyMount) emptyMount.hidden = !empty;
    if (empty) {
      itemsMount.innerHTML = "";
      summaryMount.innerHTML = "";
      return;
    }

    itemsMount.innerHTML = summary.items.map(lineHTML).join("");

    const shipping = state.delivery === "pickup" ? 0 : summary.shipping;
    const total = summary.subtotal + shipping;
    const remaining = Math.max(summary.freeThreshold - summary.subtotal, 0);
    const city = activeCity();
    const office = activeOffice();
    const courierRows =
      state.delivery === "ship" && courierState.courier
        ? `<div class="order-summary__row"><span>${esc(t("cart.orderCourier"))}</span><span>${esc(courierCarrierName(courierState.courier))}</span></div>` +
          (city && office
            ? `<div class="order-summary__row"><span>${esc(t("cart.orderOffice"))}</span><span class="order-summary__office">${esc(
                `${cityLabel(city)} · ${officeLabel(office)}`
              )}</span></div>`
            : "")
        : "";

    summaryMount.innerHTML = `
      <div class="order-summary">
        <h2 class="order-summary__title">${esc(t("cart.summaryTitle"))}</h2>

        <div class="order-summary__rows">
          <div class="order-summary__row"><span>${esc(t("cart.subtotalCount", { n: summary.count }))}</span><span>${money(summary.subtotal)}</span></div>
          <div class="order-summary__row"><span>${esc(t("cart.shipping"))}</span><span>${state.delivery === "pickup" ? esc(t("cart.pickup")) : shipping ? money(shipping) : esc(t("cart.free"))}</span></div>
          ${courierRows}
        </div>

        ${
          state.delivery === "ship" && remaining > 0
            ? `<p class="order-summary__hint">${esc(t("cart.hint", { amount: money(remaining) }))}</p>`
            : ""
        }

        <div class="order-summary__total">
          <span>${esc(t("cart.total"))}</span>
          <strong>${money(total)}</strong>
        </div>

        <fieldset class="order-choice">
          <legend>${esc(t("cart.delivery"))}</legend>
          <label class="choice">
            <input type="radio" name="delivery" value="ship" ${state.delivery === "ship" ? "checked" : ""}>
            <span class="choice__text"><strong>${esc(t("cart.shipToMe"))}</strong><small>${shipping ? money(shipping) : esc(t("cart.free"))} · ${esc(site.leadTime)}</small></span>
          </label>
          <label class="choice">
            <input type="radio" name="delivery" value="pickup" ${state.delivery === "pickup" ? "checked" : ""}>
            <span class="choice__text"><strong>${esc(t("cart.studioPickup"))}</strong><small>${esc(t("cart.pickupNote"))}</small></span>
          </label>
        </fieldset>

        <div class="order-summary__actions">
          <button class="btn btn--accent btn--block" type="button" data-send-email>${icon("mail")} ${esc(t("cart.sendEmail"))}</button>
          <button class="btn btn--ghost btn--block" type="button" data-send-whatsapp>${icon("whatsapp")} ${esc(t("cart.sendWhatsapp"))}</button>
          <button class="btn btn--ghost btn--block" type="button" data-send-viber>${icon("viber")} ${esc(t("cart.sendViber"))}</button>
          <button class="btn btn--ghost btn--sm btn--block" type="button" data-copy-order>${esc(t("cart.copy"))}</button>
        </div>

        <p class="order-summary__note">${esc(t("cart.note"))}</p>

        <button class="order-summary__clear" type="button" data-clear-cart>${esc(t("cart.clear"))}</button>
      </div>
    `;

    bindSummary();
  };

  const orderText = () => {
    const summary = LL.cart.summary();
    const form = $("[data-order-form]");
    const data = form ? new FormData(form) : new FormData();
    const shipping = state.delivery === "pickup" ? 0 : summary.shipping;
    const total = summary.subtotal + shipping;

    const lines = [];
    summary.items.forEach((item) => {
      const title = LL.i18n ? LL.i18n.title(item.product) : item.product.title;
      lines.push(`- ${title} x ${item.qty} - ${money(item.lineTotal)}`);
      (item.detailText || item.optionText || "").split("\n").filter(Boolean).forEach((part) => {
        lines.push(`  ${part}`);
      });
    });

    const details = [];
    if (data.get("name")) details.push(`${t("cart.orderName")}: ${data.get("name")}`);
    if (data.get("email")) details.push(`${t("cart.orderEmail")}: ${data.get("email")}`);
    if (data.get("phone")) details.push(`${t("cart.orderPhone")}: ${data.get("phone")}`);
    details.push(`${t("cart.orderDelivery")}: ${state.delivery === "pickup" ? t("cart.orderPickup") : t("cart.orderShip")}`);
    if (state.delivery === "ship" && courierState.courier) {
      details.push(`${t("cart.orderCourier")}: ${courierCarrierName(courierState.courier)}`);
      const city = activeCity();
      const office = activeOffice();
      if (city && office) details.push(`${t("cart.orderOffice")}: ${officeText(city, office)}`);
    }
    details.push(`${t("cart.orderReply")}: ${state.contact === "whatsapp" ? "WhatsApp" : "Email"}`);
    if (data.get("notes")) details.push(`${t("cart.orderNotes")}: ${data.get("notes")}`);

    return [
      t("cart.orderIntro"),
      "",
      ...lines,
      "",
      `${t("cart.orderSubtotal")}: ${money(summary.subtotal)}`,
      `${t("cart.orderShipping")}: ${state.delivery === "pickup" ? t("cart.pickup") : shipping ? money(shipping) : t("cart.free")}`,
      `${t("cart.orderTotal")}: ${money(total)}`,
      "",
      ...details,
      "",
      t("cart.orderSent", { brand: site.brand }),
    ].join("\n");
  };

  const encodeViberText = (str) => {
  return encodeURIComponent(str).replace(/[!'()*]/g, function(c) {
    return '%' + c.charCodeAt(0).toString(16).toUpperCase();
  });
}

  const mailtoHref = () => {
    const subject = `${t("cart.orderSubject")} — ${site.brand}`;
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(orderText())}`;
  };

  const whatsappHref = () => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(orderText())}`;
  const viberHref = () => `https://viber.me/${site.viber}?draft=${encodeViberText(orderText())}`;

  const validate = () => {
    const form = $("[data-order-form]");
    if (!form) return true;
    if (!form.checkValidity()) {
      form.reportValidity();
      return false;
    }
    return validateCourier();
  };

  const bindSummary = () => {
    $$("[data-send-email]").forEach((button) =>
      button.addEventListener("click", () => {
        if (!validate()) return;
        window.location.href = mailtoHref();
        LL.ui.toast(t("cart.toastEmail"));
      })
    );

    $$("[data-send-whatsapp]").forEach((button) =>
      button.addEventListener("click", () => {
        if (!validate()) return;
        window.open(whatsappHref(), "_blank", "noopener");
        LL.ui.toast(t("cart.toastWhatsapp"));
      })
    );

    $$("[data-send-viber]").forEach((button) =>
      button.addEventListener("click", () => {
        if (!validate()) return;
        window.open(viberHref(), "_blank", "noopener");
        LL.ui.toast(t("cart.toastViber"));
      })
    );

    $$("[data-copy-order]").forEach((button) =>
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(orderText());
          LL.ui.toast(t("cart.toastCopied"));
        } catch (error) {
          LL.ui.toast(t("cart.toastCopyFail"));
        }
      })
    );

    $$("[data-clear-cart]").forEach((button) =>
      button.addEventListener("click", () => {
        LL.cart.clear();
        LL.ui.toast(t("cart.toastCleared"));
      })
    );

    $$('input[name="delivery"]').forEach((input) =>
      input.addEventListener("change", () => {
        state.delivery = input.value;
        syncCourier();
        render();
      })
    );
  };

  const bindCourier = () => {
    const carrier = carrierSelect();
    if (carrier) {
      carrier.addEventListener("change", onCarrierChange);
      /* Warm both lists the moment the customer reaches for the courier field —
         by the time they pick, the city list is usually already parsed. */
      let warmed = false;
      const warm = () => {
        if (warmed) return;
        warmed = true;
        Object.keys(COURIER_SOURCES).forEach((key) => loadCourierData(key).catch(() => {}));
      };
      carrier.addEventListener("focus", warm);
      carrier.addEventListener("pointerdown", warm);
    }
    const city = citySelect();
    if (city) city.addEventListener("change", onCityChange);
    const office = officeSelect();
    if (office) office.addEventListener("change", onOfficeChange);
    syncCourier();
    fillCities();
    fillOffices();
  };

  const init = () => {
    if (!$("[data-cart-items]")) return;

    document.addEventListener("ll:cart", render);
    document.addEventListener("ll:lang", () => {
      render();
      fillCities();
      fillOffices();
      const error = courierError();
      if (error && !error.hidden) setCourierError(t("cart.courier.required"));
    });

    document.addEventListener("change", (event) => {
      if (event.target.matches('[data-contact-preference]')) {
        state.contact = event.target.value;
      }
    });

    bindCourier();
    render();
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
