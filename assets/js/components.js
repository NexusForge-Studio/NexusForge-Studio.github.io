/* =====================================================
   NexusForge Studio — Reusable markup builders
   ===================================================== */

(function () {
  "use strict";

  const LL = window.LL;
  const esc = LL.escape;

  const money = LL.formatMoney;
  const t = (key, vars) => (LL.i18n ? LL.i18n.t(key, vars) : key);
  const i18n = () => LL.i18n;

  const productCard = (product, options = {}) => {
    const main = product.images[0];
    const alt = product.images[1] || main;
    const title = i18n() ? i18n().title(product) : product.title;
    const compare = product.compareAt
      ? `<span class="price__compare">${money(product.compareAt)}</span>`
      : "";
    const badgeText = i18n() ? i18n().badge(product) : product.badge;
    const badge = badgeText ? `<span class="tag tag--lime">${esc(badgeText)}</span>` : "";
    const sale = product.compareAt
      ? `<span class="tag tag--sale">−${Math.round((1 - product.price / product.compareAt) * 100)}%</span>`
      : "";
    const swatches = product.options
      .find((option) => option.type === "swatch")
      ?.values.slice(0, 4)
      .map((entry) => {
        const label = i18n() ? i18n().optionValueLabel(product, "Colour", entry) : entry.label;
        return `<span class="product-card__dot" style="background:${esc(entry.hex)}" title="${esc(label)}"></span>`;
      })
      .join("");

    return `
      <article class="product-card" data-product-card="${esc(product.slug)}" ${options.reveal !== false ? 'data-reveal="scale"' : ""} ${options.delay ? `style="--reveal-delay:${options.delay}ms"` : ""}>
        <div class="product-card__media">
          <img class="product-card__img product-card__img--main" src="${esc(main.src)}" alt="${esc(i18n() ? i18n().imageAlt(product, 0) : main.alt)}" loading="lazy" decoding="async" width="800" height="1000">
          <img class="product-card__img product-card__img--alt" src="${esc(alt.src)}" alt="" loading="lazy" decoding="async" aria-hidden="true" width="800" height="1000">
          <div class="product-card__badges">${badge}${sale}</div>
          <div class="product-card__quick">
            <button class="btn btn--accent btn--sm" type="button" data-quick-add="${esc(product.slug)}">
              ${esc(t("product.quickAdd", { price: money(product.price) }))}
            </button>
          </div>
          <a class="product-card__link" href="product.html?p=${esc(product.slug)}" aria-label="${esc(t("product.viewAria", { title }))}"></a>
        </div>
        <div class="product-card__body">
          <div class="product-card__kicker">
            <span>${esc(i18n() ? i18n().categoryLabel(product.category) : product.category)}</span>
            ${product.rating ? `<span>${product.rating.toFixed(1)} / 5</span>` : "" }
          </div>
          <div class="product-card__title-row">
            <h3 class="product-card__title">
              <a href="product.html?p=${esc(product.slug)}">${esc(title)}</a>
            </h3>
            <span class="product-card__price price ${product.compareAt ? "price--sale" : ""}">
              ${money(product.price)}${compare}
            </span>
          </div>
          <div class="product-card__footer">
            <div class="product-card__swatches">${swatches}</div>
            <span class="status">${esc(product.stock > 3 ? t("status.madeToOrder") : t("status.lowStock"))}</span>
          </div>
        </div>
      </article>
    `;
  };

  const rating = (product, options = {}) => `
    ${product.rating ? `
    <span class="rating">
      <span class="rating__stars" aria-hidden="true">${LL.stars(product.rating)}</span>
      ${product.rating ? `<span>${product.rating.toFixed(1)}</span>` : ""}
      ${options.hideCount ? "" : `<span class="rating__count">(${product.reviewCount})</span>`}
    </span>
    `: ""}
  `;

  const optionGroups = (product, selection) => {
    return product.options
      .map((group) => {
        const groupLabel = esc(t("option." + group.name));
        const current = group.values.find((entry) => LL.variants.optionId(entry) === selection[group.name]) || group.values[0];
        const currentLabel = i18n() ? i18n().optionValueLabel(product, group.name, current) : current.label;
        const controls =
          group.type === "swatch"
            ? `<div class="swatch-list" role="group" aria-label="${groupLabel}">
                ${group.values
                  .map((entry) => {
                    const id = LL.variants.optionId(entry);
                    const label = i18n() ? i18n().optionValueLabel(product, group.name, entry) : entry.label;
                    return `<button type="button" class="swatch" style="--swatch:${esc(entry.hex)}"
                      data-option="${esc(group.name)}" data-value="${esc(id)}"
                      aria-label="${esc(label)}" title="${esc(label)}"
                      aria-pressed="${id === selection[group.name]}"></button>`;
                  })
                  .join("")}
              </div>`
            : `<div class="option-list" role="group" aria-label="${groupLabel}">
                ${group.values
                  .map((entry) => {
                    const id = LL.variants.optionId(entry);
                    const label = i18n() ? i18n().optionValueLabel(product, group.name, entry) : entry.label;
                    const delta = entry.price ? `<span class="option-pill__delta">+${money(entry.price)}</span>` : "";
                    return `<button type="button" class="option-pill"
                      data-option="${esc(group.name)}" data-value="${esc(id)}"
                      aria-pressed="${id === selection[group.name]}">${esc(label)}${delta}</button>`;
                  })
                  .join("")}
              </div>`;

        return `
          <div class="option-group" data-option-group="${esc(group.name)}">
            <div class="option-group__head">
              <span class="option-group__label">${groupLabel}</span>
              <span class="option-group__value" data-option-value>${esc(currentLabel)}</span>
            </div>
            ${controls}
          </div>
        `;
      })
      .join("");
  };

  const stars = (product) => LL.stars(product.rating);

  const breadcrumbs = (items) => `
    <nav class="breadcrumbs" aria-label="${esc(t("a11y.breadcrumb"))}">
      ${items
        .map((item, index) => {
          const last = index === items.length - 1;
          const sep = index ? '<span class="breadcrumbs__sep" aria-hidden="true">/</span>' : "";
          return last
            ? `${sep}<span aria-current="page">${esc(item.label)}</span>`
            : `${sep}<a href="${esc(item.href)}">${esc(item.label)}</a>`;
        })
        .join("")}
    </nav>
  `;

  LL.components = { productCard, rating, stars, optionGroups, breadcrumbs };
})();
