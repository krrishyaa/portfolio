import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowUp,
  Check,
  CheckCircle2,
  Copy,
  Layers,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  CONTACT_LINKS,
  HACKATHON_HIGHLIGHTS,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';
import {
  GitHubOctocatIcon,
  GmailBadgeIcon,
  LinkedInBadgeIcon,
} from './ToolkitIcons';

interface CaseStudiesSectionProps {
  activeProjectId: string;
  onSelectProject: (project: ProjectItem) => void;
}

export function CaseStudiesSection({
  activeProjectId,
  onSelectProject,
}: CaseStudiesSectionProps) {
  const activeProject = PROJECTS.find((p) => p.id === activeProjectId) ?? PROJECTS[0];
  const [copiedBottomEmail, setCopiedBottomEmail] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = (email: string) => {
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopiedBottomEmail(true);
    window.setTimeout(() => setCopiedBottomEmail(false), 2000);
  };

  return (
    <section id="case-studies" className="relative w-full pt-4 pb-16 sm:pt-5 sm:pb-20">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-8">
        <div className="w-full border-t border-[#E3DFD6] mb-6" />
        {/* Section Header + Switcher Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#2A57D8]">
              <Layers className="w-3.5 h-3.5" />
              Project Deep Dive
            </span>
            <h2 className="mt-1.5 font-space font-extrabold text-2xl sm:text-3xl text-[#141414] tracking-tight whitespace-nowrap">
              Architecture &amp; Case Studies
            </h2>
          </div>

          {/* 01–05 Selector Tabs */}
          <div
            className="flex flex-wrap lg:flex-nowrap gap-1.5 sm:gap-2"
            role="tablist"
            aria-label="Select project case study"
          >
            {PROJECTS.map((proj) => {
              const selected = proj.id === activeProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectProject(proj)}
                  style={
                    selected
                      ? { backgroundColor: proj.bgColor, color: proj.accentTextColor }
                      : undefined
                  }
                  className={`px-2.5 py-1.5 rounded-full text-[11px] font-bold tracking-wide transition-all cursor-pointer border whitespace-nowrap ${
                    selected
                      ? 'border-transparent shadow-md scale-[1.03]'
                      : 'bg-white/80 text-[#333333] border-[#DFDCD3] hover:border-[#2A57D8] hover:text-[#2A57D8]'
                  }`}
                >
                  <span className="opacity-75 mr-1">{proj.indexLabel}</span>
                  {proj.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Project Case Study Card */}
        <AnimatePresence mode="wait">
          <motion.article
            key={activeProject.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="rounded-2xl bg-white border border-[#E4E1D8] shadow-[0_14px_38px_rgba(18,18,18,0.06)] overflow-hidden"
          >
            {/* Color Accent Header Band */}
            <div
              style={{
                backgroundColor: activeProject.bgColor,
                color: activeProject.accentTextColor,
              }}
              className="px-6 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-black/15 backdrop-blur-xs">
                    PROJECT {activeProject.indexLabel}
                  </span>
                  <span className="text-xs font-semibold opacity-90">{activeProject.tag}</span>
                </div>
                <h3 className="mt-2 font-space font-extrabold text-2xl sm:text-3xl tracking-tight">
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm opacity-90 max-w-2xl">{activeProject.overview}</p>
              </div>

              <div className="shrink-0 flex flex-wrap items-center gap-2 self-start sm:self-center">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#141414] text-xs font-bold hover:bg-[#F3F4F6] transition-colors shadow-xs"
                  >
                    Live Demo
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141414] text-white text-xs font-bold hover:bg-[#2A57D8] transition-colors"
                >
                  View on GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Body Grid */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
              {/* Problem & Solution */}
              <div className="md:col-span-7 space-y-5">
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#2A57D8] mb-1.5">
                    The Problem
                  </h4>
                  <p className="text-sm leading-relaxed text-[#3A3A3A]">{activeProject.problem}</p>
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#2A57D8] mb-1.5">
                    Engineering Solution
                  </h4>
                  <p className="text-sm leading-relaxed text-[#3A3A3A]">{activeProject.solution}</p>
                </div>
              </div>

              {/* Key Highlights & Stack */}
              <div className="md:col-span-5 flex flex-col justify-between gap-5 bg-[#F9F8F5] rounded-xl p-5 border border-[#ECE9E0]">
                <div>
                  <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#141414] mb-3">
                    <Terminal className="w-3.5 h-3.5 text-[#2A57D8]" />
                    Key Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {activeProject.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs sm:text-[13px] text-[#333333]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2A57D8] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#666666] mb-2">
                    Stack Used
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white border border-[#E0DDD4] text-[11px] font-semibold text-[#1E1E1E]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>

        {/* Hackathons & Competitive Highlights */}
        <div className="mt-12">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-[#2A57D8]" />
            <h3 className="font-space font-extrabold text-sm uppercase tracking-[0.08em] text-[#141414]">
              Hackathons &amp; Competitive Engineering
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {HACKATHON_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-white/85 border border-[#E5E2D9] p-4 hover:border-[#2A57D8]/50 transition-colors"
              >
                <span className="inline-block px-2 py-0.5 rounded bg-[#2A57D8]/10 text-[#2A57D8] text-[10px] font-bold uppercase tracking-wide">
                  {item.badge}
                </span>
                <h4 className="mt-2 font-bold text-sm text-[#141414]">{item.title}</h4>
                <p className="text-[11px] font-semibold text-[#666666]">{item.event}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#444444]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Bottom Contact Strip Right Before Footer */}
        <div
          id="contact"
          className="mt-14 rounded-2xl bg-white/75 border border-[#E6E3DA] px-6 py-6 sm:px-8 sm:py-7 shadow-[0_6px_20px_rgba(18,18,18,0.03)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2A57D8]">
                Let&rsquo;s Connect
              </span>
              <h3 className="mt-1 font-space font-extrabold text-lg sm:text-xl text-[#141414] tracking-tight">
                Have an interesting idea or opportunity? Let&rsquo;s talk.
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {CONTACT_LINKS.map((link) => {
                if (!link.href) {
                  return (
                    <span
                      key={link.id}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F7F6F2] border border-[#E2DFD7] text-xs font-semibold text-[#333333]"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#2A57D8]" />
                      {link.label}
                    </span>
                  );
                }

                return (
                  <div
                    key={link.id}
                    className="inline-flex items-center rounded-full bg-[#F7F6F2] border border-[#E2DFD7] hover:border-[#2A57D8] transition-colors"
                  >
                    <a
                      href={link.href}
                      target={link.id === 'email' || link.id === 'phone' ? undefined : '_blank'}
                      rel={
                        link.id === 'email' || link.id === 'phone'
                          ? undefined
                          : 'noopener noreferrer'
                      }
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#1E1E1E] hover:text-[#2A57D8] transition-colors"
                    >
                      {link.id === 'github' && (
                        <GitHubOctocatIcon className="w-3.5 h-3.5 text-[#141414]" />
                      )}
                      {link.id === 'linkedin' && <LinkedInBadgeIcon className="w-3.5 h-3.5" />}
                      {link.id === 'email' && <GmailBadgeIcon className="w-3.5 h-3.5" />}
                      {link.id === 'phone' && <Phone className="w-3.5 h-3.5 text-[#2A57D8]" />}
                      <span>{link.label}</span>
                    </a>
                    {link.copyValue && (
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(link.copyValue!)}
                        title="Copy email address"
                        aria-label="Copy email address"
                        className="pr-3 pl-1 py-2 text-[#6B7280] hover:text-[#2A57D8] transition-colors cursor-pointer"
                      >
                        {copiedBottomEmail ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Minimal Editorial Footer */}
        <footer className="mt-8 pt-6 border-t border-[#E2DFD7] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#666666]">
          <p>
            Designed &amp; engineered by <strong className="text-[#141414]">Krrish</strong> &bull;
            Portfolio &apos;21
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#D4D0C5] bg-white text-[#141414] font-semibold hover:border-[#2A57D8] hover:text-[#2A57D8] transition-colors cursor-pointer"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </footer>
      </div>
    </section>
  );
}
