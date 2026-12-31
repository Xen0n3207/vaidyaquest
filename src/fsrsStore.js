import confetti from 'canvas-confetti';
import { createEmptyCard, fsrs, generatorParameters, Rating } from 'ts-fsrs';

const STORE_KEY = 'vaidyaquest_v2_fsrs';
const f = fsrs(generatorParameters({ enable_fuzz: true, maximum_interval: 180 }));

export const DEFAULT_MASTERY_KEYS = [
  'Rachana Sharir',
  'Kriya Sharir',
  'Dravyaguna',
  'Samhita',
  'Clinical',
  'Marma Vigyan'
];

// Total unique practiceable items across current syllabus:
// 34 anatomy + 16 herbs + 7 shlokas + 24 blitz + 6 clinical cases = 87
export const TOTAL_SYLLABUS_ITEMS = 87;

export const RANKS = [
  { xp: 0, title: 'Last-Bench Fresher', lv: 1 },
  { xp: 120, title: 'Backbench Survivor', lv: 2 },
  { xp: 280, title: 'Viva Dodger', lv: 3 },
  { xp: 520, title: 'Chikitsaka', lv: 4 },
  { xp: 850, title: 'Vaidya Pro', lv: 5 },
  { xp: 1300, title: 'Charaka Scholar', lv: 6 },
  { xp: 2000, title: 'Dhanvantari GOAT', lv: 7 }
];

export const BADGES = [
  { id:'sniper1', name:'First Headshot', desc:'Type-lock 1 real 3D part', ok: s => s.lockedTotal >= 1 },
  { id:'sniper10', name:'Anatomy Sniper', desc:'Lock 10+ 3D structures', ok: s => s.lockedTotal >= 10 },
  { id:'speed', name:'Vayu Fingers', desc:'Hit 30+ WPM', ok: s => s.bestWpm >= 30 },
  { id:'tinder', name:'Herb Cupid', desc:'5+ Herb Tinder matches', ok: s => s.swipesOk >= 5 },
  { id:'rap', name:'Shloka MC', desc:'Complete 2 shlokas', ok: s => s.shlokasDone >= 2 },
  { id:'blitz', name:'Blitz Legend', desc:'Score 60+ in 60s Blitz', ok: s => s.bestBlitz >= 60 },
  { id:'boss', name:'Vyadhi Slayer', desc:'Clear 2 clinical cases cleanly', ok: s => s.casesWon >= 2 },
  { id:'ready', name:'Exam Ready', desc:'Reach 40%+ Readiness', ok: s => calcReadiness(s) >= 40 }
];

/** Returns YYYY-MM-DD in the user's LOCAL timezone (not UTC). */
export function localDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isConsecutiveLocalDay(prevKey, todayDate = new Date()) {
  if (!prevKey || typeof prevKey !== 'string') return false;
  const yesterday = new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate() - 1);
  return prevKey === localDateKey(yesterday);
}

function serializeCard(c) {
  return {
    ...c,
    due: c.due instanceof Date ? c.due.toISOString() : c.due,
    last_review: c.last_review instanceof Date ? c.last_review.toISOString() : c.last_review
  };
}

function reviveCard(c) {
  const due = new Date(c.due);
  if (Number.isNaN(due.getTime())) throw new Error('Invalid card due date');
  const last = c.last_review ? new Date(c.last_review) : undefined;
  if (last && Number.isNaN(last.getTime())) throw new Error('Invalid card last_review date');
  return {
    ...c,
    due,
    last_review: last
  };
}

export function defaultState() {
  const mastery = {};
  DEFAULT_MASTERY_KEYS.forEach(k => { mastery[k] = { ok: 0, miss: 0 }; });
  return {
    xp: 0,
    streak: 0,
    maxCombo: 1,
    bestWpm: 0,
    lockedTotal: 0,
    swipesOk: 0,
    shlokasDone: 0,
    casesWon: 0,
    bestBlitz: 0,
    sound: true,
    lastStudyDate: '',
    mastery,
    cards: {} // id -> { id, cat, q, sub, a, detail, hook, attempts, correctCount, fsrs }
  };
}

function isValidNumber(v) {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0;
}

function isValidCardEntry(id, c) {
  if (!c || typeof c !== 'object') return false;
  if (typeof c.id !== 'string' || !c.id || c.id !== id) return false;
  if (typeof c.cat !== 'string' || !c.cat) return false;
  if (typeof c.q !== 'string' || typeof c.a !== 'string') return false;
  if (!c.fsrs || typeof c.fsrs !== 'object') return false;
  const due = new Date(c.fsrs.due);
  if (Number.isNaN(due.getTime())) return false;
  if (c.fsrs.last_review != null && Number.isNaN(new Date(c.fsrs.last_review).getTime())) return false;
  if (c.fsrs.stability != null && !Number.isFinite(Number(c.fsrs.stability))) return false;
  if (c.fsrs.difficulty != null && !Number.isFinite(Number(c.fsrs.difficulty))) return false;
  return true;
}

/** Validates an imported backup JSON object before saving it to localStorage. */
export function validateBackupState(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Backup file must be a JSON object.' };
  }
  const base = defaultState();
  const numericFields = ['xp', 'streak', 'maxCombo', 'bestWpm', 'lockedTotal', 'swipesOk', 'shlokasDone', 'casesWon', 'bestBlitz'];
  for (const field of numericFields) {
    if (raw[field] !== undefined && !isValidNumber(raw[field])) {
      return { ok: false, error: `Invalid numeric value for "${field}".` };
    }
    if (raw[field] !== undefined) base[field] = Math.floor(raw[field]);
  }
  if (raw.sound !== undefined) base.sound = Boolean(raw.sound);
  if (raw.lastStudyDate !== undefined) {
    if (typeof raw.lastStudyDate !== 'string') {
      return { ok: false, error: 'Invalid "lastStudyDate" field.' };
    }
    base.lastStudyDate = raw.lastStudyDate;
  }

  if (raw.mastery !== undefined) {
    if (!raw.mastery || typeof raw.mastery !== 'object' || Array.isArray(raw.mastery)) {
      return { ok: false, error: 'Invalid "mastery" section.' };
    }
    for (const [k, v] of Object.entries(raw.mastery)) {
      if (!v || !isValidNumber(v.ok) || !isValidNumber(v.miss)) {
        return { ok: false, error: `Invalid mastery counts for "${k}".` };
      }
      base.mastery[k] = { ok: Math.floor(v.ok), miss: Math.floor(v.miss) };
    }
  }

  if (raw.cards !== undefined) {
    if (!raw.cards || typeof raw.cards !== 'object' || Array.isArray(raw.cards)) {
      return { ok: false, error: 'Invalid "cards" section.' };
    }
    for (const [id, card] of Object.entries(raw.cards)) {
      if (!isValidCardEntry(id, card)) {
        return { ok: false, error: `Malformed card entry "${id}".` };
      }
      base.cards[id] = {
        id: card.id,
        cat: card.cat,
        q: card.q,
        sub: typeof card.sub === 'string' ? card.sub : '',
        a: card.a,
        detail: typeof card.detail === 'string' ? card.detail : '',
        hook: typeof card.hook === 'string' ? card.hook : '',
        attempts: isValidNumber(card.attempts) ? Math.floor(card.attempts) : 0,
        correctCount: isValidNumber(card.correctCount) ? Math.floor(card.correctCount) : 0,
        fsrs: serializeCard(card.fsrs)
      };
    }
  }

  return { ok: true, state: base };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return seedCards(defaultState());
    const parsed = JSON.parse(raw);
    const res = validateBackupState(parsed);
    if (!res.ok) return seedCards(defaultState());
    return Object.keys(res.state.cards).length ? res.state : seedCards(res.state);
  } catch {
    return seedCards(defaultState());
  }
}

function seedCards(st) {
  const starters = [
    { id:'trap:pippali', cat:'Dravyaguna', q:'Pippali tastes Katu — what is its Virya & Vipaka TRAP?', sub:'NCISM #1 Trap', a:'Anushna-Sheeta Virya · Madhura Vipaka', detail:'Piper longum (Piperaceae) breaks the usual Katu=Ushna pattern.', hook:'Vardhamana Pippali Rasayana!' },
    { id:'trap:amalaki', cat:'Dravyaguna', q:'Why is Amalaki (Amla) an exception in Rasa-Panchaka?', sub:'2nd Prof Trap', a:'Sour (Amla) taste yet SHEETA Virya!', detail:'Phyllanthus emblica — Madhura Vipaka, calms Pitta.', hook:'Think "Sour outside, ice-cold inside!"' },
    { id:'trap:basti', cat:'Marma Vigyan', q:'Basti Marma — structure type & prognosis?', sub:'Trimarma', a:'SNAYU Marma · Sadya Pranahara (4 angula)', detail:'Suprapubic urinary bladder region.', hook:'Hridaya & Nabhi = Sira; Basti = Snayu!' },
    { id:'anat:coronary', cat:'Rachana Sharir', q:'When do Coronary Arteries fill the MOST?', sub:'Heart Viva', a:'During Ventricular DIASTOLE!', detail:'Muscle relaxes so aortic sinuses feed coronaries.', hook:'Rest first, eat later!' },
    { id:'shloka:swastha', cat:'Samhita', q:'Complete Sushruta 15/41: "Samadoshah samagnishcha..."', sub:'1st Prof #1', a:'samadhātumalakriyaḥ | prasannātmendriyamanāḥ svastha ityabhidhīyate ||', detail:'Balanced dosha, agni, tissues/wastes + joyful soul, senses & mind.', hook:'3 SAMAs + 1 PRASANNA = SWASTHA!' },
    { id:'anat:spine', cat:'Rachana Sharir', q:'Where does the adult spinal cord END?', sub:'Anatomy MCQ', a:'L1–L2 (Conus Medullaris)', detail:'Below L2 lies cauda equina — LP done safely at L3–L4 / L4–L5.', hook:'Easy 2-mark neuro savior!' }
  ];
  starters.forEach(c => {
    st.cards[c.id] = {
      ...c,
      attempts: 0,
      correctCount: 0,
      fsrs: serializeCard(createEmptyCard(new Date(Date.now() - 60000)))
    };
  });
  return st;
}

export function saveState(st) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch {}
}

export function queueCard(st, meta, isMiss = false) {
  const existing = st.cards[meta.id];
  if (!existing) {
    st.cards[meta.id] = {
      ...meta,
      attempts: 0,
      correctCount: 0,
      fsrs: serializeCard(createEmptyCard(new Date(isMiss ? Date.now() - 60000 : Date.now() + 86400000)))
    };
  } else if (isMiss) {
    const out = f.next(reviveCard(existing.fsrs), new Date(), Rating.Again);
    existing.fsrs = serializeCard({ ...out.card, due: new Date(Date.now() - 1000) });
  }
}

/**
 * Single entry point connecting every game answer to FSRS scheduling and mastery counts.
 * @param {object} st - Application state
 * @param {string} cardId - Unique card identifier (e.g. 'anat:heart')
 * @param {boolean} correct - Whether the user answered correctly
 * @param {object} [meta] - Optional card metadata to create the card if not yet tracked
 * @param {{ hinted?: boolean, now?: Date }} [opts]
 */
export function recordAnswer(st, cardId, correct, meta = null, opts = {}) {
  const now = opts.now instanceof Date ? opts.now : new Date();
  const hinted = Boolean(opts.hinted);
  if (!st.cards[cardId]) {
    const cat = meta?.cat || 'Clinical';
    st.cards[cardId] = {
      id: cardId,
      cat,
      q: meta?.q || cardId,
      sub: meta?.sub || '',
      a: meta?.a || '',
      detail: meta?.detail || '',
      hook: meta?.hook || '',
      attempts: 0,
      correctCount: 0,
      fsrs: serializeCard(createEmptyCard(now))
    };
  }
  const item = st.cards[cardId];
  item.attempts = (item.attempts || 0) + 1;
  if (correct) item.correctCount = (item.correctCount || 0) + 1;

  const rating = !correct ? Rating.Again : hinted ? Rating.Hard : Rating.Good;
  const result = f.next(reviveCard(item.fsrs), now, rating);
  item.fsrs = serializeCard(
    !correct ? { ...result.card, due: new Date(now.getTime() - 1000) } : result.card
  );

  const cat = item.cat || 'Clinical';
  if (!st.mastery[cat]) st.mastery[cat] = { ok: 0, miss: 0 };
  if (correct && !hinted) st.mastery[cat].ok++;
  else if (!correct) st.mastery[cat].miss++;

  const days = Math.max(0, Math.round((new Date(item.fsrs.due).getTime() - now.getTime()) / 86400000));
  return { card: item, rating, days };
}

export function reviewCard(st, id, ratingNum, now = new Date()) {
  const item = st.cards[id];
  if (!item) return null;
  const ratingMap = { 1: Rating.Again, 2: Rating.Hard, 3: Rating.Good, 4: Rating.Easy };
  const rating = ratingMap[ratingNum] || Rating.Good;
  const result = f.next(reviveCard(item.fsrs), now, rating);
  item.fsrs = serializeCard(result.card);
  item.attempts = (item.attempts || 0) + 1;
  if (ratingNum >= 3) item.correctCount = (item.correctCount || 0) + 1;
  const cat = item.cat || 'Clinical';
  if (!st.mastery[cat]) st.mastery[cat] = { ok: 0, miss: 0 };
  if (ratingNum >= 3) st.mastery[cat].ok++;
  else if (ratingNum === 1) st.mastery[cat].miss++;
  const days = Math.max(0, Math.round((result.card.due.getTime() - now.getTime()) / 86400000));
  return { card: item, days };
}

export function previewIntervals(item, now = new Date()) {
  const card = reviveCard(item.fsrs);
  const fmt = (d) => {
    const mins = Math.round((d.getTime() - now.getTime()) / 60000);
    if (mins < 60) return `${Math.max(1, mins)}m`;
    const hrs = Math.round(mins / 60);
    if (hrs < 36) return `${hrs}h`;
    return `${Math.round(hrs / 24)}d`;
  };
  return {
    1: fmt(f.next(card, now, Rating.Again).card.due),
    2: fmt(f.next(card, now, Rating.Hard).card.due),
    3: fmt(f.next(card, now, Rating.Good).card.due),
    4: fmt(f.next(card, now, Rating.Easy).card.due)
  };
}

export function getRank(xp) {
  let r = RANKS[0];
  for (const x of RANKS) if (xp >= x.xp) r = x;
  return r;
}

/**
 * Honest Readiness % based on:
 *  - Syllabus coverage (unique cards actually attempted / TOTAL_SYLLABUS_ITEMS)
 *  - Recall accuracy (ok / (ok + miss) — wrong answers actively lower readiness)
 *  - Freshness penalty for overdue cards (forgetting lowers readiness)
 */
export function calcReadiness(st, now = new Date(), totalItems = TOTAL_SYLLABUS_ITEMS) {
  const entries = Object.values(st.mastery || {});
  const totalOk = entries.reduce((sum, m) => sum + (m.ok || 0), 0);
  const totalMiss = entries.reduce((sum, m) => sum + (m.miss || 0), 0);
  const totalAnswers = totalOk + totalMiss;
  if (totalAnswers === 0) return 0;

  const cards = Object.values(st.cards || {});
  const attemptedCards = cards.filter(c => (c.attempts || 0) > 0);
  const coverage = Math.min(1, attemptedCards.length / Math.max(1, totalItems));
  const accuracy = totalOk / totalAnswers;

  const overdueCount = attemptedCards.filter(c => new Date(c.fsrs.due).getTime() <= now.getTime()).length;
  const overdueRatio = attemptedCards.length ? overdueCount / attemptedCards.length : 0;
  const retentionFactor = 1 - overdueRatio * 0.35; // Up to 35% decay when practiced cards are overdue

  return Math.max(0, Math.min(100, Math.round(coverage * accuracy * retentionFactor * 100)));
}

export function celebrate(big = false) {
  try {
    confetti({
      particleCount: big ? 110 : 42,
      spread: big ? 82 : 55,
      origin: { y: big ? 0.55 : 0.68 },
      colors: ['#229c7b', '#e4b24f', '#ee6c4d', '#55b6df', '#f8e9b8']
    });
  } catch {}
}

export function normText(s) {
  return (s || '')
    .replace(/[śṣŚṢ]/g, 'sh').replace(/[ḥḤ]/g, 'h').replace(/[ṁṃṀṂ]/g, 'm')
    .replace(/[ṅñṇṄÑṆ]/g, 'n').replace(/[ṭḍṬḌ]/g, 't').replace(/[ṛṚ]/g, 'ri')
    .replace(/[āĀ]/g, 'a').replace(/[īĪ]/g, 'i').replace(/[ūŪ]/g, 'u')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['’`\-_]/g, '').toLowerCase().trim().replace(/\s+/g, ' ');
}
