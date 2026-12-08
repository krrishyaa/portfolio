import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface LetterConfig {
  char: string;
  rotate: number;
  yOffset: number;
  xOffset: number;
  sizeClass: string;
  zIndex?: number;
}

const PORTFOLIO_LETTERS: LetterConfig[] = [
  {
    char: 'P',
    rotate: -7,
    yOffset: 10,
    xOffset: 0,
    sizeClass: 'text-[clamp(5.0rem,14.8vw,15.6rem)]',
    zIndex: 10,
  },
  {
    char: 'O',
    rotate: -12,
    yOffset: 48,
    xOffset: -0.09,
    sizeClass: 'text-[clamp(3.8rem,11.0vw,11.6rem)]',
    zIndex: 12,
  },
  {
    char: 'R',
    rotate: 16,
    yOffset: -8,
    xOffset: -0.12,
    sizeClass: 'text-[clamp(4.7rem,13.8vw,14.6rem)]',
    zIndex: 11,
  },
  {
    char: 't',
    rotate: 0,
    yOffset: -46,
    xOffset: -0.07,
    sizeClass: 'text-[clamp(6.1rem,17.5vw,18.4rem)]',
    zIndex: 10,
  },
  {
    char: 'f',
    rotate: 9,
    yOffset: -12,
    xOffset: -0.04,
    sizeClass: 'text-[clamp(5.1rem,15.0vw,15.8rem)]',
    zIndex: 10,
  },
  {
    char: 'O',
    rotate: -4,
    yOffset: 14,
    xOffset: -0.1,
    sizeClass: 'text-[clamp(4.3rem,12.4vw,13.2rem)]',
    zIndex: 11,
  },
  {
    char: 'L',
    rotate: -6,
    yOffset: 10,
    xOffset: -0.09,
    sizeClass: 'text-[clamp(4.6rem,13.2vw,14.0rem)]',
    zIndex: 10,
  },
  {
    char: 'i',
    rotate: 10,
    yOffset: 4,
    xOffset: -0.08,
    sizeClass: 'text-[clamp(4.5rem,12.8vw,13.6rem)]',
    zIndex: 11,
  },
  {
    char: 'O',
    rotate: -7,
    yOffset: 32,
    xOffset: -0.07,
    sizeClass: 'text-[clamp(3.5rem,9.8vw,10.4rem)]',
    zIndex: 12,
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const lettersParallaxY = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const characterParallaxY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full min-h-[100svh] flex flex-col justify-end overflow-hidden pt-8 sm:pt-10 pb-0 select-none"
    >
      {/* Subtle studio lighting lift behind centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="w-[min(860px,92vw)] h-[min(860px,92vw)] rounded-full opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(247,246,242,0.2) 55%, transparent 75%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 flex-1 flex flex-col justify-end">
        <div className="relative flex flex-col items-center w-full">
          {/* '26 badge tucked above OLi */}
          <motion.div
            initial={{ opacity: 0, y: -22, scale: 0.72 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 340,
              damping: 18,
              delay: 0.72,
            }}
            className="w-full flex justify-end pr-[14%] sm:pr-[18%] md:pr-[21%] -mb-2 sm:-mb-5 z-20"
          >
            <span className="font-space font-extrabold text-[#2452D6] text-[clamp(2.0rem,4.7vw,4.5rem)] tracking-tight leading-none">
              &apos;26
            </span>
          </motion.div>

          {/* Giant tilted letter-by-letter PORTFOLIO typography */}
          <motion.div
            style={{ y: lettersParallaxY }}
            className="relative z-10 flex items-baseline justify-center w-full mt-1"
            aria-label="PORTFOLIO"
          >
            {PORTFOLIO_LETTERS.map((item, idx) => (
              <motion.span
                key={`${item.char}-${idx}`}
                initial={{
                  opacity: 0,
                  y: item.yOffset - 100,
                  rotate: item.rotate - 16,
                  scale: 0.65,
                }}
                animate={{
                  opacity: 1,
                  y: item.yOffset,
                  rotate: item.rotate,
                  scale: 1,
                }}
                whileHover={{
                  y: item.yOffset - 16,
                  rotate: item.rotate + (idx % 2 === 0 ? -7 : 7),
                  scale: 1.09,
                  transition: { type: 'spring', stiffness: 460, damping: 14 },
                }}
                transition={{
                  type: 'spring',
                  stiffness: 360,
                  damping: 16,
                  mass: 0.85,
                  delay: 0.08 + idx * 0.055,
                }}
                style={{
                  marginLeft: idx === 0 ? 0 : `${item.xOffset}em`,
                  zIndex: item.zIndex ?? 10,
                }}
                className={`inline-block font-display-cutout font-black leading-[0.82] tracking-tight text-[#121212] cursor-pointer transition-colors hover:text-[#2452D6] ${item.sizeClass}`}
              >
                {item.char}
              </motion.span>
            ))}
          </motion.div>

          {/* KRRISH serif tucked cleanly below PO + Centerpiece Hero Character */}
          <div className="relative w-full flex justify-center items-end -mt-[12.5%] sm:-mt-[12%] md:-mt-[11.5%]">
            {/* KRRISH cobalt serif tucked neatly below PO */}
            <motion.div
              initial={{ opacity: 0, x: -24, y: 12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 20,
                delay: 0.62,
              }}
              className="absolute left-[10%] sm:left-[13%] md:left-[15%] top-[36%] sm:top-[37%] md:top-[38%] z-20"
            >
              <span className="font-editorial-serif font-extrabold text-[#2452D6] text-[clamp(1.6rem,3.8vw,3.6rem)] tracking-[0.04em]">
                KRRISH
              </span>
            </motion.div>

            {/* Character Cutout overlapping t/f, chest-cropped cleanly at bottom edge */}
            <motion.div
              style={{ y: characterParallaxY }}
              initial={{ opacity: 0, y: 52, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 190,
                damping: 22,
                delay: 0.42,
              }}
              className="relative z-20 flex justify-center pointer-events-none overflow-hidden"
            >
              <img
                src="/assets/hero-krrish.png"
                alt="Krrish illustrated portrait in slate-navy blazer"
                className="h-[clamp(390px,76svh,900px)] w-auto max-w-[85vw] -mb-[8svh] sm:-mb-[9svh] object-contain object-bottom block drop-shadow-[0_16px_28px_rgba(18,18,18,0.1)]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Crisp bottom hairline dividing Frame 1 & Frame 2 */}
      <div className="relative z-20 w-full border-b border-[#E3DFD6]" />
    </section>
  );
}
