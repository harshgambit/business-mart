/* Business Mart: interaction layer
   Mobile nav · scroll reveal · active section · enquiry form.
   Form contract (unchanged): POST /api/contact
   { name, email, subject, message, botcheck } -> { success, message } */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Logo tap: smooth scroll to top ---------- */
  document.querySelectorAll('a.brand[href="#top"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      try { history.replaceState(null, "", "#top"); } catch (e) {}
    });
  });

  /* ---------- Mobile navigation ---------- */
  var menuButton = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    if (!nav || !menuButton) return;
    nav.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }
  function menuIsOpen() {
    return !!(nav && nav.classList.contains("open"));
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () { setMenu(!menuIsOpen()); });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuIsOpen()) {
        setMenu(false);
        menuButton.focus();
      }
    });
    window.matchMedia("(min-width: 1101px)").addEventListener("change", function (event) {
      if (event.matches) setMenu(false);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Scroll progress, header state, active nav ---------- */
  var header = document.querySelector(".site-header");
  var progressBar = document.querySelector(".scroll-progress span");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var trackedSections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  var ticking = false;
  function updateScrollUI() {
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progressBar) {
      progressBar.style.transform = "scaleX(" + Math.min(1, Math.max(0, progress)) + ")";
    }
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollUI);
      ticking = true;
    }
  }, { passive: true });
  updateScrollUI();

  if ("IntersectionObserver" in window && trackedSections.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    trackedSections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ---------- FAQ: one answer open at a time ---------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll(".faq-item"));
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- Service pre-fill ---------- */
  var contactForm = document.getElementById("contact-form");
  var subjectInput = document.getElementById("field-subject");
  var subjectTouched = false;
  if (subjectInput) {
    subjectInput.addEventListener("input", function () { subjectTouched = true; });
  }
  document.querySelectorAll("[data-service]").forEach(function (link) {
    link.addEventListener("click", function () {
      var service = link.getAttribute("data-service");
      if (subjectInput && service && !subjectTouched) {
        subjectInput.value = service;
      }
      clearFieldError(subjectInput);
      if (contactForm) {
        contactForm.classList.add("is-highlighted");
        window.setTimeout(function () { contactForm.classList.remove("is-highlighted"); }, 1800);
      }
    });
  });

  /* ---------- Enquiry form ---------- */
  var submitButton = document.getElementById("contact-submit");
  var formFeedback = document.getElementById("form-feedback");
  var DEFAULT_FEEDBACK = formFeedback ? formFeedback.textContent : "";
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var fieldRules = [
    {
      input: document.getElementById("field-name"),
      error: document.getElementById("error-name"),
      validate: function (v) { return v.trim().length >= 2; },
      message: "Please enter your name (at least 2 characters)."
    },
    {
      input: document.getElementById("field-email"),
      error: document.getElementById("error-email"),
      validate: function (v) { return EMAIL_RE.test(v.trim()); },
      message: "Please enter a valid email address, e.g. you@example.com."
    },
    {
      input: document.getElementById("field-subject"),
      error: document.getElementById("error-subject"),
      validate: function (v) { return v.trim().length >= 3; },
      message: "Please add a short subject (at least 3 characters)."
    },
    {
      input: document.getElementById("field-message"),
      error: document.getElementById("error-message"),
      validate: function (v) { return v.trim().length >= 10; },
      message: "Please tell us a little more (at least 10 characters)."
    }
  ];

  function showFieldError(rule) {
    if (!rule.input) return false;
    var valid = rule.validate(rule.input.value || "");
    rule.input.setAttribute("aria-invalid", String(!valid));
    if (rule.error) {
      rule.error.textContent = valid ? "" : rule.message;
      rule.error.hidden = valid;
    }
    return valid;
  }

  function clearFieldError(input) {
    if (!input) return;
    input.removeAttribute("aria-invalid");
    var errorId = input.getAttribute("aria-describedby");
    if (errorId && errorId.indexOf("error-") === 0) {
      var errorEl = document.getElementById(errorId);
      if (errorEl) { errorEl.textContent = ""; errorEl.hidden = true; }
    }
  }

  fieldRules.forEach(function (rule) {
    if (!rule.input) return;
    rule.input.addEventListener("input", function () { clearFieldError(rule.input); });
    rule.input.addEventListener("blur", function () {
      if (rule.input.value.trim() !== "") showFieldError(rule);
    });
  });

  function setFeedback(text, state) {
    if (!formFeedback) return;
    formFeedback.textContent = text;
    formFeedback.className = "form-feedback" + (state ? " is-" + state : "");
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (submitButton && submitButton.disabled) return;

      var firstInvalid = null;
      fieldRules.forEach(function (rule) {
        if (!showFieldError(rule) && !firstInvalid) firstInvalid = rule.input;
      });
      if (firstInvalid) {
        setFeedback("Please check the highlighted fields and try again.", "error");
        firstInvalid.focus();
        return;
      }

      var formData = new FormData(contactForm);
      var payload = Object.fromEntries(formData.entries());

      /* Honeypot filled = bot. Pretend success, send nothing. */
      if (payload.botcheck) {
        contactForm.reset();
        setFeedback("Thanks for reaching out. Your message has been sent successfully.", "success");
        return;
      }

      var originalButtonHTML = submitButton ? submitButton.innerHTML : "";
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending…";
      }
      setFeedback("Sending your enquiry securely…", "");

      try {
        var response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        var result = await response.json().catch(function () { return {}; });
        if (!response.ok || !result.success) {
          throw new Error(result.message || "We couldn’t send your enquiry just now. Please try again in a moment.");
        }
        contactForm.reset();
        subjectTouched = false;
        fieldRules.forEach(function (rule) { clearFieldError(rule.input); });
        setFeedback("Thanks for reaching out. Your message has been sent. We’ll reply by email with clear next steps.", "success");
        if (submitButton) submitButton.innerHTML = "Message sent ✓";
        window.setTimeout(function () {
          if (submitButton) submitButton.innerHTML = originalButtonHTML;
          setFeedback(DEFAULT_FEEDBACK, "");
        }, 6000);
      } catch (error) {
        setFeedback(
          error instanceof Error && error.message
            ? error.message
            : "Something went wrong. Please try again in a moment.",
          "error"
        );
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }


  /* ---------- Day / night mode toggle ---------- */
  var themeToggle = document.getElementById("theme-toggle");
  function syncThemeButton() {
    if (!themeToggle) return;
    var isDay = document.documentElement.getAttribute("data-theme") === "day";
    themeToggle.setAttribute("aria-pressed", String(isDay));
    themeToggle.setAttribute("aria-label", isDay ? "Switch to night mode" : "Switch to day mode");
    themeToggle.title = isDay ? "Night mode" : "Day mode";
  }
  syncThemeButton();
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var root = document.documentElement;
      var isDayNow = root.getAttribute("data-theme") !== "day";
      root.classList.add("theme-switching");
      if (isDayNow) root.setAttribute("data-theme", "day");
      else root.removeAttribute("data-theme");
      try { localStorage.setItem("bm-theme", isDayNow ? "day" : "night"); } catch (e) {}
      syncThemeButton();
      window.setTimeout(function () { root.classList.remove("theme-switching"); }, 600);
    });
  }

  /* ---------- Animated cards: pointer tilt + spotlight (fine pointers only) ---------- */
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".motion-card").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        if (!card.classList.contains("is-visible")) return;
        var rect = card.getBoundingClientRect();
        var px = (event.clientX - rect.left) / rect.width;
        var py = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        var rotateY = (px - 0.5) * 10;
        var rotateX = (0.5 - py) * 10;
        card.style.transform = "perspective(1100px) rotateX(" + rotateX.toFixed(2) + "deg) rotateY(" + rotateY.toFixed(2) + "deg)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
  }
})();
