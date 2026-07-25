/* ==========================================================================
   Products: render, filter, search, wishlist, quick view, recently viewed
   ========================================================================== */

(function () {
  "use strict";
  if (typeof PRODUCTS === "undefined") return;

  function getWishlist() { return JSON.parse(localStorage.getItem("h2o_wishlist") || "[]"); }
  function setWishlist(list) { localStorage.setItem("h2o_wishlist", JSON.stringify(list)); window.H2O_updateWishlistBadge?.(); }
  function toggleWishlist(id) {
    let list = getWishlist();
    if (list.includes(id)) list = list.filter(x => x !== id);
    else list.push(id);
    setWishlist(list);
    return list.includes(id);
  }

  function getRecentlyViewed() { return JSON.parse(localStorage.getItem("h2o_recent") || "[]"); }
  function addRecentlyViewed(id) {
    let list = getRecentlyViewed().filter(x => x !== id);
    list.unshift(id);
    list = list.slice(0, 8);
    localStorage.setItem("h2o_recent", JSON.stringify(list));
  }

  function priceFmt(n) { return "₹" + n.toLocaleString("en-IN"); }

  function productCard(p) {
    const wished = getWishlist().includes(p.id);
    return `
    <div class="card product-card tilt-card" data-cat="${p.cat}" data-name="${p.name.toLowerCase()}">
      <div class="tilt-glow"></div>
      <div class="thumb">
        <img class="lazy" data-src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="tag product-badge">${p.cat}</span>
        <button class="wishlist-btn ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="Toggle wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
        </button>
        <button class="btn btn-primary btn-sm btn-block quickview-btn" data-quickview="${p.id}">Quick View</button>
      </div>
      <div class="body">
        <span class="cat">${p.cat}</span>
        <h3>${p.name}</h3>
        <div class="rating-row">
          <span class="stars">${window.H2O_starsSvg ? window.H2O_starsSvg(Math.round(p.rating)) : ''}</span>
          <span class="count">${p.rating} (${p.reviews})</span>
        </div>
        <div class="price-row">
          <span class="price-now">${priceFmt(p.price)}</span>
          <span class="price-old">${priceFmt(p.oldPrice)}</span>
        </div>
        <div class="price-demo-note">*Demo pricing for illustration</div>
        <button class="btn btn-ghost btn-block btn-sm" data-enquire="${p.id}" style="margin-top:12px;">Enquire Now</button>
      </div>
    </div>`;
  }

  function renderProducts(list, containerId) {
    const el = document.getElementById(containerId || "products-grid");
    if (!el) return;
    if (!list.length) {
      el.innerHTML = `<div class="search-empty">No products match your search. Try a different keyword or filter.</div>`;
      return;
    }
    el.innerHTML = list.map(productCard).join("");
    bindProductEvents();
    window.H2O_initLazyLoadOnce?.();
    if (window.initLazyLoadRerun) window.initLazyLoadRerun();
  }

  function bindProductEvents() {
    document.querySelectorAll("[data-wish]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.wish;
        const active = toggleWishlist(id);
        btn.classList.toggle("active", active);
      });
    });
    document.querySelectorAll("[data-quickview]").forEach(btn => {
      btn.addEventListener("click", () => openQuickView(btn.dataset.quickview));
    });
    document.querySelectorAll("[data-enquire]").forEach(btn => {
      btn.addEventListener("click", () => {
        const p = PRODUCTS.find(x => x.id === btn.dataset.enquire);
        if (p) {
          window.H2O_openModal?.("enquiry-modal");
          const nameField = document.querySelector("#enquiry-modal [data-product-name]");
          if (nameField) nameField.textContent = p.name;
          const hidden = document.querySelector("#enquiry-modal input[name='product']");
          if (hidden) hidden.value = p.name;
        }
      });
    });
    // Lazy re-run for newly injected images
    document.querySelectorAll("img.lazy[data-src]").forEach(img => {
      if (img.dataset.bound) return;
      img.dataset.bound = "1";
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.src = entry.target.dataset.src;
            entry.target.onload = () => entry.target.classList.add("loaded");
            obs.unobserve(entry.target);
          }
        });
      }, { rootMargin: "150px" });
      obs.observe(img);
    });
  }

  function openQuickView(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    addRecentlyViewed(id);
    const modal = document.getElementById("quickview-modal");
    if (!modal) return;
    const specs = Object.entries(p.specs).map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join("");
    modal.querySelector(".qv-body").innerHTML = `
      <div class="qv-grid">
        <img src="${p.img}" alt="${p.name}">
        <div>
          <span class="tag">${p.cat}</span>
          <h3 style="margin:10px 0;">${p.name}</h3>
          <div class="rating-row"><span class="stars">${window.H2O_starsSvg(Math.round(p.rating))}</span><span class="count">${p.rating} (${p.reviews} reviews)</span></div>
          <p style="color:var(--text-soft); margin:14px 0;">${p.desc}</p>
          <div class="price-row"><span class="price-now">${priceFmt(p.price)}</span><span class="price-old">${priceFmt(p.oldPrice)}</span></div>
          <table class="spec-table">${specs}</table>
          <ul class="feature-list" style="margin-top:14px;">
            ${p.features.map(f => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>${f}</li>`).join("")}
          </ul>
          <button class="btn btn-primary btn-block" style="margin-top:20px;" data-enquire="${p.id}">Enquire Now</button>
        </div>
      </div>`;
    window.H2O_openModal("quickview-modal");
    bindProductEvents();
  }

  function initFilters() {
    const chips = document.querySelectorAll("[data-filter-cat]");
    const searchInput = document.getElementById("product-search");
    let activeCat = "all";

    function apply() {
      const q = (searchInput?.value || "").toLowerCase().trim();
      let list = PRODUCTS;
      if (activeCat !== "all") list = list.filter(p => p.cat === activeCat);
      if (q) list = list.filter(p => p.name.toLowerCase().includes(q) || p.cat.includes(q));
      renderProducts(list);
    }

    chips.forEach(chip => {
      chip.addEventListener("click", () => {
        chips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        activeCat = chip.dataset.filterCat;
        apply();
      });
    });

    searchInput?.addEventListener("input", apply);
    apply();
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("products-grid")) {
      if (document.querySelector("[data-filter-cat]")) initFilters();
      else renderProducts(PRODUCTS);
    }
    // Recently viewed rail (home / product detail)
    const recentEl = document.getElementById("recently-viewed");
    if (recentEl) {
      const ids = getRecentlyViewed();
      const items = ids.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
      if (items.length) {
        recentEl.innerHTML = `<div class="section-head"><h2>Recently Viewed</h2></div><div class="grid-4">${items.map(productCard).join("")}</div>`;
        bindProductEvents();
      } else {
        recentEl.style.display = "none";
      }
    }
  });

  window.H2O_openQuickView = openQuickView;
})();
