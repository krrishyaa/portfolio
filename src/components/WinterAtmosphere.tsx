import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface WinterAtmosphereProps {
  enabled: boolean;
}

interface Flake {
  id: number;
  leftPct: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  opacity: number;
  isCrystal: boolean;
}

// Deterministic pseudo-random helper so SSR/CSR & re-renders stay stable
function seeded(i: number, salt: number): number {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function WinterAtmosphere({ enabled }: WinterAtmosphereProps) {
  const flakes = useMemo<Flake[]>(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      leftPct: seeded(i, 1) * 98 + 1,
      size: i % 5 === 0 ? 9 + seeded(i, 2) * 5 : 3 + seeded(i, 3) * 3.5,
      duration: 11 + seeded(i, 4) * 11,
      delay: -(seeded(i, 5) * 18),
      sway: (seeded(i, 6) - 0.5) * 38,
      opacity: i % 5 === 0 ? 0.42 + seeded(i, 7) * 0.22 : 0.34 + seeded(i, 8) * 0.28,
      isCrystal: i % 5 === 0,
    }));
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
    >
      {/* Subtle winter morning frost mist along the very top edge */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#DCE8FF]/40 via-[#EBF2FF]/15 to-transparent" />

      {/* Minimalist falling ice-blue micro-snow & crystal flakes */}
      {flakes.map((flake) => (
        <motion.div
          key={flake.id}
          initial={{ y: '-6vh', x: 0, rotate: 0 }}
          animate={{
            y: '106vh',
            x: [0, flake.sway, -flake.sway * 0.5, flake.sway * 0.35, 0],
            rotate: flake.isCrystal ? [0, 180, 360] : 0,
          }}
          transition={{
            y: {
              repeat: Infinity,
              duration: flake.duration,
              delay: flake.delay,
              ease: 'linear',
            },
            x: {
              repeat: Infinity,
              duration: flake.duration * 0.85,
              delay: flake.delay,
              ease: 'easeInOut',
            },
            rotate: flake.isCrystal
              ? {
                  repeat: Infinity,
                  duration: flake.duration * 1.1,
                  ease: 'linear',
                }
              : undefined,
          }}
          style={{
            left: `${flake.leftPct}%`,
            opacity: flake.opacity,
          }}
          className="absolute top-0"
        >
          {flake.isCrystal ? (
            <svg
              width={flake.size}
              height={flake.size}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6D95EC"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            </svg>
          ) : (
            <span
              style={{
                width: `${flake.size}px`,
                height: `${flake.size}px`,
              }}
              className="block rounded-full bg-[#87ACEF] shadow-[0_0_6px_rgba(135,172,239,0.55)]"
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
