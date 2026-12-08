import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';

export function FoxTrack() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [hops, setHops] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });

  // Smooth spring scroll progress so the fox trots smoothly left -> right as you scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.6,
  });

  // Moves from left (2%) to right (84%) across the dedicated track
  const foxLeft = useTransform(smoothProgress, [0.1, 0.88], ['2%', '84%']);
  const dashOpacity = useTransform(smoothProgress, [0.1, 0.25, 0.85], [0.4, 0.9, 0.5]);

  return (
    <div
      ref={trackRef}
      className="relative w-full py-4 sm:py-5 overflow-hidden select-none"
      aria-label="Animated sunflower fox companion walking track"
    >
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        {/* Clean open off-white lane below project captions */}
        <div className="relative h-[66px] sm:h-[74px] w-full flex items-end border-b border-dashed border-[#DDD9CE]">
          {/* Subtle trail dots */}
          <div className="absolute bottom-2 left-2 right-2 flex justify-between pointer-events-none opacity-35">
            {Array.from({ length: 18 }).map((_, i) => (
              <span key={i} className="w-1 h-1 rounded-full bg-[#C7B89E]" />
            ))}
          </div>

          {/* Walking Sunflower Fox */}
          <motion.div
            style={{ left: foxLeft }}
            className="absolute bottom-[3px] flex items-end gap-1.5 cursor-pointer group"
            onClick={() => setHops((h) => h + 1)}
            title="Click me!"
          >
            {/* Motion dashes behind fox */}
            <motion.div
              style={{ opacity: dashOpacity }}
              animate={{ x: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 0.9, ease: 'easeInOut' }}
              className="flex flex-col gap-1 pb-3 pr-0.5 text-[#C99B5E] text-[10px] font-bold leading-none"
            >
              <span>=</span>
              <span className="-ml-1.5">-</span>
            </motion.div>

            {/* Fox sprite with gentle trot bounce + click hop */}
            <motion.div
              key={hops}
              initial={hops > 0 ? { y: -18, rotate: -6 } : false}
              animate={{
                y: [0, -3.5, 0],
                rotate: [0, 1.5, -1, 0],
              }}
              transition={
                hops > 0
                  ? { type: 'spring', stiffness: 420, damping: 14 }
                  : { repeat: Infinity, duration: 0.75, ease: 'easeInOut' }
              }
              whileHover={{ scale: 1.12, y: -5 }}
              className="relative"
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
                    animate={{ opacity: 0, y: -24, scale: 1.15 }}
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
        </div>
      </div>
    </div>
  );
}
