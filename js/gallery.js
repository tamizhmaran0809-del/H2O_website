/* ==========================================================================
   Gallery: masonry render, filters, lightbox
   ========================================================================== */

(function () {
  "use strict";
  if (typeof GALLERY === "undefined") return;

  let currentList = GALLERY;
  let lightboxIndex = 0;

  function renderGallery(list) {
    const el = document.getElementById("gallery-grid");
    if (!el) return;
    currentList = list;
    if (!list.length) {
      el.innerHTML = `<div class="search-empty">No images in this category yet.</div>`;
      return;
    }
    el.innerHTML = list.map((g, i) => `
      <div class="masonry-item reveal-zoom in" data-i="${i}">
        <img class="lazy" data-src="${g.img}" alt="${g.caption}" loading="lazy">
        <div class="masonry-overlay"><span>${g.caption}</span></div>
      </div>
    `).join("");

    el.querySelectorAll(".masonry-item").forEach(item => {
      item.addEventListener("click", () => openLightbox(parseInt(item.dataset.i)));
      const img = item.querySelector("img.lazy");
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

  function openLightbox(i) {
    lightboxIndex = i;
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    updateLightbox();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function updateLightbox() {
    const lb = document.getElementById("lightbox");
    const img = lb.querySelector("img");
    const cap = lb.querySelector(".lightbox-caption");
    const item = currentList[lightboxIndex];
    img.src = item.img;
    img.alt = item.caption;
    cap.textContent = item.caption;
  }
  function closeLightbox() {
    document.getElementById("lightbox")?.classList.remove("open");
    document.body.style.overflow = "";
  }
  function navLightbox(dir) {
    lightboxIndex = (lightboxIndex + dir + currentList.length) % currentList.length;
    updateLightbox();
  }

  function initFilters() {
    const chips = document.querySelectorAll("[data-gallery-filter]");
    chips.forEach(chip => {
      chip.addEventListener("click", () => {
        chips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        const cat = chip.dataset.galleryFilter;
        renderGallery(cat === "all" ? GALLERY : GALLERY.filter(g => g.cat === cat));
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("gallery-grid")) return;
    renderGallery(GALLERY);
    initFilters();
    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox")?.addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
    document.getElementById("lightbox-prev")?.addEventListener("click", () => navLightbox(-1));
    document.getElementById("lightbox-next")?.addEventListener("click", () => navLightbox(1));
    document.addEventListener("keydown", (e) => {
      if (!document.getElementById("lightbox")?.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navLightbox(-1);
      if (e.key === "ArrowRight") navLightbox(1);
    });
  });
})();
