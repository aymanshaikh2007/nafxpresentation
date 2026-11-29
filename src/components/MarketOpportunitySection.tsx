import React, { useState } from 'react';
import { Download, AlertCircle, ArrowUpRight } from 'lucide-react';
import {
  CATEGORY_ADOPTION_DATA,
  MARKET_DISCLAIMER,
  MARKET_OPPORTUNITY_STATS,
  TARGET_GAPS,
} from '../data/presentationData';
import { AnimatedCounter } from './AnimatedCounter';
import { exportAdoptionChartPng } from '../utils/chartExport';

export const MarketOpportunitySection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(CATEGORY_ADOPTION_DATA[0].id);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const activeCategory =
    CATEGORY_ADOPTION_DATA.find((c) => c.id === (hoveredId ?? selectedCategoryId)) ??
    CATEGORY_ADOPTION_DATA[0];

  const handleExportPng = () => {
    exportAdoptionChartPng(CATEGORY_ADOPTION_DATA);
    setExportNotice('Exported high-resolution chart (1600×960 PNG)');
    window.setTimeout(() => setExportNotice(null), 3500);
  };

  return (
    <section
      id="market-opportunity"
      className="border-t border-[#E9E4F0] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#6D28D9] uppercase">
              02. Market Opportunity in India
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#1A102B]">
              Scale of the Uncaptured Local Digital Market
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5B526B]">
            Source: Sunaam Research – The State of Local Business in India 2026
          </p>
        </div>

        {/* 4 Key Study Stat Cards with Animated Counters */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MARKET_OPPORTUNITY_STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-xl border border-[#E9E4F0] bg-white p-6 plum-card-shadow transition-colors hover:border-[#6D28D9]/40"
            >
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A102B]">
                <AnimatedCounter
                  target={stat.rawTarget}
                  formatter={stat.displayFormatter}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <p className="mt-2 text-sm font-semibold text-[#1A102B]">{stat.label}</p>
              <p className="mt-1 text-xs text-[#5B526B]">{stat.context}</p>
            </div>
          ))}
        </div>

        {/* Methodology Disclaimer */}
        <div className="flex items-start gap-3 rounded-xl border border-[#D97706]/35 bg-[#FEF3C7] p-4 text-sm text-[#1A102B]">
          <AlertCircle className="h-5 w-5 shrink-0 text-[#D97706] mt-0.5" aria-hidden="true" />
          <p>{MARKET_DISCLAIMER}</p>
        </div>

        {/* Interactive Animated Bar Chart + Export Button */}
        <div className="rounded-2xl border border-[#E9E4F0] bg-white p-6 sm:p-8 plum-card-shadow">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#1A102B]">
                Businesses Listing a Website (Among Online-Footprint Categories)
              </h3>
              <p className="mt-1 text-sm text-[#5B526B]">
                Hover or select any category bar to inspect phone-listing vs. website gap notes.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {exportNotice && (
                <span className="rounded-md bg-[#ECFDF5] px-2.5 py-1 text-xs text-[#059669] font-semibold">
                  {exportNotice}
                </span>
              )}
              <button
                type="button"
                onClick={handleExportPng}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E9E4F0] bg-[#FAF9FC] px-4 py-2 text-xs font-semibold text-[#1A102B] transition-colors hover:border-[#6D28D9] hover:text-[#6D28D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5 text-[#6D28D9]" aria-hidden="true" />
                Export Chart PNG
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Bar Chart */}
            <div className="lg:col-span-8 space-y-3.5">
              {CATEGORY_ADOPTION_DATA.map((item) => {
                const isActive = activeCategory.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(item.id)}
                    onBlur={() => setHoveredId(null)}
                    onClick={() => setSelectedCategoryId(item.id)}
                    className={`w-full text-left rounded-xl border p-3.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                      isActive
                        ? 'border-[#6D28D9]/50 bg-[#F3EFF8]'
                        : 'border-[#E9E4F0] bg-[#FAF9FC] hover:border-[#6D28D9]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 text-sm">
                      <span className="font-semibold text-[#1A102B]">{item.category}</span>
                      <span className="font-mono-tabular font-semibold text-[#059669]">
                        {item.percentage.toFixed(1)}%
                      </span>
                    </div>

                    <div className="mt-2.5 h-3 w-full rounded-full bg-[#E9E4F0] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#6D28D9] transition-all duration-300"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Detail / Tooltip Panel */}
            <div className="lg:col-span-4 rounded-xl border border-[#E9E4F0] bg-[#FAF9FC] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">
                Category Breakdown
              </p>
              <h4 className="font-display mt-2 text-xl font-bold text-[#1A102B]">
                {activeCategory.category}
              </h4>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-mono-tabular text-3xl font-bold text-[#059669]">
                  {activeCategory.percentage.toFixed(1)}%
                </span>
                <span className="text-xs text-[#5B526B]">list an active website</span>
              </div>

              <div className="mt-5 space-y-4 border-t border-[#E9E4F0] pt-4 text-sm">
                <div>
                  <p className="text-xs font-semibold text-[#5B526B] uppercase">Dataset Insight</p>
                  <p className="mt-1 text-[#1A102B]">{activeCategory.phoneListedNote}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#5B526B] uppercase">NafX Sales Angle</p>
                  <p className="mt-1 text-[#059669] font-medium">{activeCategory.opportunityNote}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Target Gap Cards */}
        <div>
          <h3 className="font-display text-xl font-semibold text-[#1A102B] mb-5">
            Five High-Intent Conversion Gaps NafX Solves
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TARGET_GAPS.map((gap, index) => (
              <div
                key={gap.id}
                className="rounded-xl border border-[#E9E4F0] bg-white p-5 flex flex-col justify-between plum-card-shadow transition-colors hover:border-[#6D28D9]/50"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#6D28D9]">
                    Gap 0{index + 1}
                  </span>
                  <h4 className="font-display mt-2 text-base font-semibold text-[#1A102B]">
                    {gap.title}
                  </h4>
                  <p className="mt-2 text-xs text-[#5B526B] leading-relaxed">{gap.symptom}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E9E4F0] flex items-start gap-1.5 text-xs text-[#059669] font-medium">
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{gap.nafxAngle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
