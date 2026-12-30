import { motion } from 'framer-motion';

interface GiftBoxProps {
  isOpen: boolean;
  onClick: () => void;
}

const BURST_PARTICLES = Array.from({ length: 22 }, (_, i) => {
  const angle = (i / 22) * Math.PI * 2;
  const dist = 120 + (i % 4) * 42;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 55,
    kind: i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'petal' : 'spark',
    delay: (i % 5) * 0.04,
    size: 10 + (i % 3) * 5,
  };
});

export function GiftBox({ isOpen, onClick }: GiftBoxProps) {
  return (
    <div className="relative mx-auto flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
      {/* Radiant golden halo behind gift */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(243,220,134,0.42) 0%, rgba(212,175,55,0.16) 42%, transparent 72%)',
        }}
        animate={
          isOpen
            ? { scale: [1, 2.35, 1.9], opacity: [0.65, 1, 0.72] }
            : { scale: [1, 1.12, 1], opacity: [0.55, 0.85, 0.55] }
        }
        transition={
          isOpen
            ? { duration: 1.4, ease: 'easeOut' }
            : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      {/* Upward golden light beam when opened */}
      {isOpen && (
        <motion.div
          className="pointer-events-none absolute bottom-20 left-1/2 h-72 w-44 -translate-x-1/2 origin-bottom"
          style={{
            background:
              'linear-gradient(to top, rgba(255,236,158,0.85) 0%, rgba(212,175,55,0.38) 45%, transparent 100%)',
            clipPath: 'polygon(30% 100%, 70% 100%, 100% 0%, 0% 0%)',
            filter: 'blur(6px)',
          }}
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: [0, 1, 0.78] }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      )}

      {/* Particle burst */}
      {isOpen &&
        BURST_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="pointer-events-none absolute left-1/2 top-1/2"
            initial={{ x: 0, y: 0, scale: 0.2, opacity: 0 }}
            animate={{
              x: p.x,
              y: p.y,
              scale: [0.4, 1.25, 0.8],
              opacity: [0, 1, 0],
              rotate: p.kind === 'petal' ? 220 : 0,
            }}
            transition={{ duration: 1.55, delay: p.delay, ease: 'easeOut' }}
            aria-hidden="true"
          >
            {p.kind === 'heart' ? (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24">
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill="#E84B6E"
                />
              </svg>
            ) : p.kind === 'petal' ? (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24">
                <path
                  d="M12 2C7 5 3 10.5 5 16.5C6.4 20.5 10 22 12 22C15 22 19 19.5 19.5 14C20 8.5 16 4.2 12 2Z"
                  fill="#B81D3B"
                />
              </svg>
            ) : (
              <span
                className="block rounded-full bg-gold-light"
                style={{
                  width: `${p.size * 0.5}px`,
                  height: `${p.size * 0.5}px`,
                  boxShadow: '0 0 12px #F6E297',
                }}
              />
            )}
          </motion.span>
        ))}

      {/* Interactive Gift Box button */}
      <motion.button
        type="button"
        onClick={onClick}
        aria-label={isOpen ? 'Gift opened' : 'Open your special gift'}
        className="relative z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light rounded-xl"
        animate={
          isOpen
            ? { y: 12, scale: 0.96 }
            : { y: [0, -8, 0], rotate: [0, -0.7, 0.7, 0] }
        }
        transition={
          isOpen
            ? { duration: 0.6, ease: 'easeOut' }
            : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
        }
        whileHover={!isOpen ? { scale: 1.05 } : undefined}
        whileTap={!isOpen ? { scale: 0.97 } : undefined}
      >
        <svg viewBox="0 0 220 220" className="h-48 w-48 drop-shadow-[0_22px_35px_rgba(0,0,0,0.7)] sm:h-56 sm:w-56">
          <defs>
            <linearGradient id="boxBodyGrad" x1="0" y1="80" x2="220" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#851A39" />
              <stop offset="48%" stopColor="#5B1025" />
              <stop offset="100%" stopColor="#2B0712" />
            </linearGradient>
            <linearGradient id="boxLidGrad" x1="0" y1="60" x2="220" y2="115" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9C1F43" />
              <stop offset="55%" stopColor="#69122B" />
              <stop offset="100%" stopColor="#3B0917" />
            </linearGradient>
            <linearGradient id="goldRibbon" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B88E1D" />
              <stop offset="30%" stopColor="#F8E7A2" />
              <stop offset="55%" stopColor="#D4AF37" />
              <stop offset="82%" stopColor="#FFF0B8" />
              <stop offset="100%" stopColor="#9A7818" />
            </linearGradient>
            <radialGradient id="boxInnerGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF6CC" />
              <stop offset="60%" stopColor="#E6BE4A" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#5B1025" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Ground shadow */}
          <ellipse cx="110" cy="202" rx="74" ry="11" fill="#000000" fillOpacity="0.55" />

          {/* Glowing core visible when lid opens */}
          {isOpen && <ellipse cx="110" cy="108" rx="64" ry="26" fill="url(#boxInnerGlow)" />}

          {/* Box body */}
          <rect
            x="40"
            y="104"
            width="140"
            height="94"
            rx="7"
            fill="url(#boxBodyGrad)"
            stroke="#D4AF37"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          {/* Subtle velvet side shading */}
          <rect x="40" y="104" width="38" height="94" rx="7" fill="#FFFFFF" fillOpacity="0.04" />
          <rect x="142" y="104" width="38" height="94" rx="7" fill="#000000" fillOpacity="0.18" />

          {/* Vertical gold ribbon on body */}
          <rect x="97" y="104" width="26" height="94" fill="url(#goldRibbon)" />
          {/* Horizontal gold ribbon band */}
          <rect x="40" y="142" width="140" height="18" fill="url(#goldRibbon)" />
          {/* Inner seam */}
          <rect x="97" y="142" width="26" height="18" fill="#FFF2BF" fillOpacity="0.32" />

          {/* Animated Lid + Bow */}
          <motion.g
            style={{ transformOrigin: '42px 104px', transformBox: 'view-box' }}
            animate={
              isOpen
                ? { rotate: -34, y: -42, x: -16, opacity: 0.92 }
                : { rotate: 0, y: 0, x: 0, opacity: 1 }
            }
            transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          >
            {/* Lid */}
            <rect
              x="30"
              y="80"
              width="160"
              height="30"
              rx="6"
              fill="url(#boxLidGrad)"
              stroke="#E6C65B"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
            <rect x="96" y="80" width="28" height="30" fill="url(#goldRibbon)" />

            {/* Satin Bow left loop */}
            <path
              d="M110 80 C92 48, 52 46, 56 68 C60 84, 92 82, 110 80Z"
              fill="url(#goldRibbon)"
              stroke="#9A7818"
              strokeWidth="1"
            />
            {/* Satin Bow right loop */}
            <path
              d="M110 80 C128 48, 168 46, 164 68 C160 84, 128 82, 110 80Z"
              fill="url(#goldRibbon)"
              stroke="#9A7818"
              strokeWidth="1"
            />
            {/* Bow inner folds */}
            <path
              d="M104 77 C90 61, 70 60, 69 70 C74 75, 92 77, 104 77Z"
              fill="#5B1025"
              fillOpacity="0.45"
            />
            <path
              d="M116 77 C130 61, 150 60, 151 70 C146 75, 128 77, 116 77Z"
              fill="#5B1025"
              fillOpacity="0.45"
            />
            {/* Ribbon tails */}
            <path d="M106 80 C94 94, 82 104, 72 110 L82 114 C92 106, 102 95, 110 83Z" fill="url(#goldRibbon)" />
            <path d="M114 80 C126 94, 138 104, 148 110 L138 114 C128 106, 118 95, 110 83Z" fill="url(#goldRibbon)" />
            {/* Center knot */}
            <ellipse cx="110" cy="79" rx="11" ry="9" fill="url(#goldRibbon)" stroke="#FFF2C2" strokeWidth="1" />
          </motion.g>
        </svg>
      </motion.button>
    </div>
  );
}
