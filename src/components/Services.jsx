import { motion } from "framer-motion";
import { fadeUp, viewportOnce, EASE } from "./Reveal.jsx";
import Reveal from "./Reveal.jsx";
const iconProps = {
  className: "service-icon",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.5",
  "aria-hidden": "true",
};

const SERVICES = [
  {
    no: "01", tag: "Foundation", service: "Website design & development", linkLabel: "Discuss a website",
    title: "Website design & development",
    desc: "Modern, responsive, high-performance websites that establish credibility and help visitors become customers.",
    points: ["Design that reflects your brand and standards", "Fast and clear on phone, tablet and desktop", "Enquiry paths that make contacting you easy"],
    icon: (<svg {...iconProps}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01" /><path d="M7 13h4M7 16h7" /></svg>),
  },
  {
    no: "02", tag: "Visibility", service: "SEO (Search Engine Optimization)", linkLabel: "Discuss SEO",
    title: "Search engine optimization",
    desc: "Stronger visibility, organic traffic and discoverability across Google and other search engines.",
    points: ["Technical foundations search engines can crawl", "Pages matched to what customers actually search", "Local and service-area visibility, where relevant"],
    icon: (<svg {...iconProps}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>),
  },
  {
    no: "03", tag: "AI discovery", service: "AEO (Answer Engine Optimization)", linkLabel: "Discuss AEO",
    title: "Answer engine optimization",
    desc: "Content and business information structured so AI platforms such as ChatGPT and Gemini can understand and surface your expertise.",
    points: ["Clear, direct answers on the questions buyers ask", "Consistent, structured business information", "Built to complement your SEO, not replace it"],
    icon: (<svg {...iconProps}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" /></svg>),
  },
  {
    no: "04", tag: "Efficiency", service: "AI & business automation", linkLabel: "Discuss automation",
    title: "AI & business automation",
    desc: "Practical artificial intelligence and automation that streamline workflows, improve productivity and simplify operations.",
    points: ["Less repetitive admin in enquiry handling", "Tools connected into one clear workflow", "AI adopted step by step, where it adds value"],
    icon: (<svg {...iconProps}><circle cx="12" cy="12" r="3.2" /><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" /></svg>),
  },
  {
    no: "05", tag: "Direction", service: "Digital strategy & business optimization", linkLabel: "Discuss strategy",
    title: "Digital strategy & business optimization",
    desc: "A clear plan for your online presence: identify the real opportunities, prioritize what matters, and improve with evidence.",
    points: ["Honest review of where you stand today", "A roadmap tied to your business goals", "Measurement, then steady optimization"],
    icon: (<svg {...iconProps}><path d="M4 19.5 9 14l4 3.5L19.5 10" /><path d="M14.5 10h5v5" /></svg>),
  },
];

export default function Services({ onService }) {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="shell">
        <Reveal className="section-head split">
          <div>
            <p className="kicker">Our services</p>
            <h2 id="services-title">Five services.<br /><span>One standard of care.</span></h2>
          </div>
          <div className="head-stack">
            <p className="head-note">Start with one focused need, or combine services into a connected growth roadmap. Either way, the work is shaped around a clear business outcome.</p>
            <a className="btn btn-ghost head-link" href="#contact" onClick={() => onService("Advice on where to start")}>Not sure where to start? <span aria-hidden="true">↗</span></a>
          </div>
        </Reveal>

        <div className="service-grid">
          {SERVICES.map((item, index) => (
            <motion.article className="service-card" key={item.no} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.65, delay: (index % 3) * 0.09, ease: EASE }}>
              <div className="service-top"><span className="service-no">{item.no}</span><span className="service-tag">{item.tag}</span></div>
              {item.icon}
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <ul className="service-list">
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <a className="card-link" href="#contact" onClick={() => onService(item.service)}>{item.linkLabel} <span aria-hidden="true">↗</span></a>
            </motion.article>
          ))}

          <motion.article className="service-card service-cta-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.65, delay: 0.18, ease: EASE }}>
            <div className="service-top"><span className="service-no">06</span><span className="service-tag">Start here</span></div>
            <svg {...iconProps}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            <h3>Not sure which you need?</h3>
            <p>Tell us about your business and where you want to take it. We will recommend a sensible next step: one focused service, or a connected plan.</p>
            <ul className="service-list">
              <li>No obligation to proceed</li>
              <li>Plain language, clear next steps</li>
            </ul>
            <a className="card-link" href="#contact" onClick={() => onService("Advice on where to start")}>Start with a conversation <span aria-hidden="true">↗</span></a>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
