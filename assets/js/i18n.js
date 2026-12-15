/* =====================================================
   NexusForge Studio — Bilingual copy (EN / BG)
   English markup is the source of truth. Bulgarian strings
   are applied on top of [data-i18n] nodes, or pulled through
   LL.i18n.t() when markup is generated in JavaScript.
   ===================================================== */

(function () {
  "use strict";

  const LL = (window.LL = window.LL || {});

  const STORAGE_KEY = "NexusForge Studio:lang";
  const SUPPORTED = ["en", "bg"];

  const readStored = () => {
    try {
      const value = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.includes(value) ? value : null;
    } catch (error) {
      return null;
    }
  };

  let current = readStored() || "en";

  const TEXTS = { en: {}, bg: {} };
  let PRODUCTS_BG = {};

  const money = (amount) =>
    typeof LL.formatMoney === "function" ? LL.formatMoney(amount) : "€" + Number(amount || 0).toFixed(2);

  const has = (key, lang) =>
    Object.prototype.hasOwnProperty.call(TEXTS[lang || current] || {}, key);

  const rawEntry = (key, lang) => {
    const table = TEXTS[lang] || TEXTS.en;
    return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : null;
  };

  const pickForm = (entry, n) => {
    if (entry && typeof entry === "object" && !Array.isArray(entry)) {
      if (Object.prototype.hasOwnProperty.call(entry, "one") || Object.prototype.hasOwnProperty.call(entry, "many")) {
        return Number(n) === 1 ? entry.one : entry.many;
      }
    }
    return entry;
  };

  const interpolate = (value, vars) =>
    String(value == null ? "" : value).replace(/\{(\w+)\}/g, (match, key) =>
      vars && vars[key] !== undefined && vars[key] !== null ? String(vars[key]) : match
    );

  const siteVars = (lang) => {
    const site = window.SITE || {};
    const table = lang || current;
    const lead = pickForm(rawEntry("site.leadTime", table), 1);
    const returns = pickForm(rawEntry("site.returnsWindow", table), 1);
    return {
      freeShipping: money(site.freeShippingThreshold),
      shippingFlat: money(site.shippingFlat),
      leadTime: lead || site.leadTime || "",
      returns: returns || site.returnsWindow || "",
      brand: site.brand || "NexusForge Studio",
      year: typeof LL.year === "function" ? LL.year() : new Date().getFullYear(),
    };
  };

  const resolve = (key, lang, vars) => {
    let entry = rawEntry(key, lang);
    if (entry === null && lang !== "en") entry = rawEntry(key, "en");
    if (entry === null) return null;
    entry = pickForm(entry, vars && vars.n);
    return interpolate(entry, Object.assign({}, siteVars(lang), vars || {}));
  };

  const t = (key, vars) => {
    const value = resolve(key, current, vars);
    return value === null ? key : value;
  };

  /* Always-English lookup: used to render JS-built chrome so the
     i18n layer can cache the English source and swap it later. */
  const tEn = (key, vars) => {
    const value = resolve(key, "en", vars);
    return value === null ? key : value;
  };

  /* Product catalogue overlay ---------------------------- */

  const productBg = (product) => (current === "bg" ? PRODUCTS_BG[product.slug] || null : null);

  const pField = (product, key) => {
    const bg = productBg(product);
    if (bg && bg[key] !== undefined && bg[key] !== null) return bg[key];
    return product[key];
  };

  const pImageAlt = (product, index) => {
    const bg = productBg(product);
    if (bg && Array.isArray(bg.imageAlts) && bg.imageAlts[index]) return bg.imageAlts[index];
    return product.images[index] ? product.images[index].alt : "";
  };

  const pReviews = (product) => {
    const bg = productBg(product);
    if (!bg || !Array.isArray(bg.reviews)) return product.reviews || [];
    return (product.reviews || []).map((review, index) =>
      Object.assign({}, review, bg.reviews[index] || {})
    );
  };

  const optionName = (name) => t("option." + name);

  const optionValueLabel = (product, groupName, entry) => {
    const bg = productBg(product);
    if (bg && bg.options && bg.options[groupName]) {
      const group = bg.options[groupName];
      const key = entry.value || entry.label;
      if (group[key]) return group[key];
      if (entry.label && group[entry.label]) return group[entry.label];
    }
    return entry.label;
  };

  const categoryLabel = (category) => t("cat." + category);

  const searchText = (product) =>
    [
      pField(product, "title"),
      categoryLabel(product.category),
      pField(product, "short"),
      pField(product, "badge"),
      ...(product.options || []).flatMap((group) =>
        group.values.map((entry) => optionValueLabel(product, group.name, entry))
      ),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

  /* DOM application -------------------------------------- */

  const records = new WeakMap();
  const rec = (el) => {
    let store = records.get(el);
    if (!store) {
      store = {};
      records.set(el, store);
    }
    return store;
  };

  const varsFor = (el) => {
    const vars = {};
    if (el.dataset.i18nN !== undefined) vars.n = Number(el.dataset.i18nN);
    return vars;
  };

  const setDirectText = (el, value) => {
    const nodes = Array.from(el.childNodes).filter((node) => node.nodeType === 3);
    if (!nodes.length) {
      el.textContent = value;
      return;
    }
    nodes[0].nodeValue = value;
    for (let i = 1; i < nodes.length; i += 1) nodes[i].nodeValue = "";
  };

  const applyText = (scope) => {
    Array.from(scope.querySelectorAll("[data-i18n]")).forEach((el) => {
      const store = rec(el);
      if (store.text === undefined) store.text = el.innerHTML;
      if (current === "en") {
        el.innerHTML = store.text;
        return;
      }
      setDirectText(el, t(el.dataset.i18n, varsFor(el)));
    });

    Array.from(scope.querySelectorAll("[data-i18n-html]")).forEach((el) => {
      const store = rec(el);
      if (store.html === undefined) store.html = el.innerHTML;
      el.innerHTML = current === "en" ? store.html : t(el.dataset.i18nHtml, varsFor(el));
    });
  };

  const ATTRIBUTES = [
    ["data-i18n-placeholder", "placeholder"],
    ["data-i18n-aria", "aria-label"],
    ["data-i18n-title", "title"],
    ["data-i18n-alt", "alt"],
  ];

  const applyAttributes = (scope) => {
    ATTRIBUTES.forEach(([dataAttr, attr]) => {
      Array.from(scope.querySelectorAll("[" + dataAttr + "]")).forEach((el) => {
        const store = rec(el);
        if (store[dataAttr] === undefined) store[dataAttr] = el.getAttribute(attr) || "";
        el.setAttribute(attr, current === "en" ? store[dataAttr] : t(el.getAttribute(dataAttr), varsFor(el)));
      });
    });
  };

  let originalMeta = null;

  const PAGE_ALIASES = { home: "index", notfound: "404" };

  const applyMeta = () => {
    const rawPage = (document.body && document.body.dataset.page) || "";
    const page = PAGE_ALIASES[rawPage] || rawPage;
    if (!originalMeta) {
      const desc = document.querySelector('meta[name="description"]');
      originalMeta = {
        title: document.title,
        desc: desc ? desc.getAttribute("content") || "" : "",
      };
    }
    if (current === "en") {
      document.title = originalMeta.title;
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute("content", originalMeta.desc);
      return;
    }
    if (has("page." + page + ".title", "bg")) document.title = t("page." + page + ".title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc && has("page." + page + ".desc", "bg")) {
      desc.setAttribute("content", t("page." + page + ".desc"));
    }
  };

  const apply = (root) => {
    const scope = root || document;
    applyText(scope);
    applyAttributes(scope);
    return true;
  };

  const setLang = (lang) => {
    if (!SUPPORTED.includes(lang)) return current;
    if (lang === current) {
      apply();
      applyMeta();
      return current;
    }
    current = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* storage unavailable — language still applies for this page */
    }
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    apply();
    applyMeta();
    document.dispatchEvent(new CustomEvent("ll:lang", { detail: { lang } }));
    return current;
  };

  const add = (lang, table) => {
    if (!SUPPORTED.includes(lang) || !table) return;
    Object.keys(table).forEach((key) => {
      TEXTS[lang][key] = table[key];
    });
  };

  const addProducts = (table) => {
    if (table && typeof table === "object") PRODUCTS_BG = Object.assign(PRODUCTS_BG, table);
  };

  LL.i18n = {
    add,
    addProducts,
    apply,
    applyMeta,
    getLang: () => current,
    has,
    setLang,
    t,
    tEn,
    siteVars,
    productBg,
    title: (product) => pField(product, "title"),
    short: (product) => pField(product, "short"),
    badge: (product) => pField(product, "badge"),
    description: (product) => pField(product, "description"),
    highlights: (product) => pField(product, "highlights"),
    specs: (product) => pField(product, "specs"),
    care: (product) => pField(product, "care"),
    reviews: pReviews,
    imageAlt: pImageAlt,
    optionName,
    optionValueLabel,
    categoryLabel,
    searchText,
  };

  LL.t = t;

  /* English (default) chrome + generated copy ------------ */

  add("en", {
    "common.skip": "Skip to content",
    "common.backToTop": "Back to top",

    "crumb.home": "Home",
    "crumb.shop": "Shop",
    "crumb.order": "Order request",
    "crumb.about": "About",
    "crumb.contact": "Contact",
    "crumb.faq": "FAQ",
    "crumb.privacy": "Privacy",
    "a11y.breadcrumb": "Breadcrumb",
    "a11y.suggested": "Suggested pages",
    "a11y.faqNav": "FAQ sections",
    "a11y.privacyNav": "Privacy sections",
    "a11y.orderSummary": "Order summary",
    "a11y.notifications": "Notifications",

    "site.leadTime": "2–3 working days",
    "site.returnsWindow": "30 days",
    "site.location": "Ships across the EU",
    "site.hours": "Mon–Fri · 09:00–17:00 CET",

    "cat.All": "All",
    "cat.Home": "Home",
    "cat.Desk": "Desk",
    "cat.Gaming": "Gaming",
    "cat.Gifts": "Gifts",
    "cat.Pets": "Pets",

    "option.Colour": "Colour",
    "option.Size": "Size",
    "option.Finish": "Finish",

    "nav.shopAll": "Shop all",
    "nav.home": "Home",
    "nav.desk": "Desk",
    "nav.gaming": "Gaming",
    "nav.about": "About",

    "header.primaryAria": "Primary",
    "header.searchAria": "Search products",
    "header.searchTitle": "Search (⌘K)",
    "header.cartAria": "Open cart",
    "header.menuAria": "Open menu",
    "header.announceFree": "Free EU shipping over {freeShipping}",
    "header.announceLead": "Printed to order in {leadTime}",
    "header.announceShop": "Shop the farm",
    "header.langAria": "Language",
    "header.langEn": "EN",
    "header.langBg": "BG",

    "logo.aria": "{brand} — home",
    "logo.tag": "FDM STUDIO",

    "menu.aria": "Menu",
    "menu.close": "Close menu",
    "menu.navAria": "Mobile",
    "menu.homeObjects": "Home objects",
    "menu.deskObjects": "Desk objects",
    "menu.gifts": "Gifts",
    "menu.faq": "FAQ",
    "menu.contact": "Contact",

    "footer.tagline": "Small-batch FDM printing from a one-person studio. Everyday objects, printed to order, packed by hand.",
    "footer.socialEmail": "Email",
    "footer.shopTitle": "Shop",
    "footer.allProducts": "All products",
    "footer.studioTitle": "Studio",
    "footer.about": "About the farm",
    "footer.faq": "FAQ",
    "footer.shipping": "Shipping & returns",
    "footer.contact": "Contact",
    "footer.privacy": "Privacy",
    "footer.helloTitle": "Say hello",
    "footer.whatsapp": "WhatsApp",
    "footer.rights": "© {year} {brand}. Printed, not mass produced.",

    "drawer.aria": "Your cart",
    "drawer.title": "Cart",
    "drawer.items": { one: "{n} item", many: "{n} items" },
    "drawer.emptyTitle": "Your cart is empty",
    "drawer.emptyBody": "Objects here are printed to order. Add something small and useful — the cable clips are a good start.",
    "drawer.browse": "Browse the shop",
    "drawer.subtotal": "Subtotal",
    "drawer.review": "Review order request",
    "drawer.keep": "Keep browsing",
    "drawer.note": "No online checkout — you send the request, we confirm by email or WhatsApp.",
    "drawer.freeUnlocked": "Free shipping unlocked",
    "drawer.freeAway": "{amount} away from free shipping",
    "drawer.decrease": "Decrease quantity",
    "drawer.increase": "Increase quantity",
    "drawer.qtyAria": "Quantity for {title}",
    "drawer.removeAria": "Remove {title}",
    "drawer.removed": "Removed from cart.",

    "search.aria": "Search products",
    "search.placeholder": "Search planters, lamps, gifts…",
    "search.close": "Close search",
    "search.pressEnter": "Press <strong>Enter</strong> to see all results",
    "search.browseAll": "Browse everything",
    "search.popular": "Popular right now",
    "search.results": { one: "{n} result for “{q}”", many: "{n} results for “{q}”" },
    "search.none": "Nothing matched. Try “planter”, “lamp”, “desk” or <a class='link-underline' href='shop.html'>browse all</a>.",
    "search.madeToOrder": "Made to order",
    "search.lowStock": "Low stock",

    "quick.soldOut": "<strong>{title}</strong> is sold out in that option — pick another on the product page.",
    "quick.added": "<strong>{title}</strong> added to cart. <a href='#' data-open-cart>View cart</a>",

    "newsletter.toast": "You're on the studio list. No spam — just new prints.",

    "status.madeToOrder": "Made to order",
    "status.lowStock": "Low stock",

    "product.quickAdd": "Quick add — {price}",
    "product.viewAria": "View {title}",
    "product.soldOutCombo": "Sold out in this combination",
    "product.lowStockStatus": "Only {n} left · made to order",
    "product.inStockStatus": "In stock · made to order",
    "product.addToCart": "Add to cart — {price}",
    "product.added": "Added to cart",
    "product.personalizationTitle": "Personalization",
    "product.personalizationHint": "These details will be printed on your tag and included with your order.",
    "product.personalization.petName": "Pet name",
    "product.personalization.ownerName": "Owner name",
    "product.personalization.ownerPhone": "Phone number",
    "product.personalization.petNamePlaceholder": "e.g. Luna",
    "product.personalization.ownerNamePlaceholder": "Your name",
    "product.personalization.ownerPhonePlaceholder": "e.g. +35988123456",
    "product.personalization.required": "Please fill in {field}.",
    "product.personalization.maxReached": "Maximum {max} characters allowed.",
    "product.personalization.numbersOnly": "Only numbers and + are allowed.",
    "product.details": "The details",
    "product.specs": "Materials & specifications",
    "product.shippingTitle": "Printing, shipping & returns",
    "product.shippingBody": "Each order is printed to order in {leadTime}. We pack in recycled kraft with a moulded pulp insert — no plastic tape or bubble wrap.",
    "product.shippingBullet1": "EU shipping {shippingFlat} · free over {freeShipping}",
    "product.shippingBullet2": "Local pickup available in the studio",
    "product.shippingBullet3": "{returns} returns on unused pieces",
    "product.shippingBullet4": "Every piece is checked by hand before it ships",
    "product.shippingNote": "Because these are printed objects, tiny layer lines and colour variation are part of the material — not a defect.",
    "product.trustFree": "Free EU shipping over {freeShipping}",
    "product.trustReturns": "{returns} returns",
    "product.trustLead": "Ships in {leadTime}",
    "product.viewLarger": "View larger",
    "product.openLargerAria": "Open image larger",
    "product.thumbsAria": "Product images",
    "product.thumbAria": "Show image {n}",
    "product.save": "Save {amount}",
    "product.fieldNotes": "Field notes",
    "product.whatPeople": "What people notice",
    "product.basedOn": "Based on {n} reviews",
    "product.reviewStarsAria": "{n} out of 5 stars",
    "product.verified": "Verified",
    "product.fromShelf": "From the same shelf",
    "product.pairs": "Pairs well with",
    "product.allCategory": "All {category}",
    "product.decrease": "Decrease quantity",
    "product.increase": "Increase quantity",
    "product.qtyAria": "Quantity",
    "product.notFoundTitle": "That object isn't on the farm",
    "product.notFoundBody": "The product link may be old or mistyped. Everything we currently print is in the shop.",
    "product.notFoundBrowse": "Browse all objects",
    "product.closeViewer": "Close viewer",
    "product.prev": "Previous",
    "product.next": "Next",
    "product.viewerAria": "{title} image viewer",
    "product.notFoundPage": "Not found — {brand}",
    "product.meta": "{short} Printed to order in {leadTime}. {category} by {brand}.",

    "shop.count": { one: "{n} object", many: "{n} objects" },
    "shop.filterAria": "Filter by category",
    "shop.searchAria": "Search objects",
    "shop.sortAria": "Sort products",
    "shop.sortLabel": "Sort",
    "shop.sort.featured": "Featured",
    "shop.sort.priceAsc": "Price: low to high",
    "shop.sort.priceDesc": "Price: high to low",
    "shop.sort.rating": "Top rated",
    "shop.sort.name": "Name A–Z",

    "cart.items": { one: "{n} item", many: "{n} items" },
    "cart.summaryTitle": "Summary",
    "cart.subtotalCount": { one: "Subtotal · {n} item", many: "Subtotal · {n} items" },
    "cart.shipping": "Shipping",
    "cart.pickup": "Pickup",
    "cart.free": "Free",
    "cart.total": "Total",
    "cart.delivery": "Delivery",
    "cart.shipToMe": "Ship to me",
    "cart.studioPickup": "Studio pickup",
    "cart.pickupNote": "Free · arrange a time by message",
    "cart.sendEmail": "Send request by email",
    "cart.sendWhatsapp": "Send on WhatsApp",
    "cart.sendViber": "Send on Viber",
    "cart.copy": "Copy order summary",
    "cart.note": "No payment is taken online. We reply with availability, a shipping quote if needed, and an invoice. Your cart stays saved until you clear it.",
    "cart.clear": "Clear cart",
    "cart.hint": "Add {amount} more for free shipping.",
    "cart.remove": "Remove",
    "cart.each": "{price} each",
    "cart.toastEmail": "Opening your email app with the order request.",
    "cart.toastWhatsapp": "Opening WhatsApp with the order request.",
    "cart.toastViber": "Opening Viber with the order request.",
    "cart.toastCopied": "Order summary copied.",
    "cart.toastCopyFail": "Could not copy — select the text manually.",
    "cart.toastCleared": "Cart cleared.",
    "cart.orderIntro": "Hi! I'd like to order the following:",
    "cart.orderSubject": "New order request",
    "cart.orderName": "Name",
    "cart.orderEmail": "Email",
    "cart.orderPhone": "Phone",
    "cart.orderDelivery": "Delivery",
    "cart.orderReply": "Reply by",
    "cart.orderNotes": "Notes",
    "cart.orderPersonalization": "Personalization",
    "cart.orderShip": "Ship to address",
    "cart.orderPickup": "Studio pickup",
    "cart.orderSubtotal": "Subtotal",
    "cart.orderShipping": "Shipping",
    "cart.orderTotal": "Total",
    "cart.orderSent": "Sent from {brand}",
    "cart.orderCourier": "Courier",
    "cart.orderOffice": "Office",

    "cart.courier.title": "Delivery details",
    "cart.courier.hint": "We ship with Econt or Speedy — pick the office you want to collect from.",
    "cart.courier.carrier": "Courier",
    "cart.courier.choose": "Choose a courier",
    "cart.courier.econt": "Econt",
    "cart.courier.speedy": "Speedy",
    "cart.courier.city": "City",
    "cart.courier.cityPlaceholder": "Choose a city",
    "cart.courier.office": "Office",
    "cart.courier.officePlaceholder": "Choose an office",
    "cart.courier.loading": "Loading cities…",
    "cart.courier.loadError": "Could not load the office list. Please try again or write your city in the notes.",
    "cart.courier.required": "Choose a courier, city and office so we know where to send your order.",
    "cart.courier.typeAps": "automat",
    "cart.courier.typeMps": "mobile point",
    "cart.courier.officeNumber": "office {code}",

    "contact.toastOpening": "Opening your email app — if nothing happens, email us directly.",
    "contact.toastOpeningShort": "Opening your email app.",
    "contact.toastSent": "Message sent. Talk soon.",
    "contact.toastError": "Something went wrong. Email us directly at {email}.",
    "contact.toastCopied": "Email address copied.",
    "contact.sentStatus": "Thanks — your message is in. We usually reply within one working day.",
    "contact.sending": "Sending…",
    "contact.sendMessage": "Send message",
    "contact.form.submit": "Send message",

    "home.categoryCount": { one: "{n} object", many: "{n} objects" },
    "home.marquee.1": "Printed to order",
    "home.marquee.2": "0.2 mm layers",
    "home.marquee.3": "Plant-based PLA",
    "home.marquee.4": "Packed by hand",
    "home.marquee.5": "Free EU shipping over {freeShipping}",
    "home.marquee.6": "Small batch since 2021",

    "reviews.starsAria": "{n} out of 5 stars",
    "reviews.verified": "✓ Verified",
  });

  /* Bulgarian chrome + generated copy -------------------- */

  add("bg", {
    "common.skip": "Към съдържанието",
    "common.backToTop": "Обратно горе",

    "crumb.home": "Начало",
    "crumb.shop": "Магазин",
    "crumb.order": "Заявка за поръчка",
    "crumb.about": "За нас",
    "crumb.contact": "Контакти",
    "crumb.faq": "Въпроси",
    "crumb.privacy": "Поверителност",
    "a11y.breadcrumb": "Навигационна пътека",
    "a11y.suggested": "Предложени страници",
    "a11y.faqNav": "Раздели на въпросите",
    "a11y.privacyNav": "Раздели на политиката",
    "a11y.orderSummary": "Обобщение на поръчката",
    "a11y.notifications": "Известия",

    "site.leadTime": "2–3 работни дни",
    "site.returnsWindow": "30 дни",
    "site.location": "Доставяме в целия ЕС",
    "site.hours": "Пон–пет · 09:00–17:00 CET",

    "cat.All": "Всички",
    "cat.Home": "Дом",
    "cat.Desk": "Бюро",
    "cat.Gaming": "Гейминг",
    "cat.Gifts": "Подаръци",
    "cat.Pets": "Домашни любимци",

    "option.Colour": "Цвят",
    "option.Size": "Размер",
    "option.Finish": "Покритие",

    "nav.shopAll": "Всички предмети",
    "nav.home": "Дом",
    "nav.desk": "Бюро",
    "nav.gaming": "Гейминг",
    "nav.about": "За нас",

    "header.primaryAria": "Основна навигация",
    "header.searchAria": "Търсене на продукти",
    "header.searchTitle": "Търсене (⌘K)",
    "header.cartAria": "Отвори количката",
    "header.menuAria": "Отвори менюто",
    "header.announceFree": "Безплатна доставка в ЕС над {freeShipping}",
    "header.announceLead": "Печат по поръчка за {leadTime}",
    "header.announceShop": "Разгледай магазина",
    "header.langAria": "Език",
    "header.langEn": "EN",
    "header.langBg": "BG",

    "logo.aria": "{brand} — начало",
    "logo.tag": "FDM СТУДИО",

    "menu.aria": "Меню",
    "menu.close": "Затвори менюто",
    "menu.navAria": "Мобилна навигация",
    "menu.homeObjects": "Предмети за дома",
    "menu.deskObjects": "Предмети за бюро",
    "menu.gifts": "Подаръци",
    "menu.faq": "Въпроси",
    "menu.contact": "Контакти",

    "footer.tagline": "Малкосерийно FDM принтиране от студио на един човек. Всекидневни предмети, отпечатани по поръчка и опаковани на ръка.",
    "footer.socialEmail": "Имейл",
    "footer.shopTitle": "Магазин",
    "footer.allProducts": "Всички продукти",
    "footer.studioTitle": "Студио",
    "footer.about": "За фермата",
    "footer.faq": "Въпроси",
    "footer.shipping": "Доставка и връщане",
    "footer.contact": "Контакти",
    "footer.privacy": "Поверителност",
    "footer.helloTitle": "Пишете ни",
    "footer.whatsapp": "WhatsApp",
    "footer.rights": "© {year} {brand}. Отпечатано, не масово производство.",

    "drawer.aria": "Вашата количка",
    "drawer.title": "Количка",
    "drawer.items": { one: "{n} артикул", many: "{n} артикула" },
    "drawer.emptyTitle": "Количката е празна",
    "drawer.emptyBody": "Предметите тук се печатат по поръчка. Добавете нещо малко и полезно — щипките за кабели са добро начало.",
    "drawer.browse": "Разгледай магазина",
    "drawer.subtotal": "Междинна сума",
    "drawer.review": "Прегледай заявката",
    "drawer.keep": "Продължи пазаруването",
    "drawer.note": "Без онлайн плащане — изпращате заявката, а ние потвърждаваме по имейл или WhatsApp.",
    "drawer.freeUnlocked": "Безплатната доставка е отключена",
    "drawer.freeAway": "Още {amount} до безплатна доставка",
    "drawer.decrease": "Намали количеството",
    "drawer.increase": "Увеличи количеството",
    "drawer.qtyAria": "Количество за {title}",
    "drawer.removeAria": "Премахни {title}",
    "drawer.removed": "Премахнато от количката.",

    "search.aria": "Търсене на продукти",
    "search.placeholder": "Търсете саксии, лампи, подаръци…",
    "search.close": "Затвори търсенето",
    "search.pressEnter": "Натиснете <strong>Enter</strong>, за да видите всички резултати",
    "search.browseAll": "Разгледай всичко",
    "search.popular": "Популярно сега",
    "search.results": { one: "{n} резултат за „{q}“", many: "{n} резултата за „{q}“" },
    "search.none": "Няма съвпадения. Опитайте „саксия“, „лампа“, „бюро“ или <a class='link-underline' href='shop.html'>разгледайте всичко</a>.",
    "search.madeToOrder": "По поръчка",
    "search.lowStock": "Малка наличност",

    "quick.soldOut": "<strong>{title}</strong> е изчерпан в тази опция — изберете друга от продуктовата страница.",
    "quick.added": "<strong>{title}</strong> е добавен в количката. <a href='#' data-open-cart>Виж количката</a>",

    "newsletter.toast": "Вече сте в списъка на студиото. Без спам — само нови отпечатъци.",

    "status.madeToOrder": "По поръчка",
    "status.lowStock": "Малка наличност",

    "product.quickAdd": "Бързо добавяне — {price}",
    "product.viewAria": "Виж {title}",
    "product.soldOutCombo": "Изчерпано в тази комбинация",
    "product.lowStockStatus": "Остават само {n} · по поръчка",
    "product.inStockStatus": "В наличност · по поръчка",
    "product.addToCart": "Добави в количката — {price}",
    "product.added": "Добавено в количката",
    "product.personalizationTitle": "Персонализация",
    "product.personalizationHint": "Тези данни ще бъдат отпечатани на медальона и ще бъдат включени в поръчката.",
    "product.personalization.petName": "Име на любимеца",
    "product.personalization.ownerName": "Име на собственика",
    "product.personalization.ownerPhone": "Телефонен номер",
    "product.personalization.petNamePlaceholder": "напр. Луна",
    "product.personalization.ownerNamePlaceholder": "Вашето име",
    "product.personalization.ownerPhonePlaceholder": "напр. +35988123456",
    "product.personalization.required": "Моля, попълнете {field}.",
    "product.personalization.maxReached": "Позволени са максимум {max} символа.",
    "product.personalization.numbersOnly": "Позволени са само цифри и знак +.",
    "product.details": "Подробности",
    "product.specs": "Материали и спецификации",
    "product.shippingTitle": "Печат, доставка и връщане",
    "product.shippingBody": "Всяка поръчка се печата по поръчка за {leadTime}. Опаковаме в рециклиран крафт с тава от формован пулп — без пластмасова лента и балонно фолио.",
    "product.shippingBullet1": "Доставка в ЕС {shippingFlat} · безплатна над {freeShipping}",
    "product.shippingBullet2": "Възможно е вземане от студиото",
    "product.shippingBullet3": "{returns} за връщане на неизползвани продукти",
    "product.shippingBullet4": "Всеки продукт се проверява на ръка преди изпращане",
    "product.shippingNote": "Тъй като това са принтирани предмети, фините слоести линии и разликите в цвета са част от материала — не дефект.",
    "product.trustFree": "Безплатна доставка в ЕС над {freeShipping}",
    "product.trustReturns": "{returns} за връщане",
    "product.trustLead": "Изпращаме за {leadTime}",
    "product.viewLarger": "Виж по-голямо",
    "product.openLargerAria": "Отвори изображението по-голямо",
    "product.thumbsAria": "Изображения на продукта",
    "product.thumbAria": "Покажи изображение {n}",
    "product.save": "Спестете {amount}",
    "product.fieldNotes": "Бележки от терена",
    "product.whatPeople": "Какво забелязват хората",
    "product.basedOn": "Въз основа на {n} отзива",
    "product.reviewStarsAria": "{n} от 5 звезди",
    "product.verified": "Потвърдено",
    "product.fromShelf": "От същия рафт",
    "product.pairs": "Съчетава се добре с",
    "product.allCategory": "Всички {category}",
    "product.decrease": "Намали количеството",
    "product.increase": "Увеличи количеството",
    "product.qtyAria": "Количество",
    "product.notFoundTitle": "Този предмет не е във фермата",
    "product.notFoundBody": "Връзката към продукта може да е стара или сгрешена. Всичко, което печатаме в момента, е в магазина.",
    "product.notFoundBrowse": "Разгледай всички предмети",
    "product.closeViewer": "Затвори прегледа",
    "product.prev": "Предишно",
    "product.next": "Следващо",
    "product.viewerAria": "Преглед на изображения: {title}",
    "product.notFoundPage": "Не е намерено — {brand}",
    "product.meta": "{short} Печат по поръчка за {leadTime}. {category} от {brand}.",

    "shop.count": { one: "{n} предмет", many: "{n} предмета" },
    "shop.filterAria": "Филтър по категория",
    "shop.searchAria": "Търсене на предмети",
    "shop.sortAria": "Сортиране на продукти",
    "shop.sortLabel": "Сортирай",
    "shop.sort.featured": "Препоръчани",
    "shop.sort.priceAsc": "Цена: възходяща",
    "shop.sort.priceDesc": "Цена: низходяща",
    "shop.sort.rating": "Най-високо оценени",
    "shop.sort.name": "Име А–Я",

    "cart.items": { one: "{n} артикул", many: "{n} артикула" },
    "cart.summaryTitle": "Обобщение",
    "cart.subtotalCount": { one: "Междинна сума · {n} артикул", many: "Междинна сума · {n} артикула" },
    "cart.shipping": "Доставка",
    "cart.pickup": "Вземане",
    "cart.free": "Безплатно",
    "cart.total": "Общо",
    "cart.delivery": "Доставка",
    "cart.shipToMe": "Изпрати до мен",
    "cart.studioPickup": "Вземане от студиото",
    "cart.pickupNote": "Безплатно · уговорете час по съобщение",
    "cart.sendEmail": "Изпрати заявка по имейл",
    "cart.sendWhatsapp": "Изпрати в WhatsApp",
    "cart.sendViber": "Изпрати във Viber",
    "cart.copy": "Копирай обобщението",
    "cart.note": "Онлайн не се плаща. Отговаряме с наличност, цена за доставка при нужда и фактура. Количката остава запазена, докато не я изчистите.",
    "cart.clear": "Изчисти количката",
    "cart.hint": "Добавете още {amount} за безплатна доставка.",
    "cart.remove": "Премахни",
    "cart.each": "{price} за брой",
    "cart.toastEmail": "Отваряме имейл приложението ви със заявката.",
    "cart.toastWhatsapp": "Отваряме WhatsApp със заявката.",
    "cart.toastViber": "Отваряме Viber със заявката.",
    "cart.toastCopied": "Обобщението е копирано.",
    "cart.toastCopyFail": "Копирането не успя — изберете текста ръчно.",
    "cart.toastCleared": "Количката е изчистена.",
    "cart.orderIntro": "Здравейте! Искам да поръчам следното:",
    "cart.orderSubject": "Нова заявка за поръчка",
    "cart.orderName": "Име",
    "cart.orderEmail": "Имейл",
    "cart.orderPhone": "Телефон",
    "cart.orderDelivery": "Доставка",
    "cart.orderReply": "Отговор по",
    "cart.orderNotes": "Бележки",
    "cart.orderPersonalization": "Персонализация",
    "cart.orderShip": "Изпращане до адрес",
    "cart.orderPickup": "Вземане от студиото",
    "cart.orderSubtotal": "Междинна сума",
    "cart.orderShipping": "Доставка",
    "cart.orderTotal": "Общо",
    "cart.orderSent": "Изпратено от {brand}",
    "cart.orderCourier": "Куриер",
    "cart.orderOffice": "Офис",

    "cart.courier.title": "Данни за доставка",
    "cart.courier.hint": "Изпращаме с Еконт или Спиди — изберете офиса, от който да вземете пратката.",
    "cart.courier.carrier": "Куриер",
    "cart.courier.choose": "Изберете куриер",
    "cart.courier.econt": "Еконт",
    "cart.courier.speedy": "Спиди",
    "cart.courier.city": "Град",
    "cart.courier.cityPlaceholder": "Изберете град",
    "cart.courier.office": "Офис",
    "cart.courier.officePlaceholder": "Изберете офис",
    "cart.courier.loading": "Зареждаме градовете…",
    "cart.courier.loadError": "Списъкът с офиси не се зареди. Опитайте отново или напишете града в бележките.",
    "cart.courier.required": "Изберете куриер, град и офис, за да знаем къде да изпратим поръчката.",
    "cart.courier.typeAps": "автомат",
    "cart.courier.typeMps": "мобилен пункт",
    "cart.courier.officeNumber": "офис {code}",

    "contact.toastOpening": "Отваряме имейл приложението ви — ако нищо не се случи, пишете ни директно.",
    "contact.toastOpeningShort": "Отваряме имейл приложението ви.",
    "contact.toastSent": "Съобщението е изпратено. До скоро.",
    "contact.toastError": "Нещо се обърка. Пишете ни директно на {email}.",
    "contact.toastCopied": "Имейл адресът е копиран.",
    "contact.sentStatus": "Благодарим — съобщението е при нас. Обикновено отговаряме до един работен ден.",
    "contact.sending": "Изпращане…",
    "contact.sendMessage": "Изпрати съобщение",
    "contact.form.submit": "Изпрати съобщение",

    "home.categoryCount": { one: "{n} предмет", many: "{n} предмета" },
    "home.marquee.1": "Печат по поръчка",
    "home.marquee.2": "0.2 мм слоеве",
    "home.marquee.3": "PLA от растения",
    "home.marquee.4": "Опаковано на ръка",
    "home.marquee.5": "Безплатна доставка в ЕС над {freeShipping}",
    "home.marquee.6": "Малка серия от 2021",

    "reviews.starsAria": "{n} от 5 звезди",
    "reviews.verified": "✓ Потвърдено",
  });

  /* Boot -------------------------------------------------- */

  document.documentElement.lang = current;
  document.documentElement.setAttribute("data-lang", current);

  const boot = () => {
    apply();
    applyMeta();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
