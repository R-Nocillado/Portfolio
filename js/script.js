/* =========================================================
   Ryan Nocillado — Portfolio
   Theme toggle, mobile menu, basic contact form validation
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Theme toggle (persisted + respects OS preference) ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const THEME_KEY = "rn-theme";

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      themeToggle.setAttribute("aria-pressed", "true");
      themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
      root.removeAttribute("data-theme");
      themeToggle.setAttribute("aria-pressed", "false");
      themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
  }

  function getInitialTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  applyTheme(getInitialTheme());

  themeToggle.addEventListener("click", function () {
    const isDark = root.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function closeMenu() {
    mobileMenu.classList.remove("open");
    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }

  function openMenu() {
    mobileMenu.hidden = false;
    mobileMenu.classList.add("open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
  }

  menuToggle.addEventListener("click", function () {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  /* Close the mobile menu if the viewport grows back past the breakpoint */
  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) closeMenu();
  });

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const CONTACT_EMAIL = "r.nocillado4@gmail.com";

  const fields = [
    { id: "name", errorId: "name-error", message: "Please enter your name." },
    { id: "email", errorId: "email-error", message: "Please enter a valid email address." },
    { id: "message", errorId: "message-error", message: "Please add a short message (at least 10 characters)." }
  ];

  function validateField(field) {
    const input = document.getElementById(field.id);
    const error = document.getElementById(field.errorId);
    input.setAttribute("data-touched", "true");

    if (!input.checkValidity()) {
      error.textContent = field.message;
      return false;
    }
    error.textContent = "";
    return true;
  }

  fields.forEach(function (field) {
    const input = document.getElementById(field.id);
    input.addEventListener("blur", function () { validateField(field); });
    input.addEventListener("input", function () {
      if (input.getAttribute("data-touched") === "true") validateField(field);
    });
  });

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let allValid = true;
      fields.forEach(function (field) {
        if (!validateField(field)) allValid = false;
      });

      if (!allValid) {
        status.textContent = "Please fix the fields above before sending.";
        status.className = "form-status";
        return;
      }

      /* No server backend yet, so this opens the visitor's email client
         with everything pre-filled, addressed to CONTACT_EMAIL. Once a
         real backend or form service (e.g. Formspree) is wired up, swap
         this block for a fetch() call and keep the validation above. */
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      const subject = "Portfolio contact from " + name;
      const body = message + "\n\n— " + name + " (" + email + ")";
      const mailtoUrl =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      window.location.href = mailtoUrl;

      status.textContent = "Opening your email app to send this to " + CONTACT_EMAIL + "...";
      status.className = "form-status success";
      form.reset();
      fields.forEach(function (field) {
        document.getElementById(field.id).removeAttribute("data-touched");
      });
    });
  }
})();
