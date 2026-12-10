import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { Check, Copy, Download, Eye, MapPin, Phone } from 'lucide-react';
import {
  BIO_TEXT,
  CONTACT_LINKS,
  EXPERIENCE_ITEMS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/generateResumePdf';
import {
  GitHubOctocatIcon,
  GmailBadgeIcon,
  LinkedInBadgeIcon,
  ToolkitIcons,
} from './ToolkitIcons';

interface BioLanyardSectionProps {
  onOpenResumePreview: () => void;
}

export function BioLanyardSection({ onOpenResumePreview }: BioLanyardSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [downloaded, setDownloaded] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Scroll-velocity pendulum sway for the hanging lanyard badge
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 120, damping: 18 });
  const scrollSway = useTransform(smoothVelocity, [-1800, 0, 1800], [7, 0, -7]);

  // Interactive 3D mouse tilt + plastic glare sheen
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 260,
    damping: 20,
  });
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), {
    stiffness: 260,
    damping: 20,
  });
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [15, 85]), {
    stiffness: 240,
    damping: 22,
  });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, 85]), {
    stiffness: 240,
    damping: 22,
  });
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.08) 42%, transparent 70%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleDownload = () => {
    triggerResumeDownload();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  const handleCopyEmail = (email: string) => {
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="about" ref={sectionRef} className="relative w-full pb-10 sm:pb-14">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7 lg:gap-10 items-start">
          {/* LEFT COLUMN: Hanging Blue Lanyard + 3D ID Card + Download Resume Pill */}
          <div className="md:col-span-4 flex flex-col items-center">
            <motion.div
              style={{
                rotateZ: scrollSway,
                transformOrigin: 'top center',
                perspective: 900,
              }}
              className="relative flex flex-col items-center"
            >
              {/* Gentle idle pendulum wrapper */}
              <motion.div
                animate={{ rotate: [-5.8, -4.6, -5.8] }}
                transition={{ repeat: Infinity, duration: 5.2, ease: 'easeInOut' }}
                style={{ transformOrigin: 'top center' }}
                className="flex flex-col items-center"
              >
                {/* Full Hanging Blue Woven Lanyard Strap from top border */}
                <div className="relative w-[92px] h-[112px] sm:h-[124px] flex justify-center pointer-events-none select-none">
                  <svg
                    viewBox="0 0 110 135"
                    className="w-full h-full overflow-visible drop-shadow-[0_6px_10px_rgba(20,35,90,0.18)]"
                  >
                    <defs>
                      <linearGradient id="lanyardFront" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#1E46B8" />
                        <stop offset="48%" stopColor="#3568EB" />
                        <stop offset="100%" stopColor="#1B3FA8" />
                      </linearGradient>
                      <linearGradient id="lanyardBack" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#132D78" />
                        <stop offset="100%" stopColor="#254EC2" />
                      </linearGradient>
                      <linearGradient id="metalClip" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F1F5F9" />
                        <stop offset="45%" stopColor="#94A3B8" />
                        <stop offset="100%" stopColor="#475569" />
                      </linearGradient>
                    </defs>
                    {/* Back strap loop */}
                    <path d="M58 0 L76 0 L62 86 L46 86 Z" fill="url(#lanyardBack)" />
                    {/* Front woven cobalt strap */}
                    <path d="M36 0 L58 0 L64 88 L43 88 Z" fill="url(#lanyardFront)" />
                    {/* Subtle woven seam lines */}
                    <path
                      d="M40 4 L46 84 M54 4 L60 84"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="0.9"
                      strokeDasharray="2 2"
                    />
                    {/* Metal fold crimp */}
                    <rect x="42" y="83" width="23" height="8" rx="2" fill="url(#metalClip)" />
                    {/* Split O-ring */}
                    <circle
                      cx="53.5"
                      cy="97"
                      r="6.5"
                      fill="none"
                      stroke="#64748B"
                      strokeWidth="2.4"
                    />
                    {/* Swivel lobster clasp */}
                    <path
                      d="M50 103 L57 103 L59 116 C59 121 55.5 124 53.5 124 C51.5 124 48 121 48 116 Z"
                      fill="url(#metalClip)"
                      stroke="#475569"
                      strokeWidth="0.8"
                    />
                    <circle cx="53.5" cy="127" r="4" fill="none" stroke="#64748B" strokeWidth="2" />
                  </svg>
                </div>

                {/* Clear Frosted PVC Badge Sleeve with 3D Interactive Tilt */}
                <motion.div
                  ref={cardRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformStyle: 'preserve-3d',
                  }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className="-mt-3 relative w-[195px] md:w-[190px] lg:w-[224px] rounded-[16px] p-[9px] bg-white/65 backdrop-blur-[2px] border border-white/95 shadow-[0_20px_40px_rgba(18,18,18,0.15),inset_0_1px_2px_rgba(255,255,255,0.95)] cursor-grab active:cursor-grabbing"
                >
                  {/* Punched plastic slot */}
                  <div className="mx-auto mb-1.5 w-9 h-2 rounded-full bg-[#DFDDD5]/90 border border-[#C6C3B8] shadow-inner" />

                  {/* Inner White Card */}
                  <div className="relative rounded-[10px] bg-[#FAF9F6] overflow-hidden border border-[#E5E3DC] shadow-xs">
                    {/* Card Header */}
                    <div className="pt-2.5 pb-2 px-3 text-center bg-white border-b border-[#ECEAE3]">
                      <div className="font-space font-extrabold text-[19px] tracking-[0.06em] text-[#141414] leading-none">
                        KRRISH
                      </div>
                      <div className="mt-1 text-[8.5px] font-bold tracking-[0.16em] text-[#4B5563] uppercase">
                        // SOFTWARE DEV
                      </div>
                    </div>

                    {/* Portrait inside Badge */}
                    <div className="relative aspect-[3/3.65] w-full overflow-hidden bg-[#D4DCE6]">
                      <img
                        src="/assets/id-krrish.jpg"
                        alt="Krrish wearing headphones and holding coffee"
                        className="w-full h-full object-cover object-top select-none pointer-events-none"
                      />
                    </div>
                  </div>

                  {/* Interactive Specular Plastic Glare Sheen */}
                  <motion.div
                    style={{ background: glareBackground }}
                    className="pointer-events-none absolute inset-0 rounded-[16px]"
                  />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* ↓ Download Resume Pill Directly Underneath ID Card (v4 signature) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="mt-6 flex items-center gap-2"
            >
              <motion.button
                type="button"
                onClick={handleDownload}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-[13px] font-semibold border transition-all cursor-pointer shadow-xs ${
                  downloaded
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-white/80 border-[#3A5BB8] text-[#1F3A8A] hover:bg-[#2A57D8] hover:border-[#2A57D8] hover:text-white'
                }`}
              >
                {downloaded ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Resume Downloaded
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    Download Resume
                  </>
                )}
              </motion.button>

              <button
                type="button"
                onClick={onOpenResumePreview}
                title="Preview Resume"
                aria-label="Preview Resume"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#3A5BB8]/45 bg-white/80 text-[#1F3A8A] hover:border-[#2A57D8] hover:bg-[#2A57D8] hover:text-white transition-colors cursor-pointer shadow-xs"
              >
                <Eye className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: HI, I'm Krrish + 3-Column Experience / Skills / Contact + Toolkit */}
          <div className="md:col-span-8 pt-4 sm:pt-6 md:pt-10 lg:pt-12">
            {/* Intro Statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-space font-extrabold text-[1.65rem] sm:text-[2.1rem] tracking-tight text-[#121212]">
                HI, I&rsquo;m <span className="text-[#2452D6]">Krrish</span>
              </h2>
              <p className="mt-2.5 text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#222222] max-w-[650px]">
                {BIO_TEXT}
              </p>
            </motion.div>

            {/* 2-Column Snapshot: EXPERIENCE + CONTACT & TOOLKIT */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-y-7 md:gap-y-0">
              {/* Column 1: EXPERIENCE */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="md:col-span-6 md:pr-6 md:border-r md:border-[#DFDDD4]"
              >
                <h3 className="font-space font-extrabold text-[13px] tracking-[0.06em] uppercase text-[#141414] mb-3.5">
                  EXPERIENCE &amp; EDUCATION
                </h3>
                <div className="space-y-3.5">
                  {EXPERIENCE_ITEMS.map((item) => (
                    <div key={item.role}>
                      <div className="text-[12.5px] font-bold text-[#141414] leading-snug">
                        {item.role}
                        {item.org ? ` — ${item.org}` : ''}
                      </div>
                      <p className="mt-0.5 text-[11.5px] leading-[1.5] text-[#4A4A4A]">
                        {item.periodAndSummary}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Column 2: CONTACT & TOOLKIT */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="md:col-span-6 md:pl-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <h3 className="font-space font-extrabold text-[13px] tracking-[0.06em] uppercase text-[#141414] mb-3.5">
                    CONTACT
                  </h3>
                  <ul className="space-y-2.5">
                    {CONTACT_LINKS.map((link) => (
                      <li key={link.id} className="flex items-center gap-2.5 text-[12px]">
                        {link.id === 'github' && (
                          <GitHubOctocatIcon className="w-4 h-4 text-[#141414] shrink-0" />
                        )}
                        {link.id === 'linkedin' && <LinkedInBadgeIcon className="w-4 h-4 shrink-0" />}
                        {link.id === 'email' && <GmailBadgeIcon className="w-4 h-4 shrink-0" />}
                        {link.id === 'phone' && (
                          <Phone className="w-4 h-4 text-[#2A57D8] shrink-0" />
                        )}
                        {link.id === 'location' && (
                          <MapPin className="w-4 h-4 text-[#374151] shrink-0" />
                        )}

                        {link.href ? (
                          <div className="flex items-center gap-1.5 min-w-0">
                            <a
                              href={link.href}
                              target={
                                link.id === 'email' || link.id === 'phone' ? undefined : '_blank'
                              }
                              rel={
                                link.id === 'email' || link.id === 'phone'
                                  ? undefined
                                  : 'noopener noreferrer'
                              }
                              className="text-[#222222] hover:text-[#2A57D8] transition-colors font-medium"
                            >
                              {link.label}
                            </a>
                            {link.copyValue && (
                              <button
                                type="button"
                                onClick={() => handleCopyEmail(link.copyValue!)}
                                title="Copy email"
                                aria-label="Copy email address"
                                className="text-[#6B7280] hover:text-[#2A57D8] transition-colors cursor-pointer shrink-0"
                              >
                                {copiedEmail ? (
                                  <Check className="w-3 h-3 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>
                            )}
                          </div>
                        ) : (
                          <span className="text-[#222222] font-medium">{link.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* TOOLKIT Row — positioned cleanly right after Contact */}
                <div className="pt-3 border-t border-[#E6E3DA]">
                  <h3 className="font-space font-extrabold text-[13px] tracking-[0.06em] uppercase text-[#141414] mb-1.5">
                    TOOLKIT
                  </h3>
                  <ToolkitIcons />
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Clean, Professional Technical Skills Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-10 pt-8 border-t border-[#E3DFD6]"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
            <h3 className="font-space font-extrabold text-[13px] tracking-[0.08em] uppercase text-[#141414]">
              TECHNICAL SKILLS
            </h3>
            <span className="text-[11px] font-medium text-[#5A5A5A]">
              Core languages, frameworks, data layers &amp; security/AI tooling
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {SKILL_GROUPS.map((group) => {
              const tags = group.items.split(',').map((s) => s.trim()).filter(Boolean);
              return (
                <div
                  key={group.label}
                  className="rounded-xl bg-white/80 border border-[#E5E2D9] p-4 shadow-[0_2px_10px_rgba(18,18,18,0.025)]"
                >
                  <div className="font-space font-bold text-[11px] uppercase tracking-[0.1em] text-[#2A57D8] mb-2.5">
                    {group.label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[#F7F6F2] border border-[#E2DFD7] text-[11.5px] font-medium text-[#1F2937]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
