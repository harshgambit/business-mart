import { LogoMark } from "./Logo.jsx";
import { motion } from "framer-motion";
import { fadeUp, viewportOnce, EASE } from "./Reveal.jsx";
import Reveal from "./Reveal.jsx";

const CHECKLIST = [
  "Strategy-led, Indore-based team, backed by Metal-India LLP",
  "One connected plan across web, search, AI and systems",
  "Transparent communication at every step",
  "Built for startups through to established organizations",
];

const SYNC_ROWS = [
  { badge: "ST", title: "Strategy", sub: "Goals & roadmap" },
  { badge: "WB", title: "Web", sub: "Design & development" },
  { badge: "SV", title: "Search & AI", sub: "Visibility & discovery" },
  { badge: "AU", title: "Automation", sub: "Workflows & systems" },
];

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="shell">
        <div className="about-layout">
          <Reveal>
            <p className="kicker">About Business Mart</p>
            <h2 id="about-title">More than a web agency.<br /><span>Your digital growth partner.</span></h2>
            <p className="about-text">Business Mart brings together web development, search visibility, AI solutions and business strategy under one roof. Based in Indore, Madhya Pradesh and backed by Metal-India LLP, we partner with startups, SMEs, entrepreneurs and established organizations in India and international markets.</p>
            <p className="about-text">Rather than delivering disconnected pieces, we start from your business goals and build one connected digital presence: a website that earns trust, content that search engines and AI can understand, and systems that give your team time back.</p>
            <ul className="check-list">
              {CHECKLIST.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a className="card-link" href="#approach">See how we work <span aria-hidden="true">↗</span></a>
          </Reveal>

          <motion.div className="sync-panel motion-card" role="img" aria-label="Illustrative Business Mart growth system panel" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.7, delay: 0.15, ease: EASE }}>
            <div className="sync-top"><span>Growth system</span><span className="sync-live"><i aria-hidden="true" />In sync</span></div>
            <div className="sync-rows">
              {SYNC_ROWS.map((row) => (
                <div className="sync-row" key={row.badge}>
                  <span className="sync-badge">{row.badge}</span>
                  <span><b>{row.title}</b><small>{row.sub}</small></span>
                </div>
              ))}
            </div>
            <div className="sync-core">
              <LogoMark className="sync-logo" withTile={false} />
              <p><b>One shared plan</b><small>Strategy + Web + Visibility + Systems</small></p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
