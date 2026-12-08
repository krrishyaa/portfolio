import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useTransform,
} from 'framer-motion';

export function FoxTrack() {
  const laneRef = useRef<HTMLDivElement>(null);
  const [hops, setHops] = useState(0);
  const [facingRight, setFacingRight] = useState(true);

  // Continuous patrol position from 2% to 88% across the lane (independent of scroll!)
  const progress = useMotionValue(0.06);
  const dirRef = useRef<1 | -1>(1);
  const pauseTimerRef = useRef<number>(0);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000; // cap frame delta for tab switches
    if (pauseTimerRef.current > 0) {
      pauseTimerRef.current -= dt;
      return;
    }

    // Patrol speed: ~13 seconds end-to-end for a calm, charming walk
    const speed = 0.075;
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
        {/* Clean open off-white lane below project captions */}
        <div
          ref={laneRef}
          className="relative h-[68px] sm:h-[76px] w-full flex items-end border-b border-dashed border-[#DDD9CE]"
        >
          {/* Subtle trail dots */}
          <div className="absolute bottom-2 left-2 right-2 flex justify-between pointer-events-none opacity-35">
            {Array.from({ length: 20 }).map((_, i) => (
              <span key={i} className="w-1 h-1 rounded-full bg-[#C7B89E]" />
            ))}
          </div>

          {/* Autonomous Walking Sunflower Fox */}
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
              className="flex items-end gap-1.5"
            >
              {/* Motion dashes trailing behind the fox */}
              <motion.div
                animate={{ x: [0, -5, 0], opacity: [0.45, 0.9, 0.45] }}
                transition={{ repeat: Infinity, duration: 0.7, ease: 'easeInOut' }}
                className="flex flex-col gap-1 pb-3 pr-0.5 text-[#C99B5E] text-[10px] font-bold leading-none"
              >
                <span>=</span>
                <span className="-ml-1.5">-</span>
              </motion.div>

              {/* Jiggling / Wiggling trot animation */}
              <motion.div
                key={hops}
                initial={hops > 0 ? { y: -22, rotate: -10, scale: 1.08 } : false}
                animate={{
                  y: [0, -5, 0, -4, 0],
                  rotate: [-3, 3.2, -2.5, 2.8, -3],
                  scaleY: [1, 0.96, 1.03, 0.97, 1],
                  scaleX: [1, 1.03, 0.98, 1.02, 1],
                }}
                transition={
                  hops > 0
                    ? {
                        type: 'spring',
                        stiffness: 420,
                        damping: 14,
                      }
                    : {
                        repeat: Infinity,
                        duration: 0.68,
                        ease: 'easeInOut',
                      }
                }
                whileHover={{ scale: 1.14, y: -6 }}
                className="relative origin-bottom"
              >
                <img
                  src="/assets/fox-sunflower.png"
                  alt="Cute chibi fox carrying a yellow sunflower"
                  className="h-[52px] sm:h-[60px] w-auto object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.08)]"
                />

                {/* Cheerful sunflower sparkles on click */}
                <AnimatePresence>
                  {hops > 0 && (
                    <motion.div
                      key={`spark-${hops}`}
                      initial={{ opacity: 1, y: 0, scale: 0.6 }}
                      animate={{ opacity: 0, y: -26, scale: 1.2 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7 }}
                      className="pointer-events-none absolute -top-3 right-0 text-amber-500 text-xs font-bold"
                    >
                      ✿ ✦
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
