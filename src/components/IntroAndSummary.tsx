import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, FileDown } from 'lucide-react';
import { BUSINESS_OUTCOMES, CORE_STRATEGY_QUOTE } from '../data/presentationData';

interface IntroAndSummaryProps {
  onStartPresentation: () => void;
  onJumpToSamples: () => void;
  onOpenPdfExport: () => void;
}

export const IntroAndSummary: React.FC<IntroAndSummaryProps> = ({
  onStartPresentation,
  onJumpToSamples,
  onOpenPdfExport,
}) => {
  const [selectedOutcomeId, setSelectedOutcomeId] = useState<string>(BUSINESS_OUTCOMES[0].id);
  const activeOutcome =
    BUSINESS_OUTCOMES.find((o) => o.id === selectedOutcomeId) ?? BUSINESS_OUTCOMES[0];

  return (
    <>
      {/* 0. Intro Landing Page (Deep Royal Plum #1E1035 Hero) */}
      <section
        id="intro"
        className="relative min-h-[calc(100vh-57px)] flex flex-col justify-center bg-[#1E1035] px-4 py-16 sm:px-6 overflow-hidden border-b border-[#E9E4F0]"
      >
        <div className="mx-auto w-full max-w-5xl">
          <div className="mb-6 text-xs font-semibold tracking-[0.16em] text-[#C4B5FD] uppercase">
            Internal Strategy Briefing · 2026
          </div>

          <h1 className="font-display text-balance text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#FFFFFF] leading-[1.06]">
            NafX Meeting Presentation
          </h1>

          <p className="mt-6 max-w-3xl text-lg sm:text-xl text-[#C4B5FD] leading-relaxed">
            Website Development Market Research 2026 — Market Opportunity, Niche Selection &amp; Client
            Acquisition Strategy
          </p>

          {/* 3 quick-glance summary items */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-[#FFFFFF] tabular-nums">
              5 Primary Niches
            </span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-[#FFFFFF] tabular-nums">
              5 Secondary Niches
            </span>
            <span className="rounded-lg border border-[#D97706]/40 bg-[#FEF3C7] px-4 py-2 text-sm font-semibold text-[#D97706] tabular-nums">
              200-Prospect 30-Day Test
            </span>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartPresentation}
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#7C3AED] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-all hover:bg-[#6D28D9] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD] whitespace-nowrap shrink-0"
            >
              Start Presentation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onJumpToSamples}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#FFFFFF] transition-colors hover:bg-white/15 hover:border-[#C4B5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD] whitespace-nowrap shrink-0"
            >
              Jump to Sample Websites
              <ExternalLink className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenPdfExport}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D97706]/50 bg-[#FEF3C7] px-5 py-3.5 text-sm sm:text-base font-semibold text-[#D97706] transition-colors hover:bg-[#FDE68A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEF3C7] whitespace-nowrap shrink-0"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </button>
          </div>
        </div>
      </section>

      {/* 1. Executive Summary */}
      <section
        id="executive-summary"
        className="px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6D28D9] uppercase">
                01. Executive Summary
              </p>
              <h2 className="font-display mt-2 text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#1A102B]">
                Revenue-First Niche Selection
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#5B526B] tabular-nums">
              <span className="text-[#1A102B] font-semibold">5 Primary Niches</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#1A102B] font-semibold">5 Secondary Niches</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#059669] font-semibold">30-Day Campaign (200 Prospects)</span>
            </div>
          </div>

          {/* Core Strategy Banner Quote */}
          <div className="rounded-2xl border border-[#D97706]/40 bg-white p-6 sm:p-10 plum-card-shadow">
            <p className="text-xs font-semibold tracking-wider text-[#D97706] uppercase mb-3">
              Core Strategic Thesis
            </p>
            <blockquote className="font-display text-xl sm:text-2xl lg:text-[28px] font-medium leading-snug text-[#1A102B] text-balance">
              &ldquo;{CORE_STRATEGY_QUOTE}&rdquo;
            </blockquote>
          </div>

          {/* Interactive 6-Card Grid of Direct Business Outcomes */}
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[#1A102B]">
                Six Direct Business Outcomes a Professional Website Drives
              </h3>
              <span className="text-xs text-[#5B526B]">
                Select an outcome card to inspect sales mechanism
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BUSINESS_OUTCOMES.map((outcome) => {
                const isSelected = outcome.id === selectedOutcomeId;
                return (
                  <button
                    key={outcome.id}
                    type="button"
                    onClick={() => setSelectedOutcomeId(outcome.id)}
                    aria-pressed={isSelected}
                    className={`group text-left rounded-xl border p-6 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                      isSelected
                        ? 'border-[#6D28D9] bg-white plum-card-shadow ring-1 ring-[#6D28D9]/20'
                        : 'border-[#E9E4F0] bg-white hover:border-[#6D28D9]/45 hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono-tabular text-xs font-semibold ${
                          isSelected ? 'text-[#6D28D9]' : 'text-[#5B526B]'
                        }`}
                      >
                        Outcome {outcome.number}
                      </span>
                      {isSelected && (
                        <CheckCircle2 className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                      )}
                    </div>
                    <h4 className="font-display mt-3 text-lg font-semibold text-[#1A102B]">
                      {outcome.title}
                    </h4>
                    <p className="mt-2 text-sm text-[#5B526B] leading-relaxed">
                      {outcome.mechanism}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Outcome Mechanism Detail Strip */}
            <div className="mt-4 rounded-xl border border-[#E9E4F0] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 plum-card-shadow">
              <div>
                <p className="text-xs font-semibold text-[#059669] uppercase tracking-wider">
                  Selected Commercial Impact · {activeOutcome.title}
                </p>
                <p className="mt-1 text-sm sm:text-base text-[#1A102B]">{activeOutcome.impact}</p>
              </div>
              <span className="shrink-0 font-mono-tabular text-xs text-[#5B526B]">
                Pitch Proof Point {activeOutcome.number} / 06
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
