import Reveal from "./Reveal.jsx";
const ROW_ONE = [
  "Responsive websites",
  "Technical SEO",
  "AEO & structured data",
  "AI workflow automation",
  "Analytics & measurement",
  "Digital strategy",
];

const ROW_TWO = [
  "Google Search Console",
  "Schema.org",
  "Content systems",
  "Landing pages",
  "Workflow automation",
  "Conversion optimization",
];

function MarqueeRow({ items, reverse = false }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee" aria-hidden={reverse || undefined}>
      <div className={reverse ? "marquee-track marquee-reverse" : "marquee-track"}>
        {doubled.map((item, index) => (
          <span className="tool-pill" key={`${item}-${index}`} aria-hidden={index >= items.length || undefined}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Toolkit() {
  return (
    <section className="section toolkit" aria-labelledby="toolkit-title">
      <div className="shell">
        <Reveal className="section-head">
          <p className="kicker">Capabilities in practice</p>
          <h2 id="toolkit-title">Our growth <span>toolkit.</span></h2>
        </Reveal>
      </div>
      <MarqueeRow items={ROW_ONE} />
      <MarqueeRow items={ROW_TWO} reverse />
    </section>
  );
}
