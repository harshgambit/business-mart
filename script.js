const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");
menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const glow = document.querySelector(".cursor-glow");
if (glow && window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("pointermove", event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

const customCursor = document.querySelector(".custom-cursor");
if (customCursor && window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("pointermove", event => {
    customCursor.style.left = `${event.clientX}px`;
    customCursor.style.top = `${event.clientY}px`;
  }, { passive: true });
  document.querySelectorAll("a, button, summary").forEach(item => {
    item.addEventListener("pointerenter", () => { customCursor.style.transform = "translate(-50%,-50%) scale(1.55)"; });
    item.addEventListener("pointerleave", () => { customCursor.style.transform = "translate(-50%,-50%) scale(1)"; });
  });
}

// Scroll progress and active navigation state.
const progressBar = document.querySelector(".scroll-progress span");
const navLinks = [...document.querySelectorAll(".desktop-nav a")];
const trackedSections = navLinks
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

let scrollTicking = false;
const updateScrollUI = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  if (progressBar) progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  scrollTicking = false;
};
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollUI);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollUI();

if ("IntersectionObserver" in window && trackedSections.length) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  trackedSections.forEach(section => sectionObserver.observe(section));
}

// Avoid leaving the custom pointer visible over touch devices or after tab changes.
document.addEventListener("visibilitychange", () => {
  if (document.hidden && customCursor) customCursor.style.opacity = "0";
  else if (customCursor) customCursor.style.opacity = "1";
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav?.classList.contains("open")) {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
    menuButton?.focus();
  }
});


// Footer contact form — sends enquiries through the server-side Web3Forms proxy.
const contactForm = document.querySelector("#contact-form");
const contactSubmit = document.querySelector("#contact-submit");
const formFeedback = document.querySelector("#form-feedback");
contactForm?.addEventListener("submit", async event => {
  event.preventDefault();
  if (!contactForm.reportValidity() || contactSubmit?.disabled) return;
  const formData = new FormData(contactForm);
  const payload = Object.fromEntries(formData.entries());
  if (payload.botcheck) return;
  if (contactSubmit) { contactSubmit.disabled = true; contactSubmit.textContent = "Sending..."; }
  if (formFeedback) { formFeedback.className = "form-feedback"; formFeedback.textContent = "Sending your enquiry securely..."; }
  try {
    const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.success) throw new Error(result.message || "The email service rejected this enquiry. Please try again later.");
    contactForm.reset();
    if (formFeedback) { formFeedback.className = "form-feedback is-success"; formFeedback.textContent = "Thanks for reaching out. Your message has been sent successfully."; }
  } catch (error) {
    if (formFeedback) { formFeedback.className = "form-feedback is-error"; formFeedback.textContent = error instanceof Error ? error.message : "Something went wrong. Please try again in a moment."; }
  } finally {
    if (contactSubmit) { contactSubmit.disabled = false; contactSubmit.textContent = "Send Message ↗"; }
  }
});
