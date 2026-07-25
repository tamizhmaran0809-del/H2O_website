/* ==========================================================================
   H2O Care Technologies — Core App JS
   Handles: preloader, navbar, theme, mobile menu, scroll progress,
   floating buttons, modals, bubbles, cursor, reveal-on-scroll, back-to-top,
   live booking toast, newsletter/offer popups, lazy load.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------------- Preloader ---------------- */
  function initPreloader() {
    const pre = document.getElementById("preloader");
    if (!pre) return;
    const fill = pre.querySelector(".preloader-fill");
    const pct = pre.querySelector(".preloader-pct");
    let progress = 0;
    const timer = setInterval(() => {
      progress += Math.random() * 18 + 6;
      if (progress >= 100) {
        progress = 100;
        clearInterval(timer);
        setTimeout(() => pre.classList.add("hide"), 280);
      }
      if (fill) fill.style.width = progress + "%";
      if (pct) pct.textContent = Math.floor(progress) + "%";
    }, 160);
    // Safety net
    window.addEventListener("load", () => {
      setTimeout(() => pre.classList.add("hide"), 1400);
    });
  }

  /* ---------------- Scroll progress bar ---------------- */
  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;
    window.addEventListener("scroll", () => {
      const h = document.documentElement;
      const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
      bar.style.width = scrolled + "%";
    }, { passive: true });
  }

  /* ---------------- Navbar scroll state ---------------- */
  function initNavbar() {
    const header = document.querySelector("header.site-header");
    if (!header) return;
    const toggle = () => {
      if (window.scrollY > 40) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    toggle();
    window.addEventListener("scroll", toggle, { passive: true });

    // Highlight active link
    const path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(a => {
      const href = a.getAttribute("href");
      if (href === path || (path === "" && href === "index.html")) a.classList.add("active");
    });
  }

  /* ---------------- Mobile menu ---------------- */
  function initMobileMenu() {
    const burger = document.querySelector(".hamburger");
    const menu = document.querySelector(".mobile-menu");
    const overlay = document.querySelector(".menu-overlay");
    if (!burger || !menu) return;
    const close = () => { burger.classList.remove("open"); menu.classList.remove("open"); overlay?.classList.remove("open"); document.body.style.overflow = ""; };
    const open = () => { burger.classList.add("open"); menu.classList.add("open"); overlay?.classList.add("open"); document.body.style.overflow = "hidden"; };
    burger.addEventListener("click", () => {
      burger.classList.contains("open") ? close() : open();
    });
    overlay?.addEventListener("click", close);
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
  }

  /* ---------------- Theme toggle (dark/light) ---------------- */
  function initTheme() {
    const root = document.documentElement;
    const saved = localStorage.getItem("h2o_theme");
    if (saved) root.setAttribute("data-theme", saved);
    document.querySelectorAll(".theme-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const current = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", current);
        localStorage.setItem("h2o_theme", current);
      });
    });
  }

  /* ---------------- Back to top ---------------- */
  function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;
    window.addEventListener("scroll", () => {
      btn.classList.toggle("show", window.scrollY > 500);
    }, { passive: true });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------------- Ripple effect ---------------- */
  function initRipple() {
    document.querySelectorAll(".btn, .filter-chip, .fab").forEach(el => {
      el.classList.add("ripple-el");
      el.addEventListener("click", function (e) {
        const rect = this.getBoundingClientRect();
        const dot = document.createElement("span");
        const size = Math.max(rect.width, rect.height);
        dot.className = "ripple-dot";
        dot.style.width = dot.style.height = size + "px";
        dot.style.left = (e.clientX - rect.left - size / 2) + "px";
        dot.style.top = (e.clientY - rect.top - size / 2) + "px";
        this.appendChild(dot);
        setTimeout(() => dot.remove(), 650);
      });
    });
  }

  /* ---------------- Floating bubbles ---------------- */
  function spawnBubbles(container, count) {
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const b = document.createElement("span");
      b.className = "bubble";
      const size = Math.random() * 26 + 8;
      b.style.width = size + "px";
      b.style.height = size + "px";
      b.style.left = Math.random() * 100 + "%";
      b.style.animationDuration = (Math.random() * 10 + 8) + "s";
      b.style.animationDelay = (Math.random() * 10) + "s";
      container.appendChild(b);
    }
  }
  function initBubbles() {
    document.querySelectorAll(".bubble-field").forEach(f => spawnBubbles(f, 14));
  }

  /* ---------------- Scroll reveal ---------------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-zoom");
    if (!("IntersectionObserver" in window)) {
      items.forEach(i => i.classList.add("in"));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(i => obs.observe(i));
  }

  /* ---------------- Animated counters ---------------- */
  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
        const duration = 1800;
        const start = performance.now();
        function tick(now) {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = decimals ? val.toFixed(decimals) : Math.floor(val).toLocaleString("en-IN");
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = decimals ? target.toFixed(decimals) : target.toLocaleString("en-IN");
        }
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(c => obs.observe(c));
  }

  /* ---------------- Purity meter (signature hero element) ---------------- */
  function initPurityMeter() {
    const fill = document.querySelector(".purity-fill");
    const value = document.querySelector(".purity-value");
    if (!fill) return;
    const target = 99.9;
    setTimeout(() => { fill.style.height = "86%"; }, 500);
    if (value) {
      let v = 0;
      const dur = 2200;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        v = target * (1 - Math.pow(1 - p, 3));
        value.textContent = v.toFixed(1) + "%";
        if (p < 1) requestAnimationFrame(tick);
        else value.textContent = target.toFixed(1) + "%";
      }
      requestAnimationFrame(tick);
    }
  }

  /* ---------------- Typing text animation ---------------- */
  function initTyping() {
    const el = document.querySelector(".sub-typed");
    if (!el) return;
    const phrases = JSON.parse(el.dataset.phrases || "[]");
    if (!phrases.length) return;
    let phraseIdx = 0, charIdx = 0, deleting = false;
    el.innerHTML = '<span class="typed-text"></span><span class="typed-cursor"></span>';
    const span = el.querySelector(".typed-text");
    function loop() {
      const current = phrases[phraseIdx];
      if (!deleting) {
        span.textContent = current.slice(0, ++charIdx);
        if (charIdx === current.length) { deleting = true; setTimeout(loop, 1600); return; }
      } else {
        span.textContent = current.slice(0, --charIdx);
        if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
      }
      setTimeout(loop, deleting ? 35 : 65);
    }
    loop();
  }

  /* ---------------- Modal system (generic) ---------------- */
  function openModal(id) {
    const m = document.getElementById(id);
    if (m) { m.classList.add("open"); document.body.style.overflow = "hidden"; }
  }
  function closeModal(id) {
    const m = document.getElementById(id);
    if (m) { m.classList.remove("open"); document.body.style.overflow = ""; }
  }
  window.H2O_openModal = openModal;
  window.H2O_closeModal = closeModal;

  function initModals() {
    document.querySelectorAll("[data-open-modal]").forEach(btn => {
      btn.addEventListener("click", () => openModal(btn.dataset.openModal));
    });
    document.querySelectorAll(".modal-overlay").forEach(overlay => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal(overlay.id);
      });
      overlay.querySelectorAll(".modal-close").forEach(c => c.addEventListener("click", () => closeModal(overlay.id)));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") document.querySelectorAll(".modal-overlay.open").forEach(m => closeModal(m.id));
    });
  }

  /* ---------------- Offer popup (once per session) ---------------- */
  function initOfferPopup() {
    const modal = document.getElementById("offer-modal");
    if (!modal) return;
    if (sessionStorage.getItem("h2o_offer_shown")) return;
    setTimeout(() => {
      openModal("offer-modal");
      sessionStorage.setItem("h2o_offer_shown", "1");
    }, 4500);
  }

  /* ---------------- Newsletter popup (exit intent + delay fallback) ---------------- */
  function initNewsletterPopup() {
    const modal = document.getElementById("newsletter-modal");
    if (!modal) return;
    if (localStorage.getItem("h2o_newsletter_dismissed")) return;
    let shown = false;
    function trigger() {
      if (shown) return;
      shown = true;
      openModal("newsletter-modal");
    }
    document.addEventListener("mouseout", (e) => {
      if (e.clientY < 10) trigger();
    });
    setTimeout(trigger, 25000);
    modal.addEventListener("click", (e) => {
      if (e.target.closest(".modal-close") || e.target === modal) {
        localStorage.setItem("h2o_newsletter_dismissed", "1");
      }
    });
    const form = modal.querySelector("form");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      localStorage.setItem("h2o_newsletter_dismissed", "1");
      modal.querySelector(".nl-form").style.display = "none";
      modal.querySelector(".nl-success").style.display = "block";
      setTimeout(() => closeModal("newsletter-modal"), 2200);
    });
  }

  /* ---------------- Fake live booking toast ---------------- */
  function initLiveToast() {
    const toast = document.getElementById("live-toast");
    if (!toast || typeof LIVE_FEED === "undefined") return;
    const strong = toast.querySelector("strong");
    const span = toast.querySelector("span");
    const closeBtn = toast.querySelector(".close-toast");
    let idx = 0;
    let paused = false;
    closeBtn?.addEventListener("click", () => { toast.classList.remove("show"); paused = true; });

    function showNext() {
      if (paused) return;
      const item = LIVE_FEED[idx % LIVE_FEED.length];
      idx++;
      strong.textContent = `Customer from ${item.city}`;
      span.textContent = `${item.action} · just now`;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 4200);
    }
    setTimeout(showNext, 6000);
    setInterval(showNext, 13000);
  }

  /* ---------------- Custom cursor (desktop only) ---------------- */
  function initCursor() {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cursor-dot";
    ring.className = "cursor-ring";
    document.body.append(dot, ring);
    let rx = 0, ry = 0, mx = 0, my = 0;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + "px"; dot.style.top = my + "px";
    });
    function animate() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.left = rx + "px"; ring.style.top = ry + "px";
      requestAnimationFrame(animate);
    }
    animate();
    document.querySelectorAll("a, button, .card, .btn").forEach(el => {
      el.addEventListener("mouseenter", () => ring.classList.add("grow"));
      el.addEventListener("mouseleave", () => ring.classList.remove("grow"));
    });
  }

  /* ---------------- Card tilt (mouse hover effect) ---------------- */
  function initTilt() {
    document.querySelectorAll(".tilt-card").forEach(card => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", px + "%");
        card.style.setProperty("--my", py + "%");
        const rotX = ((py - 50) / 50) * -6;
        const rotY = ((px - 50) / 50) * 6;
        card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  /* ---------------- Lazy load images ---------------- */
  function initLazyLoad() {
    const imgs = document.querySelectorAll("img.lazy[data-src]");
    if (!("IntersectionObserver" in window)) {
      imgs.forEach(img => { img.src = img.dataset.src; img.classList.add("loaded"); });
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.onload = () => img.classList.add("loaded");
          obs.unobserve(img);
        }
      });
    }, { rootMargin: "150px" });
    imgs.forEach(img => obs.observe(img));
  }

  /* ---------------- Wishlist badge sync ---------------- */
  function updateWishlistBadge() {
    const badge = document.getElementById("wishlist-badge");
    if (!badge) return;
    const list = JSON.parse(localStorage.getItem("h2o_wishlist") || "[]");
    badge.textContent = list.length;
    badge.style.display = list.length ? "flex" : "none";
  }
  window.H2O_updateWishlistBadge = updateWishlistBadge;

  /* ---------------- Init all ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initScrollProgress();
    initNavbar();
    initMobileMenu();
    initTheme();
    initBackToTop();
    initRipple();
    initBubbles();
    initReveal();
    initCounters();
    initPurityMeter();
    initTyping();
    initModals();
    initOfferPopup();
    initNewsletterPopup();
    initLiveToast();
    initCursor();
    initTilt();
    initLazyLoad();
    updateWishlistBadge();

    // Smooth scroll for in-page anchors
    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(a => {
      a.addEventListener("click", (e) => {
        const target = document.querySelector(a.getAttribute("href"));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth", block: "start" }); }
      });
    });
  });
})();
