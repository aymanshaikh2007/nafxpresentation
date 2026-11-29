import { jsPDF } from 'jspdf';
import {
  BUSINESS_OUTCOMES,
  CATEGORY_ADOPTION_DATA,
  CORE_STRATEGY_QUOTE,
  IDEAL_CLIENT_INDICATORS,
  INITIAL_MEETING_DECISIONS,
  MARKET_DISCLAIMER,
  MARKET_OPPORTUNITY_STATS,
  MATRIX_BUDGET_NOTE,
  PRIMARY_NICHES,
  PRIORITISATION_MATRIX,
  RESEARCH_LIMITATIONS_NOTE,
  RESEARCH_REFERENCES,
  SECONDARY_NICHES,
  TARGET_GAPS,
  type MeetingDecision,
} from '../data/presentationData';
import {
  calculateProspectScore,
  formatIndianNumber,
  PROSPECT_CRITERIA,
  type ProspectScoreResult,
} from './presentationLogic';

export type PdfSectionId =
  | 'intro'
  | 'executive-summary'
  | 'market-opportunity'
  | 'primary-niches'
  | 'secondary-niches'
  | 'prioritisation-matrix'
  | 'client-scoring'
  | 'meeting-decisions';

export interface PdfSectionMeta {
  id: PdfSectionId;
  number: string;
  title: string;
  description: string;
}

export const PDF_SECTIONS: PdfSectionMeta[] = [
  {
    id: 'intro',
    number: '00',
    title: 'Cover Slide — NafX Meeting Presentation',
    description: 'Deep Royal Plum briefing cover with 2026 scope summary.',
  },
  {
    id: 'executive-summary',
    number: '01',
    title: 'Executive Summary',
    description: 'Core revenue-first thesis and 6 direct business outcomes.',
  },
  {
    id: 'market-opportunity',
    number: '02',
    title: 'Market Opportunity in India',
    description: 'Sunaam Research 2026 metrics, category bar chart & 5 target gaps.',
  },
  {
    id: 'primary-niches',
    number: '03',
    title: 'Primary Target Niches (All 5)',
    description: 'Dedicated formatted slide per niche with stats, services & pitch.',
  },
  {
    id: 'secondary-niches',
    number: '04',
    title: 'Secondary Target Niches (6–10)',
    description: 'High-ticket expansion verticals & business benefit matrix.',
  },
  {
    id: 'prioritisation-matrix',
    number: '05',
    title: 'Final Niche Prioritisation Matrix',
    description: 'Ranked table of all 10 target industries with budget fit.',
  },
  {
    id: 'client-scoring',
    number: '06',
    title: 'Client Identification & Prospect Scoring',
    description: '9 Ideal Client Indicators and live 0–10 qualification scorecard.',
  },
  {
    id: 'meeting-decisions',
    number: '07',
    title: 'Meeting Decisions & Research References',
    description: 'Decisions 1–7 (with live statuses/notes) and cited industry sources.',
  },
];

export interface PdfExportOptions {
  sectionIds: PdfSectionId[];
  prospectScore?: ProspectScoreResult;
  selectedCriteriaIds?: string[];
  decisions?: MeetingDecision[];
  includeLiveState?: boolean;
}

type RGB = [number, number, number];

const COLORS = {
  royalPlum: [30, 16, 53] as RGB,
  snowWhite: [250, 249, 252] as RGB,
  pureWhite: [255, 255, 255] as RGB,
  lavenderBorder: [233, 228, 240] as RGB,
  softSurface: [243, 239, 248] as RGB,
  plumBlack: [26, 16, 43] as RGB,
  plumGrey: [91, 82, 107] as RGB,
  lavenderText: [196, 181, 253] as RGB,
  richViolet: [109, 40, 217] as RGB,
  heroViolet: [124, 58, 237] as RGB,
  warmGold: [217, 119, 6] as RGB,
  softGoldTint: [254, 243, 199] as RGB,
  emerald: [5, 150, 105] as RGB,
  softMint: [236, 253, 245] as RGB,
};

/**
 * Normalises symbols outside jsPDF standard WinAnsi encoding (e.g. INR sign, em-dashes, curly quotes)
 * so offline PDF text stays clean and legible across all viewers.
 */
export function sanitizePdfText(input: string): string {
  return input
    .replace(/₹/g, 'INR ')
    .replace(/★/g, '*')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[—–]/g, '-')
    .replace(/·/g, ' | ')
    .replace(/›/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function setFill(doc: jsPDF, rgb: RGB) {
  doc.setFillColor(rgb[0], rgb[1], rgb[2]);
}

function setStroke(doc: jsPDF, rgb: RGB) {
  doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
}

function setText(doc: jsPDF, rgb: RGB) {
  doc.setTextColor(rgb[0], rgb[1], rgb[2]);
}

function drawCard(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: RGB = COLORS.pureWhite,
  border: RGB = COLORS.lavenderBorder,
  radius = 3
) {
  setFill(doc, fill);
  setStroke(doc, border);
  doc.setLineWidth(0.35);
  doc.roundedRect(x, y, w, h, radius, radius, 'FD');
}

function drawBadge(
  doc: jsPDF,
  x: number,
  y: number,
  label: string,
  fill: RGB,
  textColor: RGB,
  borderColor?: RGB
): number {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  const textW = doc.getTextWidth(sanitizePdfText(label));
  const w = textW + 7;
  const h = 5.8;
  setFill(doc, fill);
  setStroke(doc, borderColor ?? fill);
  doc.setLineWidth(0.25);
  doc.roundedRect(x, y, w, h, 1.5, 1.5, 'FD');
  setText(doc, textColor);
  doc.text(sanitizePdfText(label), x + 3.5, y + 4);
  return w;
}

function addSlideShell(doc: jsPDF, kicker: string, title: string, subtitle?: string): number {
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 16;

  // Snow white background
  setFill(doc, COLORS.snowWhite);
  doc.rect(0, 0, pageW, doc.internal.pageSize.getHeight(), 'F');

  // Top accent hairline
  setFill(doc, COLORS.richViolet);
  doc.rect(0, 0, pageW, 1.4, 'F');

  // Top running header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  setText(doc, COLORS.richViolet);
  doc.text(sanitizePdfText(kicker.toUpperCase()), margin, 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  setText(doc, COLORS.plumGrey);
  doc.text('NafX Strategy Briefing 2026', pageW - margin, 13, { align: 'right' });

  // Main slide title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  setText(doc, COLORS.plumBlack);
  doc.text(sanitizePdfText(title), margin, 21.5);

  let nextY = 26;
  if (subtitle) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    setText(doc, COLORS.plumGrey);
    doc.text(sanitizePdfText(subtitle), margin, 27);
    nextY = 32;
  }

  // Divider
  setStroke(doc, COLORS.lavenderBorder);
  doc.setLineWidth(0.35);
  doc.line(margin, nextY, pageW - margin, nextY);

  return nextY + 5;
}

function renderCoverSlide(doc: jsPDF) {
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 22;

  // Deep Royal Plum full background
  setFill(doc, COLORS.royalPlum);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Top accent bar in Warm Gold
  setFill(doc, COLORS.warmGold);
  doc.rect(0, 0, pageW, 2.5, 'F');

  // Kicker
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  setText(doc, COLORS.lavenderText);
  doc.text('INTERNAL STRATEGY BRIEFING  |  2026', margin, 42);

  // Main Hero Headline
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(34);
  setText(doc, COLORS.pureWhite);
  doc.text('NafX Meeting Presentation', margin, 60);

  // Subtitle
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  setText(doc, COLORS.lavenderText);
  const subLines = doc.splitTextToSize(
    'Website Development Market Research 2026 - Market Opportunity, Niche Selection & Client Acquisition Strategy',
    pageW - margin * 2
  );
  doc.text(subLines, margin, 74);

  // Three summary metric cards on cover
  const cards = [
    { label: 'CORE VERTICALS', value: '5 Primary Niches', highlight: false },
    { label: 'EXPANSION TIER', value: '5 Secondary Niches', highlight: false },
    { label: 'OUTREACH SPRINT', value: '200-Prospect 30-Day Test', highlight: true },
  ];

  const cardY = 104;
  const gap = 8;
  const cardW = (pageW - margin * 2 - gap * 2) / 3;
  cards.forEach((card, i) => {
    const cx = margin + i * (cardW + gap);
    if (card.highlight) {
      drawCard(doc, cx, cardY, cardW, 28, COLORS.softGoldTint, COLORS.warmGold, 3);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      setText(doc, COLORS.warmGold);
      doc.text(card.label, cx + 6, cardY + 9);
      doc.setFontSize(12);
      setText(doc, COLORS.plumBlack);
      doc.text(card.value, cx + 6, cardY + 19);
    } else {
      drawCard(doc, cx, cardY, cardW, 28, [44, 26, 77], [109, 40, 217], 3);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      setText(doc, COLORS.lavenderText);
      doc.text(card.label, cx + 6, cardY + 9);
      doc.setFontSize(12);
      setText(doc, COLORS.pureWhite);
      doc.text(card.value, cx + 6, cardY + 19);
    }
  });

  // Cover thesis box
  drawCard(doc, margin, 146, pageW - margin * 2, 34, [44, 26, 77], [124, 58, 237], 3);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  setText(doc, COLORS.warmGold);
  doc.text('EXECUTIVE THESIS', margin + 7, 155);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  setText(doc, COLORS.pureWhite);
  const quoteLines = doc.splitTextToSize(sanitizePdfText(`"${CORE_STRATEGY_QUOTE}"`), pageW - margin * 2 - 14);
  doc.text(quoteLines, margin + 7, 163);
}

function renderExecutiveSummarySlide(doc: jsPDF) {
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 16;
  let y = addSlideShell(
    doc,
    '01. Executive Summary',
    'Revenue-First Niche Selection',
    '5 Primary Niches | 5 Secondary Niches | 30-Day Campaign (200 Prospects)'
  );

  // Core strategy banner
  drawCard(doc, margin, y, pageW - margin * 2, 26, COLORS.pureWhite, COLORS.warmGold, 3);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  setText(doc, COLORS.warmGold);
  doc.text('CORE STRATEGIC THESIS', margin + 6, y + 7);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  setText(doc, COLORS.plumBlack);
  const quoteLines = doc.splitTextToSize(sanitizePdfText(`"${CORE_STRATEGY_QUOTE}"`), pageW - margin * 2 - 12);
  doc.text(quoteLines, margin + 6, y + 14.5);

  y += 33;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  setText(doc, COLORS.plumBlack);
  doc.text('Six Direct Business Outcomes a Professional Website Drives', margin, y);
  y += 5;

  const cols = 3;
  const gap = 6;
  const cardW = (pageW - margin * 2 - gap * (cols - 1)) / cols;
  const cardH = 48;

  BUSINESS_OUTCOMES.forEach((outcome, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const cx = margin + col * (cardW + gap);
    const cy = y + row * (cardH + gap);

    drawCard(doc, cx, cy, cardW, cardH, COLORS.pureWhite, COLORS.lavenderBorder, 3);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    setText(doc, COLORS.richViolet);
    doc.text(`OUTCOME ${outcome.number}`, cx + 5, cy + 8);

    doc.setFontSize(10.5);
    setText(doc, COLORS.plumBlack);
    const titleLines = doc.splitTextToSize(sanitizePdfText(outcome.title), cardW - 10);
    doc.text(titleLines, cx + 5, cy + 15);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    setText(doc, COLORS.plumGrey);
    const mechLines = doc.splitTextToSize(sanitizePdfText(outcome.mechanism), cardW - 10);
    doc.text(mechLines, cx + 5, cy + 25);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    setText(doc, COLORS.emerald);
    const impLines = doc.splitTextToSize(sanitizePdfText(outcome.impact), cardW - 10);
    doc.text(impLines, cx + 5, cy + 39);
  });
}

function renderMarketOpportunitySlide(doc: jsPDF) {
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 16;
  let y = addSlideShell(
    doc,
    '02. Market Opportunity in India',
    'Scale of the Uncaptured Local Digital Market',
    'Source: Sunaam Research - The State of Local Business in India 2026'
  );

  // 4 Stat cards
  const gap = 5;
  const statW = (pageW - margin * 2 - gap * 3) / 4;
  MARKET_OPPORTUNITY_STATS.forEach((stat, i) => {
    const sx = margin + i * (statW + gap);
    drawCard(doc, sx, y, statW, 27, COLORS.pureWhite, COLORS.lavenderBorder, 3);
    const formatted =
      (stat.prefix ?? '') +
      (stat.displayFormatter === 'indian'
        ? formatIndianNumber(stat.rawTarget)
        : stat.rawTarget.toLocaleString('en-US')) +
      (stat.suffix ?? '');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    setText(doc, COLORS.plumBlack);
    doc.text(sanitizePdfText(formatted), sx + 5, y + 10);

    doc.setFontSize(8);
    setText(doc, COLORS.richViolet);
    const labelLines = doc.splitTextToSize(sanitizePdfText(stat.label), statW - 10);
    doc.text(labelLines.slice(0, 2), sx + 5, y + 16);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    setText(doc, COLORS.plumGrey);
    doc.text(sanitizePdfText(stat.context), sx + 5, y + 24, { maxWidth: statW - 10 });
  });

  y += 31;

  // Disclaimer banner
  drawCard(doc, margin, y, pageW - margin * 2, 11, COLORS.softGoldTint, COLORS.warmGold, 2);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  setText(doc, COLORS.warmGold);
  doc.text(sanitizePdfText(MARKET_DISCLAIMER), margin + 4, y + 6.8, {
    maxWidth: pageW - margin * 2 - 8,
  });

  y += 15;

  // Left: Category Bar Chart card | Right: 5 Target Gaps card
  const leftW = 152;
  const rightW = pageW - margin * 2 - leftW - 6;
  const panelH = 110;

  drawCard(doc, margin, y, leftW, panelH, COLORS.pureWhite, COLORS.lavenderBorder, 3);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  setText(doc, COLORS.plumBlack);
  doc.text('Businesses Listing a Website (Online Footprint)', margin + 6, y + 8.5);

  CATEGORY_ADOPTION_DATA.forEach((cat, idx) => {
    const ry = y + 16 + idx * 18;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    setText(doc, COLORS.plumBlack);
    doc.text(sanitizePdfText(cat.category), margin + 6, ry + 3);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    setText(doc, COLORS.emerald);
    doc.text(`${cat.percentage.toFixed(1)}%`, margin + leftW - 6, ry + 3, { align: 'right' });

    // Bar track
    const barW = leftW - 12;
    setFill(doc, COLORS.softSurface);
    doc.roundedRect(margin + 6, ry + 5.2, barW, 4.2, 1.5, 1.5, 'F');

    // Fill bar
    setFill(doc, COLORS.richViolet);
    doc.roundedRect(margin + 6, ry + 5.2, Math.max(4, (cat.percentage / 100) * barW), 4.2, 1.5, 1.5, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    setText(doc, COLORS.plumGrey);
    doc.text(sanitizePdfText(cat.phoneListedNote), margin + 6, ry + 13.5, { maxWidth: barW });
  });

  // Right card: 5 Target Gaps
  const rx = margin + leftW + 6;
  drawCard(doc, rx, y, rightW, panelH, COLORS.pureWhite, COLORS.lavenderBorder, 3);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  setText(doc, COLORS.plumBlack);
  doc.text('Five High-Intent Conversion Gaps', rx + 6, y + 8.5);

  TARGET_GAPS.forEach((gapItem, idx) => {
    const gy = y + 16 + idx * 18;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    setText(doc, COLORS.richViolet);
    doc.text(`0${idx + 1}. ${sanitizePdfText(gapItem.title)}`, rx + 6, gy + 3, {
      maxWidth: rightW - 12,
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    setText(doc, COLORS.plumGrey);
    doc.text(sanitizePdfText(gapItem.nafxAngle), rx + 6, gy + 8.5, {
      maxWidth: rightW - 12,
    });

    if (idx < TARGET_GAPS.length - 1) {
      setStroke(doc, COLORS.lavenderBorder);
      doc.setLineWidth(0.2);
      doc.line(rx + 6, gy + 14.5, rx + rightW - 6, gy + 14.5);
    }
  });
}

function renderPrimaryNichesSlides(doc: jsPDF, startOnCurrentPage: boolean) {
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 16;

  PRIMARY_NICHES.forEach((niche, idx) => {
    if (idx > 0 || !startOnCurrentPage) {
      doc.addPage('a4', 'landscape');
    }

    let y = addSlideShell(
      doc,
      `03. Part 1 - Primary Target Niche ${niche.index} of 05`,
      niche.title,
      `Demo Prototype URL: ${niche.demoUrl}  |  Potential Purchase: ${niche.potentialPurchase}`
    );

    const badgeFill =
      niche.potentialPurchase === 'VERY HIGH' ? COLORS.softMint : COLORS.softGoldTint;
    const badgeText = niche.potentialPurchase === 'VERY HIGH' ? COLORS.emerald : COLORS.warmGold;
    drawBadge(
      doc,
      margin,
      y - 1,
      `POTENTIAL PURCHASE: ${niche.potentialPurchase}`,
      badgeFill,
      badgeText,
      badgeText
    );
    y += 8;

    // Two-column split
    const leftW = 112;
    const rightW = pageW - margin * 2 - leftW - 6;

    // Left column: Target businesses + Why attractive + Market insight stats
    drawCard(doc, margin, y, leftW, 134, COLORS.pureWhite, COLORS.lavenderBorder, 3);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    setText(doc, COLORS.richViolet);
    doc.text('TARGET BUSINESSES', margin + 5, y + 7.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    setText(doc, COLORS.plumBlack);
    let ly = y + 13;
    niche.targetBusinesses.forEach((biz) => {
      doc.text(`> ${sanitizePdfText(biz)}`, margin + 5, ly);
      ly += 5;
    });

    ly += 3;
    setStroke(doc, COLORS.lavenderBorder);
    doc.line(margin + 5, ly, margin + leftW - 5, ly);
    ly += 5.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    setText(doc, COLORS.emerald);
    doc.text('WHY THIS NICHE IS ATTRACTIVE', margin + 5, ly);
    ly += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    setText(doc, COLORS.plumGrey);
    const attrLines = doc.splitTextToSize(sanitizePdfText(niche.whyAttractive), leftW - 10);
    doc.text(attrLines, margin + 5, ly);
    ly += attrLines.length * 4.2 + 4;

    setStroke(doc, COLORS.lavenderBorder);
    doc.line(margin + 5, ly, margin + leftW - 5, ly);
    ly += 5.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    setText(doc, COLORS.warmGold);
    doc.text('MARKET RESEARCH INSIGHT', margin + 5, ly);
    ly += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    setText(doc, COLORS.plumGrey);
    doc.text(sanitizePdfText(niche.marketInsightSource), margin + 5, ly, { maxWidth: leftW - 10 });
    ly += 6;

    niche.marketInsightStats.forEach((st) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      setText(doc, COLORS.plumBlack);
      doc.text(sanitizePdfText(st.value), margin + 5, ly);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.4);
      setText(doc, COLORS.plumGrey);
      doc.text(sanitizePdfText(st.label), margin + 28, ly, { maxWidth: leftW - 33 });
      ly += 6.5;
    });

    // Right column: Why they need websites + Services table + Sales pitch
    const rx = margin + leftW + 6;
    drawCard(doc, rx, y, rightW, 25, COLORS.pureWhite, COLORS.lavenderBorder, 3);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    setText(doc, COLORS.richViolet);
    doc.text('WHY THEY NEED WEBSITES', rx + 5, y + 6.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    setText(doc, COLORS.plumBlack);
    const needLines = doc.splitTextToSize(sanitizePdfText(niche.whyTheyNeedWebsites), rightW - 10);
    doc.text(needLines, rx + 5, y + 12.5);

    // Services & Benefits table
    const ty = y + 29;
    const tableH = 74;
    drawCard(doc, rx, ty, rightW, tableH, COLORS.pureWhite, COLORS.lavenderBorder, 3);
    setFill(doc, COLORS.softSurface);
    doc.rect(rx + 0.5, ty + 0.5, rightW - 1, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    setText(doc, COLORS.plumGrey);
    doc.text('WEBSITE SERVICE / FEATURE', rx + 5, ty + 5.8);
    doc.text('DIRECT BUSINESS BENEFIT', rx + 54, ty + 5.8);

    niche.servicesBenefits.slice(0, 7).forEach((row, rIdx) => {
      const rowY = ty + 14 + rIdx * 8.4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      setText(doc, COLORS.plumBlack);
      doc.text(sanitizePdfText(row.service), rx + 5, rowY, { maxWidth: 46 });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      setText(doc, COLORS.plumGrey);
      doc.text(sanitizePdfText(row.benefit), rx + 54, rowY, { maxWidth: rightW - 59 });

      if (rIdx < Math.min(niche.servicesBenefits.length, 7) - 1) {
        setStroke(doc, COLORS.lavenderBorder);
        doc.setLineWidth(0.2);
        doc.line(rx + 4, rowY + 2.5, rx + rightW - 4, rowY + 2.5);
      }
    });

    // Sales Approach Callout
    const sy = ty + tableH + 4;
    drawCard(doc, rx, sy, rightW, 27, COLORS.softGoldTint, COLORS.warmGold, 3);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    setText(doc, COLORS.warmGold);
    doc.text('RECOMMENDED SALES APPROACH', rx + 5, sy + 6.5);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.8);
    setText(doc, COLORS.plumBlack);
    const pitchLines = doc.splitTextToSize(sanitizePdfText(`"${niche.salesApproach}"`), rightW - 10);
    doc.text(pitchLines, rx + 5, sy + 13);
  });
}

function renderSecondaryNichesSlide(doc: jsPDF) {
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 16;
  const y = addSlideShell(
    doc,
    '04. Part 2 - Secondary Target Niches',
    'High-Ticket Expansion Verticals (Niches 06-10)',
    'Strategic phase-two targets with high lifetime project retainers and custom functionality'
  );

  const gap = 5;
  const cardW = (pageW - margin * 2 - gap * 2) / 3;
  const cardH = 69;

  SECONDARY_NICHES.forEach((niche, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const cx = margin + col * (cardW + gap);
    const cy = y + row * (cardH + gap);

    drawCard(doc, cx, cy, cardW, cardH, COLORS.pureWhite, COLORS.lavenderBorder, 3);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    setText(doc, COLORS.richViolet);
    doc.text(`NICHE ${niche.index}`, cx + 5, cy + 7.5);

    const isVeryHigh = niche.potentialPurchase === 'VERY HIGH';
    drawBadge(
      doc,
      cx + cardW - 28,
      cy + 3.2,
      niche.potentialPurchase,
      isVeryHigh ? COLORS.softMint : COLORS.softGoldTint,
      isVeryHigh ? COLORS.emerald : COLORS.warmGold
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    setText(doc, COLORS.plumBlack);
    doc.text(sanitizePdfText(niche.title), cx + 5, cy + 15.5, { maxWidth: cardW - 10 });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    setText(doc, COLORS.plumGrey);
    const bizLines = doc.splitTextToSize(sanitizePdfText(niche.targetBusinesses.join(' | ')), cardW - 10);
    doc.text(bizLines.slice(0, 2), cx + 5, cy + 21.5);

    let oy = cy + 31;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    setText(doc, COLORS.warmGold);
    doc.text('WEBSITE OPPORTUNITIES', cx + 5, oy);
    oy += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    setText(doc, COLORS.plumBlack);
    niche.websiteOpportunities.slice(0, 3).forEach((opp) => {
      doc.text(`> ${sanitizePdfText(opp)}`, cx + 5, oy, { maxWidth: cardW - 10 });
      oy += 5;
    });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    setText(doc, COLORS.emerald);
    const benLines = doc.splitTextToSize(sanitizePdfText(niche.businessBenefit), cardW - 10);
    doc.text(benLines.slice(0, 2), cx + 5, cy + 60.5);
  });
}

function renderMatrixSlide(doc: jsPDF) {
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 16;
  const y = addSlideShell(
    doc,
    '05. Part 3 - Final Niche Prioritisation Matrix',
    'All 10 Target Niches Ranked by Priority & Budget Fit',
    MATRIX_BUDGET_NOTE
  );

  const tableW = pageW - margin * 2;
  const tableH = 128;
  drawCard(doc, margin, y, tableW, tableH, COLORS.pureWhite, COLORS.lavenderBorder, 3);

  const cols = [margin + 6, margin + 28, margin + 135, margin + 175, margin + 225];
  setFill(doc, COLORS.softSurface);
  doc.rect(margin + 0.5, y + 0.5, tableW - 1, 10, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  setText(doc, COLORS.plumGrey);
  doc.text('PRIORITY', cols[0], y + 7);
  doc.text('INDUSTRY', cols[1], y + 7);
  doc.text('TIER', cols[2], y + 7);
  doc.text('WEBSITE REQUIREMENT', cols[3], y + 7);
  doc.text('BUDGET POTENTIAL', cols[4], y + 7);

  PRIORITISATION_MATRIX.forEach((row, idx) => {
    const ry = y + 18 + idx * 11;
    if (idx % 2 === 1) {
      setFill(doc, COLORS.snowWhite);
      doc.rect(margin + 1, ry - 5.5, tableW - 2, 10.5, 'F');
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    setText(doc, COLORS.warmGold);
    doc.text(`#${row.priority}`, cols[0], ry + 1);

    setText(doc, COLORS.plumBlack);
    doc.text(sanitizePdfText(row.industry), cols[1], ry + 1);

    doc.setFontSize(8.5);
    setText(doc, row.tier === 'Primary' ? COLORS.richViolet : COLORS.plumGrey);
    doc.text(row.tier, cols[2], ry + 1);

    setText(doc, row.websiteRequirement === 'Very High' ? COLORS.emerald : COLORS.plumBlack);
    doc.text(row.websiteRequirement, cols[3], ry + 1);

    setText(
      doc,
      row.budgetPotential === 'High'
        ? COLORS.warmGold
        : row.budgetPotential === 'Medium–High'
        ? COLORS.richViolet
        : COLORS.plumGrey
    );
    doc.text(sanitizePdfText(row.budgetPotential), cols[4], ry + 1);
  });
}

function renderClientScoringSlide(
  doc: jsPDF,
  scoreResult: ProspectScoreResult,
  selectedCriteriaIds: string[],
  includeLiveState: boolean
) {
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 16;
  const y = addSlideShell(
    doc,
    '06. Part 4 - Client Identification & Prospect Scoring',
    'Ideal Client Indicators & Qualification Scorecard',
    'Note: Instagram follower count is an additional indicator, not a requirement.'
  );

  const leftW = 168;
  const rightW = pageW - margin * 2 - leftW - 6;
  const panelH = 140;

  // Left: 9 Ideal Client Indicators
  drawCard(doc, margin, y, leftW, panelH, COLORS.pureWhite, COLORS.lavenderBorder, 3);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  setText(doc, COLORS.plumBlack);
  doc.text('Ideal Client Indicators (9 Qualification Signals)', margin + 5, y + 8);

  IDEAL_CLIENT_INDICATORS.forEach((ind, idx) => {
    const iy = y + 16 + idx * 13.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    setText(doc, COLORS.richViolet);
    doc.text(`0${idx + 1}`, margin + 5, iy);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    setText(doc, COLORS.plumBlack);
    doc.text(sanitizePdfText(ind.observation), margin + 13, iy, { maxWidth: leftW - 18 });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.1);
    setText(doc, COLORS.plumGrey);
    doc.text(sanitizePdfText(ind.businessOpportunity), margin + 13, iy + 4.8, {
      maxWidth: leftW - 18,
    });

    if (idx < IDEAL_CLIENT_INDICATORS.length - 1) {
      setStroke(doc, COLORS.lavenderBorder);
      doc.setLineWidth(0.18);
      doc.line(margin + 5, iy + 8.5, margin + leftW - 5, iy + 8.5);
    }
  });

  // Right: Prospect Scoring Calculator Criteria + Live Score
  const rx = margin + leftW + 6;
  drawCard(doc, rx, y, rightW, panelH, COLORS.pureWhite, COLORS.lavenderBorder, 3);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  setText(doc, COLORS.plumBlack);
  doc.text('Prospect Scoring Rubric (Out of 10)', rx + 5, y + 8);

  let cy = y + 16;
  const selectedSet = new Set(selectedCriteriaIds);
  PROSPECT_CRITERIA.forEach((crit) => {
    const isChecked = includeLiveState && selectedSet.has(crit.id);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    setText(doc, isChecked ? COLORS.richViolet : COLORS.plumBlack);
    doc.text(`${isChecked ? '[x]' : '[ ]'} ${sanitizePdfText(crit.label)} (+${crit.points})`, rx + 5, cy, {
      maxWidth: rightW - 10,
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    setText(doc, COLORS.plumGrey);
    doc.text(sanitizePdfText(crit.rationale), rx + 10, cy + 4.2, { maxWidth: rightW - 15 });
    cy += 12.5;
  });

  // Result box
  const resY = y + 95;
  const resFill =
    scoreResult.score >= 8
      ? COLORS.softMint
      : scoreResult.score >= 5
      ? COLORS.softGoldTint
      : [254, 226, 226] as RGB;
  const resText =
    scoreResult.score >= 8
      ? COLORS.emerald
      : scoreResult.score >= 5
      ? COLORS.warmGold
      : [185, 28, 28] as RGB;

  drawCard(doc, rx + 5, resY, rightW - 10, 39, resFill, resText, 3);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  setText(doc, resText);
  doc.text(
    includeLiveState ? 'CURRENT SESSION PROSPECT SCORE' : 'QUALIFICATION BENCHMARK',
    rx + 9,
    resY + 7
  );

  doc.setFontSize(17);
  setText(doc, COLORS.plumBlack);
  doc.text(`${scoreResult.score} / ${scoreResult.maxScore}`, rx + 9, resY + 16.5);

  doc.setFontSize(9);
  setText(doc, resText);
  doc.text(sanitizePdfText(`${scoreResult.rangeLabel} | ${scoreResult.classification}`), rx + 36, resY + 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  setText(doc, COLORS.plumBlack);
  const recLines = doc.splitTextToSize(sanitizePdfText(scoreResult.recommendation), rightW - 18);
  doc.text(recLines, rx + 9, resY + 24);
}

function renderDecisionsAndReferencesSlide(
  doc: jsPDF,
  decisions: MeetingDecision[],
  includeLiveState: boolean
) {
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 16;
  const activeDecisions = includeLiveState ? decisions : INITIAL_MEETING_DECISIONS;
  const finalisedCount = activeDecisions.filter((d) => d.status === 'Finalised').length;

  const y = addSlideShell(
    doc,
    '07. Part 8 - Meeting Decisions & Research References',
    "Seven Decisions to Finalise in Tomorrow's Strategy Meeting",
    `Alignment Progress: ${finalisedCount} / ${activeDecisions.length} Finalised`
  );

  // 7 Decisions (2-column grid)
  const gap = 4.5;
  const colW = (pageW - margin * 2 - gap) / 2;
  const itemH = 22.5;

  activeDecisions.forEach((dec, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const dx = margin + col * (colW + gap);
    const dy = y + row * (itemH + 3.5);

    drawCard(doc, dx, dy, colW, itemH, COLORS.pureWhite, COLORS.lavenderBorder, 2.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    setText(doc, COLORS.richViolet);
    doc.text(`DECISION 0${dec.id}`, dx + 4, dy + 6);

    const statusFill =
      dec.status === 'Finalised'
        ? COLORS.softMint
        : dec.status === 'In Discussion'
        ? COLORS.softGoldTint
        : COLORS.softSurface;
    const statusText =
      dec.status === 'Finalised'
        ? COLORS.emerald
        : dec.status === 'In Discussion'
        ? COLORS.warmGold
        : COLORS.plumGrey;

    drawBadge(doc, dx + colW - 28, dy + 2.2, dec.status, statusFill, statusText);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.3);
    setText(doc, COLORS.plumBlack);
    doc.text(sanitizePdfText(dec.question), dx + 4, dy + 11.8, { maxWidth: colW - 8 });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    setText(doc, COLORS.plumGrey);
    const noteText =
      includeLiveState && dec.note.trim().length > 0
        ? `Note: ${dec.note.trim()}`
        : dec.defaultFocus;
    doc.text(sanitizePdfText(noteText), dx + 4, dy + 17.8, { maxWidth: colW - 8 });
  });

  // Page 2 for References & Methodology if space needed cleanly
  doc.addPage('a4', 'landscape');
  let ry = addSlideShell(
    doc,
    '08. Research References & Methodology',
    'Cited Industry Sources (2025-2026)',
    'Independent research benchmarks and methodology notes'
  );

  RESEARCH_REFERENCES.forEach((ref) => {
    drawCard(doc, margin, ry, pageW - margin * 2, 18, COLORS.pureWhite, COLORS.lavenderBorder, 2.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    setText(doc, COLORS.emerald);
    doc.text(`REFERENCE 0${ref.id}`, margin + 5, ry + 6.5);

    doc.setFontSize(9.5);
    setText(doc, COLORS.plumBlack);
    doc.text(sanitizePdfText(ref.title), margin + 35, ry + 6.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    setText(doc, COLORS.plumGrey);
    doc.text(sanitizePdfText(ref.detail), margin + 35, ry + 13, { maxWidth: pageW - margin * 2 - 42 });
    ry += 21.5;
  });

  ry += 4;
  drawCard(doc, margin, ry, pageW - margin * 2, 24, COLORS.softGoldTint, COLORS.warmGold, 3);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  setText(doc, COLORS.plumBlack);
  const limLines = doc.splitTextToSize(sanitizePdfText(RESEARCH_LIMITATIONS_NOTE), pageW - margin * 2 - 10);
  doc.text(limLines, margin + 5, ry + 8);
}

export function buildPresentationPdf(options: PdfExportOptions): {
  doc: jsPDF;
  filename: string;
  pageCount: number;
  includedSections: PdfSectionId[];
} {
  const orderedIds = PDF_SECTIONS.map((s) => s.id).filter((id) => options.sectionIds.includes(id));
  const includedSections: PdfSectionId[] =
    orderedIds.length > 0 ? orderedIds : PDF_SECTIONS.map((s) => s.id);

  const includeLiveState = options.includeLiveState ?? true;
  const selectedCriteriaIds = options.selectedCriteriaIds ?? [
    'no-or-outdated',
    'established-business',
    'high-value-offerings',
    'clear-improvement',
  ];
  const prospectScore = options.prospectScore ?? calculateProspectScore(selectedCriteriaIds);
  const decisions = options.decisions ?? INITIAL_MEETING_DECISIONS;

  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  includedSections.forEach((sectionId, index) => {
    if (index > 0) {
      doc.addPage('a4', 'landscape');
    }

    switch (sectionId) {
      case 'intro':
        renderCoverSlide(doc);
        break;
      case 'executive-summary':
        renderExecutiveSummarySlide(doc);
        break;
      case 'market-opportunity':
        renderMarketOpportunitySlide(doc);
        break;
      case 'primary-niches':
        renderPrimaryNichesSlides(doc, true);
        break;
      case 'secondary-niches':
        renderSecondaryNichesSlide(doc);
        break;
      case 'prioritisation-matrix':
        renderMatrixSlide(doc);
        break;
      case 'client-scoring':
        renderClientScoringSlide(doc, prospectScore, selectedCriteriaIds, includeLiveState);
        break;
      case 'meeting-decisions':
        renderDecisionsAndReferencesSlide(doc, decisions, includeLiveState);
        break;
    }
  });

  // Add running footer page numbers on every page except full-bleed cover slide
  const totalPages = doc.getNumberOfPages();
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const hasCoverFirst = includedSections[0] === 'intro';

  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    const isCover = hasCoverFirst && p === 1;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    setText(doc, isCover ? COLORS.lavenderText : COLORS.plumGrey);
    doc.text('NafX  |  Confidential Strategy Deck 2026', 16, pageH - 7);
    doc.text(`Slide ${p} of ${totalPages}`, pageW - 16, pageH - 7, { align: 'right' });
  }

  const isFullDeck = includedSections.length === PDF_SECTIONS.length;
  const filename = isFullDeck
    ? 'nafx-strategy-briefing-2026-complete.pdf'
    : includedSections.length === 1
    ? `nafx-strategy-2026-${includedSections[0]}.pdf`
    : `nafx-strategy-2026-selected-${includedSections.length}-sections.pdf`;

  return {
    doc,
    filename,
    pageCount: totalPages,
    includedSections,
  };
}

export function downloadPresentationPdf(options: PdfExportOptions): {
  filename: string;
  pageCount: number;
} {
  const { doc, filename, pageCount } = buildPresentationPdf(options);
  doc.save(filename);
  return { filename, pageCount };
}
