import { LogoMark } from "./Logo.jsx";
import { motion } from "framer-motion";
import { fadeUp, viewportOnce, EASE } from "./Reveal.jsx";


const FLOW_BARS = [38, 52, 45, 63, 55, 70, 62, 78, 58, 72, 84, 66, 90, 74, 82, 95, 70, 84, 76, 92, 64, 78, 72, 88];

const STATUS_ROWS = [
  { label: "Website", value: "Operational" },
  { label: "Search & AI visibility", value: "Ready" },
  { label: "Automation", value: "Connected" },
];

export default function Hero({ onService }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell">
        <motion.p className="hero-eyebrow" variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.7, ease: EASE }}><span className="eyebrow-main"><span className="eyebrow-dot" aria-hidden="true" /> Digital growth for the modern business</span> <span className="eyebrow-line" aria-hidden="true" /> <span className="eyebrow-loc">Indore · India &amp; Worldwide</span></motion.p>
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.h1 id="hero-title" className="hero-brand" variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.75, delay: 0.08, ease: EASE }}>
              <span className="verb">We Build</span>
              <span className="verb"><em className="serif-accent">Digital</em></span>
              <span className="verb">Growth.</span>
            </motion.h1>
            <motion.p className="hero-lead" variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.7, delay: 0.2, ease: EASE }}>Web, SEO, AEO, AI and strategy, brought together into one connected system for businesses that want to be found, trusted and chosen.</motion.p>
            <motion.div className="hero-actions" variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.7, delay: 0.32, ease: EASE }}>
              <a className="btn btn-primary" href="#contact" data-service="New project enquiry" onClick={() => onService("New project enquiry")}>Start a project <span aria-hidden="true">↗</span></a>
              <a className="btn btn-ghost" href="#services">Explore our services <span aria-hidden="true">→</span></a>
            </motion.div>
            <motion.p className="hero-note-line" variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.7, delay: 0.44, ease: EASE }}><span aria-hidden="true">✳</span> Indore-based <span aria-hidden="true">·</span> Backed by Metal-India LLP <span aria-hidden="true">·</span> Serving India &amp; worldwide</motion.p>
          </div>

          <motion.div className="status-panel motion-card" role="img" aria-label="Illustrative Business Mart growth systems status panel" variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.8, delay: 0.3, ease: EASE }}>
            <div className="status-top">
              <span className="status-brand">
                <LogoMark className="status-logo" />
                <span>businessmart<small>growth systems</small></span>
              </span>
              <span className="status-running"><i aria-hidden="true" />Running</span>
            </div>
            <div className="status-env"><span>Growth environment</span><span className="status-env-live">/ Live</span></div>
            <p className="status-title">Ready to grow.</p>
            <ul className="status-rows">
              {STATUS_ROWS.map((row) => (
                <li key={row.label}><span>{row.label}</span><b><i className="dot-ok" aria-hidden="true" />{row.value}</b></li>
              ))}
            </ul>
            <div className="status-flow">
              <div className="status-flow-head"><span>Activity flow</span><span>Illustrative · 24h</span></div>
              <div className="flow-bars" aria-hidden="true">
                {FLOW_BARS.map((h, i) => (
                  <span key={i} style={{ "--h": `${h}%` }} />
                ))}
              </div>
              <div className="status-flow-axis" aria-hidden="true"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>Now</span></div>
            </div>
            <p className="status-terminal"><code>build · grow · lead</code><span>ready ↗</span></p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const SPECS = [
  { no: "01", title: "Five core services", sub: "Web to AI" },
  { no: "02", title: "Indore-based", sub: "Backed by Metal-India LLP" },
  { no: "03", title: "Clear scope", sub: "Confirmed before work begins" },
  { no: "04", title: "One connected plan", sub: "Strategy-led, start to finish" },
  { no: "05", title: "Clear next steps", sub: "After every enquiry" },
];

export function SpecStrip() {
  return (
    <div className="spec-strip" aria-label="Business Mart at a glance">
      <div className="shell spec-grid">
        {SPECS.map((spec, index) => (
          <motion.div className="spec-item" key={spec.no} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.6, delay: index * 0.07, ease: EASE }}>
            <span className="spec-no">{spec.no}</span>
            <div><b>{spec.title}</b><small>{spec.sub}</small></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
