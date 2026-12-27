import { motion } from "framer-motion";
import { fadeUp, viewportOnce, EASE } from "./Reveal.jsx";
import Reveal from "./Reveal.jsx";
const NOTES = [
  {
    no: "01",
    title: "Start with the outcome, not the deliverable",
    text: "Begin with the decision your customers must make easier: an enquiry, a booking, time saved. Then scope the smallest useful step that proves it.",
    service: "Advice: scoping a digital project",
  },
  {
    no: "02",
    title: "Automate the repetitive work first",
    text: "Look for work that is frequent, rule-based and draining attention. Map the process first: automation should simplify work, not hide confusion.",
    service: "Advice: what to automate first",
  },
  {
    no: "03",
    title: "How search finds you now",
    text: "Google results and AI answers both reward clear structure, genuinely useful content and accurate business information working together.",
    service: "Advice: SEO and AEO",
  },
];

export default function Notes({ onService }) {
  return (
    <section className="section notes" aria-labelledby="notes-title">
      <div className="shell">
        <Reveal className="section-head split">
          <div>
            <p className="kicker">Field notes</p>
            <h2 id="notes-title">Practical notes on<br /><span>growing online.</span></h2>
          </div>
          <p className="head-note">Short, useful thinking from the work: no hype, no jargon. Bring us the question behind yours.</p>
        </Reveal>

        <div className="note-grid">
          {NOTES.map((note, index) => (
            <motion.article className="note-card" key={note.no} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.65, delay: (index % 3) * 0.09, ease: EASE }}>
              <p className="note-top"><span>{note.no}</span></p>
              <h3>{note.title}</h3>
              <p>{note.text}</p>
              <a className="card-link" href="#contact" onClick={() => onService(note.service)}>Talk it through <span aria-hidden="true">↗</span></a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
