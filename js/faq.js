/* ==========================================================================
   FAQ: render, accordion, search, category filter
   ========================================================================== */

(function () {
  "use strict";
  if (typeof FAQS === "undefined") return;

  function renderFaqs(list) {
    const el = document.getElementById("faq-list");
    if (!el) return;
    if (!list.length) {
      el.innerHTML = `<div class="search-empty">No matching questions found. Try a different search term.</div>`;
      return;
    }
    el.innerHTML = list.map((f, i) => `
      <div class="faq-item" data-i="${i}">
        <div class="faq-q">
          <span>${f.q}</span>
          <span class="plus">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M12 5v14M5 12h14"/></svg>
          </span>
        </div>
        <div class="faq-a"><p>${f.a}</p></div>
      </div>
    `).join("");

    el.querySelectorAll(".faq-item").forEach(item => {
      item.querySelector(".faq-q").addEventListener("click", () => {
        const wasOpen = item.classList.contains("open");
        el.querySelectorAll(".faq-item.open").forEach(o => {
          o.classList.remove("open");
          o.querySelector(".faq-a").style.maxHeight = null;
        });
        if (!wasOpen) {
          item.classList.add("open");
          const a = item.querySelector(".faq-a");
          a.style.maxHeight = a.scrollHeight + 40 + "px";
        }
      });
    });
  }

  function initFaqPage() {
    const searchInput = document.getElementById("faq-search");
    const tabs = document.querySelectorAll("[data-faq-cat]");
    let activeCat = "all";

    function apply() {
      const q = (searchInput?.value || "").toLowerCase().trim();
      let list = FAQS;
      if (activeCat !== "all") list = list.filter(f => f.cat === activeCat);
      if (q) list = list.filter(f => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
      renderFaqs(list);
    }

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        activeCat = tab.dataset.faqCat;
        apply();
      });
    });
    searchInput?.addEventListener("input", apply);
    apply();
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("faq-list")) {
      if (document.querySelector("[data-faq-cat]")) initFaqPage();
      else renderFaqs(FAQS.slice(0, 12));
    }
  });
})();
