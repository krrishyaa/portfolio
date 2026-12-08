import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { playFoxSingAudio } from '../utils/foxAudio';
import { SnowSceneBackdrop } from './SnowSceneBackdrop';

interface FoxTrackProps {
  soundEnabled: boolean;
}

interface GoldenNote {
  id: number;
  kind: 'eighth' | 'beamed' | 'double' | 'sparkle';
  startX: number;
  endX: number;
  endY: number;
  rotate: number;
  delay: number;
  duration: number;
  scale: number;
}

const SINGING_NOTES: GoldenNote[] = [
  { id: 1, kind: 'eighth', startX: -6, endX: -36, endY: -54, rotate: -18, delay: 0.0, duration: 1.45, scale: 1.0 },
  { id: 2, kind: 'beamed', startX: 4, endX: 22, endY: -64, rotate: 14, delay: 0.25, duration: 1.55, scale: 1.08 },
  { id: 3, kind: 'eighth', startX: 10, endX: 46, endY: -44, rotate: 22, delay: 0.5, duration: 1.4, scale: 0.92 },
  { id: 4, kind: 'double', startX: -4, endX: -20, endY: -70, rotate: -12, delay: 0.75, duration: 1.5, scale: 0.98 },
  { id: 5, kind: 'beamed', startX: 6, endX: 34, endY: -68, rotate: 18, delay: 1.0, duration: 1.5, scale: 1.02 },
  { id: 6, kind: 'sparkle', startX: -8, endX: -42, endY: -34, rotate: -24, delay: 0.38, duration: 1.35, scale: 0.9 },
  { id: 7, kind: 'sparkle', startX: 8, endX: 40, endY: -30, rotate: 24, delay: 0.88, duration: 1.35, scale: 0.85 },
];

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
  const [isSinging, setIsSinging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [facingRight, setFacingRight] = useState(true);
  const mountedRef = useRef(true);

  const progress = useMotionValue(0.08);
  const dirRef = useRef<1 | -1>(1);
  const pauseTimerRef = useRef<number>(0);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useAnimationFrame((_, delta) => {
    if (isHovered && !isSinging) return;

    const dt = Math.min(delta, 50) / 1000;
    if (pauseTimerRef.current > 0) {
      pauseTimerRef.current -= dt;
      return;
    }

    const speed = isSinging ? 0.055 : 0.072;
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

  const foxLeft = useTransform(progress, [0, 1], ['4%', '86%']);

  const handleTapFox = () => {
    setIsSinging(true);
    playFoxSingAudio(soundEnabled, () => {
      if (mountedRef.current) {
        setIsSinging(false);
      }
    });
  };

  const showSitting = isHovered && !isSinging;

  return (
    <div
      className="relative w-full pt-3 pb-2 sm:pt-4 sm:pb-3 overflow-hidden select-none"
      aria-label="Seamless winter twilight scene with sunflower fox"
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-8">
        {/* Seamless Feathered Snowy Twilight Scene (No Border, No Dotted Line) */}
        <div className="relative h-[132px] sm:h-[152px] w-full flex items-end">
          <SnowSceneBackdrop />

          {/* Walking / Hover-Sitting / Singing-Dancing Sunflower Fox */}
          <motion.div
            style={{ left: foxLeft }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="absolute bottom-[14px] sm:bottom-[16px] z-20 flex items-end cursor-pointer"
          >
            <button
              type="button"
              onClick={handleTapFox}
              aria-label="Tap fox to sing"
              title={
                isSinging
                  ? 'Singing...'
                  : showSitting
                    ? 'Click to sing!'
                    : 'Hover to sit • Click to sing!'
              }
              className="relative flex items-end cursor-pointer focus:outline-none bg-transparent border-0 p-0"
            >
              {/* Subtle soft shadow directly beneath fox paws on snow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 w-[56px] sm:w-[64px] h-[7px] rounded-full bg-[#6B82AC]/25 blur-[2px]"
              />

              {/* Continuous Golden Musical Notes Dispersing Around the Fox Until Song Ends */}
              {isSinging && (
                <div
                  className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                  aria-hidden="true"
                >
                  {SINGING_NOTES.map((note) => (
                    <motion.span
                      key={note.id}
                      initial={{ opacity: 0, x: note.startX, y: -12, scale: 0.4, rotate: 0 }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        x: [note.startX, note.endX * 0.65, note.endX],
                        y: [-12, note.endY * 0.6, note.endY],
                        scale: [0.4, note.scale * 1.12, note.scale],
                        rotate: [0, note.rotate * 0.5, note.rotate],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: note.duration,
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

              {/* Direction Flip Container */}
              <motion.div
                animate={{ scaleX: facingRight ? 1 : -1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="flex items-end gap-1"
              >
                {/* Powdery snow puffs kicked behind paws */}
                <div
                  className={`transition-opacity duration-150 ${showSitting ? 'opacity-0' : 'opacity-100'}`}
                  aria-hidden="true"
                >
                  <motion.div
                    key={isSinging ? 'puffs-sing' : 'puffs-walk'}
                    animate={{ x: [0, -7, -11], y: [0, -3, -1], opacity: [0.75, 0.45, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: isSinging ? 0.38 : 0.55,
                      ease: 'easeOut',
                    }}
                    className="flex items-center gap-0.5 pb-1.5 pr-0.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white shadow-2xs" />
                    <span className="w-1 h-1 rounded-full bg-white/80" />
                  </motion.div>
                </div>

                {/* Hover-Sitting Pose OR Walking / Singing-Dance Rig */}
                {showSitting ? (
                  <motion.div
                    key="sitting-fox"
                    initial={{ opacity: 0.7, scale: 0.92, y: -3 }}
                    animate={{
                      opacity: 1,
                      scale: [1, 1.02, 1],
                      y: [0, 0.5, 0],
                    }}
                    transition={{
                      opacity: { duration: 0.14 },
                      scale: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' },
                      y: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' },
                    }}
                    className="relative h-[62px] sm:h-[70px] w-[70px] sm:w-[78px] origin-bottom"
                  >
                    <img
                      src="/assets/fox/sit.png"
                      alt="Cute chibi fox sitting politely with a yellow sunflower"
                      className="w-full h-full object-contain object-bottom drop-shadow-[0_4px_8px_rgba(30,45,80,0.16)]"
                    />
                    <motion.span
                      initial={{ opacity: 0, y: 4, scale: 0.6 }}
                      animate={{ opacity: 1, y: -4, scale: 1 }}
                      style={{ scaleX: facingRight ? 1 : -1 }}
                      className="pointer-events-none absolute -top-2.5 right-2 text-[11px] font-bold text-amber-500 drop-shadow-xs"
                    >
                      ✿
                    </motion.span>
                  </motion.div>
                ) : (
                  <motion.div
                    key={isSinging ? 'fox-sing-rig' : 'fox-walk-rig'}
                    animate={
                      isSinging
                        ? {
                            y: [0, -8, -1, -7, 0],
                            rotate: [-5.5, 5.5, -5.5],
                            scaleY: [1, 1.06, 0.96, 1.05, 1],
                            scaleX: [1, 0.97, 1.03, 0.98, 1],
                          }
                        : {
                            y: [0, -4, 0, -3.5, 0],
                            rotate: [-2.2, 2.2, -1.8, 2.0, -2.2],
                          }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: isSinging ? 0.56 : 0.52,
                      ease: 'easeInOut',
                    }}
                    className="relative h-[58px] sm:h-[66px] w-[75.5px] sm:w-[86px] origin-bottom"
                  >
                    {/* 1. Fluffy Tail */}
                    <motion.img
                      src="/assets/fox/tail.png"
                      alt=""
                      aria-hidden="true"
                      animate={
                        isSinging
                          ? { rotate: [-20, 22, -20] }
                          : { rotate: [-14, 15, -11, 14, -14] }
                      }
                      transition={{
                        repeat: Infinity,
                        duration: isSinging ? 0.36 : 0.68,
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
                          ? { rotate: [-24, 0, 26, 0, -24], y: [0, -6, -3, 0, 0] }
                          : { rotate: [-20, 0, 22, 0, -20], y: [0, -4.5, -2, 0, 0] }
                      }
                      transition={{
                        repeat: Infinity,
                        duration: isSinging ? 0.4 : 0.52,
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
                          ? { rotate: [26, 0, -22, 0, 26], y: [-4, 0, 0, -6.5, -4] }
                          : { rotate: [20, 0, -18, 0, 20], y: [-2.5, 0, 0, -4.5, -2.5] }
                      }
                      transition={{
                        repeat: Infinity,
                        duration: isSinging ? 0.4 : 0.52,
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
                          ? { rotate: [26, 0, -24, 0, 26], y: [-4, 0, 0, -6.5, -4] }
                          : { rotate: [22, 0, -20, 0, 22], y: [-2.5, 0, 0, -5, -2.5] }
                      }
                      transition={{
                        repeat: Infinity,
                        duration: isSinging ? 0.4 : 0.52,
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
                          ? { rotate: [-22, 0, 25, 0, -22], y: [0, -6.5, -3, 0, 0] }
                          : { rotate: [-18, 0, 20, 0, -18], y: [0, -5, -2, 0, 0] }
                      }
                      transition={{
                        repeat: Infinity,
                        duration: isSinging ? 0.4 : 0.52,
                        ease: 'linear',
                      }}
                      style={{ transformOrigin: '59.5% 75.2%' }}
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                    />

                    {/* 6. Main Torso, Head & Sunflower */}
                    <img
                      src="/assets/fox/body.png"
                      alt="Cute chibi fox walking on snow carrying a yellow sunflower"
                      className="relative z-10 w-full h-full object-contain drop-shadow-[0_4px_8px_rgba(30,45,80,0.16)]"
                    />
                  </motion.div>
                )}
              </motion.div>
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
