import { useState } from "react";
import { motion } from "framer-motion";
import Reveal, { fadeUp, viewportOnce, EASE } from "./Reveal.jsx";

const FAQS = [
  {
    q: "What exactly does Business Mart do?",
    a: "Business Mart is a digital growth and technology partner. We combine website design and development, SEO, answer engine optimization (AEO), AI and automation, and digital strategy to help businesses build, strengthen and grow their digital presence.",
  },
  {
    q: "How is Business Mart different from a traditional web development agency?",
    a: "A traditional agency typically delivers a single project. Business Mart takes a connected view: your website, search visibility, AI discoverability, content and operations should reinforce each other. That means we start with your business goals and recommend the right combination of services, rather than selling a single deliverable in isolation.",
  },
  {
    q: "Can I start with just one service?",
    a: "Yes. Many engagements begin with one focused need: a new website, better search visibility, or a specific automation. From there, we can build toward a broader, connected growth strategy when it makes sense for your business.",
  },
  {
    q: "What is AEO, in plain terms?",
    a: "SEO helps people find you in traditional search results. AEO (answer engine optimization) helps AI-powered platforms such as ChatGPT and Gemini understand your business information and content accurately, so they can surface it when someone asks a relevant question. The two work best together.",
  },
  {
    q: "Who do you work with, and where?",
    a: "We are based in Indore, Madhya Pradesh, backed by Metal-India LLP. We work with startups and emerging companies, small and medium-sized businesses, entrepreneurs and business owners, and established organizations, in India and in international markets, in a remote-first way with structured communication and clear milestones.",
  },
  {
    q: "How does a project begin?",
    a: "With a conversation about your business, your goals, your timeline and your current digital setup. From there, we recommend a sensible scope and clear next steps before any work begins.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on the scope: a focused website, an ongoing SEO program and a custom automation are very different investments. Pricing is confirmed after the initial conversation, based on your goals and requirements. Share a few details in the enquiry form and we will respond with sensible next steps.",
  },
  {
    q: "Do you guarantee rankings, traffic or AI citations?",
    a: "No responsible partner can guarantee a specific ranking, traffic level or AI citation. What we can do is build sound technical foundations, publish genuinely useful content, structure your information clearly, and measure progress honestly, then keep improving.",
  },
];

export default function Faq({ onService }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="shell">
        <Reveal className="section-head split">
          <div>
            <p className="kicker">Questions</p>
            <h2 id="faq-title">Got questions?<br /><span>We’ve got answers.</span></h2>
          </div>
          <div>
            <p className="head-note">Still curious about something? Send us a message and we will point you in the right direction.</p>
            <a className="btn btn-ghost head-link" href="#contact" onClick={() => onService("General enquiry")}>Ask us anything <span aria-hidden="true">↗</span></a>
          </div>
        </Reveal>

        <Reveal className="faq-list">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;
            return (
              <motion.div className={isOpen ? "faq-item is-open" : "faq-item"} key={item.q} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.55, delay: index * 0.06, ease: EASE }}>
                <h3 className="faq-question-row">
                  <button
                    type="button"
                    className="faq-question"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    {item.q}
                    <span className="faq-icon" aria-hidden="true">+</span>
                  </button>
                </h3>
                <div
                  className="faq-panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                >
                  <p>{item.a}</p>
                </div>
              </motion.div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
