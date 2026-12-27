import { LogoMark } from "./Logo.jsx";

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
        <p className="hero-eyebrow reveal"><span className="eyebrow-dot" aria-hidden="true" /> Digital growth for the modern business <span className="eyebrow-line" aria-hidden="true" /> Indore · India &amp; Worldwide</p>
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title" className="hero-brand reveal">
              <span className="verb">We Build</span>
              <span className="verb"><em className="serif-accent">Digital</em></span>
              <span className="verb">Growth.</span>
            </h1>
            <p className="hero-lead reveal">Web, SEO, AEO, AI and strategy, brought together into one connected system for businesses that want to be found, trusted and chosen.</p>
            <div className="hero-actions reveal">
              <a className="btn btn-primary" href="#contact" data-service="New project enquiry" onClick={() => onService("New project enquiry")}>Start a project <span aria-hidden="true">↗</span></a>
              <a className="btn btn-ghost" href="#services">Explore our services <span aria-hidden="true">→</span></a>
            </div>
            <p className="hero-note-line reveal"><span aria-hidden="true">✳</span> Indore-based <span aria-hidden="true">·</span> Backed by Metal-India LLP <span aria-hidden="true">·</span> Serving India &amp; worldwide</p>
          </div>

          <div className="status-panel motion-card reveal" role="img" aria-label="Illustrative Business Mart growth systems status panel">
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
          </div>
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
        {SPECS.map((spec) => (
          <div className="spec-item reveal" key={spec.no}>
            <span className="spec-no">{spec.no}</span>
            <div><b>{spec.title}</b><small>{spec.sub}</small></div>
          </div>
        ))}
      </div>
    </div>
  );
}
