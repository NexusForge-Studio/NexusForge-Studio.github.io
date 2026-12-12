/* =====================================================
   NexusForge Studio — Dynamic product page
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
  const i18n = () => LL.i18n;
  const titleOf = (product) => (i18n() ? i18n().title(product) : product.title);
  const shortOf = (product) => (i18n() ? i18n().short(product) : product.short);
  const badgeOf = (product) => (i18n() ? i18n().badge(product) : product.badge);
  const descriptionOf = (product) => (i18n() ? i18n().description(product) : product.description);
  const highlightsOf = (product) => (i18n() ? i18n().highlights(product) : product.highlights);
  const specsOf = (product) => (i18n() ? i18n().specs(product) : product.specs);
  const careOf = (product) => (i18n() ? i18n().care(product) : product.care);
  const reviewsOf = (product) => (i18n() ? i18n().reviews(product) : product.reviews);
  const categoryOf = (product) => (i18n() ? i18n().categoryLabel(product.category) : product.category);
  const imageAlt = (product, index) =>
    i18n() ? i18n().imageAlt(product, index) : product.images[index] ? product.images[index].alt : "";

  const productFromUrl = () => {
    const slug = LL.param("p");
    if (slug && window.PRODUCT_MAP[slug]) return window.PRODUCT_MAP[slug];
    return null;
  };

  const notFound = () => `
    <div class="container section">
      <div class="empty-state">
        <span class="empty-state__icon">${icon("box")}</span>
        <h1 class="h3">${esc(t("product.notFoundTitle"))}</h1>
        <p>${esc(t("product.notFoundBody"))}</p>
        <a class="btn btn--accent" href="shop.html">${esc(t("product.notFoundBrowse"))} ${icon("arrowRight")}</a>
      </div>
    </div>
  `;

  const galleryHTML = (product) => {
    const badge = badgeOf(product);
    return `
    <div class="pdp-gallery" data-gallery>
      <div class="pdp-gallery__main">
        <img class="pdp-gallery__img" src="${esc(product.images[0].src)}" alt="${esc(imageAlt(product, 0))}" width="800" height="1000" data-gallery-main>
        <div class="pdp-gallery__badges">
          ${badge ? `<span class="tag tag--lime">${esc(badge)}</span>` : ""}
          ${product.compareAt ? `<span class="tag tag--sale">${esc(t("product.save", { amount: money(product.compareAt - product.price) }))}</span>` : ""}
        </div>
        <button class="pdp-gallery__zoom" type="button" data-lightbox-open aria-label="${esc(t("product.openLargerAria"))}">
          ${icon("search")}<span>${esc(t("product.viewLarger"))}</span>
        </button>
      </div>
      <div class="pdp-gallery__thumbs" role="group" aria-label="${esc(t("product.thumbsAria"))}">
        ${product.images
          .map(
            (image, index) => `
            <button class="pdp-gallery__thumb${index === 0 ? " is-active" : ""}" type="button" data-gallery-thumb="${index}" aria-label="${esc(t("product.thumbAria", { n: index + 1 }))}" aria-pressed="${index === 0}">
              <img src="${esc(image.src)}" alt="" loading="lazy" width="200" height="250">
            </button>`
          )
          .join("")}
      </div>
    </div>
  `;
  };

  const trustHTML = () => `
    <div class="pdp-assurance">
      <span>${icon("truck")} ${esc(t("product.trustFree"))}</span>
      <span>${icon("rotate")} ${esc(t("product.trustReturns"))}</span>
      <span>${icon("layers")} ${esc(t("product.trustLead"))}</span>
    </div>
  `;

  const accordionHTML = (product) => `
    <div class="accordion pdp-accordion" data-single="false">
      <div class="accordion__item" data-open>
        <button class="accordion__trigger" type="button" data-accordion-trigger aria-expanded="true">
          ${esc(t("product.details"))}
          <span class="accordion__icon" aria-hidden="true"></span>
        </button>
        <div class="accordion__panel">
          <div class="accordion__panel-inner">
            <div class="accordion__content">
              ${descriptionOf(product).map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
              <ul>${highlightsOf(product).map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
            </div>
          </div>
        </div>
      </div>

      <div class="accordion__item">
        <button class="accordion__trigger" type="button" data-accordion-trigger aria-expanded="false">
          ${esc(t("product.specs"))}
          <span class="accordion__icon" aria-hidden="true"></span>
        </button>
        <div class="accordion__panel">
          <div class="accordion__panel-inner">
            <div class="accordion__content">
              <dl class="spec-list">
                ${specsOf(product).map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("")}
              </dl>
              <p>${esc(careOf(product))}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="accordion__item" id="shipping">
        <button class="accordion__trigger" type="button" data-accordion-trigger aria-expanded="false">
          ${esc(t("product.shippingTitle"))}
          <span class="accordion__icon" aria-hidden="true"></span>
        </button>
        <div class="accordion__panel">
          <div class="accordion__panel-inner">
            <div class="accordion__content">
              <p>${esc(t("product.shippingBody"))}</p>
              <ul>
                <li>${esc(t("product.shippingBullet1"))}</li>
                <li>${esc(t("product.shippingBullet2"))}</li>
                <li>${esc(t("product.shippingBullet3"))}</li>
                <li>${esc(t("product.shippingBullet4"))}</li>
              </ul>
              <p>${esc(t("product.shippingNote"))}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const personalizationHTML = (product) => {
    const fields = Array.isArray(product.personalization) ? product.personalization : [];
    if (!fields.length) return "";
    return `
      <div class="pdp-personalization" data-pdp-personalization>
        <div class="pdp-personalization__head">
          <p class="pdp-personalization__title">${esc(t("product.personalizationTitle"))}</p>
          <p class="pdp-personalization__hint">${esc(t("product.personalizationHint"))}</p>
        </div>
        <div class="pdp-personalization__fields">
          ${fields
            .map((field) => {
              const id = `pdp-${field.id}`;
              const label = t(`product.personalization.${field.id}`);
              const placeholder = t(`product.personalization.${field.id}Placeholder`);
              const type = field.type || "text";
              const autocomplete = field.autocomplete ? ` autocomplete="${esc(field.autocomplete)}"` : "";
              const inputMode = field.inputMode ? ` inputmode="${esc(field.inputMode)}"` : "";
              const pattern = field.pattern ? ` data-pattern="${esc(field.pattern)}"` : "";
              const maxLength = field.maxLength ? Number(field.maxLength) : 0;
              const maxAttr = maxLength ? ` data-maxlength="${maxLength}"` : "";
              const required = field.required ? " required" : "";
              const counter = maxLength
                ? `<span class="field__counter" data-pdp-personalization-count="${esc(field.id)}">(0 / ${maxLength})</span>`
                : "";
              return `
                <label class="field" for="${esc(id)}">
                  <span class="field__label-row">
                    <span class="field__label">${esc(label)}</span>
                    ${counter}
                  </span>
                  <input class="input" id="${esc(id)}" name="${esc(field.id)}" type="${esc(type)}" data-pdp-personalization-field="${esc(field.id)}" placeholder="${esc(placeholder)}"${maxAttr}${autocomplete}${inputMode}${pattern}${required}>
                  <span class="field__error" data-pdp-personalization-error="${esc(field.id)}" aria-live="polite"></span>
                </label>`;
            })
            .join("")}
        </div>
      </div>
    `;
  };

  const infoHTML = (product, selection) => {
    const unit = LL.variants.unitPrice(product, selection);
    const compare =
      product.compareAt && product.compareAt > unit ? `<span class="price__compare">${money(product.compareAt)}</span>` : "";
    const index = window.PRODUCTS.indexOf(product) + 1;

    return `
      <div class="pdp-info">
        <div class="pdp-info__kicker">
          <span class="tag tag--outline">${esc(categoryOf(product))}</span>
          <span class="pdp-info__sku">LL–${String(index).padStart(2, "0")}</span>
        </div>

        <h1 class="pdp-info__title">${esc(titleOf(product))}</h1>
        ${LL.components.rating(product)}

        <p class="pdp-info__short">${esc(shortOf(product))}</p>

        <div class="pdp-info__price price" data-pdp-price>
          <span class="price__current" data-pdp-price-value>${money(unit)}</span>
          ${compare}
        </div>

        <div class="pdp-info__options" data-pdp-options>
          ${LL.components.optionGroups(product, selection)}
        </div>

        ${personalizationHTML(product)}

        <div class="pdp-info__buy">
          <div class="qty">
            <button class="qty__btn" type="button" data-pdp-step="-1" aria-label="${esc(t("product.decrease"))}">${icon("minus")}</button>
            <input class="qty__value" type="number" min="1" max="99" value="1" inputmode="numeric" data-pdp-qty aria-label="${esc(t("product.qtyAria"))}">
            <button class="qty__btn" type="button" data-pdp-step="1" aria-label="${esc(t("product.increase"))}">${icon("plus")}</button>
          </div>
          <button class="btn btn--accent btn--lg pdp-info__add" type="button" data-pdp-add>
            ${esc(t("product.addToCart", { price: "" })).trim()}<span data-pdp-add-price>${money(unit)}</span>
          </button>
        </div>

        <div class="pdp-info__status">
          <span class="status" data-pdp-status>${esc(t("product.inStockStatus"))}</span>
          <span class="pdp-info__lead">${esc(site.leadTime)}</span>
        </div>

        <ul class="check-list pdp-info__highlights">
          ${highlightsOf(product).slice(0, 3).map((item) => `<li>${icon("check")}${esc(item)}</li>`).join("")}
        </ul>

        ${trustHTML()}
        ${accordionHTML(product)}
      </div>
    `;
  };

  const relatedHTML = (product) => {
    const related = (product.related || [])
      .map((slug) => window.PRODUCT_MAP[slug])
      .filter(Boolean)
      .slice(0, 3);
    if (!related.length) return "";
    return `
      <section class="section section--tight pdp-related">
        <div class="container">
          <div class="section-head">
            <div class="section-head__copy">
              <span class="eyebrow"><span class="eyebrow__dot"></span>${esc(t("product.fromShelf"))}</span>
              <h2 class="h3">${esc(t("product.pairs"))}</h2>
            </div>
            <div class="section-head__aside">
              <a class="link-arrow" href="shop.html?category=${encodeURIComponent(product.category)}">${esc(t("product.allCategory", { category: categoryOf(product) }))} ${icon("arrowUpRight")}</a>
            </div>
          </div>
          <div class="product-grid product-grid--3">
            ${related.map((item, index) => LL.components.productCard(item, { delay: index * 70 })).join("")}
          </div>
        </div>
      </section>
    `;
  };

  const reviewsHTML = (product) => {
    const reviews = reviewsOf(product) || [];
    if (!reviews.length) return "";
    const count = product.reviewCount || reviews.length;
    return `
      <section class="section section--tight pdp-reviews">
        <div class="container">
          <div class="section-head">
            <div class="section-head__copy">
              <span class="eyebrow"><span class="eyebrow__dot"></span>${esc(t("product.fieldNotes"))}</span>
              <h2 class="h3">${esc(t("product.whatPeople"))}</h2>
            </div>
            <div class="section-head__aside">
              ${LL.components.rating(product, { hideCount: true })}
              <span class="pdp-reviews__based">${esc(t("product.basedOn", { n: count }))}</span>
            </div>
          </div>
          <div class="review-grid">
            ${reviews
              .map(
                (review, index) => `
                <article class="review-card" data-reveal="scale" style="--reveal-delay:${index * 80}ms">
                  <div class="review-card__stars" aria-label="${esc(t("product.reviewStarsAria", { n: review.rating }))}">${LL.stars(review.rating)}</div>
                  <h3 class="review-card__title">${esc(review.title)}</h3>
                  <p class="review-card__body">${esc(review.body)}</p>
                  <div class="review-card__meta">
                    <span>${esc(review.name)}</span>
                    <span>${esc(review.date)}</span>
                    <span class="review-card__verified">${icon("check")} ${esc(t("product.verified"))}</span>
                  </div>
                </article>`
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  };

  const jsonLd = (product) =>
    JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      name: titleOf(product),
      description: shortOf(product),
      image: [new URL(product.images[0].src, window.location.href).href],
      brand: { "@type": "Brand", name: site.brand },
      offers: {
        "@type": "Offer",
        price: product.price,
        priceCurrency: site.currency,
        availability: "https://schema.org/MadeToOrder",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating,
        reviewCount: product.reviewCount,
      },
    });

  const setMeta = (product) => {
    document.title = `${titleOf(product)} — ${site.brand}`;
    const description = t("product.meta", { short: shortOf(product), category: categoryOf(product) });
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
  };

  const lightbox = (product, images, startIndex) => {
    let index = startIndex;
    const productTitle = titleOf(product);
    const dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", t("product.viewerAria", { title: productTitle }));
    dialog.innerHTML = `
      <div class="lightbox__inner">
        <div class="lightbox__bar">
          <span class="lightbox__counter"></span>
          <button class="dialog-close" type="button" data-lightbox-close aria-label="${esc(t("product.closeViewer"))}">${icon("close")}</button>
        </div>
        <div class="lightbox__stage">
          <img src="" alt="" data-lightbox-img>
        </div>
        <div class="lightbox__nav">
          <button class="btn btn--ghost btn--sm" type="button" data-lightbox-prev>${icon("arrowRight")} ${esc(t("product.prev"))}</button>
          <button class="btn btn--ghost btn--sm" type="button" data-lightbox-next>${esc(t("product.next"))} ${icon("arrowRight")}</button>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);

    const img = $("[data-lightbox-img]", dialog);
    const counter = $(".lightbox__counter", dialog);
    const update = () => {
      img.src = images[index].src;
      img.alt = imageAlt(product, index);
      counter.textContent = `${productTitle} · ${index + 1} / ${images.length}`;
    };

    update();
    dialog.showModal();
    document.body.classList.add("is-locked");

    const close = () => {
      dialog.close();
      dialog.remove();
      document.body.classList.remove("is-locked");
    };

    $("[data-lightbox-close]", dialog).addEventListener("click", close);
    $("[data-lightbox-prev]", dialog).addEventListener("click", () => {
      index = (index - 1 + images.length) % images.length;
      update();
    });
    $("[data-lightbox-next]", dialog).addEventListener("click", () => {
      index = (index + 1) % images.length;
      update();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) close();
    });
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      close();
    });
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") $("[data-lightbox-prev]", dialog).click();
      if (event.key === "ArrowRight") $("[data-lightbox-next]", dialog).click();
    });
  };

  const render = (product) => {
    const root = $("#product-root");
    if (!root) return;

    const selection = LL.variants.defaultSelection(product);

    root.innerHTML = `
      <div class="container">
        ${LL.components.breadcrumbs([
          { label: t("crumb.home"), href: "index.html" },
          { label: t("crumb.shop"), href: "shop.html" },
          { label: categoryOf(product), href: `shop.html?category=${encodeURIComponent(product.category)}` },
          { label: titleOf(product) },
        ])}
        <div class="pdp__grid">
          ${galleryHTML(product)}
          ${infoHTML(product, selection)}
        </div>
      </div>
      ${reviewsHTML(product)}
      ${relatedHTML(product)}
    `;

    const existingLd = document.getElementById("product-jsonld");
    if (existingLd) existingLd.remove();
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "product-jsonld";
    script.textContent = jsonLd(product);
    document.head.appendChild(script);

    setMeta(product);

    /* Gallery --------------------------------------------- */

    const mainImage = $("[data-gallery-main]", root);
    const thumbs = $$("[data-gallery-thumb]", root);

    const showImage = (imageIndex) => {
      thumbs.forEach((thumb, index) => {
        thumb.classList.toggle("is-active", index === imageIndex);
        thumb.setAttribute("aria-pressed", String(index === imageIndex));
      });
      mainImage.src = product.images[imageIndex].src;
      mainImage.alt = imageAlt(product, imageIndex);
    };

    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => showImage(Number(thumb.dataset.galleryThumb)));
    });

    $("[data-lightbox-open]", root)?.addEventListener("click", () => {
      const active = thumbs.findIndex((thumb) => thumb.classList.contains("is-active"));
      lightbox(product, product.images, Math.max(active, 0));
    });

    /* Variants -------------------------------------------- */

    const priceWrap = $("[data-pdp-price]", root);
    const priceValue = $("[data-pdp-price-value]", root);
    const addButton = $("[data-pdp-add]", root);
    const addPrice = $("[data-pdp-add-price]", root);
    const status = $("[data-pdp-status]", root);
    const qtyInput = $("[data-pdp-qty]", root);

    const refreshOptions = () => {
      const soldOut = LL.variants.isSoldOut(product, selection);

      product.options.forEach((group) => {
        const selectedId = selection[group.name];
        const selectedEntry = group.values.find((entry) => LL.variants.optionId(entry) === selectedId);
        const valueLabel = $(`[data-option-group="${group.name}"] [data-option-value]`, root);
        if (valueLabel && selectedEntry) {
          valueLabel.textContent = i18n() ? i18n().optionValueLabel(product, group.name, selectedEntry) : selectedEntry.label;
        }

        $$(`[data-option-group="${group.name}"] [data-option]`, root).forEach((button) => {
          const id = button.dataset.value;
          const candidate = { ...selection, [group.name]: id };
          const unavailable = LL.variants.isSoldOut(product, candidate);
          button.setAttribute("aria-pressed", String(id === selectedId));
          button.disabled = unavailable && id !== selectedId;
          button.title = unavailable ? t("product.soldOutCombo") : "";
        });
      });

      const unit = LL.variants.unitPrice(product, selection);
      priceValue.textContent = money(unit);
      addPrice.textContent = money(unit);

      const compare = priceWrap.querySelector(".price__compare");
      if (product.compareAt && product.compareAt > unit) {
        if (compare) compare.textContent = money(product.compareAt);
        else priceWrap.insertAdjacentHTML("beforeend", `<span class="price__compare">${money(product.compareAt)}</span>`);
      } else if (compare) {
        compare.remove();
      }

      addButton.disabled = soldOut;
      addButton.setAttribute("aria-disabled", String(soldOut));
      if (soldOut) {
        status.className = "status status--out";
        status.textContent = t("product.soldOutCombo");
      } else if (product.stock <= 3) {
        status.className = "status status--low";
        status.textContent = t("product.lowStockStatus", { n: product.stock });
      } else {
        status.className = "status";
        status.textContent = t("product.inStockStatus");
      }

      priceWrap.classList.remove("price--bump");
      void priceWrap.offsetWidth;
      priceWrap.classList.add("price--bump");
    };

    $("[data-pdp-options]", root)?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-option]");
      if (!button || button.disabled) return;
      const group = button.dataset.option;
      const value = button.dataset.value;
      if (!group || !value) return;
      const candidate = { ...selection, [group]: value };
      if (LL.variants.isSoldOut(product, candidate)) return;
      selection[group] = value;
      refreshOptions();
    });

    $$("[data-pdp-step]", root).forEach((stepButton) => {
      stepButton.addEventListener("click", () => {
        const next = LL.clamp((Number(qtyInput.value) || 1) + Number(stepButton.dataset.pdpStep), 1, 99);
        qtyInput.value = next;
      });
    });

    qtyInput?.addEventListener("change", () => {
      qtyInput.value = LL.clamp(Number(qtyInput.value) || 1, 1, 99);
    });

    const readPersonalization = () => {
      const out = {};
      $$("[data-pdp-personalization-field]", root).forEach((field) => {
        out[field.dataset.pdpPersonalizationField] = field.value;
      });
      return out;
    };

    const setPersonalizationError = (id, message) => {
      const err = $(`[data-pdp-personalization-error="${id}"]`, root);
      const field = $(`[data-pdp-personalization-field="${id}"]`, root);
      if (err) err.textContent = message || "";
      if (field) {
        if (message) field.setAttribute("aria-invalid", "true");
        else field.removeAttribute("aria-invalid");
      }
    };

    const clearPersonalizationErrors = () => {
      $$("[data-pdp-personalization-error]", root).forEach((node) => {
        node.textContent = "";
      });
      $$("[data-pdp-personalization-field]", root).forEach((field) => {
        field.removeAttribute("aria-invalid");
      });
    };

    const showPersonalizationErrors = (missingIds) => {
      clearPersonalizationErrors();
      (missingIds || []).forEach((id) => {
        const label = t(`product.personalization.${id}`);
        setPersonalizationError(id, t("product.personalization.required", { field: label }));
      });
      const firstMissing = (missingIds || [])[0];
      if (firstMissing) {
        $(`[data-pdp-personalization-field="${firstMissing}"]`, root)?.focus();
      }
    };

    const updatePersonalizationCount = (field) => {
      const id = field.dataset.pdpPersonalizationField;
      const max = Number(field.dataset.maxlength || 0);
      const count = $(`[data-pdp-personalization-count="${id}"]`, root);
      if (!count || !max) return;
      count.textContent = `(${field.value.length} / ${max})`;
      count.classList.toggle("is-at-limit", field.value.length >= max);
    };

    $$("[data-pdp-personalization-field]", root).forEach((field) => {
      updatePersonalizationCount(field);
      field.addEventListener("input", () => {
        const id = field.dataset.pdpPersonalizationField;
        const max = Number(field.dataset.maxlength || 0);
        const numbersOnly = field.dataset.pattern === "numbers";
        let value = field.value;
        let error = "";

        if (numbersOnly) {
          const sanitized = value.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");
          if (sanitized !== value) {
            value = sanitized;
            field.value = value;
            error = t("product.personalization.numbersOnly");
          }
        }

        if (max && value.length > max) {
          field.value = value.slice(0, max);
          if (!error) error = t("product.personalization.maxReached", { max });
        }

        setPersonalizationError(id, error);
        updatePersonalizationCount(field);
      });
    });

    addButton.addEventListener("click", () => {
      if (LL.variants.isSoldOut(product, selection)) return;
      const personalization = readPersonalization();
      const result = LL.cart.add(product, selection, Number(qtyInput.value) || 1, { personalization });
      if (!result.ok) {
        if (result.reason === "missing-personalization") {
          showPersonalizationErrors(result.missing);
        }
        return;
      }
      clearPersonalizationErrors();
      if (LL.ui && typeof LL.ui.openCart === "function") LL.ui.openCart();
      addButton.classList.add("is-added");
      const original = addButton.innerHTML;
      addButton.innerHTML = `${icon("check")} ${esc(t("product.added"))}`;
      setTimeout(() => {
        addButton.classList.remove("is-added");
        addButton.innerHTML = original;
      }, 1600);
    });

    /* Accordion default open item ------------------------- */

    refreshOptions();
    LL.ui.observeReveals();
  };

  const init = () => {
    const root = $("#product-root");
    if (!root) return;
    const product = productFromUrl();
    if (!product) {
      root.innerHTML = notFound();
      document.title = t("product.notFoundPage", { brand: site.brand });
      document.addEventListener("ll:lang", () => {
        root.innerHTML = notFound();
        const i18nRef = i18n();
        document.title = i18nRef ? i18nRef.t("product.notFoundPage", { brand: site.brand }) : `Not found — ${site.brand}`;
      });
      return;
    }
    render(product);
    document.addEventListener("ll:lang", () => render(product));
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
