// NCISM-aligned syllabus map + original high-yield PYQ-style questions with model answers.
// Answers are written fresh for study (no copyrighted paper scans). Every item includes a
// frequency tag and textbook/Samhita reference so students and faculty can audit accuracy.

export const NCISM_SYLLABUS = {
  '1st': {
    label: '1st Prof',
    subjects: ['Rachana Sharir', 'Kriya Sharir', 'Samhita', 'Marma Vigyan']
  },
  '2nd': {
    label: '2nd Prof',
    subjects: ['Dravyaguna', 'Clinical']
  },
  '3rd': {
    label: '3rd Prof',
    subjects: ['Clinical', 'Dravyaguna', 'Samhita']
  }
};

export const PYQ_BANK = [
  // ---- RACHANA SHARIR (1st Prof) ----
  {
    id: 'pyq:hridaya_trimarma', prof: '1st', subject: 'Rachana Sharir', marks: '10M',
    freq: 'Very High',
    q: 'Describe Hridaya Rachana Sharir, its location, chambers, coronary supply, and Trimarma significance.',
    opts: ['Apex = Left Ventricle (5th ICS); coronaries fill in diastole', 'Apex = Right Ventricle; coronaries fill in systole', 'Apex = Left Atrium; Basti is Sira Marma', 'Apex = Right Atrium; no valves in heart'],
    ans: 0,
    modelAnswer: 'Hridaya sits in the middle mediastinum (2/3 left of midline); apex is formed solely by the Left Ventricle at the left 5th ICS (9 cm from midline). Coronary arteries arise above the aortic valve sinuses and fill mainly during ventricular diastole. Per Sushruta, Hridaya is a 4-angula Sira Marma (Sadya Pranahara) and one of Charaka’s three Trimarmas alongside Shiras and Basti.',
    source: 'Sushruta Sharir 6/27 · BD Chaurasia Vol. 1'
  },
  {
    id: 'pyq:asthi_count', prof: '1st', subject: 'Rachana Sharir', marks: '2M',
    freq: 'Very High',
    q: 'State the total number of Asthi (bones) according to Sushruta, Charaka, and Modern Anatomy.',
    opts: ['Sushruta 300 · Charaka 360 · Modern 206', 'Sushruta 206 · Charaka 300 · Modern 360', 'Sushruta 360 · Charaka 300 · Modern 206', 'Sushruta 107 · Charaka 300 · Modern 206'],
    ans: 0,
    modelAnswer: 'Sushruta enumerates 300 bones (including teeth, nails, and cartilages), Charaka enumerates 360 bones, and modern osteology counts 206 adult bones. (107 is the total count of Marmas, not bones.)',
    source: 'Sushruta Sharir 5/18 · Charaka Sharir 7/6'
  },
  {
    id: 'pyq:clavicle', prof: '1st', subject: 'Rachana Sharir', marks: '5M',
    freq: 'High',
    q: 'Why is the Clavicle (Akshaka Asthi) called an atypical long bone? Name its commonest fracture site.',
    opts: ['First to ossify, no medullary cavity; breaks at medial 2/3–lateral 1/3 junction', 'Last to ossify, huge marrow cavity; breaks at sternal end', 'Sesamoid bone inside tendon; breaks at acromial tip', 'Irregular flat bone; never fractures'],
    ans: 0,
    modelAnswer: 'Clavicle is horizontal, subcutaneous, lacks a medullary cavity, and is the first bone to start ossifying (5th–6th intrauterine week) mostly by intramembranous ossification. It fractures most commonly at the junction of the medial 2/3 and lateral 1/3.',
    source: 'BD Chaurasia Vol. 1 · Sushruta Sharir 5'
  },
  {
    id: 'pyq:renal_hilum', prof: '1st', subject: 'Rachana Sharir', marks: '2M',
    freq: 'High',
    q: 'Give the anterior-to-posterior arrangement of structures at the Renal Hilum and the normal adult GFR.',
    opts: ['Vein – Artery – Pelvis (V-A-P); ~125 mL/min', 'Artery – Vein – Pelvis (A-V-P); ~12 mL/min', 'Pelvis – Artery – Vein; ~500 mL/min', 'Ureter – Nerve – Vein; ~1.5 L/min'],
    ans: 0,
    modelAnswer: 'From anterior to posterior at the hilum: Renal Vein, Renal Artery, Renal Pelvis (V-A-P). Normal GFR is ~125 mL/min (~180 L/day, of which ~99% is reabsorbed).',
    source: 'BD Chaurasia Vol. 2 · Guyton & Hall'
  },
  {
    id: 'pyq:spine_end', prof: '1st', subject: 'Rachana Sharir', marks: '2M',
    freq: 'Very High',
    q: 'At which vertebral level does the adult spinal cord terminate, and where is lumbar puncture safely performed?',
    opts: ['Ends at L1–L2; LP at L3–L4 or L4–L5', 'Ends at C7; LP at T1–T2', 'Ends at S2; LP at L1–L2', 'Ends at T12; LP at T10–T11'],
    ans: 0,
    modelAnswer: 'In adults the spinal cord (conus medullaris) ends at the lower border of L1 or upper L2. Below L2 lies only the cauda equina, so lumbar puncture is safely performed at the L3–L4 or L4–L5 interspace.',
    source: 'BD Chaurasia Vol. 3 · Snell Neuroanatomy'
  },

  // ---- KRIYA SHARIR (1st Prof) ----
  {
    id: 'pyq:vata_guna', prof: '1st', subject: 'Kriya Sharir', marks: '10M',
    freq: 'Very High',
    q: 'Quote the Gunas of Vata, name its prime Sthana, and list its five subtypes.',
    opts: ['Ruksha, Laghu, Sheeta, Khara, Sukshma, Cala · Pakvashaya · Prana/Udana/Samana/Vyana/Apana', 'Snigdha, Guru, Manda · Amashaya · Ranjaka/Sadhaka', 'Sasneha, Tikshna, Ushna · Yakrit · Bodhaka/Tarpaka', 'Mritsna, Sthira, Shlakshna · Hridaya · Alochaka/Bhrajaka'],
    ans: 0,
    modelAnswer: 'Per Ashtanga Hridaya Sutra 1/11, Vata is Ruksha (dry), Laghu (light), Sheeta (cold), Khara (rough), Sukshma (subtle), and Cala (mobile). Its prime seat is Pakvashaya (large intestine). Its five subtypes are Prana, Udana, Samana, Vyana, and Apana Vayu.',
    source: 'Ashtanga Hridaya Sutra 1/11 & 12/1–9'
  },
  {
    id: 'pyq:pitta_guna', prof: '1st', subject: 'Kriya Sharir', marks: '5M',
    freq: 'High',
    q: 'Enumerate the Gunas of Pitta and distinguish Sasneha from Kapha’s Snigdha guna.',
    opts: ['Sasneha, Tikshna, Ushna, Laghu, Visra, Sara, Drava', 'Ruksha, Laghu, Sheeta, Khara, Sukshma', 'Snigdha, Sheeta, Guru, Manda, Shlakshna', 'Only Ushna and Ruksha'],
    ans: 0,
    modelAnswer: 'Ashtanga Hridaya Sutra 1/12 defines Pitta as Sasneha (slightly oily), Tikshna (sharp), Ushna (hot), Laghu (light), Visra (fleshy-smelling), Sara (flowing), and Drava (liquid). Note the viva trap: Pitta is slightly unctuous (Sasneha), NOT dry (Ruksha).',
    source: 'Ashtanga Hridaya Sutra 1/12'
  },
  {
    id: 'pyq:diaphragm_open', prof: '1st', subject: 'Kriya Sharir', marks: '5M',
    freq: 'High',
    q: 'State the nerve supply of the Diaphragm and the vertebral levels of its three major openings.',
    opts: ['Phrenic (C3–C5) · IVC T8, Esophagus T10, Aorta T12', 'Vagus (CN X) · IVC T12, Esophagus T8, Aorta T10', 'Radial (C5–T1) · All at T10', 'Intercostal only · IVC T6, Aorta T8'],
    ans: 0,
    modelAnswer: 'Motor supply: Phrenic nerve ("C3, 4, 5 keeps the diaphragm alive"). Openings: IVC hiatus at T8, Esophageal hiatus at T10, Aortic hiatus at T12.',
    source: 'BD Chaurasia Vol. 1 · Sembulingam Physiology'
  },
  {
    id: 'pyq:mito_agni', prof: '1st', subject: 'Kriya Sharir', marks: '5M',
    freq: 'Frequent',
    q: 'Correlate Mitochondria with Ayurvedic physiology and state one unique structural feature.',
    opts: ['Cellular Agni (Dhatvagni) · owns circular mtDNA & 70S ribosomes', 'Kledaka Kapha · no membrane at all', 'Ojas storage · contains 80S ribosomes only', 'Mala disposal · pH 4.8 acidic bag'],
    ans: 0,
    modelAnswer: 'Mitochondria generate ATP via oxidative phosphorylation across folded cristae, closely paralleling cellular Agni (Bhutagni/Dhatvagni). Uniquely, they possess a double membrane, their own circular maternally inherited mtDNA, and 70S ribosomes.',
    source: 'Guyton & Hall Ch. 2 · NCISM Kriya Sharir'
  },

  // ---- MARMA VIGYAN (1st Prof) ----
  {
    id: 'pyq:marma_class', prof: '1st', subject: 'Marma Vigyan', marks: '10M',
    freq: 'Very High',
    q: 'Define Marma, state the total count, and classify all 107 Marmas by Rachana (tissue).',
    opts: ['Mamsa 11, Sira 41, Snayu 27, Asthi 8, Sandhi 20 (=107)', 'Mamsa 20, Sira 20, Snayu 20, Asthi 27, Sandhi 20', 'Mamsa 19, Sira 33, Snayu 3, Asthi 44, Sandhi 8', 'Total 108 — equal in each limb'],
    ans: 0,
    modelAnswer: 'Sushruta defines Marma as the vital confluence of Mamsa, Sira, Snayu, Asthi, and Sandhi where Prana dwells (107 total). By structure: Mamsa (11), Sira (41), Snayu (27), Asthi (8), Sandhi (20) = 107. By prognosis: Sadya Pranahara (19), Kalantara (33), Vishalyaghna (3), Vaikalyakara (44), Rujakara (8) = 107.',
    source: 'Sushruta Sharir 6/3–8'
  },
  {
    id: 'pyq:basti_trap', prof: '1st', subject: 'Marma Vigyan', marks: '2M',
    freq: 'Very High',
    q: 'Which of the three Trimarmas is classified as a Snayu Marma (NOT a Sira Marma)?',
    opts: ['Basti Marma', 'Hridaya Marma', 'Nabhi Marma', 'Adhipati Marma'],
    ans: 0,
    modelAnswer: 'While Hridaya and Nabhi are Sira Marmas (4 angula, Sadya Pranahara), Basti Marma (urinary bladder region, 4 angula, Sadya Pranahara) is classified as a Snayu Marma — a frequent MCQ and viva trap.',
    source: 'Sushruta Sharir 6/16 & 6/27'
  },
  {
    id: 'pyq:vishalyaghna', prof: '1st', subject: 'Marma Vigyan', marks: '2M',
    freq: 'High',
    q: 'Name the three Vishalyaghna Marmas (fatal only upon extraction of a foreign body).',
    opts: ['Sthapani (1) and Utkshepa (2)', 'Adhipati (1) and Shankha (2)', 'Hridaya, Nabhi, and Basti', 'Janu (2) and Kshipra (1)'],
    ans: 0,
    modelAnswer: 'There are exactly 3 Vishalyaghna Marmas: Sthapani (1, strictly between the eyebrows) and Utkshepa (2, bilateral above the temples).',
    source: 'Sushruta Sharir 6/11 & 6/30'
  },

  // ---- SAMHITA & SIDDHANTA (1st Prof) ----
  {
    id: 'pyq:swastha_def', prof: '1st', subject: 'Samhita', marks: '10M',
    freq: 'Very High',
    q: 'Write Sushruta’s definition of Swastha and compare it with the WHO definition of health.',
    opts: ['Balanced Dosha, Agni, Dhatu-Mala + Prasanna Atma, Indriya, Manas', 'Absence of disease alone', 'Physical fitness without mental/spiritual dimension', 'Only balanced Tridosha'],
    ans: 0,
    modelAnswer: 'Sushruta Sutra 15/41 ("Samadoshah samagnishcha...") defines health as equilibrium of Doshas, Agni, Dhatus, and Malas plus serenity of soul (Atma), senses (Indriya), and mind (Manas). Compared to WHO’s physical-mental-social model, Sushruta explicitly adds sensory and spiritual harmony.',
    source: 'Sushruta Samhita Sutra 15/41'
  },
  {
    id: 'pyq:ayu_syn', prof: '1st', subject: 'Samhita', marks: '2M',
    freq: 'High',
    q: 'List the four synonyms of Ayu given in Charaka Sutra 1/42.',
    opts: ['Dhari, Jivita, Nityaga, Anubandha', 'Hita, Ahita, Sukha, Duhkha', 'Sama, Vishama, Tikshna, Manda', 'Rasa, Rakta, Mamsa, Meda'],
    ans: 0,
    modelAnswer: 'The four synonyms of Ayu are Dhari (sustainer), Jivita (vitalizer), Nityaga (continuous mover), and Anubandha (continuous link). Hita, Ahita, Sukha, and Duhkha are the four types of Ayu (Ch. Su. 1/41).',
    source: 'Charaka Samhita Sutra 1/41–42'
  },

  // ---- DRAVYAGUNA (2nd Prof) ----
  {
    id: 'pyq:pippali_trap', prof: '2nd', subject: 'Dravyaguna', marks: '5M',
    freq: 'Very High',
    q: 'Explain the Rasa-Panchaka exception of Pippali (Piper longum) and name its botanical family.',
    opts: ['Katu Rasa, Anushna-Sheeta Virya, Madhura Vipaka · Piperaceae', 'Katu Rasa, Ushna Virya, Katu Vipaka · Solanaceae', 'Amla Rasa, Sheeta Virya, Madhura Vipaka · Fabaceae', 'Tikta Rasa, Ushna Virya, Katu Vipaka · Meliaceae'],
    ans: 0,
    modelAnswer: 'Despite pungent Katu Rasa, Pippali (Piper longum, Piperaceae) has Anushna-Sheeta Virya and Madhura Vipaka — making it a safe Rasayana (e.g., Vardhamana Pippali) unlike dry ginger or black pepper.',
    source: 'Bhavaprakasha Nighantu · Dravyaguna Vigyan Vol. 2'
  },
  {
    id: 'pyq:amalaki_trap', prof: '2nd', subject: 'Dravyaguna', marks: '5M',
    freq: 'Very High',
    q: 'Why is Amalaki (Phyllanthus emblica) unique among Amla-rasa drugs?',
    opts: ['Pancharasa (Alavana, Amla+) yet cooling Sheeta Virya & Madhura Vipaka', 'Purely Lavana Rasa and Ushna Virya', 'Only Katu Rasa and Katu Vipaka', 'Strong laxative resin with zero Pitta effect'],
    ans: 0,
    modelAnswer: 'Amalaki possesses five Rasas (lacking only Lavana) with Amla predominant, yet exhibits Sheeta Virya and Madhura Vipaka — pacifying Pitta and acting as the premier Rasayana (e.g., Chyawanprash).',
    source: 'Charaka Chikitsa 1/1 · Bhavaprakasha Nighantu'
  },
  {
    id: 'pyq:combretaceae', prof: '2nd', subject: 'Dravyaguna', marks: '2M',
    freq: 'High',
    q: 'Name three classical BAMS drugs belonging to the family Combretaceae.',
    opts: ['Haritaki, Vibhitaki, and Arjuna', 'Tulsi, Brahmi, and Vasa', 'Ashwagandha, Shatavari, and Guduchi', 'Pippali, Shunthi, and Maricha'],
    ans: 0,
    modelAnswer: 'All three Terminalia species — Haritaki (Terminalia chebula), Vibhitaki (Terminalia bellirica), and Arjuna (Terminalia arjuna) — belong to Combretaceae.',
    source: 'Dravyaguna Vigyan (P.V. Sharma)'
  },

  // ---- CLINICAL / NIDANA / KAYACHIKITSA (2nd–3rd Prof) ----
  {
    id: 'pyq:amavata_vs_sandhivata', prof: '2nd', subject: 'Clinical', marks: '10M',
    freq: 'Very High',
    q: 'Differentiate Amavata and Sandhivata on Ama status and response to oil massage (Abhyanga).',
    opts: ['Amavata = Sama (worse with oil); Sandhivata = Nirama (better with oil)', 'Amavata = Nirama (loves oil); Sandhivata = Sama (hates oil)', 'Both worsen with warm sesame oil', 'Both are cured by cold packs alone'],
    ans: 0,
    modelAnswer: 'Amavata is a Sama disorder (Mandagni → Ama + Vata) with fever, heavy morning stiffness, and worsens with Abhyanga; start with Langhana, Ruksha Swedana (dry sand), and Shunthi. Sandhivata is Nirama Vata with dry crepitus, no fever, and improves markedly with Snehana, Swedana, and Basti.',
    source: 'Madhava Nidana 25 · Chakradatta 25'
  },
  {
    id: 'pyq:tamaka_sign', prof: '3rd', subject: 'Clinical', marks: '5M',
    freq: 'Very High',
    q: 'Explain the diagnostic significance of "Asino labhate saukhyam" and name one key herb.',
    opts: ['Relief sitting upright in Tamaka Shwasa · Vasa (vasicine)', 'Relief lying flat in Amlapitta · Yashtimadhu', 'Morning stiffness in Amavata · Guggulu', 'Excess turbid urine in Prameha · Haridra'],
    ans: 0,
    modelAnswer: '"Asino labhate saukhyam" (relief when sitting upright) is the hallmark symptom of Tamaka Shwasa (Vata-Kapha obstructing Pranavaha Srotas). Vasa (Justicia adhatoda), containing the bronchodilator vasicine, is a flagship single drug.',
    source: 'Charaka Chikitsa 17/55–62'
  },
  {
    id: 'pyq:prameha_sign', prof: '2nd', subject: 'Clinical', marks: '5M',
    freq: 'High',
    q: 'State the cardinal Lakshana of Prameha and the broad treatment rule for Sthula vs Krisha patients.',
    opts: ['Prabhuta Avila Mutrata · Sthula = Apatarpana, Krisha = Santarpana', 'Hrit-Kanthadaha · fasting for all', 'Panduta · bloodletting', 'Crepitus · ice massage'],
    ans: 0,
    modelAnswer: 'The cardinal sign of Prameha is "Prabhuta Avila Mutrata" (excessive turbid urination) due to Kapha and Abaddha Medas. Per Charaka, Sthula (obese) Pramehi receives Apatarpana/Shodhana + Vyayama (e.g., Nisha-Amalaki), while Krisha (lean) Pramehi receives Santarpana.',
    source: 'Charaka Chikitsa 6/15 · Madhava Nidana 33'
  }
];

export function calcDaysToExam(examDateStr, now = new Date()) {
  if (!examDateStr) return null;
  const parts = String(examDateStr).split('-').map(Number);
  if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) return null;
  const target = new Date(parts[0], parts[1] - 1, parts[2]);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

/** Deterministic daily 10-question challenge seeded by string seed (shared via URL). */
export function pickChallengeItems(pool, seedStr, count = 10) {
  let seed = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    seed ^= seedStr.charCodeAt(i);
    seed = Math.imul(seed, 16777619) >>> 0;
  }
  const rand = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const copy = pool.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

/** Builds Today's focused 10-minute session: due reviews + new PYQs for chosen prof/subject. */
export function buildTodayPlan(state, { prof = '1st', subject = 'all', now = new Date(), maxDue = 4, maxPyq = 5 } = {}) {
  const allowedSubjects = subject === 'all'
    ? new Set(NCISM_SYLLABUS[prof]?.subjects || [])
    : new Set([subject]);

  const dueCards = Object.values(state.cards || {})
    .filter(c => new Date(c.fsrs.due).getTime() <= now.getTime())
    .filter(c => allowedSubjects.size === 0 || allowedSubjects.has(c.cat))
    .sort((a, b) => new Date(a.fsrs.due) - new Date(b.fsrs.due))
    .slice(0, maxDue)
    .map(c => ({ kind: 'review', id: c.id, card: c }));

  const pyqs = PYQ_BANK
    .filter(p => (subject === 'all' ? (p.prof === prof || allowedSubjects.has(p.subject)) : p.subject === subject))
    .sort((a, b) => {
      const attA = state.cards[a.id]?.attempts || 0;
      const attB = state.cards[b.id]?.attempts || 0;
      if (attA !== attB) return attA - attB; // prioritize unseen PYQs first
      const rank = { 'Very High': 0, 'High': 1, 'Frequent': 2 };
      return (rank[a.freq] ?? 3) - (rank[b.freq] ?? 3);
    })
    .slice(0, maxPyq)
    .map(p => ({ kind: 'pyq', id: p.id, pyq: p }));

  return [...dueCards, ...pyqs];
}

export function findWeakestSubject(state, prof = '1st') {
  const subjects = NCISM_SYLLABUS[prof]?.subjects || Object.keys(state.mastery || {});
  let weakest = null;
  let lowest = Infinity;
  for (const s of subjects) {
    const m = state.mastery?.[s] || { ok: 0, miss: 0 };
    const total = m.ok + m.miss;
    const acc = total === 0 ? -1 : m.ok / total;
    if (acc < lowest) { lowest = acc; weakest = { subject: s, total, pct: total ? Math.round((m.ok / total) * 100) : null }; }
  }
  return weakest;
}

export function formatMistakeReport({ id, prompt, note = '', source = '' }) {
  return [
    `VaidyaQuest mistake report`,
    `Card: ${id}`,
    `Question: ${prompt}`,
    source ? `Source: ${source}` : '',
    note ? `Note: ${note}` : ''
  ].filter(Boolean).join('\n');
}
