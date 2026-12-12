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

    summaryMount.innerHTML = `
      <div class="order-summary">
        <h2 class="order-summary__title">${esc(t("cart.summaryTitle"))}</h2>

        <div class="order-summary__rows">
          <div class="order-summary__row"><span>${esc(t("cart.subtotalCount", { n: summary.count }))}</span><span>${money(summary.subtotal)}</span></div>
          <div class="order-summary__row"><span>${esc(t("cart.shipping"))}</span><span>${state.delivery === "pickup" ? esc(t("cart.pickup")) : shipping ? money(shipping) : esc(t("cart.free"))}</span></div>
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
    return true;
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
        render();
      })
    );
  };

  const init = () => {
    if (!$("[data-cart-items]")) return;

    document.addEventListener("ll:cart", render);
    document.addEventListener("ll:lang", render);

    document.addEventListener("change", (event) => {
      if (event.target.matches('[data-contact-preference]')) {
        state.contact = event.target.value;
      }
    });

    render();
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
