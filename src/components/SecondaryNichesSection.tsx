import React, { useEffect, useState } from 'react';
import { Eye, X } from 'lucide-react';
import { SECONDARY_NICHES, type SecondaryNiche } from '../data/presentationData';
import { SampleWebsiteFrame } from './SampleWebsiteFrame';
import { SecondarySampleWebsite } from './SecondarySampleWebsites';

export const SecondaryNichesSection: React.FC = () => {
  const [previewNiche, setPreviewNiche] = useState<SecondaryNiche | null>(null);

  useEffect(() => {
    if (!previewNiche) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewNiche(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewNiche]);

  return (
    <section
      id="secondary-niches"
      className="border-t border-[#E9E4F0] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#6D28D9] uppercase">
              04. Part 2 — Secondary Target Niches
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#1A102B]">
              High-Ticket Expansion Verticals &amp; Interactive Demos
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5B526B]">
            Click &ldquo;Preview Sample Website&rdquo; on any card to test the live client deliverable
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SECONDARY_NICHES.map((niche) => (
            <article
              key={niche.id}
              className="rounded-2xl border border-[#E9E4F0] bg-white plum-card-shadow p-6 flex flex-col justify-between transition-all hover:border-[#6D28D9]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular text-xs font-semibold text-[#6D28D9]">
                    Niche {niche.index}
                  </span>
                  <span className="rounded-md border border-[#D97706]/30 bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-semibold text-[#D97706]">
                    {niche.potentialPurchase}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-xl font-bold text-[#1A102B]">{niche.title}</h3>

                <p className="mt-2 text-xs text-[#5B526B]">
                  {niche.targetBusinesses.join(' · ')}
                </p>

                <div className="mt-5 border-t border-[#E9E4F0] pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D97706]">
                    Website Opportunities
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#1A102B]">
                    {niche.websiteOpportunities.map((opp) => (
                      <li key={opp} className="flex items-start gap-2">
                        <span className="text-[#6D28D9] font-semibold" aria-hidden="true">›</span>
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E9E4F0]">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
                    Business Benefit
                  </p>
                  <p className="mt-1 text-xs text-[#5B526B] leading-relaxed">{niche.businessBenefit}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPreviewNiche(niche)}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#6D28D9]/35 bg-[#6D28D9]/10 px-4 py-2.5 text-xs font-semibold text-[#6D28D9] transition-colors hover:bg-[#6D28D9] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                Preview Sample Website
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Modal for Secondary Sample Websites */}
      {previewNiche && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="secondary-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1035]/65 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
        >
          <div className="relative w-full max-w-5xl rounded-2xl border border-[#E9E4F0] bg-[#FAF9FC] shadow-2xl overflow-hidden my-auto">
            <div className="flex items-center justify-between border-b border-[#E9E4F0] px-5 py-4 bg-white">
              <div>
                <p className="text-xs font-semibold text-[#6D28D9] uppercase tracking-wider">
                  Secondary Niche {previewNiche.index} Sample Deliverable
                </p>
                <h3 id="secondary-modal-title" className="font-display text-lg font-bold text-[#1A102B]">
                  {previewNiche.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewNiche(null)}
                aria-label="Close sample website preview"
                className="rounded-lg border border-[#E9E4F0] bg-[#FAF9FC] p-2 text-[#5B526B] hover:text-[#1A102B] hover:border-[#6D28D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-5 max-h-[82vh] overflow-y-auto">
              <SampleWebsiteFrame url={previewNiche.demoUrl} businessName={previewNiche.title}>
                {(viewport) => (
                  <SecondarySampleWebsite nicheId={previewNiche.id} viewport={viewport} />
                )}
              </SampleWebsiteFrame>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
