import { motion } from "framer-motion";
import { fadeUp, viewportOnce, EASE } from "./Reveal.jsx";
import Reveal from "./Reveal.jsx";
const REASONS = [
  { no: "01", title: "Strategy before tools", text: "We start with the outcome you need, then choose the right mix of design, technology and visibility." },
  { no: "02", title: "One connected picture", text: "Your website, search presence, AI discoverability and operations reinforce each other, not operate in silos." },
  { no: "03", title: "International standards", text: "Modern, fast, accessible practices, delivered with the personal attention of an Indore-based firm." },
  { no: "04", title: "Responsive communication", text: "Clear updates and plain language at every step, so you always know what is happening and why." },
  { no: "05", title: "Transparent scope", text: "Priorities, timeline and investment are confirmed before work begins, with no surprises halfway through." },
  { no: "06", title: "Built to keep improving", text: "Launch is a starting point. Measurement and thoughtful iteration keep the work useful as you grow." },
];

export default function Why() {
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="shell">
        <Reveal className="section-head split">
          <div>
            <p className="kicker">Why businesses choose us</p>
            <h2 id="why-title">We don’t just build websites.<br /><span>We solve business problems.</span></h2>
          </div>
          <p className="head-note">Technology should serve a business outcome: credibility, visibility, enquiries or time saved. That is how every engagement is judged.</p>
        </Reveal>

        <div className="why-card-grid">
          {REASONS.map((reason, index) => (
            <motion.article className="why-solid" key={reason.no} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.65, delay: (index % 3) * 0.09, ease: EASE }}>
              <span className="why-no">{reason.no}</span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
