import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Header from "./components/Header.jsx";
import Hero, { SpecStrip } from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import About from "./components/About.jsx";
import Why from "./components/Why.jsx";
import Work from "./components/Work.jsx";
import Process from "./components/Process.jsx";
import Toolkit from "./components/Toolkit.jsx";
import Notes from "./components/Notes.jsx";
import Faq from "./components/Faq.jsx";
import Cta from "./components/Cta.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";
import BackToTop from "./components/BackToTop.jsx";

export default function App() {
  const [subject, setSubject] = useState("");
  const [subjectTouched, setSubjectTouched] = useState(false);

  /* Service pre-fill: card/CTAs set the enquiry subject (unless the visitor typed their own) */
  const handleService = useCallback(
    (service) => {
      if (service && !subjectTouched) setSubject(service);
      const form = document.getElementById("contact-form");
      if (form) {
        form.classList.add("is-highlighted");
        window.setTimeout(() => form.classList.remove("is-highlighted"), 1800);
      }
    },
    [subjectTouched]
  );

  const resetSubject = useCallback(() => {
    setSubject("");
    setSubjectTouched(false);
  }, []);

  /* Scroll reveal + pointer tilt for interactive (.motion-card) elements */
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = document.querySelectorAll(".reveal");

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
      var cleanupReveal = () => observer.disconnect();
    }

    let cleanupTilt = () => {};
    if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
      const controller = new AbortController();
      document.querySelectorAll(".motion-card").forEach((card) => {
        card.addEventListener("pointermove", (event) => {
          if (!card.classList.contains("is-visible")) return;
          const rect = card.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width;
          const py = (event.clientY - rect.top) / rect.height;
          card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
          card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
          const rotateY = (px - 0.5) * 10;
          const rotateX = (0.5 - py) * 10;
          card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        }, { signal: controller.signal });
        card.addEventListener("pointerleave", () => { card.style.transform = ""; }, { signal: controller.signal });
      });
      cleanupTilt = () => controller.abort();
    }

    return () => {
      if (typeof cleanupReveal === "function") cleanupReveal();
      cleanupTilt();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header onService={handleService} />
      <main id="main-content">
        <Hero onService={handleService} />
        <SpecStrip />
        <Services onService={handleService} />
        <About />
        <Why />
        <Work onService={handleService} />
        <Process />
        <Toolkit />
        <Notes onService={handleService} />
        <Faq onService={handleService} />
        <Cta onService={handleService} />
      </main>
      <Footer
        subject={subject}
        onSubjectChange={setSubject}
        subjectTouched={subjectTouched}
        onSubjectTouchedChange={setSubjectTouched}
        onSubjectReset={resetSubject}
      />
      <BackToTop />
      <WhatsAppFloat />
    </MotionConfig>
  );
}
