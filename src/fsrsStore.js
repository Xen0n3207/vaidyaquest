import confetti from 'canvas-confetti';
import { createEmptyCard, fsrs, generatorParameters, Rating } from 'ts-fsrs';

const STORE_KEY = 'vaidyaquest_v2_fsrs';
const f = fsrs(generatorParameters({ enable_fuzz: true, maximum_interval: 180 }));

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
  { id:'rap', name:'Shloka MC', desc:'Beat-drop or lock 2 shlokas', ok: s => s.shlokasDone >= 2 },
  { id:'blitz', name:'Blitz Legend', desc:'Score 60+ in Last-Bench Blitz', ok: s => s.bestBlitz >= 60 },
  { id:'boss', name:'Vyadhi Slayer', desc:'Defeat 2 OPD Bosses', ok: s => s.casesWon >= 2 },
  { id:'pass', name:'Safe Pass Shield', desc:'Reach 40%+ Pass Probability', ok: s => calcPassProb(s) >= 40 }
];

function serializeCard(c) {
  return {
    ...c,
    due: c.due instanceof Date ? c.due.toISOString() : c.due,
    last_review: c.last_review instanceof Date ? c.last_review.toISOString() : c.last_review
  };
}
function reviveCard(c) {
  return {
    ...c,
    due: new Date(c.due),
    last_review: c.last_review ? new Date(c.last_review) : undefined
  };
}

export function defaultState() {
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
    mastery: {
      'Rachana Sharir': { ok: 0, miss: 0 },
      'Kriya Sharir': { ok: 0, miss: 0 },
      'Dravyaguna': { ok: 0, miss: 0 },
      'Samhita': { ok: 0, miss: 0 },
      'Clinical': { ok: 0, miss: 0 },
      'Marma Vigyan': { ok: 0, miss: 0 }
    },
    cards: {} // id -> { id, cat, q, sub, a, detail, hook, fsrs }
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return seedCards(defaultState());
    const parsed = JSON.parse(raw);
    const merged = { ...defaultState(), ...parsed, mastery: { ...defaultState().mastery, ...(parsed.mastery || {}) } };
    return Object.keys(merged.cards || {}).length ? merged : seedCards(merged);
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
    st.cards[c.id] = { ...c, fsrs: serializeCard(createEmptyCard(new Date(Date.now() - 60000))) };
  });
  return st;
}

export function saveState(st) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch {}
}

export function queueCard(st, meta, isMiss = false) {
  const existing = st.cards[meta.id];
  if (!existing) {
    st.cards[meta.id] = { ...meta, fsrs: serializeCard(createEmptyCard(new Date(isMiss ? Date.now() - 60000 : Date.now() + 86400000))) };
  } else if (isMiss) {
    const out = f.next(reviveCard(existing.fsrs), new Date(), Rating.Again);
    existing.fsrs = serializeCard({ ...out.card, due: new Date(Date.now() - 1000) });
  }
}

export function reviewCard(st, id, ratingNum) {
  const item = st.cards[id];
  if (!item) return null;
  const ratingMap = { 1: Rating.Again, 2: Rating.Hard, 3: Rating.Good, 4: Rating.Easy };
  const result = f.next(reviveCard(item.fsrs), new Date(), ratingMap[ratingNum] || Rating.Good);
  item.fsrs = serializeCard(result.card);
  const days = Math.max(0, Math.round((result.card.due.getTime() - Date.now()) / 86400000));
  return { card: item, days };
}

export function previewIntervals(item) {
  const card = reviveCard(item.fsrs);
  const now = new Date();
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

// Fun Backbencher Exam Pass Probability % (0 -> 95%)
export function calcPassProb(st) {
  const score =
    Math.min(28, st.lockedTotal * 2.4) +
    Math.min(18, st.swipesOk * 2.2) +
    Math.min(16, st.shlokasDone * 5.5) +
    Math.min(16, st.casesWon * 5.5) +
    Math.min(17, st.bestBlitz * 0.22);
  return Math.min(96, Math.round(score));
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
