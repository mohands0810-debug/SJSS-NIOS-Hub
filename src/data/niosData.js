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
    id: 'CP',
    name: 'Cerebral Palsy (CP)',
    icon: 'fa-universal-access',
    noteStyle: 'Accessible digital & audio notes',
    approach: 'Accessible digital notes, audio lessons, large touch targets, and assistive communication support.',
    challenges: 'Movement, posture, coordination, or speech access.'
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
    code: 'NIOS 632',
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
  // English (NIOS 202)
  {
    id: 'por_eng_1',
    subjectId: 'English',
    chapterNo: 'Unit 1',
    title: 'Reading Comprehension & Main Ideas',
    description: 'Understanding short passages, finding key facts, and identifying new vocabulary.',
    hours: 6,
    status: 'pending',
    linkedNoteId: 'note_eng_1',
    linkedQuizTopicId: 'eng_nios_comp'
  },
  {
    id: 'por_eng_2',
    subjectId: 'English',
    chapterNo: 'Unit 2',
    title: 'Grammar Foundations (Nouns, Verbs & Tenses)',
    description: 'Using correct parts of speech and forming simple present, past, and future sentences.',
    hours: 8,
    status: 'pending',
    linkedNoteId: 'note_eng_2',
    linkedQuizTopicId: 'eng_nios_grammar'
  },
  {
    id: 'por_eng_3',
    subjectId: 'English',
    chapterNo: 'Unit 3',
    title: 'Everyday Writing: Letters, Messages & Notices',
    description: 'Writing polite leave letters, short notices, and clear everyday messages.',
    hours: 6,
    status: 'pending',
    linkedNoteId: 'note_eng_3',
    linkedQuizTopicId: 'eng_nios_comp'
  },
  {
    id: 'por_eng_4',
    subjectId: 'English',
    chapterNo: 'Unit 4',
    title: 'Spoken Communication & Polite Expressions',
    description: 'Greetings, introducing yourself, asking directions, and active listening.',
    hours: 5,
    status: 'pending',
    linkedNoteId: 'note_eng_1',
    linkedQuizTopicId: 'eng_nios_grammar'
  },

  // Carnatic Music (NIOS 243)
  {
    id: 'por_car_1',
    subjectId: 'CarnaticMusic',
    chapterNo: 'Unit 1',
    title: 'Swaras & Sapta Swaras (Sa Ri Ga Ma Pa Da Ni)',
    description: 'Origin, names, and accurate pitch singing of the seven fundamental musical notes.',
    hours: 8,
    status: 'pending',
    linkedNoteId: 'note_car_1',
    linkedQuizTopicId: 'car_swaras'
  },
  {
    id: 'por_car_2',
    subjectId: 'CarnaticMusic',
    chapterNo: 'Unit 2',
    title: 'Shruti, Laya & Talas (Adi & Rupaka)',
    description: 'Maintaining steady beat cycles with hand gestures (laghu, drutam, anudrutam).',
    hours: 8,
    status: 'pending',
    linkedNoteId: 'note_car_2',
    linkedQuizTopicId: 'car_talas'
  },
  {
    id: 'por_car_3',
    subjectId: 'CarnaticMusic',
    chapterNo: 'Unit 3',
    title: 'Sarali Varisai & Sapta Tala Alankaras',
    description: 'Foundational vocal exercises in Mayamalavagowla raga for voice control and rhythm.',
    hours: 10,
    status: 'pending',
    linkedNoteId: 'note_car_3',
    linkedQuizTopicId: 'car_swaras'
  },
  {
    id: 'por_car_4',
    subjectId: 'CarnaticMusic',
    chapterNo: 'Unit 4',
    title: 'Simple Geethams & Composers',
    description: 'Learning Lambodara (Malahari) and appreciating Purandara Dasa & the Trinity.',
    hours: 6,
    status: 'pending',
    linkedNoteId: 'note_car_2',
    linkedQuizTopicId: 'car_talas'
  },

  // Data Entry Operations (NIOS 229)
  {
    id: 'por_deo_1',
    subjectId: 'DataEntry',
    chapterNo: 'Unit 1',
    title: 'Computer Fundamentals & Input/Output Devices',
    description: 'Identifying hardware components, keyboard rows, mouse actions, and file folders.',
    hours: 6,
    status: 'pending',
    linkedNoteId: 'note_deo_1',
    linkedQuizTopicId: 'deo_basics'
  },
  {
    id: 'por_deo_2',
    subjectId: 'DataEntry',
    chapterNo: 'Unit 2',
    title: 'Word Processing: Formatting & Shortcuts',
    description: 'Creating clean documents, bold/italic/align formatting, tables, and saving files.',
    hours: 8,
    status: 'pending',
    linkedNoteId: 'note_deo_2',
    linkedQuizTopicId: 'deo_office'
  },
  {
    id: 'por_deo_3',
    subjectId: 'DataEntry',
    chapterNo: 'Unit 3',
    title: 'Spreadsheets: Cells, Rows & Basic Formulas',
    description: 'Entering data accurately and using SUM, AVERAGE, MIN, and MAX formulas.',
    hours: 10,
    status: 'pending',
    linkedNoteId: 'note_deo_3',
    linkedQuizTopicId: 'deo_office'
  },
  {
    id: 'por_deo_4',
    subjectId: 'DataEntry',
    chapterNo: 'Unit 4',
    title: 'Internet Basics, Email & Cyber Safety',
    description: 'Using search engines safely, writing polite emails, and protecting passwords.',
    hours: 6,
    status: 'pending',
    linkedNoteId: 'note_deo_1',
    linkedQuizTopicId: 'deo_basics'
  },

  // Vocational Training (NIOS 632)
  {
    id: 'por_voc_1',
    subjectId: 'Vocational',
    chapterNo: 'Unit 1',
    title: 'Basic Tailoring, Stitching & Hand Crafts',
    description: 'Tools of tailoring, safety with needles/scissors, running stitch, and button fixing.',
    hours: 10,
    status: 'pending',
    linkedNoteId: 'note_voc_1',
    linkedQuizTopicId: 'voc_skills'
  },
  {
    id: 'por_voc_2',
    subjectId: 'Vocational',
    chapterNo: 'Unit 2',
    title: 'Bakery, Hygiene & Culinary Basics',
    description: 'Kitchen hygiene, measuring ingredients accurately, and safe food handling practices.',
    hours: 8,
    status: 'pending',
    linkedNoteId: 'note_voc_2',
    linkedQuizTopicId: 'voc_hygiene'
  },
  {
    id: 'por_voc_3',
    subjectId: 'Vocational',
    chapterNo: 'Unit 3',
    title: 'Kitchen Gardening & Plant Care',
    description: 'Soil preparation, watering routines, organic composting, and growing easy herbs.',
    hours: 8,
    status: 'pending',
    linkedNoteId: 'note_voc_3',
    linkedQuizTopicId: 'voc_skills'
  },
  {
    id: 'por_voc_4',
    subjectId: 'Vocational',
    chapterNo: 'Unit 4',
    title: 'Office Assistance & Workplace Etiquette',
    description: 'Filing documents, answering calls politely, punctuality, and teamwork skills.',
    hours: 6,
    status: 'pending',
    linkedNoteId: 'note_voc_2',
    linkedQuizTopicId: 'voc_hygiene'
  },

  // Mathematics (NIOS 211)
  {
    id: 'por_mat_1',
    subjectId: 'Mathematics',
    chapterNo: 'Unit 1',
    title: 'Visual Addition & Everyday Counting',
    description: 'Counting concrete objects and adding numbers accurately up to 20.',
    hours: 6,
    status: 'pending',
    linkedNoteId: 'note_mat_1',
    linkedQuizTopicId: 'math_addition'
  },
  {
    id: 'por_mat_2',
    subjectId: 'Mathematics',
    chapterNo: 'Unit 2',
    title: '2D Shapes & Everyday Money',
    description: 'Recognizing circles, squares, triangles, and counting Indian currency coins/notes.',
    hours: 6,
    status: 'pending',
    linkedNoteId: 'note_mat_2',
    linkedQuizTopicId: 'math_shapes'
  },

  // Kannada (NIOS 208)
  {
    id: 'por_kan_1',
    subjectId: 'Kannada',
    chapterNo: 'Unit 1',
    title: 'ಕನ್ನಡ ಸ್ವರಗಳು (Vowels ಅ–ಈ)',
    description: 'Recognizing, pronouncing, and matching foundational Kannada vowels with words.',
    hours: 6,
    status: 'pending',
    linkedNoteId: 'note_kan_1',
    linkedQuizTopicId: 'kan_swaragalu'
  },
  {
    id: 'por_kan_2',
    subjectId: 'Kannada',
    chapterNo: 'Unit 2',
    title: 'ಕನ್ನಡ ಅಂಕಿಗಳು & ಸರಳ ಪದಗಳು (Numbers & Words)',
    description: 'Counting ೧–೫ with Kannada numerals and reading simple everyday words.',
    hours: 6,
    status: 'pending',
    linkedNoteId: 'note_kan_2',
    linkedQuizTopicId: 'kan_ankigalu'
  }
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
    title: 'NIOS 202 — English Practice Paper 1',
    durationMinutes: 10,
    totalMarks: 20,
    instructions: 'Read each question carefully. Select the best option and submit to view your score and answer key.',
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
    title: 'NIOS 243 — Carnatic Music Mock Test 1',
    durationMinutes: 10,
    totalMarks: 20,
    instructions: 'Answer these foundational theory questions on Swaras, Talas, and Ragas.',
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
    durationMinutes: 10,
    totalMarks: 20,
    instructions: 'Covers Computer Basics, MS Word shortcuts, Spreadsheet formulas, and Cyber Safety.',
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
    title: 'NIOS 632 — Vocational Training Practice Test',
    durationMinutes: 10,
    totalMarks: 20,
    instructions: 'Practical safety, hygiene, tailoring, and gardening readiness check.',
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
  }
];

export const DEFAULT_ANNOUNCEMENTS = [];
