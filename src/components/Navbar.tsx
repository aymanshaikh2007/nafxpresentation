import React from 'react';
import { MonitorPlay, X } from 'lucide-react';

interface NavbarProps {
  activeSectionId: string;
  scrollProgress: number;
  presentationMode: boolean;
  onTogglePresentationMode: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'executive-summary', label: 'Summary' },
  { id: 'market-opportunity', label: 'Market Data' },
  { id: 'primary-niches', label: 'Niches' },
  { id: 'prioritisation-matrix', label: 'Matrix & Scoring' },
  { id: 'meeting-decisions', label: 'Decisions' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({
  activeSectionId,
  scrollProgress,
  presentationMode,
  onTogglePresentationMode,
  onNavigateSection,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E9E4F0] bg-[#FAF9FC]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#intro"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('intro');
          }}
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-tight text-[#1A102B] hover:text-[#6D28D9] transition-colors"
        >
          NafX
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Presentation sections" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive =
              activeSectionId === link.id ||
              (link.id === 'primary-niches' && activeSectionId === 'secondary-niches') ||
              (link.id === 'prioritisation-matrix' && activeSectionId === 'client-scoring');

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(link.id);
                }}
                className={`shrink-0 whitespace-nowrap text-sm font-medium transition-colors pb-0.5 border-b-2 ${
                  isActive
                    ? 'border-[#6D28D9] text-[#1A102B]'
                    : 'border-transparent text-[#5B526B] hover:text-[#1A102B] hover:border-[#E9E4F0]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onTogglePresentationMode}
            className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
              presentationMode
                ? 'border border-[#D97706]/35 bg-[#FEF3C7] text-[#D97706] hover:bg-[#FDE68A]/70'
                : 'bg-[#6D28D9] text-white shadow-sm hover:bg-[#5B21B6]'
            }`}
          >
            {presentationMode ? (
              <>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Exit Presentation
              </>
            ) : (
              <>
                <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
                Presentation Mode
              </>
            )}
          </button>
        </div>
      </div>

      {/* Section progress indicator */}
      <div className="h-0.5 w-full bg-[#E9E4F0]" aria-hidden="true">
        <div
          className="h-full bg-[#6D28D9] transition-transform duration-150 ease-out origin-left"
          style={{ transform: `scaleX(${Math.max(0.03, Math.min(1, scrollProgress))})` }}
        />
      </div>
    </header>
  );
};
