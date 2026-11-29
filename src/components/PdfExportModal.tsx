import React, { useEffect, useState } from 'react';
import { Check, Download, FileDown, FileText, X } from 'lucide-react';
import {
  downloadPresentationPdf,
  PDF_SECTIONS,
  type PdfSectionId,
} from '../utils/pdfExport';
import type { MeetingDecision } from '../data/presentationData';
import type { ProspectScoreResult } from '../utils/presentationLogic';

interface PdfExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  prospectScore: ProspectScoreResult;
  selectedCriteriaIds: string[];
  decisions: MeetingDecision[];
}

export const PdfExportModal: React.FC<PdfExportModalProps> = ({
  isOpen,
  onClose,
  prospectScore,
  selectedCriteriaIds,
  decisions,
}) => {
  const [selectedIds, setSelectedIds] = useState<PdfSectionId[]>(() =>
    PDF_SECTIONS.map((s) => s.id)
  );
  const [includeLiveState, setIncludeLiveState] = useState(true);
  const [exportFeedback, setExportFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleSection = (id: PdfSectionId) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleExport = (sectionIds: PdfSectionId[]) => {
    if (sectionIds.length === 0) return;
    const result = downloadPresentationPdf({
      sectionIds,
      prospectScore,
      selectedCriteriaIds,
      decisions,
      includeLiveState,
    });
    setExportFeedback(
      `Downloaded ${result.filename} (${result.pageCount} ${result.pageCount === 1 ? 'slide' : 'slides'})`
    );
  };

  const allSelected = selectedIds.length === PDF_SECTIONS.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1035]/65 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
    >
      <div className="relative w-full max-w-3xl rounded-2xl border border-[#E9E4F0] bg-[#FFFFFF] plum-card-shadow overflow-hidden my-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E9E4F0] bg-[#FAF9FC] px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">
              Offline Executive Review
            </p>
            <h2
              id="pdf-export-modal-title"
              className="font-display mt-1 text-xl font-bold text-[#1A102B]"
            >
              Download Presentation as PDF
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#5B526B]">
              Export the full A4 landscape deck or download individual strategy sections.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close PDF export dialog"
            className="rounded-lg border border-[#E9E4F0] bg-white p-2 text-[#5B526B] hover:border-[#6D28D9] hover:text-[#1A102B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Quick Full-Deck CTA */}
          <div className="rounded-xl border border-[#D97706]/35 bg-[#FEF3C7]/45 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706]">
                Complete Briefing Deck
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#1A102B]">
                Export all 8 presentation sections (including all 5 Primary Niche slides)
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleExport(PDF_SECTIONS.map((s) => s.id))}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#6D28D9] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5B21B6] whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download Entire Presentation
            </button>
          </div>

          {/* Selection Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedIds(PDF_SECTIONS.map((s) => s.id))}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  allSelected
                    ? 'border-[#6D28D9] bg-[#6D28D9]/10 text-[#6D28D9]'
                    : 'border-[#E9E4F0] bg-[#FAF9FC] text-[#5B526B] hover:text-[#1A102B]'
                }`}
              >
                Select All ({PDF_SECTIONS.length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="rounded-lg border border-[#E9E4F0] bg-[#FAF9FC] px-3 py-1.5 text-xs font-semibold text-[#5B526B] hover:text-[#1A102B] transition-colors"
              >
                Clear
              </button>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1A102B] cursor-pointer">
              <input
                type="checkbox"
                checked={includeLiveState}
                onChange={(e) => setIncludeLiveState(e.target.checked)}
                className="h-4 w-4 rounded border-[#E9E4F0] accent-[#6D28D9]"
              />
              Include live Prospect Score &amp; Meeting Decisions state
            </label>
          </div>

          {/* Section List with Individual 1-Click PDF Buttons */}
          <div className="divide-y divide-[#E9E4F0] rounded-xl border border-[#E9E4F0] bg-[#FAF9FC]">
            {PDF_SECTIONS.map((section) => {
              const checked = selectedIds.includes(section.id);
              return (
                <div
                  key={section.id}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-white transition-colors"
                >
                  <label className="flex items-start gap-3 cursor-pointer min-w-0 flex-1">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSection(section.id)}
                      className="mt-1 h-4 w-4 rounded border-[#E9E4F0] accent-[#6D28D9] shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tabular text-xs font-semibold text-[#6D28D9]">
                          {section.number}
                        </span>
                        <span className="text-sm font-semibold text-[#1A102B] truncate">
                          {section.title}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#5B526B]">{section.description}</p>
                    </div>
                  </label>

                  <button
                    type="button"
                    onClick={() => handleExport([section.id])}
                    aria-label={`Download ${section.title} as PDF`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E9E4F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#1A102B] hover:border-[#6D28D9] hover:text-[#6D28D9] whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Download className="h-3.5 w-3.5 text-[#6D28D9]" aria-hidden="true" />
                    PDF
                  </button>
                </div>
              );
            })}
          </div>

          {exportFeedback && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-lg border border-[#059669]/30 bg-[#ECFDF5] px-4 py-2.5 text-xs font-semibold text-[#059669]"
            >
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{exportFeedback}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E4F0] bg-[#FAF9FC] px-6 py-4">
          <span className="text-xs text-[#5B526B] tabular-nums">
            {selectedIds.length} of {PDF_SECTIONS.length} sections selected
          </span>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#E9E4F0] bg-white px-4 py-2 text-xs font-semibold text-[#5B526B] hover:text-[#1A102B]"
            >
              Close
            </button>
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => handleExport(selectedIds)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#6D28D9] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5B21B6] disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap shrink-0 transition-colors"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Download Selected ({selectedIds.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
