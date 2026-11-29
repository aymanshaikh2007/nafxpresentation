import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateProspectScore,
  cycleDecisionStatus,
  filterAndSortNiches,
  formatIndianNumber,
  getNextSectionIndex,
  PROSPECT_CRITERIA,
  updateMeetingDecision,
  validateEnquiryForm,
} from './presentationLogic';
import { INITIAL_MEETING_DECISIONS, PRIORITISATION_MATRIX } from '../data/presentationData';
import { buildPresentationPdf, PDF_SECTIONS, sanitizePdfText } from './pdfExport';

test('calculateProspectScore classifies 0-4, 5-7, and 8-10 accurately', () => {
  const empty = calculateProspectScore([]);
  assert.equal(empty.score, 0);
  assert.equal(empty.maxScore, 10);
  assert.equal(empty.classification, 'Low-priority prospect');

  const medium = calculateProspectScore(['no-or-outdated', 'established-business', 'active-instagram']);
  assert.equal(medium.score, 5);
  assert.equal(medium.classification, 'Medium-priority prospect');

  const high = calculateProspectScore([
    'no-or-outdated',
    'established-business',
    'high-value-offerings',
    'clear-improvement',
  ]);
  assert.equal(high.score, 8);
  assert.equal(high.classification, 'High-priority prospect');

  const all = calculateProspectScore(PROSPECT_CRITERIA.map((c) => c.id));
  assert.equal(all.score, 10);
  assert.equal(all.classification, 'High-priority prospect');
});

test('filterAndSortNiches filters Primary/Secondary and sorts by budget & priority', () => {
  const primaryOnly = filterAndSortNiches(PRIORITISATION_MATRIX, 'Primary', 'priority', 'asc');
  assert.equal(primaryOnly.length, 5);
  assert.ok(primaryOnly.every((row) => row.tier === 'Primary'));

  const secondaryOnly = filterAndSortNiches(PRIORITISATION_MATRIX, 'Secondary', 'priority', 'asc');
  assert.equal(secondaryOnly.length, 5);
  assert.ok(secondaryOnly.every((row) => row.tier === 'Secondary'));

  const sortedByBudgetDesc = filterAndSortNiches(PRIORITISATION_MATRIX, 'All', 'budgetPotential', 'desc');
  assert.equal(sortedByBudgetDesc[0].budgetPotential, 'High');
  assert.equal(sortedByBudgetDesc[sortedByBudgetDesc.length - 1].budgetPotential, 'Medium');
});

test('getNextSectionIndex clamps within bounds', () => {
  assert.equal(getNextSectionIndex(0, 'prev', 8), 0);
  assert.equal(getNextSectionIndex(0, 'next', 8), 1);
  assert.equal(getNextSectionIndex(7, 'next', 8), 7);
  assert.equal(getNextSectionIndex(5, 'prev', 8), 4);
});

test('validateEnquiryForm rejects empty/invalid inputs and accepts valid details', () => {
  const invalid = validateEnquiryForm({ name: 'A', phoneOrEmail: 'bad', detail: '' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phoneOrEmail);
  assert.ok(invalid.errors.detail);

  const validPhone = validateEnquiryForm({
    name: 'Rohan Sharma',
    phoneOrEmail: '+91 98201 11223',
    detail: 'December 2026 Udaipur wedding',
  });
  assert.equal(validPhone.valid, true);

  const validEmail = validateEnquiryForm({
    name: 'Ananya Nair',
    phoneOrEmail: 'ananya@example.com',
    detail: 'JEE 2027 Batch Demo',
  });
  assert.equal(validEmail.valid, true);
});

test('cycleDecisionStatus & updateMeetingDecision mutate cleanly', () => {
  assert.equal(cycleDecisionStatus('Pending'), 'In Discussion');
  assert.equal(cycleDecisionStatus('In Discussion'), 'Finalised');
  assert.equal(cycleDecisionStatus('Finalised'), 'Pending');

  assert.equal(INITIAL_MEETING_DECISIONS.length, 7);
  assert.equal(INITIAL_MEETING_DECISIONS.some((d) => d.id === 8), false);

  const updated = updateMeetingDecision(INITIAL_MEETING_DECISIONS, 2, {
    status: 'Finalised',
    note: 'INR 25,000 starter tier approved',
  });
  const target = updated.find((d) => d.id === 2);
  assert.equal(target?.status, 'Finalised');
  assert.equal(target?.note, 'INR 25,000 starter tier approved');
});

test('formatIndianNumber preserves Indian lakh comma grouping', () => {
  assert.equal(formatIndianNumber(1555278), '15,55,278');
  assert.equal(formatIndianNumber(3562), '3,562');
});

test('buildPresentationPdf generates complete deck and single-section PDFs with sanitized text', () => {
  assert.equal(sanitizePdfText('₹25,000 — “Starter” • ★4.9'), 'INR 25,000 - "Starter" • *4.9');

  const fullDeck = buildPresentationPdf({
    sectionIds: PDF_SECTIONS.map((s) => s.id),
  });
  assert.equal(fullDeck.filename, 'nafx-strategy-briefing-2026-complete.pdf');
  assert.equal(fullDeck.pageCount, 13);
  assert.equal(fullDeck.includedSections.length, 8);

  const marketOnly = buildPresentationPdf({
    sectionIds: ['market-opportunity'],
  });
  assert.equal(marketOnly.filename, 'nafx-strategy-2026-market-opportunity.pdf');
  assert.equal(marketOnly.pageCount, 1);

  const primaryOnly = buildPresentationPdf({
    sectionIds: ['primary-niches'],
  });
  assert.equal(primaryOnly.filename, 'nafx-strategy-2026-primary-niches.pdf');
  assert.equal(primaryOnly.pageCount, 5);
});
