import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, FileDown, X } from 'lucide-react';
import {
  INITIAL_MEETING_DECISIONS,
  PRESENTATION_SECTIONS,
  type DecisionStatus,
  type MeetingDecision,
  type PrimaryNiche,
} from './data/presentationData';
import {
  calculateProspectScore,
  cycleDecisionStatus,
  getNextSectionIndex,
  updateMeetingDecision,
} from './utils/presentationLogic';
import { Navbar } from './components/Navbar';
import { IntroAndSummary } from './components/IntroAndSummary';
import { MarketOpportunitySection } from './components/MarketOpportunitySection';
import { PrimaryNichesSection } from './components/PrimaryNichesSection';
import { SecondaryNichesSection } from './components/SecondaryNichesSection';
import { MatrixAndScoringSection } from './components/MatrixAndScoringSection';
import { DecisionsAndFooterSection } from './components/DecisionsAndFooterSection';
import { PdfExportModal } from './components/PdfExportModal';

const DECISIONS_STORAGE_KEY = 'nafx_meeting_decisions_2026_v2';

export default function App() {
  const [activeSectionIdx, setActiveSectionIdx] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0.05);
  const [presentationMode, setPresentationMode] = useState<boolean>(false);
  const [pdfModalOpen, setPdfModalOpen] = useState<boolean>(false);

  // Primary Niche interactive tab state (lifted so "Jump to Sample Websites" opens Live Preview directly)
  const [activePrimaryNiche, setActivePrimaryNiche] = useState<PrimaryNiche['id']>('wedding');
  const [activePrimaryTab, setActivePrimaryTab] = useState<'research' | 'preview'>('research');

  // Lifted Part 4 Prospect Scoring state (shared with PDF export)
  const [selectedCriteria, setSelectedCriteria] = useState<string[]>([
    'no-or-outdated',
    'established-business',
    'high-value-offerings',
    'clear-improvement',
  ]);
  const prospectScore = useMemo(
    () => calculateProspectScore(selectedCriteria),
    [selectedCriteria]
  );

  // Lifted Part 8 Meeting Decisions state (persisted in localStorage & shared with PDF export)
  const [decisions, setDecisions] = useState<MeetingDecision[]>(() => {
    try {
      const saved = window.localStorage.getItem(DECISIONS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === INITIAL_MEETING_DECISIONS.length) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_MEETING_DECISIONS;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(DECISIONS_STORAGE_KEY, JSON.stringify(decisions));
    } catch {
      // ignore storage errors
    }
  }, [decisions]);

  const handleToggleDecisionStatus = useCallback((id: number, current: DecisionStatus) => {
    setDecisions((prev) =>
      updateMeetingDecision(prev, id, { status: cycleDecisionStatus(current) })
    );
  }, []);

  const handleDecisionNoteChange = useCallback((id: number, note: string) => {
    setDecisions((prev) => updateMeetingDecision(prev, id, { note }));
  }, []);

  const handleResetChecklist = useCallback(() => {
    setDecisions(INITIAL_MEETING_DECISIONS);
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const idx = PRESENTATION_SECTIONS.findIndex((s) => s.id === sectionId);
    if (idx !== -1) {
      setActiveSectionIdx(idx);
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Support ?autostart=1 to jump directly to Section 1
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      window.setTimeout(() => {
        navigateToSection('executive-summary');
      }, 60);
    }
  }, [navigateToSection]);

  // Track scroll progress and active section
  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0.03, window.scrollY / scrollable)));

      const offset = 160;
      let currentIdx = 0;
      for (let i = 0; i < PRESENTATION_SECTIONS.length; i++) {
        const el = document.getElementById(PRESENTATION_SECTIONS[i].id);
        if (el && el.getBoundingClientRect().top <= offset) {
          currentIdx = i;
        }
      }
      setActiveSectionIdx(currentIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard arrow navigation in Presentation Mode
  useEffect(() => {
    if (!presentationMode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isInput) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextIdx = getNextSectionIndex(activeSectionIdx, 'next', PRESENTATION_SECTIONS.length);
        navigateToSection(PRESENTATION_SECTIONS[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevIdx = getNextSectionIndex(activeSectionIdx, 'prev', PRESENTATION_SECTIONS.length);
        navigateToSection(PRESENTATION_SECTIONS[prevIdx].id);
      } else if (e.key === 'Escape') {
        setPresentationMode(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [presentationMode, activeSectionIdx, navigateToSection]);

  const handleStartPresentation = () => {
    setPresentationMode(true);
    navigateToSection('executive-summary');
  };

  const handleJumpToSamples = () => {
    setActivePrimaryTab('preview');
    navigateToSection('primary-niches');
  };

  const handleStepSlide = (direction: 'prev' | 'next') => {
    const targetIdx = getNextSectionIndex(activeSectionIdx, direction, PRESENTATION_SECTIONS.length);
    navigateToSection(PRESENTATION_SECTIONS[targetIdx].id);
  };

  const activeSection = PRESENTATION_SECTIONS[activeSectionIdx] ?? PRESENTATION_SECTIONS[0];

  return (
    <div
      className={`min-h-screen overflow-x-clip snow-plum-canvas text-[#1A102B] ${presentationMode ? 'pb-20' : ''}`}
      data-presentation-mode={presentationMode ? 'on' : 'off'}
    >
      <Navbar
        activeSectionId={activeSection.id}
        scrollProgress={scrollProgress}
        presentationMode={presentationMode}
        onTogglePresentationMode={() => setPresentationMode((v) => !v)}
        onNavigateSection={navigateToSection}
      />

      <main>
        <IntroAndSummary
          onStartPresentation={handleStartPresentation}
          onJumpToSamples={handleJumpToSamples}
          onOpenPdfExport={() => setPdfModalOpen(true)}
        />

        <MarketOpportunitySection />

        <PrimaryNichesSection
          activeNicheId={activePrimaryNiche}
          activeTab={activePrimaryTab}
          onSelectNiche={setActivePrimaryNiche}
          onSelectTab={setActivePrimaryTab}
        />

        <SecondaryNichesSection />

        <MatrixAndScoringSection
          selectedCriteria={selectedCriteria}
          onSelectedCriteriaChange={setSelectedCriteria}
        />

        <DecisionsAndFooterSection
          decisions={decisions}
          onToggleStatus={handleToggleDecisionStatus}
          onNoteChange={handleDecisionNoteChange}
          onResetChecklist={handleResetChecklist}
          onOpenPdfExport={() => setPdfModalOpen(true)}
        />
      </main>

      {/* Presentation Mode Floating Slide Deck Controller */}
      {presentationMode && (
        <div
          role="region"
          aria-label="Presentation navigation controls"
          className="fixed bottom-3 right-4 z-40 flex items-center gap-2 rounded-xl border border-[#E9E4F0] bg-white/95 backdrop-blur-xl px-3 py-2 plum-card-shadow"
        >
          <button
            type="button"
            onClick={() => handleStepSlide('prev')}
            disabled={activeSectionIdx === 0}
            aria-label="Previous slide"
            className="rounded-lg border border-[#E9E4F0] bg-[#FAF9FC] p-1.5 text-[#1A102B] hover:border-[#6D28D9] hover:text-[#6D28D9] disabled:opacity-40 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="px-2 text-xs">
            <span className="font-mono-tabular font-semibold text-[#D97706]">
              {activeSectionIdx + 1} / {PRESENTATION_SECTIONS.length}
            </span>
            <span className="ml-2 hidden sm:inline text-[#5B526B]">{activeSection.label}</span>
          </div>

          <button
            type="button"
            onClick={() => handleStepSlide('next')}
            disabled={activeSectionIdx === PRESENTATION_SECTIONS.length - 1}
            aria-label="Next slide"
            className="rounded-lg border border-[#E9E4F0] bg-[#FAF9FC] p-1.5 text-[#1A102B] hover:border-[#6D28D9] hover:text-[#6D28D9] disabled:opacity-40 transition-colors"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setPdfModalOpen(true)}
            aria-label="Download PDF"
            className="inline-flex items-center gap-1 rounded-lg bg-[#6D28D9] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#5B21B6] whitespace-nowrap shrink-0 transition-colors"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            PDF
          </button>

          <button
            type="button"
            onClick={() => setPresentationMode(false)}
            aria-label="Exit presentation controls"
            className="rounded-lg border border-[#E9E4F0] p-1.5 text-[#5B526B] hover:border-[#6D28D9] hover:text-[#1A102B] transition-colors"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <PdfExportModal
        isOpen={pdfModalOpen}
        onClose={() => setPdfModalOpen(false)}
        prospectScore={prospectScore}
        selectedCriteriaIds={selectedCriteria}
        decisions={decisions}
      />
    </div>
  );
}
