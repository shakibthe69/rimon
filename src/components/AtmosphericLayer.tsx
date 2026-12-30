import { useEffect, useMemo, useState, type CSSProperties } from 'react';

interface AtmosphericLayerProps {
  intensity?: 'subtle' | 'normal' | 'celebration';
  showPetals?: boolean;
  showHearts?: boolean;
  showGoldDust?: boolean;
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export function AtmosphericLayer({
  intensity = 'normal',
  showPetals = true,
  showHearts = true,
  showGoldDust = true,
}: AtmosphericLayerProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const scale = isMobile ? 0.55 : 1;
  const mult = intensity === 'celebration' ? 1.65 : intensity === 'subtle' ? 0.55 : 1;

  const dustCount = Math.round(28 * scale * mult);
  const petalCount = Math.round(14 * scale * mult);
  const heartCount = Math.round(10 * scale * mult);

  const goldDust = useMemo(
    () =>
      Array.from({ length: dustCount }, (_, i) => ({
        id: i,
        left: `${(seededRandom(i + 11) * 100).toFixed(2)}%`,
        top: `${(seededRandom(i + 37) * 100).toFixed(2)}%`,
        size: 1.8 + seededRandom(i + 53) * 3.4,
        dur: `${(3 + seededRandom(i + 71) * 5).toFixed(2)}s`,
        delay: `${(seededRandom(i + 89) * 5).toFixed(2)}s`,
      })),
    [dustCount],
  );

  const petals = useMemo(
    () =>
      Array.from({ length: petalCount }, (_, i) => ({
        id: i,
        left: `${(seededRandom(i + 101) * 100).toFixed(2)}%`,
        size: 11 + seededRandom(i + 131) * 11,
        dur: `${(11 + seededRandom(i + 151) * 9).toFixed(2)}s`,
        delay: `${(seededRandom(i + 173) * -14).toFixed(2)}s`,
        drift: `${((seededRandom(i + 197) - 0.45) * 120).toFixed(0)}px`,
        spin: `${(220 + seededRandom(i + 211) * 260).toFixed(0)}deg`,
        tone: i % 3 === 0 ? '#a81c36' : i % 3 === 1 ? '#7d1935' : '#c92a46',
      })),
    [petalCount],
  );

  const hearts = useMemo(
    () =>
      Array.from({ length: heartCount }, (_, i) => ({
        id: i,
        left: `${(seededRandom(i + 307) * 94 + 3).toFixed(2)}%`,
        size: 12 + seededRandom(i + 331) * 12,
        dur: `${(13 + seededRandom(i + 353) * 9).toFixed(2)}s`,
        delay: `${(seededRandom(i + 379) * -16).toFixed(2)}s`,
        drift: `${((seededRandom(i + 401) - 0.5) * 80).toFixed(0)}px`,
        color: i % 2 === 0 ? '#d4af37' : '#d84a68',
      })),
    [heartCount],
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {showGoldDust &&
        goldDust.map((p) => (
          <span
            key={`dust-${p.id}`}
            className="ambient-star absolute rounded-full bg-gold-light"
            style={
              {
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                boxShadow: '0 0 10px rgba(243, 220, 134, 0.85)',
                '--dur': p.dur,
                '--delay': p.delay,
              } as CSSProperties
            }
          />
        ))}

      {showPetals &&
        petals.map((petal) => (
          <svg
            key={`petal-${petal.id}`}
            viewBox="0 0 24 24"
            className="ambient-petal absolute -top-8"
            style={
              {
                left: petal.left,
                width: `${petal.size}px`,
                height: `${petal.size}px`,
                filter: 'drop-shadow(0 4px 8px rgba(139, 0, 0, 0.35))',
                '--dur': petal.dur,
                '--delay': petal.delay,
                '--drift': petal.drift,
                '--spin': petal.spin,
              } as CSSProperties
            }
          >
            <path
              d="M12 2C7 5 3 10.5 5 16.5C6.4 20.5 10 22 12 22C15 22 19 19.5 19.5 14C20 8.5 16 4.2 12 2Z"
              fill={petal.tone}
              fillOpacity="0.82"
            />
            <path
              d="M12 5C9.5 8 8.2 12.5 9.8 18"
              stroke="#f5c6c6"
              strokeOpacity="0.22"
              strokeWidth="0.9"
              fill="none"
            />
          </svg>
        ))}

      {showHearts &&
        hearts.map((h) => (
          <svg
            key={`heart-${h.id}`}
            viewBox="0 0 24 24"
            className="ambient-heart absolute bottom-0"
            style={
              {
                left: h.left,
                width: `${h.size}px`,
                height: `${h.size}px`,
                filter: `drop-shadow(0 0 8px ${h.color}99)`,
                '--dur': h.dur,
                '--delay': h.delay,
                '--drift': h.drift,
              } as CSSProperties
            }
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={h.color}
              fillOpacity="0.52"
            />
          </svg>
        ))}
    </div>
  );
}
