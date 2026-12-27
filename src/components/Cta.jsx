import Reveal from "./Reveal.jsx";
export default function Cta({ onService }) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <Reveal className="shell">
        <p className="kicker">Ready when you are</p>
        <h2 id="cta-title">Ready to build<br /><span>your next stage?</span></h2>
        <p>Tell us about your business and your goals. We will reply with clear, sensible next steps, whatever stage you are at.</p>
        <a className="btn btn-primary" href="#contact" onClick={() => onService("General enquiry")}>Start an enquiry <span aria-hidden="true">→</span></a>
      </Reveal>
    </section>
  );
}
