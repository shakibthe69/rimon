import { motion } from 'framer-motion';

interface RoyalGardenSvgProps {
  step: number;
}

const STARS = [
  { x: 90, y: 55, r: 1.4, d: 0 },
  { x: 185, y: 88, r: 1.8, d: 0.7 },
  { x: 260, y: 42, r: 1.2, d: 1.4 },
  { x: 350, y: 74, r: 1.7, d: 0.3 },
  { x: 430, y: 38, r: 1.3, d: 2.0 },
  { x: 540, y: 66, r: 1.6, d: 1.1 },
  { x: 640, y: 44, r: 1.2, d: 0.5 },
  { x: 760, y: 78, r: 1.9, d: 1.7 },
  { x: 870, y: 48, r: 1.3, d: 0.9 },
  { x: 960, y: 92, r: 1.6, d: 2.2 },
  { x: 1040, y: 52, r: 1.4, d: 0.4 },
  { x: 1120, y: 86, r: 1.7, d: 1.5 },
  { x: 140, y: 145, r: 1.2, d: 1.2 },
  { x: 310, y: 132, r: 1.4, d: 0.2 },
  { x: 710, y: 128, r: 1.3, d: 1.9 },
  { x: 920, y: 140, r: 1.5, d: 0.8 },
];

const PATH_HEARTS = [
  { x: 295, y: 492, delay: 0.3 },
  { x: 390, y: 472, delay: 0.9 },
  { x: 485, y: 458, delay: 1.5 },
  { x: 580, y: 448, delay: 2.1 },
  { x: 675, y: 444, delay: 2.7 },
  { x: 765, y: 442, delay: 3.3 },
];

export function RoyalGardenSvg({ step }: RoyalGardenSvgProps) {
  const rimonX = step === 0 ? 185 : step === 1 ? 470 : 720;

  return (
    <motion.div
      className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-3xl border border-gold/40 shadow-royal"
      animate={{ scale: step === 0 ? 1 : step === 1 ? 1.03 : 1.06 }}
      transition={{ duration: 4.5, ease: 'easeInOut' }}
    >
      <svg
        viewBox="0 0 1200 620"
        className="block h-[360px] w-full object-cover sm:h-[460px] md:h-[520px]"
        preserveAspectRatio="xMidYMid slice"
        aria-label="A moonlit royal palace garden where Rimon walks toward Sejuti"
      >
        <defs>
          <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#070412" />
            <stop offset="45%" stopColor="#160B27" />
            <stop offset="82%" stopColor="#32112B" />
            <stop offset="100%" stopColor="#4A152C" />
          </linearGradient>
          <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.95" />
            <stop offset="28%" stopColor="#F5E6C8" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gardenGround" x1="0" y1="360" x2="0" y2="620" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#160C1D" />
            <stop offset="50%" stopColor="#110815" />
            <stop offset="100%" stopColor="#07040B" />
          </linearGradient>
          <linearGradient id="royalPath" x1="0" y1="395" x2="1150" y2="575" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3A1D2D" />
            <stop offset="50%" stopColor="#5D2B37" />
            <stop offset="100%" stopColor="#2B1422" />
          </linearGradient>
          <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.85" />
            <stop offset="40%" stopColor="#D4AF37" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="palaceSil" x1="0" y1="150" x2="0" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1C0E24" />
            <stop offset="100%" stopColor="#0D0714" />
          </linearGradient>
          <linearGradient id="fountainWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F6E297" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="1200" height="410" fill="url(#nightSky)" />

        {/* Stars */}
        {STARS.map((s, idx) => (
          <motion.circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#FFF2CC"
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 3.2 + (idx % 3), delay: s.d, repeat: Infinity }}
          />
        ))}

        {/* Moon */}
        <circle cx="930" cy="128" r="115" fill="url(#moonHalo)" />
        <circle cx="930" cy="128" r="40" fill="#FAF0CE" />
        <circle cx="916" cy="118" r="34" fill="#180C28" fillOpacity="0.14" />

        {/* Distant rolling hills */}
        <path
          d="M0 360 Q220 295 450 350 T950 338 T1200 355 L1200 410 L0 410 Z"
          fill="#14091D"
        />

        {/* Grand Royal Palace silhouette */}
        <g transform="translate(335, 128)">
          {/* Main walls */}
          <rect x="75" y="135" width="380" height="135" fill="url(#palaceSil)" stroke="#D4AF37" strokeOpacity="0.28" strokeWidth="1" />
          {/* Side wings */}
          <rect x="0" y="168" width="90" height="102" fill="url(#palaceSil)" stroke="#D4AF37" strokeOpacity="0.24" strokeWidth="1" />
          <rect x="440" y="168" width="90" height="102" fill="url(#palaceSil)" stroke="#D4AF37" strokeOpacity="0.24" strokeWidth="1" />
          {/* Center dome */}
          <path d="M190 135 Q265 18 340 135 Z" fill="url(#palaceSil)" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="1.2" />
          <line x1="265" y1="32" x2="265" y2="56" stroke="#F6E297" strokeWidth="2.5" />
          <circle cx="265" cy="30" r="4.5" fill="#F6E297" />
          {/* Side domes */}
          <path d="M98 135 Q138 78 178 135 Z" fill="url(#palaceSil)" stroke="#D4AF37" strokeOpacity="0.32" strokeWidth="1" />
          <path d="M352 135 Q392 78 432 135 Z" fill="url(#palaceSil)" stroke="#D4AF37" strokeOpacity="0.32" strokeWidth="1" />
          {/* Minarets / spires */}
          <rect x="18" y="96" width="22" height="75" fill="url(#palaceSil)" />
          <polygon points="15,96 29,62 43,96" fill="#1C0E24" stroke="#D4AF37" strokeOpacity="0.32" />
          <rect x="490" y="96" width="22" height="75" fill="url(#palaceSil)" />
          <polygon points="487,96 501,62 515,96" fill="#1C0E24" stroke="#D4AF37" strokeOpacity="0.32" />
          {/* Lit golden arched palace windows */}
          {[32, 62, 112, 152, 198, 314, 358, 398, 456, 486].map((wx, i) => (
            <path
              key={i}
              d={`M${wx} 230 V202 Q${wx + 9} 188 ${wx + 18} 202 V230 Z`}
              fill="#F6D97C"
              fillOpacity={i % 2 === 0 ? 0.65 : 0.45}
            />
          ))}
          {/* Grand glowing center archway */}
          <path d="M232 270 V205 Q265 162 298 205 V270 Z" fill="#F8DC88" fillOpacity="0.36" stroke="#D4AF37" strokeOpacity="0.7" strokeWidth="1.5" />
          <path d="M242 270 V212 Q265 180 288 212 V270 Z" fill="#FFEBA6" fillOpacity="0.48" />
        </g>

        {/* Garden ground */}
        <rect y="388" width="1200" height="232" fill="url(#gardenGround)" />

        {/* Distant shimmering pool / fountain base */}
        <g transform="translate(595, 404)">
          <ellipse cx="0" cy="12" rx="76" ry="16" fill="#182036" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="1.5" />
          <ellipse cx="0" cy="12" rx="62" ry="10" fill="#F6E297" fillOpacity="0.16" />
          <rect x="-7" y="-22" width="14" height="34" fill="#3B2940" />
          <ellipse cx="0" cy="-22" rx="18" ry="5" fill="#D4AF37" fillOpacity="0.5" />
          {/* Fountain arcs */}
          <motion.path
            d="M0 -24 Q-26 -62 -46 8"
            fill="none"
            stroke="url(#fountainWater)"
            strokeWidth="2.4"
            strokeLinecap="round"
            animate={{ opacity: [0.35, 0.9, 0.35] }}
            transition={{ duration: 2.1, repeat: Infinity }}
          />
          <motion.path
            d="M0 -24 Q26 -62 46 8"
            fill="none"
            stroke="url(#fountainWater)"
            strokeWidth="2.4"
            strokeLinecap="round"
            animate={{ opacity: [0.9, 0.35, 0.9] }}
            transition={{ duration: 2.1, repeat: Infinity }}
          />
          <motion.path
            d="M0 -24 Q0 -76 0 -24"
            fill="none"
            stroke="#FFF4C8"
            strokeWidth="2.5"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </g>

        {/* Romantic curving pathway */}
        <path
          d="M-20 555 Q340 445 640 432 T1220 458 L1220 568 Q700 500 -20 625 Z"
          fill="url(#royalPath)"
          stroke="#D4AF37"
          strokeOpacity="0.38"
          strokeWidth="1.5"
        />

        {/* Golden lamp posts */}
        {[240, 440, 820, 1020].map((lx, idx) => (
          <g key={idx}>
            <circle cx={lx} cy={372} r="48" fill="url(#lampGlow)" />
            <rect x={lx - 2.5} y={372} width="5" height="72" fill="#2A1A26" />
            <circle cx={lx} cy={370} r="7" fill="#FFF0B8" />
          </g>
        ))}

        {/* Rose bushes along foreground */}
        {[80, 155, 290, 510, 690, 960, 1090].map((bx, i) => (
          <g key={i} transform={`translate(${bx}, ${552 + (i % 2) * 14})`}>
            <ellipse cx="0" cy="0" rx="58" ry="26" fill="#170E18" />
            <circle cx="-22" cy="-6" r="5" fill="#9E1B32" />
            <circle cx="0" cy="-14" r="6" fill="#C42544" />
            <circle cx="24" cy="-5" r="5" fill="#8B0000" />
            <circle cx="10" cy="2" r="4" fill="#A81E38" />
          </g>
        ))}

        {/* Glowing hearts along the pathway */}
        {PATH_HEARTS.map((h, i) => (
          <g key={i} transform={`translate(${h.x}, ${h.y})`}>
            <motion.g
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              animate={{
                opacity: step >= 1 || i < 2 ? [0.4, 1, 0.4] : 0.15,
                scale: step >= 1 || i < 2 ? [0.85, 1.18, 0.85] : 0.7,
              }}
              transition={{ duration: 2.2, delay: h.delay * 0.4, repeat: Infinity }}
            >
              <path
                d="M0 7 L-8 -1 C-12 -6 -5 -12 0 -6 C5 -12 12 -6 8 -1 Z"
                fill="#F6D97C"
                style={{ filter: 'drop-shadow(0 0 8px rgba(246, 217, 124, 0.9))' }}
              />
            </motion.g>
          </g>
        ))}

        {/* Sejuti waiting beneath the moonlight */}
        <g transform="translate(835, 385)">
          <ellipse cx="0" cy="96" rx="22" ry="6" fill="#000000" fillOpacity="0.45" />
          {/* Soft golden rim aura */}
          <ellipse cx="0" cy="46" rx="34" ry="56" fill="#F6E297" fillOpacity="0.09" />
          {/* Gown */}
          <path d="M-8 34 L8 34 L25 96 L-25 96 Z" fill="#6E1630" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="1" />
          {/* Shoulders / torso */}
          <path d="M-11 24 Q0 18 11 24 L9 36 L-9 36 Z" fill="#8B1C3D" />
          {/* Hair & head */}
          <circle cx="2" cy="11" r="10.5" fill="#180D16" />
          <path d="M-8 10 Q-16 32 -12 52 Q-2 38 -3 16 Z" fill="#140A12" />
          <circle cx="-1" cy="12" r="8" fill="#E6C3AA" fillOpacity="0.88" />
          {/* Hair tiara glint */}
          <path d="M-4 4 L2 1 L7 4" stroke="#F6E297" strokeWidth="1.4" fill="none" />
        </g>

        {/* Rimon animated walking toward Sejuti */}
        <motion.g
          initial={{ x: 185 }}
          animate={{ x: rimonX }}
          transition={{ duration: 3.6, ease: 'easeInOut' }}
        >
          <g transform="translate(0, 378)">
            <ellipse cx="0" cy="104" rx="20" ry="6" fill="#000000" fillOpacity="0.45" />
            {/* Legs (gentle walk bob) */}
            <motion.path
              d="M-5 58 L-11 102 M5 58 L12 102"
              stroke="#120C1A"
              strokeWidth="9"
              strokeLinecap="round"
              animate={step < 2 ? { y: [0, -2, 0] } : { y: 0 }}
              transition={{ duration: 0.7, repeat: step < 2 ? Infinity : 0 }}
            />
            {/* Royal jacket / suit */}
            <path d="M-14 22 Q0 16 14 22 L11 64 L-11 64 Z" fill="#1C1429" stroke="#D4AF37" strokeOpacity="0.65" strokeWidth="1.1" />
            {/* Gold collar accent */}
            <path d="M-6 21 L0 32 L6 21" stroke="#F6E297" strokeWidth="1.4" fill="none" />
            {/* Head */}
            <circle cx="1" cy="8" r="10" fill="#DFB89E" fillOpacity="0.88" />
            <path d="M-9 8 Q0 -6 11 4 Q10 -4 1 -4 Q-9 -4 -9 8 Z" fill="#140A12" />
            {/* Rose held in hand */}
            <line x1="12" y1="42" x2="26" y2="30" stroke="#2D5A36" strokeWidth="2.2" />
            <circle cx="27" cy="28" r="4.5" fill="#C42544" />
          </g>
        </motion.g>

        {/* Heart glowing between them on final beat */}
        {step >= 2 && (
          <g transform="translate(778, 350)">
            <motion.g
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0.9, 1.25, 1], opacity: [0, 1, 0.9] }}
              transition={{ duration: 1.4, delay: 1.8 }}
            >
              <circle cx="0" cy="0" r="32" fill="#D4AF37" fillOpacity="0.18" />
              <path
                d="M0 10 L-12 -2 C-17 -9 -8 -18 0 -8 C8 -18 17 -9 12 -2 Z"
                fill="#F3DC86"
                style={{ filter: 'drop-shadow(0 0 12px rgba(243,220,134,0.95))' }}
              />
            </motion.g>
          </g>
        )}
      </svg>

      {/* Vignette edge polish */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 55%, rgba(9,6,17,0.72) 100%)',
        }}
      />
    </motion.div>
  );
}
