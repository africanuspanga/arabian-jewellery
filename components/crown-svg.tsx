interface CrownSVGProps {
  size?: number;
  className?: string;
}

export function CrownSVG({ size = 48, className = "" }: CrownSVGProps) {
  const w = size;
  const h = size * 0.75;
  const gradId = "crownGold";
  const gemGradId = "gemGold";

  // Crown geometry (relative to viewBox 0 0 100 75)
  // Base bar: y=55 to y=68, full width
  // Points (x,y of tips): outer-left(5,50), inner-left(28,28), middle(50,5), inner-right(72,28), outer-right(95,50)
  // Crown polygon connecting all points to base corners
  const crownPath =
    "M5,55 L5,50 L28,28 L50,5 L72,28 L95,50 L95,55 Z";
  const basePath =
    "M3,55 L97,55 L97,68 L3,68 Z";

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 100 75"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Crown"
    >
      <defs>
        <linearGradient id={gradId} x1="50" y1="0" x2="50" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E8D5A3" />
          <stop offset="100%" stopColor="#C9A227" />
        </linearGradient>
        <linearGradient id={gemGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF5D6" />
          <stop offset="100%" stopColor="#C9A227" />
        </linearGradient>
      </defs>

      {/* Crown body */}
      <path d={crownPath} fill={`url(#${gradId})`} />

      {/* Base bar */}
      <rect x="3" y="55" width="94" height="13" rx="2" fill={`url(#${gradId})`} />

      {/* Gems at tips of middle and two inner points */}
      {/* Middle tip gem */}
      <circle cx="50" cy="5" r="4" fill={`url(#${gemGradId})`} stroke="#C9A227" strokeWidth="0.8" />
      {/* Inner-left tip gem */}
      <circle cx="28" cy="28" r="3.5" fill={`url(#${gemGradId})`} stroke="#C9A227" strokeWidth="0.8" />
      {/* Inner-right tip gem */}
      <circle cx="72" cy="28" r="3.5" fill={`url(#${gemGradId})`} stroke="#C9A227" strokeWidth="0.8" />

      {/* Small decorative dots on base */}
      <circle cx="30" cy="61.5" r="2" fill="rgba(255,255,255,0.35)" />
      <circle cx="50" cy="61.5" r="2" fill="rgba(255,255,255,0.35)" />
      <circle cx="70" cy="61.5" r="2" fill="rgba(255,255,255,0.35)" />
    </svg>
  );
}
