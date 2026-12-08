import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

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
    sizeClass: 'text-[clamp(4.6rem,13.2vw,14.2rem)]',
    zIndex: 10,
  },
  {
    char: 'O',
    rotate: -12,
    yOffset: 44,
    xOffset: -0.09,
    sizeClass: 'text-[clamp(3.5rem,9.8vw,10.5rem)]',
    zIndex: 12,
  },
  {
    char: 'R',
    rotate: 16,
    yOffset: -8,
    xOffset: -0.12,
    sizeClass: 'text-[clamp(4.3rem,12.2vw,13.2rem)]',
    zIndex: 11,
  },
  {
    char: 't',
    rotate: 0,
    yOffset: -44,
    xOffset: -0.07,
    sizeClass: 'text-[clamp(5.6rem,15.6vw,16.6rem)]',
    zIndex: 10,
  },
  {
    char: 'f',
    rotate: 9,
    yOffset: -12,
    xOffset: -0.04,
    sizeClass: 'text-[clamp(4.7rem,13.4vw,14.2rem)]',
    zIndex: 10,
  },
  {
    char: 'O',
    rotate: -4,
    yOffset: 14,
    xOffset: -0.1,
    sizeClass: 'text-[clamp(3.9rem,11.1vw,11.9rem)]',
    zIndex: 11,
  },
  {
    char: 'L',
    rotate: -6,
    yOffset: 10,
    xOffset: -0.09,
    sizeClass: 'text-[clamp(4.2rem,11.9vw,12.7rem)]',
    zIndex: 10,
  },
  {
    char: 'i',
    rotate: 10,
    yOffset: 4,
    xOffset: -0.08,
    sizeClass: 'text-[clamp(4.1rem,11.5vw,12.3rem)]',
    zIndex: 11,
  },
  {
    char: 'O',
    rotate: -7,
    yOffset: 30,
    xOffset: -0.07,
    sizeClass: 'text-[clamp(3.2rem,8.8vw,9.4rem)]',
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
      className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden pt-5 sm:pt-7 pb-0 select-none"
    >
      {/* Subtle radial studio spotlight behind centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="w-[min(820px,90vw)] h-[min(820px,90vw)] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(233,241,255,0.38) 44%, transparent 72%)',
          }}
        />
      </div>

      {/* Top Editorial Bar: Balances Top-Left identity with Top-Right floating nav */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative z-20 mx-auto w-full max-w-[1380px] px-5 sm:px-8 flex items-center justify-between"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full bg-white/75 backdrop-blur-sm border border-[#E4E1D8] px-3.5 py-1.5 shadow-2xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-[10.5px] sm:text-[11px] font-bold tracking-[0.09em] uppercase text-[#1E1E1E]">
            Software Engineer &bull; AI &amp; Backend
          </span>
        </div>
      </motion.div>

      {/* Main Centerpiece Hero Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-8 flex-1 flex flex-col justify-end pt-4">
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
            className="w-full flex justify-end pr-[16%] sm:pr-[20%] md:pr-[22%] -mb-2 sm:-mb-5 z-20"
          >
            <span className="font-space font-extrabold text-[#2A57D8] text-[clamp(1.85rem,4.3vw,4.1rem)] tracking-tight leading-none">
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
                className={`inline-block font-display-cutout font-black leading-[0.82] tracking-tight text-[#121212] cursor-pointer transition-colors hover:text-[#2A57D8] ${item.sizeClass}`}
              >
                {item.char}
              </motion.span>
            ))}
          </motion.div>

          {/* KRRISH + Flanking Minimalist Editorial Touches + Hero Character */}
          <div className="relative w-full flex justify-center items-end -mt-[12%] sm:-mt-[11.5%] md:-mt-[11%]">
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
              className="absolute left-[11%] sm:left-[14%] md:left-[16%] top-[36%] sm:top-[37%] md:top-[38%] z-20"
            >
              <span className="font-editorial-serif font-extrabold text-[#2A57D8] text-[clamp(1.5rem,3.6vw,3.35rem)] tracking-[0.04em]">
                KRRISH
              </span>
            </motion.div>

            {/* Bottom-Left Editorial Micro-Note (Desktop) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.85 }}
              className="hidden md:flex flex-col items-start gap-2 absolute left-8 bottom-7 z-20 max-w-[230px] text-left"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#2A57D8]">
                <span className="w-4 h-[1.5px] bg-[#2A57D8]" />
                <span>Full-Stack &bull; Systems</span>
              </div>
              <p className="text-[12px] leading-[1.5] text-[#4A4A4A] font-medium">
                Turning ideas from scratch into resilient software &amp; AI-powered tools.
              </p>
            </motion.div>

            {/* Floating Subtle Role Pill Right Side (Desktop) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.9 }}
              className="hidden md:flex flex-col items-end gap-3 absolute right-8 bottom-7 z-20"
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold text-[#555555]">
                <a
                  href="#projects"
                  className="px-3 py-1 rounded-full bg-white/80 border border-[#E2DFD7] hover:border-[#2A57D8] hover:text-[#2A57D8] transition-colors"
                >
                  05 Featured Builds
                </a>
              </div>
              <a
                href="#about"
                className="group inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#444444] hover:text-[#2A57D8] transition-colors"
              >
                <span>Scroll to explore</span>
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-[#D4D0C5] bg-white/80 group-hover:border-[#2A57D8]"
                >
                  <ArrowDown className="w-3 h-3" />
                </motion.span>
              </a>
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
                className="h-[clamp(370px,70svh,820px)] w-auto max-w-[85vw] -mb-[7svh] sm:-mb-[8svh] object-contain object-bottom block drop-shadow-[0_14px_24px_rgba(18,18,18,0.08)]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Crisp bottom hairline dividing Frame 1 & Frame 2 */}
      <div className="relative z-20 w-full border-b border-[#E5E2DA]" />
    </section>
  );
}
