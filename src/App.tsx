import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Volume2, VolumeX } from 'lucide-react';
import { HeroSection } from './components/HeroSection';
import { BioLanyardSection } from './components/BioLanyardSection';
import { ProjectsSection } from './components/ProjectsSection';
import { FoxTrack } from './components/FoxTrack';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ResumeModal } from './components/ResumeModal';
import { PROJECTS, type ProjectItem } from './data/portfolioData';
import { stopFoxAudio } from './utils/foxAudio';

type SectionId = 'hero' | 'about' | 'projects' | 'case-studies';

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'case-studies', label: 'Details' },
];

export function App() {
  const [activeProjectId, setActiveProjectId] = useState<string>(PROJECTS[0].id);
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    for (const sec of sections) observer.observe(sec);
    return () => observer.disconnect();
  }, []);

  const handleSelectProject = (project: ProjectItem) => {
    setActiveProjectId(project.id);
    const el = document.getElementById('case-studies');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      if (prev) stopFoxAudio();
      return !prev;
    });
  };

  return (
    <div className="min-h-screen w-full bg-[#F7F6F2] paper-grain text-[#141414] relative selection:bg-[#2A57D8] selection:text-white">
      {/* Minimal Floating Anchor Nav + Sound Toggle */}
      <nav
        aria-label="Primary sections"
        className="fixed top-4 right-4 sm:right-6 z-40 flex items-center gap-1 rounded-full bg-white/85 backdrop-blur-md border border-[#E2DFD7] px-2 py-1 shadow-xs text-[11px] font-semibold text-[#444444]"
      >
        <div className="hidden sm:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  isActive
                    ? 'bg-[#2A57D8]/12 text-[#2A57D8] font-bold'
                    : 'hover:bg-[#F0EFE9] hover:text-[#141414]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <span className="h-3.5 w-px bg-[#E2DFD7] mx-0.5" aria-hidden="true" />
        </div>

        <button
          type="button"
          onClick={handleToggleSound}
          aria-pressed={soundEnabled}
          title={soundEnabled ? 'Mute sound' : 'Unmute sound'}
          aria-label="Toggle sound"
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full transition-colors cursor-pointer ${
            soundEnabled
              ? 'bg-[#2A57D8]/12 text-[#2A57D8] font-bold'
              : 'text-[#6B7280] hover:bg-[#F0EFE9] hover:text-[#141414]'
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5" />
          ) : (
            <VolumeX className="w-3.5 h-3.5" />
          )}
          <span className="hidden md:inline text-[10px]">
            {soundEnabled ? 'Sound' : 'Muted'}
          </span>
        </button>
      </nav>

      <main>
        {/* Frame 1: PORTFOLIO '26 + KRRISH + Illustrated Hero (v4.2) */}
        <HeroSection />

        {/* Frame 2: Hanging Lanyard ID Card + Download Resume + Bio / Experience / Skills / Contact + Toolkit */}
        <BioLanyardSection onOpenResumePreview={() => setResumeOpen(true)} />

        {/* Frame 3: Outlined PROJECTS (01–05) + 5 Colored Pillars */}
        <ProjectsSection
          activeProjectId={activeProjectId}
          onSelectProject={handleSelectProject}
        />

        {/* Snowy Walking Path for the Singing Sunflower Fox */}
        <FoxTrack soundEnabled={soundEnabled} />

        {/* Detailed Case Studies, Hackathons & Bottom Contacts */}
        <CaseStudiesSection
          activeProjectId={activeProjectId}
          onSelectProject={(p) => setActiveProjectId(p.id)}
        />
      </main>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <Analytics />
    </div>
  );
}

export default App;
