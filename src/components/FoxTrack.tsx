import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { playFoxSingAudio } from '../utils/foxAudio';

interface FoxTrackProps {
  soundEnabled: boolean;
}

interface GoldenNote {
  id: number;
  kind: 'eighth' | 'beamed' | 'double' | 'sparkle';
  endX: number;
  endY: number;
  rotate: number;
  delay: number;
  scale: number;
}

const SINGING_NOTES: GoldenNote[] = [
  { id: 1, kind: 'eighth', endX: -34, endY: -46, rotate: -18, delay: 0.0, scale: 1.0 },
  { id: 2, kind: 'beamed', endX: 16, endY: -58, rotate: 12, delay: 0.12, scale: 1.08 },
  { id: 3, kind: 'eighth', endX: 46, endY: -38, rotate: 22, delay: 0.24, scale: 0.92 },
  { id: 4, kind: 'double', endX: -18, endY: -64, rotate: -10, delay: 0.38, scale: 0.96 },
  { id: 5, kind: 'beamed', endX: 34, endY: -62, rotate: 16, delay: 0.52, scale: 1.0 },
  { id: 6, kind: 'sparkle', endX: -42, endY: -26, rotate: -25, delay: 0.18, scale: 0.85 },
  { id: 7, kind: 'eighth', endX: 4, endY: -72, rotate: 8, delay: 0.68, scale: 0.9 },
];

function seeded(i: number, salt: number): number {
  const x = Math.sin(i * 19.31 + salt * 73.17) * 43758.5453;
  return x - Math.floor(x);
}

function GoldenNoteSvg({ kind }: { kind: GoldenNote['kind'] }) {
  if (kind === 'beamed') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 drop-shadow-[0_2px_6px_rgba(234,179,8,0.45)]" fill="none">
        <defs>
          <linearGradient id="goldNoteA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="50%" stopColor="#EAB308" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>
        <path
          d="M9 17.5V6.2L19 4.5V15.5"
          stroke="url(#goldNoteA)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M9 8.8L19 7.1" stroke="url(#goldNoteA)" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="6.8" cy="17.8" rx="2.7" ry="2.1" transform="rotate(-18 6.8 17.8)" fill="url(#goldNoteA)" />
        <ellipse cx="16.8" cy="15.8" rx="2.7" ry="2.1" transform="rotate(-18 16.8 15.8)" fill="url(#goldNoteA)" />
      </svg>
    );
  }

  if (kind === 'double') {
    return (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 drop-shadow-[0_2px_6px_rgba(234,179,8,0.45)]" fill="none">
        <defs>
          <linearGradient id="goldNoteB" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
        </defs>
        <path
          d="M11 18V5.2C11 5.2 15.2 5.4 17 8.4"
          stroke="url(#goldNoteB)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <ellipse cx="8.5" cy="18.2" rx="3" ry="2.2" transform="rotate(-18 8.5 18.2)" fill="url(#goldNoteB)" />
      </svg>
    );
  }

  if (kind === 'sparkle') {
    return (
      <svg viewBox="0 0 24 24" className="w-3 h-3 drop-shadow-[0_2px_5px_rgba(245,158,11,0.5)]">
        <path
          d="M12 2L14.1 9.9L22 12L14.1 14.1L12 22L9.9 14.1L2 12L9.9 9.9L12 2Z"
          fill="#F59E0B"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 drop-shadow-[0_2px_6px_rgba(234,179,8,0.45)]" fill="none">
      <defs>
        <linearGradient id="goldNoteC" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>
      <path
        d="M12 18V5.5C14.5 6.8 16.5 8.5 16.8 10.8"
        stroke="url(#goldNoteC)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <ellipse cx="9.3" cy="18.2" rx="2.9" ry="2.2" transform="rotate(-18 9.3 18.2)" fill="url(#goldNoteC)" />
    </svg>
  );
}

export function FoxTrack({ soundEnabled }: FoxTrackProps) {
  const laneRef = useRef<HTMLDivElement>(null);
  const [singCount, setSingCount] = useState(0);
  const [isSinging, setIsSinging] = useState(false);
  const [facingRight, setFacingRight] = useState(true);
  const singTimeoutRef = useRef<number | null>(null);

  const progress = useMotionValue(0.06);
  const dirRef = useRef<1 | -1>(1);
  const pauseTimerRef = useRef<number>(0);

  // Path-localized snow flurries inside the snowy track
  const pathFlakes = useMemo(
    () =>
      Array.from({ length: 24 }).map((_, i) => ({
        id: i,
        leftPct: seeded(i, 1) * 96 + 2,
        size: 2.2 + seeded(i, 2) * 3.2,
        duration: 2.8 + seeded(i, 3) * 2.6,
        delay: -(seeded(i, 4) * 4),
        drift: (seeded(i, 5) - 0.5) * 22,
        opacity: 0.45 + seeded(i, 6) * 0.45,
      })),
    []
  );

  useEffect(() => {
    return () => {
      if (singTimeoutRef.current !== null) {
        window.clearTimeout(singTimeoutRef.current);
      }
    };
  }, []);

  useAnimationFrame((_, delta) => {
    // Pause gently while singing so the musical performance shines
    if (isSinging) return;

    const dt = Math.min(delta, 50) / 1000;
    if (pauseTimerRef.current > 0) {
      pauseTimerRef.current -= dt;
      return;
    }

    const speed = 0.072;
    let next = progress.get() + dirRef.current * speed * dt;

    if (next >= 1) {
      next = 1;
      dirRef.current = -1;
      pauseTimerRef.current = 0.35;
      setFacingRight(false);
    } else if (next <= 0) {
      next = 0;
      dirRef.current = 1;
      pauseTimerRef.current = 0.35;
      setFacingRight(true);
    }

    progress.set(next);
  });

  const foxLeft = useTransform(progress, [0, 1], ['2%', '88%']);

  const handleTapFox = () => {
    setSingCount((c) => c + 1);
    setIsSinging(true);
    playFoxSingAudio(soundEnabled);

    if (singTimeoutRef.current !== null) {
      window.clearTimeout(singTimeoutRef.current);
    }
    singTimeoutRef.current = window.setTimeout(() => {
      setIsSinging(false);
    }, 2200);
  };

  return (
    <div
      className="relative w-full py-4 sm:py-5 overflow-hidden select-none"
      aria-label="Snowy walking track with singing sunflower fox"
    >
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        {/* Cozy Animated Snow Path Container */}
        <div
          ref={laneRef}
          className="relative h-[94px] sm:h-[104px] w-full flex items-end rounded-2xl overflow-hidden border border-[#DCE6F4] bg-gradient-to-b from-[#EFF5FD]/55 via-[#F4F8FE]/80 to-[#FFFFFF]"
        >
          {/* Localized Snow Flurries Falling Inside the Path */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {pathFlakes.map((f) => (
              <motion.span
                key={f.id}
                initial={{ y: -8, x: 0, opacity: 0 }}
                animate={{
                  y: 96,
                  x: [0, f.drift, -f.drift * 0.4],
                  opacity: [0, f.opacity, f.opacity, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: f.duration,
                  delay: f.delay,
                  ease: 'linear',
                }}
                style={{
                  left: `${f.leftPct}%`,
                  width: `${f.size}px`,
                  height: `${f.size}px`,
                }}
                className="absolute top-0 rounded-full bg-white shadow-[0_0_5px_rgba(147,180,235,0.75)] border border-[#D4E3FA]/70"
              />
            ))}
          </div>

          {/* Rolling Snowdrifts Along Bottom of Path */}
          <svg
            viewBox="0 0 1000 36"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[26px] sm:h-[30px] z-10"
            aria-hidden="true"
          >
            {/* Back snow mound */}
            <path
              d="M0 16 Q90 6 190 15 T390 14 T610 16 T820 12 T1000 16 L1000 36 L0 36 Z"
              fill="#E5EFFB"
            />
            {/* Front crisp snow cushion */}
            <path
              d="M0 22 Q110 13 240 21 T490 19 T760 22 T1000 18 L1000 36 L0 36 Z"
              fill="#FFFFFF"
            />
            {/* Delicate ice-blue snow ridge highlight */}
            <path
              d="M0 22 Q110 13 240 21 T490 19 T760 22 T1000 18"
              fill="none"
              stroke="#D0DFF4"
              strokeWidth="1.2"
            />
          </svg>

          {/* Subtle snow footprints along the drift */}
          <div className="pointer-events-none absolute bottom-[6px] left-6 right-6 z-10 flex justify-between opacity-55">
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                className="w-1.5 h-0.5 rounded-full bg-[#C7D7EE]"
              />
            ))}
          </div>

          {/* Walking / Singing Articulated Sunflower Fox */}
          <motion.div
            style={{ left: foxLeft }}
            className="absolute bottom-[9px] z-20 flex items-end cursor-pointer"
          >
            <button
              type="button"
              onClick={handleTapFox}
              aria-label="Tap fox to sing"
              title="Click or tap me to sing!"
              className="relative flex items-end cursor-pointer focus:outline-none bg-transparent border-0 p-0"
            >
              {/* Golden Musical Notes Bursting Around the Fox When Clicked/Tapped */}
              <AnimatePresence>
                {isSinging && (
                  <div
                    key={`notes-${singCount}`}
                    className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    {SINGING_NOTES.map((note) => (
                      <motion.span
                        key={note.id}
                        initial={{ opacity: 0, x: 0, y: -12, scale: 0.4, rotate: 0 }}
                        animate={{
                          opacity: [0, 1, 1, 0],
                          x: [0, note.endX * 0.65, note.endX],
                          y: [-12, note.endY * 0.6, note.endY],
                          scale: [0.4, note.scale * 1.15, note.scale],
                          rotate: [0, note.rotate * 0.5, note.rotate],
                        }}
                        transition={{
                          duration: 1.55,
                          delay: note.delay,
                          ease: 'easeOut',
                        }}
                        className="absolute"
                      >
                        <GoldenNoteSvg kind={note.kind} />
                      </motion.span>
                    ))}
                  </div>
                )}
              </AnimatePresence>

              {/* Direction Flip Container */}
              <motion.div
                animate={{ scaleX: facingRight ? 1 : -1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="flex items-end gap-1"
              >
                {/* Powdery snow puffs kicked behind paws while walking */}
                <AnimatePresence>
                  {!isSinging && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ x: [0, -7, -11], y: [0, -3, -1], opacity: [0.75, 0.45, 0] }}
                      exit={{ opacity: 0 }}
                      transition={{ repeat: Infinity, duration: 0.55, ease: 'easeOut' }}
                      className="flex items-center gap-0.5 pb-1.5 pr-0.5"
                      aria-hidden="true"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white border border-[#C6D8F2]" />
                      <span className="w-1 h-1 rounded-full bg-[#DDE9FA]" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Articulated Fox Body: Expressive Walk OR Joyful Singing Dance */}
                <motion.div
                  animate={
                    isSinging
                      ? {
                          y: [0, -10, -2, -9, 0, -6, 0],
                          rotate: [-5, 6, -6, 5, -4, 4, 0],
                          scaleY: [1, 1.07, 0.96, 1.06, 0.97, 1.04, 1],
                          scaleX: [1, 0.97, 1.04, 0.97, 1.03, 0.98, 1],
                        }
                      : {
                          y: [0, -4, 0, -3.5, 0],
                          rotate: [-2.2, 2.2, -1.8, 2.0, -2.2],
                        }
                  }
                  transition={
                    isSinging
                      ? { repeat: Infinity, duration: 0.95, ease: 'easeInOut' }
                      : { repeat: Infinity, duration: 0.52, ease: 'easeInOut' }
                  }
                  whileHover={{ scale: 1.06 }}
                  className="relative h-[58px] sm:h-[66px] w-[75.5px] sm:w-[86px] origin-bottom"
                >
                  {/* 1. Fluffy Tail — faster joyful wag while singing */}
                  <motion.img
                    src="/assets/fox/tail.png"
                    alt=""
                    aria-hidden="true"
                    animate={
                      isSinging
                        ? { rotate: [-18, 20, -18, 20, -18] }
                        : { rotate: [-14, 15, -11, 14, -14] }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: isSinging ? 0.38 : 0.68,
                      ease: 'easeInOut',
                    }}
                    style={{ transformOrigin: '32.1% 57.2%' }}
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                  />

                  {/* 2. Far Hind Leg */}
                  <motion.img
                    src="/assets/fox/leg-hr.png"
                    alt=""
                    aria-hidden="true"
                    animate={
                      isSinging
                        ? { rotate: [-6, 8, -6], y: [0, -2, 0] }
                        : { rotate: [-20, 0, 22, 0, -20], y: [0, -4.5, -2, 0, 0] }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: isSinging ? 0.48 : 0.52,
                      ease: 'linear',
                    }}
                    style={{ transformOrigin: '44.9% 77.6%' }}
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                  />

                  {/* 3. Far Front Raised Paw */}
                  <motion.img
                    src="/assets/fox/leg-fr.png"
                    alt=""
                    aria-hidden="true"
                    animate={
                      isSinging
                        ? { rotate: [16, -6, 16], y: [-3, -6, -3] }
                        : { rotate: [20, 0, -18, 0, 20], y: [-2.5, 0, 0, -4.5, -2.5] }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: isSinging ? 0.48 : 0.52,
                      ease: 'linear',
                    }}
                    style={{ transformOrigin: '72.8% 71.4%' }}
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                  />

                  {/* 4. Near Hind Leg */}
                  <motion.img
                    src="/assets/fox/leg-hl.png"
                    alt=""
                    aria-hidden="true"
                    animate={
                      isSinging
                        ? { rotate: [6, -6, 6], y: [0, -2, 0] }
                        : { rotate: [22, 0, -20, 0, 22], y: [-2.5, 0, 0, -5, -2.5] }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: isSinging ? 0.48 : 0.52,
                      ease: 'linear',
                    }}
                    style={{ transformOrigin: '25.5% 75.2%' }}
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                  />

                  {/* 5. Near Front Leg */}
                  <motion.img
                    src="/assets/fox/leg-fl.png"
                    alt=""
                    aria-hidden="true"
                    animate={
                      isSinging
                        ? { rotate: [-10, 8, -10], y: [0, -3, 0] }
                        : { rotate: [-18, 0, 20, 0, -18], y: [0, -5, -2, 0, 0] }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: isSinging ? 0.48 : 0.52,
                      ease: 'linear',
                    }}
                    style={{ transformOrigin: '59.5% 75.2%' }}
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                  />

                  {/* 6. Main Torso, Head & Sunflower */}
                  <img
                    src="/assets/fox/body.png"
                    alt="Cute chibi fox walking on snow carrying a yellow sunflower"
                    className="relative z-10 w-full h-full object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.08)]"
                  />
                </motion.div>
              </motion.div>
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
