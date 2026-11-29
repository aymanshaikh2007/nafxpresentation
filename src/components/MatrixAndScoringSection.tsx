import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Download, RotateCcw, Sparkles } from 'lucide-react';
import {
  IDEAL_CLIENT_INDICATORS,
  MATRIX_BUDGET_NOTE,
  PRIORITISATION_MATRIX,
} from '../data/presentationData';
import {
  calculateProspectScore,
  filterAndSortNiches,
  PROSPECT_CRITERIA,
  type MatrixFilter,
  type MatrixSortKey,
  type SortDirection,
} from '../utils/presentationLogic';
import { exportMatrixPng } from '../utils/chartExport';

interface MatrixAndScoringSectionProps {
  selectedCriteria?: string[];
  onSelectedCriteriaChange?: React.Dispatch<React.SetStateAction<string[]>>;
}

export const MatrixAndScoringSection: React.FC<MatrixAndScoringSectionProps> = ({
  selectedCriteria: controlledCriteria,
  onSelectedCriteriaChange,
}) => {
  // Part 3 Matrix state
  const [tierFilter, setTierFilter] = useState<MatrixFilter>('All');
  const [sortKey, setSortKey] = useState<MatrixSortKey>('priority');
  const [sortDir, setSortDir] = useState<SortDirection>('asc');
  const [matrixExported, setMatrixExported] = useState(false);

  const visibleRows = useMemo(
    () => filterAndSortNiches(PRIORITISATION_MATRIX, tierFilter, sortKey, sortDir),
    [tierFilter, sortKey, sortDir]
  );

  const handleSort = (key: MatrixSortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'priority' || key === 'industry' ? 'asc' : 'desc');
    }
  };

  const handleExportMatrix = () => {
    exportMatrixPng(visibleRows);
    setMatrixExported(true);
    window.setTimeout(() => setMatrixExported(false), 3500);
  };

  // Part 4 Prospect Scoring state
  const [internalCriteria, setInternalCriteria] = useState<string[]>([
    'no-or-outdated',
    'established-business',
    'high-value-offerings',
    'clear-improvement',
  ]);
  const selectedCriteria = controlledCriteria ?? internalCriteria;
  const setSelectedCriteria = onSelectedCriteriaChange ?? setInternalCriteria;

  const toggleCriterion = (id: string) => {
    setSelectedCriteria((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scoreResult = useMemo(
    () => calculateProspectScore(selectedCriteria),
    [selectedCriteria]
  );

  const ringRadius = 54;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (scoreResult.score / scoreResult.maxScore) * ringCircumference;

  const badgeStyles =
    scoreResult.score >= 8
      ? 'border-[#059669]/30 bg-[#ECFDF5] text-[#059669]'
      : scoreResult.score >= 5
      ? 'border-[#D97706]/30 bg-[#FEF3C7] text-[#D97706]'
      : 'border-[#DC2626]/30 bg-[#FEE2E2] text-[#B91C1C]';

  const ringStroke =
    scoreResult.score >= 8
      ? '#059669'
      : scoreResult.score >= 5
      ? '#D97706'
      : '#DC2626';

  return (
    <>
      {/* 5. Part 3 — Final Niche Prioritisation Matrix */}
      <section
        id="prioritisation-matrix"
        className="border-t border-[#E9E4F0] px-4 py-16 sm:px-6 sm:py-24 overflow-x-hidden"
      >
        <div className="mx-auto max-w-6xl min-w-0 space-y-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6D28D9] uppercase">
                05. Part 3 — Final Niche Prioritisation Matrix
              </p>
              <h2 className="font-display mt-2 text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#1A102B]">
                All 10 Target Niches Ranked by Priority &amp; Budget Fit
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Filter Pills */}
              <div className="inline-flex rounded-xl border border-[#E9E4F0] bg-white p-1 plum-card-shadow">
                {(['All', 'Primary', 'Secondary'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setTierFilter(tab)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                      tierFilter === tab
                        ? 'bg-[#6D28D9] text-white'
                        : 'text-[#5B526B] hover:text-[#1A102B]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleExportMatrix}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E9E4F0] bg-white px-4 py-2 text-xs font-semibold text-[#1A102B] hover:border-[#6D28D9] hover:text-[#6D28D9] whitespace-nowrap shrink-0 plum-card-shadow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                <Download className="h-3.5 w-3.5 text-[#6D28D9]" aria-hidden="true" />
                {matrixExported ? 'Matrix PNG Downloaded' : 'Export Matrix PNG'}
              </button>
            </div>
          </div>

          <div className="w-full max-w-full overflow-x-auto rounded-2xl border border-[#E9E4F0] bg-white plum-card-shadow">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E9E4F0] bg-[#F3EFF8] text-xs uppercase tracking-wider text-[#5B526B]">
                <tr>
                  <th className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => handleSort('priority')}
                      className="inline-flex items-center gap-1.5 font-semibold hover:text-[#1A102B]"
                    >
                      Priority
                      <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => handleSort('industry')}
                      className="inline-flex items-center gap-1.5 font-semibold hover:text-[#1A102B]"
                    >
                      Industry
                      <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="px-5 py-3.5 font-semibold">Tier</th>
                  <th className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => handleSort('websiteRequirement')}
                      className="inline-flex items-center gap-1.5 font-semibold hover:text-[#1A102B]"
                    >
                      Website Requirement
                      <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => handleSort('budgetPotential')}
                      className="inline-flex items-center gap-1.5 font-semibold hover:text-[#1A102B]"
                    >
                      Estimated Budget Potential
                      <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E4F0]">
                {visibleRows.map((row) => (
                  <tr key={row.priority} className="hover:bg-[#FAF9FC] transition-colors">
                    <td className="px-5 py-3.5 font-mono-tabular font-bold text-[#D97706]">
                      #{row.priority}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#1A102B]">{row.industry}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${
                          row.tier === 'Primary'
                            ? 'bg-[#6D28D9]/10 text-[#6D28D9]'
                            : 'border border-[#E9E4F0] bg-[#FAF9FC] text-[#5B526B]'
                        }`}
                      >
                        {row.tier}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-block rounded-md text-xs font-semibold ${
                          row.websiteRequirement === 'Very High'
                            ? 'bg-[#FEF3C7] px-2 py-0.5 text-[#D97706]'
                            : 'text-[#1A102B]'
                        }`}
                      >
                        {row.websiteRequirement}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-block rounded-md text-xs font-semibold ${
                          row.budgetPotential === 'High'
                            ? 'bg-[#FEF3C7] px-2 py-0.5 text-[#D97706]'
                            : row.budgetPotential === 'Medium–High'
                            ? 'bg-[#ECFDF5] px-2 py-0.5 text-[#059669]'
                            : 'text-[#5B526B]'
                        }`}
                      >
                        {row.budgetPotential}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[#5B526B] italic">{MATRIX_BUDGET_NOTE}</p>
        </div>
      </section>

      {/* 6. Part 4 — Client Identification & Interactive Prospect Scoring Calculator */}
      <section
        id="client-scoring"
        className="border-t border-[#E9E4F0] px-4 py-16 sm:px-6 sm:py-24 overflow-x-hidden"
      >
        <div className="mx-auto max-w-6xl min-w-0 space-y-10">
          <p className="text-xs font-semibold tracking-wider text-[#6D28D9] uppercase">
            06. Part 4 — Client Identification &amp; Prospect Scoring
          </p>

          {/* Ideal Client Indicators Table */}
          <div className="rounded-2xl border border-[#E9E4F0] bg-white plum-card-shadow overflow-hidden">
            <div className="border-b border-[#E9E4F0] px-6 py-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[#1A102B]">
                Ideal Client Indicators (9 Qualification Signals)
              </h3>
              <span className="rounded-md bg-[#FEF3C7] px-2.5 py-1 text-xs font-medium text-[#D97706]">
                Note: Instagram follower count is an additional indicator, not a requirement.
              </span>
            </div>
            <div className="w-full max-w-full overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F3EFF8] text-xs uppercase tracking-wider text-[#5B526B]">
                  <tr>
                    <th className="px-5 py-3 font-semibold">#</th>
                    <th className="px-5 py-3 font-semibold">Field Observation</th>
                    <th className="px-5 py-3 font-semibold">Commercial Opportunity for NafX</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9E4F0]">
                  {IDEAL_CLIENT_INDICATORS.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-[#FAF9FC] transition-colors">
                      <td className="px-5 py-3 font-mono-tabular text-xs font-semibold text-[#6D28D9]">
                        0{idx + 1}
                      </td>
                      <td className="px-5 py-3 font-medium text-[#1A102B]">{item.observation}</td>
                      <td className="px-5 py-3 text-[#5B526B]">{item.businessOpportunity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Prospect Scoring Calculator (Out of 10) */}
          <div className="rounded-2xl border border-[#E9E4F0] bg-white plum-card-shadow p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#E9E4F0] pb-5">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1A102B]">
                  Interactive Prospect Scoring Calculator (Out of 10)
                </h3>
                <p className="mt-1 text-sm text-[#5B526B]">
                  Toggle live criteria during tomorrow&apos;s meeting to test lead qualification tiers.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCriteria(PROSPECT_CRITERIA.map((c) => c.id))}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E9E4F0] bg-[#FAF9FC] px-3 py-1.5 text-xs font-medium text-[#1A102B] hover:border-[#6D28D9] hover:text-[#6D28D9] whitespace-nowrap shrink-0 transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#6D28D9]" aria-hidden="true" />
                  Select All (10/10)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCriteria([])}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E9E4F0] bg-[#FAF9FC] px-3 py-1.5 text-xs font-medium text-[#5B526B] hover:border-[#6D28D9] hover:text-[#1A102B] whitespace-nowrap shrink-0 transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
              {/* Toggleable Checkboxes */}
              <div className="lg:col-span-7 space-y-3">
                {PROSPECT_CRITERIA.map((criterion) => {
                  const checked = selectedCriteria.includes(criterion.id);
                  return (
                    <label
                      key={criterion.id}
                      className={`flex items-start justify-between gap-4 rounded-xl border p-4 cursor-pointer transition-colors ${
                        checked
                          ? 'border-[#6D28D9]/50 bg-[#6D28D9]/[0.06]'
                          : 'border-[#E9E4F0] bg-[#FAF9FC] hover:border-[#6D28D9]/35'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCriterion(criterion.id)}
                          className="mt-1 h-4 w-4 rounded border-[#E9E4F0] accent-[#6D28D9] focus:ring-[#6D28D9]"
                        />
                        <div>
                          <span className="text-sm font-semibold text-[#1A102B]">
                            {criterion.label}
                          </span>
                          <p className="mt-0.5 text-xs text-[#5B526B]">{criterion.rationale}</p>
                        </div>
                      </div>
                      <span className="font-mono-tabular shrink-0 rounded-md border border-[#D97706]/30 bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-semibold text-[#D97706]">
                        +{criterion.points}
                      </span>
                    </label>
                  );
                })}
              </div>

              {/* Animated Score Ring & Classification */}
              <div className="lg:col-span-5 rounded-2xl border border-[#E9E4F0] bg-[#FAF9FC] p-6 sm:p-8 flex flex-col items-center text-center">
                <div className="relative h-36 w-36 flex items-center justify-center">
                  <svg className="h-36 w-36 -rotate-90" viewBox="0 0 128 128" aria-hidden="true">
                    <circle
                      cx="64"
                      cy="64"
                      r={ringRadius}
                      stroke="#E9E4F0"
                      strokeWidth="10"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r={ringRadius}
                      stroke={ringStroke}
                      strokeWidth="10"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                      className="transition-all duration-300"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span
                      data-testid="prospect-score-value"
                      className="font-mono-tabular text-3xl font-bold text-[#1A102B]"
                    >
                      {scoreResult.score}
                      <span className="text-base text-[#5B526B]">/{scoreResult.maxScore}</span>
                    </span>
                  </div>
                </div>

                <div
                  data-testid="prospect-classification"
                  className={`mt-5 rounded-lg border px-4 py-1.5 text-sm font-semibold ${badgeStyles}`}
                >
                  {scoreResult.rangeLabel} · {scoreResult.classification}
                </div>

                <p className="mt-4 text-sm text-[#5B526B] leading-relaxed">
                  {scoreResult.recommendation}
                </p>

                {/* Classification Legend */}
                <div className="mt-6 w-full border-t border-[#E9E4F0] pt-4 space-y-1.5 text-xs text-left font-medium">
                  <div className="flex items-center justify-between text-[#059669]">
                    <span>8–10</span>
                    <span>High-priority prospect</span>
                  </div>
                  <div className="flex items-center justify-between text-[#D97706]">
                    <span>5–7</span>
                    <span>Medium-priority prospect</span>
                  </div>
                  <div className="flex items-center justify-between text-[#B91C1C]">
                    <span>0–4</span>
                    <span>Low-priority prospect</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
