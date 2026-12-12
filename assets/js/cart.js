/* =====================================================
   NexusForge Studio — Variant helpers + localStorage cart
   ===================================================== */

(function () {
  "use strict";

  const LL = window.LL;
  const KEY = "NexusForge Studio:cart:v1";

  /* Variants --------------------------------------------- */

  const optionId = (entry) => entry.value || entry.label;

  const findValue = (product, optionName, id) => {
    const group = product.options.find((option) => option.name === optionName);
    if (!group) return null;
    return group.values.find((entry) => optionId(entry) === id) || null;
  };

  const normalizePersonalization = (product, personalization) => {
    const fields = Array.isArray(product.personalization) ? product.personalization : [];
    if (!fields.length) return {};
    const source = personalization && typeof personalization === "object" ? personalization : {};
    const out = {};
    fields.forEach((field) => {
      const raw = source[field.id];
      const value = typeof raw === "string" ? raw.trim() : "";
      if (value) out[field.id] = value.slice(0, field.maxLength || 120);
    });
    return out;
  };

  const personalizationKey = (product, personalization) => {
    const fields = Array.isArray(product.personalization) ? product.personalization : [];
    if (!fields.length) return "";
    const normalized = normalizePersonalization(product, personalization);
    return fields.map((field) => `${field.id}=${normalized[field.id] || ""}`).join("|");
  };

  const personalizationMissing = (product, personalization) => {
    const fields = Array.isArray(product.personalization) ? product.personalization : [];
    const normalized = normalizePersonalization(product, personalization);
    return fields.filter((field) => field.required && !normalized[field.id]).map((field) => field.id);
  };

  const variants = {
    optionId,
    normalizePersonalization,
    personalizationMissing,

    defaultSelection(product) {
      const selection = {};
      product.options.forEach((group) => {
        selection[group.name] = optionId(group.values[0]);
      });
      return selection;
    },

    key(product, selection, personalization) {
      const parts = product.options.map((group) => `${group.name}=${selection[group.name]}`);
      const pKey = personalizationKey(product, personalization);
      return [product.slug, ...parts, pKey].filter(Boolean).join("|");
    },

    unitPrice(product, selection) {
      let price = product.price;
      product.options.forEach((group) => {
        const entry = findValue(product, group.name, selection[group.name]);
        if (entry && entry.price) price += entry.price;
      });
      return price;
    },

    optionLabel(product, optionName, id) {
      const entry = findValue(product, optionName, id);
      return entry ? entry.label : id;
    },

    isSoldOut(product, selection) {
      const tokens = Object.keys(selection).map((name) => {
        const entry = findValue(product, name, selection[name]);
        return [String(selection[name]), entry ? entry.label : "", entry && entry.value ? entry.value : ""]
          .filter(Boolean)
          .map((token) => token.toLowerCase());
      });

      return (product.soldOut || []).some((combo) => {
        if (combo.length !== tokens.length) return false;
        return combo.every((raw, index) => tokens[index].some((token) => token === raw.toLowerCase()));
      });
    },
  };

  LL.variants = variants;

  /* Cart ------------------------------------------------- */

  const read = () => {
    const items = LL.storage.get(KEY, []);
    return Array.isArray(items) ? items : [];
  };

  const write = (items) => {
    LL.storage.set(KEY, items);
    emit();
  };

  const emit = () => {
    document.dispatchEvent(new CustomEvent("ll:cart", { detail: cart.summary() }));
  };

  const enrich = (item) => {
    const product = window.PRODUCT_MAP ? window.PRODUCT_MAP[item.slug] : null;
    if (!product) return null;
    const selection = item.options || variants.defaultSelection(product);
    const personalization = normalizePersonalization(product, item.personalization);
    const unit = variants.unitPrice(product, selection);
    const optionParts = Object.keys(selection)
      .map((name) => `${name}: ${variants.optionLabel(product, name, selection[name])}`);
    const i18n = LL.i18n;
    const personalizationParts = (product.personalization || [])
      .map((field) => {
        const value = personalization[field.id];
        if (!value) return null;
        const label = i18n ? i18n.t(`product.personalization.${field.id}`) : field.label || field.id;
        return `${label}: ${value}`;
      })
      .filter(Boolean);
    const optionText = optionParts.join("\n");
    const detailText = optionParts.concat(personalizationParts).join("\n");
    return {
      ...item,
      product,
      selection,
      personalization,
      unit,
      lineTotal: unit * item.qty,
      optionText,
      personalizationParts,
      detailText,
    };
  };

  const cart = {
    items() {
      return read();
    },

    detailed() {
      return read().map(enrich).filter(Boolean);
    },

    count() {
      return read().reduce((total, item) => total + item.qty, 0);
    },

    subtotal() {
      return cart.detailed().reduce((total, item) => total + item.lineTotal, 0);
    },

    shipping(subtotal) {
      const site = window.SITE || {};
      const value = subtotal === undefined ? cart.subtotal() : subtotal;
      if (!value) return 0;
      if (value >= (site.freeShippingThreshold || 0)) return 0;
      return site.shippingFlat || 0;
    },

    total() {
      const subtotal = cart.subtotal();
      return subtotal + cart.shipping(subtotal);
    },

    summary() {
      const subtotal = cart.subtotal();
      return {
        items: cart.detailed(),
        count: cart.count(),
        subtotal,
        shipping: cart.shipping(subtotal),
        total: subtotal + cart.shipping(subtotal),
        freeThreshold: (window.SITE || {}).freeShippingThreshold || 0,
      };
    },

    add(product, selection, qty = 1, options = {}) {
      const chosen = selection || variants.defaultSelection(product);
      const personalization = normalizePersonalization(product, options.personalization);
      const missing = personalizationMissing(product, personalization);
      if (missing.length) {
        return { ok: false, reason: "missing-personalization", missing };
      }
      if (variants.isSoldOut(product, chosen)) {
        return { ok: false, reason: "sold-out" };
      }

      const key = variants.key(product, chosen, personalization);
      const items = read();
      const existing = items.find((item) => item.key === key);

      if (existing) {
        existing.qty = LL.clamp(existing.qty + qty, 1, 99);
      } else {
        const line = { key, slug: product.slug, options: chosen, qty: LL.clamp(qty, 1, 99) };
        if (Object.keys(personalization).length) line.personalization = personalization;
        items.push(line);
      }

      write(items);
      if (!options.silent) {
        document.dispatchEvent(new CustomEvent("ll:cart-add", { detail: { product, qty } }));
      }
      return { ok: true, key };
    },

    setQty(key, qty) {
      const items = read();
      const item = items.find((entry) => entry.key === key);
      if (!item) return;
      item.qty = LL.clamp(Number(qty) || 1, 1, 99);
      write(items);
    },

    remove(key) {
      write(read().filter((item) => item.key !== key));
    },

    clear() {
      write([]);
    },
  };

  LL.cart = cart;

  window.addEventListener("storage", (event) => {
    if (event.key === KEY) emit();
  });
})();
