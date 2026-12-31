import test from 'node:test';
import assert from 'node:assert/strict';
import {
  defaultState,
  recordAnswer,
  calcReadiness,
  localDateKey,
  isConsecutiveLocalDay,
  validateBackupState,
  normText
} from './fsrsStore.js';

test('normText normalizes IAST Sanskrit diacritics and punctuation', () => {
  assert.equal(normText('samadoṣaḥ samāgniśca'), 'samadoshah samagnishca');
  assert.equal(normText('Anuṣṇa-Śīta'), 'anushnashita');
  assert.equal(normText('  Prasannātmendriyamanāḥ  '), 'prasannatmendriyamanah');
  assert.equal(normText('Ṛgveda'), 'rigveda');
});

test('recordAnswer schedules correct, hinted, and incorrect answers through FSRS', () => {
  const st = defaultState();
  const t0 = new Date('2026-12-31T10:00:00Z');

  // Correct answer schedules into the future and bumps ok count
  const okRes = recordAnswer(st, 'anat:heart', true, { cat: 'Rachana Sharir', q: 'Heart?', a: 'Hridaya' }, { now: t0 });
  assert.equal(st.cards['anat:heart'].attempts, 1);
  assert.equal(st.cards['anat:heart'].correctCount, 1);
  assert.equal(st.mastery['Rachana Sharir'].ok, 1);
  assert.ok(new Date(okRes.card.fsrs.due).getTime() > t0.getTime());

  // Hinted answer does not increment mastery.ok
  recordAnswer(st, 'anat:liver', true, { cat: 'Rachana Sharir', q: 'Liver?', a: 'Yakrit' }, { hinted: true, now: t0 });
  assert.equal(st.mastery['Rachana Sharir'].ok, 1);

  // Wrong answer forces card due immediately and increments miss count
  const missRes = recordAnswer(st, 'anat:heart', false, null, { now: t0 });
  assert.equal(st.cards['anat:heart'].attempts, 2);
  assert.equal(st.mastery['Rachana Sharir'].miss, 1);
  assert.ok(new Date(missRes.card.fsrs.due).getTime() <= t0.getTime());
});

test('calcReadiness drops on wrong answers and overdue cards', () => {
  const st = defaultState();
  const now = new Date('2026-12-31T10:00:00Z');
  assert.equal(calcReadiness(st, now, 10), 0);

  // 5 unique correct answers out of 10 -> 50% coverage * 100% accuracy = 50%
  for (let i = 0; i < 5; i++) {
    recordAnswer(st, `c:${i}`, true, { cat: 'Dravyaguna', q: `Q${i}`, a: `A${i}` }, { now });
  }
  const cleanScore = calcReadiness(st, now, 10);
  assert.equal(cleanScore, 50);

  // Wrong answers lower accuracy and readiness
  recordAnswer(st, 'c:0', false, null, { now });
  const afterMiss = calcReadiness(st, now, 10);
  assert.ok(afterMiss < cleanScore, `expected ${afterMiss} < ${cleanScore}`);

  // Fast-forward 60 days so cards become overdue -> forgetting penalty applies
  const later = new Date(now.getTime() + 60 * 86400000);
  const afterDecay = calcReadiness(st, later, 10);
  assert.ok(afterDecay < afterMiss, `expected ${afterDecay} < ${afterMiss}`);
});

test('localDateKey and isConsecutiveLocalDay use local calendar dates', () => {
  const d1 = new Date(2026, 11, 30, 23, 50);
  const d2 = new Date(2026, 11, 31, 0, 10);
  const d3 = new Date(2027, 0, 1, 8, 0);
  assert.equal(localDateKey(d1), '2026-12-30');
  assert.equal(localDateKey(d2), '2026-12-31');
  assert.equal(isConsecutiveLocalDay(localDateKey(d1), d2), true);
  assert.equal(isConsecutiveLocalDay(localDateKey(d1), d3), false);
});

test('validateBackupState accepts valid backup and rejects malformed data', () => {
  assert.equal(validateBackupState(null).ok, false);
  assert.equal(validateBackupState([]).ok, false);
  assert.equal(validateBackupState({ xp: -10 }).ok, false);
  assert.equal(validateBackupState({ mastery: { Clinical: { ok: 'bad', miss: 0 } } }).ok, false);
  assert.equal(validateBackupState({
    cards: {
      'bad:1': { id: 'bad:1', cat: 'Clinical', q: 'Q', a: 'A', fsrs: { due: 'not-a-date' } }
    }
  }).ok, false);

  const good = defaultState();
  recordAnswer(good, 'anat:heart', true, { cat: 'Rachana Sharir', q: 'Heart', a: 'Hridaya' });
  const checked = validateBackupState(good);
  assert.equal(checked.ok, true);
  assert.equal(checked.state.cards['anat:heart'].attempts, 1);
});
