import React from 'react';
import { Eye, FileText, Quote } from 'lucide-react';
import { PRIMARY_NICHES, type PotentialPurchase, type PrimaryNiche } from '../data/presentationData';
import { SampleWebsiteFrame } from './SampleWebsiteFrame';
import { PrimarySampleWebsite } from './PrimarySampleWebsites';

interface PrimaryNichesSectionProps {
  activeNicheId: PrimaryNiche['id'];
  activeTab: 'research' | 'preview';
  onSelectNiche: (id: PrimaryNiche['id']) => void;
  onSelectTab: (tab: 'research' | 'preview') => void;
}

function getPurchaseBadgeClass(level: PotentialPurchase): string {
  switch (level) {
    case 'VERY HIGH':
      return 'border-[#D97706]/35 bg-[#FEF3C7] text-[#D97706]';
    case 'HIGH':
      return 'border-[#D97706]/30 bg-[#FEF3C7] text-[#D97706]';
    default:
      return 'border-[#E9E4F0] bg-[#FAF9FC] text-[#1A102B]';
  }
}

export const PrimaryNichesSection: React.FC<PrimaryNichesSectionProps> = ({
  activeNicheId,
  activeTab,
  onSelectNiche,
  onSelectTab,
}) => {
  const activeNiche = PRIMARY_NICHES.find((n) => n.id === activeNicheId) ?? PRIMARY_NICHES[0];

  return (
    <section
      id="primary-niches"
      className="border-t border-[#E9E4F0] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#6D28D9] uppercase">
              03. Part 1 — Primary Target Niches
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#1A102B]">
              Five Core Industries With Live Sample Website Previews
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5B526B]">
            Switch tabs to compare Research &amp; Sales Pitch against the Live Deliverable Mockup
          </p>
        </div>

        {/* Niche Selector Tabs */}
        <div
          role="tablist"
          aria-label="Primary target niches"
          className="flex flex-wrap gap-2 rounded-xl border border-[#E9E4F0] bg-white p-1.5 plum-card-shadow"
        >
          {PRIMARY_NICHES.map((niche) => {
            const isSelected = niche.id === activeNiche.id;
            return (
              <button
                key={niche.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectNiche(niche.id)}
                className={`flex-1 min-w-[140px] rounded-lg px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#6D28D9] text-white shadow-sm'
                    : 'text-[#5B526B] hover:text-[#1A102B] hover:bg-[#FAF9FC]'
                }`}
              >
                <span className="font-mono-tabular opacity-80 mr-1.5">{niche.index}.</span>
                {niche.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Selected Niche Header & Sub-Tab Switcher (Tab A: Research & Pitch | Tab B: Live Sample Website Preview) */}
        <div className="rounded-2xl border border-[#E9E4F0] bg-white plum-card-shadow p-6 sm:p-8 space-y-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-[#E9E4F0] pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-tabular text-xs font-semibold text-[#6D28D9]">
                  Primary Niche {activeNiche.index}
                </span>
                <span
                  className={`rounded-md border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${getPurchaseBadgeClass(
                    activeNiche.potentialPurchase
                  )}`}
                >
                  Potential Purchase: {activeNiche.potentialPurchase}
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl sm:text-3xl font-bold text-[#1A102B]">
                {activeNiche.title}
              </h3>
            </div>

            {/* Tab A / Tab B Switcher */}
            <div className="flex flex-wrap sm:inline-flex rounded-xl border border-[#E9E4F0] bg-[#FAF9FC] p-1 self-stretch sm:self-start lg:self-auto gap-1">
              <button
                type="button"
                onClick={() => onSelectTab('research')}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                  activeTab === 'research'
                    ? 'bg-[#6D28D9] text-white shadow-sm'
                    : 'text-[#5B526B] hover:text-[#1A102B]'
                }`}
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Research &amp; Pitch
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('preview')}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                  activeTab === 'preview'
                    ? 'bg-[#6D28D9] text-white shadow-sm'
                    : 'text-[#5B526B] hover:text-[#1A102B]'
                }`}
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                Sample Website
              </button>
            </div>
          </div>

          {activeTab === 'research' ? (
            <div className="space-y-8">
              {/* Target Businesses + Why They Need Websites + Why Attractive */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">
                      Target Businesses
                    </h4>
                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 text-sm text-[#1A102B]">
                      {activeNiche.targetBusinesses.map((biz) => (
                        <li key={biz} className="flex items-center gap-2">
                          <span className="text-[#6D28D9] font-semibold" aria-hidden="true">›</span>
                          <span>{biz}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#E9E4F0] pt-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
                      Why This Niche Is Attractive
                    </h4>
                    <p className="mt-2 text-sm text-[#5B526B] leading-relaxed">
                      {activeNiche.whyAttractive}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">
                      Why They Need Websites
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-[#1A102B] leading-relaxed">
                      {activeNiche.whyTheyNeedWebsites}
                    </p>
                  </div>

                  {/* Market Research Insight Stats */}
                  <div className="rounded-xl border border-[#E9E4F0] bg-[#FAF9FC] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D97706]">
                        Market Research Insight
                      </h4>
                      <span className="text-xs text-[#5B526B]">{activeNiche.marketInsightSource}</span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {activeNiche.marketInsightStats.map((stat) => (
                        <div
                          key={stat.label}
                          className="border-t sm:border-t-0 sm:border-l border-[#E9E4F0] pt-3 sm:pt-0 sm:pl-4 first:border-0 first:pt-0 first:pl-0"
                        >
                          <p className="font-mono-tabular text-2xl font-bold text-[#059669]">
                            {stat.value}
                          </p>
                          <p className="mt-1 text-xs text-[#5B526B] leading-snug">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    <p className="mt-4 pt-3 border-t border-[#E9E4F0] text-xs sm:text-sm text-[#1A102B]">
                      {activeNiche.marketInsightSummary}
                    </p>
                  </div>
                </div>
              </div>

              {/* Website Services & Business Benefits Table */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9] mb-3">
                  Website Services &amp; Business Benefits
                </h4>
                <div className="overflow-x-auto rounded-xl border border-[#E9E4F0]">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F3EFF8] text-xs uppercase tracking-wider text-[#5B526B]">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Website Service / Feature</th>
                        <th className="px-4 py-3 font-semibold">Direct Business Benefit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9E4F0] bg-white">
                      {activeNiche.servicesBenefits.map((row) => (
                        <tr key={row.service} className="hover:bg-[#FAF9FC]">
                          <td className="px-4 py-3 font-medium text-[#1A102B] whitespace-nowrap">
                            {row.service}
                          </td>
                          <td className="px-4 py-3 text-[#5B526B]">{row.benefit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Sales Approach Quote + Quick Preview CTA */}
              <div className="rounded-xl border border-[#D97706]/35 bg-[#FEF3C7]/60 p-5 sm:p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <Quote className="h-5 w-5 text-[#D97706] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706]">
                      Recommended Sales Approach
                    </p>
                    <p className="mt-1 text-sm sm:text-base text-[#1A102B] italic leading-relaxed">
                      &ldquo;{activeNiche.salesApproach}&rdquo;
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTab('preview')}
                  className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-[#6D28D9] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5B21B6] whitespace-nowrap transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  Open Sample Website
                </button>
              </div>
            </div>
          ) : (
            <SampleWebsiteFrame url={activeNiche.demoUrl} businessName={activeNiche.shortLabel}>
              {(viewport) => <PrimarySampleWebsite nicheId={activeNiche.id} viewport={viewport} />}
            </SampleWebsiteFrame>
          )}
        </div>
      </div>
    </section>
  );
};
