import { AnimatePresence, motion } from 'framer-motion';
import { Download, X } from 'lucide-react';
import {
  EDUCATION_INFO,
  RESUME_CONTACT_LINE,
  RESUME_EXPERIENCE,
  RESUME_HACKATHONS_AND_CERTS,
  RESUME_PROJECTS,
  RESUME_SUMMARY,
  RESUME_TAGLINE,
  SKILL_GROUPS,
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
            className="relative w-full max-w-3xl max-h-[86vh] overflow-y-auto rounded-2xl bg-white border border-[#E2DFD7] shadow-2xl p-6 sm:p-8 text-left"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#ECE9E0] pb-4">
              <div>
                <h2 className="font-space font-extrabold text-2xl text-[#141414]">KRRISH</h2>
                <p className="text-xs font-bold text-[#2A57D8] uppercase tracking-wider mt-0.5">
                  {RESUME_TAGLINE}
                </p>
                <p className="text-[11px] sm:text-xs text-[#555555] mt-1">{RESUME_CONTACT_LINE}</p>
              </div>
              <div className="flex items-center gap-2">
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
            </div>

            <div className="mt-5 space-y-4 text-xs sm:text-[13px] text-[#333333]">
              <div>
                <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-[#2A57D8] mb-1.5">
                  Summary
                </h3>
                <p className="leading-relaxed">{RESUME_SUMMARY}</p>
              </div>

              <div>
                <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-[#2A57D8] mb-1.5">
                  Education
                </h3>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-bold text-[#141414]">{EDUCATION_INFO.institution}</span>
                  <span className="text-xs font-semibold text-[#555555]">
                    {EDUCATION_INFO.period}
                  </span>
                </div>
                <div className="text-[#444444]">{EDUCATION_INFO.degree}</div>
              </div>

              <div>
                <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-[#2A57D8] mb-1.5">
                  Experience
                </h3>
                <div className="space-y-2.5">
                  {RESUME_EXPERIENCE.map((item) => (
                    <div key={item.role}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-bold text-[#141414]">
                          {item.role} | {item.org}
                        </span>
                        <span className="text-xs font-semibold text-[#555555]">{item.period}</span>
                      </div>
                      <ul className="mt-1 list-disc pl-4 space-y-1 text-[#444444]">
                        {item.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-[#2A57D8] mb-2">
                  Projects
                </h3>
                <div className="space-y-3">
                  {RESUME_PROJECTS.map((p) => (
                    <div key={p.name}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-bold text-[#141414]">
                          {p.name} – {p.subtitle}
                        </span>
                        <span className="text-[11px] italic text-[#555555]">{p.tech}</span>
                      </div>
                      <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[#444444]">
                        {p.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-[#2A57D8] mb-1.5">
                  Technical Skills
                </h3>
                <div className="space-y-1">
                  {SKILL_GROUPS.map((g) => (
                    <div key={g.label}>
                      <strong className="text-[#141414]">{g.label}:</strong> {g.items}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-[#2A57D8] mb-1.5">
                  Hackathons, Competitions &amp; Certifications
                </h3>
                <ul className="list-disc pl-4 space-y-1">
                  {RESUME_HACKATHONS_AND_CERTS.map((item) => (
                    <li key={item.label}>
                      <strong className="text-[#141414]">{item.label}:</strong> {item.detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
