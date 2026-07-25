/* ==========================================================================
   Booking form: validation, multi-step UI, success animation, storage
   ========================================================================== */

(function () {
  "use strict";

  function validators() {
    return {
      name: v => v.trim().length >= 3 || "Please enter your full name (min 3 characters).",
      phone: v => /^[6-9]\d{9}$/.test(v.trim()) || "Enter a valid 10-digit Indian mobile number.",
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Enter a valid email address.",
      address: v => v.trim().length >= 8 || "Please enter your complete address.",
      service: v => !!v || "Please select a service.",
      date: v => !!v || "Please pick a preferred date.",
      time: v => !!v || "Please select a preferred time slot.",
    };
  }

  function validateForm(form) {
    const rules = validators();
    let valid = true;
    form.querySelectorAll("[data-validate]").forEach(field => {
      const rule = rules[field.dataset.validate];
      const group = field.closest(".form-group");
      if (!rule) return;
      const result = rule(field.value || "");
      if (result !== true) {
        valid = false;
        group.classList.add("has-error");
        const errEl = group.querySelector(".field-error");
        if (errEl) errEl.textContent = result;
        field.classList.add("error");
      } else {
        group.classList.remove("has-error");
        field.classList.remove("error");
      }
    });
    return valid;
  }

  function liveValidate(form) {
    form.querySelectorAll("[data-validate]").forEach(field => {
      field.addEventListener("blur", () => {
        const rules = validators();
        const rule = rules[field.dataset.validate];
        const group = field.closest(".form-group");
        if (!rule) return;
        const result = rule(field.value || "");
        if (result !== true) {
          group.classList.add("has-error");
          const errEl = group.querySelector(".field-error");
          if (errEl) errEl.textContent = result;
        } else {
          group.classList.remove("has-error");
        }
      });
    });
  }

  function saveFormDraft(form, key) {
    form.addEventListener("input", () => {
      const data = {};
      new FormData(form).forEach((v, k) => data[k] = v);
      localStorage.setItem(key, JSON.stringify(data));
    });
  }
  function loadFormDraft(form, key) {
    const saved = localStorage.getItem(key);
    if (!saved) return;
    try {
      const data = JSON.parse(saved);
      Object.entries(data).forEach(([k, v]) => {
        const field = form.querySelector(`[name="${k}"]`);
        if (field) field.value = v;
      });
    } catch (e) { /* ignore */ }
  }

  function saveBookingHistory(data) {
    const history = JSON.parse(localStorage.getItem("h2o_bookings") || "[]");
    history.unshift({ ...data, id: "BK" + Date.now(), date_created: new Date().toISOString() });
    localStorage.setItem("h2o_bookings", JSON.stringify(history.slice(0, 20)));
  }

  function initBookingForm() {
    const form = document.getElementById("booking-form");
    if (!form) return;
    loadFormDraft(form, "h2o_booking_draft");
    saveFormDraft(form, "h2o_booking_draft");
    liveValidate(form);

    // Multi-step
    const steps = form.querySelectorAll(".form-step");
    const stepIndicators = document.querySelectorAll(".step-indicator .step");
    let current = 0;

    function showStep(i) {
      steps.forEach((s, idx) => s.style.display = idx === i ? "block" : "none");
      stepIndicators.forEach((s, idx) => {
        s.classList.toggle("active", idx === i);
        s.classList.toggle("done", idx < i);
      });
      current = i;
    }
    if (steps.length) showStep(0);

    form.querySelectorAll("[data-next-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        const stepFields = steps[current].querySelectorAll("[data-validate]");
        let stepValid = true;
        const rules = validators();
        stepFields.forEach(field => {
          const rule = rules[field.dataset.validate];
          if (!rule) return;
          const group = field.closest(".form-group");
          const result = rule(field.value || "");
          if (result !== true) {
            stepValid = false;
            group.classList.add("has-error");
            const errEl = group.querySelector(".field-error");
            if (errEl) errEl.textContent = result;
          } else {
            group.classList.remove("has-error");
          }
        });
        if (stepValid && current < steps.length - 1) showStep(current + 1);
      });
    });
    form.querySelectorAll("[data-prev-step]").forEach(btn => {
      btn.addEventListener("click", () => { if (current > 0) showStep(current - 1); });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateForm(form)) {
        const firstError = form.querySelector(".has-error");
        firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      const data = {};
      new FormData(form).forEach((v, k) => data[k] = v);
      saveBookingHistory(data);
      localStorage.removeItem("h2o_booking_draft");
      showBookingSuccess(data);
      form.reset();
      showStep(0);
    });
  }

  function showBookingSuccess(data) {
    const modal = document.getElementById("booking-success-modal");
    if (!modal) return;
    const idEl = modal.querySelector("[data-booking-id]");
    if (idEl) idEl.textContent = "BK" + Date.now().toString().slice(-8);
    const nameEl = modal.querySelector("[data-booking-name]");
    if (nameEl) nameEl.textContent = data.name || "";
    window.H2O_openModal?.("booking-success-modal");
  }

  /* Contact form (single step) */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    liveValidate(form);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateForm(form)) {
        form.querySelector(".has-error")?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      window.H2O_openModal?.("contact-success-modal");
      form.reset();
    });
  }

  /* Enquiry modal form (from product quick view) */
  function initEnquiryForm() {
    const form = document.getElementById("enquiry-form");
    if (!form) return;
    liveValidate(form);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateForm(form)) return;
      window.H2O_closeModal?.("enquiry-modal");
      window.H2O_closeModal?.("quickview-modal");
      setTimeout(() => window.H2O_openModal?.("contact-success-modal"), 300);
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initBookingForm();
    initContactForm();
    initEnquiryForm();
  });
})();
