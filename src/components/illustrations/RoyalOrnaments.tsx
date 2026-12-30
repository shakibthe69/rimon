export function RoyalCrest({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 60" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="crestGold" x1="0" y1="0" x2="80" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9A7818" />
          <stop offset="40%" stopColor="#F6E297" />
          <stop offset="70%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A7818" />
        </linearGradient>
      </defs>
      {/* Crown arches */}
      <path
        d="M14 42L10 18L26 29L40 10L54 29L70 18L66 42H14Z"
        stroke="url(#crestGold)"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="url(#crestGold)"
        fillOpacity="0.16"
      />
      {/* Crown band */}
      <rect x="13" y="42" width="54" height="7" rx="3.5" stroke="url(#crestGold)" strokeWidth="2" fill="url(#crestGold)" fillOpacity="0.24" />
      {/* Crown jewels */}
      <circle cx="10" cy="16" r="3" fill="#F6E297" />
      <circle cx="40" cy="8" r="3.6" fill="#FFF0BA" />
      <circle cx="70" cy="16" r="3" fill="#F6E297" />
      <circle cx="40" cy="34" r="3" fill="#9E1B32" stroke="#F6E297" strokeWidth="1.2" />
      <circle cx="27" cy="45.5" r="1.5" fill="#FFF0BA" />
      <circle cx="40" cy="45.5" r="1.8" fill="#FFF0BA" />
      <circle cx="53" cy="45.5" r="1.5" fill="#FFF0BA" />
    </svg>
  );
}

export function OrnateFrameCorners() {
  return (
    <>
      <span className="corner-ornament left-3 top-3 rounded-tl-sm border-l-2 border-t-2" />
      <span className="corner-ornament right-3 top-3 rounded-tr-sm border-r-2 border-t-2" />
      <span className="corner-ornament bottom-3 left-3 rounded-bl-sm border-b-2 border-l-2" />
      <span className="corner-ornament bottom-3 right-3 rounded-br-sm border-b-2 border-r-2" />
    </>
  );
}

export function GoldHeartEmblem({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="emblemGold" x1="0" y1="0" x2="24" y2="24">
          <stop offset="0%" stopColor="#F6E297" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A7818" />
        </linearGradient>
      </defs>
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill="url(#emblemGold)"
      />
    </svg>
  );
}
