/**
 * Sri Jnanakshi Shubhodaya School — NIOS Digital Learning Hub Data
 * Aligned with NIOS (National Institute of Open Schooling) Framework
 */

export const SCHOOL_INFO = {
  name: 'Sri Jnanakshi Shubhodaya School',
  shortName: 'SJSS',
  classLevel: 'Class 10',
  framework: 'Class 10 • NIOS Secondary Open Schooling',
  academicYear: '2026–27'
};

export const LEARNING_PROFILES = [
  {
    id: 'General',
    name: 'All Learners (Standard)',
    icon: 'fa-users',
    noteStyle: 'Balanced clear study notes',
    approach: 'Clear readable notes paired with audio narration and practice questions.',
    challenges: 'Diverse classroom learning pace and styles.'
  },
  {
    id: 'ASD',
    name: 'Autism Spectrum (ASD)',
    icon: 'fa-puzzle-piece',
    noteStyle: 'Visual notes & picture-based lessons',
    approach: 'Visual notes, picture cards, predictable routines, simple instructions, and calm interactive steps.',
    challenges: 'Social communication, routine changes, and sensory sensitivity.'
  },
  {
    id: 'DownSyndrome',
    name: 'Down Syndrome',
    icon: 'fa-heart',
    noteStyle: 'Simple notes with illustrations',
    approach: 'Large clear pictures, repetition, hands-on activities, simple sentences, and step-by-step teaching.',
    challenges: 'Developmental pacing and speech/language processing.'
  },
  {
    id: 'ADHD',
    name: 'ADHD',
    icon: 'fa-bolt',
    noteStyle: 'Short notes with activities & quizzes',
    approach: 'Short bite-sized bullets, clear visual highlights, quick movement breaks, and interactive quizzes.',
    challenges: 'Sustaining attention, impulsivity, and organizing tasks.'
  },
  {
    id: 'Dyslexia',
    name: 'Dyslexia',
    icon: 'fa-book-open-reader',
    noteStyle: 'Audio-supported reading notes',
    approach: 'Audio narration first, phonics cues, larger readable spacing, and multisensory visual aids.',
    challenges: 'Reading, spelling, and decoding words (unrelated to intelligence).'
  },
  {
    id: 'ID',
    name: 'Intellectual Disability (ID)',
    icon: 'fa-shapes',
    noteStyle: 'Easy-language notes with repetition',
    approach: 'Very simple language, repetition, practical examples, picture-based notes, and real-life activities.',
    challenges: 'Reasoning, memory recall, and everyday adaptive skills.'
  },
  {
    id: 'Speech',
    name: 'Speech & Language Disorders',
    icon: 'fa-comments',
    noteStyle: 'Picture-based communication material',
    approach: 'Picture communication, visual vocabulary, audio support, gestures, and short sentences.',
    challenges: 'Understanding language or expressing thoughts clearly.'
  },
  {
    id: 'Dyscalculia',
    name: 'Dyscalculia',
    icon: 'fa-calculator',
    noteStyle: 'Visual mathematics notes',
    approach: 'Number illustrations, concrete counting objects, clear grouping, and practical exercises.',
    challenges: 'Understanding numbers, calculations, and number relationships.'
  }
];

export const NIOS_SUBJECTS = [
  {
    id: 'English',
    code: 'NIOS 202',
    name: 'English',
    icon: 'fa-book-open',
    category: 'Language',
    description: 'Reading comprehension, grammar foundations, everyday writing, and spoken communication.'
  },
  {
    id: 'CarnaticMusic',
    code: 'NIOS 243',
    name: 'Carnatic Music',
    icon: 'fa-music',
    category: 'Performing Arts',
    description: 'Sapta swaras, rhythmic talas, sarali varisai, alankaras, ragas, and traditional geethams.'
  },
  {
    id: 'DataEntry',
    code: 'NIOS 229',
    name: 'Data Entry Operations',
    icon: 'fa-keyboard',
    category: 'Computer & IT',
    description: 'Computer fundamentals, word processing, spreadsheets, formulas, and safe internet use.'
  },
  {
    id: 'Vocational',
    code: 'NIOS 256/605',
    name: 'Vocational Training',
    icon: 'fa-briefcase',
    category: 'Skill & Livelihood',
    description: 'Practical livelihood skills: tailoring, bakery basics, kitchen gardening, and office etiquette.'
  },
  {
    id: 'Mathematics',
    code: 'NIOS 211',
    name: 'Mathematics',
    icon: 'fa-calculator',
    category: 'Core Academic',
    description: 'Visual arithmetic, 2D shapes, patterns, everyday money counting, and measurement.'
  },
  {
    id: 'Kannada',
    code: 'NIOS 208',
    name: 'Kannada (ಕನ್ನಡ)',
    icon: 'fa-language',
    category: 'Regional Language',
    description: 'Kannada vowels (ಸ್ವರಗಳು), numerals (ಅಂಕಿಗಳು ೧–೫), everyday vocabulary, and reading.'
  }
];

export const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const DEFAULT_PORTIONS = [
  // ==========================================================
  // ENGLISH (NIOS 202) — Complete 27 Lessons (16 Public + 11 TMA)
  // ==========================================================
  { id: 'por_eng_1', subjectId: 'English', chapterNo: 'Ch 1 • Exam', title: 'Snake Bite (Prose)', description: 'Public Examination lesson — Prose comprehension, vocabulary, and grammar.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_2', subjectId: 'English', chapterNo: 'Ch 2 • TMA', title: 'How the Squirrel Got Its Stripes (Prose)', description: 'TMA lesson — Story comprehension and values of kindness.', hours: 2, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_3', subjectId: 'English', chapterNo: 'Ch 3 • Exam', title: 'Kondiba – A Hero (Prose)', description: 'Public Examination lesson — Courage, empathy, and narrative reading.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_4', subjectId: 'English', chapterNo: 'Ch 4 • TMA', title: 'Tall Trees (Poetry)', description: 'TMA lesson — Poetry appreciation and nature imagery.', hours: 2, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_5', subjectId: 'English', chapterNo: 'Ch 5 • Exam', title: 'A Tiger Comes to Town – I (Prose)', description: 'Public Examination lesson — Comprehension and dialogue reading.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_2', linkedQuizTopicId: 'eng_nios_grammar' },
  { id: 'por_eng_6', subjectId: 'English', chapterNo: 'Ch 6 • Exam', title: 'A Tiger Comes to Town – II (Prose)', description: 'Public Examination lesson — Continuation, sequence, and tenses.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_2', linkedQuizTopicId: 'eng_nios_grammar' },
  { id: 'por_eng_7', subjectId: 'English', chapterNo: 'Ch 7 • TMA', title: 'The Shoeshine (Prose)', description: 'TMA lesson — Dignity of labor and descriptive writing.', hours: 2, status: 'pending', linkedNoteId: 'note_eng_3', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_8', subjectId: 'English', chapterNo: 'Ch 8 • Exam', title: 'A Birthday Letter (Prose)', description: 'Public Examination lesson — Letter format and inspirational prose.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_3', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_9', subjectId: 'English', chapterNo: 'Ch 9 • Exam', title: 'Nine Gold Medals (Poetry)', description: 'Public Examination lesson — Inclusion, compassion, and teamwork.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_10', subjectId: 'English', chapterNo: 'Ch 10 • TMA', title: 'Noise: How It Affects Our Life (Prose)', description: 'TMA lesson — Environmental awareness and informative reading.', hours: 2, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_11', subjectId: 'English', chapterNo: 'Ch 11 • TMA', title: 'My Elder Brother (Prose)', description: 'TMA lesson — Family relationships and reflection.', hours: 2, status: 'pending', linkedNoteId: 'note_eng_2', linkedQuizTopicId: 'eng_nios_grammar' },
  { id: 'por_eng_12', subjectId: 'English', chapterNo: 'Ch 12 • Exam', title: 'Indian Weavers (Poetry)', description: 'Public Examination lesson — Rhythm, imagery, and Indian heritage.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_13', subjectId: 'English', chapterNo: 'Ch 13 • Exam', title: 'The Last Stone Mason (Prose)', description: 'Public Examination lesson — Craftsmanship and character study.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_14', subjectId: 'English', chapterNo: 'Ch 14 • Exam', title: 'Stealing and Atonement (Prose)', description: 'Public Examination lesson — Honesty, apology, and moral choices.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_3', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_15', subjectId: 'English', chapterNo: 'Ch 15 • TMA', title: 'My Vision for India (Prose)', description: 'TMA lesson — Civic values and speech comprehension.', hours: 2, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_16', subjectId: 'English', chapterNo: 'Ch 16 • Exam', title: 'My Only Cry (Poetry)', description: 'Public Examination lesson — Peace, empathy, and poetic theme.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_17', subjectId: 'English', chapterNo: 'Ch 17 • TMA', title: 'Caring for Others (Prose)', description: 'TMA lesson — Helping others and social responsibility.', hours: 2, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_18', subjectId: 'English', chapterNo: 'Ch 18 • TMA', title: 'The Little Girl (Prose)', description: 'TMA lesson — Understanding feelings and family bonds.', hours: 2, status: 'pending', linkedNoteId: 'note_eng_2', linkedQuizTopicId: 'eng_nios_grammar' },
  { id: 'por_eng_19', subjectId: 'English', chapterNo: 'Ch 19 • Exam', title: 'A Prayer for Healing (Poetry)', description: 'Public Examination lesson — Earth care and poetic structure.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_20', subjectId: 'English', chapterNo: 'Ch 20 • TMA', title: 'New Good Things from Rubbish (Prose)', description: 'TMA lesson — Recycling and sustainable living.', hours: 2, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_21', subjectId: 'English', chapterNo: 'Ch 21 • TMA', title: 'The Village Pharmacy (Prose)', description: 'TMA lesson — Traditional plants and health awareness.', hours: 2, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_22', subjectId: 'English', chapterNo: 'Ch 22 • Exam', title: 'The Truth (Poetry)', description: 'Public Examination lesson — Power of kind vs. harsh words.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_2', linkedQuizTopicId: 'eng_nios_grammar' },
  { id: 'por_eng_23', subjectId: 'English', chapterNo: 'Ch 23 • Exam', title: 'The Return of the Lion (Play)', description: 'Public Examination lesson — Drama reading and dialogues.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_2', linkedQuizTopicId: 'eng_nios_grammar' },
  { id: 'por_eng_24', subjectId: 'English', chapterNo: 'Ch 24 • Exam', title: 'Co-operate and Prosper (Prose)', description: 'Public Examination lesson — Cooperation and community success.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_25', subjectId: 'English', chapterNo: 'Ch 25 • TMA', title: 'Once Upon a Time (Poetry)', description: 'TMA lesson — Sincerity and poetic contrast.', hours: 2, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_26', subjectId: 'English', chapterNo: 'Ch 26 • Exam', title: 'Ustad Bismillah Khan (Prose)', description: 'Public Examination lesson — Biography and cultural harmony.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_1', linkedQuizTopicId: 'eng_nios_comp' },
  { id: 'por_eng_27', subjectId: 'English', chapterNo: 'Ch 27 • Exam', title: "The Parrot Who Wouldn't Talk (Prose)", description: 'Public Examination lesson — Humor, comprehension, and grammar.', hours: 3, status: 'pending', linkedNoteId: 'note_eng_2', linkedQuizTopicId: 'eng_nios_grammar' },

  // ==========================================================
  // CARNATIC MUSIC (NIOS 243) — 7 Theory + 11 Practical Lessons
  // ==========================================================
  { id: 'por_car_t1', subjectId: 'CarnaticMusic', chapterNo: 'Theory Ch 1', title: 'Introduction & History of Carnatic Music', description: 'Overview of South Indian classical music tradition and evolution.', hours: 3, status: 'pending', linkedNoteId: 'note_car_1', linkedQuizTopicId: 'car_swaras' },
  { id: 'por_car_t2', subjectId: 'CarnaticMusic', chapterNo: 'Theory Ch 2', title: 'Basic Acoustics & Swara Nomenclature', description: 'Nada, Sapta Swaras, and Dwadasa Swarasthanas.', hours: 4, status: 'pending', linkedNoteId: 'note_car_1', linkedQuizTopicId: 'car_swaras' },
  { id: 'por_car_t3', subjectId: 'CarnaticMusic', chapterNo: 'Theory Ch 3', title: 'Important Composers & Personalities', description: 'Purandara Dasa (Pitamaha) and the Musical Trinity.', hours: 3, status: 'pending', linkedNoteId: 'note_car_3', linkedQuizTopicId: 'car_swaras' },
  { id: 'por_car_t4', subjectId: 'CarnaticMusic', chapterNo: 'Theory Ch 4', title: 'Abhyasa Gana Forms & Raga Structure', description: 'Mayamalavagowla, Arohanam, Avarohanam, and Alankaras.', hours: 4, status: 'pending', linkedNoteId: 'note_car_3', linkedQuizTopicId: 'car_swaras' },
  { id: 'por_car_t5', subjectId: 'CarnaticMusic', chapterNo: 'Theory Ch 5', title: 'Musical Instruments in Carnatic Music', description: 'Classification of string, wind, and percussion instruments.', hours: 3, status: 'pending', linkedNoteId: 'note_car_1', linkedQuizTopicId: 'car_swaras' },
  { id: 'por_car_t6', subjectId: 'CarnaticMusic', chapterNo: 'Theory Ch 6', title: 'Structural Elements of Compositions', description: 'Pallavi, Anupallavi, and Charanam sections.', hours: 3, status: 'pending', linkedNoteId: 'note_car_2', linkedQuizTopicId: 'car_talas' },
  { id: 'por_car_t7', subjectId: 'CarnaticMusic', chapterNo: 'Theory Ch 7', title: 'Basic Tala System (Laya & Talas)', description: 'Suladi Sapta Talas, Laghu, Drutam, and Anudrutam.', hours: 4, status: 'pending', linkedNoteId: 'note_car_2', linkedQuizTopicId: 'car_talas' },
  { id: 'por_car_p1', subjectId: 'CarnaticMusic', chapterNo: 'Practical Ch 1', title: 'Sarali Varisai', description: 'Foundational exercises practiced in 3 speeds (kalas).', hours: 5, status: 'pending', linkedNoteId: 'note_car_3', linkedQuizTopicId: 'car_swaras' },
  { id: 'por_car_p2', subjectId: 'CarnaticMusic', chapterNo: 'Practical Ch 2', title: 'Janta Varisai', description: 'Twin-note vocal exercises for strength and clarity.', hours: 4, status: 'pending', linkedNoteId: 'note_car_3', linkedQuizTopicId: 'car_swaras' },
  { id: 'por_car_p3', subjectId: 'CarnaticMusic', chapterNo: 'Practical Ch 3', title: 'Dattu Varisai', description: 'Skipped/jumping note exercises for pitch precision.', hours: 4, status: 'pending', linkedNoteId: 'note_car_1', linkedQuizTopicId: 'car_swaras' },
  { id: 'por_car_p4', subjectId: 'CarnaticMusic', chapterNo: 'Practical Ch 4', title: 'Mandhara Sthayi Varisai', description: 'Lower octave voice stability exercises.', hours: 3, status: 'pending', linkedNoteId: 'note_car_1', linkedQuizTopicId: 'car_swaras' },
  { id: 'por_car_p5', subjectId: 'CarnaticMusic', chapterNo: 'Practical Ch 5', title: 'Tara Sthayi Varisai', description: 'Upper octave clarity and breath control exercises.', hours: 3, status: 'pending', linkedNoteId: 'note_car_1', linkedQuizTopicId: 'car_swaras' },
  { id: 'por_car_p6', subjectId: 'CarnaticMusic', chapterNo: 'Practical Ch 6', title: 'Alankaras (7 Fundamental Alankaras)', description: 'Rhythmic pattern exercises set to Suladi Sapta Talas.', hours: 5, status: 'pending', linkedNoteId: 'note_car_2', linkedQuizTopicId: 'car_talas' },
  { id: 'por_car_p7', subjectId: 'CarnaticMusic', chapterNo: 'Practical Ch 7', title: 'Geethams (Pillari Geethams)', description: 'Simple beginner devotional songs with rhythm.', hours: 4, status: 'pending', linkedNoteId: 'note_car_2', linkedQuizTopicId: 'car_talas' },
  { id: 'por_car_p8', subjectId: 'CarnaticMusic', chapterNo: 'Practical Ch 8', title: 'Swarajatis', description: 'Introduction to simple melodious Swarajatis.', hours: 4, status: 'pending', linkedNoteId: 'note_car_2', linkedQuizTopicId: 'car_talas' },
  { id: 'por_car_p9', subjectId: 'CarnaticMusic', chapterNo: 'Practical Ch 9', title: 'Jatiswaras', description: 'Rhythmic swara passages without lyrics.', hours: 4, status: 'pending', linkedNoteId: 'note_car_2', linkedQuizTopicId: 'car_talas' },
  { id: 'por_car_p10', subjectId: 'CarnaticMusic', chapterNo: 'Practical Ch 10', title: 'Simple Varnams', description: 'Tana Varnam foundation for concert readiness.', hours: 5, status: 'pending', linkedNoteId: 'note_car_3', linkedQuizTopicId: 'car_swaras' },
  { id: 'por_car_p11', subjectId: 'CarnaticMusic', chapterNo: 'Practical Ch 11', title: 'Devotional Songs & Simple Krithis', description: 'Short krithis and bhajans in standard ragas.', hours: 4, status: 'pending', linkedNoteId: 'note_car_2', linkedQuizTopicId: 'car_talas' },

  // ==========================================================
  // DATA ENTRY OPERATIONS (NIOS 229) — Complete 9 Lessons (6 Exam + 3 TMA)
  // ==========================================================
  { id: 'por_deo_1', subjectId: 'DataEntry', chapterNo: 'Lesson 1 • Exam', title: 'Basics of Computer', description: 'Input/output devices, hardware vs software, languages, compilers & assemblers.', hours: 5, status: 'pending', linkedNoteId: 'note_deo_1', linkedQuizTopicId: 'deo_basics' },
  { id: 'por_deo_2', subjectId: 'DataEntry', chapterNo: 'Lesson 2 • TMA', title: 'Operating System', description: 'Desktop, files & folders, system settings, and installing programs.', hours: 4, status: 'pending', linkedNoteId: 'note_deo_1', linkedQuizTopicId: 'deo_basics' },
  { id: 'por_deo_3', subjectId: 'DataEntry', chapterNo: 'Lesson 3 • TMA', title: 'Basics of Word Processing', description: 'Screen layout, creating/saving/protecting documents, and find text.', hours: 4, status: 'pending', linkedNoteId: 'note_deo_2', linkedQuizTopicId: 'deo_office' },
  { id: 'por_deo_4', subjectId: 'DataEntry', chapterNo: 'Lesson 4 • Exam', title: 'Formatting Documents', description: 'Paragraph alignment, bullets/numbering, spelling & grammar check.', hours: 5, status: 'pending', linkedNoteId: 'note_deo_2', linkedQuizTopicId: 'deo_office' },
  { id: 'por_deo_5', subjectId: 'DataEntry', chapterNo: 'Lesson 5 • Exam', title: 'Mail Merge', description: 'Main document, data source, mailing labels, and merging records.', hours: 5, status: 'pending', linkedNoteId: 'note_deo_2', linkedQuizTopicId: 'deo_office' },
  { id: 'por_deo_6', subjectId: 'DataEntry', chapterNo: 'Lesson 6 • TMA', title: 'Basics of Spreadsheets', description: 'Worksheets, resizing rows/columns, and workbook protection.', hours: 4, status: 'pending', linkedNoteId: 'note_deo_3', linkedQuizTopicId: 'deo_office' },
  { id: 'por_deo_7', subjectId: 'DataEntry', chapterNo: 'Lesson 7 • Exam', title: 'Formatting Spreadsheets (Worksheets)', description: 'Cell formatting, borders, row/column styling, and sheet protection.', hours: 5, status: 'pending', linkedNoteId: 'note_deo_3', linkedQuizTopicId: 'deo_office' },
  { id: 'por_deo_8', subjectId: 'DataEntry', chapterNo: 'Lesson 8 • Exam', title: 'Formulas, Functions, and Charts', description: 'Entering formulas, SUM/AVERAGE/MIN/MAX functions, charts & SmartArt.', hours: 6, status: 'pending', linkedNoteId: 'note_deo_3', linkedQuizTopicId: 'deo_office' },
  { id: 'por_deo_9', subjectId: 'DataEntry', chapterNo: 'Lesson 9 • Exam', title: 'Creating Presentation', description: 'Slide layouts, slide sorter view, and navigating presentations.', hours: 5, status: 'pending', linkedNoteId: 'note_deo_2', linkedQuizTopicId: 'deo_office' },

  // ==========================================================
  // VOCATIONAL TRAINING (NIOS 256 / 605 / 628 / 363)
  // ==========================================================
  { id: 'por_voc_1', subjectId: 'Vocational', chapterNo: 'Code 605 • Unit 1', title: 'Cutting & Tailoring: Tools & Safety', description: 'Measuring tape, fabric scissors, tailor chalk, and safe handling.', hours: 5, status: 'pending', linkedNoteId: 'note_voc_1', linkedQuizTopicId: 'voc_skills' },
  { id: 'por_voc_2', subjectId: 'Vocational', chapterNo: 'Code 605 • Unit 2', title: 'Basic Hand Stitches & Seams', description: 'Running stitch, hemming, button fixing, and garment repair.', hours: 6, status: 'pending', linkedNoteId: 'note_voc_1', linkedQuizTopicId: 'voc_skills' },
  { id: 'por_voc_3', subjectId: 'Vocational', chapterNo: 'Code 628 • Unit 3', title: 'Indian Embroidery Basics', description: 'Simple traditional hand embroidery motifs and neat finishing.', hours: 5, status: 'pending', linkedNoteId: 'note_voc_1', linkedQuizTopicId: 'voc_skills' },
  { id: 'por_voc_4', subjectId: 'Vocational', chapterNo: 'Code 256 • Unit 4', title: 'Bakery & Confectionery: Kitchen Hygiene', description: 'Handwashing, aprons, food safety, and clean equipment rules.', hours: 5, status: 'pending', linkedNoteId: 'note_voc_2', linkedQuizTopicId: 'voc_hygiene' },
  { id: 'por_voc_5', subjectId: 'Vocational', chapterNo: 'Code 256 • Unit 5', title: 'Measuring Ingredients & Baking Basics', description: 'Teaspoon/tablespoon ratios, safe oven use, and storage.', hours: 6, status: 'pending', linkedNoteId: 'note_voc_2', linkedQuizTopicId: 'voc_hygiene' },
  { id: 'por_voc_6', subjectId: 'Vocational', chapterNo: 'Code 363 • Unit 6', title: 'Preservation of Fruits & Vegetables', description: 'Clean washing, safe storage, drying, and simple preservation.', hours: 4, status: 'pending', linkedNoteId: 'note_voc_2', linkedQuizTopicId: 'voc_hygiene' },
  { id: 'por_voc_7', subjectId: 'Vocational', chapterNo: 'Code 362 • Unit 7', title: 'Soil, Compost & Kitchen Gardening', description: 'Soil preparation, organic vermicompost, watering, and easy herbs.', hours: 6, status: 'pending', linkedNoteId: 'note_voc_3', linkedQuizTopicId: 'voc_skills' },
  { id: 'por_voc_8', subjectId: 'Vocational', chapterNo: 'Workplace • Unit 8', title: 'Office Assistance & Workplace Etiquette', description: 'Punctuality, neat filing, polite phone calls, and teamwork.', hours: 5, status: 'pending', linkedNoteId: 'note_voc_2', linkedQuizTopicId: 'voc_hygiene' },

  // ==========================================================
  // MATHEMATICS (NIOS 211) — Complete 26 Chapters (6 Modules)
  // ==========================================================
  { id: 'por_mat_1', subjectId: 'Mathematics', chapterNo: 'Ch 1 • Mod I', title: 'Number Systems', description: 'Algebra — Natural, whole, integers, rational & real numbers.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_1', linkedQuizTopicId: 'math_addition' },
  { id: 'por_mat_2', subjectId: 'Mathematics', chapterNo: 'Ch 2 • Mod I', title: 'Exponents and Radicals', description: 'Algebra — Laws of exponents and square/cube roots.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_1', linkedQuizTopicId: 'math_addition' },
  { id: 'por_mat_3', subjectId: 'Mathematics', chapterNo: 'Ch 3 • Mod I', title: 'Algebraic Expressions and Polynomials', description: 'Algebra — Terms, degree, and operations on polynomials.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_1', linkedQuizTopicId: 'math_addition' },
  { id: 'por_mat_4', subjectId: 'Mathematics', chapterNo: 'Ch 4 • Mod I', title: 'Special Products and Factorization', description: 'Algebra — Standard identities and factoring expressions.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_1', linkedQuizTopicId: 'math_addition' },
  { id: 'por_mat_5', subjectId: 'Mathematics', chapterNo: 'Ch 5 • Mod I', title: 'Linear Equations', description: 'Algebra — Solving simple linear equations in one & two variables.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_1', linkedQuizTopicId: 'math_addition' },
  { id: 'por_mat_6', subjectId: 'Mathematics', chapterNo: 'Ch 6 • Mod I', title: 'Quadratic Equations', description: 'Algebra — Roots and simple word problems.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_1', linkedQuizTopicId: 'math_addition' },
  { id: 'por_mat_7', subjectId: 'Mathematics', chapterNo: 'Ch 7 • Mod I', title: 'Arithmetic Progressions', description: 'Algebra — Patterns, common difference, and nth term.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_1', linkedQuizTopicId: 'math_addition' },
  { id: 'por_mat_8', subjectId: 'Mathematics', chapterNo: 'Ch 8 • Mod II', title: 'Percentage and its Applications', description: 'Commercial Math — Profit, loss, discount & simple interest.', hours: 5, status: 'pending', linkedNoteId: 'note_mat_1', linkedQuizTopicId: 'math_addition' },
  { id: 'por_mat_9', subjectId: 'Mathematics', chapterNo: 'Ch 9 • Mod II', title: 'Instalment Buying', description: 'Commercial Math — Practical money, EMI & everyday purchases.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_1', linkedQuizTopicId: 'math_addition' },
  { id: 'por_mat_10', subjectId: 'Mathematics', chapterNo: 'Ch 10 • Mod III', title: 'Lines and Angles', description: 'Geometry — Parallel lines, transversals, and angle pairs.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_11', subjectId: 'Mathematics', chapterNo: 'Ch 11 • Mod III', title: 'Congruence of Triangles', description: 'Geometry — SSS, SAS, ASA, and RHS congruence rules.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_12', subjectId: 'Mathematics', chapterNo: 'Ch 12 • Mod III', title: 'Concurrent Lines', description: 'Geometry — Medians, altitudes, and angle bisectors.', hours: 3, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_13', subjectId: 'Mathematics', chapterNo: 'Ch 13 • Mod III', title: 'Quadrilaterals', description: 'Geometry — Squares, rectangles, parallelograms & trapeziums.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_14', subjectId: 'Mathematics', chapterNo: 'Ch 14 • Mod III', title: 'Similarity of Triangles', description: 'Geometry — Proportional sides and equal angles.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_15', subjectId: 'Mathematics', chapterNo: 'Ch 15 • Mod III', title: 'Circles', description: 'Geometry — Radius, diameter, chord, and circumference.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_16', subjectId: 'Mathematics', chapterNo: 'Ch 16 • Mod III', title: 'Angles in a Circle & Cyclic Quadrilaterals', description: 'Geometry — Central angles and opposite angle sums.', hours: 3, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_17', subjectId: 'Mathematics', chapterNo: 'Ch 17 • Mod III', title: 'Secants, Tangents and their Properties', description: 'Geometry — Tangent length and circle contact points.', hours: 3, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_18', subjectId: 'Mathematics', chapterNo: 'Ch 18 • Mod III', title: 'Constructions', description: 'Geometry — Using compass & ruler for shapes and bisectors.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_19', subjectId: 'Mathematics', chapterNo: 'Ch 19 • Mod III', title: 'Co-ordinate Geometry', description: 'Geometry — Plotting points on X and Y axes.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_20', subjectId: 'Mathematics', chapterNo: 'Ch 20 • Mod IV', title: 'Perimeters and Area of Plane Figures', description: 'Mensuration — Squares, rectangles, triangles & circles.', hours: 5, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_21', subjectId: 'Mathematics', chapterNo: 'Ch 21 • Mod IV', title: 'Surface Area and Volume of Solid Figures', description: 'Mensuration — Cube, cuboid, cylinder, cone & sphere.', hours: 5, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_22', subjectId: 'Mathematics', chapterNo: 'Ch 22 • Mod V', title: 'Introduction to Trigonometry', description: 'Trigonometry — Sine, cosine, tangent ratios.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_23', subjectId: 'Mathematics', chapterNo: 'Ch 23 • Mod V', title: 'Trigonometric Ratios of Special Angles', description: 'Trigonometry — Values for 0°, 30°, 45°, 60°, 90°.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_2', linkedQuizTopicId: 'math_shapes' },
  { id: 'por_mat_24', subjectId: 'Mathematics', chapterNo: 'Ch 24 • Mod VI', title: 'Data and Their Representation', description: 'Statistics — Tables, bar graphs, histograms & pie charts.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_1', linkedQuizTopicId: 'math_addition' },
  { id: 'por_mat_25', subjectId: 'Mathematics', chapterNo: 'Ch 25 • Mod VI', title: 'Measures of Central Tendency', description: 'Statistics — Mean, median, and mode.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_1', linkedQuizTopicId: 'math_addition' },
  { id: 'por_mat_26', subjectId: 'Mathematics', chapterNo: 'Ch 26 • Mod VI', title: 'Introduction to Probability', description: 'Statistics — Coins, dice, and everyday chance.', hours: 4, status: 'pending', linkedNoteId: 'note_mat_1', linkedQuizTopicId: 'math_addition' },

  // ==========================================================
  // KANNADA (NIOS 208) — Official Module Structure
  // ==========================================================
  { id: 'por_kan_1', subjectId: 'Kannada', chapterNo: 'Module 1', title: 'ಗದ್ಯ ಭಾಗ (Prose — Stories & Biographies)', description: 'Short stories, essays, and cultural narratives with comprehension.', hours: 6, status: 'pending', linkedNoteId: 'note_kan_1', linkedQuizTopicId: 'kan_swaragalu' },
  { id: 'por_kan_2', subjectId: 'Kannada', chapterNo: 'Module 2', title: 'ಪದ್ಯ ಭಾಗ (Poetry — Vachanas & Keertanas)', description: 'Classical, medieval vachanas, Purandara Dasa keertanas, and modern poems.', hours: 6, status: 'pending', linkedNoteId: 'note_kan_1', linkedQuizTopicId: 'kan_swaragalu' },
  { id: 'por_kan_3', subjectId: 'Kannada', chapterNo: 'Module 3', title: 'ಪೂರಕ ವಾಚನ (Supplementary Reader)', description: 'Rapid reading selections to build fluency and vocabulary.', hours: 5, status: 'pending', linkedNoteId: 'note_kan_2', linkedQuizTopicId: 'kan_ankigalu' },
  { id: 'por_kan_4', subjectId: 'Kannada', chapterNo: 'Module 4', title: 'ವ್ಯಾಕರಣ (Grammar — Sandhi, Samasa, Alankara)', description: 'Core Kannada grammar rules: ಸಂಧಿ, ಸಮಾಸ, ಅಲಂಕಾರ, ಛಂದಸ್ಸು.', hours: 6, status: 'pending', linkedNoteId: 'note_kan_2', linkedQuizTopicId: 'kan_ankigalu' },
  { id: 'por_kan_5', subjectId: 'Kannada', chapterNo: 'Module 5', title: 'ರಚನೆ (Letter, Essay Writing & Translation)', description: 'Formal/informal letters, short essays, and simple translation.', hours: 5, status: 'pending', linkedNoteId: 'note_kan_2', linkedQuizTopicId: 'kan_ankigalu' }
];

export const DEFAULT_SCHEDULE = [];

export const DEFAULT_NOTES = [
  {
    id: 'note_eng_1',
    subjectId: 'English',
    unit: 'Unit 1',
    title: 'How to Read & Understand Short Passages',
    summary: 'Simple three-step method to find the main idea and answer comprehension questions.',
    readTime: '4 min read',
    bookmarked: true,
    points: [
      'Read the passage slowly twice. Underline unfamiliar words and people’s names.',
      'Look at the first and last sentences of each paragraph to find the main idea.',
      'Answer using words from the question so your sentence is complete and clear.',
      'Check for keywords like Who (person), Where (place), When (time), and Why (reason).'
    ],
    example: 'Passage: "Meera waters the tulsi plant every morning before school." — Who waters the plant? Answer: Meera waters the plant.'
  },
  {
    id: 'note_eng_2',
    subjectId: 'English',
    unit: 'Unit 2',
    title: 'Nouns, Verbs & Simple Tenses',
    summary: 'Building clear sentences with naming words, action words, and time markers.',
    readTime: '5 min read',
    bookmarked: false,
    points: [
      'Noun: A naming word for a person, place, animal, or thing (e.g., teacher, school, mango).',
      'Verb: An action word that tells what someone does (e.g., read, sing, type, plant).',
      'Present Tense: Actions happening now or daily ("I practice music every day").',
      'Past Tense: Actions finished earlier ("We typed the letter yesterday").'
    ],
    example: 'Convert to past tense: "Ananya plays the keyboard." → "Ananya played the keyboard."'
  },
  {
    id: 'note_eng_3',
    subjectId: 'English',
    unit: 'Unit 3',
    title: 'Format of a Simple Leave Application',
    summary: 'Polite, concise structure for school leave letters in NIOS English exams.',
    readTime: '3 min read',
    bookmarked: false,
    points: [
      'Write Date and "To, The Principal / Class Teacher" neatly at the top left.',
      'Add a short Subject line (e.g., "Request for one day leave").',
      'Start with "Respected Sir / Madam," and state the reason and date clearly.',
      'End politely with "Thanking you, Yours sincerely," and your name.'
    ],
    example: 'Subject: Leave for medical check-up. "I kindly request leave on 12th January as I have a clinic appointment."'
  },
  {
    id: 'note_car_1',
    subjectId: 'CarnaticMusic',
    unit: 'Unit 1',
    title: 'The Seven Sapta Swaras',
    summary: 'Names, abbreviations, and natural inspiration of the 7 foundational Carnatic notes.',
    readTime: '4 min read',
    bookmarked: true,
    points: [
      'Sa (Shadjam) — Tonic / base note; gives the stable foundation to every song.',
      'Ri (Rishabham), Ga (Gandharam), Ma (Madhyamam) — Middle rising notes.',
      'Pa (Panchamam) — Fifth note; constant like Sa (never changes variant).',
      'Da (Dhaivatam), Ni (Nishadam) — Higher notes leading smoothly back to upper Sa.'
    ],
    example: 'Arohanam (Ascending): Sa Ri Ga Ma Pa Da Ni Ṡa  |  Avarohanam (Descending): Ṡa Ni Da Pa Ma Ga Ri Sa'
  },
  {
    id: 'note_car_2',
    subjectId: 'CarnaticMusic',
    unit: 'Unit 2',
    title: 'Understanding Tala: Adi & Rupaka',
    summary: 'Keeping steady musical rhythm (laya) using simple hand claps and finger counts.',
    readTime: '5 min read',
    bookmarked: false,
    points: [
      'Tala measures time in music using repeating beat cycles called Avartanam.',
      'Adi Tala (8 beats): Chatusra Jati Triputa — 1 clap + 3 finger counts + clap + wave + clap + wave.',
      'Rupaka Tala (3 beats): 1 clap + 1 clap + 1 wave (commonly taught for beginner geethams).',
      'Practice counting slowly at one uniform speed (Kala) before singing fast.'
    ],
    example: 'Adi Tala count: 1 (Clap) – 2 (Pinky) – 3 (Ring) – 4 (Middle) – 5 (Clap) – 6 (Wave) – 7 (Clap) – 8 (Wave).'
  },
  {
    id: 'note_car_3',
    subjectId: 'CarnaticMusic',
    unit: 'Unit 3',
    title: 'Mayamalavagowla & Sarali Varisai',
    summary: 'Why beginners start Carnatic music with Mayamalavagowla raga and basic note patterns.',
    readTime: '4 min read',
    bookmarked: false,
    points: [
      'Mayamalavagowla is the 15th Melakarta raga and creates balanced symmetry for beginners.',
      'Sarali Varisai trains students to move smoothly from lower Sa to upper Sa.',
      'Always sing along with a Tanpura Shruti box so pitch accuracy improves naturally.',
      'Practice each varisai in three speeds: 1st speed (1 note/beat), 2nd (2/beat), 3rd (4/beat).'
    ],
    example: 'Sarali Varisai 1: S R G M | P D || N Ṡ |  —  Ṡ N D P | M G || R S |'
  },
  {
    id: 'note_deo_1',
    subjectId: 'DataEntry',
    unit: 'Unit 1',
    title: 'Input, Output & Storage Devices',
    summary: 'Core hardware parts of a computer and how data flows through them.',
    readTime: '4 min read',
    bookmarked: true,
    points: [
      'Input Devices send data into the computer: Keyboard, Mouse, Scanner, Microphone.',
      'Processing Unit (CPU) is the "brain" that calculates and follows instructions.',
      'Output Devices show results: Monitor (screen), Printer (paper), Speakers (sound).',
      'Storage Devices keep files safely: Hard Disk / SSD, USB Pen Drive, Cloud Drive.'
    ],
    example: 'Typing your name (Keyboard → Input) → Processed by CPU → Displayed on screen (Monitor → Output).'
  },
  {
    id: 'note_deo_2',
    subjectId: 'DataEntry',
    unit: 'Unit 2',
    title: 'Essential Word Processing Shortcuts',
    summary: 'Keyboard shortcuts that make typing, editing, and saving documents much faster.',
    readTime: '3 min read',
    bookmarked: false,
    points: [
      'Ctrl + S — Save your work frequently so nothing is lost.',
      'Ctrl + C / Ctrl + V / Ctrl + X — Copy, Paste, and Cut selected text.',
      'Ctrl + B / Ctrl + I / Ctrl + U — Bold, Italic, and Underline headings.',
      'Ctrl + Z — Undo the last mistake immediately. Ctrl + P — Print document.'
    ],
    example: 'Tip: Use Align Center for titles and Left Align for neat paragraphs.'
  },
  {
    id: 'note_deo_3',
    subjectId: 'DataEntry',
    unit: 'Unit 3',
    title: 'Spreadsheets & Basic Excel Formulas',
    summary: 'Understanding rows, columns, cell names, and everyday calculation formulas.',
    readTime: '5 min read',
    bookmarked: false,
    points: [
      'Rows are numbered (1, 2, 3...) and Columns are lettered (A, B, C...). Where they meet is a Cell (e.g., B2).',
      'Every formula in a spreadsheet must begin with an equals sign (=).',
      '=SUM(B2:B6) adds all numbers from cell B2 through B6.',
      '=AVERAGE(B2:B6) finds the mean mark. =MAX() finds highest, =MIN() finds lowest.'
    ],
    example: 'If marks are in cells C2, C3, C4: total = =SUM(C2:C4), average = =AVERAGE(C2:C4).'
  },
  {
    id: 'note_voc_1',
    subjectId: 'Vocational',
    unit: 'Unit 1',
    title: 'Tailoring Tools & Hand-Stitching Safety',
    summary: 'Essential tools for basic stitching and safe workshop habits for learners.',
    readTime: '4 min read',
    bookmarked: false,
    points: [
      'Key tools: Measuring tape, fabric scissors, chalk, pins, sewing needles, and thread.',
      'Always pass scissors with the handles facing the other person, blades closed.',
      'Running stitch is great for simple hems and temporary basting.',
      'Keep needles stored safely in a pincushion immediately after finishing.'
    ],
    example: 'Always measure twice with the tape before cutting any cloth with fabric chalk.'
  },
  {
    id: 'note_voc_2',
    subjectId: 'Vocational',
    unit: 'Unit 2',
    title: 'Kitchen Hygiene & Food Safety Rules',
    summary: 'Clean, safe habits required in bakery, cooking, and hospitality training.',
    readTime: '4 min read',
    bookmarked: false,
    points: [
      'Wash hands with soap for 20 seconds before touching ingredients or trays.',
      'Tie back hair, wear a clean apron, and keep nails trimmed and clean.',
      'Use separate chopping boards for raw vegetables and ready-to-eat foods.',
      'Always use dry oven mitts when handling hot baking trays and label expiry dates.'
    ],
    example: 'Check measurement spoons carefully: tsp = teaspoon, tbsp = tablespoon (1 tbsp ≈ 3 tsp).'
  },
  {
    id: 'note_voc_3',
    subjectId: 'Vocational',
    unit: 'Unit 3',
    title: 'Easy Organic Kitchen Gardening',
    summary: 'Steps to grow healthy herbs and vegetables using compost and careful watering.',
    readTime: '4 min read',
    bookmarked: false,
    points: [
      'Choose a sunny spot (4–6 hours of sunlight) and pots with drainage holes at the bottom.',
      'Mix garden soil with organic compost (vermicompost or dry leaves) for nutrients.',
      'Water plants gently in the morning or evening—avoid soaking leaves in harsh midday sun.',
      'Easy starter plants: Tulsi, mint (pudina), coriander, marigold, and curry leaves.'
    ],
    example: 'Touch the top 1 inch of soil: if it feels dry, it is time to water the plant.'
  },
  {
    id: 'note_mat_1',
    subjectId: 'Mathematics',
    unit: 'Unit 1',
    title: 'Everyday Addition & Coin Counting',
    summary: 'Counting real items and Indian currency notes/coins for daily life confidence.',
    readTime: '3 min read',
    bookmarked: false,
    points: [
      'Start counting from the larger number and count forward on fingers or objects.',
      'Practice grouping coins into piles of ₹10 to add faster.',
      'Check change: Money Paid − Item Cost = Change Returned.'
    ],
    example: 'Item costs ₹15. You pay ₹20. Change returned = 20 − 15 = ₹5.'
  },
  {
    id: 'note_mat_2',
    subjectId: 'Mathematics',
    unit: 'Unit 2',
    title: '2D Shapes Around Us',
    summary: 'Properties of circles, squares, rectangles, and triangles in everyday objects.',
    readTime: '3 min read',
    bookmarked: false,
    points: [
      'Square: 4 equal straight sides and 4 square corners (e.g., tile, handkerchief).',
      'Circle: Round with curved edge and 0 corners (e.g., coin, wall clock, wheel).',
      'Triangle: 3 straight sides and 3 corners (e.g., warning sign, samosa).'
    ],
    example: 'Look around the classroom and name one square, one circle, and one triangle!'
  },
  {
    id: 'note_kan_1',
    subjectId: 'Kannada',
    unit: 'Unit 1',
    title: 'ಕನ್ನಡ ಸ್ವರಗಳು (ಅ, ಆ, ಇ, ಈ)',
    summary: 'Foundational Kannada vowel sounds paired with easy picture words.',
    readTime: '3 min read',
    bookmarked: true,
    points: [
      'ಅ — ಅರಸ (King), ಅಮ್ಮ (Mother) — short "a" sound.',
      'ಆ — ಆನೆ (Elephant), ಆಟ (Game) — long "aa" sound.',
      'ಇ — ಇಲಿ (Mouse), ಇರುವೆ (Ant) — short "i" sound.',
      'ಈ — ಈಜು (Swimming), ಈರುಳ್ಳಿ (Onion) — long "ee" sound.'
    ],
    example: 'ಅ ಆ ಇ ಈ — practice aloud slowly using the Read Aloud button above!'
  },
  {
    id: 'note_kan_2',
    subjectId: 'Kannada',
    unit: 'Unit 2',
    title: 'ಕನ್ನಡ ಅಂಕಿಗಳು (೧–೫) ಮತ್ತು ಸರಳ ಪದಗಳು',
    summary: 'Reading Kannada numerals and everyday home/nature vocabulary.',
    readTime: '3 min read',
    bookmarked: false,
    points: [
      '೧ (ಒಂದು = 1), ೨ (ಎರಡು = 2), ೩ (ಮೂರು = 3), ೪ (ನಾಲ್ಕು = 4), ೫ (ಐದು = 5).',
      'ಮನೆ = Home (ನಾವು ವಾಸಿಸುವ ಸ್ಥಳ).',
      'ಮರ = Tree (ನಮಗೆ ನೆರಳು ನೀಡುತ್ತದೆ).',
      'ಹೂವು = Flower (ತೋಟದಲ್ಲಿ ಅರಳುತ್ತದೆ).'
    ],
    example: 'Count fruits aloud: ೧ ಮಾವು, ೨ ಸೇಬು, ೩ ಬಾಳೆಹಣ್ಣು.'
  }
];

export const DEFAULT_VIDEOS = [
  {
    id: 'vid_1',
    subjectId: 'English',
    title: 'Reading Comprehension Made Simple',
    duration: '04:30',
    level: 'NIOS 202',
    description: 'Guided walkthrough of finding Who, What, Where, and Main Idea in short passages.',
    type: 'concept_clip',
    linkedTopicId: 'eng_nios_comp',
    externalUrl: 'https://www.youtube.com/results?search_query=NIOS+202+English+reading+comprehension'
  },
  {
    id: 'vid_2',
    subjectId: 'CarnaticMusic',
    title: 'Sapta Swaras & Adi Tala Practice',
    duration: '06:15',
    level: 'NIOS 243',
    description: 'Visual step-by-step guide to singing Sa Ri Ga Ma Pa Da Ni and counting 8 beats in Adi Tala.',
    type: 'concept_clip',
    linkedTopicId: 'car_swaras',
    externalUrl: 'https://www.youtube.com/results?search_query=Carnatic+music+sapta+swaras+adi+tala+lesson'
  },
  {
    id: 'vid_3',
    subjectId: 'DataEntry',
    title: 'Computer Hardware & Excel SUM Formula',
    duration: '05:45',
    level: 'NIOS 229',
    description: 'Visual demonstration of Input/Output devices and calculating totals using =SUM().',
    type: 'concept_clip',
    linkedTopicId: 'deo_basics',
    externalUrl: 'https://www.youtube.com/results?search_query=NIOS+229+Data+Entry+Operations+Excel+basics'
  },
  {
    id: 'vid_4',
    subjectId: 'Vocational',
    title: 'Safe Tailoring, Hygiene & Kitchen Gardening',
    duration: '05:10',
    level: 'NIOS 632',
    description: 'Practical livelihood training essentials with visual checklists for classroom demos.',
    type: 'concept_clip',
    linkedTopicId: 'voc_skills',
    externalUrl: 'https://www.youtube.com/results?search_query=NIOS+vocational+training+tailoring+kitchen+gardening'
  },
  {
    id: 'vid_5',
    subjectId: 'Mathematics',
    title: 'Visual Addition & 2D Shapes Demo',
    duration: '03:50',
    level: 'NIOS 211',
    description: 'Step-by-step counting with fruits and identifying circles, squares, and triangles.',
    type: 'concept_clip',
    linkedTopicId: 'math_addition',
    externalUrl: 'https://www.youtube.com/results?search_query=visual+addition+2D+shapes+for+kids'
  },
  {
    id: 'vid_6',
    subjectId: 'Kannada',
    title: 'ಕನ್ನಡ ಸ್ವರಗಳು ಮತ್ತು ಅಂಕಿಗಳು (Vowels & Numbers)',
    duration: '04:20',
    level: 'NIOS 208',
    description: 'Clear audio-visual lesson covering ಅ ಆ ಇ ಈ and counting ೧ to ೫.',
    type: 'concept_clip',
    linkedTopicId: 'kan_swaragalu',
    externalUrl: 'https://www.youtube.com/results?search_query=Kannada+swaragalu+ankigalu+learning'
  }
];

export const DEFAULT_STUDENTS = [];

export const DEFAULT_EXAMS = [
  {
    id: 'exam_eng_1',
    subjectId: 'English',
    title: 'NIOS 202 — English Mock Test',
    durationMinutes: 20,
    totalMarks: 20,
    instructions: '20 shuffled questions across Reading Comprehension, Vocabulary, Grammar & Formal Writing.',
    questions: [
      {
        q: 'Which of the following is a NOUN (naming word)?',
        options: ['School', 'Quickly', 'Jump', 'Happy'],
        answer: 'School',
        explanation: 'A noun names a person, place, animal, or thing. "School" is a place.'
      },
      {
        q: 'Choose the correct past tense form: "Yesterday, Meera ____ a letter."',
        options: ['writes', 'wrote', 'writing', 'write'],
        answer: 'wrote',
        explanation: '"Wrote" is the simple past tense of "write" for actions finished yesterday.'
      },
      {
        q: 'Which greeting is most polite at the start of a formal leave letter?',
        options: ['Hey buddy,', 'What is up,', 'Respected Sir / Madam,', 'Bye now,'],
        answer: 'Respected Sir / Madam,',
        explanation: 'Formal letters to teachers or principals open with "Respected Sir / Madam,".'
      },
      {
        q: 'To find the main idea of a short passage, you should first check:',
        options: ['Only the last word', 'First and last sentences', 'Random punctuation marks', 'The page number'],
        answer: 'First and last sentences',
        explanation: 'Topic sentences at the beginning and summary sentences at the end usually state the main idea.'
      }
    ]
  },
  {
    id: 'exam_car_1',
    subjectId: 'CarnaticMusic',
    title: 'NIOS 243 — Carnatic Music Mock Test',
    durationMinutes: 20,
    totalMarks: 20,
    instructions: '20 shuffled questions across Sapta Swaras, Ragas, Composers, Talas & Rhythm.',
    questions: [
      {
        q: 'How many fundamental Sapta Swaras are there in Carnatic music?',
        options: ['5', '6', '7', '9'],
        answer: '7',
        explanation: 'The 7 Sapta Swaras are Sa, Ri, Ga, Ma, Pa, Da, and Ni.'
      },
      {
        q: 'How many beats (aksharas) are in one cycle of Adi Tala?',
        options: ['3 beats', '6 beats', '8 beats', '12 beats'],
        answer: '8 beats',
        explanation: 'Adi Tala (Chatusra Jati Triputa) has 4 + 2 + 2 = 8 beats.'
      },
      {
        q: 'Which two swaras remain constant (Achalaswaras) without flat or sharp variants?',
        options: ['Sa and Pa', 'Ri and Ga', 'Ma and Da', 'Ga and Ni'],
        answer: 'Sa and Pa',
        explanation: 'Shadjam (Sa) and Panchamam (Pa) never change pitch variants.'
      },
      {
        q: 'In which Melakarta raga are beginner Sarali Varisai lessons taught?',
        options: ['Kalyani', 'Mayamalavagowla', 'Shankarabharanam', 'Mohanam'],
        answer: 'Mayamalavagowla',
        explanation: 'Mayamalavagowla (15th Melakarta) is the traditional beginner raga.'
      }
    ]
  },
  {
    id: 'exam_deo_1',
    subjectId: 'DataEntry',
    title: 'NIOS 229 — Data Entry Operations Mock Test',
    durationMinutes: 20,
    totalMarks: 20,
    instructions: '20 shuffled questions across Computer Basics, Word Processing, Spreadsheet Formulas & Cyber Safety.',
    questions: [
      {
        q: 'Which keyboard shortcut is used to SAVE a document?',
        options: ['Ctrl + P', 'Ctrl + S', 'Ctrl + X', 'Ctrl + Z'],
        answer: 'Ctrl + S',
        explanation: 'Ctrl + S saves your current document quickly.'
      },
      {
        q: 'Every formula in a spreadsheet (Excel) must begin with which symbol?',
        options: ['#', '@', '=', '$'],
        answer: '=',
        explanation: 'An equals sign (=) tells the spreadsheet to calculate a formula.'
      },
      {
        q: 'Which of the following is an OUTPUT device?',
        options: ['Keyboard', 'Mouse', 'Scanner', 'Monitor'],
        answer: 'Monitor',
        explanation: 'A Monitor displays visual output from the computer.'
      },
      {
        q: 'Which formula adds the numbers from cell A1 to A5?',
        options: ['=ADD(A1:A5)', '=SUM(A1:A5)', '=TOTAL(A1-A5)', '=PLUS(A1:A5)'],
        answer: '=SUM(A1:A5)',
        explanation: 'SUM() calculates the total of a range of cells.'
      }
    ]
  },
  {
    id: 'exam_voc_1',
    subjectId: 'Vocational',
    title: 'NIOS 256/605 — Vocational Training Mock Test',
    durationMinutes: 20,
    totalMarks: 20,
    instructions: '20 shuffled questions across Tailoring, Embroidery, Bakery Hygiene, Preservation, Gardening & Workplace Etiquette.',
    questions: [
      {
        q: 'What should you do FIRST before touching bakery ingredients?',
        options: ['Wash hands with soap', 'Turn on the fan', 'Call a friend', 'Count coins'],
        answer: 'Wash hands with soap',
        explanation: 'Proper handwashing prevents contamination and ensures food hygiene.'
      },
      {
        q: 'How should you safely pass a pair of scissors to a classmate?',
        options: ['Open blades first', 'Handles first, blades closed', 'Toss them gently', 'Hold by the tip'],
        answer: 'Handles first, blades closed',
        explanation: 'Passing closed scissors handle-first prevents accidental cuts.'
      },
      {
        q: 'When is the best time to water kitchen garden plants?',
        options: ['Harsh midday sun', 'Morning or evening', 'Only once a month', 'Midnight every hour'],
        answer: 'Morning or evening',
        explanation: 'Watering in cooler hours reduces evaporation and helps roots absorb moisture.'
      },
      {
        q: 'Which workplace habit shows good office etiquette?',
        options: ['Arriving late daily', 'Interrupting callers', 'Punctuality & neat filing', 'Leaving desk cluttered'],
        answer: 'Punctuality & neat filing',
        explanation: 'Being on time and organizing files neatly builds trust and efficiency.'
      }
    ]
  },
  {
    id: 'exam_mat_1',
    subjectId: 'Mathematics',
    title: 'NIOS 211 — Mathematics Mock Test',
    durationMinutes: 20,
    totalMarks: 20,
    instructions: '20 shuffled questions covering Number Systems, Money Counting, Shapes, Perimeter, Area & Mensuration.',
    questions: [
      {
        q: 'An item costs ₹15 and you pay ₹20. How much change should you get back?',
        options: ['₹3', '₹5', '₹10', '₹15'],
        answer: '₹5',
        explanation: 'Money Paid − Item Cost = 20 − 15 = ₹5.'
      },
      {
        q: 'How many straight sides and corners does a square have?',
        options: ['3', '4', '5', '6'],
        answer: '4',
        explanation: 'A square has 4 equal straight sides and 4 square corners.'
      }
    ]
  },
  {
    id: 'exam_kan_1',
    subjectId: 'Kannada',
    title: 'NIOS 208 — Kannada (ಕನ್ನಡ) Mock Test',
    durationMinutes: 20,
    totalMarks: 20,
    instructions: '20 shuffled questions covering ಕನ್ನಡ ಸ್ವರಗಳು (Vowels), ಅಂಕಿಗಳು (Numerals), Vocabulary & Grammar.',
    questions: [
      {
        q: 'What is the Kannada numeral ೩ in English?',
        options: ['1', '2', '3', '4'],
        answer: '3',
        explanation: '೧ = 1, ೨ = 2, ೩ = 3, ೪ = 4, ೫ = 5.'
      },
      {
        q: 'Which word starts with the vowel ಅ?',
        options: ['ಆನೆ', 'ಅಮ್ಮ', 'ಇಲಿ', 'ಈಜು'],
        answer: 'ಅಮ್ಮ',
        explanation: 'ಅಮ್ಮ (Mother) starts with the short vowel ಅ.'
      }
    ]
  }
];

export const DEFAULT_ANNOUNCEMENTS = [];
