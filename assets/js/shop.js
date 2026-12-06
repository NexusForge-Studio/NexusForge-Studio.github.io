/* =====================================================
   NexusForge Studio — Shop page: filter, search & sort
   ===================================================== */

(function () {
  "use strict";

  const LL = window.LL;
  const t = (key, vars) => (LL.i18n ? LL.i18n.t(key, vars) : key);
  const label = (category) => (LL.i18n ? LL.i18n.categoryLabel(category) : category);
  const titleOf = (product) => (LL.i18n ? LL.i18n.title(product) : product.title);
  const searchOf = (product) => (LL.i18n ? LL.i18n.searchText(product) : "");

  const SORTS = {
    featured: (a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
    name: (a, b) => titleOf(a).localeCompare(titleOf(b)),
  };

  const state = {
    category: "All",
    q: "",
    sort: "featured",
  };

  const init = () => {
    const grid = LL.$("[data-shop-grid]");
    if (!grid) return;

    const chipsMount = LL.$("[data-shop-chips]");
    const countNode = LL.$("[data-shop-count]");
    const empty = LL.$("[data-shop-empty]");
    const searchInput = LL.$("[data-shop-search]");
    const sortSelect = LL.$("[data-shop-sort]");

    const requestedCategory = LL.param("category");
    if (requestedCategory && window.CATEGORIES.includes(requestedCategory)) state.category = requestedCategory;
    state.q = LL.param("q") || "";
    const requestedSort = LL.param("sort");
    if (requestedSort && SORTS[requestedSort]) state.sort = requestedSort;

    if (searchInput) searchInput.value = state.q;
    if (sortSelect) sortSelect.value = state.sort;

    const renderChips = () => {
      if (!chipsMount) return;
      chipsMount.innerHTML = window.CATEGORIES.map((category) => {
        const count =
          category === "All"
            ? window.PRODUCTS.length
            : window.PRODUCTS.filter((product) => product.category === category).length;
        return `<button type="button" class="chip${state.category === category ? " is-active" : ""}" data-category="${LL.escape(
          category
        )}" aria-pressed="${state.category === category}">${LL.escape(label(category))}<span class="chip__count">${count}</span></button>`;
      }).join("");
    };

    const render = () => {
      const query = state.q.trim().toLowerCase();
      let list = window.PRODUCTS.filter((product) => {
        const inCategory = state.category === "All" || product.category === state.category;
        const haystack = `${searchOf(product)} ${product.title} ${product.category} ${product.short}`
          .toLowerCase();
        return inCategory && (!query || haystack.includes(query));
      });

      list = list.slice().sort(SORTS[state.sort] || SORTS.featured);

      grid.innerHTML = list
        .map((product, index) => LL.components.productCard(product, { delay: Math.min(index, 6) * 60 }))
        .join("");

      if (countNode) {
        countNode.textContent = t("shop.count", { n: list.length });
      }
      if (empty) empty.hidden = list.length > 0;
      grid.hidden = list.length === 0;

      renderChips();
      LL.ui.observeReveals();
      updateUrl();
    };

    const updateUrl = () => {
      const params = new URLSearchParams();
      if (state.category !== "All") params.set("category", state.category);
      if (state.q) params.set("q", state.q);
      if (state.sort !== "featured") params.set("sort", state.sort);
      const query = params.toString();
      const next = `shop.html${query ? `?${query}` : ""}`;
      window.history.replaceState({}, "", next);
    };

    document.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-category]");
      if (chip) {
        state.category = chip.dataset.category;
        render();
        return;
      }
      if (event.target.closest("[data-shop-clear]")) {
        state.category = "All";
        state.q = "";
        if (searchInput) searchInput.value = "";
        render();
      }
    });

    if (searchInput) {
      searchInput.addEventListener(
        "input",
        LL.debounce((event) => {
          state.q = event.target.value;
          render();
        }, 140)
      );
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", (event) => {
        state.sort = event.target.value;
        render();
      });
    }

    document.addEventListener("ll:lang", () => {
      grid.querySelectorAll("[data-reveal]").forEach((node) => node.classList.add("is-revealed"));
      render();
    });

    render();
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
