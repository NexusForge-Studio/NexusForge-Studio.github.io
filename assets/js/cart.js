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

  const variants = {
    optionId,

    defaultSelection(product) {
      const selection = {};
      product.options.forEach((group) => {
        selection[group.name] = optionId(group.values[0]);
      });
      return selection;
    },

    key(product, selection) {
      const parts = product.options.map((group) => `${group.name}=${selection[group.name]}`);
      return [product.slug, ...parts].join("|");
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
    const unit = variants.unitPrice(product, selection);
    const optionText = Object.keys(selection)
      .map((name) => `${name}: ${variants.optionLabel(product, name, selection[name])}`)
      .join(" · ");
    return {
      ...item,
      product,
      selection,
      unit,
      lineTotal: unit * item.qty,
      optionText,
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
      if (variants.isSoldOut(product, chosen)) {
        return { ok: false, reason: "sold-out" };
      }

      const key = variants.key(product, chosen);
      const items = read();
      const existing = items.find((item) => item.key === key);

      if (existing) {
        existing.qty = LL.clamp(existing.qty + qty, 1, 99);
      } else {
        items.push({ key, slug: product.slug, options: chosen, qty: LL.clamp(qty, 1, 99) });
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
