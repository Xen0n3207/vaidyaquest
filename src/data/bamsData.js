// Real BodyParts3D mesh keys -> High-Yield BAMS + Backbencher Memory Hooks
export const ANATOMY_CURRICULUM = [
  // ---- ORGANS ----
  {
    key: 'heart', name: 'Heart', sanskrit: 'Hridaya', system: 'organs', prof: '1st Prof',
    clue: '4-chamber muscular pump in the middle mediastinum driving Rasa-Rakta across the body.',
    hook: 'Think of your canteen manager: never sleeps, pumps nonstop, and collapses if the coronary supply gets jammed during DIASTOLE!',
    ayu: 'One of Charaka’s Trimarmas (Sira Marma, 4 angula, Sadya Pranahara); prime seat of Sadhaka Pitta, Vyana Vayu & Ojas.',
    trap: 'Apex = Left Ventricle ONLY (Left 5th ICS). Anterior surface = mostly Right Ventricle!'
  },
  {
    key: 'liver', name: 'Liver', sanskrit: 'Yakrit', system: 'organs', prof: '1st Prof',
    clue: 'Largest internal gland in the RUQ producing bile, detoxifying drugs, and receiving portal venous blood.',
    hook: 'The body’s ultimate hostel roommate who cleans up every bad food decision (alcohol, spicy mess food, meds) at 3 AM.',
    ayu: 'Root (Moola) of Raktavaha Srotas & prime seat of Ranjaka Pitta (Sushruta) turning Rasa into Rakta.',
    trap: 'Bare area of liver has NO peritoneum. Functional lobes split by Cantlie’s line (NOT falciform ligament!).'
  },
  {
    key: 'spleen', name: 'Spleen', sanskrit: 'Pliha', system: 'organs', prof: '1st Prof',
    clue: 'Purple lymphoid organ under ribs 9–11 in the LUQ filtering aged RBCs ("graveyard of erythrocytes").',
    hook: 'Spleen = "1-3-5-7-9-11" odd-number legend! 1" thick, 3" wide, 5" long, 7 oz, ribs 9 to 11. Easy 2 marks!',
    ayu: 'Co-Moola of Raktavaha Srotas alongside Yakrit (Yakrit-Pliha); enlarged in chronic malaria/Jwara (Plihodara).',
    trap: 'Notched SUPERIOR border — palpate diagonally toward right iliac fossa when enlarged!'
  },
  {
    key: 'brain', name: 'Brain', sanskrit: 'Mastishka', system: 'organs', prof: '1st Prof',
    clue: 'Master cerebral cortex controlling speech, sensory perception, memory, movement & higher intellect.',
    hook: 'The CEO who takes all the credit while the Spinal Cord and Brainstem do the night-shift labor.',
    ayu: 'Houses Dhi-Dhriti-Smriti & Indriya coordination; externally crowned by Adhipati & Sthapani Marmas (Trimarma: Shiras).',
    trap: 'Broca area (44,45) = motor speech; Wernicke (22) = comprehension ("word salad" if damaged!).'
  },
  {
    key: 'cerebellum', name: 'Cerebellum', sanskrit: 'Laghu-Mastishka', system: 'organs', prof: '1st Prof',
    clue: 'Posterior fossa "little brain" coordinating balance, posture, muscle tone & smooth voluntary movement.',
    hook: 'Gets knocked offline first when someone drinks — swaying walk, missed nose-touch, slurred speech = cerebellar signs!',
    ayu: 'Maintains harmonious Vata-governed Gati & Chesta (balanced movement without tremors).',
    trap: 'Cerebellar lesions cause IPSILATERAL signs (same side!) unlike cerebral hemisphere strokes.'
  },
  {
    key: 'brainstem', name: 'Brainstem', sanskrit: 'Mastishka-Stambha', system: 'organs', prof: '1st Prof',
    clue: 'Midbrain, pons & medulla governing breathing, heartbeat, swallowing & cranial nerves III–XII.',
    hook: 'The Wi-Fi router of staying alive — pull this plug and breathing + BP stop instantly.',
    ayu: 'Autonomic axis deeply tied to Prana Vayu survival reflexes.',
    trap: 'Medulla decussation of pyramids = why right brain moves left hand!'
  },
  {
    key: 'lung_r', name: 'Right Lung', sanskrit: 'Dakshina Phuphphusa', system: 'organs', prof: '1st Prof',
    clue: '3-lobed spongy respiratory organ (superior, middle, inferior) separated by oblique & horizontal fissures.',
    hook: 'RIGHT lung is shorter & wider (3 lobes) because the giant Liver is pushing up from downstairs like a noisy neighbor!',
    ayu: 'Key organ of Pranavaha Srotas exchanging Ambarapiyusha (oxygen) into Rakta.',
    trap: 'Right main bronchus is wider, shorter & more vertical → swallowed peanuts/coins go to RIGHT lung!'
  },
  {
    key: 'trachea', name: 'Trachea', sanskrit: 'Shwasanali', system: 'organs', prof: '1st Prof',
    clue: 'Windpipe lined with C-shaped hyaline cartilage rings from C6 down to T4/T5 carina.',
    hook: 'Vacuum-cleaner hose! Cartilage rings are C-shaped (open posteriorly) so your esophagus can stretch when you swallow a giant samosa.',
    ayu: 'Prime Pranavaha conduit carrying Prana Vayu down to Phuphphusa.',
    trap: 'Carina bifurcation sits at the sternal angle (Angle of Louis, T4-T5)!'
  },
  {
    key: 'stomach', name: 'Stomach', sanskrit: 'Amashaya', system: 'organs', prof: '1st Prof',
    clue: 'J-shaped muscular sac storing food and secreting HCl, pepsin & intrinsic factor (for B12).',
    hook: 'Acid DJ booth! Parietal cells blast HCl + intrinsic factor; without intrinsic factor → Pernicious Anemia.',
    ayu: 'Upper Amashaya = seat of Kledaka Kapha; lower Pachyamanashaya = site of Pachaka Pitta & Jatharagni!',
    trap: 'Left vagus = ANTERIOR wall; Right vagus = POSTERIOR wall (LARP mnemonic!).'
  },
  {
    key: 'pancreas', name: 'Pancreas', sanskrit: 'Agnyashaya', system: 'organs', prof: '1st Prof',
    clue: 'Retroperitoneal leaf-shaped mixed gland: exocrine digestive enzymes + endocrine Insulin/Glucagon.',
    hook: 'Double-agent organ: feeds the gut by day (amylase/lipase), bosses blood sugar by night (Islets of Langerhans).',
    ayu: 'Directly mirrors Pachaka Pitta & Agni regulation — dysfunction links closely to Prameha & Grahani.',
    trap: 'Head sits snugly inside C-loop of duodenum; pancreatic tail is the ONLY intraperitoneal part!'
  },
  {
    key: 'gallbladder', name: 'Gallbladder', sanskrit: 'Pittashaya', system: 'organs', prof: '1st Prof',
    clue: 'Pear-shaped sac under liver concentrating & storing bile; contracts on CCK signal after fatty meals.',
    hook: 'Does NOT make bile — it just stores & concentrates it like a thermos flask waiting for butter paneer!',
    ayu: 'Reservoir of drava Pitta (accha Pitta) released for Sneha digestion.',
    trap: 'Murphy’s sign positive in acute cholecystitis; Cystic artery runs inside Calot’s triangle!'
  },
  {
    key: 'kidney_r', name: 'Right Kidney', sanskrit: 'Dakshina Vrikka', system: 'organs', prof: '1st Prof',
    clue: 'Bean-shaped retroperitoneal filtration organ (125 mL/min GFR) sitting slightly lower than the left.',
    hook: 'Right kidney sits 1–2 cm LOWER because the big Liver sits on its head. Hilum order front→back: V-A-P (Vein, Artery, Pelvis)!',
    ayu: 'Key Mutravaha Srotas organ balancing Kleda & filtering Drava-Mala (Mutra).',
    trap: 'Left renal vein is longer (crosses aorta under SMA → Nutcracker trap!).'
  },
  {
    key: 'bladder', name: 'Urinary Bladder', sanskrit: 'Basti', system: 'organs', prof: '1st Prof',
    clue: 'Hollow detrusor-lined pelvic reservoir holding ~300–500 mL urine; inner smooth floor forms Trigone.',
    hook: 'Basti is the classic VIP Marma — surgeons respect it like a red laser wire!',
    ayu: 'One of the 3 Mahamarmas (Trimarma: Shiras, Hridaya, Basti)! SNAYU Marma, 4 angula, Sadya Pranahara.',
    trap: 'Basti is SNAYU Marma (NOT Sira Marma — unlike Hridaya & Nabhi!). Huge NCISM MCQ trap.'
  },
  {
    key: 'small_intestine', name: 'Small Intestine', sanskrit: 'Kshudrantra / Grahani', system: 'organs', prof: '1st Prof',
    clue: '6-meter coiled tube (duodenum, jejunum, ileum) where 90% of nutrient absorption occurs via villi.',
    hook: 'Longer than your campus corridor! Jejunum = red/thick/big villi; Ileum = Peyer’s patches & absorbs Vitamin B12 + bile salts.',
    ayu: 'Grahani ("holds food while Agni digests") — seat of Jatharagni & Samana Vayu.',
    trap: 'Duodenal papilla (Sphincter of Oddi) opens into the 2nd (descending) part of duodenum!'
  },
  {
    key: 'colon', name: 'Large Intestine', sanskrit: 'Pakvashaya / Brihadantra', system: 'organs', prof: '1st Prof',
    clue: 'Wide frame-shaped gut with taeniae coli & haustra absorbing water/electrolytes & forming stool.',
    hook: 'Taeniae coli + Haustra + Appendices epiploicae = 3 instant viva giveaways to tell colon apart from small gut.',
    ayu: 'Pakvashaya = PRIME STHANA of Vata Dosha (Apana Vayu) — site of Purisha formation & Basti therapy!',
    trap: 'Basti (enema) targets Pakvashaya directly — called Ardhachikitsa (half of all medicine!).'
  },
  {
    key: 'appendix', name: 'Appendix', sanskrit: 'Unduka Puccha', system: 'organs', prof: '1st Prof',
    clue: 'Lymphoid blind pouch attached to posteromedial cecum; surface landmark = McBurney’s point.',
    hook: 'McBurney’s point = 1/3rd from ASIS to Umbilicus on the RIGHT. Press it → pain jumps → appendicitis!',
    ayu: 'Correlated to localized Krimi/Vidradhi/Shula presentations in right Vankshana-Koshtha.',
    trap: 'Most common position = Retrocecal (~65%!), which can mask classic front tenderness!'
  },
  {
    key: 'diaphragm', name: 'Diaphragm', sanskrit: 'Mahaprachira', system: 'muscles', prof: '1st Prof',
    clue: 'Dome-shaped main breathing muscle separating thorax & abdomen; innervated by Phrenic nerve (C3–C5).',
    hook: '"C3, 4, 5 keeps the diaphragm alive!" Three big holes: T8 (IVC), T10 (Esophagus), T12 (Aorta) — count letters: VenaCava=8, Oesophagus=10, AorticHiatus=12!',
    ayu: 'Drives Prana & Apana mechanical pressure pump for breathing and evacuation.',
    trap: 'Diaphragmatic irritation causes REFERRED pain to the RIGHT shoulder tip (C3–C5 supraclavicular nerves!).'
  },
  // ---- SKELETON ----
  {
    key: 'skull', name: 'Skull', sanskrit: 'Kapala / Karoti', system: 'skeleton', prof: '1st Prof',
    clue: 'Cranial vault (8 bones) + facial skeleton (14 bones) shielding brain & sensory organs.',
    hook: '22 total skull bones (8 cranium + 14 face). Remember "PEST OF 6" for cranium: Parietal(2), Ethmoid, Sphenoid, Temporal(2), Occipital, Frontal!',
    ayu: 'Houses Shiras Trimarma, Adhipati (crown) & Shankha (temple/pterion) Marmas.',
    trap: 'Pterion (temple H-junction) hides the middle meningeal artery → extradural hematoma with lucid interval!'
  },
  {
    key: 'mandible', name: 'Mandible', sanskrit: 'Hanu Asthi', system: 'skeleton', prof: '1st Prof',
    clue: 'Largest, strongest & ONLY movable facial bone forming the TMJ hinge.',
    hook: 'The ONLY jawbone that moves when you argue with the hostel warden about mess food!',
    ayu: 'Forms Hanu Sandhi (important Chesta-Sandhi & seat of Hanugraha in Vata disorders).',
    trap: 'Inferior alveolar nerve runs inside the mandibular canal → classic dental block target!'
  },
  {
    key: 'clavicle_r', name: 'Clavicle', sanskrit: 'Akshaka Asthi', system: 'skeleton', prof: '1st Prof',
    clue: 'S-shaped collar strut transmitting arm force to sternum; FIRST bone to ossify (5th–6th week).',
    hook: 'Collarbone = the "Most Broken Bone" + "Rule-Breaker" (NO medullary cavity, subcutaneous, membranous ossification!).',
    ayu: 'Marks the Jatru/Urdhvajatru border dividing head-neck disorders (Shalakya) from the trunk.',
    trap: 'Breaks most commonly at junction of medial 2/3rd & lateral 1/3rd!'
  },
  {
    key: 'sternum', name: 'Sternum', sanskrit: 'Urah-Phalaka', system: 'skeleton', prof: '1st Prof',
    clue: 'Dagger-shaped flat bone (manubrium, body, xiphoid) anchoring ribs 1–7 and protecting heart.',
    hook: 'Angle of Louis (manubriosternal joint) = GPS cheat code: 2nd rib + T4/T5 + Tracheal carina + Aortic arch ALL live here!',
    ayu: 'Shields Hridaya Marma anteriorly inside Urah-Koshtha.',
    trap: 'Favorite site for adult bone-marrow biopsy (flat bone rich in red marrow!).'
  },
  {
    key: 'ribs_r', name: 'Ribs', sanskrit: 'Parshuka', system: 'skeleton', prof: '1st Prof',
    clue: '12 pairs of curved flat bones: 1–7 true, 8–10 false, 11–12 floating protecting lungs & heart.',
    hook: 'Intercostal neurovascular bundle hides in the costal groove TOP→BOTTOM: V-A-N! Always insert chest tubes ABOVE the rib to avoid slicing them.',
    ayu: 'Sushruta counts 72 Parshuka components (24 ribs + 24 arbuda + 24 sthalaka)! Classic BAMS viva question!',
    trap: 'BAMS Asthi count twist: Sushruta = 300 bones, Charaka = 360, Modern = 206!'
  },
  {
    key: 'humerus_r', name: 'Humerus', sanskrit: 'Praganda Asthi', system: 'skeleton', prof: '1st Prof',
    clue: 'Long bone of upper arm articulating with glenoid (shoulder) and radius/ulna (elbow).',
    hook: '3 Fracture = 3 Nerves cheat sheet! Surgical neck → Axillary · Midshaft → Radial (wrist drop!) · Medial epicondyle → Ulnar ("funny bone")!',
    ayu: 'Forms Bahu Sandhi & Kurpara axis; supports Kakshadhara region.',
    trap: 'Radial nerve spirals right inside the radial groove of midshaft!'
  },
  {
    key: 'femur_r', name: 'Femur', sanskrit: 'Uru Asthi', system: 'skeleton', prof: '1st Prof',
    clue: 'Longest, heaviest & strongest bone in the human body spanning hip to knee.',
    hook: 'Longer than a 3-hour morning Rachana lecture! Roughly 1/4th of your total height.',
    ayu: 'Key Asthi-Dhatu pillar carrying body weight (Uru-sandhi / Vankshana).',
    trap: 'Fracture neck of femur risks AVASCULAR necrosis of femoral head (retinacular arteries torn!).'
  },
  {
    key: 'patella_r', name: 'Patella', sanskrit: 'Janu-Kapalika', system: 'skeleton', prof: '1st Prof',
    clue: 'Largest sesamoid bone embedded inside quadriceps tendon shielding the knee joint.',
    hook: 'Knee shield! Only bone literally floating inside a tendon to boost your kick leverage by ~30%.',
    ayu: 'Directly guards JANU MARMA (Sandhi Marma, 3 angula, Vaikalyakara → injury causes lameness!).',
    trap: 'Dislocates LATERALLY most often (prevented by Vastus Medialis Obliquus — VMO!).'
  },
  {
    key: 'pelvis', name: 'Pelvis', sanskrit: 'Shroni', system: 'skeleton', prof: '1st Prof',
    clue: 'Weight-bearing ring (2 hip bones + sacrum + coccyx) sheltering bladder, rectum & reproductive organs.',
    hook: 'Male pelvis = narrow deep funnel (like a mug); Female pelvis = wide shallow bowl (like a thali, built for childbirth!).',
    ayu: 'Sushruta’s Shroni-Kati is the second major seat of Apana Vayu & Prasuti-Tantra pelvimetry.',
    trap: 'Subpubic angle: Female > 80–90°, Male < 70° — classic viva spotter!'
  },
  {
    key: 'spine_lumbar', name: 'Lumbar Spine', sanskrit: 'Kati-Prishta', system: 'skeleton', prof: '1st Prof',
    clue: '5 massive kidney-shaped vertebrae (L1–L5) carrying trunk load; prime site of disc prolapse.',
    hook: 'Spinal cord ENDS at L1–L2 (conus medullaris), so doctors stick lumbar puncture needles safely down at L3–L4 / L4–L5 (supracristal plane)!',
    ayu: 'Kati = classic target of Gridhrasi (sciatica) & Kati-Basti Vata therapy!',
    trap: 'Most common disc herniation = L4-L5 & L5-S1 (compressing L5 or S1 sciatic roots!).'
  },
  // ---- VESSELS & NERVES ----
  {
    key: 'aorta', name: 'Aorta', sanskrit: 'Mahadhamani', system: 'vessels', prof: '1st Prof',
    clue: 'Body’s largest elastic artery emerging from LV and branching into systemic circulation.',
    hook: 'Arch of Aorta branches left-to-right: B-C-S ("Big College Stress": Brachiocephalic → Left Common Carotid → Left Subclavian).',
    ayu: 'Primary trunk reflecting Sushruta’s 10 upward/downward/oblique Dashamula Dhamanis.',
    trap: 'Abdominal aorta splits into common iliac arteries at L4!'
  },
  {
    key: 'coronary_arteries', name: 'Coronary Arteries', sanskrit: 'Hrid-dhamani', system: 'vessels', prof: '1st Prof',
    clue: 'Arise just above aortic valve sinuses to supply oxygenated blood to heart muscle itself.',
    hook: 'Selfless or ironic? They feed the heart ONLY when it relaxes (DIASTOLE) — rest first, eat later!',
    ayu: 'Obstruction causes Kapha-Meda Avarana & severe Vataja Hridroga (angina/MI).',
    trap: 'LAD ("widow-maker") supplies anterior 2/3 of septum & apex!'
  },
  {
    key: 'vena_cava_superior', name: 'Superior Vena Cava', sanskrit: 'Urdhva Mahashira', system: 'vessels', prof: '1st Prof',
    clue: 'Valveless giant vein returning blood from head, neck & upper limbs into Right Atrium.',
    hook: 'No valves inside SVC — gravity + breathing suction pull blood straight home to RA.',
    ayu: 'Major returning Sira draining Urdhvajatru venous Rasa-Rakta back to Hridaya.',
    trap: 'Formed behind right 1st costal cartilage by Right + Left Brachiocephalic veins.'
  },
  {
    key: 'spinal_cord', name: 'Spinal Cord', sanskrit: 'Sushumna Nadi / Merurajju', system: 'nerves', prof: '1st Prof',
    clue: 'Cylindrical CNS highway inside vertebral canal relaying motor/sensory tracts & reflexes.',
    hook: 'Remember: starts at foramen magnum, STOPS at L1–L2! Below L2 it’s just a horse-tail bundle of nerves (cauda equina).',
    ayu: 'Classical structural axis correlated with Sushumna & central Vata-Vaha Nadi pathways.',
    trap: '31 pairs of spinal nerves: C8, T12, L5, S5, Co1 (YES — 8 cervical nerves for only 7 bones!).'
  },
  // ---- MUSCLES ----
  {
    key: 'deltoid_r', name: 'Deltoid', sanskrit: 'Skandha Peshi', system: 'muscles', prof: '1st Prof',
    clue: 'Triangular shoulder cap abducting arm (15°–90°); classic IM injection site.',
    hook: 'Every vaccine needle lands here! Watch out for Axillary nerve + posterior circumflex humeral artery wrapping around underneath.',
    ayu: 'Protects Amsa / Amsaphalaka region.',
    trap: '0°–15° abduction is done by SUPRASPINATUS, NOT Deltoid!'
  },
  {
    key: 'quadriceps_r', name: 'Quadriceps', sanskrit: 'Uru-Agraga Peshi', system: 'muscles', prof: '1st Prof',
    clue: '4-headed front thigh extensor (Rectus femoris + 3 Vasti) supplied by Femoral nerve (L2–L4).',
    hook: 'Kick a football or stand up after squatting on a village bench — that’s pure Quads power!',
    ayu: 'Supports Uru-stambha & knee stability around Janu Sandhi.',
    trap: 'Rectus femoris is the ONLY quad that crosses both hip AND knee!'
  },
  {
    key: 'calf_r', name: 'Calf Muscles', sanskrit: 'Pindika Peshi', system: 'muscles', prof: '1st Prof',
    clue: 'Gastrocnemius + Soleus plantarflexors forming Achilles tendon; "peripheral heart" pumping leg veins.',
    hook: 'Soleus is literally your "2nd Heart" — squeeze it while studying at your desk so blood doesn’t pool & cause cramps!',
    ayu: 'Mid-calf hides Indrabasti Marma (Mamsa Marma, Kalantara Pranahara — blood loss risk!).',
    trap: 'Achilles tendon (Tendo calcaneus) is the thickest & strongest tendon in the human body!'
  }
];

// High-Yield Marma overlays mapped to REAL BodyParts3D mesh keys + offset [dx, dy, dz]
export const MARMA_PINS = [
  { id: 'adhipati', name: 'Adhipati', mesh: 'skull', off: [0, 0.11, 0], type: 'Sadya Pranahara', struct: 'Sandhi', size: '1/2 angula', color: '#ef4444', note: 'Crown/vertex — King of all Marmas (sagittal sinus).' },
  { id: 'sthapani', name: 'Sthapani', mesh: 'skull', off: [0, 0.015, 0.095], type: 'Vishalyaghna', struct: 'Sira', size: '1/2 angula', color: '#f97316', note: 'Between eyebrows — fatal ONLY when arrow/foreign body is pulled out!' },
  { id: 'shankha', name: 'Shankha', mesh: 'skull', off: [-0.078, 0.02, 0.03], type: 'Sadya Pranahara', struct: 'Asthi', size: '1/2 angula', color: '#ef4444', note: 'Temple/pterion — middle meningeal artery danger.' },
  { id: 'hridaya_m', name: 'Hridaya', mesh: 'heart', off: [0, 0.0, 0.07], type: 'Sadya Pranahara', struct: 'Sira', size: '4 angula', color: '#ef4444', note: 'Trimarma #2 — vital seat of Prana, Vyana & Ojas.' },
  { id: 'nabhi', name: 'Nabhi', mesh: 'small_intestine', off: [0, 0.02, 0.1], type: 'Sadya Pranahara', struct: 'Sira', size: '4 angula', color: '#ef4444', note: 'Umbilicus — root origin of Siras & Samana Vayu hub.' },
  { id: 'basti', name: 'Basti', mesh: 'bladder', off: [0, 0.01, 0.08], type: 'Sadya Pranahara', struct: 'Snayu', size: '4 angula', color: '#ef4444', note: 'Trimarma #3 — TRAP: SNAYU Marma (not Sira!).' },
  { id: 'kshipra', name: 'Kshipra', mesh: 'hand_r', off: [0, 0.01, 0.03], type: 'Kalantara', struct: 'Snayu', size: '1/2 angula', color: '#eab308', note: '1st web space (thumb–index) — convulsions risk.' },
  { id: 'indrabasti', name: 'Indrabasti', mesh: 'calf_r', off: [0, 0.0, -0.055], type: 'Kalantara', struct: 'Mamsa', size: '1/2 angula', color: '#eab308', note: 'Mid-calf belly — severe hemorrhage risk.' },
  { id: 'janu', name: 'Janu', mesh: 'patella_r', off: [0, 0, 0.035], type: 'Vaikalyakara', struct: 'Sandhi', size: '3 angula', color: '#38bdf8', note: 'Knee joint — injury causes Khanjata (lameness).' },
  { id: 'kati', name: 'Kukundara / Kati', mesh: 'spine_lumbar', off: [-0.06, -0.03, -0.07], type: 'Vaikalyakara', struct: 'Sandhi', size: '1/2 angula', color: '#38bdf8', note: 'Sacroiliac dimple — lower limb loss of sensation/movement.' }
];

// Herb Tinder Dating Profiles + Full Dravyaguna Matrix
export const DRAVYAS = [
  { id:'ashwagandha', name:'Ashwagandha', latin:'Withania somnifera', family:'Solanaceae', rasa:'Tikta, Katu, Madhura', virya:'Ushna', vipaka:'Madhura', dosha:'Vata-Kaphahara', karma:'Balya, Rasayana, Nidrajanana', part:'Moola', bio:'Smells like a horse, gives you stallion stamina & fixes 3 AM insomnia. Solanaceae family — yes, cousin of potato & tomato! 🥔', tags:['Ushna','Madhura Vipaka','V-K Calm'] },
  { id:'brahmi', name:'Brahmi', latin:'Bacopa monnieri', family:'Scrophulariaceae / Plantaginaceae', rasa:'Tikta', virya:'Sheeta', vipaka:'Madhura', dosha:'Tridoshahara (V-K)', karma:'Medhya, Smritivardhaka', part:'Panchanga', bio:'Your exam-week therapist. Chills out overheated Pitta brainwaves while upgrading RAM storage (Dhi-Dhriti-Smriti). 🧠', tags:['Sheeta','Medhya','Exam Savior'] },
  { id:'amalaki', name:'Amalaki', latin:'Phyllanthus emblica', family:'Phyllanthaceae / Euphorbiaceae', rasa:'Pancharasa (Alavana, Amla+)', virya:'Sheeta', vipaka:'Madhura', dosha:'Tridoshahara (Pitta+)', karma:'Rasayana, Chakshushya', part:'Phala', bio:'PLOT TWIST! Tastes sour AF (Amla) yet secretly ice-cool (Sheeta Virya). Literally the king of Rasayanas (Chyawanprash boss). 🧊', tags:['TRAP: Amla+Sheeta','Pitta Pacifier','Rasayana'] },
  { id:'haritaki', name:'Haritaki', latin:'Terminalia chebula', family:'Combretaceae', rasa:'Pancharasa (Alavana, Kashaya+)', virya:'Ushna', vipaka:'Madhura', dosha:'Tridoshahara (Vata+)', karma:'Anulomana, Deepana', part:'Phala', bio:'"Mother of all herbs." Will kick stubborn Apana Vata smoothly downward without drama. Part of the Combretaceae Terminalia squad!', tags:['Ushna','Anulomana','Triphala'] },
  { id:'vibhitaki', name:'Vibhitaki', latin:'Terminalia bellirica', family:'Combretaceae', rasa:'Kashaya', virya:'Ushna', vipaka:'Madhura', dosha:'Kapha-Pittahara', karma:'Chedana, Kasahara, Keshya', part:'Phala', bio:'Triphala’s chill 3rd bro who dries out extra Kapha & stops phlegmy coughs. Also loves your hair follicles!', tags:['Kashaya','Kapha Killer','Triphala'] },
  { id:'guduchi', name:'Guduchi', latin:'Tinospora cordifolia', family:'Menispermaceae', rasa:'Tikta, Kashaya', virya:'Ushna', vipaka:'Madhura', dosha:'Tridoshahara', karma:'Jwaraghna, Rasayana', part:'Kanda', bio:'Nicknamed "Amrita" (immortality vine). Bitter yet mysteriously HOT (Ushna Virya)! Wipes out viral fever hangovers.', tags:['TRAP: Tikta+Ushna','Fever Boss','Immunity'] },
  { id:'tulsi', name:'Tulsi', latin:'Ocimum sanctum', family:'Lamiaceae', rasa:'Katu, Tikta', virya:'Ushna', vipaka:'Katu', dosha:'Kapha-Vatahara', karma:'Shwasahara, Krimighna', part:'Patra, Beeja', bio:'Pure fire in every leaf: Katu-Tikta, Ushna, Katu! Melts chest congestion & basically keeps Indian grandmas happy since birth. 🔥', tags:['Katu-Ushna-Katu','Breath Hero','Lamiaceae'] },
  { id:'arjuna', name:'Arjuna', latin:'Terminalia arjuna', family:'Combretaceae', rasa:'Kashaya', virya:'Sheeta', vipaka:'Katu', dosha:'Kapha-Pittahara', karma:'Hridya, Sandhaniya', part:'Twak (Bark)', bio:'Heartbreak specialist. Strengthens myocardium like a loyal gym bro. Terminalia trio = Arjuna, Haritaki, Vibhitaki!', tags:['Hridya','Sheeta','Cardio King'] },
  { id:'guggulu', name:'Guggulu', latin:'Commiphora mukul', family:'Burseraceae', rasa:'Tikta, Katu', virya:'Ushna', vipaka:'Katu', dosha:'Tridoshahara (V-K)', karma:'Lekhana, Sandhaniya', part:'Niryasa (Resin)', bio:'Sticky tree resin that literally SCRAPES fat/lipids (Lekhana) out of clogged channels. Great for joints too!', tags:['Lekhana','Ushna','Resin'] },
  { id:'nimba', name:'Nimba', latin:'Azadirachta indica', family:'Meliaceae', rasa:'Tikta, Kashaya', virya:'Sheeta', vipaka:'Katu', dosha:'Kapha-Pittahara', karma:'Kushthaghna, Krimighna', part:'Twak, Patra', bio:'Brutally honest bitter ex energy — hurts your tongue for 2 seconds, clears pimples, itching & Pitta skin drama forever.', tags:['Sheeta','Skin Shield','Bitter AF'] },
  { id:'vasa', name:'Vasa', latin:'Justicia adhatoda', family:'Acanthaceae', rasa:'Tikta, Kashaya', virya:'Sheeta', vipaka:'Katu', dosha:'Kapha-Pittahara', karma:'Kasahara, Raktapittahara', part:'Patra', bio:'Has Vasicine bronchodilator flex. Famous quote: "No bleeding cough survives anywhere near Vasa!"', tags:['Raktapittahara','Lung Hero','Sheeta'] },
  { id:'pippali', name:'Pippali', latin:'Piper longum', family:'Piperaceae', rasa:'Katu', virya:'Anushna-Sheeta', vipaka:'Madhura', dosha:'Vata-Kaphahara', karma:'Rasayana, Kasahara', part:'Phala', bio:'BIGGEST BAMS EXAM TRAP! Pungent Katu pepper yet ANUSHNA-SHEETA Virya & MADHURA Vipaka! Examiners adore asking this.', tags:['TOP TRAP','Madhura Vipaka','Long Pepper'] },
  { id:'shunthi', name:'Shunthi', latin:'Zingiber officinale', family:'Zingiberaceae', rasa:'Katu', virya:'Ushna', vipaka:'Madhura', dosha:'Vata-Kaphahara', karma:'Deepana, Pachana, Amavatahara', part:'Kanda', bio:'"Vishwabheshaja" — universal ginger GOAT! Lights up lazy Mandagni & burns nasty morning Ama stiffness.', tags:['Ushna','Ama Destroyer','Deepana'] },
  { id:'yashtimadhu', name:'Yashtimadhu', latin:'Glycyrrhiza glabra', family:'Fabaceae', rasa:'Madhura', virya:'Sheeta', vipaka:'Madhura', dosha:'Vata-Pittahara', karma:'Kanthya, Varnya', part:'Moola', bio:'Sweetest red-flag-free herb alive: Madhura → Sheeta → Madhura! Coats acid burns & turns rough voices silky smooth.', tags:['Madhura Trio','Acid Cooler','Voice Herb'] },
  { id:'shatavari', name:'Shatavari', latin:'Asparagus racemosus', family:'Asparagaceae / Liliaceae', rasa:'Madhura, Tikta', virya:'Sheeta', vipaka:'Madhura', dosha:'Vata-Pittahara', karma:'Stanyajanana, Balya, Rasayana', part:'Moola', bio:'Cooling nourishing powerhouse for Artava/reproductive wellness & drained exhausted students running on chai.', tags:['Sheeta','Nourishing','Rasayana'] },
  { id:'punarnava', name:'Punarnava', latin:'Boerhavia diffusa', family:'Nyctaginaceae', rasa:'Madhura, Tikta, Kashaya', virya:'Ushna', vipaka:'Madhura', dosha:'Tridoshahara', karma:'Shothahara, Mutrala', part:'Moola', bio:'Literally means "makes the body brand new!" Flushes out puffy edema like your phone clearing 12 GB of WhatsApp cache.', tags:['Mutrala','Anti-Edema','Ushna'] }
];

// Patient swipe prompts (each has matches & anti-matches!)
export const TINDER_PATIENTS = [
  { name:'Arjun, 20 · Hostelite', mood:'Pitta Flare', problem:'Eating spicy instant noodles at 2 AM → sour acid burps, burning chest, angry at everyone. Needs cooling (Sheeta) soothing relief.', want: h => h.virya.includes('Sheeta') && (h.dosha.includes('Pitta') || h.id==='brahmi' || h.id==='yashtimadhu' || h.id==='amalaki' || h.id==='shatavari') },
  { name:'Meera, 55 · Joint Alert', mood:'Ama + Vata-Kapha', problem:'Swollen heavy morning fingers, sluggish digestion (Mandagni), thick tongue coat. Needs Ushna fire to burn Ama & Kapha.', want: h => h.virya.includes('Ushna') && (h.id==='shunthi' || h.id==='guggulu' || h.id==='punarnava' || h.id==='haritaki' || h.id==='tulsi' || h.id==='ashwagandha') },
  { name:'Kabir, 22 · Cough & Exam', mood:'Kapha Chest', problem:'Wheezing, thick phlegm, blocked nose right before viva week. Needs Kasahara or Shwasahara support.', want: h => h.karma.includes('Kasahara') || h.karma.includes('Shwasahara') },
  { name:'Exam Week Student, 19', mood:'Brain Fog & Stress', problem:'Zero sleep, brain buffering during Padartha, weak immunity or stressed nerves. Needs Rasayana, Medhya, or Balya.', want: h => h.karma.includes('Rasayana') || h.karma.includes('Medhya') || h.karma.includes('Balya') },
  { name:'Skin & Heart Clinic', mood:'Rakta-Pitta Flare', problem:'Acne/itching or palpitations and blood heat. Needs Sheeta-Virya skin or heart protection.', want: h => h.virya.includes('Sheeta') && (h.karma.includes('Hridya') || h.karma.includes('Kushthaghna') || h.karma.includes('Raktapittahara') || h.id==='amalaki') }
];

// Samhita Shlokas for Lo-Fi Beat Drop Karaoke + Cloze + Scramble
export const SHLOKAS = [
  {
    id:'swastha', ref:'Sushruta Sutra 15/41', tag:'1st Prof · Guaranteed Question',
    deva:'समदोषः समाग्निश्च समधातुमलक्रियः । प्रसन्नात्मेन्द्रियमनाः स्वस्थ इत्यभिधीयते ॥',
    padas:['samadoṣaḥ samāgniśca','samadhātumalakriyaḥ','prasannātmendriyamanāḥ','svastha ityabhidhīyate'],
    blanks:['samadoshah','samagnishcha','prasannatmendriyamanah','svastha'],
    meaning:'Balanced Doshas + Balanced Agni + Balanced Dhatu/Mala functions + Cheerful Soul, Senses & Mind = Truly Healthy (Swastha).',
    hook:'3 SAMAs + 1 PRASANNA = SWASTHA! Drop this in ANY intro to get instant examiner respect (+2 marks!).'
  },
  {
    id:'roga', ref:'Ashtanga Hridaya 1/20', tag:'Shortest Flex Shloka',
    deva:'रोगस्तु दोषवैषम्यं दोषसाम्यमरोगता ॥',
    padas:['rogastu','doṣavaiṣamyaṁ','doṣasāmyam','arogatā'],
    blanks:['rogastu','doshavaishamyam','doshasamyam','arogata'],
    meaning:'Disease = Dosha imbalance; Health = Dosha balance.',
    hook:'Only 4 words! Literally impossible to forget even at 3 AM before the paper.'
  },
  {
    id:'vata_guna', ref:'Ashtanga Hridaya 1/11', tag:'Viva #1 Hit',
    deva:'तत्र रूक्षो लघुः शीतः खरः सूक्ष्मश्चलोऽनिलः ॥',
    padas:['tatra rūkṣo','laghuḥ śītaḥ','kharaḥ sūkṣmaḥ','calo’nilaḥ'],
    blanks:['ruksho','laghuh','shitah','sukshmah'],
    meaning:'Vata is dry, light, cold, rough, subtle, and mobile.',
    hook:'R-L-S-K-S-C → "Really Light Sand Keeps Shifting Constantly" = Wind!'
  },
  {
    id:'pitta_guna', ref:'Ashtanga Hridaya 1/12', tag:'Viva #2 Hit',
    deva:'पित्तं सस्नेहतीक्ष्णोष्णं लघु विस्रं सरं द्रवम् ॥',
    padas:['pittaṁ sasneha','tīkṣṇoṣṇaṁ','laghu visraṁ','saraṁ dravam'],
    blanks:['tikshnoshnam','laghu','visram','dravam'],
    meaning:'Pitta is slightly oily, sharp, hot, light, fleshy-smelling, spreading, and liquid.',
    hook:'Trap: Pitta is SASNEHA (slightly oily), NOT Ruksha! Think hot spicy tadka oil.'
  },
  {
    id:'kapha_guna', ref:'Ashtanga Hridaya 1/13', tag:'Viva #3 Hit',
    deva:'स्निग्धः शीतो गुरुर्मन्दः श्लक्ष्णो मृत्स्नः स्थिरः कफः ॥',
    padas:['snigdhaḥ śīto','gururmandaḥ','ślakṣṇo mṛtsnaḥ','sthiraḥ kaphaḥ'],
    blanks:['snigdhah','shito','gururmandah','sthirah'],
    meaning:'Kapha is unctuous, cold, heavy, slow, smooth, slimy/sticky, and stable.',
    hook:'Wet cool clay — heavy, slow, sticky, unbothered. Opposite of Vata!'
  },
  {
    id:'tridosha', ref:'Ashtanga Hridaya 1/6', tag:'Core Pillar',
    deva:'वायुः पित्तं कफश्चेति त्रयो दोषाः समासतः । विकृताविकृता देहं घ्नन्ति ते वर्तयन्ति च ॥',
    padas:['vāyuḥ pittaṁ kaphaśceti','trayo doṣāḥ samāsataḥ','vikṛtāvikṛtā dehaṁ','ghnanti te vartayanti ca'],
    blanks:['trayo','doshah','ghnanti','vartayanti'],
    meaning:'Vata, Pitta, Kapha are the 3 Doshas; messed-up they wreck the body, balanced they sustain it.',
    hook:'Vikrita → Ghnanti (destroy); Avikrita → Vartayanti (maintain).'
  },
  {
    id:'ayu_def', ref:'Charaka Sutra 1/41', tag:'Padartha Gold',
    deva:'हिताहितं सुखं दुःखमायुस्तस्य हिताहितम् । मानं च तच्च यत्रोक्तमायुर्वेदः स उच्यते ॥',
    padas:['hitāhitaṁ sukhaṁ duḥkham','āyustasya hitāhitam','mānaṁ ca tacca yatroktam','āyurvedaḥ sa ucyate'],
    blanks:['hitahitam','sukham','manam','ayurvedah'],
    meaning:'Where wholesome/unwholesome & happy/unhappy life, what helps/harms it, and its span are taught — that is Ayurveda.',
    hook:'4 Ayu types in one beat: Hita, Ahita, Sukha, Duhkha!'
  }
];

// Last-Bench Blitz (60s rapid-fire mixed MCQs & savage traps!)
export const BLITZ_QS = [
  { q:'TRAP: Pippali tastes Katu (pungent). So its Virya must be Ushna, right?', opts:['Yes, obviously Ushna!','FALSE! Anushna-Sheeta Virya + Madhura Vipaka','Cold + Sour Vipaka','Lavana Rasa'], ans:1, why:'Top NCISM trap! Pippali breaks the rule with Anushna-Sheeta Virya & Madhura Vipaka.' },
  { q:'Which bone is nicknamed "Rule-Breaker" (first to ossify, NO marrow cavity)?', opts:['Femur','Clavicle (Akshaka)','Sternum','Humerus'], ans:1, why:'Clavicle ossifies intramembranously first in the fetus & breaks most often!' },
  { q:'How many total bones does SUSHRUTA count (vs Modern 206)?', opts:['206','300','360','107'], ans:1, why:'Sushruta = 300 · Charaka = 360 · Modern = 206! (107 = Marmas!)' },
  { q:'TRAP: Oil massage (Abhyanga) is the FIRST-LINE treatment for acute Amavata?', opts:['TRUE — oil heals joints','FALSE — worsens Ama! Start with Langhana + Ruksha Sweda','Only coconut oil','Only on knees'], ans:1, why:'Amavata = SAMA (sticky Ama). Use dry sand Sweda + Shunthi first!' },
  { q:'Which Trimarma is a SNAYU Marma (NOT Sira Marma)?', opts:['Hridaya','Nabhi','Basti','Shankha'], ans:2, why:'Hridaya & Nabhi = Sira · Basti = Snayu Marma! Examiner classic.' },
  { q:'Coronary arteries receive MOST of their blood supply during:', opts:['Ventricular Systole','Ventricular Diastole (relaxation)','Atrial Kick','Holding breath'], ans:1, why:'Contracted myocardium squeezes vessels shut during systole — they fill in diastole!' },
  { q:'Which sour fruit SHOCKINGLY has SHEETA (cooling) Virya?', opts:['Lemon','Amalaki (Amla)','Raw Mango','Tamarind'], ans:1, why:'Amalaki = Pancharasa (Alavana, Amla+) yet cooling Sheeta Virya!' },
  { q:'"Asino labhate saukhyam" (relief sitting upright) is the classic sign of:', opts:['Amlapitta','Tamaka Shwasa (Asthma)','Sandhivata','Prameha'], ans:1, why:'Orthopnea/sitting up eases Kapha-Vata airway block in Tamaka Shwasa.' },
  { q:'Where are the ONLY 3 Vishalyaghna Marmas located?', opts:['Knee, Ankle, Wrist','Sthapani (1) + Utkshepa (2)','Heart, Brain, Bladder','Palms & Soles'], ans:1, why:'Remove the foreign arrow → instant death! Sthapani + 2 Utkshepas.' },
  { q:'Spinal cord ends in adults at which vertebral level?', opts:['C7','T12','L1–L2 (Conus Medullaris)','S2'], ans:2, why:'That’s why lumbar puncture goes safely BELOW at L3–L4 / L4–L5!' },
  { q:'Which part of the brain receives ALL senses EXCEPT Smell (olfaction)?', opts:['Cerebellum','Thalamus','Pons','Occipital lobe'], ans:1, why:'Smell bypasses Thalamus straight to olfactory cortex — ancient MCQ!' },
  { q:'Left-to-right branches of the Aortic Arch ("BCS"):', opts:['Carotid, Subclavian, Brachiocephalic','Brachiocephalic → L. Common Carotid → L. Subclavian','Right Coronary → Left Coronary','Pulmonary Trunk'], ans:1, why:'B-C-S: Big College Stress!' },
  { q:'"Prabhuta Avila Mutrata" (excessive turbid urine) screams which disease?', opts:['Pandu','Prameha','Jwara','Kasa'], ans:1, why:'Prameha triad: Kapha + Medas + Mutra.' },
  { q:'Prime STHANA (home address) of Vata Dosha:', opts:['Hridaya','Amashaya','Pakvashaya (Large Intestine)','Yakrit'], ans:2, why:'Pakvashaya = Vata headquarters (why Basti = Ardhachikitsa!).' },
  { q:'Fracture of the Humerus MIDSHAFT risks injuring which nerve (wrist drop)?', opts:['Median','Ulnar','Radial nerve','Sciatic'], ans:2, why:'Axillary = neck · Radial = midshaft · Ulnar = medial epicondyle!' },
  { q:'Which herb trio ALL belong to family Combretaceae?', opts:['Tulsi, Neem, Vasa','Arjuna, Haritaki, Vibhitaki','Ashwagandha, Brahmi, Shankhapushpi','Pippali, Shunthi, Maricha'], ans:1, why:'Terminalia = Combretaceae! Easy 3-for-1 MCQ hack.' },
  { q:'Right main bronchus vs Left: where do swallowed coins drop?', opts:['Left lung','Right lung (wider, shorter, vertical)','Esophagus only','Spleen'], ans:1, why:'Gravity takes aspirated objects straight down the wider vertical Right main bronchus.' },
  { q:'"C3, 4, 5 keeps the ______ alive!"', opts:['Heart','Diaphragm (Phrenic nerve)','Liver','Stomach'], ans:1, why:'Phrenic nerve roots C3–C5!' },
  { q:'What are the 4 synonyms of Ayu (Charaka Sutra 1/42)?', opts:['Vata, Pitta, Kapha, Ojas','Dhari, Jivita, Nityaga, Anubandha','Rasa, Rakta, Mamsa, Meda','Sama, Vishama, Tikshna, Manda'], ans:1, why:'D-J-N-A! Easy 2-mark flex.' },
  { q:'McBurney’s point (Appendix tenderness) sits on which side?', opts:['Left Upper Quadrant','Right Lower (1/3 from ASIS to Umbilicus)','Center Chest','Behind Left Knee'], ans:1, why:'Right iliac fossa classic surgical landmark.' },
  { q:'Hilum of Kidney from ANTERIOR to POSTERIOR:', opts:['A-V-P','V-A-P (Vein, Artery, Pelvis)','P-A-V','N-A-V'], ans:1, why:'Vein in front, Artery middle, Pelvis behind (V-A-P)!' },
  { q:'BAMS Gold Trap: Sandhivata vs Amavata — which gets BETTER with oil massage?', opts:['Amavata','Sandhivata (Nirama Vata!)','Neither','Both worsen'], ans:1, why:'Nirama Sandhivata loves Snehana/Abhyanga; Sama Amavata hates oil!' },
  { q:'What is the structural count of ALL Marmas in Sushruta Sharir?', opts:['100','107','118','300'], ans:1, why:'Mamsa(11) + Sira(41) + Snayu(27) + Asthi(8) + Sandhi(20) = 107!' },
  { q:'Which organelle has its OWN circular DNA (maternally inherited)?', opts:['Golgi','Lysosome','Mitochondria','Ribosome'], ans:2, why:'Mitochondria = cellular Agni + its own 70S ribosomes & mtDNA!' }
];

// 6 Clinical Vyadhi Boss Battles
export const CLINICAL_CASES = [
  {
    id:'amlapitta', name:'Amlapitta (Hyperacidity)', diff:'2nd Prof', doshas:{ v:22, p:60, k:18 },
    symptoms:'Burning chest pain, sour belching (Amla-udgara), nausea after hostel spicy food, short temper.',
    exam:'Bounding pulse (Pitta); yellowish tongue; worse with Ushna-Vidahi diet.',
    steps:[
      { q:'Primary Dosha & Srotas?', opts:['Pitta · Annavaha Srotas','Vata · Asthivaha','Kapha · Medovaha','Vata · Majjavaha'], ans:0, dmg:35, explain:'Vidagdha Pitta scorches Annavaha Srotas.' },
      { q:'Agni & Kriyakala Stage?', opts:['Mandagni · Bheda','Tikshnagni / Vidagdha · Vyakta','Vishamagni · Sanchaya','Samagni · Prasara'], ans:1, dmg:35, explain:'Cardinal Daha + sour belching clearly manifested → Vyakta.' },
      { q:'Best First-Line Rx?', opts:['Ashwagandha','Guggulu','Amalaki + Yashtimadhu (Mridu Virechana)','Shunthi'], ans:2, dmg:30, explain:'Madhura-Sheeta herbs cool Pitta mucosa fast!' }
    ],
    summary:'Amlapitta = Vidagdha Pitta (Vyakta). Classic hero combo: Amalaki, Yashtimadhu, Avipattikara Churna.'
  },
  {
    id:'tamaka', name:'Tamaka Shwasa (Asthma-like)', diff:'3rd Prof', doshas:{ v:42, p:14, k:44 },
    symptoms:'Nighttime wheezing, chest tightness, relief sitting upright (Asino labhate saukhyam), sticky white phlegm.',
    exam:'Cold wind triggers attack; warm water helps.',
    steps:[
      { q:'Primary Doshas & Srotas?', opts:['Vata-Kapha · Pranavaha Srotas','Pitta-Rakta · Raktavaha','Kapha-Meda · Mutravaha','Pure Pitta · Purishavaha'], ans:0, dmg:35, explain:'Kapha clogs tubes → Prana Vayu shoots upward!' },
      { q:'Agni & Stage?', opts:['Tikshnagni · Sanchaya','Mandagni + Kapha block · Vyakta','Samagni · Prasara','Vishamagni · Bheda'], ans:1, dmg:35, explain:'Classic wheezing + upright relief = Vyakta.' },
      { q:'Best Herb Combo?', opts:['Ice packs + cold milk','Vasa + Tulsi + Pippali (Ushna-Anulomana)','Heavy sweets','Bitter cold ghee'], ans:1, dmg:30, explain:'Vasicine opens airways + Pippali/Tulsi cut Kapha.' }
    ],
    summary:'Memorize: "Asino labhate saukhyam" = Tamaka Shwasa! Instant viva flex.'
  },
  {
    id:'amavata', name:'Amavata (Rheumatoid-like)', diff:'2nd/3rd Prof', doshas:{ v:48, p:16, k:36 },
    symptoms:'Morning stiff finger joints, shifting scorpion pain, feverish lethargy, thick sticky white tongue coat.',
    exam:'Worse in cold rain AND worse after oil massage!',
    steps:[
      { q:'Core Pathology?', opts:['Mandagni → Ama + Vata · Sandhi','Excess Ojas','Pure dry Vata','Bleeding Pitta'], ans:0, dmg:35, explain:'Ama circulates via Vata and jams joints.' },
      { q:'Agni & Stage?', opts:['Tikshnagni · Sanchaya','Mandagni · Sthanasamshraya → Vyakta','Samagni · Bheda','Vishamagni · Prasara'], ans:1, dmg:35, explain:'Low Agni brews Ama → lodges in joints.' },
      { q:'Chakradatta First-Line Rule:', opts:['Immediate oil massage','Langhana + Ruksha Sweda (dry sand) + Shunthi/Guggulu','Cold water bath','Heavy curd & ghee'], ans:1, dmg:30, explain:'NEVER oil-massage Sama Amavata first! Digest Ama first.' }
    ],
    summary:'Exam gold: Amavata = SAMA (oil makes it worse!) vs Sandhivata = NIRAMA (oil heals it!).'
  },
  {
    id:'sandhivata', name:'Sandhivata (Osteoarthritis)', diff:'2nd Prof', doshas:{ v:66, p:14, k:20 },
    symptoms:'62yo with crunchy knee crepitus, no fever, clean tongue, feels GREAT after warm sesame oil massage!',
    exam:'Dry depleted Shleshaka Kapha in knee joint.',
    steps:[
      { q:'Dosha & Dhatu?', opts:['Pitta · Rakta','Kapha · Meda','Vata · Asthi-Majja (Sandhi)','Pitta · Mamsa'], ans:2, dmg:35, explain:'Dry Vata erodes cartilage & Asthi.' },
      { q:'Key Contrast?', opts:['Vyakta · Nirama Vata','Sanchaya · Pure Ama','Prasara · Fever','Bheda · Ulcer'], ans:0, dmg:35, explain:'Relief with oil = Nirama Vata!' },
      { q:'Best Rx?', opts:['Fasting only','Snehana, Nadisweda, Basti · Guggulu + Ashwagandha','Strong Vamana','Ice packs'], ans:1, dmg:30, explain:'Oil + warmth + nourishing herbs restore lubrication.' }
    ],
    summary:'Sandhivata = Nirama Vata → Snehana, Swedana, Basti, Ashwagandha & Guggulu!'
  },
  {
    id:'prameha', name:'Kaphaja Prameha', diff:'2nd/3rd Prof', doshas:{ v:18, p:24, k:58 },
    symptoms:'Turbid excessive urine (Prabhuta Avila Mutrata), sweet cravings, daytime naps, heavy sedentary belly.',
    exam:'Abundant Kapha + Abaddha Medas.',
    steps:[
      { q:'Dosha & Srotas?', opts:['Kapha-Meda · Mutravaha & Medovaha','Vata · Asthivaha','Pitta · Raktavaha','Vata · Pranavaha'], ans:0, dmg:35, explain:'Prameha triad = Kapha + Medas + Mutra.' },
      { q:'Agni & Stage?', opts:['Tikshnagni · Bheda','Mandagni · Sthanasamshraya/Vyakta','Samagni · Sanchaya','Bheda only'], ans:1, dmg:35, explain:'Unprocessed Kleda/Medas spill into Mutra.' },
      { q:'Sthula Pramehi Rx:', opts:['Heavy milk sweets','Apatarpana + Vyayama · Haridra + Amalaki + Guduchi','Daytime sleep','Pure ghee'], ans:1, dmg:30, explain:'Nisha-Amalaki + exercise melts Medas.' }
    ],
    summary:'Cardinal sign: "Prabhuta Avila Mutrata". Sthula → Apatarpana · Krisha → Santarpana!'
  },
  {
    id:'pandu', name:'Pandu Roga (Anaemia-like)', diff:'2nd Prof', doshas:{ v:24, p:56, k:20 },
    symptoms:'Pale yellow sclera & skin, fatigue on stairs, palpitations, loss of glow (Varna-haya).',
    exam:'Pitta weakens Rasa-Rakta-Ojas.',
    steps:[
      { q:'Predominant Dosha?', opts:['Pitta-dominant Tridosha · Rasa & Rakta','Pure Kapha','Pure Vata','Meda only'], ans:0, dmg:35, explain:'Pitta vitiation causes Raktalpata & Panduta.' },
      { q:'Stage?', opts:['Sanchaya','Vyakta (visible paleness)','Prasara only','Bheda'], ans:1, dmg:35, explain:'Paleness + fatigue = Vyakta Pandu.' },
      { q:'Key Herb Combo:', opts:['Dry fasting','Mridu Virechana + Punarnava + Amalaki (Lauha)','Ice drinks','Bloodletting'], ans:1, dmg:30, explain:'Amalaki’s vitamin C boosts iron absorption massively!' }
    ],
    summary:'Pandu = Punarnava Mandura + Amalaki (classical + biochemistry synergy!).'
  }
];

export const EMERGENCY_48HR = [
  { title:'Rule #1: Quote 1 Shloka Per Answer', tip:'You don’t need 100 shlokas! Memorize just 4 inside Shloka Beat-Drop (Swastha 15/41, Roga 1/20, Vata 1/11, Ayu 1/41) — reuse them everywhere for free +2 marks.' },
  { title:'Rule #2: Draw Ugly Diagrams (Always!)', tip:'A messy labeled stick-diagram of Heart, Kidney, Marma body or Dosha axis beats 2 pages of dense handwriting. Examiners scan visuals first.' },
  { title:'Rule #3: Know the 3 Trap Exceptions', tip:'1. Pippali = Katu yet Anushna-Sheeta + Madhura. 2. Amalaki = Amla yet Sheeta. 3. Basti = Snayu Marma (NOT Sira!). These alone win 6–8 MCQ marks.' },
  { title:'Rule #4: Always Pair Ayurveda + Modern', tip:'Even in pure BAMS questions, end with a 3-line "Modern Correlation" box (e.g., Agni = ATP/Mitochondria, Pakvashaya = Colon/ENS). Instant distinction impression!' },
  { title:'Rule #5: 3-Beat Viva Formula', tip:'Never go silent! Answer in 3 beats: (1) Classic type/number (e.g. 107 Marmas), (2) One differentiator (Amavata vs Sandhivata), (3) One single herb.' },
  { title:'Rule #6: 40% Safe Pass = 30 Min/Day', tip:'Hit 40%+ on our Pass Shield Meter using Last-Bench Blitz + 3D Sniper + Herb Tinder — no highlighter marathons needed.' }
];

export const BLUEPRINTS = [
  { id:'vata', label:'Vata Dosha (10-Mark)', blocks:[
    { m:'2M', t:'Shloka + Nirukti', b:'"Vagati-gandhanayoh" + AH 1/11 (Ruksho Laghuh Shitah Kharah Sukshmah Calo’nilah).' },
    { m:'2M', t:'Sthana + Karma', b:'Pakvashaya (prime), Kati, Asthi, Shrotra. Utsaha, breathing, Chesta.' },
    { m:'2M', t:'5 Subtypes', b:'Prana, Udana, Samana, Vyana, Apana — 1 line site + job each.' },
    { m:'2M', t:'Modern Link', b:'CNS/ANS signaling, peristalsis, respiratory & cardiac pacemakers.' },
    { m:'2M', t:'Applied / Rx', b:'Vriddhi vs Kshaya + Basti as Ardhachikitsa.' }
  ], diag:'Stick silhouette marking Head(Prana), Chest(Udana), Navel(Samana), Whole Body(Vyana), Pelvis(Apana).' },
  { id:'swastha', label:'Swastha & Ayurveda (10-Mark)', blocks:[
    { m:'2M', t:'Core Shlokas', b:'Sushruta 15/41 + Charaka 1/41 (Hitahitam...).' },
    { m:'2M', t:'Word Split', b:'Sama Dosha/Agni/Dhatu/Mala + Prasanna Atma/Indriya/Manas.' },
    { m:'2M', t:'WHO Compare', b:'WHO = physical/mental/social. Sushruta ADDS Atma (spiritual) + Indriya!' },
    { m:'2M', t:'Ayu Types', b:'Hita, Ahita, Sukha, Duhkha + Synonyms: Dhari, Jivita, Nityaga, Anubandha.' },
    { m:'2M', t:'Prevention', b:'Dinacharya, Ritucharya, Sadvritta.' }
  ], diag:'Triangle joining Sharira, Indriya, Manas & Atma with SWASTHA at center.' },
  { id:'marma', label:'Marma Vigyan (10-Mark)', blocks:[
    { m:'2M', t:'Def & Total', b:'Junction of Mamsa, Sira, Snayu, Asthi, Sandhi — 107 total.' },
    { m:'2M', t:'By Tissue', b:'Mamsa 11 · Sira 41 · Snayu 27 · Asthi 8 · Sandhi 20 (=107).' },
    { m:'2M', t:'By Prognosis', b:'Sadya 19 · Kalantara 33 · Vishalyaghna 3 · Vaikalyakara 44 · Rujakara 8.' },
    { m:'2M', t:'By Region', b:'Limbs 44 + Trunk 26 + Head/Neck 37 (=107).' },
    { m:'2M', t:'Applied', b:'Trimarma (Shiras/Hridaya/Basti), Sthapani extraction warning, Pterion EDH.' }
  ], diag:'Pin stick figure: Adhipati, Sthapani, Shankha, Hridaya, Nabhi, Basti, Kshipra, Janu.' },
  { id:'rasapanchaka', label:'Rasa-Panchaka (10-Mark)', blocks:[
    { m:'2M', t:'Hierarchy', b:'Rasa < Guna < Virya < Vipaka < Prabhava (rule of override!).' },
    { m:'2M', t:'6 Rasas', b:'M-A-L calm Vata; M-T-K calm Pitta; K-T-K calm Kapha.' },
    { m:'2M', t:'Virya/Vipaka', b:'Ushna/Sheeta + M/A/K Vipaka + Exceptions (Amalaki, Pippali!).' },
    { m:'2M', t:'Prabhava', b:'Specific unexplained action (Danti purgation).' },
    { m:'2M', t:'1 Herb Example', b:'Full monograph of Ashwagandha or Guduchi.' }
  ], diag:'Horizontal power-level bar: Rasa < Guna < Virya < Vipaka < Prabhava.' }
];

export const ATTRIBUTION_TEXT =
  'Anatomy: BodyParts3D © The Database Center for Life Science (CC BY 4.0); ' +
  'female organs: Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0); ' +
  'female body: MakeHuman (CC0). Modified by open-anatomy-3d (github.com/MervinR07/open-anatomy-3d), CC BY 4.0.';
