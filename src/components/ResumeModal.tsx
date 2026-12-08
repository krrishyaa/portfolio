import { AnimatePresence, motion } from 'framer-motion';
import { Download, X } from 'lucide-react';
import {
  BIO_TEXT,
  EXPERIENCE_ITEMS,
  HACKATHON_HIGHLIGHTS,
  PROJECTS,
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
            className="relative w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-2xl bg-white border border-[#E2DFD7] shadow-2xl p-6 sm:p-8 text-left"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#ECE9E0] pb-4">
              <div>
                <h2 className="font-space font-extrabold text-2xl text-[#141414]">KRRISH</h2>
                <p className="text-xs font-bold text-[#2A57D8] uppercase tracking-wider mt-0.5">
                  Software Engineer &bull; Full-Stack &amp; Backend Systems
                </p>
                <p className="text-xs text-[#555555] mt-1">
                  India &bull; ktkrrish1805@gmail.com &bull; github.com/krrishyaa &bull;
                  linkedin.com/in/krrishyaa
                </p>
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

            <div className="mt-5 space-y-5 text-xs sm:text-[13px] text-[#333333]">
              <p className="leading-relaxed">{BIO_TEXT}</p>

              <div>
                <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-[#2A57D8] mb-2">
                  Experience &amp; Training
                </h3>
                <div className="space-y-2.5">
                  {EXPERIENCE_ITEMS.map((item) => (
                    <div key={item.role}>
                      <div className="font-bold text-[#141414]">
                        {item.role}
                        {item.org ? ` — ${item.org}` : ''}
                      </div>
                      <div className="text-[#555555]">{item.periodAndSummary}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-[#2A57D8] mb-2">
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
                <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-[#2A57D8] mb-2">
                  Projects
                </h3>
                <ul className="space-y-1.5">
                  {PROJECTS.map((p) => (
                    <li key={p.id}>
                      <strong className="text-[#141414]">{p.title}</strong> — {p.overview}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-space font-extrabold text-xs uppercase tracking-wider text-[#2A57D8] mb-2">
                  Hackathons &amp; Competitions
                </h3>
                <ul className="space-y-1">
                  {HACKATHON_HIGHLIGHTS.map((h) => (
                    <li key={h.title}>
                      <strong className="text-[#141414]">
                        {h.badge} ({h.event}):
                      </strong>{' '}
                      {h.detail}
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
