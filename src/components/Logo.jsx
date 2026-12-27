export function handleLogoClick(event) {
  event.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  try { history.replaceState(null, "", "#top"); } catch (e) { /* ignore */ }
}

export function LogoMark({ className = "brand-logo", withTile = true }) {
  return (
    <svg className={className} viewBox="0 0 68 68" aria-hidden="true" focusable="false">
      {withTile && (
        <rect x="3" y="3" width="62" height="62" rx="16" fill="#0a0a0c" stroke="#7000ff" strokeOpacity="0.65" strokeWidth="1.5" />
      )}
      <path fillRule="evenodd" fill="#f5f5f2" d="M11 15H23a10.5 10.5 0 0 1 0 21H25a8.5 8.5 0 0 1 0 17V53H11Z M19 20H23a4 4 0 0 1 0 8H19Z M19 38H25a4 4 0 0 1 0 8H19Z"/>
      <path fill="#9d6aff" d="M36 53V15h6l5.5 10 5.5-10h6v38h-6V30l-5.5 9L42 30v23Z"/>
    </svg>
  );
}

export default function Brand() {
  return (
    <a className="brand" href="#top" title="Back to top" aria-label="Business Mart: back to top" onClick={handleLogoClick}>
      <LogoMark />
      <span className="brand-name">business<span>mart</span><small>Build. Grow. Lead.</small></span>
    </a>
  );
}
