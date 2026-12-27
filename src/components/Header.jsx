import { useEffect, useRef, useState } from "react";
import Brand from "./Logo.jsx";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#approach", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Header({ onService }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [isDay, setIsDay] = useState(
    () => document.documentElement.getAttribute("data-theme") === "day"
  );
  const progressRef = useRef(null);
  const menuButtonRef = useRef(null);

  /* Scroll progress bar + header background state */
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }
      setScrolled(window.scrollY > 8);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Active section highlighting in the nav */
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const sections = NAV_LINKS
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Close the mobile menu on Escape / when the viewport reaches desktop width */
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1101px)");
    const onMq = (event) => { if (event.matches) setMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextIsDay = !isDay;
    root.classList.add("theme-switching");
    if (nextIsDay) root.setAttribute("data-theme", "day");
    else root.removeAttribute("data-theme");
    try { localStorage.setItem("bm-theme", nextIsDay ? "day" : "night"); } catch (e) { /* ignore */ }
    setIsDay(nextIsDay);
    window.setTimeout(() => root.classList.remove("theme-switching"), 600);
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true"><span ref={progressRef} /></div>
      <header className={scrolled ? "site-header is-scrolled" : "site-header"} id="top">
        <div className="header-inner">
          <Brand />
          <nav className={menuOpen ? "site-nav open" : "site-nav"} id="site-nav" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active = activeId === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={active ? "is-active" : undefined}
                  aria-current={active ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <button
            className="theme-toggle"
            type="button"
            aria-pressed={isDay}
            aria-label={isDay ? "Switch to night mode" : "Switch to day mode"}
            title={isDay ? "Night mode" : "Day mode"}
            onClick={toggleTheme}
          >
            <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19" /></svg>
            <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 13.8A8.2 8.2 0 1 1 10.2 4 6.6 6.6 0 0 0 20 13.8Z" /></svg>
          </button>
          <a className="header-cta" href="#contact" onClick={() => onService("General enquiry")}>Start a project <span aria-hidden="true">↗</span></a>
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}
