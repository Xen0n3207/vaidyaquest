import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PYQ_BANK,
  calcDaysToExam,
  pickChallengeItems,
  buildTodayPlan,
  findWeakestSubject,
  formatMistakeReport
} from './data/pyqs.js';
import { defaultState, recordAnswer } from './fsrsStore.js';

test('calcDaysToExam computes local calendar day difference accurately', () => {
  const now = new Date(2026, 11, 31, 9, 0);
  assert.equal(calcDaysToExam('2027-01-10', now), 10);
  assert.equal(calcDaysToExam('2026-12-31', now), 0);
  assert.equal(calcDaysToExam('', now), null);
});

test('pickChallengeItems returns deterministic 10 items for the same seed', () => {
  const a = pickChallengeItems(PYQ_BANK, '2026-12-31:1st', 10).map(x => x.id);
  const b = pickChallengeItems(PYQ_BANK, '2026-12-31:1st', 10).map(x => x.id);
  assert.deepEqual(a, b);
  assert.equal(a.length, 10);
});

test('buildTodayPlan mixes due reviews and prioritizes unseen high-frequency PYQs', () => {
  const st = defaultState();
  const now = new Date('2026-12-31T10:00:00Z');
  recordAnswer(st, 'pyq:hridaya_trimarma', false, { cat: 'Rachana Sharir', q: 'Hridaya?', a: 'LV' }, { now });
  const plan = buildTodayPlan(st, { prof: '1st', subject: 'Rachana Sharir', now: new Date(now.getTime() + 1000), maxDue: 2, maxPyq: 3 });
  assert.ok(plan.some(item => item.kind === 'review'));
  assert.ok(plan.some(item => item.kind === 'pyq'));
  assert.ok(plan.every(item => (item.kind === 'review' ? item.card.cat : item.pyq.subject) === 'Rachana Sharir'));
});

test('findWeakestSubject flags lowest-accuracy or unpracticed subject', () => {
  const st = defaultState();
  st.mastery['Rachana Sharir'] = { ok: 4, miss: 0 };
  st.mastery['Kriya Sharir'] = { ok: 1, miss: 3 };
  st.mastery['Samhita'] = { ok: 2, miss: 1 };
  st.mastery['Marma Vigyan'] = { ok: 3, miss: 1 };
  const w = findWeakestSubject(st, '1st');
  assert.equal(w.subject, 'Kriya Sharir');
  assert.equal(w.pct, 25);
});

test('formatMistakeReport includes card id, question, source, and note', () => {
  const txt = formatMistakeReport({ id: 'pyq:asthi_count', prompt: 'Bone count?', source: 'Sushruta Sharir 5', note: 'Typo' });
  assert.ok(txt.includes('pyq:asthi_count'));
  assert.ok(txt.includes('Sushruta Sharir 5'));
  assert.ok(txt.includes('Typo'));
});
