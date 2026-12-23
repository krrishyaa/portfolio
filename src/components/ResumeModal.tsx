import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, X } from 'lucide-react';
import {
  EDUCATION_INFO,
  RESUME_CONTACT_LINE,
  RESUME_EXPERIENCE,
  RESUME_HACKATHONS_AND_CERTS,
  RESUME_PROJECTS,
  RESUME_SKILL_GROUPS,
  RESUME_SUMMARY,
  RESUME_TAGLINE,
} from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/generateResumePdf';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Resume Preview"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white border border-[#E2DFD7] shadow-2xl p-6 sm:p-9 text-left"
          >
            {/* Top Action Bar */}
            <div className="flex items-center justify-end gap-2 mb-4">
              <a
                href="/Krrish_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D4D0C5] text-[#1E3A5F] text-xs font-semibold hover:border-[#2A57D8] hover:text-[#2A57D8] transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open PDF
              </a>
              <button
                type="button"
                onClick={triggerResumeDownload}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2A57D8] text-white text-xs font-semibold hover:bg-[#1E44B8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                Save PDF
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume preview"
                className="w-8 h-8 rounded-full border border-[#E2DFD7] flex items-center justify-center text-[#555555] hover:text-[#141414] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Exact Centered Resume Sheet */}
            <div className="text-center pb-3">
              <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">KRRISH</h2>
              <p className="text-xs sm:text-[13px] font-bold text-[#1E3A5F] mt-0.5">
                {RESUME_TAGLINE}
              </p>
              <p className="text-[11px] sm:text-xs text-[#374151] mt-1">{RESUME_CONTACT_LINE}</p>
            </div>

            <div className="mt-3 space-y-4 text-xs sm:text-[12.5px] leading-relaxed text-[#1F2937]">
              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1E3A5F] border-b border-[#475569] pb-0.5 mb-1.5">
                  Summary
                </h3>
                <p>{RESUME_SUMMARY}</p>
              </section>

              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1E3A5F] border-b border-[#475569] pb-0.5 mb-1.5">
                  Education
                </h3>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-bold text-[#111827]">{EDUCATION_INFO.institution}</span>
                  <span className="text-xs font-bold italic text-[#111827]">
                    {EDUCATION_INFO.period}
                  </span>
                </div>
                <div className="italic text-[#374151]">{EDUCATION_INFO.degree}</div>
              </section>

              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1E3A5F] border-b border-[#475569] pb-0.5 mb-1.5">
                  Experience
                </h3>
                <div className="space-y-2.5">
                  {RESUME_EXPERIENCE.map((item) => (
                    <div key={item.role}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span>
                          <strong className="text-[#111827]">{item.role}</strong> | {item.org}
                        </span>
                        <span className="text-xs font-bold italic text-[#111827]">
                          {item.period}
                        </span>
                      </div>
                      <ul className="mt-1 list-disc pl-5 space-y-0.5">
                        {item.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1E3A5F] border-b border-[#475569] pb-0.5 mb-1.5">
                  Projects
                </h3>
                <div className="space-y-2.5">
                  {RESUME_PROJECTS.map((p) => (
                    <div key={p.name}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-bold text-[#111827]">
                          {p.name} – {p.subtitle}
                          {p.liveUrl && (
                            <a
                              href={p.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ml-2 font-normal text-[#1E3A5F] underline hover:text-[#2A57D8]"
                            >
                              Live demo
                            </a>
                          )}
                        </span>
                        <span className="text-[11px] italic text-[#374151]">{p.tech}</span>
                      </div>
                      <ul className="mt-1 list-disc pl-5 space-y-0.5">
                        {p.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1E3A5F] border-b border-[#475569] pb-0.5 mb-1.5">
                  Technical Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-y-1 gap-x-4">
                  {RESUME_SKILL_GROUPS.map((g) => (
                    <div key={g.label} className="contents">
                      <div className="font-bold text-[#111827]">{g.label}:</div>
                      <div>{g.items}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1E3A5F] border-b border-[#475569] pb-0.5 mb-1.5">
                  Hackathons, Competitions &amp; Certifications
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  {RESUME_HACKATHONS_AND_CERTS.map((item) => (
                    <li key={item.label}>
                      <strong className="text-[#111827]">{item.label}:</strong> {item.detail}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
