import { motion } from 'framer-motion';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectMockup } from './ProjectMockups';

interface ProjectsSectionProps {
  activeProjectId: string;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ activeProjectId, onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="relative w-full pt-8 sm:pt-12 pb-4">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        {/* Giant Outlined PROJECTS Header + Symmetrically Aligned Cobalt 01–05 */}
        <div className="relative w-full flex flex-col items-center mb-4 sm:mb-6 select-none">
          {/* Staggered 01–05 grid aligned directly over the 5 columns */}
          <div className="relative w-full">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55 }}
              className="projects-outline font-display-cutout font-black uppercase text-center leading-[0.88] tracking-[0.02em] text-[3.3rem] sm:text-[5.8rem] md:text-[7.4rem] lg:text-[8.6rem] w-full"
            >
              PROJECTS
            </motion.h2>

            {/* 5-column overlay locking 01, 03, 05 to cap-line & 02, 04 to baseline */}
            <div
              className="pointer-events-none absolute inset-0 grid grid-cols-5 items-stretch"
              aria-hidden="true"
            >
              {PROJECTS.map((proj, idx) => {
                const isTop = proj.numberAlign === 'top';
                return (
                  <div
                    key={proj.id}
                    className={`flex justify-center ${
                      isTop ? 'items-start -mt-3 sm:-mt-5' : 'items-end -mb-1 sm:-mb-2'
                    }`}
                  >
                    <motion.span
                      initial={{ opacity: 0, scale: 0.55, y: isTop ? -14 : 14 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 18,
                        delay: 0.1 + idx * 0.08,
                      }}
                      className="font-space font-extrabold text-[#2A57D8] text-xl sm:text-3xl md:text-[2.3rem] leading-none tracking-tight drop-shadow-[0_2px_6px_rgba(247,246,242,0.9)]"
                    >
                      {proj.indexLabel}
                    </motion.span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5 Colored Vertical Project Pillars */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5 mt-4">
          {PROJECTS.map((proj, idx) => {
            const isActive = activeProjectId === proj.id;
            return (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 220,
                  damping: 22,
                  delay: 0.08 + idx * 0.07,
                }}
                className="flex flex-col"
              >
                <motion.button
                  type="button"
                  onClick={() => onSelectProject(proj)}
                  whileHover={{ y: -8, scale: 1.018 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  style={{ backgroundColor: proj.bgColor }}
                  className={`group relative w-full h-[270px] sm:h-[300px] md:h-[320px] pt-4 pb-0 px-2.5 flex flex-col justify-between items-center overflow-hidden text-left cursor-pointer transition-shadow duration-300 ${
                    isActive
                      ? 'ring-2 ring-[#141414] ring-offset-2 ring-offset-[#F7F6F2] shadow-[0_18px_36px_rgba(20,20,20,0.16)]'
                      : 'shadow-[0_8px_22px_rgba(20,20,20,0.08)] hover:shadow-[0_18px_34px_rgba(20,20,20,0.16)]'
                  }`}
                  aria-label={`View ${proj.title} case study`}
                >
                  {/* Subtle hover shine */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Device Mockup Area */}
                  <div className="relative z-10 w-full flex-1 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
                    <ProjectMockup projectId={proj.id} />
                  </div>

                  {/* Giant White Number 1–5 anchored at bottom */}
                  <div className="relative z-10 w-full flex justify-end pr-2 -mb-3 sm:-mb-4 select-none pointer-events-none">
                    <span className="font-display-cutout font-black text-white/95 text-[5.4rem] sm:text-[6.2rem] md:text-[6.8rem] leading-[0.82] tracking-tighter">
                      {proj.pillarNumber}
                    </span>
                  </div>
                </motion.button>

                {/* Crisp Title & 2-Line Caption Below Pillar */}
                <button
                  type="button"
                  onClick={() => onSelectProject(proj)}
                  className="mt-2.5 text-left group cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center justify-between gap-1">
                    <h3 className="font-space font-extrabold text-[13px] sm:text-[14px] tracking-wide text-[#141414] group-hover:text-[#2A57D8] transition-colors">
                      {proj.title}
                    </h3>
                    <span className="text-[11px] font-semibold text-[#2A57D8] opacity-0 group-hover:opacity-100 transition-opacity">
                      ↗
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11.5px] leading-[1.35] text-[#4B4B4B]">
                    {proj.subtitle}
                  </p>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
