import type {
  BudgetPotential,
  DecisionStatus,
  MatrixRow,
  MeetingDecision,
  WebsiteRequirement,
} from '../data/presentationData';

export interface ProspectCriterion {
  id: string;
  label: string;
  points: number;
  rationale: string;
}

export const PROSPECT_CRITERIA: ProspectCriterion[] = [
  {
    id: 'no-or-outdated',
    label: 'No website or outdated website',
    points: 2,
    rationale: 'Clear visible gap that makes the value proposition effortless to demonstrate.',
  },
  {
    id: 'active-instagram',
    label: 'Active Instagram account',
    points: 1,
    rationale: 'Indicates active marketing effort and ready visual assets for the site.',
  },
  {
    id: 'established-business',
    label: 'Established business',
    points: 2,
    rationale: 'Proven customer base, physical presence or reviews, and ability to pay.',
  },
  {
    id: 'high-value-offerings',
    label: 'High-value products or services',
    points: 2,
    rationale: 'A few additional enquiries easily deliver strong return on website spend.',
  },
  {
    id: 'regular-enquiries',
    label: 'Regular customer enquiries',
    points: 1,
    rationale: 'Website can immediately streamline and capture existing demand.',
  },
  {
    id: 'clear-improvement',
    label: 'Clear opportunity for website improvement',
    points: 2,
    rationale: 'Missing booking, catalogue, menu, or structured lead-capture features.',
  },
];

export type ProspectClassification =
  | 'High-priority prospect'
  | 'Medium-priority prospect'
  | 'Low-priority prospect';

export interface ProspectScoreResult {
  score: number;
  maxScore: number;
  classification: ProspectClassification;
  rangeLabel: '8–10' | '5–7' | '0–4';
  recommendation: string;
}

export function calculateProspectScore(selectedIds: string[]): ProspectScoreResult {
  const uniqueIds = new Set(selectedIds);
  const maxScore = PROSPECT_CRITERIA.reduce((sum, c) => sum + c.points, 0);
  const score = PROSPECT_CRITERIA.reduce(
    (sum, criterion) => (uniqueIds.has(criterion.id) ? sum + criterion.points : sum),
    0
  );

  if (score >= 8) {
    return {
      score,
      maxScore,
      classification: 'High-priority prospect',
      rangeLabel: '8–10',
      recommendation: 'Prioritise for immediate personalised outreach with a tailored industry demo preview.',
    };
  }

  if (score >= 5) {
    return {
      score,
      maxScore,
      classification: 'Medium-priority prospect',
      rangeLabel: '5–7',
      recommendation: 'Include in wave-2 outreach with a value-led audit message highlighting conversion gaps.',
    };
  }

  return {
    score,
    maxScore,
    classification: 'Low-priority prospect',
    rangeLabel: '0–4',
    recommendation: 'Deprioritise during the 200-prospect 30-day sprint in favour of higher-ROI leads.',
  };
}

export type MatrixFilter = 'All' | 'Primary' | 'Secondary';
export type MatrixSortKey = 'priority' | 'industry' | 'websiteRequirement' | 'budgetPotential';
export type SortDirection = 'asc' | 'desc';

const REQUIREMENT_RANK: Record<WebsiteRequirement, number> = {
  'Very High': 2,
  High: 1,
};

const BUDGET_RANK: Record<BudgetPotential, number> = {
  High: 3,
  'Medium–High': 2,
  Medium: 1,
};

export function filterAndSortNiches(
  rows: MatrixRow[],
  filter: MatrixFilter,
  sortKey: MatrixSortKey,
  direction: SortDirection
): MatrixRow[] {
  const filtered = filter === 'All' ? [...rows] : rows.filter((row) => row.tier === filter);
  const multiplier = direction === 'asc' ? 1 : -1;

  return filtered.sort((a, b) => {
    switch (sortKey) {
      case 'priority':
        return (a.priority - b.priority) * multiplier;
      case 'industry':
        return a.industry.localeCompare(b.industry) * multiplier;
      case 'websiteRequirement': {
        const diff = REQUIREMENT_RANK[a.websiteRequirement] - REQUIREMENT_RANK[b.websiteRequirement];
        return diff !== 0 ? diff * multiplier : a.priority - b.priority;
      }
      case 'budgetPotential': {
        const diff = BUDGET_RANK[a.budgetPotential] - BUDGET_RANK[b.budgetPotential];
        return diff !== 0 ? diff * multiplier : a.priority - b.priority;
      }
    }
  });
}

export function getNextSectionIndex(
  currentIndex: number,
  direction: 'next' | 'prev',
  totalSections: number
): number {
  if (totalSections <= 0) return 0;
  if (direction === 'next') {
    return Math.min(totalSections - 1, currentIndex + 1);
  }
  return Math.max(0, currentIndex - 1);
}

export interface EnquiryFormValues {
  name: string;
  phoneOrEmail: string;
  detail: string;
}

export interface EnquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnquiryFormValues, string>>;
}

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryValidationResult {
  const errors: Partial<Record<keyof EnquiryFormValues, string>> = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter a valid name (at least 2 characters).';
  }
  const contact = values.phoneOrEmail.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const digits = contact.replace(/\D/g, '');
  const isPhone = digits.length >= 8 && digits.length <= 15;
  if (!contact || (!isEmail && !isPhone)) {
    errors.phoneOrEmail = 'Enter a valid phone number or email address.';
  }
  if (!values.detail.trim()) {
    errors.detail = 'Please provide your preferred date, course, or requirement.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function cycleDecisionStatus(current: DecisionStatus): DecisionStatus {
  if (current === 'Pending') return 'In Discussion';
  if (current === 'In Discussion') return 'Finalised';
  return 'Pending';
}

export function updateMeetingDecision(
  decisions: MeetingDecision[],
  id: number,
  patch: Partial<Pick<MeetingDecision, 'status' | 'note'>>
): MeetingDecision[] {
  return decisions.map((item) => (item.id === id ? { ...item, ...patch } : item));
}

export function formatIndianNumber(value: number): string {
  return value.toLocaleString('en-IN');
}
