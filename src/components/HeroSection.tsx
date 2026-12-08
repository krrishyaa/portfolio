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
    sizeClass: 'text-[4.6rem] sm:text-[6.8rem] md:text-[8.6rem] lg:text-[9.8rem]',
    zIndex: 10,
  },
  {
    char: 'O',
    rotate: -12,
    yOffset: 34,
    xOffset: -10,
    sizeClass: 'text-[3.5rem] sm:text-[5.2rem] md:text-[6.5rem] lg:text-[7.4rem]',
    zIndex: 12,
  },
  {
    char: 'R',
    rotate: 16,
    yOffset: -6,
    xOffset: -14,
    sizeClass: 'text-[4.4rem] sm:text-[6.4rem] md:text-[8.1rem] lg:text-[9.2rem]',
    zIndex: 11,
  },
  {
    char: 't',
    rotate: 0,
    yOffset: -36,
    xOffset: -10,
    sizeClass: 'text-[5.6rem] sm:text-[8.2rem] md:text-[10.4rem] lg:text-[11.8rem]',
    zIndex: 10,
  },
  {
    char: 'f',
    rotate: 9,
    yOffset: -8,
    xOffset: -4,
    sizeClass: 'text-[4.8rem] sm:text-[7.0rem] md:text-[8.8rem] lg:text-[10.0rem]',
    zIndex: 10,
  },
  {
    char: 'O',
    rotate: -4,
    yOffset: 10,
    xOffset: -12,
    sizeClass: 'text-[4.0rem] sm:text-[5.9rem] md:text-[7.4rem] lg:text-[8.4rem]',
    zIndex: 11,
  },
  {
    char: 'L',
    rotate: -6,
    yOffset: 8,
    xOffset: -10,
    sizeClass: 'text-[4.3rem] sm:text-[6.3rem] md:text-[7.9rem] lg:text-[9.0rem]',
    zIndex: 10,
  },
  {
    char: 'i',
    rotate: 10,
    yOffset: 4,
    xOffset: -10,
    sizeClass: 'text-[4.2rem] sm:text-[6.1rem] md:text-[7.7rem] lg:text-[8.8rem]',
    zIndex: 11,
  },
  {
    char: 'O',
    rotate: -7,
    yOffset: 24,
    xOffset: -8,
    sizeClass: 'text-[3.1rem] sm:text-[4.6rem] md:text-[5.8rem] lg:text-[6.6rem]',
    zIndex: 12,
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const lettersParallaxY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const characterParallaxY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full overflow-hidden pt-10 sm:pt-14 md:pt-16 pb-0 select-none"
    >
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        <div className="relative flex flex-col items-center">
          {/* '26 badge top-right */}
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 340,
              damping: 18,
              delay: 0.72,
            }}
            className="w-full flex justify-end pr-6 sm:pr-16 md:pr-24 -mb-2 sm:-mb-5 z-20"
          >
            <span className="font-space font-bold text-[#2A57D8] text-2xl sm:text-4xl md:text-[2.75rem] tracking-tight">
              &apos;26
            </span>
          </motion.div>

          {/* Giant tilted letter-by-letter PORTFOLIO typography */}
          <motion.div
            style={{ y: lettersParallaxY }}
            className="relative z-10 flex items-baseline justify-center w-full mt-2 sm:mt-4"
            aria-label="PORTFOLIO"
          >
            {PORTFOLIO_LETTERS.map((item, idx) => (
              <motion.span
                key={`${item.char}-${idx}`}
                initial={{
                  opacity: 0,
                  y: item.yOffset - 110,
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
                  marginLeft: idx === 0 ? 0 : `${item.xOffset}px`,
                  zIndex: item.zIndex ?? 10,
                }}
                className={`inline-block font-display-cutout font-black leading-[0.82] tracking-tight text-[#121212] cursor-pointer transition-colors hover:text-[#2A57D8] ${item.sizeClass}`}
              >
                {item.char}
              </motion.span>
            ))}
          </motion.div>

          {/* KRRISH serif tucked under PO + Centerpiece Hero Character */}
          <div className="relative w-full flex justify-center items-end -mt-12 sm:-mt-20 md:-mt-28 lg:-mt-32">
            {/* KRRISH cobalt serif tucked cleanly below PO */}
            <motion.div
              initial={{ opacity: 0, x: -24, y: 12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 20,
                delay: 0.62,
              }}
              className="absolute left-6 sm:left-16 md:left-24 lg:left-28 top-[6.2rem] sm:top-[8.8rem] md:top-[10.8rem] lg:top-[12rem] z-20"
            >
              <span className="font-editorial-serif font-extrabold text-[#2A57D8] text-xl sm:text-3xl md:text-[2.25rem] tracking-[0.04em]">
                KRRISH
              </span>
            </motion.div>

            {/* Character Cutout overlapping t/f */}
            <motion.div
              style={{ y: characterParallaxY }}
              initial={{ opacity: 0, y: 56, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 190,
                damping: 22,
                delay: 0.42,
              }}
              className="relative z-20 w-[210px] sm:w-[270px] md:w-[320px] lg:w-[350px] flex justify-center pointer-events-none"
            >
              <img
                src="/assets/hero-krrish.png"
                alt="Krrish illustrated portrait in slate-navy blazer"
                className="w-full h-auto object-contain block drop-shadow-[0_14px_24px_rgba(18,18,18,0.08)]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Crisp bottom hairline dividing Frame 1 & Frame 2 */}
      <div className="w-full border-b border-[#E5E2DA]" />
    </section>
  );
}
