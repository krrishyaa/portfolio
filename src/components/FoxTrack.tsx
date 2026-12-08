import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useTransform,
} from 'framer-motion';

interface FoxTrackProps {
  winterEnabled?: boolean;
}

export function FoxTrack({ winterEnabled = true }: FoxTrackProps) {
  const laneRef = useRef<HTMLDivElement>(null);
  const [hops, setHops] = useState(0);
  const [facingRight, setFacingRight] = useState(true);

  // Continuous patrol position from 2% to 88% across the lane (independent of scroll)
  const progress = useMotionValue(0.06);
  const dirRef = useRef<1 | -1>(1);
  const pauseTimerRef = useRef<number>(0);

  useAnimationFrame((_, delta) => {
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

  return (
    <div
      className="relative w-full py-4 sm:py-5 overflow-hidden select-none"
      aria-label="Animated sunflower fox companion walking track"
    >
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        {/* Clean open lane below project captions */}
        <div
          ref={laneRef}
          className={`relative h-[74px] sm:h-[82px] w-full flex items-end border-b border-dashed transition-colors duration-500 ${
            winterEnabled ? 'border-[#CBD8EE]' : 'border-[#DDD9CE]'
          }`}
        >
          {/* Subtle trail dots (frosted ice-blue tint in winter mode) */}
          <div className="absolute bottom-2 left-2 right-2 flex justify-between pointer-events-none opacity-45">
            {Array.from({ length: 22 }).map((_, i) => (
              <span
                key={i}
                className={`w-1 h-1 rounded-full transition-colors duration-500 ${
                  winterEnabled ? 'bg-[#9EB9E8]' : 'bg-[#C7B89E]'
                }`}
              />
            ))}
          </div>

          {/* Autonomous Articulated Walking Sunflower Fox */}
          <motion.div
            style={{ left: foxLeft }}
            className="absolute bottom-[3px] flex items-end cursor-pointer group"
            onClick={() => setHops((h) => h + 1)}
            title="Say hi!"
          >
            {/* Flip container for walking Left->Right vs Right->Left */}
            <motion.div
              animate={{ scaleX: facingRight ? 1 : -1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="flex items-end gap-1"
            >
              {/* Motion dashes trailing behind the fox */}
              <motion.div
                animate={{ x: [0, -5, 0], opacity: [0.45, 0.9, 0.45] }}
                transition={{ repeat: Infinity, duration: 0.65, ease: 'easeInOut' }}
                className={`flex flex-col gap-1 pb-3 pr-0.5 text-[10px] font-bold leading-none ${
                  winterEnabled ? 'text-[#7CA1E8]' : 'text-[#C99B5E]'
                }`}
              >
                <span>{winterEnabled ? '❄' : '='}</span>
                <span className="-ml-1.5">-</span>
              </motion.div>

              {/* Articulated Fox Rig (aspect ratio 753 / 577) */}
              <motion.div
                key={hops}
                initial={hops > 0 ? { y: -22, rotate: -9, scale: 1.08 } : false}
                animate={{
                  y: [0, -3.5, 0, -3, 0],
                  rotate: [-2.2, 2.2, -1.8, 2.0, -2.2],
                }}
                transition={
                  hops > 0
                    ? { type: 'spring', stiffness: 420, damping: 14 }
                    : { repeat: Infinity, duration: 0.56, ease: 'easeInOut' }
                }
                whileHover={{ scale: 1.14, y: -5 }}
                className="relative h-[56px] sm:h-[64px] w-[73px] sm:w-[83.5px] origin-bottom"
              >
                {/* 1. Fluffy Tail — pivots from hip joint and wiggles! */}
                <motion.img
                  src="/assets/fox/tail.png"
                  alt=""
                  aria-hidden="true"
                  animate={{ rotate: [-11, 13, -9, 12, -11] }}
                  transition={{ repeat: Infinity, duration: 0.72, ease: 'easeInOut' }}
                  style={{ transformOrigin: '32.1% 57.2%' }}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                />

                {/* 2. Far Hind Leg (opposite phase stride) */}
                <motion.img
                  src="/assets/fox/leg-hr.png"
                  alt=""
                  aria-hidden="true"
                  animate={{ rotate: [12, -12, 12] }}
                  transition={{ repeat: Infinity, duration: 0.52, ease: 'easeInOut' }}
                  style={{ transformOrigin: '44.9% 77.6%' }}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                />

                {/* 3. Far Front Raised Paw (matches near hind phase) */}
                <motion.img
                  src="/assets/fox/leg-fr.png"
                  alt=""
                  aria-hidden="true"
                  animate={{ rotate: [-12, 12, -12] }}
                  transition={{ repeat: Infinity, duration: 0.52, ease: 'easeInOut' }}
                  style={{ transformOrigin: '72.8% 71.4%' }}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                />

                {/* 4. Near Hind Leg */}
                <motion.img
                  src="/assets/fox/leg-hl.png"
                  alt=""
                  aria-hidden="true"
                  animate={{ rotate: [-12, 12, -12] }}
                  transition={{ repeat: Infinity, duration: 0.52, ease: 'easeInOut' }}
                  style={{ transformOrigin: '25.5% 75.2%' }}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                />

                {/* 5. Near Front Leg (opposite phase stride) */}
                <motion.img
                  src="/assets/fox/leg-fl.png"
                  alt=""
                  aria-hidden="true"
                  animate={{ rotate: [12, -12, 12] }}
                  transition={{ repeat: Infinity, duration: 0.52, ease: 'easeInOut' }}
                  style={{ transformOrigin: '59.5% 75.2%' }}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                />

                {/* 6. Main Torso, Head & Sunflower */}
                <img
                  src="/assets/fox/body.png"
                  alt="Cute chibi fox carrying a yellow sunflower"
                  className="relative z-10 w-full h-full object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.08)]"
                />

                {/* Cheerful sparkles on click */}
                <AnimatePresence>
                  {hops > 0 && (
                    <motion.div
                      key={`spark-${hops}`}
                      initial={{ opacity: 1, y: 0, scale: 0.6 }}
                      animate={{ opacity: 0, y: -26, scale: 1.2 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7 }}
                      className="pointer-events-none absolute -top-3 right-0 text-amber-500 text-xs font-bold whitespace-nowrap"
                    >
                      {winterEnabled ? '✿ ❄ ✦' : '✿ ✦'}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
