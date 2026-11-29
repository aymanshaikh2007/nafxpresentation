import React, { useState } from 'react';
import { Monitor, Smartphone, Lock } from 'lucide-react';

interface SampleWebsiteFrameProps {
  url: string;
  businessName: string;
  children: (viewport: 'desktop' | 'mobile') => React.ReactNode;
}

export const SampleWebsiteFrame: React.FC<SampleWebsiteFrameProps> = ({
  url,
  businessName,
  children,
}) => {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="rounded-xl border border-[#E9E4F0] bg-[#FAF9FC] overflow-hidden plum-card-shadow">
      {/* Browser chrome top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9E4F0] bg-[#FFFFFF] px-4 py-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E9E4F0]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E9E4F0]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E9E4F0]" />
          </div>
          <div className="flex items-center gap-2 rounded-md border border-[#E9E4F0] bg-[#FAF9FC] px-2.5 py-1 text-xs text-[#1A102B] truncate max-w-[165px] sm:max-w-sm">
            <Lock className="h-3 w-3 shrink-0 text-[#059669]" aria-hidden="true" />
            <span className="truncate font-mono-tabular">{url}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-xs font-medium text-[#5B526B]">
            Demo Preview · {businessName}
          </span>
          <div className="flex items-center gap-1 rounded-lg border border-[#E9E4F0] bg-[#FAF9FC] p-1">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              aria-label={`Switch ${businessName} preview to Desktop view`}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                viewport === 'desktop'
                  ? 'bg-[#6D28D9] text-white'
                  : 'text-[#5B526B] hover:text-[#1A102B]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              aria-label={`Switch ${businessName} preview to Mobile view`}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                viewport === 'mobile'
                  ? 'bg-[#6D28D9] text-white'
                  : 'text-[#5B526B] hover:text-[#1A102B]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              Mobile
            </button>
          </div>
        </div>
      </div>

      {/* Demo notice strip */}
      <div className="border-b border-[#E9E4F0] bg-[#ECFDF5] px-4 py-1.5 text-[11px] text-[#059669] flex items-center justify-between gap-2 font-medium">
        <span>Interactive Client Deliverable Mockup — Fictional brand &amp; placeholder copy</span>
        <span className="font-mono-tabular text-[#5B526B]">
          {viewport === 'desktop' ? '1200px Desktop Frame' : '390px Mobile Frame'}
        </span>
      </div>

      {/* Viewport container */}
      <div className="bg-[#F3EFF8] p-3 sm:p-5 flex justify-center">
        <div
          className={`w-full transition-all duration-200 rounded-lg border border-[#E9E4F0] overflow-hidden bg-white text-[#1A102B] plum-card-shadow ${
            viewport === 'mobile' ? 'max-w-[390px]' : 'max-w-full'
          }`}
        >
          {children(viewport)}
        </div>
      </div>
    </div>
  );
};
