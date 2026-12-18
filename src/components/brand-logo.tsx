// Geometry and lettering from the supplied convergence SVG; currentColor supports dark surfaces.
export function BrandLogo() {
  return <svg className="brand-logo" viewBox="85 80 980 180" width="196" height="36" aria-hidden="true" focusable="false">
    <g transform="translate(92 62) scale(1.55)" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 25 C51 25 45 68 94 68" /><path d="M12 68 H130" /><path d="M12 111 C51 111 45 68 94 68" />
      <path d="M94 68 H132" stroke="#B6C878" strokeWidth="9" />
    </g>
    <text x="405" y="218" fontFamily="Space Grotesk, Arial, sans-serif" fontSize="154" fontWeight="700" letterSpacing="-12" fill="currentColor">adsilo</text>
    <circle cx="1030" cy="202" r="13" fill="#B6C878" />
  </svg>;
}
