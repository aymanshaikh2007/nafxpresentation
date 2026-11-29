import React from 'react';
import { CheckCircle2, Circle, Clock, FileDown, RotateCcw } from 'lucide-react';
import {
  RESEARCH_LIMITATIONS_NOTE,
  RESEARCH_REFERENCES,
  type DecisionStatus,
  type MeetingDecision,
} from '../data/presentationData';

interface DecisionsAndFooterSectionProps {
  decisions: MeetingDecision[];
  onToggleStatus: (id: number, current: DecisionStatus) => void;
  onNoteChange: (id: number, note: string) => void;
  onResetChecklist: () => void;
  onOpenPdfExport: () => void;
}

export const DecisionsAndFooterSection: React.FC<DecisionsAndFooterSectionProps> = ({
  decisions,
  onToggleStatus,
  onNoteChange,
  onResetChecklist,
  onOpenPdfExport,
}) => {
  const finalisedCount = decisions.filter((d) => d.status === 'Finalised').length;

  return (
    <>
      {/* 9. Part 8 — Interactive Meeting Decisions Checklist */}
      <section
        id="meeting-decisions"
        className="border-t border-[#E9E4F0] px-4 py-16 sm:px-6 sm:py-24 overflow-x-hidden"
      >
        <div className="mx-auto max-w-6xl min-w-0 space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6D28D9] uppercase">
                07. Part 8 — Meeting Decisions
              </p>
              <h2 className="font-display mt-2 text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#1A102B]">
                Seven Decisions to Finalise in Tomorrow&apos;s Strategy Meeting
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span
                data-testid="decisions-progress"
                className="font-mono-tabular rounded-lg border border-[#059669]/30 bg-[#ECFDF5] px-3.5 py-2 text-xs font-semibold text-[#059669] whitespace-nowrap shrink-0"
              >
                {finalisedCount} / {decisions.length} Finalised
              </span>
              <button
                type="button"
                onClick={onOpenPdfExport}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#6D28D9] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5B21B6] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                Download PDF
              </button>
              <button
                type="button"
                onClick={onResetChecklist}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E9E4F0] bg-white px-3 py-2 text-xs font-medium text-[#5B526B] hover:border-[#6D28D9] hover:text-[#1A102B] whitespace-nowrap shrink-0 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {decisions.map((item) => {
              const statusStyle =
                item.status === 'Finalised'
                  ? 'border-[#059669]/30 bg-[#ECFDF5] text-[#059669]'
                  : item.status === 'In Discussion'
                  ? 'border-[#D97706]/30 bg-[#FEF3C7] text-[#D97706]'
                  : 'border-[#E9E4F0] bg-[#FAF9FC] text-[#5B526B]';

              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E9E4F0] bg-white plum-card-shadow p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono-tabular text-xs font-semibold text-[#6D28D9]">
                        Decision 0{item.id}
                      </span>
                      <h3 className="font-display mt-1 text-base font-semibold text-[#1A102B]">
                        {item.question}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleStatus(item.id, item.status)}
                      aria-label={`Decision ${item.id} status: ${item.status}. Click to change status.`}
                      className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${statusStyle}`}
                    >
                      {item.status === 'Finalised' ? (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : item.status === 'In Discussion' ? (
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {item.status}
                    </button>
                  </div>

                  <p className="text-xs text-[#5B526B]">{item.defaultFocus}</p>

                  <div>
                    <label htmlFor={`decision-note-${item.id}`} className="sr-only">
                      Meeting note for decision {item.id}
                    </label>
                    <input
                      id={`decision-note-${item.id}`}
                      type="text"
                      value={item.note}
                      onChange={(e) => onNoteChange(item.id, e.target.value)}
                      placeholder="Add meeting decision note or owner..."
                      className="w-full rounded-lg border border-[#E9E4F0] bg-[#FAF9FC] px-3 py-2 text-xs text-[#1A102B] placeholder:text-[#5B526B]/60 focus:border-[#6D28D9] focus:outline-none"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Research References & Limitations Footer */}
      <footer className="border-t border-[#E9E4F0] bg-[#F3EFF8] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#6D28D9] uppercase">
              Research References &amp; Methodology
            </p>
            <h3 className="font-display mt-2 text-xl font-bold text-[#1A102B]">
              Cited Industry Sources (2025–2026)
            </h3>
          </div>

          <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 text-sm">
            {RESEARCH_REFERENCES.map((ref) => (
              <li
                key={ref.id}
                className="rounded-xl border border-[#E9E4F0] bg-white p-4 plum-card-shadow"
              >
                <span className="font-mono-tabular text-xs font-semibold text-[#059669]">
                  Reference 0{ref.id}
                </span>
                <p className="mt-1 font-semibold text-[#1A102B]">{ref.title}</p>
                <p className="mt-1 text-xs text-[#5B526B] leading-relaxed">{ref.detail}</p>
              </li>
            ))}
          </ol>

          <div className="rounded-xl border border-[#D97706]/35 bg-[#FEF3C7] p-4 text-xs text-[#1A102B] leading-relaxed">
            {RESEARCH_LIMITATIONS_NOTE}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E9E4F0] pt-6 text-xs text-[#5B526B]">
            <span>NafX · Internal Strategy Briefing 2026</span>
            <span>Prepared for Leadership Alignment &amp; 30-Day 200-Prospect Campaign</span>
          </div>
        </div>
      </footer>
    </>
  );
};
