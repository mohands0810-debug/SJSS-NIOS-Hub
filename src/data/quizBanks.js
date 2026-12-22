/**
 * Sri Jnanakshi Shubhodaya School — Class 10 NIOS Unit Quiz Banks
 * 20 structured, age-appropriate questions for each core unit across all 6 subjects.
 * Total: 12 units × 20 questions = 240 unit-aligned quiz questions.
 */

const mk = (taskPrompt, taskItems, options, correctAnswer, successMessage) => ({
  taskPrompt,
  taskItems,
  options,
  correctAnswer,
  successMessage
});

export const UNIT_QUIZ_BANKS = {
  // 1. ENGLISH (NIOS 202) — Unit 1: Reading Comprehension & Everyday Writing (20)
  eng_nios_comp: [
    mk('Read: "Meera waters the tulsi plant every morning." WHO waters the plant?', ['Meera', 'Tulsi', 'Morning'], ['Meera', 'Tulsi', 'Morning'], 'Meera', 'Correct! Meera is the person doing the action.'),
    mk('Which question word helps find the PLACE in a passage?', ['Where', 'Who', 'When'], ['Where', 'Who', 'When'], 'Where', 'Well done! "Where" asks about a place.'),
    mk('Which question word helps find the TIME in a passage?', ['When', 'Who', 'Why'], ['When', 'Who', 'Why'], 'When', 'Correct! "When" asks about time or day.'),
    mk('Which question word helps find the REASON in a story?', ['Why', 'Where', 'What'], ['Why', 'Where', 'What'], 'Why', 'Great! "Why" asks for the reason.'),
    mk('Which greeting is most polite for a formal leave letter?', ['Respected Sir / Madam,', 'Hey buddy,', 'See you,'], ['Respected Sir / Madam,', 'Hey buddy,', 'See you,'], 'Respected Sir / Madam,', 'Polite and formal! Always start school letters respectfully.'),
    mk('Where should you write the DATE in a formal letter?', ['Top left', 'Middle', 'Bottom edge'], ['Top left', 'Middle', 'Bottom edge'], 'Top left', 'Correct! The date sits neatly at the top left.'),
    mk('How should you end a formal leave application?', ['Yours sincerely,', 'Bye dude,', 'Later,'], ['Yours sincerely,', 'Bye dude,', 'Later,'], 'Yours sincerely,', 'Well done! "Yours sincerely" is polite and formal.'),
    mk('Read: "Ravi took an umbrella because it was raining." WHY did he take it?', ['It was raining', 'He felt hungry', 'He went swimming'], ['It was raining', 'He felt hungry', 'He went swimming'], 'It was raining', 'Correct! Rain is the reason Ravi took the umbrella.'),
    mk('To quickly find the main idea of a short paragraph, read:', ['First & last sentences', 'Only one word', 'Page number'], ['First & last sentences', 'Only one word', 'Page number'], 'First & last sentences', 'Smart reading strategy!'),
    mk('Which sentence is a clear Subject Line for a leave letter?', ['Request for one day leave', 'Hello how are you', 'Thanks'], ['Request for one day leave', 'Hello how are you', 'Thanks'], 'Request for one day leave', 'Short and clear subject lines help the reader immediately.'),
    mk('Read: "The bus arrives at 8 AM sharp." WHEN does the bus arrive?', ['8 AM', 'Bus', 'Sharp'], ['8 AM', 'Bus', 'Sharp'], '8 AM', 'Correct! 8 AM tells us the exact time.'),
    mk('What is a NOTICE used for at school?', ['To share information', 'To draw cartoons', 'To hide secrets'], ['To share information', 'To draw cartoons', 'To hide secrets'], 'To share information', 'Correct! Notices inform many people clearly.'),
    mk('Read: "Anita borrowed two books from the library." WHERE did she get them?', ['Library', 'Kitchen', 'Garden'], ['Library', 'Kitchen', 'Garden'], 'Library', 'Great job finding the place!'),
    mk('Which polite expression asks someone for help?', ['Could you please help me?', 'Do it now!', 'Move away!'], ['Could you please help me?', 'Do it now!', 'Move away!'], 'Could you please help me?', 'Polite language builds good communication.'),
    mk('What should you do when you meet a teacher in the morning?', ['Good morning', 'Good night', 'Go away'], ['Good morning', 'Good night', 'Go away'], 'Good morning', 'Well done! "Good morning" is the right greeting.'),
    mk('Read: "The kittens slept warmly in the basket." WHO slept?', ['The kittens', 'The basket', 'Warmly'], ['The kittens', 'The basket', 'Warmly'], 'The kittens', 'Correct! The kittens are the subject.'),
    mk('What does the word "HAPPY" mean most closely?', ['Joyful', 'Angry', 'Tired'], ['Joyful', 'Angry', 'Tired'], 'Joyful', 'Correct! Joyful is a synonym for happy.'),
    mk('What is the opposite (antonym) of "EARLY"?', ['Late', 'Fast', 'Clean'], ['Late', 'Fast', 'Clean'], 'Late', 'Correct! Early and Late are opposites.'),
    mk('What is the opposite of "POLITE"?', ['Rude', 'Kind', 'Quiet'], ['Rude', 'Kind', 'Quiet'], 'Rude', 'Spot on! Rude is the opposite of polite.'),
    mk('Why should we read a passage twice before answering?', ['To understand clearly', 'To waste time', 'To forget words'], ['To understand clearly', 'To waste time', 'To forget words'], 'To understand clearly', 'Reading twice helps catch every important detail!')
  ],

  // 2. ENGLISH (NIOS 202) — Unit 2: Grammar & Tenses (20)
  eng_nios_grammar: [
    mk('Choose the past tense: "Yesterday, Ananya ____ the keyboard."', ['played', 'plays', 'playing'], ['played', 'plays', 'playing'], 'played', 'Awesome! "Played" is the simple past tense.'),
    mk('Which word is a NOUN (naming word)?', ['School', 'Quickly', 'Run'], ['School', 'Quickly', 'Run'], 'School', 'Correct! School is a place.'),
    mk('Which word is a VERB (action word)?', ['Sing', 'Blue', 'Table'], ['Sing', 'Blue', 'Table'], 'Sing', 'Correct! Sing describes an action.'),
    mk('Which word is an ADJECTIVE (describing word)?', ['Bright', 'Jump', 'Pencil'], ['Bright', 'Jump', 'Pencil'], 'Bright', 'Well done! Bright describes how something looks.'),
    mk('Choose the right article: "She ate ____ apple."', ['an', 'a', 'the'], ['an', 'a', 'the'], 'an', 'Correct! Use "an" before vowel sounds.'),
    mk('Choose the right article: "He bought ____ book."', ['a', 'an', 'are'], ['a', 'an', 'are'], 'a', 'Correct! Use "a" before consonant sounds.'),
    mk('Which is the plural of "CHILD"?', ['Children', 'Childs', 'Childes'], ['Children', 'Childs', 'Childes'], 'Children', 'Great! "Children" is an irregular plural.'),
    mk('Which is the plural of "BOX"?', ['Boxes', 'Boxs', 'Boxen'], ['Boxes', 'Boxs', 'Boxen'], 'Boxes', 'Correct! Words ending in -x take -es.'),
    mk('Fill in the blank: "They ____ going to school now."', ['are', 'is', 'am'], ['are', 'is', 'am'], 'are', 'Correct! Plural "They" uses "are".'),
    mk('Fill in the blank: "I ____ proud of my work."', ['am', 'is', 'are'], ['am', 'is', 'are'], 'am', 'Correct! "I" pairs with "am".'),
    mk('Fill in the blank: "She ____ to music every evening."', ['listens', 'listen', 'listening'], ['listens', 'listen', 'listening'], 'listens', 'Correct! Add -s for he/she/it in simple present.'),
    mk('Which punctuation mark ends a QUESTION?', ['?', '.', ','], ['?', '.', ','], '?', 'Well done! Questions end with a question mark.'),
    mk('Which punctuation mark ends a simple statement?', ['.', '?', '!'], ['.', '?', '!'], '.', 'Correct! Statements end with a full stop.'),
    mk('Identify the PRONOUN in: "Rohan smiled because he won."', ['he', 'smiled', 'Rohan'], ['he', 'smiled', 'Rohan'], 'he', 'Correct! "he" replaces the noun Rohan.'),
    mk('Choose the past tense of "WRITE":', ['wrote', 'writed', 'writing'], ['wrote', 'writed', 'writing'], 'wrote', 'Great! "Wrote" is the past tense of write.'),
    mk('Choose the past tense of "GO":', ['went', 'goed', 'gone'], ['went', 'goed', 'gone'], 'went', 'Spot on! "Went" is the simple past of go.'),
    mk('Choose the future tense: "Tomorrow, we ____ plant trees."', ['will', 'was', 'did'], ['will', 'was', 'did'], 'will', 'Correct! "Will" marks future action.'),
    mk('Which word is a PREPOSITION showing position?', ['under', 'apple', 'happy'], ['under', 'apple', 'happy'], 'under', 'Correct! "Under" tells where something is.'),
    mk('Choose the correct spelling:', ['Beautiful', 'Beutiful', 'Beautifull'], ['Beautiful', 'Beutiful', 'Beautifull'], 'Beautiful', 'Great spelling! B-E-A-U-T-I-F-U-L.'),
    mk('Which sentence has correct capitalization?', ['Today is Monday.', 'today is monday.', 'Today is monday.'], ['Today is Monday.', 'today is monday.', 'Today is monday.'], 'Today is Monday.', 'Correct! Start sentences and days with capital letters.')
  ],

  // 3. CARNATIC MUSIC (NIOS 243) — Unit 1: Sapta Swaras & Ragas (20)
  car_swaras: [
    mk('How many fundamental Sapta Swaras are in Carnatic music?', ['7', '5', '9'], ['7', '5', '9'], '7', 'Well done! Sa, Ri, Ga, Ma, Pa, Da, Ni.'),
    mk('Which two swaras are Achalaswaras (fixed pitch)?', ['Sa and Pa', 'Ri and Ga', 'Ma and Da'], ['Sa and Pa', 'Ri and Ga', 'Ma and Da'], 'Sa and Pa', 'Correct! Sa and Pa never change pitch variants.'),
    mk('What is the ascending order of notes (Sa → Ṡa) called?', ['Arohanam', 'Avarohanam', 'Tala'], ['Arohanam', 'Avarohanam', 'Tala'], 'Arohanam', 'Correct! Arohanam goes upward.'),
    mk('What is the descending order of notes (Ṡa → Sa) called?', ['Avarohanam', 'Arohanam', 'Shruti'], ['Avarohanam', 'Arohanam', 'Shruti'], 'Avarohanam', 'Correct! Avarohanam comes downward.'),
    mk('What is the full name of the note "Sa"?', ['Shadjam', 'Shruti', 'Svara'], ['Shadjam', 'Shruti', 'Svara'], 'Shadjam', 'Correct! Sa stands for Shadjam.'),
    mk('What is the full name of the note "Ri"?', ['Rishabham', 'Ragam', 'Rupakam'], ['Rishabham', 'Ragam', 'Rupakam'], 'Rishabham', 'Well done! Ri stands for Rishabham.'),
    mk('What is the full name of the note "Ga"?', ['Gandharam', 'Geetham', 'Gamaka'], ['Gandharam', 'Geetham', 'Gamaka'], 'Gandharam', 'Correct! Ga stands for Gandharam.'),
    mk('What is the full name of the note "Ma"?', ['Madhyamam', 'Mela', 'Mridangam'], ['Madhyamam', 'Mela', 'Mridangam'], 'Madhyamam', 'Correct! Ma is the middle (Madhyama) note.'),
    mk('What is the full name of the note "Pa"?', ['Panchamam', 'Pallavi', 'Pada'], ['Panchamam', 'Pallavi', 'Pada'], 'Panchamam', 'Correct! Pa is the fifth note, Panchamam.'),
    mk('What is the full name of the note "Da"?', ['Dhaivatam', 'Drutam', 'Devarnama'], ['Dhaivatam', 'Drutam', 'Devarnama'], 'Dhaivatam', 'Well done! Da stands for Dhaivatam.'),
    mk('What is the full name of the note "Ni"?', ['Nishadam', 'Nadam', 'Nritya'], ['Nishadam', 'Nadam', 'Nritya'], 'Nishadam', 'Correct! Ni stands for Nishadam.'),
    mk('Which raga is traditionally taught FIRST in Sarali Varisai?', ['Mayamalavagowla', 'Kalyani', 'Mohanam'], ['Mayamalavagowla', 'Kalyani', 'Mohanam'], 'Mayamalavagowla', 'Correct! Mayamalavagowla is the 15th Melakarta raga.'),
    mk('What is the Melakarta number of Mayamalavagowla?', ['15', '29', '65'], ['15', '29', '65'], '15', 'Spot on! Mayamalavagowla is number 15.'),
    mk('Which instrument provides continuous base pitch (Shruti)?', ['Tanpura', 'Mridangam', 'Ghatam'], ['Tanpura', 'Mridangam', 'Ghatam'], 'Tanpura', 'Correct! Tanpura gives the steady Shruti drone.'),
    mk('Who is fondly honored as "Pitamaha" (Grandfather) of Carnatic Music?', ['Purandara Dasa', 'Tyagaraja', 'Dikshitar'], ['Purandara Dasa', 'Tyagaraja', 'Dikshitar'], 'Purandara Dasa', 'Correct! Purandara Dasa structured beginner Carnatic lessons.'),
    mk('Which group of exercises trains smooth upward & downward swaras?', ['Sarali Varisai', 'Varnam', 'Kriti'], ['Sarali Varisai', 'Varnam', 'Kriti'], 'Sarali Varisai', 'Correct! Sarali Varisai builds swara control.'),
    mk('How many main Melakarta (parent) ragas exist?', ['72', '36', '12'], ['72', '36', '12'], '72', 'Well done! There are 72 Melakarta ragas.'),
    mk('Which swara comes right AFTER "Ga" in Arohanam?', ['Ma', 'Pa', 'Ri'], ['Ma', 'Pa', 'Ri'], 'Ma', 'Correct! Sa - Ri - Ga - Ma.'),
    mk('Which swara comes right BEFORE "Ni" in Arohanam?', ['Da', 'Pa', 'Ma'], ['Da', 'Pa', 'Ma'], 'Da', 'Correct! Pa - Da - Ni.'),
    mk('Why is listening to Shruti important while singing?', ['Keeps pitch accurate', 'Makes voice loud', 'Skips beats'], ['Keeps pitch accurate', 'Makes voice loud', 'Skips beats'], 'Keeps pitch accurate', 'Yes! Shruti keeps every note in tune.')
  ],

  // 4. CARNATIC MUSIC (NIOS 243) — Unit 2: Talas & Rhythm (20)
  car_talas: [
    mk('How many beats (aksharas) are in one cycle of Adi Tala?', ['8 beats', '3 beats', '6 beats'], ['8 beats', '3 beats', '6 beats'], '8 beats', 'Great rhythm! Adi Tala has 8 beats (4 + 2 + 2).'),
    mk('How many beats are in one simple cycle of Rupaka Tala?', ['3 beats', '5 beats', '8 beats'], ['3 beats', '5 beats', '8 beats'], '3 beats', 'Correct! Rupaka Tala has 3 beats.'),
    mk('What does "Laya" mean in Carnatic music?', ['Steady rhythm / tempo', 'Loud volume', 'Song lyrics'], ['Steady rhythm / tempo', 'Loud volume', 'Song lyrics'], 'Steady rhythm / tempo', 'Correct! Laya keeps the speed even.'),
    mk('What is one complete cycle of a Tala called?', ['Avartanam', 'Pallavi', 'Ragam'], ['Avartanam', 'Pallavi', 'Ragam'], 'Avartanam', 'Well done! One cycle is an Avartanam.'),
    mk('In Adi Tala, beats 1 to 4 form which angam?', ['Laghu', 'Drutam', 'Anudrutam'], ['Laghu', 'Drutam', 'Anudrutam'], 'Laghu', 'Correct! 1 clap + 3 finger counts = Laghu (4 beats).'),
    mk('How many beats does a Drutam (clap + wave) have?', ['2', '4', '1'], ['2', '4', '1'], '2', 'Correct! Clap + wave = 2 beats.'),
    mk('How many beats does an Anudrutam (single clap) have?', ['1', '2', '3'], ['1', '2', '3'], '1', 'Correct! Anudrutam is just 1 beat.'),
    mk('In Adi Tala, which beats get a hand CLAP?', ['1, 5, and 7', '2, 4, and 6', '1 only'], ['1, 5, and 7', '2, 4, and 6', '1 only'], '1, 5, and 7', 'Spot on! Clap on 1, 5, and 7.'),
    mk('In Adi Tala, which beats get a hand WAVE (visarjitam)?', ['6 and 8', '2 and 3', '1 and 5'], ['6 and 8', '2 and 3', '1 and 5'], '6 and 8', 'Correct! Wave on beats 6 and 8.'),
    mk('What is "Kala" in Tala practice?', ['Speed (1st, 2nd, 3rd)', 'Pitch height', 'Raga name'], ['Speed (1st, 2nd, 3rd)', 'Pitch height', 'Raga name'], 'Speed (1st, 2nd, 3rd)', 'Correct! 2nd speed doubles the notes per beat.'),
    mk('In 1st speed (Prathama Kala), how many notes per beat?', ['1 note', '2 notes', '4 notes'], ['1 note', '2 notes', '4 notes'], '1 note', 'Correct! 1 note per beat in 1st speed.'),
    mk('In 2nd speed (Dvitiya Kala), how many notes per beat?', ['2 notes', '1 note', '8 notes'], ['2 notes', '1 note', '8 notes'], '2 notes', 'Correct! 2 notes per beat in 2nd speed.'),
    mk('In 3rd speed (Tritiya Kala), how many notes per beat?', ['4 notes', '2 notes', '3 notes'], ['4 notes', '2 notes', '3 notes'], '4 notes', 'Great! 4 notes per beat in 3rd speed.'),
    mk('Which percussion instrument is central in Carnatic concerts?', ['Mridangam', 'Veena', 'Flute'], ['Mridangam', 'Veena', 'Flute'], 'Mridangam', 'Correct! Mridangam keeps the rhythmic foundation.'),
    mk('How many Suladi Sapta Talas exist in Carnatic music?', ['7', '3', '10'], ['7', '3', '10'], '7', 'Correct! Sapta means seven.'),
    mk('What is the hand action for beat 1 of any Tala?', ['Clap', 'Jump', 'Snap'], ['Clap', 'Jump', 'Snap'], 'Clap', 'Correct! Every tala cycle starts with a clap.'),
    mk('What is a beginner devotional song set to simple Tala called?', ['Geetham', 'Ragamalika', 'Tanam'], ['Geetham', 'Ragamalika', 'Tanam'], 'Geetham', 'Well done! Geethams follow alankaras.'),
    mk('Who composed the famous beginner geetham "Sri Gananatha"?', ['Purandara Dasa', 'Tyagaraja', 'Shyama Sastri'], ['Purandara Dasa', 'Tyagaraja', 'Shyama Sastri'], 'Purandara Dasa', 'Correct! It is set in Malahari raga, Rupaka tala.'),
    mk('Which tala is "Sri Gananatha" (Lambodara) set to?', ['Rupaka Tala', 'Adi Tala', 'Jhampa Tala'], ['Rupaka Tala', 'Adi Tala', 'Jhampa Tala'], 'Rupaka Tala', 'Correct! 3 beats per cycle.'),
    mk('Should you learn a Tala slowly first or fast first?', ['Slowly & steadily', 'As fast as possible', 'Without counting'], ['Slowly & steadily', 'As fast as possible', 'Without counting'], 'Slowly & steadily', 'Yes! Steady slow practice builds strong rhythm.')
  ],

  // 5. DATA ENTRY OPERATIONS (NIOS 229) — Unit 1: Computer Basics & Cyber Safety (20)
  deo_basics: [
    mk('Which of the following is an OUTPUT device?', ['Monitor', 'Keyboard', 'Mouse'], ['Monitor', 'Keyboard', 'Mouse'], 'Monitor', 'Correct! A Monitor displays visual output.'),
    mk('Which part is called the "brain" of the computer?', ['CPU', 'Printer', 'Speaker'], ['CPU', 'Printer', 'Speaker'], 'CPU', 'Well done! The CPU processes instructions.'),
    mk('Which safe habit protects your online account?', ['Strong password', 'Share OTP', 'Write password on desk'], ['Strong password', 'Share OTP', 'Write password on desk'], 'Strong password', 'Smart! Never share passwords or OTPs.'),
    mk('Which device is used to TYPE letters and numbers?', ['Keyboard', 'Monitor', 'Printer'], ['Keyboard', 'Monitor', 'Printer'], 'Keyboard', 'Correct! Keyboard is an input device.'),
    mk('Which device moves the cursor/pointer on screen?', ['Mouse', 'Speaker', 'Scanner'], ['Mouse', 'Speaker', 'Scanner'], 'Mouse', 'Correct! Mouse is a pointing input device.'),
    mk('Which device prints your work onto paper?', ['Printer', 'Keyboard', 'Microphone'], ['Printer', 'Keyboard', 'Microphone'], 'Printer', 'Correct! Printer gives hard-copy output.'),
    mk('Which device records your VOICE into a computer?', ['Microphone', 'Speaker', 'Monitor'], ['Microphone', 'Speaker', 'Monitor'], 'Microphone', 'Correct! Microphone takes sound input.'),
    mk('Which device plays SOUND from a computer?', ['Speakers', 'Mouse', 'Scanner'], ['Speakers', 'Mouse', 'Scanner'], 'Speakers', 'Correct! Speakers are an output device.'),
    mk('What does RAM stand for?', ['Random Access Memory', 'Read All Mail', 'Run App Mode'], ['Random Access Memory', 'Read All Mail', 'Run App Mode'], 'Random Access Memory', 'Correct! RAM stores active temporary data.'),
    mk('What stores your files permanently even when power is OFF?', ['Hard Disk / SSD', 'RAM', 'Monitor'], ['Hard Disk / SSD', 'RAM', 'Monitor'], 'Hard Disk / SSD', 'Well done! SSD/Hard disk saves files long term.'),
    mk('What is a group of related files organized together called?', ['Folder', 'Cursor', 'Pixel'], ['Folder', 'Cursor', 'Pixel'], 'Folder', 'Correct! Folders keep files neat and easy to find.'),
    mk('Which key deletes the character to the LEFT of the cursor?', ['Backspace', 'Enter', 'Shift'], ['Backspace', 'Enter', 'Shift'], 'Backspace', 'Correct! Backspace erases backward.'),
    mk('Which key moves the cursor to a NEW LINE?', ['Enter', 'Spacebar', 'Esc'], ['Enter', 'Spacebar', 'Esc'], 'Enter', 'Correct! Enter starts a new line or submits.'),
    mk('Which key adds a SPACE between two words?', ['Spacebar', 'Tab', 'Alt'], ['Spacebar', 'Tab', 'Alt'], 'Spacebar', 'Correct! The long key is the Spacebar.'),
    mk('Which key turns ALL typed letters to CAPITAL letters?', ['Caps Lock', 'Ctrl', 'Home'], ['Caps Lock', 'Ctrl', 'Home'], 'Caps Lock', 'Correct! Caps Lock toggles uppercase typing.'),
    mk('What should you do with suspicious unknown email links?', ['Do not click them', 'Click right away', 'Forward to friends'], ['Do not click them', 'Click right away', 'Forward to friends'], 'Do not click them', 'Safe cyber habit! Avoid phishing links.'),
    mk('Which key refreshes a web page or cancels a dialog?', ['Esc (to cancel)', 'Spacebar', 'Shift'], ['Esc (to cancel)', 'Spacebar', 'Shift'], 'Esc (to cancel)', 'Correct! Escape closes popups/menus quickly.'),
    mk('What is the portable small device used to carry files?', ['USB Pen Drive', 'Monitor', 'Mousepad'], ['USB Pen Drive', 'Monitor', 'Mousepad'], 'USB Pen Drive', 'Correct! Pen drives store and transfer files.'),
    mk('What should you do BEFORE shutting down a computer?', ['Save & close files', 'Pull the power plug', 'Hold Enter'], ['Save & close files', 'Pull the power plug', 'Hold Enter'], 'Save & close files', 'Safe shutdown prevents data loss!'),
    mk('What does the symbol "@" mean in an email address?', ['at', 'and', 'all'], ['at', 'and', 'all'], 'at', 'Correct! Example: student@school.org.')
  ],

  // 6. DATA ENTRY OPERATIONS (NIOS 229) — Unit 2: MS Word & Excel (20)
  deo_office: [
    mk('Every formula in Excel must start with which symbol?', ['=', '#', '$'], ['=', '#', '$'], '=', 'Correct! Every spreadsheet formula begins with =.'),
    mk('Which shortcut SAVES a document quickly?', ['Ctrl + S', 'Ctrl + P', 'Ctrl + Z'], ['Ctrl + S', 'Ctrl + P', 'Ctrl + Z'], 'Ctrl + S', 'Spot on! Save often with Ctrl + S.'),
    mk('Which formula adds numbers from cell B2 to B6?', ['=SUM(B2:B6)', '=MAX(B2:B6)', '=MIN(B2:B6)'], ['=SUM(B2:B6)', '=MAX(B2:B6)', '=MIN(B2:B6)'], '=SUM(B2:B6)', 'Great! SUM adds a whole range.'),
    mk('Which shortcut COPIES selected text?', ['Ctrl + C', 'Ctrl + V', 'Ctrl + X'], ['Ctrl + C', 'Ctrl + V', 'Ctrl + X'], 'Ctrl + C', 'Correct! C stands for Copy.'),
    mk('Which shortcut PASTES copied text?', ['Ctrl + V', 'Ctrl + C', 'Ctrl + B'], ['Ctrl + V', 'Ctrl + C', 'Ctrl + B'], 'Ctrl + V', 'Correct! Ctrl + V pastes text.'),
    mk('Which shortcut CUTS selected text?', ['Ctrl + X', 'Ctrl + C', 'Ctrl + S'], ['Ctrl + X', 'Ctrl + C', 'Ctrl + S'], 'Ctrl + X', 'Correct! Ctrl + X moves text.'),
    mk('Which shortcut UNDOES your last mistake?', ['Ctrl + Z', 'Ctrl + A', 'Ctrl + U'], ['Ctrl + Z', 'Ctrl + A', 'Ctrl + U'], 'Ctrl + Z', 'Lifesaver shortcut! Ctrl + Z undoes.'),
    mk('Which shortcut makes text BOLD?', ['Ctrl + B', 'Ctrl + I', 'Ctrl + P'], ['Ctrl + B', 'Ctrl + I', 'Ctrl + P'], 'Ctrl + B', 'Correct! Ctrl + B toggles bold.'),
    mk('Which shortcut makes text ITALIC?', ['Ctrl + I', 'Ctrl + B', 'Ctrl + U'], ['Ctrl + I', 'Ctrl + B', 'Ctrl + U'], 'Ctrl + I', 'Correct! Ctrl + I slants text.'),
    mk('Which shortcut UNDERLINES text?', ['Ctrl + U', 'Ctrl + B', 'Ctrl + S'], ['Ctrl + U', 'Ctrl + B', 'Ctrl + S'], 'Ctrl + U', 'Correct! Ctrl + U underlines.'),
    mk('Which shortcut opens the PRINT dialog?', ['Ctrl + P', 'Ctrl + S', 'Ctrl + O'], ['Ctrl + P', 'Ctrl + S', 'Ctrl + O'], 'Ctrl + P', 'Correct! Ctrl + P prints your document.'),
    mk('Which shortcut SELECTS ALL text in a document?', ['Ctrl + A', 'Ctrl + C', 'Ctrl + Z'], ['Ctrl + A', 'Ctrl + C', 'Ctrl + Z'], 'Ctrl + A', 'Correct! A stands for All.'),
    mk('In Excel, vertical boxes labeled A, B, C are called:', ['Columns', 'Rows', 'Tabs'], ['Columns', 'Rows', 'Tabs'], 'Columns', 'Correct! Columns run up-down with letters.'),
    mk('In Excel, horizontal lines labeled 1, 2, 3 are called:', ['Rows', 'Columns', 'Charts'], ['Rows', 'Columns', 'Charts'], 'Rows', 'Correct! Rows run left-right with numbers.'),
    mk('Where a row and column meet in Excel is called a:', ['Cell', 'Boxer', 'Slide'], ['Cell', 'Boxer', 'Slide'], 'Cell', 'Correct! Example: cell B2.'),
    mk('Which formula finds the AVERAGE of A1 to A5?', ['=AVERAGE(A1:A5)', '=SUM(A1:A5)', '=MAX(A1:A5)'], ['=AVERAGE(A1:A5)', '=SUM(A1:A5)', '=MAX(A1:A5)'], '=AVERAGE(A1:A5)', 'Correct! AVERAGE finds the mean value.'),
    mk('Which formula finds the HIGHEST number in a range?', ['=MAX(A1:A5)', '=MIN(A1:A5)', '=SUM(A1:A5)'], ['=MAX(A1:A5)', '=MIN(A1:A5)', '=SUM(A1:A5)'], '=MAX(A1:A5)', 'Correct! MAX returns the largest value.'),
    mk('Which formula finds the LOWEST number in a range?', ['=MIN(A1:A5)', '=MAX(A1:A5)', '=AVG(A1:A5)'], ['=MIN(A1:A5)', '=MAX(A1:A5)', '=AVG(A1:A5)'], '=MIN(A1:A5)', 'Correct! MIN returns the smallest value.'),
    mk('In MS Word, which alignment centers a heading nicely?', ['Center Align', 'Left Align', 'Justify'], ['Center Align', 'Left Align', 'Justify'], 'Center Align', 'Great! Center Align is ideal for titles.'),
    mk('What tool in MS Word checks for spelling mistakes?', ['Spell Check', 'Zoom', 'Margin'], ['Spell Check', 'Zoom', 'Margin'], 'Spell Check', 'Correct! Always run Spell Check before printing.')
  ],

  // 7. VOCATIONAL TRAINING (NIOS 632) — Unit 1: Tailoring & Kitchen Gardening (20)
  voc_skills: [
    mk('How should you safely pass scissors to a classmate?', ['Closed, handle first', 'Open blades first', 'Toss gently'], ['Closed, handle first', 'Open blades first', 'Toss gently'], 'Closed, handle first', 'Safe and smart!'),
    mk('Where should sewing needles be stored right after use?', ['Pincushion', 'On the chair', 'On the floor'], ['Pincushion', 'On the chair', 'On the floor'], 'Pincushion', 'Great habit! Keeps everyone safe.'),
    mk('What should you do BEFORE cutting cloth?', ['Measure twice & mark', 'Cut quickly', 'Guess size'], ['Measure twice & mark', 'Cut quickly', 'Guess size'], 'Measure twice & mark', 'Correct! Measure twice, cut once.'),
    mk('Which tool measures waist and sleeve length accurately?', ['Measuring tape', 'Stapler', 'Scale'], ['Measuring tape', 'Stapler', 'Scale'], 'Measuring tape', 'Correct! Flexible tape measures cloth well.'),
    mk('What is used to mark temporary lines on dark fabric?', ['Tailor chalk', 'Permanent marker', 'Crayon'], ['Tailor chalk', 'Permanent marker', 'Crayon'], 'Tailor chalk', 'Correct! Chalk brushes off cleanly.'),
    mk('Which basic stitch is used for temporary holding?', ['Running stitch', 'Chain knot', 'Glue'], ['Running stitch', 'Chain knot', 'Glue'], 'Running stitch', 'Well done! Running stitch is quick and easy.'),
    mk('When is the best time to water kitchen garden plants?', ['Morning or evening', 'Harsh midday sun', 'Once a month'], ['Morning or evening', 'Harsh midday sun', 'Once a month'], 'Morning or evening', 'Correct! Roots absorb water best in cool hours.'),
    mk('How much sunlight do most kitchen herbs need daily?', ['4–6 hours', '0 hours', '24 hours'], ['4–6 hours', '0 hours', '24 hours'], '4–6 hours', 'Correct! Morning sun keeps herbs healthy.'),
    mk('Why should flower pots have a hole at the bottom?', ['Extra water drains out', 'For insects', 'For weight'], ['Extra water drains out', 'For insects', 'For weight'], 'Extra water drains out', 'Correct! Prevents root rot.'),
    mk('Which natural material enriches garden soil safely?', ['Organic compost', 'Plastic bits', 'Broken glass'], ['Organic compost', 'Plastic bits', 'Broken glass'], 'Organic compost', 'Great! Compost adds rich nutrients.'),
    mk('How can you tell if a potted plant needs water?', ['Top 1 inch soil is dry', 'Always flood it', 'Count leaves'], ['Top 1 inch soil is dry', 'Always flood it', 'Count leaves'], 'Top 1 inch soil is dry', 'Simple practical check!'),
    mk('Which herb is very easy to grow in a small pot?', ['Mint (Pudina)', 'Oak tree', 'Coconut tree'], ['Mint (Pudina)', 'Oak tree', 'Coconut tree'], 'Mint (Pudina)', 'Correct! Mint grows quickly in home pots.'),
    mk('What tool helps loosen soil in small garden pots?', ['Hand trowel', 'Scissors', 'Hammer'], ['Hand trowel', 'Scissors', 'Hammer'], 'Hand trowel', 'Correct! A small trowel is perfect for pots.'),
    mk('What should you wear to protect hands during gardening?', ['Gloves', 'Slippers', 'Tie'], ['Gloves', 'Slippers', 'Tie'], 'Gloves', 'Safe habit! Protects skin and nails.'),
    mk('After gardening, what should you ALWAYS do?', ['Wash hands with soap', 'Rub eyes', 'Eat right away'], ['Wash hands with soap', 'Rub eyes', 'Eat right away'], 'Wash hands with soap', 'Good hygiene keeps you healthy.'),
    mk('What helps stop a button from falling off a shirt?', ['Strong cross stitch', 'Tape', 'Paper clip'], ['Strong cross stitch', 'Tape', 'Paper clip'], 'Strong cross stitch', 'Well done! Secure knots last longer.'),
    mk('Keep fabric scissors ONLY for cutting:', ['Cloth / fabric', 'Wire', 'Cardboard'], ['Cloth / fabric', 'Wire', 'Cardboard'], 'Cloth / fabric', 'Correct! Cutting paper dulls fabric blades.'),
    mk('Which plant repels insects and is sacred in many homes?', ['Tulsi', 'Cactus plastic', 'Paper flower'], ['Tulsi', 'Cactus plastic', 'Paper flower'], 'Tulsi', 'Correct! Tulsi is hardy and medicinal.'),
    mk('What happens if you overwater a plant every hour?', ['Roots rot', 'Grows taller fast', 'Turns gold'], ['Roots rot', 'Grows taller fast', 'Turns gold'], 'Roots rot', 'Right! Plants need air in soil too.'),
    mk('Why should leftover fabric scraps be saved neatly?', ['Reuse for crafts', 'Throw everywhere', 'Burn indoors'], ['Reuse for crafts', 'Throw everywhere', 'Burn indoors'], 'Reuse for crafts', 'Eco-friendly and creative!')
  ],

  // 8. VOCATIONAL TRAINING (NIOS 632) — Unit 2: Bakery Hygiene & Office Etiquette (20)
  voc_hygiene: [
    mk('What is the FIRST step before touching baking ingredients?', ['Wash hands (20 sec)', 'Touch hair', 'Start immediately'], ['Wash hands (20 sec)', 'Touch hair', 'Start immediately'], 'Wash hands (20 sec)', 'Excellent! Clean hands keep food safe.'),
    mk('Which habit shows good office etiquette?', ['Punctuality & neat filing', 'Being late', 'Ignoring callers'], ['Punctuality & neat filing', 'Being late', 'Ignoring callers'], 'Punctuality & neat filing', 'Well done! Organized work helps everyone.'),
    mk('What should you use when touching HOT baking trays?', ['Dry oven mitts', 'Wet towel', 'Bare hands'], ['Dry oven mitts', 'Wet towel', 'Bare hands'], 'Dry oven mitts', 'Safe! Wet towels conduct heat quickly.'),
    mk('Why should cooks tie back long hair & wear an apron?', ['Keeps food clean', 'Looks taller', 'For running'], ['Keeps food clean', 'Looks taller', 'For running'], 'Keeps food clean', 'Correct! Prevents hair/dust entering food.'),
    mk('What does "tsp" stand for in recipes?', ['Teaspoon', 'Tablespoon', 'Teacup'], ['Teaspoon', 'Tablespoon', 'Teacup'], 'Teaspoon', 'Correct! tsp = teaspoon.'),
    mk('What does "tbsp" stand for in recipes?', ['Tablespoon', 'Teaspoon', 'Tray'], ['Tablespoon', 'Teaspoon', 'Tray'], 'Tablespoon', 'Correct! 1 tbsp ≈ 3 teaspoons.'),
    mk('Always check what date on packaged food before using?', ['Expiry date', 'Price tag only', 'Barcode color'], ['Expiry date', 'Price tag only', 'Barcode color'], 'Expiry date', 'Safe kitchen habit!'),
    mk('Why use separate chopping boards for raw & cooked food?', ['Stops cross-contamination', 'Saves water', 'Looks pretty'], ['Stops cross-contamination', 'Saves water', 'Looks pretty'], 'Stops cross-contamination', 'Correct! Keeps ready food germ-free.'),
    mk('How should you answer an office phone call?', ['Greet politely & clearly', 'Say "What?"', 'Hang up'], ['Greet politely & clearly', 'Say "What?"', 'Hang up'], 'Greet politely & clearly', 'Great professional communication!'),
    mk('How should office files be arranged for quick access?', ['Labeled & grouped', 'Mixed in a pile', 'Hidden in drawers'], ['Labeled & grouped', 'Mixed in a pile', 'Hidden in drawers'], 'Labeled & grouped', 'Correct! Clear labels save time.'),
    mk('If you spill water in the kitchen, what should you do?', ['Wipe dry immediately', 'Leave it there', 'Run past it'], ['Wipe dry immediately', 'Leave it there', 'Run past it'], 'Wipe dry immediately', 'Prevents slips and falls!'),
    mk('What should you do if you will be late to work?', ['Inform supervisor early', 'Stay silent', 'Turn off phone'], ['Inform supervisor early', 'Stay silent', 'Turn off phone'], 'Inform supervisor early', 'Responsible workplace habit.'),
    mk('What helps a team work together smoothly?', ['Respect & listening', 'Shouting', 'Blaming others'], ['Respect & listening', 'Shouting', 'Blaming others'], 'Respect & listening', 'Well done! Teamwork builds trust.'),
    mk('Keep fingernails ____ when preparing food.', ['Short and clean', 'Long and dirty', 'Painted flaky'], ['Short and clean', 'Long and dirty', 'Painted flaky'], 'Short and clean', 'Essential food safety rule.'),
    mk('After baking, remember to switch OFF the:', ['Oven & gas knob', 'Lights permanently', 'Clock'], ['Oven & gas knob', 'Lights permanently', 'Clock'], 'Oven & gas knob', 'Critical kitchen safety check!'),
    mk('Cover cooked food with a lid to protect it from:', ['Dust and flies', 'Sunlight', 'Cool air'], ['Dust and flies', 'Sunlight', 'Cool air'], 'Dust and flies', 'Keeps food fresh and safe.'),
    mk('What is a polite phrase after receiving help?', ['Thank you', 'Nothing', 'Whatever'], ['Thank you', 'Nothing', 'Whatever'], 'Thank you', 'Kindness matters in every workplace.'),
    mk('Store dry flour and sugar in:', ['Airtight containers', 'Open bowls', 'Wet bags'], ['Airtight containers', 'Open bowls', 'Wet bags'], 'Airtight containers', 'Prevents moisture and insects.'),
    mk('Who should greet visitors entering an office politely?', ['Reception / Front desk', 'Nobody', 'Security gate only'], ['Reception / Front desk', 'Nobody', 'Security gate only'], 'Reception / Front desk', 'A warm smile makes a great impression.'),
    mk('Keeping your desk clean at the end of the day is called:', ['Good housekeeping', 'Time wasting', 'Skipping work'], ['Good housekeeping', 'Time wasting', 'Skipping work'], 'Good housekeeping', 'Yes! A tidy desk starts the next day right.')
  ],

  // 9. MATHEMATICS (NIOS 211) — Unit 1: Addition & Everyday Counting (20)
  math_addition: [
    mk('Count the apples. How many are there in total?', ['🍎', '🍎', '🍎', '🍎', '🍎'], ['3', '5', '7'], '5', 'Correct! There are 5 apples.'),
    mk('How many stars are shown? Tap to count!', ['⭐', '⭐', '⭐'], ['2', '3', '4'], '3', 'Awesome! 3 bright stars.'),
    mk('Count the strawberries:', ['🍓', '🍓', '🍓', '🍓', '🍓', '🍓'], ['4', '6', '8'], '6', 'Wonderful! 6 strawberries.'),
    mk('Count the bananas:', ['🍌', '🍌', '🍌', '🍌'], ['3', '4', '5'], '4', 'Spot on! 4 bananas.'),
    mk('What is 4 + 3?', ['4', '+', '3'], ['6', '7', '8'], '7', 'Correct! 4 + 3 = 7.'),
    mk('What is 5 + 5?', ['5', '+', '5'], ['9', '10', '11'], '10', 'Great! 5 + 5 = 10.'),
    mk('What is 6 + 2?', ['6', '+', '2'], ['7', '8', '9'], '8', 'Correct! 6 + 2 = 8.'),
    mk('What is 9 + 1?', ['9', '+', '1'], ['9', '10', '11'], '10', 'Well done! 9 + 1 = 10.'),
    mk('What is 7 + 4?', ['7', '+', '4'], ['10', '11', '12'], '11', 'Correct! 7 + 4 = 11.'),
    mk('What is 8 + 5?', ['8', '+', '5'], ['12', '13', '14'], '13', 'Spot on! 8 + 5 = 13.'),
    mk('What is 10 + 6?', ['10', '+', '6'], ['15', '16', '17'], '16', 'Correct! 10 + 6 = 16.'),
    mk('What is 12 + 8?', ['12', '+', '8'], ['18', '20', '22'], '20', 'Great! 12 + 8 = 20.'),
    mk('Item costs ₹15. You pay ₹20. How much change?', ['₹20', '−', '₹15'], ['₹4', '₹5', '₹6'], '₹5', 'Correct! 20 − 15 = ₹5 change.'),
    mk('You buy a pen for ₹10 and book for ₹25. Total?', ['₹10', '+', '₹25'], ['₹30', '₹35', '₹40'], '₹35', 'Well done! ₹10 + ₹25 = ₹35.'),
    mk('What is 10 − 4?', ['10', '−', '4'], ['5', '6', '7'], '6', 'Correct! 10 − 4 = 6.'),
    mk('What is 15 − 5?', ['15', '−', '5'], ['9', '10', '11'], '10', 'Correct! 15 − 5 = 10.'),
    mk('How many ₹5 coins make ₹20?', ['₹5', '×', '? = ₹20'], ['3', '4', '5'], '4', 'Spot on! Four ₹5 coins = ₹20.'),
    mk('How many ₹10 notes make ₹50?', ['₹10', '×', '? = ₹50'], ['4', '5', '6'], '5', 'Correct! Five ₹10 notes = ₹50.'),
    mk('Which number is BIGGER: 47 or 74?', ['47', 'vs', '74'], ['47', '74', 'Equal'], '74', 'Correct! 74 is larger than 47.'),
    mk('What is 0 + 9?', ['0', '+', '9'], ['0', '9', '90'], '9', 'Great! Adding zero keeps the number the same.')
  ],

  // 10. MATHEMATICS (NIOS 211) — Unit 2: 2D Shapes & Measurements (20)
  math_shapes: [
    mk('Which shape has 4 EQUAL straight sides?', ['Square', 'Circle', 'Triangle'], ['Square', 'Circle', 'Triangle'], 'Square', 'Correct! A square has 4 equal sides.'),
    mk('Which shape is completely round with ZERO corners?', ['Circle', 'Square', 'Triangle'], ['Circle', 'Square', 'Triangle'], 'Circle', 'Great! A circle has 0 corners.'),
    mk('Which shape has 3 straight sides and 3 corners?', ['Triangle', 'Square', 'Circle'], ['Triangle', 'Square', 'Circle'], 'Triangle', 'Excellent! Triangles have 3 sides.'),
    mk('Which shape has 4 sides with OPPOSITE sides equal?', ['Rectangle', 'Triangle', 'Circle'], ['Rectangle', 'Triangle', 'Circle'], 'Rectangle', 'Correct! Doors and books are rectangles.'),
    mk('How many corners does a Square have?', ['4', '3', '0'], ['4', '3', '0'], '4', 'Well done! 4 sharp corners.'),
    mk('How many corners does a Triangle have?', ['3', '4', '5'], ['3', '4', '5'], '3', 'Correct! 3 corners.'),
    mk('How many sides does a Pentagon have?', ['5', '6', '4'], ['5', '6', '4'], '5', 'Correct! Penta means 5.'),
    mk('How many sides does a Hexagon have?', ['6', '5', '8'], ['6', '5', '8'], '6', 'Correct! Hexa means 6.'),
    mk('A wall clock face is usually shaped like a:', ['Circle', 'Triangle', 'Star'], ['Circle', 'Triangle', 'Star'], 'Circle', 'Spot on! Clocks are circular.'),
    mk('A standard A4 sheet of paper is a:', ['Rectangle', 'Circle', 'Triangle'], ['Rectangle', 'Circle', 'Triangle'], 'Rectangle', 'Correct! Two long and two short sides.'),
    mk('How many centimeters (cm) are in 1 meter (m)?', ['100 cm', '10 cm', '1000 cm'], ['100 cm', '10 cm', '1000 cm'], '100 cm', 'Correct! 1 m = 100 cm.'),
    mk('How many grams (g) are in 1 kilogram (kg)?', ['1000 g', '100 g', '500 g'], ['1000 g', '100 g', '500 g'], '1000 g', 'Correct! 1 kg = 1000 g.'),
    mk('How many milliliters (ml) are in 1 liter (L)?', ['1000 ml', '100 ml', '250 ml'], ['1000 ml', '100 ml', '250 ml'], '1000 ml', 'Well done! 1 L = 1000 ml.'),
    mk('How many minutes are in 1 hour?', ['60 min', '30 min', '100 min'], ['60 min', '30 min', '100 min'], '60 min', 'Correct! 1 hour = 60 minutes.'),
    mk('How many hours are in 1 full day?', ['24 hours', '12 hours', '48 hours'], ['24 hours', '12 hours', '48 hours'], '24 hours', 'Correct! Day + night = 24 hours.'),
    mk('How many days are in 1 week?', ['7', '5', '10'], ['7', '5', '10'], '7', 'Spot on! 7 days in a week.'),
    mk('Which unit measures the weight of rice?', ['Kilogram (kg)', 'Meter (m)', 'Liter (L)'], ['Kilogram (kg)', 'Meter (m)', 'Liter (L)'], 'Kilogram (kg)', 'Correct! Solids are weighed in kg/g.'),
    mk('Which unit measures milk or water?', ['Liter (L)', 'Kilogram (kg)', 'Meter (m)'], ['Liter (L)', 'Kilogram (kg)', 'Meter (m)'], 'Liter (L)', 'Correct! Liquids are measured in L/ml.'),
    mk('Which unit measures the length of cloth?', ['Meter (m)', 'Gram (g)', 'Liter (L)'], ['Meter (m)', 'Gram (g)', 'Liter (L)'], 'Meter (m)', 'Correct! Length uses meters/cm.'),
    mk('Perimeter of a square with side 5 cm is:', ['5+5+5+5'], ['15 cm', '20 cm', '25 cm'], '20 cm', 'Great! 4 × 5 cm = 20 cm.')
  ],

  // 11. KANNADA (NIOS 208) — Unit 1: ಕನ್ನಡ ಸ್ವರಗಳು (20)
  kan_swaragalu: [
    mk("ಕೆಳಗಿನವುಗಳಲ್ಲಿ 'ಅ' (ಅರಸ / ಅಮ್ಮ) ಅಕ್ಷರವನ್ನು ಗುರುತಿಸಿ:", ['ಅ', 'ಆ', 'ಇ'], ['ಅ', 'ಆ', 'ಇ'], 'ಅ', 'ಸರಿಯಾಗಿದೆ! ಅ ದಿಂದ ಅರಸ.'),
    mk("ಕೆಳಗಿನವುಗಳಲ್ಲಿ 'ಆ' (ಆನೆ) ಅಕ್ಷರವನ್ನು ಗುರುತಿಸಿ:", ['ಆ', 'ಅ', 'ಈ'], ['ಆ', 'ಅ', 'ಈ'], 'ಆ', 'ಉತ್ತಮ! ಆ ದಿಂದ ಆನೆ 🐘.'),
    mk("ಕೆಳಗಿನವುಗಳಲ್ಲಿ 'ಇ' (ಇಲಿ) ಅಕ್ಷರವನ್ನು ಗುರುತಿಸಿ:", ['ಇ', 'ಈ', 'ಉ'], ['ಇ', 'ಈ', 'ಉ'], 'ಇ', 'ಭೇಷ್! ಇ ದಿಂದ ಇಲಿ 🐭.'),
    mk("ಕೆಳಗಿನವುಗಳಲ್ಲಿ 'ಈ' (ಈಜು) ಅಕ್ಷರವನ್ನು ಗುರುತಿಸಿ:", ['ಈ', 'ಇ', 'ಎ'], ['ಈ', 'ಇ', 'ಎ'], 'ಈ', 'ಅದ್ಭುತ! ಈ ದಿಂದ ಈಜು.'),
    mk("'ಉ' ದಿಂದ ಆರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ['ಉಂಗುರ', 'ಆನೆ', 'ಇಲಿ'], ['ಉಂಗುರ', 'ಆನೆ', 'ಇಲಿ'], 'ಉಂಗುರ', 'ಸರಿ! ಉ — ಉಂಗುರ.'),
    mk("'ಊ' ದಿಂದ ಆರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ['ಊಟ', 'ಅಮ್ಮ', 'ಒಂಟೆ'], ['ಊಟ', 'ಅಮ್ಮ', 'ಒಂಟೆ'], 'ಊಟ', 'ಉತ್ತಮ! ಊ — ಊಟ.'),
    mk("'ಎ' ದಿಂದ ಆರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ['ಎಲೆ', 'ಆಟ', 'ಓದು'], ['ಎಲೆ', 'ಆಟ', 'ಓದು'], 'ಎಲೆ', 'ಸರಿ! ಎ — ಎಲೆ 🍃.'),
    mk("'ಏ' ದಿಂದ ಆರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ['ಏಣಿ', 'ಇರುವೆ', 'ಅರಸ'], ['ಏಣಿ', 'ಇರುವೆ', 'ಅರಸ'], 'ಏಣಿ', 'ಭೇಷ್! ಏ — ಏಣಿ.'),
    mk("'ಐ' ದಿಂದ ಆರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ['ಐದು', 'ಎರಡು', 'ಒಂದು'], ['ಐದು', 'ಎರಡು', 'ಒಂದು'], 'ಐದು', 'ಸರಿ! ಐ — ಐದು (5).'),
    mk("'ಒ' ದಿಂದ ಆರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ['ಒಂಟೆ', 'ಈಜು', 'ಆನೆ'], ['ಒಂಟೆ', 'ಈಜು', 'ಆನೆ'], 'ಒಂಟೆ', 'ಉತ್ತಮ! ಒ — ಒಂಟೆ 🐪.'),
    mk("'ಓ' ದಿಂದ ಆರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ['ಓದು', 'ಅರಸ', 'ಇಲಿ'], ['ಓದು', 'ಅರಸ', 'ಇಲಿ'], 'ಓದು', 'ಸರಿ! ಓ — ಓದು.'),
    mk("'ಔ' ದಿಂದ ಆರಂಭವಾಗುವ ಪದ ಯಾವುದು?", ['ಔಷಧ', 'ಊರು', 'ಎಲೆ'], ['ಔಷಧ', 'ಊರು', 'ಎಲೆ'], 'ಔಷಧ', 'ಭೇಷ್! ಔ — ಔಷಧ.'),
    mk("'ಅ' ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ['ಆ', 'ಇ', 'ಉ'], ['ಆ', 'ಇ', 'ಉ'], 'ಆ', 'ಸರಿಯಾಗಿದೆ! ಅ → ಆ.'),
    mk("'ಇ' ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ['ಈ', 'ಉ', 'ಎ'], ['ಈ', 'ಉ', 'ಎ'], 'ಈ', 'ಸರಿಯಾಗಿದೆ! ಇ → ಈ.'),
    mk("'ಉ' ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ['ಊ', 'ಎ', 'ಐ'], ['ಊ', 'ಎ', 'ಐ'], 'ಊ', 'ಸರಿ! ಉ → ಊ.'),
    mk("'ಎ' ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ['ಏ', 'ಐ', 'ಒ'], ['ಏ', 'ಐ', 'ಒ'], 'ಏ', 'ಸರಿ! ಎ → ಏ.'),
    mk("'ಒ' ನಂತರ ಬರುವ ಸ್ವರ ಯಾವುದು?", ['ಓ', 'ಔ', 'ಅ'], ['ಓ', 'ಔ', 'ಅ'], 'ಓ', 'ಸರಿ! ಒ → ಓ.'),
    mk("'ಅಮ್ಮ' ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?", ['ಅ', 'ಮ', 'ಆ'], ['ಅ', 'ಮ', 'ಆ'], 'ಅ', 'ಸರಿ! ಅ-ಮ್ಮ.'),
    mk("'ಆನೆ' ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?", ['ಆ', 'ನ', 'ಅ'], ['ಆ', 'ನ', 'ಅ'], 'ಆ', 'ಉತ್ತಮ! ಆ-ನೆ 🐘.'),
    mk("ಕನ್ನಡದಲ್ಲಿ 'ಅ' ನಿಂದ 'ಔ' ವರೆಗೆ ಇರುವ ಅಕ್ಷರಗಳನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?", ['ಸ್ವರಗಳು', 'ವ್ಯಂಜನಗಳು', 'ಅಂಕಿಗಳು'], ['ಸ್ವರಗಳು', 'ವ್ಯಂಜನಗಳು', 'ಅಂಕಿಗಳು'], 'ಸ್ವರಗಳು', 'ಭೇಷ್! ಅವು ಕನ್ನಡ ಸ್ವರಗಳು.')
  ],

  // 12. KANNADA (NIOS 208) — Unit 2: ಕನ್ನಡ ಅಂಕಿಗಳು (20)
  kan_ankigalu: [
    mk('ಮಾವಿನ ಹಣ್ಣುಗಳನ್ನು ಎಣಿಸಿ:', ['🥭', '🥭', '🥭'], ['೨ (ಎರಡು)', '೩ (ಮೂರು)', '೪ (ನಾಲ್ಕು)'], '೩ (ಮೂರು)', 'ಉತ್ತಮ! ೩ ಮಾವಿನ ಹಣ್ಣುಗಳು.'),
    mk('ಕೆಂಪು ಸೇಬುಗಳನ್ನು ಎಣಿಸಿ:', ['🍎', '🍎'], ['೧ (ಒಂದು)', '೨ (ಎರಡು)', '೩ (ಮೂರು)'], '೨ (ಎರಡು)', 'ಸರಿಯಾಗಿದೆ! ೨ ಸೇಬುಗಳು.'),
    mk('ಬಾಳೆಹಣ್ಣುಗಳನ್ನು ಎಣಿಸಿ:', ['🍌', '🍌', '🍌', '🍌'], ['೩ (ಮೂರು)', '೪ (ನಾಲ್ಕು)', '೫ (ಐದು)'], '೪ (ನಾಲ್ಕು)', 'ಅತ್ಯುತ್ತಮ! ೪ ಬಾಳೆಹಣ್ಣುಗಳು.'),
    mk('ಪ್ರಕಾಶಮಾನ ಸೂರ್ಯ ಎಷ್ಟು ಇದೆ?', ['☀️'], ['೧ (ಒಂದು)', '೨ (ಎರಡು)', '೪ (ನಾಲ್ಕು)'], '೧ (ಒಂದು)', 'ಭೇಷ್! ೧ ಸೂರ್ಯ.'),
    mk('ಕನ್ನಡ ಅಂಕಿ "೫" ಎಂದರೆ ಎಷ್ಟು?', ['5', '4', '6'], ['5', '4', '6'], '5', 'ಸರಿ! ೫ = ಐದು (5).'),
    mk('ಕನ್ನಡ ಅಂಕಿ "೧" ಎಂದರೆ ಎಷ್ಟು?', ['1', '2', '3'], ['1', '2', '3'], '1', 'ಸರಿ! ೧ = ಒಂದು (1).'),
    mk('ಕನ್ನಡ ಅಂಕಿ "೨" ಎಂದರೆ ಎಷ್ಟು?', ['2', '1', '3'], ['2', '1', '3'], '2', 'ಸರಿ! ೨ = ಎರಡು (2).'),
    mk('ಕನ್ನಡ ಅಂಕಿ "೩" ಎಂದರೆ ಎಷ್ಟು?', ['3', '2', '4'], ['3', '2', '4'], '3', 'ಸರಿ! ೩ = ಮೂರು (3).'),
    mk('ಕನ್ನಡ ಅಂಕಿ "೪" ಎಂದರೆ ಎಷ್ಟು?', ['4', '3', '5'], ['4', '3', '5'], '4', 'ಸರಿ! ೪ = ನಾಲ್ಕು (4).'),
    mk('ಕನ್ನಡ ಅಂಕಿ "೬" ಎಂದರೆ ಎಷ್ಟು?', ['6', '5', '7'], ['6', '5', '7'], '6', 'ಸರಿ! ೬ = ಆರು (6).'),
    mk('ಕನ್ನಡ ಅಂಕಿ "೭" ಎಂದರೆ ಎಷ್ಟು?', ['7', '6', '8'], ['7', '6', '8'], '7', 'ಸರಿ! ೭ = ಏಳು (7).'),
    mk('ಕನ್ನಡ ಅಂಕಿ "೮" ಎಂದರೆ ಎಷ್ಟು?', ['8', '7', '9'], ['8', '7', '9'], '8', 'ಸರಿ! ೮ = ಎಂಟು (8).'),
    mk('ಕನ್ನಡ ಅಂಕಿ "೯" ಎಂದರೆ ಎಷ್ಟು?', ['9', '8', '10'], ['9', '8', '10'], '9', 'ಸರಿ! ೯ = ಒಂಬತ್ತು (9).'),
    mk('ಕನ್ನಡ ಅಂಕಿ "೧೦" ಎಂದರೆ ಎಷ್ಟು?', ['10', '9', '11'], ['10', '9', '11'], '10', 'ಸರಿ! ೧೦ = ಹತ್ತು (10).'),
    mk('ನಕ್ಷತ್ರಗಳನ್ನು ಎಣಿಸಿ:', ['⭐', '⭐', '⭐', '⭐', '⭐'], ['೪', '೫', '೬'], '೫', 'ಉತ್ತಮ! ೫ ನಕ್ಷತ್ರಗಳು.'),
    mk('ಹೂವುಗಳನ್ನು ಎಣಿಸಿ:', ['🌸', '🌸', '🌸', '🌸', '🌸', '🌸'], ['೫', '೬', '೭'], '೬', 'ಭೇಷ್! ೬ ಹೂವುಗಳು.'),
    mk('೨ + ೩ ಎಷ್ಟು?', ['೨', '+', '೩'], ['೪', '೫', '೬'], '೫', 'ಸರಿ! ೨ + ೩ = ೫.'),
    mk('೪ + ೧ ಎಷ್ಟು?', ['೪', '+', '೧'], ['೪', '೫', '೬'], '೫', 'ಸರಿ! ೪ + ೧ = ೫.'),
    mk('೩ + ೩ ಎಷ್ಟು?', ['೩', '+', '೩'], ['೫', '೬', '೭'], '೬', 'ಉತ್ತಮ! ೩ + ೩ = ೬.'),
    mk('೫ − ೨ ಎಷ್ಟು?', ['೫', '−', '೨'], ['೨', '೩', '೪'], '೩', 'ಭೇಷ್! ೫ − ೨ = ೩.')
  ]
};
