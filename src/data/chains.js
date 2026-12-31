// 10 Cross-Domain 5-Link BAMS Domino Chains
// Every chain connects Anatomy -> Physiology/Dosha -> Marma/Stage -> Exam Trap -> Herb/Rx
// Completing a chain auto-synthesizes a ready-to-write 10-mark exam answer paragraph!

export const CHAINS = [
  {
    id: 'hridaya',
    title: 'Cardiac Pulse',
    prof: '1st–2nd Prof',
    domain: 'Rachana · Kriya · Dravyaguna',
    links: [
      { role: 'Organ', clue: 'Four-chamber muscular pump sitting 2/3 left of midline; one of the Trimarmas.', answer: 'Hridaya', accept: ['hridaya', 'heart', 'hriday'], hint: 'Starts with H · Sanskrit for Heart' },
      { role: 'Chamber', clue: 'Thickest-walled chamber (~3x RV) forming the apex at the Left 5th ICS.', answer: 'Left Ventricle', accept: ['left ventricle', 'lv', 'vama nilaya'], hint: '2 words · forms the cardiac apex' },
      { role: 'Force', clue: 'Subtype of Vata that propels Rasa-Rakta from the heart to the entire body.', answer: 'Vyana Vayu', accept: ['vyana vayu', 'vyana', 'vyan'], hint: 'Circulating Vata subtype' },
      { role: 'Trap', clue: 'Phase of the cardiac cycle when coronary arteries receive MOST of their blood.', answer: 'Diastole', accept: ['diastole', 'ventricular diastole'], hint: 'Relaxation phase (not systole!)' },
      { role: 'Herb', clue: 'Combretaceae bark drug prized as the premier Hridya (cardioprotective) tonic.', answer: 'Arjuna', accept: ['arjuna', 'terminalia arjuna', 'arjun'], hint: 'Terminalia ______' }
    ],
    examLine: 'Hridaya (heart) is a Trimarma whose apex is formed by the thick Left Ventricle. Its continuous circulation parallels Vyana Vayu propelling Rasa-Rakta, while its own coronary arteries fill predominantly during ventricular diastole. Clinically, Arjuna (Terminalia arjuna, Combretaceae) is the classical Hridya bark of choice.'
  },
  {
    id: 'amavata',
    title: 'Morning Stiffness',
    prof: '2nd–3rd Prof',
    domain: 'Nidana · Kayachikitsa · Dravyaguna',
    links: [
      { role: 'Root Cause', clue: 'Sluggish digestive fire that produces toxic undigested metabolic residue.', answer: 'Mandagni', accept: ['mandagni', 'low agni', 'agni mandya', 'agnimandya'], hint: 'Slow / weak Agni' },
      { role: 'Toxin', clue: 'Sticky, heavy, unassimilated essence brewed by weak Agni that jams Srotas.', answer: 'Ama', accept: ['ama', 'aam'], hint: '3-letter core pathology word' },
      { role: 'Disease', clue: 'Rheumatoid-like disorder with symmetrical morning finger stiffness & shifting pain.', answer: 'Amavata', accept: ['amavata', 'amavat', 'rheumatoid arthritis'], hint: 'Ama + Vata' },
      { role: 'Trap', clue: 'First-line therapy that MUST be avoided initially (worsens Ama!) unlike Sandhivata.', answer: 'Oil Massage', accept: ['oil massage', 'abhyanga', 'snehana', 'oil'], hint: 'Ayurvedic term: Abhyanga / Snehana' },
      { role: 'Herb', clue: 'Universal dry ginger rhizome (Vishwabheshaja) that ignites Agni & digests Ama.', answer: 'Shunthi', accept: ['shunthi', 'sunthi', 'ginger', 'zingiber officinale'], hint: 'Dry ginger in Ayurveda' }
    ],
    examLine: 'In Amavata, Mandagni generates sticky Ama that circulates via Vata and lodges in joint spaces (Sandhi). Unlike Nirama Sandhivata, acute oil massage (Abhyanga/Snehana) worsens Ama — therapy begins with Langhana, Ruksha Swedana, and Deepana-Pachana herbs led by Shunthi (Zingiber officinale).'
  },
  {
    id: 'pippali_trap',
    title: 'The Katu Paradox',
    prof: '2nd Prof',
    domain: 'Dravyaguna · Rasa-Panchaka',
    links: [
      { role: 'Rasa', clue: 'Pungent taste (Agni + Vayu mahabhuta) that usually signals hot potency.', answer: 'Katu', accept: ['katu', 'pungent'], hint: '1 of the 6 Rasas' },
      { role: 'Exception', clue: 'Piperaceae fruit famous for breaking the Katu = Ushna Virya expectation.', answer: 'Pippali', accept: ['pippali', 'piper longum', 'long pepper'], hint: 'Used in Trikatu & Vardhamana' },
      { role: 'Virya', clue: 'Surprising potency of Pippali (neither fiercely hot nor strictly icy cold).', answer: 'Anushna-Sheeta', accept: ['anushna sheeta', 'anushna-sheeta', 'anushnasheeta', 'sheeta'], hint: 'Slightly-cool / not-hot potency' },
      { role: 'Vipaka', clue: 'Unexpected sweet post-digestive effect that makes Pippali a safe Rasayana.', answer: 'Madhura', accept: ['madhura', 'sweet', 'madhur'], hint: 'Opposite of pungent' },
      { role: 'Sister Trap', clue: 'Sour (Amla) fruit that ALSO defies expectation by carrying Sheeta Virya.', answer: 'Amalaki', accept: ['amalaki', 'amla', 'phyllanthus emblica'], hint: 'Chyawanprash base fruit' }
    ],
    examLine: 'In Rasa-Panchaka exams, Pippali (Piper longum, Piperaceae) is the top exception: despite Katu Rasa, it has Anushna-Sheeta Virya and Madhura Vipaka. Similarly, Amalaki (Phyllanthus emblica) tastes predominantly Amla (sour) yet exerts cooling Sheeta Virya.'
  },
  {
    id: 'trimarma',
    title: 'The Three Vital Hubs',
    prof: '1st Prof',
    domain: 'Marma Vigyan · Rachana',
    links: [
      { role: 'Count', clue: 'Total number of Marmas enumerated in Sushruta Samhita.', answer: '107', accept: ['107', 'one hundred seven'], hint: 'Mamsa(11)+Sira(41)+Snayu(27)+Asthi(8)+Sandhi(20)' },
      { role: 'Triad', clue: 'Name for the three supreme vital hubs: Shiras, Hridaya, and Basti.', answer: 'Trimarma', accept: ['trimarma', 'tri marma', 'mahamarma'], hint: 'Three + Marma' },
      { role: 'Pelvic Hub', clue: 'Urinary bladder Marma (4 angula) classified as Sadya Pranahara.', answer: 'Basti', accept: ['basti', 'urinary bladder', 'bladder'], hint: 'Starts with B' },
      { role: 'Trap', clue: 'Tissue category of Basti Marma (NOT Sira Marma like Hridaya & Nabhi!).', answer: 'Snayu', accept: ['snayu', 'snayu marma', 'ligament'], hint: 'Ligament/tendon category' },
      { role: 'Crown Hub', clue: 'King of all Marmas located at the vertex of the skull above suture junctions.', answer: 'Adhipati', accept: ['adhipati', 'adhipati marma'], hint: 'Literally means "Supreme Ruler"' }
    ],
    examLine: 'Sushruta describes 107 Marmas in total. Charaka highlights three Mahamarmas (Trimarma): Shiras, Hridaya, and Basti. A frequent viva trap is that while Hridaya and Nabhi are Sira Marmas, Basti is a Snayu Marma (4 angula, Sadya Pranahara). At the vertex sits Adhipati, the Sandhi Marma crowning the cranium.'
  },
  {
    id: 'swastha',
    title: 'Definition of Health',
    prof: '1st Prof',
    domain: 'Samhita · Kriya Sharir',
    links: [
      { role: 'Acharya', clue: 'Surgical pioneer who authored the classic definition of Swastha in Sutra 15/41.', answer: 'Sushruta', accept: ['sushruta', 'susruta', 'acharya sushruta'], hint: 'Father of Surgery' },
      { role: 'Physiology', clue: 'First anchor word meaning balanced Vata, Pitta, and Kapha.', answer: 'Samadosha', accept: ['samadosha', 'samadoshah', 'samadosa'], hint: 'Sama + ______' },
      { role: 'Metabolism', clue: 'Second anchor word meaning balanced digestive and cellular fire.', answer: 'Samagni', accept: ['samagni', 'samagnishcha', 'samagnih'], hint: 'Sama + Agni' },
      { role: 'Mind & Soul', clue: 'Keyword describing cheerful, serene Atma, Indriya, and Manas.', answer: 'Prasanna', accept: ['prasanna', 'prasannatmendriyamanah'], hint: '3 Samas + 1 ________' },
      { role: 'Outcome', clue: 'Final word literally meaning "established in one’s true self" (healthy).', answer: 'Swastha', accept: ['swastha', 'svastha'], hint: 'Swa + Stha' }
    ],
    examLine: 'Per Sushruta Sutra 15/41 ("Samadoshah samagnishcha..."), true health (Swastha) requires balanced Doshas (Samadosha), balanced Agni (Samagni), balanced Dhatu-Mala functions, and serene soul, senses, and mind (Prasanna Atma-Indriya-Manas) — expanding beyond WHO’s bio-psycho-social model.'
  },
  {
    id: 'renal_axis',
    title: 'Fluid & Filtration',
    prof: '1st–2nd Prof',
    domain: 'Rachana · Kriya · Dravyaguna',
    links: [
      { role: 'Organ', clue: 'Paired retroperitoneal organs generating ~125 mL/min GFR (Mutravaha Srotas).', answer: 'Kidney', accept: ['kidney', 'kidneys', 'vrikka'], hint: 'Sanskrit: Vrikka' },
      { role: 'Hilum Rule', clue: '3-letter anterior-to-posterior order of structures entering the renal hilum.', answer: 'VAP', accept: ['vap', 'v-a-p', 'vein artery pelvis'], hint: 'Vein, Artery, Pelvis' },
      { role: 'Pathology', clue: 'Edema / water retention presenting with puffy swelling in extremities.', answer: 'Shotha', accept: ['shotha', 'sotha', 'edema', 'oedema'], hint: 'Classical word for swelling' },
      { role: 'Karma', clue: 'Ayurvedic pharmacological action meaning diuretic (promoting urine output).', answer: 'Mutrala', accept: ['mutrala', 'mutral', 'diuretic'], hint: 'Derived from Mutra' },
      { role: 'Herb', clue: 'Nyctaginaceae herb meaning "renews the body anew" — premier anti-edema agent.', answer: 'Punarnava', accept: ['punarnava', 'boerhavia diffusa'], hint: 'Used in Punarnava Mandura' }
    ],
    examLine: 'The kidneys (Vrikka) drive Mutravaha filtration with a normal GFR of ~125 mL/min; at the hilum, structures run anterior-to-posterior as V-A-P (Vein, Artery, Pelvis). In fluid-retention states (Shotha), Mutrala (diuretic) therapy centers on Punarnava (Boerhavia diffusa).'
  },
  {
    id: 'vata_axis',
    title: 'The Wind Blueprint',
    prof: '1st Prof',
    domain: 'Kriya Sharir · Chikitsa',
    links: [
      { role: 'Prime Seat', clue: 'Large intestine headquarters of Vata Dosha (and target of enema therapy).', answer: 'Pakvashaya', accept: ['pakvashaya', 'pakwashaya', 'colon', 'large intestine'], hint: 'Ayurvedic name for colon' },
      { role: 'Core Guna', clue: 'Primary dry quality listed FIRST in Ashtanga Hridaya 1/11 ("Ruksho laghuh...").', answer: 'Ruksha', accept: ['ruksha', 'ruksho', 'dry'], hint: 'Opposite of Snigdha (oily)' },
      { role: 'Joint Disease', clue: 'Degenerative knee osteoarthritis with crepitus relieved by warm oil massage.', answer: 'Sandhivata', accept: ['sandhivata', 'sandhivat', 'osteoarthritis'], hint: 'Sandhi + Vata (Nirama)' },
      { role: 'Supreme Rx', clue: 'Medicated enema honored as "Ardhachikitsa" (half of all medical treatment).', answer: 'Basti', accept: ['basti', 'vasti', 'enema'], hint: 'Panchakarma #1 for Vata' },
      { role: 'Herb', clue: 'Solanaceae root giving stallion stamina, Balya strength, and sleep relief.', answer: 'Ashwagandha', accept: ['ashwagandha', 'withania somnifera'], hint: 'Literally "smell of a horse"' }
    ],
    examLine: 'Vata resides primarily in Pakvashaya (large intestine) and exhibits Ruksha, Laghu, Sheeta, Khara, Sukshma, and Cala gunas (AH 1/11). In Nirama degenerative joint pain (Sandhivata), warm oil and Basti (Ardhachikitsa) alongside Ashwagandha (Withania somnifera) restore balance.'
  },
  {
    id: 'asthma_axis',
    title: 'Midnight Wheeze',
    prof: '2nd–3rd Prof',
    domain: 'Nidana · Dravyaguna',
    links: [
      { role: 'Channel', clue: 'Respiratory channel carrying Prana Vayu to and from the lungs.', answer: 'Pranavaha', accept: ['pranavaha', 'pranavaha srotas'], hint: 'Prana + vaha' },
      { role: 'Dosha Pair', clue: 'Two doshas collaborating to clog airways and drive upward Pratiloma Vayu.', answer: 'Vata-Kapha', accept: ['vata kapha', 'vata-kapha', 'kapha vata', 'kapha-vata'], hint: 'Cold dry + Cold sticky' },
      { role: 'Disease', clue: 'Episodic nocturnal dyspnea classically relieved by sitting upright.', answer: 'Tamaka Shwasa', accept: ['tamaka shwasa', 'tamaka', 'shwasa', 'asthma'], hint: 'Clue: "Asino labhate saukhyam"' },
      { role: 'Alkaloid', clue: 'Key bronchodilator compound found inside Justicia adhatoda leaves.', answer: 'Vasicine', accept: ['vasicine', 'vasicin'], hint: 'Named after Vasa' },
      { role: 'Herb', clue: 'Acanthaceae leaf famed for stopping both chronic cough & bleeding Raktapitta.', answer: 'Vasa', accept: ['vasa', 'adulsa', 'justicia adhatoda', 'vasaka'], hint: '4-letter lung savior' }
    ],
    examLine: 'Tamaka Shwasa arises from Vata-Kapha vitiation obstructing Pranavaha Srotas, classically presenting with "Asino labhate saukhyam" (relief sitting upright). Vasa (Justicia adhatoda), rich in the bronchodilator alkaloid vasicine, acts as both Kasahara and Raktapittahara.'
  }
];

// Deterministic daily chain selector (same challenge for everyone on campus today!)
export function getDailyChainIndex(date = new Date()) {
  const epochDay = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return epochDay % CHAINS.length;
}

export function getDailyNumber(date = new Date()) {
  const base = Date.UTC(2026, 11, 1); // Day #1 launch baseline
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.max(1, Math.floor((today - base) / 86400000) + 1);
}
