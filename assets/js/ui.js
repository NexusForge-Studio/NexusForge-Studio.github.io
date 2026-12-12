/* =====================================================
   NexusForge Studio — Shared UI: header, footer, dialogs, toasts
   ===================================================== */

(function () {
  "use strict";

  const LL = window.LL;
  const $ = LL.$;
  const $$ = LL.$$;
  const esc = LL.escape;
  const icon = LL.icon;
  const money = LL.formatMoney;
  const site = window.SITE;
  const t = (key, vars) => (window.LL && LL.i18n ? LL.i18n.t(key, vars) : key);

  const page = (document.body.dataset.page || "").toLowerCase();
  const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  const NAV = [
    { key: "nav.shopAll", label: "Shop all", href: "shop.html", page: "shop" },
    { key: "nav.home", label: "Home", href: "shop.html?category=Home", page: "cat-home" },
    { key: "nav.desk", label: "Desk", href: "shop.html?category=Desk", page: "cat-desk" },
    { key: "nav.gaming", label: "Gaming", href: "shop.html?category=Gaming", page: "cat-gaming" },
    { key: "nav.about", label: "About", href: "about.html", page: "about" },
  ];

  const activeCategory = new URLSearchParams(window.location.search).get("category");

  const isActive = (item) => {
    if (item.page === page) return true;
    if (item.page === "shop" && ["shop", "product"].includes(page)) {
      return page === "product" || !activeCategory;
    }
    if (item.page.startsWith("cat-") && page === "shop") {
      return activeCategory && activeCategory.toLowerCase() === item.page.slice(4);
    }
    return false;
  };

  const langSwitch = () => `
    <div class="lang-switch" data-lang-switch role="group" data-i18n-aria="header.langAria" aria-label="Language">
      <button class="lang-switch__btn" type="button" data-lang-set="en" lang="en" aria-pressed="false">EN</button>
      <button class="lang-switch__btn" type="button" data-lang-set="bg" lang="bg" aria-pressed="false">BG</button>
    </div>
  `;

  const logoMark = `
    <svg class="logo__mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="currentColor"/>
      <path d="M32 12 52 23v18L32 52 12 41V23Z" stroke="#D8FF4F" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M12 23l20 11 20-11M32 34v18" stroke="#D8FF4F" stroke-width="2.6" stroke-linejoin="round"/>
    </svg>
  `;

  const logo = (extraClass = "") => `
    <a class="logo ${extraClass}" href="index.html" data-i18n-aria="logo.aria" aria-label="${esc(site.brand)} — home">
      ${logoMark}
      <span class="logo__name">${esc(site.brand)}<span class="logo__tag" data-i18n="logo.tag">FDM STUDIO</span></span>
    </a>
  `;

  /* Header ------------------------------------------------ */

  const headerHTML = `
    <div class="site-header-wrap" data-header>
      <div class="announcement">
        <div class="announcement__inner">
          <span class="announcement__dot" aria-hidden="true"></span>
          <span data-i18n="header.announceFree">Free EU shipping over ${money(site.freeShippingThreshold)}</span>
          <span class="announcement__sep announcement__hide-mobile" aria-hidden="true">·</span>
          <span class="announcement__hide-mobile" data-i18n="header.announceLead">Printed to order in ${esc(site.leadTime)}</span>
          <span class="announcement__sep" aria-hidden="true">·</span>
          <a class="announcement__link" href="shop.html" data-i18n="header.announceShop">Shop the farm</a>
        </div>
      </div>

      <header class="site-header">
        <div class="container header__inner">
          ${logo()}

          <nav class="nav" data-i18n-aria="header.primaryAria" aria-label="Primary">
            ${NAV.map(
              (item) =>
                `<a class="nav__link${isActive(item) ? " is-active" : ""}" href="${item.href}" data-i18n="${item.key}"${
                  isActive(item) ? ' aria-current="page"' : ""
                }>${esc(item.label)}</a>`
            ).join("")}
          </nav>

          <div class="header__actions">
            ${langSwitch()}
            <button class="icon-btn icon-btn--desktop" type="button" data-search-open data-i18n-aria="header.searchAria" data-i18n-title="header.searchTitle" aria-label="Search products" title="Search (⌘K)">
              ${icon("search")}
            </button>
            <button class="icon-btn" type="button" data-cart-open data-i18n-aria="header.cartAria" aria-label="Open cart">
              ${icon("cart")}
              <span class="cart-count" data-cart-count aria-hidden="true">0</span>
            </button>
            <button class="icon-btn menu-toggle" type="button" data-menu-open data-i18n-aria="header.menuAria" aria-label="Open menu" aria-haspopup="dialog">
              <span class="menu-toggle__lines" aria-hidden="true"><span></span><span></span><span></span></span>
            </button>
          </div>
        </div>
      </header>
    </div>
  `;

  /* Footer ------------------------------------------------ */

  const footerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div class="footer__brand">
            ${logo()}
            <p data-i18n="footer.tagline">Small-batch FDM printing from a one-person studio. Everyday objects, printed to order, packed by hand.</p>
            <div class="footer__socials">
              ${site.instagram ? `<a class="footer__social" href="${esc(site.instagram)}" target="_blank" rel="noopener">${icon("instagram")} Instagram</a>` : ""}
              ${site.pinterest ? `<a class="footer__social" href="${esc(site.pinterest)}" target="_blank" rel="noopener">${icon("pinterest")} Pinterest</a>` : ""}
              <a class="footer__social" href="mailto:${esc(site.email)}" data-i18n="footer.socialEmail">${icon("mail")} Email</a>
            </div>
          </div>

          <div class="footer__col">
            <h3 data-i18n="footer.shopTitle">Shop</h3>
            <div class="footer__links">
              <a href="shop.html" data-i18n="footer.allProducts">All products</a>
              <a href="shop.html?category=Home" data-i18n="cat.Home">Home</a>
              <a href="shop.html?category=Desk" data-i18n="cat.Desk">Desk</a>
              <a href="shop.html?category=Gaming" data-i18n="cat.Gaming">Gaming</a>
              <a href="shop.html?category=Gifts" data-i18n="cat.Gifts">Gifts</a>
            </div>
          </div>

          <div class="footer__col">
            <h3 data-i18n="footer.studioTitle">Studio</h3>
            <div class="footer__links">
              <a href="about.html" data-i18n="footer.about">About the farm</a>
              <a href="faq.html" data-i18n="footer.faq">FAQ</a>
              <a href="faq.html#shipping" data-i18n="footer.shipping">Shipping &amp; returns</a>
              <a href="contact.html" data-i18n="footer.contact">Contact</a>
              <a href="privacy.html" data-i18n="footer.privacy">Privacy</a>
            </div>
          </div>

          <div class="footer__col">
            <h3 data-i18n="footer.helloTitle">Say hello</h3>
            <div class="footer__contact">
              <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>
              <a href="tel:${esc(site.phoneHref)}">${esc(site.phone)}</a>
              <a href="https://wa.me/${esc(site.whatsapp)}" target="_blank" rel="noopener" data-i18n="footer.whatsapp">WhatsApp</a>
              <span data-i18n="site.hours">${esc(site.hours)}</span>
              <span data-i18n="site.location">${esc(site.location)}</span>
            </div>
          </div>
        </div>

        <div class="footer__bottom">
          <span data-i18n="footer.rights">© ${LL.year()} ${esc(site.brand)}. Printed, not mass produced.</span>
          <div class="footer__bottom-links">
            ${langSwitch()}
            <a href="privacy.html" data-i18n="footer.privacy">Privacy</a>
            <a href="faq.html" data-i18n="footer.faq">FAQ</a>
            <a class="to-top" href="#top" data-i18n="common.backToTop">Back to top ${icon("arrowUp")}</a>
          </div>
        </div>
      </div>
      <div class="footer__wordmark" aria-hidden="true">${esc(site.brand.toUpperCase())}</div>
    </footer>
  `;

  /* Dialogs ----------------------------------------------- */

  const menuLinks = [
    ["nav.shopAll", "Shop all", "shop.html"],
    ["menu.homeObjects", "Home objects", "shop.html?category=Home"],
    ["menu.deskObjects", "Desk objects", "shop.html?category=Desk"],
    ["nav.gaming", "Gaming", "shop.html?category=Gaming"],
    ["menu.gifts", "Gifts", "shop.html?category=Gifts"],
    ["nav.about", "About", "about.html"],
    ["menu.faq", "FAQ", "faq.html"],
    ["menu.contact", "Contact", "contact.html"],
  ];

  const menuHTML = `
    <dialog class="menu-dialog" data-menu-dialog data-i18n-aria="menu.aria" aria-label="Menu">
      <div class="menu-dialog__inner">
        <div class="menu-dialog__head">
          ${logo()}
          <button class="dialog-close" type="button" data-dialog-close data-i18n-aria="menu.close" aria-label="Close menu">${icon("close")}</button>
        </div>
        <nav class="menu-nav" data-i18n-aria="menu.navAria" aria-label="Mobile">
          ${menuLinks
            .map(
              ([key, label, href], index) =>
                `<a class="menu-nav__link" href="${href}" data-i18n="${key}">${esc(label)}<span>${String(index + 1).padStart(2, "0")}</span></a>`
            )
            .join("")}
        </nav>
        <div class="menu-dialog__foot">
          <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>
          <a href="https://wa.me/${esc(site.whatsapp)}" target="_blank" rel="noopener">WhatsApp ${esc(site.phone)}</a>
          <div class="menu-dialog__socials">
            ${site.instagram ? `<a href="${esc(site.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ""}
            <span data-i18n="site.hours">${esc(site.hours)}</span>
          </div>
        </div>
      </div>
    </dialog>
  `;

  const cartHTML = `
    <dialog class="cart-dialog" data-cart-dialog data-i18n-aria="drawer.aria" aria-label="Your cart">
      <div class="cart-dialog__inner">
        <div class="cart-dialog__head">
          <div class="cart-dialog__title"><span data-i18n="drawer.title">Cart</span> <span data-cart-title-count>0 items</span></div>
          <button class="dialog-close" type="button" data-dialog-close data-i18n-aria="search.close" aria-label="Close cart">${icon("close")}</button>
        </div>
        <div class="cart-dialog__body" data-cart-body></div>
        <div class="cart-dialog__foot" data-cart-foot hidden></div>
      </div>
    </dialog>
  `;

  const searchHTML = `
    <dialog class="search-dialog" data-search-dialog data-i18n-aria="search.aria" aria-label="Search products">
      <div class="search-dialog__head">
        ${icon("search")}
        <input class="search-dialog__input" type="search" data-i18n-placeholder="search.placeholder" placeholder="Search planters, lamps, gifts…" autocomplete="off" data-search-input data-i18n-aria="search.aria" aria-label="Search products">
        <span class="search-dialog__esc" aria-hidden="true">ESC</span>
        <button class="dialog-close" type="button" data-dialog-close data-i18n-aria="search.close" aria-label="Close search">${icon("close")}</button>
      </div>
      <div class="search-dialog__body" data-search-body></div>
      <div class="search-dialog__foot">
        <span data-i18n-html="search.pressEnter">Press <strong>Enter</strong> to see all results</span>
        <a href="shop.html" data-i18n="search.browseAll">Browse everything ${icon("arrowRight")}</a>
      </div>
    </dialog>
  `;

  /* Toast ------------------------------------------------- */

  const toast = (message) => {
    const stack = $("[data-toast-stack]");
    if (!stack) return;
    const node = LL.el("div", { class: "toast", role: "status" }, `${icon("check")}<span>${message}</span>`);
    stack.appendChild(node);
    while (stack.children.length > 3) stack.firstElementChild.remove();
    setTimeout(() => {
      node.classList.add("is-out");
      setTimeout(() => node.remove(), 320);
    }, 3600);
  };

  /* Dialog behavior -------------------------------------- */

  const lock = () => document.body.classList.add("is-locked");
  const unlock = () => {
    if (!document.querySelector("dialog[open]")) document.body.classList.remove("is-locked");
  };

  const openDialog = (dialog, focusTarget) => {
    if (!dialog) return;
    dialog.classList.remove("is-closing");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    lock();
    if (focusTarget) setTimeout(() => focusTarget.focus(), 60);
  };

  const closeDialog = (dialog) => {
    if (!dialog || !dialog.open) return;
    dialog.classList.add("is-closing");
    setTimeout(() => {
      dialog.close();
      dialog.classList.remove("is-closing");
      unlock();
    }, 250);
  };

  const bindDialog = (dialog) => {
    if (!dialog) return;
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeDialog(dialog);
    });
    $$("[data-dialog-close]", dialog).forEach((button) => {
      button.addEventListener("click", () => closeDialog(dialog));
    });
  };

  /* Cart drawer ------------------------------------------ */

  const cartLineHTML = (item) => `
    <div class="cart-line">
      <a class="cart-line__media" href="product.html?p=${esc(item.slug)}" tabindex="-1" aria-hidden="true">
        <img src="${esc(item.product.images[0].src)}" alt="" loading="lazy" width="200" height="250">
      </a>
      <div class="cart-line__info">
        <div class="cart-line__title"><a href="product.html?p=${esc(item.slug)}">${esc(LL.i18n.title(item.product))}</a></div>
        <div class="cart-line__options">${(item.detailText || item.optionText || "").split("\n").map(esc).join("<br>")}</div>
        <div class="cart-line__bottom">
          <div class="qty qty--sm">
            <button class="qty__btn" type="button" data-cart-step="-1" data-key="${esc(item.key)}" data-i18n-aria="drawer.decrease" aria-label="Decrease quantity">${icon("minus")}</button>
            <input class="qty__value" type="number" min="1" max="99" value="${item.qty}" data-cart-qty="${esc(item.key)}" aria-label="${esc(t("drawer.qtyAria", { title: LL.i18n.title(item.product) }))}">
            <button class="qty__btn" type="button" data-cart-step="1" data-key="${esc(item.key)}" data-i18n-aria="drawer.increase" aria-label="Increase quantity">${icon("plus")}</button>
          </div>
          <span class="cart-line__price">${money(item.lineTotal)}</span>
        </div>
      </div>
      <button class="cart-line__remove" type="button" data-cart-remove="${esc(item.key)}" aria-label="${esc(t("drawer.removeAria", { title: LL.i18n.title(item.product) }))}">${icon("trash")}</button>
    </div>
  `;

  const freeMeterHTML = (summary) => {
    const remaining = Math.max(summary.freeThreshold - summary.subtotal, 0);
    const percent = Math.min((summary.subtotal / summary.freeThreshold) * 100, 100);
    const complete = remaining <= 0;
    const text = complete ? t("drawer.freeUnlocked") : t("drawer.freeAway", { amount: money(remaining) });
    return `
      <div class="ship-meter">
        <div class="ship-meter__text">
          <span>${text}</span>
          <span>${money(summary.freeThreshold)}</span>
        </div>
        <div class="ship-meter__bar"><div class="ship-meter__fill${complete ? " is-complete" : ""}" style="width:${percent}%"></div></div>
      </div>
    `;
  };

  const renderCart = (summary) => {
    const body = $("[data-cart-body]");
    const foot = $("[data-cart-foot]");
    const titleCount = $("[data-cart-title-count]");
    if (!body || !foot) return;

    const count = LL.cart.count();
    if (titleCount) titleCount.textContent = t("drawer.items", { n: count });

    if (!summary.items.length) {
      body.innerHTML = `
        <div class="cart-dialog__empty">
          <span class="cart-dialog__empty-icon">${icon("box")}</span>
          <h3>${t("drawer.emptyTitle")}</h3>
          <p>${t("drawer.emptyBody")}</p>
          <a class="btn btn--accent btn--sm" href="shop.html" data-dialog-close>${t("drawer.browse")} ${icon("arrowRight", "")}</a>
        </div>
      `;
      foot.hidden = true;
      foot.innerHTML = "";
      const browse = $("a[data-dialog-close]", body);
      if (browse) browse.addEventListener("click", () => closeDialog($("[data-cart-dialog]")));
      return;
    }

    body.innerHTML = summary.items.map(cartLineHTML).join("");
    foot.hidden = false;
    foot.innerHTML = `
      ${freeMeterHTML(summary)}
      <div class="cart-total">
        <span class="cart-total__label">${t("drawer.subtotal")}</span>
        <span class="cart-total__value" data-cart-total-value>${money(summary.subtotal)}</span>
      </div>
      <div class="cart-dialog__actions">
        <a class="btn btn--accent btn--block" href="cart.html">${t("drawer.review")} ${icon("arrowRight")}</a>
        <button class="btn btn--ghost btn--sm btn--block" type="button" data-dialog-close>${t("drawer.keep")}</button>
      </div>
      <p class="cart-dialog__note">${t("drawer.note")}</p>
    `;

    $$("[data-dialog-close]", foot).forEach((button) => {
      button.addEventListener("click", () => closeDialog($("[data-cart-dialog]")));
    });
  };

  const refreshCartBadge = (summary) => {
    const badge = $("[data-cart-count]");
    if (!badge) return;
    const count = summary ? summary.count : LL.cart.count();
    badge.textContent = count > 99 ? "99+" : String(count);
    badge.classList.toggle("has-items", count > 0);
    if (count > 0) {
      badge.classList.remove("is-bumped");
      void badge.offsetWidth;
      badge.classList.add("is-bumped");
    }
  };

  /* Search ------------------------------------------------ */

  const searchResultHTML = (product) => {
    const title = LL.i18n.title(product);
    const status = product.stock > 3 ? t("status.madeToOrder") : t("status.lowStock");
    return `
      <a class="search-result" href="product.html?p=${esc(product.slug)}">
        <span class="search-result__media"><img src="${esc(product.images[0].src)}" alt="" loading="lazy" width="120" height="150"></span>
        <span class="search-result__info">
          <span class="search-result__title">${esc(title)}</span>
          <span class="search-result__meta">${esc(LL.i18n.categoryLabel(product.category))} · ${status}</span>
        </span>
        <span class="search-result__price">${money(product.price)}</span>
      </a>
    `;
  };

  const renderSearch = (query) => {
    const body = $("[data-search-body]");
    if (!body) return;
    const q = query.trim().toLowerCase();
    const list = (window.PRODUCTS || []).filter((product) => {
      if (!q) return product.featured;
      const haystack = `${LL.i18n.searchText(product)} ${product.title} ${product.category} ${product.short}`.toLowerCase();
      return haystack.includes(q);
    });

    const heading = q
      ? t("search.results", { n: list.length, q: query.trim() })
      : t("search.popular");
    body.innerHTML = `
      <div class="search-dialog__label">${heading}</div>
      ${
        list.length
          ? list.slice(0, 6).map(searchResultHTML).join("")
          : `<div class="search-dialog__label" style="padding:1.5rem .65rem">${t("search.none")}</div>`
      }
    `;
  };

  const openSearch = () => {
    const dialog = $("[data-search-dialog]");
    const input = $("[data-search-input]");
    if (!dialog) return;
    renderSearch(input ? input.value : "");
    openDialog(dialog, input);
    if (input) input.select();
  };

  /* Quick add --------------------------------------------- */

  const quickAdd = (slug) => {
    const product = window.PRODUCT_MAP[slug];
    if (!product) return;
    const selection = LL.variants.defaultSelection(product);
    const result = LL.cart.add(product, selection, 1, { silent: true });
    if (!result.ok) {
      toast(t("quick.soldOut", { title: esc(LL.i18n.title(product)) }));
      return;
    }
    toast(t("quick.added", { title: esc(LL.i18n.title(product)) }));
  };

  /* Reveal ------------------------------------------------ */

  let revealObserver = null;

  const observeReveals = () => {
    const nodes = $$("[data-reveal]:not(.is-revealed)");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-revealed"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
    }
    nodes.forEach((node) => revealObserver.observe(node));
  };

  /* Accordions -------------------------------------------- */

  const bindAccordions = () => {
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-accordion-trigger]");
      if (!trigger) return;
      const item = trigger.closest(".accordion__item");
      if (!item) return;
      const accordion = item.closest(".accordion");
      const isOpen = item.hasAttribute("data-open");
      if (accordion && accordion.dataset.single !== "false") {
        $$(".accordion__item", accordion).forEach((sibling) => {
          sibling.removeAttribute("data-open");
          const button = $("[data-accordion-trigger]", sibling);
          if (button) button.setAttribute("aria-expanded", "false");
        });
      }
      if (!isOpen) {
        item.setAttribute("data-open", "");
        trigger.setAttribute("aria-expanded", "true");
      } else {
        item.removeAttribute("data-open");
        trigger.setAttribute("aria-expanded", "false");
      }
    });
  };

  /* Footer newsletter ------------------------------------- */

  const bindNewsletter = () => {
    const form = $("[data-newsletter]");
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = $("input", form);
      if (!input || !input.value.trim()) return;
      toast(t("newsletter.toast"));
      form.reset();
    });
  };

  /* Contact links ----------------------------------------- */

  const bindSiteLinks = () => {
    $$("[data-site-whatsapp]").forEach((el) => {
      el.setAttribute("href", `https://wa.me/${site.whatsapp}`);
    });
    $$("[data-site-phone-href]").forEach((el) => {
      el.setAttribute("href", `tel:${site.phoneHref}`);
    });
    $$("[data-site-phone]").forEach((el) => {
      el.textContent = site.phone;
    });
  };

  /* Language switch --------------------------------------- */

  const syncLangSwitch = () => {
    const lang = LL.i18n ? LL.i18n.getLang() : "en";
    $$("[data-lang-set]").forEach((button) => {
      const active = button.dataset.langSet === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  };

  const bindLangSwitch = () => {
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-lang-set]");
      if (!button) return;
      event.preventDefault();
      if (LL.i18n) LL.i18n.setLang(button.dataset.langSet);
    });
  };

  /* Header scroll ----------------------------------------- */

  const bindHeaderScroll = () => {
    const wrap = $("[data-header]");
    if (!wrap) return;
    const onScroll = () => {
      wrap.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  };

  /* Keyboard ---------------------------------------------- */

  const bindKeyboard = () => {
    document.addEventListener("keydown", (event) => {
      const tag = (event.target.tagName || "").toLowerCase();
      const typing = ["input", "textarea", "select"].includes(tag) || event.target.isContentEditable;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
        return;
      }
      if (event.key === "/" && !typing) {
        event.preventDefault();
        openSearch();
      }
    });
  };

  /* Init -------------------------------------------------- */

  const init = () => {
    const headerMount = $("[data-header-mount]");
    const footerMount = $("[data-footer-mount]");

    if (headerMount) headerMount.innerHTML = headerHTML;
    else document.body.insertAdjacentHTML("afterbegin", headerHTML);

    if (footerMount) footerMount.innerHTML = footerHTML;
    else document.body.insertAdjacentHTML("beforeend", footerHTML);

    document.body.insertAdjacentHTML(
      "beforeend",
      menuHTML + cartHTML + searchHTML + '<div class="toast-stack" data-toast-stack role="region" data-i18n-aria="a11y.notifications" aria-label="Notifications"></div>'
    );

    bindDialog($("[data-menu-dialog]"));
    bindDialog($("[data-cart-dialog]"));
    bindDialog($("[data-search-dialog]"));

    $("[data-menu-open]")?.addEventListener("click", () => openDialog($("[data-menu-dialog]"), $("[data-menu-dialog] .dialog-close")));
    $("[data-cart-open]")?.addEventListener("click", () => LL.ui.openCart());
    $$("[data-search-open]").forEach((button) => button.addEventListener("click", openSearch));

    const searchInput = $("[data-search-input]");
    if (searchInput) {
      searchInput.addEventListener("input", LL.debounce((event) => renderSearch(event.target.value), 90));
      searchInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          const q = searchInput.value.trim();
          window.location.href = q ? `shop.html?q=${encodeURIComponent(q)}` : "shop.html";
        }
      });
    }

    document.addEventListener("click", (event) => {
      const quick = event.target.closest("[data-quick-add]");
      if (quick) {
        event.preventDefault();
        quickAdd(quick.dataset.quickAdd);
        return;
      }

      if (event.target.closest("[data-open-cart]")) {
        event.preventDefault();
        LL.ui.openCart();
        return;
      }

      const stepButton = event.target.closest("[data-cart-step]");
      if (stepButton) {
        const key = stepButton.dataset.key;
        const item = LL.cart.items().find((entry) => entry.key === key);
        if (item) LL.cart.setQty(key, item.qty + Number(stepButton.dataset.cartStep));
        return;
      }

      const removeButton = event.target.closest("[data-cart-remove]");
      if (removeButton) {
        LL.cart.remove(removeButton.dataset.cartRemove);
        toast(t("drawer.removed"));
        return;
      }

      if (event.target.closest(".menu-nav__link")) {
        closeDialog($("[data-menu-dialog]"));
      }
    });

    document.addEventListener("change", (event) => {
      const qty = event.target.closest("[data-cart-qty]");
      if (qty) LL.cart.setQty(qty.dataset.cartQty, qty.value);
    });

    document.addEventListener("ll:cart", (event) => {
      refreshCartBadge(event.detail);
      renderCart(event.detail);
    });

    refreshCartBadge();
    renderCart(LL.cart.summary());

    bindHeaderScroll();
    bindSiteLinks();
    bindAccordions();
    bindNewsletter();
    bindKeyboard();
    bindLangSwitch();
    observeReveals();

    if (LL.i18n) {
      LL.i18n.apply();
      syncLangSwitch();
    }

    document.addEventListener("ll:lang", () => {
      syncLangSwitch();
      renderCart(LL.cart.summary());
      const searchDialog = $("[data-search-dialog]");
      if (searchDialog && searchDialog.open) {
        const input = $("[data-search-input]");
        renderSearch(input ? input.value : "");
      }
    });

    document.querySelector("main")?.classList.add("page-enter");
  };

  LL.ui = {
    toast,
    openCart() {
      const dialog = $("[data-cart-dialog]");
      if (!dialog) return;
      renderCart(LL.cart.summary());
      openDialog(dialog, $("[data-cart-dialog] .dialog-close"));
    },
    openSearch,
    closeDialog,
    observeReveals,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
