export function handleLogoClick(event) {
  event.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  try { history.replaceState(null, "", "#top"); } catch (e) { /* ignore */ }
}

export function LogoMark({ className = "brand-logo" }) {
  return <img className={className} src="/logo-violet.png" alt="" aria-hidden="true" draggable="false" />;
}

export default function Brand() {
  return (
    <a className="brand" href="#top" title="Back to top" aria-label="Business Mart: back to top" onClick={handleLogoClick}>
      <LogoMark />
      <span className="brand-name">business<span>mart</span><small>Build. Grow. Lead.</small></span>
    </a>
  );
}
