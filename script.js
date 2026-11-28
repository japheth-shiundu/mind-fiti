(function () {
  "use strict";

  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Hide loader once the page is ready
  const loader = document.getElementById("loader");
  const hideLoader = () => loader && loader.classList.add("hidden");
  if (document.readyState === "complete") {
    setTimeout(hideLoader, 400);
  } else {
    window.addEventListener("load", () => setTimeout(hideLoader, 400));
  }
  // Safety net so the loader never blocks the page
  setTimeout(hideLoader, 3000);

  // Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    const setOpen = (open) => {
      navToggle.setAttribute("aria-expanded", String(open));
      navLinks.classList.toggle("open", open);
    };

    navToggle.addEventListener("click", () => {
      setOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });

    // Close menu after picking a link
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  // Header shadow on scroll
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (header) header.style.boxShadow = window.scrollY > 10 ? "0 4px 20px rgba(31,45,39,0.06)" : "none";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal elements as they enter the viewport
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Contact form validation (no network submission; wire to your backend)
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  if (form) {
    const rules = {
      name: (v) => (v.trim() ? "" : "Please enter your name."),
      email: (v) => {
        if (!v.trim()) return "Please enter your email.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Please enter a valid email address.";
      },
      message: (v) => (v.trim().length >= 10 ? "" : "Please write at least 10 characters."),
    };

    const validateField = (field) => {
      const wrapper = field.closest(".field");
      const errorEl = form.querySelector(`[data-error-for="${field.name}"]`);
      const rule = rules[field.name];
      const message = rule ? rule(field.value) : "";
      wrapper.classList.toggle("invalid", Boolean(message));
      if (errorEl) errorEl.textContent = message;
      return !message;
    };

    form.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.closest(".field").classList.contains("invalid")) validateField(field);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fields = Array.from(form.querySelectorAll("input, textarea"));
      const allValid = fields.map(validateField).every(Boolean);

      if (!allValid) {
        status.textContent = "";
        const firstInvalid = form.querySelector(".field.invalid input, .field.invalid textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      status.textContent = "Thanks! We'll get back to you soon.";
      form.reset();
    });
  }
})();
