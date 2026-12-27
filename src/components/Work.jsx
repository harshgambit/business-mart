import { motion } from "framer-motion";
import { fadeUp, viewportOnce, EASE } from "./Reveal.jsx";
import Reveal from "./Reveal.jsx";
export default function Work({ onService }) {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="shell">
        <Reveal className="section-head split">
          <div>
            <p className="kicker">Selected capabilities</p>
            <h2 id="work-title">Clear capability.<br /><span>Honestly labelled.</span></h2>
          </div>
          <p className="head-note">Illustrative interface concepts showing how we approach common business challenges. Each is labelled by status, with no borrowed client work.</p>
        </Reveal>

        <div className="work-grid">
          <motion.article className="work-card work-card-wide motion-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.65, delay: 0, ease: EASE }}>
            <div className="work-visual work-visual-web">
              <span className="work-chip">Illustrative concept</span>
              <div className="browser-mock" aria-hidden="true">
                <div className="browser-bar"><i /><i /><i /><span>Your brand / Online</span></div>
                <div className="browser-body">
                  <b>Make the first<br />impression <em>count.</em></b>
                  <span className="browser-shape" />
                </div>
              </div>
            </div>
            <div className="work-meta">
              <p className="work-kicker">Business websites</p>
              <h3>From first website to full rebuild.</h3>
              <p>Establish a credible, high-performing digital home with a clear enquiry journey behind it.</p>
              <a className="card-link" href="#contact" onClick={() => onService("Website design & development")}>Discuss a website <span aria-hidden="true">↗</span></a>
            </div>
          </motion.article>

          <motion.article className="work-card motion-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.65, delay: 0.1, ease: EASE }}>
            <div className="work-visual work-visual-search">
              <span className="work-chip">Illustrative concept</span>
              <div className="search-mock" aria-hidden="true">
                <span className="search-label">Search / AI discovery</span>
                <p className="search-query">“Who can help me?”</p>
                <div className="search-result">
                  <span className="search-star">✳</span>
                  <span><b>Your business, understood.</b><small>Relevant. Useful. Discoverable.</small></span>
                  <span className="search-arrow">↗</span>
                </div>
                <span className="search-bars"><i /><i /><i /></span>
              </div>
            </div>
            <div className="work-meta">
              <p className="work-kicker">Search &amp; AI visibility</p>
              <h3>Be found where decisions start.</h3>
              <p>A stronger presence across Google search and the AI platforms customers increasingly ask first.</p>
              <a className="card-link" href="#contact" onClick={() => onService("SEO (Search Engine Optimization)")}>Discuss visibility <span aria-hidden="true">↗</span></a>
            </div>
          </motion.article>

          <motion.article className="work-card motion-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.65, delay: 0.2, ease: EASE }}>
            <div className="work-visual work-visual-systems">
              <span className="work-chip">Illustrative concept</span>
              <div className="orbit-mock" aria-hidden="true">
                <span className="orbit-center">↗<small>Progress</small></span>
                <span className="orbit-dot orbit-dot-1" />
                <span className="orbit-dot orbit-dot-2" />
                <span className="orbit-dot orbit-dot-3" />
                <span className="orbit-label orbit-label-1">Insight</span>
                <span className="orbit-label orbit-label-2">Action</span>
              </div>
            </div>
            <div className="work-meta">
              <p className="work-kicker">Automation &amp; workflows</p>
              <h3>Give your team room to focus.</h3>
              <p>Connect your processes and automate repetitive work, so operations support growth instead of slowing it.</p>
              <a className="card-link" href="#contact" onClick={() => onService("AI & business automation")}>Discuss automation <span aria-hidden="true">↗</span></a>
            </div>
          </motion.article>
        </div>
        <Reveal className="work-foot" delay={0.1}>
          <p className="work-note"><span>Note</span> Illustrative capability areas, not client case studies or performance claims. Move your cursor over a card to interact.</p>
          <a className="card-link" href="#contact" onClick={() => onService("General enquiry")}>Discuss your project <span aria-hidden="true">↗</span></a>
        </Reveal>
      </div>
    </section>
  );
}
