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
  const [isHovered, setIsHovered] = useState(false);

  // Continuous patrol position from 2% to 88% across the lane (independent of scroll)
  const progress = useMotionValue(0.06);
  const dirRef = useRef<1 | -1>(1);
  const pauseTimerRef = useRef<number>(0);

  useAnimationFrame((_, delta) => {
    // Pause patrol cleanly while cursor hovers over the fox so it sits in place
    if (isHovered) return;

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
          className={`relative h-[78px] sm:h-[88px] w-full flex items-end border-b border-dashed transition-colors duration-500 ${
            winterEnabled ? 'border-[#CBD8EE]' : 'border-[#DDD9CE]'
          }`}
        >
          {/* Subtle trail dots */}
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

          {/* Autonomous Articulated Walking / Hover-Sitting Sunflower Fox */}
          <motion.div
            style={{ left: foxLeft }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => setHops((h) => h + 1)}
            className="absolute bottom-[3px] flex items-end cursor-pointer group"
            title={isHovered ? 'Sitting with sunflower' : 'Hover to sit • Click to hop'}
          >
            {/* Flip container for walking Left->Right vs Right->Left */}
            <motion.div
              animate={{ scaleX: facingRight ? 1 : -1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="flex items-end gap-1"
            >
              {/* Motion dashes only while walking */}
              <AnimatePresence>
                {!isHovered && (
                  <motion.div
                    initial={{ opacity: 0, x: 4 }}
                    animate={{ opacity: [0.4, 0.9, 0.4], x: [0, -5, 0] }}
                    exit={{ opacity: 0, x: 4 }}
                    transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut' }}
                    className={`flex flex-col gap-1 pb-3 pr-0.5 text-[10px] font-bold leading-none ${
                      winterEnabled ? 'text-[#7CA1E8]' : 'text-[#C99B5E]'
                    }`}
                  >
                    <span>{winterEnabled ? '❄' : '='}</span>
                    <span className="-ml-1.5">-</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sitting Pose (on hover) OR Expressive Walking Rig */}
              <div className="relative flex items-end origin-bottom">
                {isHovered ? (
                  <motion.div
                    key="sitting-fox"
                    initial={{ opacity: 0.6, scale: 0.92, y: -4 }}
                    animate={{
                      opacity: 1,
                      scale: [1, 1.02, 1],
                      y: [0, 0.5, 0],
                    }}
                    transition={{
                      opacity: { duration: 0.16 },
                      scale: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' },
                      y: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' },
                    }}
                    className="relative h-[62px] sm:h-[70px] w-[70px] sm:w-[78px] origin-bottom"
                  >
                    <img
                      src="/assets/fox/sit.png"
                      alt="Cute chibi fox sitting politely with a yellow sunflower"
                      className="w-full h-full object-contain object-bottom drop-shadow-[0_5px_8px_rgba(0,0,0,0.1)]"
                    />
                    {/* Cute floating flower indicator when sitting */}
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
                    key={`walking-fox-${hops}`}
                    initial={hops > 0 ? { y: -22, rotate: -9, scale: 1.08 } : false}
                    animate={{
                      y: [0, -4, 0, -3.5, 0],
                      rotate: [-2.4, 2.4, -2.0, 2.2, -2.4],
                    }}
                    transition={
                      hops > 0
                        ? { type: 'spring', stiffness: 420, damping: 14 }
                        : { repeat: Infinity, duration: 0.52, ease: 'easeInOut' }
                    }
                    className="relative h-[58px] sm:h-[66px] w-[75.5px] sm:w-[86px] origin-bottom"
                  >
                    {/* 1. Fluffy Tail — expressive hip-pivoted wiggle */}
                    <motion.img
                      src="/assets/fox/tail.png"
                      alt=""
                      aria-hidden="true"
                      animate={{ rotate: [-14, 15, -11, 14, -14] }}
                      transition={{ repeat: Infinity, duration: 0.68, ease: 'easeInOut' }}
                      style={{ transformOrigin: '32.1% 57.2%' }}
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                    />

                    {/* 2. Far Hind Leg — 4-beat step & paw lift */}
                    <motion.img
                      src="/assets/fox/leg-hr.png"
                      alt=""
                      aria-hidden="true"
                      animate={{
                        rotate: [-20, 0, 22, 0, -20],
                        y: [0, -4.5, -2, 0, 0],
                      }}
                      transition={{ repeat: Infinity, duration: 0.52, ease: 'linear' }}
                      style={{ transformOrigin: '44.9% 77.6%' }}
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                    />

                    {/* 3. Far Front Raised Paw — diagonal sync with near hind */}
                    <motion.img
                      src="/assets/fox/leg-fr.png"
                      alt=""
                      aria-hidden="true"
                      animate={{
                        rotate: [20, 0, -18, 0, 20],
                        y: [-2.5, 0, 0, -4.5, -2.5],
                      }}
                      transition={{ repeat: Infinity, duration: 0.52, ease: 'linear' }}
                      style={{ transformOrigin: '72.8% 71.4%' }}
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                    />

                    {/* 4. Near Hind Leg — diagonal sync with far front */}
                    <motion.img
                      src="/assets/fox/leg-hl.png"
                      alt=""
                      aria-hidden="true"
                      animate={{
                        rotate: [22, 0, -20, 0, 22],
                        y: [-2.5, 0, 0, -5, -2.5],
                      }}
                      transition={{ repeat: Infinity, duration: 0.52, ease: 'linear' }}
                      style={{ transformOrigin: '25.5% 75.2%' }}
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                    />

                    {/* 5. Near Front Leg — opposite phase stride */}
                    <motion.img
                      src="/assets/fox/leg-fl.png"
                      alt=""
                      aria-hidden="true"
                      animate={{
                        rotate: [-18, 0, 20, 0, -18],
                        y: [0, -5, -2, 0, 0],
                      }}
                      transition={{ repeat: Infinity, duration: 0.52, ease: 'linear' }}
                      style={{ transformOrigin: '59.5% 75.2%' }}
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                    />

                    {/* 6. Main Torso, Head & Sunflower */}
                    <img
                      src="/assets/fox/body.png"
                      alt="Cute chibi fox carrying a yellow sunflower"
                      className="relative z-10 w-full h-full object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.08)]"
                    />
                  </motion.div>
                )}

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
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
