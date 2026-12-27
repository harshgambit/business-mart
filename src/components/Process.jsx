import { motion } from "framer-motion";
import { fadeUp, viewportOnce, EASE } from "./Reveal.jsx";
import Reveal from "./Reveal.jsx";
const STEPS = [
  { no: "01", title: "Discovery", text: "We understand your business, customers, goals and current digital setup." },
  { no: "02", title: "Strategy & planning", text: "A practical roadmap with priorities, scope and timeline agreed before work begins." },
  { no: "03", title: "Design & experience", text: "Designs shaped around your brand and enquiry goals, reviewed and approved with you." },
  { no: "04", title: "Development & content", text: "Clean, fast build with search and AI discoverability structured in from the start." },
  { no: "05", title: "Testing & review", text: "Checks across devices, browsers, speed and accessibility before anything goes live." },
  { no: "06", title: "Launch & improve", text: "We launch, measure what matters, and keep refining the next opportunity." },
];

export default function Process() {
  return (
    <section className="section process" id="approach" aria-labelledby="process-title">
      <div className="shell">
        <Reveal className="section-head split">
          <div>
            <p className="kicker">Our process</p>
            <h2 id="process-title">Our growth plan.<br /><span>Six steps, no surprises.</span></h2>
          </div>
          <p className="head-note">A clear, collaborative process that takes a goal from first conversation to a live, improving digital presence.</p>
        </Reveal>

        <div className="process-grid">
          {STEPS.map((step, index) => (
            <motion.article className="process-card" key={step.no} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.65, delay: (index % 3) * 0.09, ease: EASE }}>
              <span className="process-no">{step.no}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
