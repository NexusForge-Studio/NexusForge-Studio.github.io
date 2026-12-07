/* =====================================================
   NexusForge Studio — Small shared helpers
   ===================================================== */

(function () {
  "use strict";

  const LL = (window.LL = window.LL || {});

  /* DOM -------------------------------------------------- */

  LL.$ = (selector, scope) => (scope || document).querySelector(selector);
  LL.$$ = (selector, scope) => Array.from((scope || document).querySelectorAll(selector));

  LL.el = (tag, attrs, html) => {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([key, value]) => {
        if (value === null || value === undefined || value === false) return;
        if (key === "class") node.className = value;
        else if (key === "dataset") Object.assign(node.dataset, value);
        else if (key.startsWith("on") && typeof value === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), value);
        } else node.setAttribute(key, value === true ? "" : value);
      });
    }
    if (html !== undefined) node.innerHTML = html;
    return node;
  };

  /* Text & numbers --------------------------------------- */

  LL.escape = (value) =>
    String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  LL.slugify = (value) =>
    String(value)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  LL.formatMoney = (amount) => {
    const site = window.SITE || {};
    const value = Number(amount) || 0;
    try {
      return new Intl.NumberFormat(site.locale || "en-IE", {
        style: "currency",
        currency: site.currency || "EUR",
        minimumFractionDigits: value % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
      }).format(value);
    } catch (error) {
      return "€" + value.toFixed(2);
    }
  };

  LL.formatNumber = (value) => Number(value || 0).toLocaleString(window.SITE?.locale || "en-IE");

  LL.param = (name) => new URLSearchParams(window.location.search).get(name);

  LL.debounce = (fn, wait) => {
    let timer;
    return function debounced(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), wait);
    };
  };

  LL.clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  /* Storage ---------------------------------------------- */

  LL.storage = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (error) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        /* storage unavailable — fail silently */
      }
    },
  };

  /* Icons ------------------------------------------------ */

  const icons = {
    cart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    menu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    plus:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minus:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
    trash:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowUpRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    arrowUp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>',
    info:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h3l2 5-2 1a12 12 0 0 0 6 6l1-2 5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.2 15.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8Zm-3 4.3c-.2 0-.5 0-.7.3-.3.3-.9.9-.9 2s.8 2.2 1 2.4c.1.2 1.6 2.6 4 3.5 1.9.8 2.3.6 2.7.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.5-.3-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.1-.2 0-.4.1-.5l.5-.6c.1-.2.1-.3.2-.5v-.4l-.9-2c-.2-.5-.4-.4-.6-.4Z"/></svg>',
    viber:
      '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M30 15.379C30 6.207 26.77 2 16 2S2 6.207 2 15.379c0 6.527 1.636 10.54 6.462 12.31v3.088c0 1.137 1.426 1.656 2.164.789l2.49-2.925q1.342.116 2.884.116c10.77 0 14-4.207 14-13.378M13.711 26.532q1.07.084 2.289.084c9.112 0 11.846-3.533 11.846-11.237S25.112 4.14 16 4.14 4.154 7.674 4.154 15.379c0 5.445 1.366 8.807 5.384 10.31v4.575c0 .399.5.58.76.276z" fill="#bfc8d0"/><path d="M16 25.855q-1.234 0-2.318-.087l-3.458 4.077a.437.437 0 0 1-.77-.281v-4.652C5.385 23.383 4 19.965 4 14.427 4 6.593 6.77 3 16 3s12 3.593 12 11.427-2.77 11.428-12 11.428" fill="#9179ee"/><path fill-rule="evenodd" clip-rule="evenodd" d="M30 14.379C30 5.207 26.77 1 16 1S2 5.207 2 14.379c0 6.527 1.636 10.54 6.462 12.31v3.088c0 1.137 1.426 1.656 2.164.789l2.49-2.925q1.342.116 2.884.116c10.77 0 14-4.207 14-13.378M13.711 25.532q1.07.084 2.289.084c9.112 0 11.846-3.533 11.846-11.237S25.112 3.14 16 3.14 4.154 6.674 4.154 14.379c0 5.445 1.366 8.807 5.384 10.31v4.575c0 .399.5.58.76.276z" fill="#fff"/><path d="m11.543 12.135-.04.022-.036.03a1.36 1.36 0 0 0-.328 1.633c.302.646.977 1.967 2.162 2.963 1.158.973 2.396 1.496 3.208 1.668l.051.01h.047l.015.003c.02.002.043.006.08.013l.085-.493-.086.493.02.003c.25.044.85.15 1.352-.35.322-.322.617-.657.744-.807a.78.78 0 0 1 .746-.126c.695.235 1.52.765 1.92 1.034.31.208 1.01.71 1.325.937.026.02.088.081.121.167.027.07.041.164-.023.3-.118.255-.48.739-.968 1.163-.498.431-1.016.702-1.43.702h-.005a3 3 0 0 1-.224-.043 9 9 0 0 1-.612-.164 19 19 0 0 1-1.964-.726c-1.565-.673-3.536-1.74-5.381-3.31-1.16-.988-2.256-2.353-3.108-3.632-.86-1.29-1.435-2.432-1.592-2.96l-.01-.036-.017-.035a1.2 1.2 0 0 1-.095-.458.8.8 0 0 1 .175-.53c.42-.503.864-.997 1.845-1.472a1 1 0 0 1 .376-.086c.144-.002.22.034.25.06.375.33.956.91 1.348 1.407a26 26 0 0 1 .912 1.238 4 4 0 0 1 .106.167q.005.008.017.074a1 1 0 0 1 .006.195.5.5 0 0 1-.146.342c-.293.269-.69.517-.846.603Zm4.734-5.619q0 0 0 0a.07.07 0 0 1 .046-.016c3.991 0 7.175 3.038 7.177 6.723l-.003.004a.07.07 0 0 1-.045.015.07.07 0 0 1-.046-.015l-.003-.004c-.001-3.724-3.2-6.69-7.08-6.69a.07.07 0 0 1-.046-.017Zm0 4.13q0 0 0 0v-.002a.07.07 0 0 1 .046-.015c1.569 0 2.788 1.19 2.79 2.594l-.003.004a.07.07 0 0 1-.046.015.07.07 0 0 1-.045-.015l-.003-.004c-.001-1.443-1.236-2.562-2.693-2.562a.07.07 0 0 1-.046-.015Zm0-2.065q0 0 0 0V8.58a.07.07 0 0 1 .046-.015c2.78 0 4.982 2.113 4.983 4.658l-.003.004a.07.07 0 0 1-.045.015.07.07 0 0 1-.045-.015l-.003-.004c-.002-2.583-2.218-4.626-4.887-4.626a.07.07 0 0 1-.046-.015Z" fill="#fff" stroke="#fff" stroke-linecap="round"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".9" fill="currentColor" stroke="none"/></svg>',
    pinterest:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.8 19.2c-.1-.8-.1-2 .1-2.8l1.1-4.5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.9 0-2.5-1.8-4.3-4.4-4.3-3 0-4.7 2.2-4.7 4.5 0 .9.3 1.9.8 2.4l-.3 1.2c-.1.4-.4.5-.7.3-1.2-.6-2-2.4-2-3.9 0-3.2 2.4-6.2 6.9-6.2 3.6 0 6.5 2.6 6.5 6.1 0 3.6-2.3 6.6-5.5 6.6-1.1 0-2.1-.6-2.4-1.2l-.7 2.6c-.2.9-.8 2-1.2 2.7A10 10 0 1 0 12 2Z"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9Z"/></svg>',
    spark:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.8c.5 5.5 4.7 9.7 10.2 10.2-5.5.5-9.7 4.7-10.2 10.2C11.5 16.7 7.3 12.5 1.8 12 7.3 11.5 11.5 7.3 12 1.8Z"/></svg>',
    box:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
    leaf:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 4C10 4 4 8 4 15a5 5 0 0 0 5 5c7 0 11-6 11-16Z"/><path d="M4 20C7 14 11 11 17 8"/></svg>',
    layers:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5M3 18l9 5 9-5"/></svg>',
    truck:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg>',
    rotate:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7.5-4.6-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-1.7 4.4-9.2 9-9.2 9Z"/></svg>',
  };

  LL.icon = (name) => icons[name] || "";

  LL.stars = (rating) => {
    const full = Math.round(rating);
    let html = "";
    for (let i = 1; i <= 5; i += 1) {
      html += `<span class="${i <= full ? "" : "is-empty"}">${icons.star}</span>`;
    }
    return html;
  };

  /* Ripple on buttons ------------------------------------ */

  document.addEventListener(
    "pointerdown",
    (event) => {
      const button = event.target.closest(".btn");
      if (!button || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");
      ripple.className = "btn__ripple";
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      button.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    },
    { passive: true }
  );

  /* Year helper ------------------------------------------ */

  LL.year = () => new Date().getFullYear();
})();
