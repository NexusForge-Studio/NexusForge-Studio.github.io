/* =====================================================
   NexusForge Studio — Home page
   ===================================================== */

(function () {
  "use strict";

  const LL = window.LL;
  const t = (key, vars) => (LL.i18n ? LL.i18n.t(key, vars) : key);

  const renderFeatured = () => {
    const featuredMount = LL.$("[data-home-featured]");
    if (!featuredMount) return;
    const featured = (window.PRODUCTS || []).filter((product) => product.featured).slice(0, 4);
    featuredMount.innerHTML = featured
      .map((product, index) => LL.components.productCard(product, { delay: index * 70 }))
      .join("");
  };

  const renderCounts = () => {
    LL.$$("[data-category-count]").forEach((node) => {
      const category = node.dataset.categoryCount;
      const count = (window.PRODUCTS || []).filter((product) => product.category === category).length;
      node.textContent = t("home.categoryCount", { n: String(count).padStart(2, "0") });
    });
  };

  const renderMarquee = () => {
    const marquee = LL.$("[data-marquee]");
    if (!marquee) return;
    const items = [1, 2, 3, 4, 5, 6].map((index) => t("home.marquee." + index));
    const group = items
      .map((item) => `<span class="marquee__item">${item}<span class="marquee__sep" aria-hidden="true">✦</span></span>`)
      .join("");
    marquee.innerHTML = `<div class="marquee__track"><div class="marquee__group">${group}</div><div class="marquee__group" aria-hidden="true">${group}</div></div>`;
  };

  const init = () => {
    renderFeatured();
    renderCounts();
    renderMarquee();
    LL.ui.observeReveals();

    document.addEventListener("ll:lang", () => {
      renderFeatured();
      renderCounts();
      renderMarquee();
      LL.ui.observeReveals();
    });
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
