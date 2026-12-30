import { motion } from 'framer-motion';

const CANDLES = [
  { x: 110, h: 48 },
  { x: 145, h: 66 },
  { x: 205, h: 40 },
  { x: 755, h: 42 },
  { x: 810, h: 64 },
  { x: 850, h: 46 },
];

export function ProposalBallroomSvg() {
  return (
    <motion.div
      initial={{ scale: 0.94, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.4, ease: 'easeOut' }}
      className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-gold/45 shadow-royal"
    >
      <svg
        viewBox="0 0 960 440"
        className="block h-[260px] w-full object-cover sm:h-[340px] md:h-[390px]"
        preserveAspectRatio="xMidYMid slice"
        aria-label="Candlelit royal palace scene with Rimon kneeling and presenting a diamond ring"
      >
        <defs>
          <linearGradient id="ballroomWall" x1="0" y1="0" x2="0" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#120719" />
            <stop offset="60%" stopColor="#2B0E22" />
            <stop offset="100%" stopColor="#160814" />
          </linearGradient>
          <linearGradient id="archSky" x1="0" y1="0" x2="0" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#080412" />
            <stop offset="55%" stopColor="#1F0D2E" />
            <stop offset="100%" stopColor="#4A142D" />
          </linearGradient>
          <linearGradient id="marbleFloor" x1="0" y1="300" x2="0" y2="440" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2E0F21" />
            <stop offset="45%" stopColor="#1B0A18" />
            <stop offset="100%" stopColor="#0A050D" />
          </linearGradient>
          <linearGradient id="velvetCurtain" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B0816" />
            <stop offset="50%" stopColor="#751530" />
            <stop offset="100%" stopColor="#2C0611" />
          </linearGradient>
          <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="22%" stopColor="#FFF0B8" stopOpacity="0.8" />
            <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="candleHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFDE8A" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Backdrop wall */}
        <rect width="960" height="315" fill="url(#ballroomWall)" />

        {/* Grand palace arch opening */}
        <path
          d="M270 315 V145 Q480 -5 690 145 V315 Z"
          fill="url(#archSky)"
          stroke="#D4AF37"
          strokeWidth="3"
          strokeOpacity="0.7"
        />
        <path
          d="M286 315 V150 Q480 18 674 150 V315"
          fill="none"
          stroke="#F6E297"
          strokeWidth="1"
          strokeOpacity="0.4"
        />

        {/* Moon & stars visible through arch */}
        <circle cx="480" cy="118" r="68" fill="url(#candleHalo)" />
        <circle cx="480" cy="118" r="24" fill="#FFF6D6" />
        {[
          [340, 120],
          [385, 86],
          [570, 92],
          [622, 130],
          [420, 152],
          [538, 148],
        ].map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r="1.8" fill="#FFF2CC" opacity="0.8" />
        ))}

        {/* Burgundy velvet drapes */}
        <path d="M0 0 H285 Q245 140 270 320 H0 Z" fill="url(#velvetCurtain)" />
        <path d="M960 0 H675 Q715 140 690 320 H960 Z" fill="url(#velvetCurtain)" />
        <path d="M262 0 Q222 145 256 320" fill="none" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M698 0 Q738 145 704 320" fill="none" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="2.5" />

        {/* Marble ballroom floor */}
        <rect y="308" width="960" height="132" fill="url(#marbleFloor)" />
        <line x1="0" y1="308" x2="960" y2="308" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1.5" />
        {/* Perspective gold carpet runner */}
        <polygon points="390,308 570,308 730,440 230,440" fill="#5B1025" fillOpacity="0.72" />
        <line x1="390" y1="308" x2="230" y2="440" stroke="#D4AF37" strokeOpacity="0.65" strokeWidth="1.8" />
        <line x1="570" y1="308" x2="730" y2="440" stroke="#D4AF37" strokeOpacity="0.65" strokeWidth="1.8" />

        {/* Ornate golden chandelier */}
        <g transform="translate(480, 0)">
          <line x1="0" y1="0" x2="0" y2="34" stroke="#D4AF37" strokeWidth="2" />
          <path d="M-56 38 Q0 58 56 38" fill="none" stroke="#D4AF37" strokeWidth="2" />
          {[-48, -24, 0, 24, 48].map((cx, i) => (
            <g key={i} transform={`translate(${cx}, ${i === 2 ? 46 : 40})`}>
              <circle cx="0" cy="-6" r="14" fill="url(#candleHalo)" />
              <circle cx="0" cy="-6" r="3" fill="#FFF7D6" />
            </g>
          ))}
        </g>

        {/* Golden candles */}
        {CANDLES.map((c, idx) => (
          <g key={idx} transform={`translate(${c.x}, 368)`}>
            <circle cx="0" cy={-c.h - 14} r="36" fill="url(#candleHalo)" />
            <rect x="-7" y={-c.h} width="14" height={c.h} rx="2" fill="#F5E6C8" fillOpacity="0.92" />
            <path
              className="candle-flame"
              d={`M0 ${-c.h - 22} Q-6 ${-c.h - 10} 0 ${-c.h - 2} Q6 ${-c.h - 10} 0 ${-c.h - 22} Z`}
              fill="#FFD166"
            />
          </g>
        ))}

        {/* Red roses scattered along carpet */}
        {[290, 345, 430, 535, 620, 675, 480].map((rx, i) => (
          <g key={i} transform={`translate(${rx}, ${360 + (i % 3) * 20})`}>
            <circle cx="0" cy="0" r="8" fill="#8B0000" />
            <circle cx="-2" cy="-2" r="4.5" fill="#C92A46" />
          </g>
        ))}

        {/* Spotlight aura around couple */}
        <ellipse cx="480" cy="272" rx="185" ry="120" fill="#D4AF37" fillOpacity="0.08" />

        {/* Sejuti standing gracefully */}
        <g transform="translate(556, 200)">
          <ellipse cx="0" cy="148" rx="34" ry="8" fill="#000000" fillOpacity="0.5" />
          {/* Royal gown */}
          <path
            d="M-11 46 L11 46 L38 148 L-38 148 Z"
            fill="#6E142D"
            stroke="#D4AF37"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <path d="M-13 33 Q0 25 13 33 L11 48 L-11 48 Z" fill="#8D1C3E" />
          {/* Hands gently near heart */}
          <path d="M-10 38 L-18 52 L-6 58" fill="none" stroke="#E6C3AA" strokeWidth="4" strokeLinecap="round" />
          {/* Head & flowing hair */}
          <circle cx="3" cy="14" r="14" fill="#180D16" />
          <path d="M-9 12 Q-20 42 -14 70 Q-2 52 -3 22 Z" fill="#140A12" />
          <circle cx="-1" cy="16" r="10.5" fill="#E6C3AA" fillOpacity="0.92" />
          {/* Small golden crown */}
          <path d="M-7 4 L-4 -2 L0 2 L4 -2 L7 4 Z" fill="#F6E297" />
        </g>

        {/* Rimon kneeling on one knee */}
        <g transform="translate(392, 240)">
          <ellipse cx="8" cy="108" rx="40" ry="8" fill="#000000" fillOpacity="0.5" />
          {/* Kneeling legs */}
          <path
            d="M-4 66 L-18 98 L2 104 M8 66 L26 78 L28 106"
            fill="none"
            stroke="#130D1B"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Jacket torso leaning slightly forward */}
          <path
            d="M-14 26 Q2 18 18 28 L12 72 L-14 68 Z"
            fill="#1D142B"
            stroke="#D4AF37"
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />
          {/* Outstretched arm offering the ring box */}
          <path
            d="M14 34 L54 22"
            stroke="#1D142B"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <circle cx="58" cy="21" r="4.5" fill="#DFB89E" />
          {/* Head looking upward lovingly */}
          <circle cx="4" cy="10" r="12" fill="#DFB89E" fillOpacity="0.92" />
          <path d="M-8 10 Q0 -8 14 2 Q12 -6 2 -6 Q-9 -6 -8 10 Z" fill="#140A12" />
        </g>

        {/* Glowing diamond ring center-stage */}
        <g transform="translate(462, 248)">
          <motion.circle
            cx="0"
            cy="-10"
            r="46"
            fill="url(#ringGlow)"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Velvet ring box */}
          <rect x="-12" y="2" width="24" height="14" rx="3" fill="#4A0B1E" stroke="#D4AF37" strokeWidth="1.1" />
          <path d="M-12 2 L-8 -8 H8 L12 2 Z" fill="#6E142D" stroke="#D4AF37" strokeWidth="1" />
          {/* Gold band */}
          <circle cx="0" cy="-6" r="6" fill="none" stroke="#F6E297" strokeWidth="2.2" />
          {/* Diamond */}
          <motion.polygon
            points="0,-20 6,-13 0,-9 -6,-13"
            fill="#FFFFFF"
            stroke="#E6F4FF"
            strokeWidth="0.6"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          {/* Star sparkles around ring */}
          <motion.path
            d="M0 -30 V-22 M-4 -26 H4"
            stroke="#FFF8D4"
            strokeWidth="1.6"
            strokeLinecap="round"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </g>
      </svg>

      {/* Soft cinematic vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, transparent 48%, rgba(9,6,17,0.68) 100%)',
        }}
      />
    </motion.div>
  );
}
