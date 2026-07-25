/* ==========================================================================
   Sliders: Testimonials slider, brand ticker builder
   ========================================================================== */

(function () {
  "use strict";

  function renderTestimonialSlider() {
    const track = document.getElementById("testi-track");
    if (!track || typeof TESTIMONIALS === "undefined") return;
    track.innerHTML = TESTIMONIALS.map(t => `
      <div class="testi-slide">
        <div class="card glass testi-card">
          <svg class="testi-quote-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6.83v-6.83H5.5A2.33 2.33 0 0 1 7.83 8.5V6H7.17zm10 0A5.17 5.17 0 0 0 12 11.17V18h6.83v-6.83H15.5A2.33 2.33 0 0 1 17.83 8.5V6h-.66z"/></svg>
          <p class="testi-text">"${t.text}"</p>
          <div class="testi-stars">${starsSvg(t.rating)}</div>
          <div class="testi-person">
            <img src="${t.img}" alt="${t.name}" loading="lazy">
            <div class="testi-person-info"><strong>${t.name}</strong><span>${t.city}</span></div>
          </div>
        </div>
      </div>
    `).join("");

    const dotsWrap = document.getElementById("testi-dots");
    if (dotsWrap) {
      dotsWrap.innerHTML = TESTIMONIALS.map((_, i) => `<button data-i="${i}" aria-label="Go to slide ${i+1}"></button>`).join("");
    }

    let current = 0;
    const total = TESTIMONIALS.length;
    function go(i) {
      current = (i + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dotsWrap?.querySelectorAll("button").forEach((b, idx) => b.classList.toggle("active", idx === current));
    }
    go(0);

    document.getElementById("testi-prev")?.addEventListener("click", () => go(current - 1));
    document.getElementById("testi-next")?.addEventListener("click", () => go(current + 1));
    dotsWrap?.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (btn) go(parseInt(btn.dataset.i));
    });

    let auto = setInterval(() => go(current + 1), 5500);
    const slider = document.querySelector(".testi-slider");
    slider?.addEventListener("mouseenter", () => clearInterval(auto));
    slider?.addEventListener("mouseleave", () => { auto = setInterval(() => go(current + 1), 5500); });

    // Swipe support
    let startX = 0;
    track.addEventListener("touchstart", (e) => startX = e.touches[0].clientX, { passive: true });
    track.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].clientX - startX;
      if (diff > 50) go(current - 1);
      else if (diff < -50) go(current + 1);
    }, { passive: true });
  }

  function starsSvg(n) {
    let out = "";
    for (let i = 0; i < 5; i++) {
      out += `<svg viewBox="0 0 24 24" fill="${i < n ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>`;
    }
    return out;
  }
  window.H2O_starsSvg = starsSvg;

  function renderBrandTicker() {
    const track = document.getElementById("brand-ticker-track");
    if (!track || typeof BRANDS === "undefined") return;
    const items = BRANDS.concat(BRANDS).map(b => `<span class="brand-name">${b}</span>`).join("");
    track.innerHTML = items;
  }

  /* Hero carousel (background image rotation, if multiple hero images used) */
  function initHeroCarousel() {
    const slides = document.querySelectorAll(".hero-bg-slide");
    if (slides.length < 2) return;
    let i = 0;
    setInterval(() => {
      slides[i].classList.remove("active");
      i = (i + 1) % slides.length;
      slides[i].classList.add("active");
    }, 5000);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderTestimonialSlider();
    renderBrandTicker();
    initHeroCarousel();
  });
})();
