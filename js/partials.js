/* ==========================================================================
   Shared Partials: Navbar, Footer, Floating Buttons, Global Modals
   Injected at load time so every page stays in sync from one source.
   ========================================================================== */

(function () {
  "use strict";

  const NAV_LINKS = [
    ["index.html", "Home"],
    ["about.html", "About"],
    ["services.html", "Services"],
    ["products.html", "Products"],
    ["gallery.html", "Gallery"],
    ["testimonials.html", "Testimonials"],
    ["amc.html", "AMC"],
    ["blog.html", "Blog"],
    ["faq.html", "FAQ"],
    ["career.html", "Career"],
    ["contact.html", "Contact"],
  ];

  function navHTML() {
    return `
    <div class="container nav-inner">
      <a href="index.html" class="brand">
        <span class="brand-mark">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8 8 5 11.5 5 15a7 7 0 0 0 14 0c0-3.5-3-7-7-13z"/></svg>
        </span>
        <span>H2O Care<small>Technologies</small></span>
      </a>
      <nav class="nav-links">
        ${NAV_LINKS.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}
      </nav>
      <div class="nav-actions">
        <button class="icon-btn theme-toggle" aria-label="Toggle theme">
          <svg class="moon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>
          <svg class="sun" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        </button>
        <a href="products.html#wishlist" class="icon-btn" aria-label="Wishlist" style="position:relative;">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
          <span class="badge-count" id="wishlist-badge" style="display:none;">0</span>
        </a>
        <a href="book-service.html" class="btn btn-primary btn-sm">Book Service</a>
        <button class="hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
      </div>
    </div>`;
  }

  function mobileMenuHTML() {
    return `
    <div class="menu-overlay"></div>
    <div class="mobile-menu">
      ${NAV_LINKS.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}
      <a href="book-service.html" class="btn btn-primary btn-block" style="margin-top:20px;">Book Service</a>
    </div>`;
  }

  function footerHTML() {
    const c = window.COMPANY || {};
    return `
    <div class="container footer-grid">
      <div class="footer-col">
        <div class="footer-brand">
          <span class="brand-mark"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8 8 5 11.5 5 15a7 7 0 0 0 14 0c0-3.5-3-7-7-13z"/></svg></span>
          <span>${c.name || "H2O Care Technologies"}</span>
        </div>
        <p>Engineering pure, safe water for homes and businesses across Tamil Nadu — one certified installation and honest service visit at a time.</p>
        <div class="social-row">
          <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5H16l.5-3H13.5V8.2c0-.87.24-1.46 1.5-1.46H16.6V4.14C16.3 4.1 15.3 4 14.1 4c-2.5 0-4.2 1.53-4.2 4.33v2.17H7.4v3h2.5V21h3.6z"/></svg></a>
          <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
          <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg></a>
          <a href="#" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2z" opacity="0"/><path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.5.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.5.1-.6l.4-.5c.1-.1.2-.3.2-.4.1-.2 0-.3 0-.4-.1-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.3-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 4 3.5.6.2 1 .4 1.3.5.6.2 1.1.1 1.5.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.3z"/><path d="M12 2a10 10 0 1 0 5.3 18.5L22 22l-1.5-4.5A10 10 0 0 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8 8 0 1 1 12 20z"/></svg></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="career.html">Careers</a></li>
          <li><a href="blog.html">Blog</a></li>
          <li><a href="gallery.html">Gallery</a></li>
          <li><a href="testimonials.html">Testimonials</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="services.html">RO Installation</a></li>
          <li><a href="services.html">RO Repair &amp; Maintenance</a></li>
          <li><a href="amc.html">AMC Plans</a></li>
          <li><a href="services.html">Commercial &amp; Industrial RO</a></li>
          <li><a href="book-service.html">Emergency Service</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <ul>
          <li>${c.address || ""}</li>
          <li><a href="tel:${c.phoneRaw}">${c.phone || ""}</a></li>
          <li><a href="mailto:${c.email}">${c.email || ""}</a></li>
          <li>${c.hours || ""}</li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© 2026 ${c.name || "H2O Care Technologies"}. All rights reserved.</span>
      <div>
        <a href="privacy.html">Privacy Policy</a>
        <a href="terms.html">Terms of Service</a>
      </div>
    </div>
    <svg class="footer-waves" viewBox="0 0 1440 120" preserveAspectRatio="none"><path fill="rgba(8,145,178,0.15)" d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z"/></svg>
    `;
  }

  function floatStackHTML() {
    const c = window.COMPANY || {};
    return `
    <div class="float-stack">
      <button class="fab fab-top" id="back-to-top" aria-label="Back to top">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
      </button>
      <a class="fab fab-whatsapp" href="https://wa.me/${c.phoneRaw || ''}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 5.3 18.5L22 22l-1.5-4.5A10 10 0 0 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8 8 0 1 1 12 20z"/><path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.5.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.5.1-.6l.4-.5c.1-.1.2-.3.2-.4.1-.2 0-.3 0-.4-.1-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.3-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 4 3.5.6.2 1 .4 1.3.5.6.2 1.1.1 1.5.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.3z"/></svg>
      </a>
      <a class="fab fab-call" href="tel:${c.phoneRaw || ''}" aria-label="Call now">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8.1 9.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.9 2.2z"/></svg>
      </a>
      <a class="fab fab-mail" href="mailto:${c.email || ''}" aria-label="Email us">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v16H4z"/><path d="M22 6l-10 7L2 6"/></svg>
      </a>
    </div>
    <div id="live-toast">
      <span class="dot"></span>
      <div><strong>Customer</strong><span>just booked</span></div>
      <button class="close-toast" aria-label="Dismiss">✕</button>
    </div>`;
  }

  function scrollProgressHTML() { return `<div id="scroll-progress"></div>`; }
  function preloaderHTML() {
    return `
    <div id="preloader">
      <div class="preloader-logo">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8 8 5 11.5 5 15a7 7 0 0 0 14 0c0-3.5-3-7-7-13z"/></svg>
        H2O Care Technologies
      </div>
      <div class="preloader-meter"><div class="preloader-fill"></div></div>
      <div class="preloader-pct">0%</div>
    </div>`;
  }

  function globalModalsHTML() {
    const c = window.COMPANY || {};
    const offer = (window.OFFERS || [{}])[0];
    return `
    <!-- Offer popup -->
    <div class="modal-overlay" id="offer-modal">
      <div class="modal-box">
        <button class="modal-close" aria-label="Close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
        <h3>Limited Time Offer</h3>
        <p>${offer?.text || "Special discount on your first service."}</p>
        <div class="offer-code">${offer?.code || "H2OFIRST200"}</div>
        <p style="font-size:0.85rem;">${offer?.validity || ""}</p>
        <a href="book-service.html" class="btn btn-white btn-block">Claim Offer &amp; Book Now</a>
      </div>
    </div>

    <!-- Newsletter popup -->
    <div class="modal-overlay" id="newsletter-modal">
      <div class="modal-box">
        <button class="modal-close" aria-label="Close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
        <div class="nl-form">
          <div class="nl-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v16H4z"/><path d="M4 6l8 7 8-7"/></svg></div>
          <h3>Stay Updated on Water Care Tips</h3>
          <p style="color:var(--text-soft);">Subscribe for maintenance reminders, seasonal offers &amp; water quality tips.</p>
          <form style="margin-top:20px;">
            <div class="form-group"><input type="email" class="form-control" placeholder="Enter your email" required></div>
            <button type="submit" class="btn btn-primary btn-block">Subscribe</button>
          </form>
        </div>
        <div class="nl-success" style="display:none;">
          <div class="success-check">
            <svg viewBox="0 0 52 52"><circle class="success-circle" cx="26" cy="26" r="24" fill="none" stroke="#059669" stroke-width="3"/><path class="tick-path" fill="none" stroke="#059669" stroke-width="4" d="M14 27l7 7 16-16"/></svg>
          </div>
          <h3>You're subscribed!</h3>
        </div>
      </div>
    </div>

    <!-- Enquiry modal (from products) -->
    <div class="modal-overlay" id="enquiry-modal">
      <div class="modal-box">
        <button class="modal-close" aria-label="Close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
        <h3>Enquire About <span data-product-name style="color:var(--cyan);">this product</span></h3>
        <form id="enquiry-form" style="margin-top:20px;">
          <input type="hidden" name="product">
          <div class="form-group">
            <label>Full Name <span class="req">*</span></label>
            <input type="text" class="form-control" name="name" data-validate="name">
            <span class="field-error"></span>
          </div>
          <div class="form-group">
            <label>Phone Number <span class="req">*</span></label>
            <input type="tel" class="form-control" name="phone" data-validate="phone">
            <span class="field-error"></span>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Send Enquiry</button>
        </form>
      </div>
    </div>

    <!-- Quick view modal -->
    <div class="modal-overlay" id="quickview-modal">
      <div class="modal-box" style="max-width:820px;">
        <button class="modal-close" aria-label="Close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
        <div class="qv-body"></div>
      </div>
    </div>

    <!-- Booking success modal -->
    <div class="modal-overlay" id="booking-success-modal">
      <div class="modal-box text-center">
        <button class="modal-close" aria-label="Close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
        <div class="success-check">
          <svg viewBox="0 0 52 52"><circle class="success-circle" cx="26" cy="26" r="24" fill="none" stroke="#059669" stroke-width="3"/><path class="tick-path" fill="none" stroke="#059669" stroke-width="4" d="M14 27l7 7 16-16"/></svg>
        </div>
        <h3>Booking Confirmed!</h3>
        <p style="color:var(--text-soft);">Thank you, <strong data-booking-name></strong>. Your reference ID is <strong data-booking-id></strong>. Our team will call to confirm your appointment shortly.</p>
        <a href="index.html" class="btn btn-primary btn-block" style="margin-top:18px;">Back to Home</a>
      </div>
    </div>

    <!-- Contact success modal -->
    <div class="modal-overlay" id="contact-success-modal">
      <div class="modal-box text-center">
        <button class="modal-close" aria-label="Close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
        <div class="success-check">
          <svg viewBox="0 0 52 52"><circle class="success-circle" cx="26" cy="26" r="24" fill="none" stroke="#059669" stroke-width="3"/><path class="tick-path" fill="none" stroke="#059669" stroke-width="4" d="M14 27l7 7 16-16"/></svg>
        </div>
        <h3>Message Sent!</h3>
        <p style="color:var(--text-soft);">Thanks for reaching out — our team typically responds within a few hours.</p>
      </div>
    </div>

    <!-- Lightbox -->
    <div class="lightbox" id="lightbox">
      <button class="lightbox-close" id="lightbox-close" aria-label="Close">✕</button>
      <button class="lightbox-nav prev" id="lightbox-prev" aria-label="Previous">‹</button>
      <img src="" alt="">
      <button class="lightbox-nav next" id="lightbox-next" aria-label="Next">›</button>
      <div class="lightbox-caption"></div>
    </div>
    `;
  }

  function inject() {
    const header = document.querySelector("header.site-header");
    if (header) header.innerHTML = navHTML();
    const mmMount = document.getElementById("mobile-menu-mount");
    if (mmMount) mmMount.innerHTML = mobileMenuHTML();
    const footer = document.querySelector("footer.site-footer");
    if (footer) footer.innerHTML = footerHTML();
    const floatMount = document.getElementById("float-mount");
    if (floatMount) floatMount.innerHTML = floatStackHTML();
    const progressMount = document.getElementById("scroll-progress-mount");
    if (progressMount) progressMount.outerHTML = scrollProgressHTML();
    const preMount = document.getElementById("preloader-mount");
    if (preMount) preMount.outerHTML = preloaderHTML();
    const modalMount = document.getElementById("global-modals-mount");
    if (modalMount) modalMount.innerHTML = globalModalsHTML();
  }

  // Run before DOMContentLoaded consumers in app.js need the elements,
  // so we inject synchronously as soon as this script executes (placed early in body).
  inject();
})();
