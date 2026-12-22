/**
 * Sri Jnanakshi Shubhodaya School — NIOS Curriculum & Adaptation Knowledge Base
 */
import { UNIT_QUIZ_BANKS } from './quizBanks.js';

export const CURRICULA = [
  { id: 'NIOS', name: 'NIOS (Open Schooling)', subtitle: 'National Institute of Open Schooling Framework' }
];

export const DISABILITY_PROFILES = [
  {
    id: 'General',
    name: 'Inclusive Classroom (All Learners)',
    icon: 'fa-users',
    strategy: 'Combine clear visual projection, teacher-led verbal questioning, Read Aloud support, and whole-class participation exercises.'
  },
  {
    id: 'ASD',
    name: 'Autism Spectrum Disorder (ASD)',
    icon: 'fa-puzzle-piece',
    strategy: 'Use visual notes, picture cards, predictable routines, simple instructions, and calm step-by-step interactive activities.'
  },
  {
    id: 'DownSyndrome',
    name: 'Down Syndrome',
    icon: 'fa-heart',
    strategy: 'Use large pictures, gentle repetition, hands-on activities, simple sentences, and patient step-by-step teaching.'
  },
  {
    id: 'ADHD',
    name: 'ADHD (Attention-Deficit / Hyperactivity)',
    icon: 'fa-bolt',
    strategy: 'Break lessons into short notes and bite-sized micro-tasks with clear visual highlights, movement breaks, and interactive quizzes.'
  },
  {
    id: 'Dyslexia',
    name: 'Dyslexia',
    icon: 'fa-book-open-reader',
    strategy: 'Use audio-supported reading notes, phonics, larger readable fonts with wider spacing, pictures, and multisensory learning.'
  },
  {
    id: 'ID',
    name: 'Intellectual Disability (ID)',
    icon: 'fa-shapes',
    strategy: 'Use very simple language, repetition, practical real-life examples, picture-based notes, and single-step guidance.'
  },
  {
    id: 'CP',
    name: 'Cerebral Palsy (CP)',
    icon: 'fa-universal-access',
    strategy: 'Provide accessible digital notes, audio lessons, keyboard-friendly navigation, assistive communication cues, and adapted activities.'
  },
  {
    id: 'Speech',
    name: 'Speech & Language Disorders',
    icon: 'fa-comments',
    strategy: 'Use picture communication, visual vocabulary, audio narration support, gestures, and short clear sentences.'
  },
  {
    id: 'Dyscalculia',
    name: 'Dyscalculia',
    icon: 'fa-calculator',
    strategy: 'Use visual mathematics notes, number illustrations, concrete counting objects, clear grouping, and practical exercises.'
  }
];

export const GRADES = [
  { id: 10, name: 'Class 10', ageRange: 'NIOS Secondary' }
];

export const SUBJECTS = [
  {
    id: 'Math',
    name: 'Mathematics (NIOS 211)',
    icon: 'fa-calculator',
    topics: [
      {
        id: 'math_addition',
        title: 'Visual Addition (Sums to 10)',
        description: 'Counting tangible fruit items and calculating sums.',
        taskPrompt: 'Count the apples on the screen. How many are there in total?',
        promptHi: 'स्क्रीन पर सेबों को गिनें। कुल मिलाकर कितने सेब हैं?',
        promptKn: 'ಪರದೆಯ ಮೇಲಿರುವ ಸೇಬುಗಳನ್ನು ಎಣಿಸಿ. ಒಟ್ಟು ಎಷ್ಟು ಸೇಬುಗಳಿವೆ?',
        taskItems: ['🍎', '🍎', '🍎', '🍎', '🍎'],
        options: ['3', '5', '7'],
        correctAnswer: '5',
        successMessage: 'Correct! There are exactly 5 apples.',
        questions: [
          {
            taskPrompt: 'Count the apples on the screen. How many are there in total?',
            promptHi: 'स्क्रीन पर सेबों को गिनें। कुल मिलाकर कितने सेब हैं?',
            promptKn: 'ಪರದೆಯ ಮೇಲಿರುವ ಸೇಬುಗಳನ್ನು ಎಣಿಸಿ. ಒಟ್ಟು ಎಷ್ಟು ಸೇಬುಗಳಿವೆ?',
            taskItems: ['🍎', '🍎', '🍎', '🍎', '🍎'],
            options: ['3', '5', '7'],
            correctAnswer: '5',
            successMessage: 'Correct! There are exactly 5 apples.',
            clipSteps: [
              {
                duration: 4,
                caption: 'Step 1: First, we start with 2 red apples on the table.',
                visualHtml: '<div class="flex items-center gap-4 text-5xl animate-bounce"><span>🍎</span><span>🍎</span></div>'
              },
              {
                duration: 4,
                caption: 'Step 2: Now, let us add 3 more green apples beside them.',
                visualHtml: '<div class="flex items-center gap-3 text-5xl"><span>🍎</span><span>🍎</span><span class="text-3xl text-zinc-400 font-bold">+</span><span>🍏</span><span>🍏</span><span>🍏</span></div>'
              },
              {
                duration: 5,
                caption: 'Step 3: Let us count all of them together: one, two, three, four, five!',
                visualHtml: '<div class="flex flex-col items-center gap-2"><div class="flex gap-3 text-5xl"><span>🍎</span><span>🍎</span><span>🍏</span><span>🍏</span><span>🍏</span></div><div class="text-sm font-semibold text-zinc-500">1 ... 2 ... 3 ... 4 ... 5</div></div>'
              },
              {
                duration: 4,
                caption: 'Summary: Two plus three equals five apples in total!',
                visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 text-3xl font-black tracking-tight">2 + 3 = 5 ⭐</div>'
              }
            ]
          },
          {
            taskPrompt: 'How many shiny stars are in the sky? Tap each one to count!',
            promptHi: 'आसमान में कितने चमकदार तारे हैं? गिनने के लिए टैप करें!',
            promptKn: 'ಆಕಾಶದಲ್ಲಿ ಎಷ್ಟು ಹೊಳೆಯುವ ನಕ್ಷತ್ರಗಳಿವೆ? ಎಣಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ!',
            taskItems: ['⭐', '⭐', '⭐'],
            options: ['2', '3', '4'],
            correctAnswer: '3',
            successMessage: 'Awesome! There are 3 bright stars.',
            clipSteps: [
              {
                duration: 4,
                caption: 'Step 1: Look high up into the evening sky. Here is 1 shining star.',
                visualHtml: '<div class="text-6xl animate-pulse">⭐</div>'
              },
              {
                duration: 4,
                caption: 'Step 2: Now 2 more bright stars twinkle next to it!',
                visualHtml: '<div class="flex items-center gap-4 text-5xl"><span>⭐</span><span class="text-3xl text-zinc-400 font-bold">+</span><span>⭐</span><span>⭐</span></div>'
              },
              {
                duration: 4,
                caption: 'Step 3: Count them together: 1, 2, 3 twinkling stars in total!',
                visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 text-3xl font-black tracking-tight">⭐ ⭐ ⭐ = 3 Stars!</div>'
              }
            ]
          },
          {
            taskPrompt: 'Count the sweet strawberries on the table. How many do you see?',
            promptHi: 'मेज़ पर रखी मीठी स्ट्रॉबेरी को गिनें। कुल कितनी हैं?',
            promptKn: 'ಮೇಜಿನ ಮೇಲಿರುವ ಸ್ಟ್ರಾಬೆರಿಗಳನ್ನು ಎಣಿಸಿ. ಎಷ್ಟು ಹಣ್ಣುಗಳಿವೆ?',
            taskItems: ['🍓', '🍓', '🍓', '🍓', '🍓', '🍓'],
            options: ['4', '6', '8'],
            correctAnswer: '6',
            successMessage: 'Wonderful! Exactly 6 delicious strawberries.',
            clipSteps: [
              {
                duration: 4,
                caption: 'Step 1: Here are 3 sweet red strawberries in a row.',
                visualHtml: '<div class="flex items-center gap-3 text-5xl animate-bounce"><span>🍓</span><span>🍓</span><span>🍓</span></div>'
              },
              {
                duration: 4,
                caption: 'Step 2: Let us pick 3 more fresh strawberries from the garden.',
                visualHtml: '<div class="flex items-center gap-3 text-5xl"><span>🍓</span><span>🍓</span><span>🍓</span><span class="text-2xl text-zinc-400 font-bold">+</span><span>🍓</span><span>🍓</span><span>🍓</span></div>'
              },
              {
                duration: 5,
                caption: 'Step 3: Three plus three equals six sweet strawberries!',
                visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 text-3xl font-black tracking-tight">3 + 3 = 6 🍓</div>'
              }
            ]
          },
          {
            taskPrompt: 'Count the yellow bananas in the fruit bowl. How many are there?',
            promptHi: 'फलों के कटोरे में कितने पीले केले हैं?',
            promptKn: 'ಹಣ್ಣಿನ ಬುಟ್ಟಿಯಲ್ಲಿ ಎಷ್ಟು ಹಳದಿ ಬಾಳೆಹಣ್ಣುಗಳಿವೆ?',
            taskItems: ['🍌', '🍌', '🍌', '🍌'],
            options: ['3', '4', '5'],
            correctAnswer: '4',
            successMessage: 'Spot on! There are 4 bananas.',
            clipSteps: [
              {
                duration: 4,
                caption: 'Step 1: We place 2 ripe bananas into the bowl.',
                visualHtml: '<div class="flex items-center gap-3 text-5xl"><span>🍌</span><span>🍌</span></div>'
              },
              {
                duration: 4,
                caption: 'Step 2: We add 2 more ripe bananas beside them.',
                visualHtml: '<div class="flex items-center gap-3 text-5xl"><span>🍌</span><span>🍌</span><span class="text-2xl text-zinc-400 font-bold">+</span><span>🍌</span><span>🍌</span></div>'
              },
              {
                duration: 4,
                caption: 'Step 3: Two plus two equals four ripe bananas!',
                visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 text-3xl font-black tracking-tight">2 + 2 = 4 🍌</div>'
              }
            ]
          }
        ],
        gameChallenge: {
          title: 'Classroom Count Challenge',
          instruction: 'Compare the two groups. Teacher calls on Row A or Row B to identify the larger quantity.',
          left: '🍎 🍎 🍎 (3)',
          right: '🍎 🍎 🍎 🍎 🍎 (5)'
        },
        videoTitle: 'Visual Addition with Familiar Objects',
        videoSubtitle: 'Step-by-step counting with clear audio captions',
        clipSteps: [
          {
            duration: 4,
            caption: 'Step 1: First, we start with 2 red apples on the table.',
            visualHtml: '<div class="flex items-center gap-4 text-5xl animate-bounce"><span>🍎</span><span>🍎</span></div>'
          },
          {
            duration: 4,
            caption: 'Step 2: Now, let us add 3 more green apples beside them.',
            visualHtml: '<div class="flex items-center gap-3 text-5xl"><span>🍎</span><span>🍎</span><span class="text-3xl text-zinc-400 font-bold">+</span><span>🍏</span><span>🍏</span><span>🍏</span></div>'
          },
          {
            duration: 5,
            caption: 'Step 3: Let us count all of them together: one, two, three, four, five!',
            visualHtml: '<div class="flex flex-col items-center gap-2"><div class="flex gap-3 text-5xl"><span>🍎</span><span>🍎</span><span>🍏</span><span>🍏</span><span>🍏</span></div><div class="text-sm font-semibold text-zinc-500">1 ... 2 ... 3 ... 4 ... 5</div></div>'
          },
          {
            duration: 4,
            caption: 'Summary: Two plus three equals five apples in total!',
            visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 text-3xl font-black tracking-tight">2 + 3 = 5 ⭐</div>'
          }
        ]
      },
      {
        id: 'math_shapes',
        title: '2D Shapes Recognition',
        description: 'Identifying circles, squares, and triangles in everyday life.',
        taskPrompt: 'Which shape has 4 straight sides of equal length?',
        promptHi: 'किस आकार की 4 समान सीधी भुजाएं होती हैं?',
        promptKn: 'ಯಾವ ಆಕಾರವು 4 ಸಮಾನ ನೇರ ಬದಿಗಳನ್ನು ಹೊಂದಿದೆ?',
        taskItems: ['Square', 'Circle', 'Triangle'],
        options: ['Square', 'Circle', 'Triangle'],
        correctAnswer: 'Square',
        successMessage: 'Correct! A square has 4 equal straight sides.',
        questions: [
          {
            taskPrompt: 'Which shape has 4 straight sides of equal length?',
            promptHi: 'किस आकार की 4 समान सीधी भुजाएं होती हैं?',
            promptKn: 'ಯಾವ ಆಕಾರವು 4 ಸಮಾನ ನೇರ ಬದಿಗಳನ್ನು ಹೊಂದಿದೆ?',
            taskItems: ['Square', 'Circle', 'Triangle'],
            options: ['Square', 'Circle', 'Triangle'],
            correctAnswer: 'Square',
            successMessage: 'Correct! A square has 4 equal straight sides.',
            clipSteps: [
              {
                duration: 4,
                caption: 'Step 1: Look at the four straight sides: top, right, bottom, and left.',
                visualHtml: '<div class="w-24 h-24 border-4 border-zinc-900 dark:border-zinc-100 flex items-center justify-center font-bold text-xs uppercase tracking-wider animate-pulse">4 Equal Sides</div>'
              },
              {
                duration: 4,
                caption: 'Step 2: When all four sides are identical, it is a Square!',
                visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 text-3xl font-black">Square 🟩</div>'
              }
            ]
          },
          {
            taskPrompt: 'Which shape is completely round with zero corners?',
            promptHi: 'कौन सा आकार पूरी तरह गोल होता है जिसमें कोई कोना नहीं होता?',
            promptKn: 'ಯಾವ ಆಕಾರವು ಸಂಪೂರ್ಣ ದುಂಡಾಗಿದ್ದು ಯಾವುದೇ ಮೂಲೆಗಳನ್ನು ಹೊಂದಿಲ್ಲ?',
            taskItems: ['Circle', 'Square', 'Triangle'],
            options: ['Circle', 'Square', 'Triangle'],
            correctAnswer: 'Circle',
            successMessage: 'Great! A circle is completely round like a clock or wheel.',
            clipSteps: [
              {
                duration: 4,
                caption: 'Step 1: Notice how this line curves all the way around with zero sharp corners.',
                visualHtml: '<div class="w-24 h-24 rounded-full border-4 border-zinc-900 dark:border-zinc-100 flex items-center justify-center font-bold text-xs uppercase tracking-wider animate-spin" style="animation-duration: 6s;">Circle</div>'
              },
              {
                duration: 4,
                caption: 'Step 2: A wheel, a coin, and a clock are all Circles!',
                visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 text-3xl font-black">Circle ⚪ 🪙 ⏰</div>'
              }
            ]
          },
          {
            taskPrompt: 'Which shape has exactly 3 straight sides and 3 sharp corners?',
            promptHi: 'किस आकार की 3 सीधी भुजाएं और 3 कोने होते हैं?',
            promptKn: 'ಯಾವ ಆಕಾರವು 3 ನೇರ ಬದಿಗಳು ಮತ್ತು 3 ಮೂಲೆಗಳನ್ನು ಹೊಂದಿದೆ?',
            taskItems: ['Triangle', 'Square', 'Circle'],
            options: ['Triangle', 'Square', 'Circle'],
            correctAnswer: 'Triangle',
            successMessage: 'Excellent! Triangles have 3 sides, like a slice of pizza.',
            clipSteps: [
              {
                duration: 4,
                caption: 'Step 1: Count the straight edges: one, two, three!',
                visualHtml: '<div class="text-7xl font-black animate-bounce">🔺</div>'
              },
              {
                duration: 4,
                caption: 'Step 2: Exactly 3 sides and 3 corners make a Triangle!',
                visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 text-3xl font-black">Triangle 🔺 🍕</div>'
              }
            ]
          }
        ],
        gameChallenge: {
          title: 'Classroom Shape Spotting',
          instruction: 'Teacher points to a shape. Students raise hands to match it with an object in the room.',
          left: 'Circle (Clock / Wheel)',
          right: 'Square (Tile / Box)'
        },
        videoTitle: 'Recognizing Geometric Shapes Around Us',
        videoSubtitle: 'Visual properties of circles, squares, and triangles',
        clipSteps: [
          {
            duration: 4,
            caption: 'Step 1: A Square has four straight sides of equal length and four corners.',
            visualHtml: '<div class="w-24 h-24 border-4 border-zinc-900 dark:border-zinc-100 flex items-center justify-center font-bold text-xs uppercase tracking-wider">Square</div>'
          },
          {
            duration: 4,
            caption: 'Step 2: A Circle is completely round with continuous curve and zero corners.',
            visualHtml: '<div class="w-24 h-24 rounded-full border-4 border-zinc-900 dark:border-zinc-100 flex items-center justify-center font-bold text-xs uppercase tracking-wider">Circle</div>'
          },
          {
            duration: 4,
            caption: 'Step 3: A Triangle has three straight sides and three sharp corners.',
            visualHtml: '<div class="text-6xl font-black">🔺</div>'
          },
          {
            duration: 4,
            caption: 'Summary: Look around the classroom to find these three basic shapes!',
            visualHtml: '<div class="flex items-center gap-6 text-4xl"><span>🟦</span><span>🔴</span><span>🔺</span></div>'
          }
        ]
      },
      {
        id: 'math_patterns',
        title: 'Color & Pattern Sequences',
        description: 'Logical pattern continuation using visual color markers.',
        taskPrompt: 'What comes next in the sequence: Red ➔ Blue ➔ Red ➔ ?',
        promptHi: 'इस क्रम में आगे क्या आएगा: लाल, नीला, लाल, अगला क्या?',
        promptKn: 'ಈ ಕ್ರಮದಲ್ಲಿ ಮುಂದಿನ ಬಣ್ಣ ಯಾವುದು: ಕೆಂಪು, ನೀಲಿ, ಕೆಂಪು, ನಂತರ ಯಾವುದು?',
        taskItems: ['🔴 Red', '🔵 Blue', '🔴 Red', '❓ Next'],
        options: ['Blue', 'Red', 'Green'],
        correctAnswer: 'Blue',
        successMessage: 'Great work! The sequence continues with Blue.',
        questions: [
          {
            taskPrompt: 'What comes next in the sequence: Red ➔ Blue ➔ Red ➔ ?',
            promptHi: 'इस क्रम में आगे क्या आएगा: लाल, नीला, लाल, अगला क्या?',
            promptKn: 'ಈ ಕ್ರಮದಲ್ಲಿ ಮುಂದಿನ ಬಣ್ಣ ಯಾವುದು: ಕೆಂಪು, ನೀಲಿ, ಕೆಂಪು, ನಂತರ ಯಾವುದು?',
            taskItems: ['🔴 Red', '🔵 Blue', '🔴 Red', '❓ Next'],
            options: ['Blue', 'Red', 'Green'],
            correctAnswer: 'Blue',
            successMessage: 'Great work! The sequence continues with Blue.'
          },
          {
            taskPrompt: 'Complete the celestial rhythm: Sun ➔ Moon ➔ Sun ➔ ?',
            promptHi: 'क्रम पूरा करें: सूरज, चाँद, सूरज, अगला क्या?',
            promptKn: 'ಕ್ರಮವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ: ಸೂರ್ಯ, ಚಂದ್ರ, ಸೂರ್ಯ, ನಂತರ ಯಾವುದು?',
            taskItems: ['☀️ Sun', '🌙 Moon', '☀️ Sun', '❓ Next'],
            options: ['Moon', 'Sun', 'Star'],
            correctAnswer: 'Moon',
            successMessage: 'Correct! Sun followed by Moon.'
          },
          {
            taskPrompt: 'What fruit comes next: Apple ➔ Banana ➔ Apple ➔ ?',
            promptHi: 'अगला फल कौन सा आएगा: सेब, केला, सेब, अगला क्या?',
            promptKn: 'ಮುಂದಿನ ಹಣ್ಣು ಯಾವುದು: ಸೇಬು, ಬಾಳೆಹಣ್ಣು, ಸೇಬು, ನಂತರ ಯಾವುದು?',
            taskItems: ['🍎 Apple', '🍌 Banana', '🍎 Apple', '❓ Next'],
            options: ['Banana', 'Apple', 'Orange'],
            correctAnswer: 'Banana',
            successMessage: 'Terrific! Apple and Banana repeat in harmony.'
          }
        ],
        gameChallenge: {
          title: 'Pattern Clapping Game',
          instruction: 'Students clap on Red and tap desks on Blue as the teacher projects the rhythm.',
          left: 'Clap (Red)',
          right: 'Tap (Blue)'
        },
        videoTitle: 'Understanding Repeating Patterns',
        videoSubtitle: 'Identifying rhythmic and visual sequences',
        clipSteps: [
          {
            duration: 4,
            caption: 'Step 1: Let us start with a Red token on the left.',
            visualHtml: '<div class="text-6xl animate-pulse">🔴</div>'
          },
          {
            duration: 4,
            caption: 'Step 2: Following it comes a Blue token.',
            visualHtml: '<div class="flex gap-4 text-6xl"><span>🔴</span><span>🔵</span></div>'
          },
          {
            duration: 4,
            caption: 'Step 3: The pattern repeats: Red, then Blue, then Red again.',
            visualHtml: '<div class="flex gap-4 text-5xl"><span>🔴</span><span>🔵</span><span>🔴</span></div>'
          },
          {
            duration: 4,
            caption: 'Answer: To complete the pattern, the next token must be Blue!',
            visualHtml: '<div class="flex items-center gap-3 text-5xl"><span>🔴</span><span>🔵</span><span>🔴</span><span class="p-2 border-2 border-dashed border-zinc-400 rounded-xl">🔵</span></div>'
          }
        ]
      }
    ]
  },
  {
    id: 'English',
    name: 'English (NIOS 202)',
    icon: 'fa-spell-check',
    topics: [
      {
        id: 'eng_phonics',
        title: 'Phonic Word Sounds',
        description: 'Associating letter sounds with common words.',
        taskPrompt: 'Which word begins with the sound /b/ as in Ball?',
        promptHi: 'कौन सा शब्द /ब/ ध्वनि से शुरू होता है जैसे बॉल या बैट?',
        promptKn: 'ಯಾವ ಪದವು /ಬ/ ಶಬ್ದದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ, ಉದಾಹರಣೆಗೆ ಬಾಲ್ ಅಥವಾ ಬ್ಯಾಟ್?',
        taskItems: ['Ball', 'Cat', 'Apple'],
        options: ['Ball', 'Cat', 'Apple'],
        correctAnswer: 'Ball',
        successMessage: 'Spot on! Ball begins with the letter B.',
        questions: [
          {
            taskPrompt: 'Which word begins with the sound /b/ as in Ball?',
            promptHi: 'कौन सा शब्द /ब/ ध्वनि से शुरू होता है जैसे बॉल या बैट?',
            promptKn: 'ಯಾವ ಪದವು /ಬ/ ಶಬ್ದದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ, ಉದಾಹರಣೆಗೆ ಬಾಲ್ ಅಥವಾ ಬ್ಯಾಟ್?',
            taskItems: ['Ball', 'Cat', 'Apple'],
            options: ['Ball', 'Cat', 'Apple'],
            correctAnswer: 'Ball',
            successMessage: 'Spot on! Ball begins with the letter B.'
          },
          {
            taskPrompt: 'Which word begins with the sound /k/ as in Cat or Cup?',
            promptHi: 'कौन सा शब्द /क/ ध्वनि से शुरू होता है जैसे कैट या कप?',
            promptKn: 'ಯಾವ ಪದವು /ಕ/ ಶಬ್ದದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ, ಉದಾಹರಣೆಗೆ ಕ್ಯಾಟ್ ಅಥವಾ ಕಪ್?',
            taskItems: ['Cat', 'Dog', 'Fish'],
            options: ['Cat', 'Dog', 'Fish'],
            correctAnswer: 'Cat',
            successMessage: 'Purr-fect! Cat starts with the /k/ sound.'
          },
          {
            taskPrompt: 'Which word begins with the sound /s/ as in Sun?',
            promptHi: 'कौन सा शब्द /स/ ध्वनि से शुरू होता है जैसे सन?',
            promptKn: 'ಯಾವ ಪದವು /ಸ/ ಶಬ್ದದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ, ಉದಾಹರಣೆಗೆ ಸನ್?',
            taskItems: ['Sun', 'Moon', 'Tree'],
            options: ['Sun', 'Moon', 'Tree'],
            correctAnswer: 'Sun',
            successMessage: 'Super! Sun starts with the sunny /s/ sound.'
          }
        ],
        gameChallenge: {
          title: 'Phonics Chorus Call',
          instruction: 'Teacher pronounces the starting phoneme; the entire class responds in unison.',
          left: '/b/ Sound (Ball, Bat)',
          right: '/c/ Sound (Cat, Cup)'
        },
        videoTitle: 'Phonics & Pronunciation Practice',
        videoSubtitle: 'Auditory and visual letter-sound association',
        clipSteps: [
          {
            duration: 4,
            caption: 'Step 1: Today we listen to the letter B sound: /b/.',
            visualHtml: '<div class="text-7xl font-black">Bb</div>'
          },
          {
            duration: 4,
            caption: 'Step 2: /b/ as in B-A-L-L... Ball!',
            visualHtml: '<div class="text-center"><div class="text-6xl">⚽</div><div class="text-xl font-bold mt-1">/b/ - Ball</div></div>'
          },
          {
            duration: 4,
            caption: 'Step 3: /b/ as in B-A-T... Bat!',
            visualHtml: '<div class="text-center"><div class="text-6xl">🏏</div><div class="text-xl font-bold mt-1">/b/ - Bat</div></div>'
          },
          {
            duration: 4,
            caption: 'Summary: B says /b/. Repeat after your teacher: /b/, /b/, Ball!',
            visualHtml: '<div class="surface-card px-6 py-3 rounded-xl text-2xl font-black">Bb ➔ /b/ ➔ ⚽ 🏏</div>'
          }
        ]
      },
      {
        id: 'eng_action_words',
        title: 'Action Words (Verbs)',
        description: 'Connecting everyday movement verbs with physical demonstrations.',
        taskPrompt: 'Which word describes pushing off the ground with your feet into the air?',
        promptHi: 'कौन सा शब्द जमीन से हवा में कूदने की क्रिया को दर्शाता है?',
        promptKn: 'ನೆಲದಿಂದ ಮೇಲಕ್ಕೆ ಹಾರುವ ಕ್ರಿಯೆಯನ್ನು ಯಾವ ಪದವು ಸೂಚಿಸುತ್ತದೆ?',
        taskItems: ['Jump', 'Sleep', 'Read'],
        options: ['Jump', 'Sleep', 'Read'],
        correctAnswer: 'Jump',
        successMessage: 'Correct! Jumping is an action verb.',
        questions: [
          {
            taskPrompt: 'Which word describes pushing off the ground with your feet into the air?',
            promptHi: 'कौन सा शब्द जमीन से हवा में कूदने की क्रिया को दर्शाता है?',
            promptKn: 'ನೆಲದಿಂದ ಮೇಲಕ್ಕೆ ಹಾರುವ ಕ್ರಿಯೆಯನ್ನು ಯಾವ ಪದವು ಸೂಚಿಸುತ್ತದೆ?',
            taskItems: ['Jump', 'Sleep', 'Read'],
            options: ['Jump', 'Sleep', 'Read'],
            correctAnswer: 'Jump',
            successMessage: 'Correct! Jumping is an action verb.'
          },
          {
            taskPrompt: 'Which action word means bringing your hands together with a sound?',
            promptHi: 'हाथों को एक साथ लाकर आवाज़ करने को क्या कहते हैं?',
            promptKn: 'ಎರಡೂ ಕೈಗಳನ್ನು ಒಟ್ಟಿಗೆ ಜೋಡಿಸಿ ಶಬ್ದ ಮಾಡುವ ಕ್ರಿಯೆ ಯಾವುದು?',
            taskItems: ['Clap', 'Sit', 'Eat'],
            options: ['Clap', 'Sit', 'Eat'],
            correctAnswer: 'Clap',
            successMessage: 'Clap, clap! Clapping is an energetic action verb.'
          },
          {
            taskPrompt: 'Which action word means moving your feet quickly to run and race?',
            promptHi: 'तेज़ी से दौड़ने को कौन सा क्रिया शब्द दर्शाता है?',
            promptKn: 'ವೇಗವಾಗಿ ಓಡುವ ಕ್ರಿಯೆಯನ್ನು ಯಾವ ಪದವು ಸೂಚಿಸುತ್ತದೆ?',
            taskItems: ['Run', 'Sleep', 'Draw'],
            options: ['Run', 'Sleep', 'Draw'],
            correctAnswer: 'Run',
            successMessage: 'Great! Running is moving with rapid speed.'
          }
        ],
        gameChallenge: {
          title: 'Classroom Action Simon Says',
          instruction: 'Teacher projects the action word; students demonstrate the physical movement safely.',
          left: 'Clap Hands',
          right: 'Stand Up'
        },
        videoTitle: 'Verbs in Action: Learn Through Movement',
        videoSubtitle: 'Demonstrating common physical actions',
        clipSteps: [
          {
            duration: 4,
            caption: 'Step 1: Action verbs describe what our bodies do in motion.',
            visualHtml: '<div class="text-5xl font-extrabold">Action Verbs</div>'
          },
          {
            duration: 4,
            caption: 'Step 2: Jump means pushing off the floor with both feet!',
            visualHtml: '<div class="text-center"><div class="text-6xl animate-bounce">🦘</div><div class="text-lg font-bold mt-1">JUMP</div></div>'
          },
          {
            duration: 4,
            caption: 'Step 3: Clap means bringing your hands together with a sound!',
            visualHtml: '<div class="text-center"><div class="text-6xl">👏</div><div class="text-lg font-bold mt-1">CLAP</div></div>'
          },
          {
            duration: 4,
            caption: 'Summary: Words that show action are called Action Verbs!',
            visualHtml: '<div class="surface-card px-6 py-3 rounded-xl text-xl font-bold">Jump • Clap • Run • Smile</div>'
          }
        ]
      },
      {
        id: 'eng_nios_comp',
        title: 'NIOS 202: Reading Comprehension',
        description: 'Finding main ideas, Who/Where/When clues, and everyday vocabulary.',
        taskPrompt: 'Read: "Meera waters the tulsi plant every morning." WHO waters the plant?',
        promptHi: 'पढ़ें: "मीरा हर सुबह तुलसी के पौधे को पानी देती है।" पौधे को पानी कौन देता है?',
        promptKn: 'ಓದಿ: "ಮೀರಾ ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ತುಳಸಿ ಗಿಡಕ್ಕೆ ನೀರು ಹಾಕುತ್ತಾಳೆ." ಗಿಡಕ್ಕೆ ನೀರು ಹಾಕುವವರು ಯಾರು?',
        taskItems: ['Meera', 'Tulsi Plant', 'Morning'],
        options: ['Meera', 'Tulsi Plant', 'Morning'],
        correctAnswer: 'Meera',
        successMessage: 'Correct! Meera is the person doing the action.',
        questions: [
          {
            taskPrompt: 'Read: "Meera waters the tulsi plant every morning." WHO waters the plant?',
            promptHi: 'पढ़ें: "मीरा हर सुबह तुलसी के पौधे को पानी देती है।" पौधे को पानी कौन देता है?',
            promptKn: 'ಓದಿ: "ಮೀರಾ ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ತುಳಸಿ ಗಿಡಕ್ಕೆ ನೀರು ಹಾಕುತ್ತಾಳೆ." ಗಿಡಕ್ಕೆ ನೀರು ಹಾಕುವವರು ಯಾರು?',
            taskItems: ['Meera', 'Tulsi Plant', 'Morning'],
            options: ['Meera', 'Tulsi Plant', 'Morning'],
            correctAnswer: 'Meera',
            successMessage: 'Correct! Meera is the person doing the action.'
          },
          {
            taskPrompt: 'Which question word helps us find the PLACE in a story?',
            promptHi: 'कहानी में स्थान जानने के लिए किस प्रश्न शब्द का उपयोग होता है?',
            promptKn: 'ಕಥೆಯಲ್ಲಿ ಸ್ಥಳವನ್ನು ತಿಳಿಯಲು ಯಾವ ಪ್ರಶ್ನ ಪದವನ್ನು ಬಳಸುತ್ತೇವೆ?',
            taskItems: ['Where', 'Who', 'When'],
            options: ['Where', 'Who', 'When'],
            correctAnswer: 'Where',
            successMessage: 'Well done! "Where" asks about a place; "Who" asks about a person.'
          },
          {
            taskPrompt: 'Which greeting is best for a formal leave letter to the Principal?',
            promptHi: 'प्रधानाचार्य को छुट्टी के पत्र के लिए सबसे अच्छा अभिवादन कौन सा है?',
            promptKn: 'ಪ್ರಾಂಶುಪಾಲರಿಗೆ ರಜಾ ಪತ್ರ ಬರೆಯುವಾಗ ಯಾವ ಗೌರವ ಪದ ಬಳಸುತ್ತೇವೆ?',
            taskItems: ['Respected Sir / Madam', 'Hey Buddy', 'See ya'],
            options: ['Respected Sir / Madam', 'Hey Buddy', 'See ya'],
            correctAnswer: 'Respected Sir / Madam',
            successMessage: 'Polite and formal! Always start school letters with "Respected Sir / Madam".'
          }
        ],
        gameChallenge: {
          title: 'Who, Where, When Game',
          instruction: 'Teacher reads a short sentence. Teams call out Who did it and When it happened.',
          left: 'WHO (Person)',
          right: 'WHERE (Place)'
        },
        videoTitle: 'Finding the Main Idea in Passages',
        videoSubtitle: 'Simple 3-step reading comprehension strategy',
        clipSteps: [
          {
            duration: 4,
            caption: 'Step 1: Read the passage slowly twice and spot people, places, and times.',
            visualHtml: '<div class="surface-card px-6 py-4 rounded-xl text-lg font-bold">Who? • Where? • When? • Why?</div>'
          },
          {
            duration: 4,
            caption: 'Step 2: Check the first and last sentences to quickly discover the main idea.',
            visualHtml: '<div class="surface-card px-6 py-4 rounded-xl text-lg font-semibold">"Meera waters the tulsi plant every morning." → Main idea: Caring for plants daily!</div>'
          }
        ]
      },
      {
        id: 'eng_nios_grammar',
        title: 'NIOS 202: Grammar & Tenses',
        description: 'Identifying nouns, verbs, and forming past/present sentences.',
        taskPrompt: 'Choose the correct past tense: "Yesterday, Ananya ____ the keyboard."',
        promptHi: 'सही भूतकाल चुनें: "कल अनन्या ने कीबोर्ड ____।"',
        promptKn: 'ಸರಿಯಾದ ಭೂತಕಾಲದ ಪದ ಆರಿಸಿ: "ನಿನ್ನೆ ಅನನ್ಯ ಕೀಬೋರ್ಡ್ ____."',
        taskItems: ['played', 'plays', 'playing'],
        options: ['played', 'plays', 'playing'],
        correctAnswer: 'played',
        successMessage: 'Awesome! "Played" is the past tense for yesterday.',
        questions: [
          {
            taskPrompt: 'Choose the correct past tense: "Yesterday, Ananya ____ the keyboard."',
            promptHi: 'सही भूतकाल चुनें: "कल अनन्या ने कीबोर्ड ____।"',
            promptKn: 'ಸರಿಯಾದ ಭೂತಕಾಲದ ಪದ ಆರಿಸಿ: "ನಿನ್ನೆ ಅನನ್ಯ ಕೀಬೋರ್ಡ್ ____."',
            taskItems: ['played', 'plays', 'playing'],
            options: ['played', 'plays', 'playing'],
            correctAnswer: 'played',
            successMessage: 'Awesome! "Played" is the past tense for yesterday.'
          },
          {
            taskPrompt: 'Which word is a NOUN (naming word)?',
            promptHi: 'इनमें से कौन सा शब्द संज्ञा (नाम वाला शब्द) है?',
            promptKn: 'ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವುದು ನಾಮಪದ?',
            taskItems: ['School', 'Quickly', 'Run'],
            options: ['School', 'Quickly', 'Run'],
            correctAnswer: 'School',
            successMessage: 'Correct! "School" is a naming word for a place.'
          }
        ],
        gameChallenge: {
          title: 'Noun vs Verb Challenge',
          instruction: 'Teacher says a word. Teams raise one hand for Noun or act it out for Verb.',
          left: 'Noun (Naming Word)',
          right: 'Verb (Action Word)'
        },
        videoTitle: 'Nouns, Verbs & Simple Tenses',
        videoSubtitle: 'Quick visual review for NIOS English',
        clipSteps: [
          {
            duration: 4,
            caption: 'Nouns name people, places, or things: Teacher, School, Mango.',
            visualHtml: '<div class="flex gap-3 justify-center text-sm font-bold"><span class="surface-card px-4 py-2 rounded-lg">Teacher</span><span class="surface-card px-4 py-2 rounded-lg">School</span><span class="surface-card px-4 py-2 rounded-lg">Mango</span></div>'
          },
          {
            duration: 4,
            caption: 'Verbs show action! Add -ed for many past tense verbs: play → played.',
            visualHtml: '<div class="surface-card px-6 py-4 rounded-xl text-2xl font-black">play → played ✅</div>'
          }
        ]
      }
    ]
  },
  {
    id: 'Kannada',
    name: 'Kannada (NIOS 208)',
    icon: 'fa-language',
    topics: [
      {
        id: 'kan_swaragalu',
        title: 'ಕನ್ನಡ ಸ್ವರಗಳು (Kannada Vowels)',
        description: 'ಅಕ್ಷರ ಕಲಿಕೆ: ಸ್ವರಗಳ ಉಚ್ಚಾರಣೆ ಮತ್ತು ಚಿತ್ರ ಗುರುತಿಸುವಿಕೆ (Learning vowels with visual phonics).',
        taskPrompt: "ಕೆಳಗಿನ ಅಕ್ಷರಗಳಲ್ಲಿ 'ಅ' (ಅರಸ / ಅಮ್ಮ) ಅಕ್ಷರವನ್ನು ಗುರುತಿಸಿ:",
        promptHi: "नीचे दिए गए अक्षरों में 'ಅ' (ಅರಸ / ಅಮ್ಮ) को पहचानें:",
        promptKn: "ಕೆಳಗಿನ ಅಕ್ಷರಗಳಲ್ಲಿ 'ಅ' (ಅರಸ / ಅಮ್ಮ) ಅಕ್ಷರವನ್ನು ಗುರುತಿಸಿ:",
        taskItems: ['ಅ', 'ಆ', 'ಇ', 'ಈ'],
        options: ['ಅ', 'ಆ', 'ಇ'],
        correctAnswer: 'ಅ',
        successMessage: 'ಸರಿಯಾದ ಉತ್ತರ! ಅ - ಅರಸ (ಅಮ್ಮ). ಭೇಷ್! Excellent!',
        questions: [
          {
            taskPrompt: "ಕೆಳಗಿನ ಅಕ್ಷರಗಳಲ್ಲಿ 'ಅ' (ಅರಸ / ಅಮ್ಮ) ಅಕ್ಷರವನ್ನು ಗುರುತಿಸಿ:",
            promptHi: "नीचे दिए गए अक्षरों में 'ಅ' (ಅರಸ / ಅಮ್ಮ) को पहचानें:",
            promptKn: "ಕೆಳಗಿನ ಅಕ್ಷರಗಳಲ್ಲಿ 'ಅ' (ಅರಸ / ಅಮ್ಮ) ಅಕ್ಷರವನ್ನು ಗುರುತಿಸಿ:",
            taskItems: ['ಅ', 'ಆ', 'ಇ', 'ಈ'],
            options: ['ಅ', 'ಆ', 'ಇ'],
            correctAnswer: 'ಅ',
            successMessage: 'ಸರಿಯಾದ ಉತ್ತರ! ಅ - ಅರಸ (ಅಮ್ಮ). ಭೇಷ್!'
          },
          {
            taskPrompt: "ದೊಡ್ಡದಾದ ಆನೆಯ 'ಆ' ಅಕ್ಷರ ಯಾವುದು?",
            promptHi: "हाथी (ಆನೆ) का पहला अक्षर 'ಆ' कौन सा है?",
            promptKn: "ದೊಡ್ಡದಾದ ಆನೆಯ 'ಆ' ಅಕ್ಷರ ಯಾವುದು?",
            taskItems: ['ಆ', 'ಅ', 'ಉ'],
            options: ['ಆ', 'ಅ', 'ಉ'],
            correctAnswer: 'ಆ',
            successMessage: 'ಉತ್ತಮ! ಆ - ಆನೆ 🐘 (Elephant).'
          },
          {
            taskPrompt: "ಮುದ್ದಾದ ಇಲಿಯ 'ಇ' ಅಕ್ಷರವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ:",
            promptHi: "चूहे (ಇಲಿ) का पहला अक्षर 'ಇ' चुनें:",
            promptKn: "ಮುದ್ದಾದ ಇಲಿಯ 'ಇ' ಅಕ್ಷರವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ:",
            taskItems: ['ಇ', 'ಈ', 'ಎ'],
            options: ['ಇ', 'ಈ', 'ಎ'],
            correctAnswer: 'ಇ',
            successMessage: 'ಭೇಷ್! ಇ - ಇಲಿ 🐭 (Mouse).'
          },
          {
            taskPrompt: "ನೀರಿನಲ್ಲಿ ಈಜುವ 'ಈ' ಅಕ್ಷರ ಯಾವುದು?",
            promptHi: "तैरने (ಈಜು) का अक्षर 'ಈ' कौन सा है?",
            promptKn: "ನೀರಿನಲ್ಲಿ ಈಜುವ 'ಈ' ಅಕ್ಷರ ಯಾವುದು?",
            taskItems: ['ಈ', 'ಇ', 'ಐ'],
            options: ['ಈ', 'ಇ', 'ಐ'],
            correctAnswer: 'ಈ',
            successMessage: 'ಅದ್ಭುತ! ಈ - ಈಜು 🏊.'
          }
        ],
        gameChallenge: {
          title: 'ಸ್ವರ ಜೋಡಿ ಸವಾಲು (Vowel Match Challenge)',
          instruction: 'ಶಿಕ್ಷಕರು ತರಗತಿಯನ್ನು ತಂಡಗಳಾಗಿ ವಿಂಗಡಿಸಿ: ಪರದೆಯ ಮೇಲಿನ ಚಿತ್ರಕ್ಕೆ ಸರಿಯಾದ ಅಕ್ಷರವನ್ನು ಗುರುತಿಸಿ.',
          left: 'ಅ - ಅರಸ (King) 👑',
          right: 'ಆ - ಆನೆ (Elephant) 🐘'
        },
        videoTitle: "ಕನ್ನಡ ಸ್ವರಮಾಲೆ: 'ಅ' ಮತ್ತು 'ಆ'",
        videoSubtitle: 'ಚಿತ್ರ ಮತ್ತು ಉಚ್ಚಾರಣೆಯೊಂದಿಗೆ ಅಕ್ಷರ ಕಲಿಕೆ',
        clipSteps: [
          {
            duration: 4,
            caption: 'ಮೊದಲ ಸ್ವರ ಅ: ಅ ದಿಂದ ಅರಸ ಮತ್ತು ಅಮ್ಮ.',
            visualHtml: '<div class="text-center"><div class="text-7xl font-bold mb-2">ಅ</div><div class="text-2xl font-semibold">ಅ = ಅರಸ 👑</div></div>'
          },
          {
            duration: 4,
            caption: 'ಎರಡನೇ ಸ್ವರ ಆ: ದೀರ್ಘ ಸ್ವರ ಆ, ಆನೆಯಂತೆ ದೊಡ್ಡದಾದ ಆನೆ!',
            visualHtml: '<div class="text-center"><div class="text-7xl font-bold mb-2">ಆ</div><div class="text-2xl font-semibold">ಆ = ಆನೆ 🐘</div></div>'
          },
          {
            duration: 4,
            caption: 'ಮೂರನೇ ಸ್ವರ ಇ: ಇ ದಿಂದ ಮುದ್ದಾದ ಇಲಿ.',
            visualHtml: '<div class="text-center"><div class="text-7xl font-bold mb-2">ಇ</div><div class="text-2xl font-semibold">ಇ = ಇಲಿ 🐭</div></div>'
          },
          {
            duration: 5,
            caption: 'ನಾಲ್ಕನೇ ಸ್ವರ ಈ: ಈ ದಿಂದ ನೀರಿನಲ್ಲಿ ಆಡುವ ಈಜು!',
            visualHtml: '<div class="surface-card px-6 py-4 rounded-xl text-center"><div class="text-3xl font-bold">ಅ • ಆ • ಇ • ಈ</div><div class="text-sm text-zinc-500 mt-2">ಅರಸ • ಆನೆ • ಇಲಿ • ಈಜು 🌟</div></div>'
          }
        ]
      },
      {
        id: 'kan_ankigalu',
        title: 'ಕನ್ನಡ ಅಂಕಿಗಳು (Kannada Numbers ೧–೫)',
        description: '೧ ರಿಂದ ೫ ರವರೆಗೆ ವಸ್ತುಗಳ ಎಣಿಕೆ ಮತ್ತು ಕನ್ನಡ ಅಂಕಿಗಳ ಪರಿಚಯ (Counting with Kannada numerals).',
        taskPrompt: 'ಪರದೆಯ ಮೇಲಿರುವ ಮಾವಿನ ಹಣ್ಣುಗಳನ್ನು ಎಣಿಸಿ. ಒಟ್ಟು ಎಷ್ಟು ಹಣ್ಣುಗಳಿವೆ? (೧, ೨, ೩)',
        promptHi: 'स्क्रीन पर आमों को गिनें। कुल कितने हैं?',
        promptKn: 'ಪರದೆಯ ಮೇಲಿರುವ ಮಾವಿನ ಹಣ್ಣುಗಳನ್ನು ಎಣಿಸಿ. ಒಟ್ಟು ಎಷ್ಟು ಹಣ್ಣುಗಳಿವೆ?',
        taskItems: ['🥭', '🥭', '🥭'],
        options: ['೨ (ಎರಡು)', '೩ (ಮೂರು)', '೪ (ನಾಲ್ಕು)'],
        correctAnswer: '೩ (ಮೂರು)',
        successMessage: 'ಉತ್ತಮ! ಒಟ್ಟು ೩ (ಮೂರು) ಮಾವಿನ ಹಣ್ಣುಗಳಿವೆ!',
        questions: [
          {
            taskPrompt: 'ಪರದೆಯ ಮೇಲಿರುವ ಮಾವಿನ ಹಣ್ಣುಗಳನ್ನು ಎಣಿಸಿ. ಒಟ್ಟು ಎಷ್ಟು ಹಣ್ಣುಗಳಿವೆ?',
            promptHi: 'स्क्रीन पर आमों को गिनें। कुल कितने हैं?',
            promptKn: 'ಪರದೆಯ ಮೇಲಿರುವ ಮಾವಿನ ಹಣ್ಣುಗಳನ್ನು ಎಣಿಸಿ. ಒಟ್ಟು ಎಷ್ಟು ಹಣ್ಣುಗಳಿವೆ?',
            taskItems: ['🥭', '🥭', '🥭'],
            options: ['೨ (ಎರಡು)', '೩ (ಮೂರು)', '೪ (ನಾಲ್ಕು)'],
            correctAnswer: '೩ (ಮೂರು)',
            successMessage: 'ಉತ್ತಮ! ಒಟ್ಟು ೩ (ಮೂರು) ಮಾವಿನ ಹಣ್ಣುಗಳಿವೆ!',
            clipSteps: [
              {
                duration: 4,
                caption: 'ಹಂತ ೧: ಪರದೆಯ ಮೇಲಿನ ೩ ಮಾವಿನ ಹಣ್ಣುಗಳನ್ನು ಎಣಿಸೋಣ.',
                visualHtml: '<div class="flex gap-4 text-6xl justify-center animate-bounce"><span>🥭</span><span>🥭</span><span>🥭</span></div>'
              },
              {
                duration: 4,
                caption: 'ಹಂತ ೨: ಒಂದು, ಎರಡು, ಮೂರು: ಒಟ್ಟು ೩ ಮಾವಿನ ಹಣ್ಣುಗಳು!',
                visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 text-3xl font-black text-center">೩ (ಮೂರು) 🥭</div>'
              }
            ]
          },
          {
            taskPrompt: 'ಪರದೆಯ ಮೇಲಿರುವ ಕೆಂಪು ಸೇಬುಗಳನ್ನು ಎಣಿಸಿ:',
            promptHi: 'स्क्रीन पर लाल सेबों को गिनें:',
            promptKn: 'ಪರದೆಯ ಮೇಲಿರುವ ಕೆಂಪು ಸೇಬುಗಳನ್ನು ಎಣಿಸಿ:',
            taskItems: ['🍎', '🍎'],
            options: ['೧ (ಒಂದು)', '೨ (ಎರಡು)', '೩ (ಮೂರು)'],
            correctAnswer: '೨ (ಎರಡು)',
            successMessage: 'ಸರಿಯಾಗಿದೆ! ೨ (ಎರಡು) ಸೇಬುಗಳು 🍎🍎.',
            clipSteps: [
              {
                duration: 4,
                caption: 'ಹಂತ ೧: ಮೇಜಿನ ಮೇಲಿರುವ ೨ ಕೆಂಪು ಸೇಬುಗಳು.',
                visualHtml: '<div class="flex gap-4 text-6xl justify-center"><span>🍎</span><span>🍎</span></div>'
              },
              {
                duration: 4,
                caption: 'ಹಂತ ೨: ಒಂದು ಮತ್ತು ಎರಡು: ಒಟ್ಟು ೨ ಸೇಬುಗಳು!',
                visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 text-3xl font-black text-center">೨ (ಎರಡು) 🍎</div>'
              }
            ]
          },
          {
            taskPrompt: 'ಪರದೆಯ ಮೇಲಿರುವ ಹಳದಿ ಬಾಳೆಹಣ್ಣುಗಳನ್ನು ಎಣಿಸಿ:',
            promptHi: 'स्क्रीन पर केलों को गिनें:',
            promptKn: 'ಪರದೆಯ ಮೇಲಿರುವ ಹಳದಿ ಬಾಳೆಹಣ್ಣುಗಳನ್ನು ಎಣಿಸಿ:',
            taskItems: ['🍌', '🍌', '🍌', '🍌'],
            options: ['೩ (ಮೂರು)', '೪ (ನಾಲ್ಕು)', '೫ (ಐದು)'],
            correctAnswer: '೪ (ನಾಲ್ಕು)',
            successMessage: 'ಅತ್ಯುತ್ತಮ! ೪ (ನಾಲ್ಕು) ಬಾಳೆಹಣ್ಣುಗಳು 🍌🍌🍌🍌.',
            clipSteps: [
              {
                duration: 4,
                caption: 'ಹಂತ ೧: ಹಣ್ಣಿನ ಬುಟ್ಟಿಯಲ್ಲಿರುವ ೪ ಹಳದಿ ಬಾಳೆಹಣ್ಣುಗಳು.',
                visualHtml: '<div class="flex gap-3 text-5xl justify-center animate-pulse"><span>🍌</span><span>🍌</span><span>🍌</span><span>🍌</span></div>'
              },
              {
                duration: 4,
                caption: 'ಹಂತ ೨: ಒಂದು, ಎರಡು, ಮೂರು, ನಾಲ್ಕು: ಒಟ್ಟು ೪ ಬಾಳೆಹಣ್ಣುಗಳು!',
                visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 text-3xl font-black text-center">೪ (ನಾಲ್ಕು) 🍌</div>'
              }
            ]
          },
          {
            taskPrompt: 'ಆಕಾಶದಲ್ಲಿ ಬೆಳಗುವ ಪ್ರಕಾಶಮಾನ ಸೂರ್ಯ ಎಷ್ಟು ಜನರಿದ್ದಾರೆ?',
            promptHi: 'आसमान में कितने सूरज चमक रहे हैं?',
            promptKn: 'ಆಕಾಶದಲ್ಲಿ ಬೆಳಗುವ ಪ್ರಕಾಶಮಾನ ಸೂರ್ಯ ಎಷ್ಟು ಜನರಿದ್ದಾರೆ?',
            taskItems: ['☀️'],
            options: ['೧ (ಒಂದು)', '೨ (ಎರಡು)', '೪ (ನಾಲ್ಕು)'],
            correctAnswer: '೧ (ಒಂದು)',
            successMessage: 'ಭೇಷ್! ೧ (ಒಂದು) ಪ್ರಕಾಶಮಾನ ಸೂರ್ಯ ☀️.',
            clipSteps: [
              {
                duration: 4,
                caption: 'ಹಂತ ೧: ಆಕಾಶದಲ್ಲಿ ಹೊಳೆಯುವ ಒಂದು ಪ್ರಕಾಶಮಾನ ಸೂರ್ಯ.',
                visualHtml: '<div class="text-7xl animate-spin text-center" style="animation-duration: 10s;">☀️</div>'
              },
              {
                duration: 4,
                caption: 'ಹಂತ ೨: ಕೇವಲ ೧ ಪ್ರಕಾಶಮಾನ ಸೂರ್ಯ!',
                visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 text-3xl font-black text-center">೧ (ಒಂದು) ☀️</div>'
              }
            ]
          }
        ],
        gameChallenge: {
          title: 'ಅಂಕಿಗಳ ಎಣಿಕೆ ಸ್ಪರ್ಧೆ (Number Count Rally)',
          instruction: 'ತಂಡ A ಮತ್ತು ತಂಡ B: ಪರದೆಯ ಮೇಲಿನ ವಸ್ತುಗಳನ್ನು ಎಣಿಸಿ ಸರಿಯಾದ ಕನ್ನಡ ಅಂಕಿಯನ್ನು ಜೋರಾಗಿ ಹೇಳಿ.',
          left: '🥭 🥭 (೨ - ಎರಡು)',
          right: '🥭 🥭 🥭 🥭 (೪ - ನಾಲ್ಕು)'
        },
        videoTitle: 'ಕನ್ನಡ ಅಂಕಿಗಳ ಪರಿಚಯ (೧, ೨, ೩)',
        videoSubtitle: 'ಹಣ್ಣುಗಳನ್ನು ಎಣಿಸುತ್ತಾ ಕನ್ನಡ ಅಂಕಿಗಳನ್ನು ಕಲಿಯೋಣ',
        clipSteps: [
          {
            duration: 4,
            caption: 'ಒಂದು: ಒಂದು ಸುಂದರವಾದ ಕೆಂಪು ಸೇಬು. ಅಂಕಿ ೧.',
            visualHtml: '<div class="text-center"><div class="text-7xl font-black mb-2">೧</div><div class="text-3xl">🍎 (ಒಂದು)</div></div>'
          },
          {
            duration: 4,
            caption: 'ಎರಡು: ಎರಡು ರುಚಿಯಾದ ಮಾವಿನ ಹಣ್ಣುಗಳು. ಅಂಕಿ ೨.',
            visualHtml: '<div class="text-center"><div class="text-7xl font-black mb-2">೨</div><div class="text-3xl">🥭 🥭 (ಎರಡು)</div></div>'
          },
          {
            duration: 4,
            caption: 'ಮೂರು: ಮೂರು ಸಿಹಿಯಾದ ಬಾಳೆಹಣ್ಣುಗಳು. ಅಂಕಿ ೩.',
            visualHtml: '<div class="text-center"><div class="text-7xl font-black mb-2">೩</div><div class="text-3xl">🍌 🍌 🍌 (ಮೂರು)</div></div>'
          },
          {
            duration: 4,
            caption: 'ಅಭ್ಯಾಸ: ೧ ಒಂದು, ೨ ಎರಡು, ೩ ಮೂರು! ಎಲ್ಲರೂ ಒಟ್ಟಿಗೆ ಹೇಳಿ.',
            visualHtml: '<div class="surface-card px-8 py-4 rounded-xl text-3xl font-bold">೧ • ೨ • ೩ • ೪ • ೫ 🎯</div>'
          }
        ]
      },
      {
        id: 'kan_saralapadagalu',
        title: 'ಸರಳ ಪದಗಳು (Everyday Words)',
        description: 'ಮನೆ, ಮರ, ಹೂವು — ದೈನಂದಿನ ಸರಳ ಕನ್ನಡ ಪದಗಳ ಪರಿಚಯ.',
        taskPrompt: 'ನಾವು ಕುಟುಂಬದೊಂದಿಗೆ ಪ್ರೀತಿಯಿಂದ ವಾಸಿಸುವ ಸುಂದರವಾದ ಸ್ಥಳ ಯಾವುದು?',
        promptHi: 'हम परिवार के साथ जिस सुंदर घर में रहते हैं वह कौन सा है?',
        promptKn: 'ನಾವು ಕುಟುಂಬದೊಂದಿಗೆ ಪ್ರೀತಿಯಿಂದ ವಾಸಿಸುವ ಸುಂದರವಾದ ಸ್ಥಳ ಯಾವುದು?',
        taskItems: ['🏠', '🌳', '🌸'],
        options: ['ಮನೆ (Home)', 'ಮರ (Tree)', 'ಹೂವು (Flower)'],
        correctAnswer: 'ಮನೆ (Home)',
        successMessage: 'ಸರಿಯಾದ ಉತ್ತರ! ನಾವು ವಾಸಿಸುವ ಸ್ಥಳ ಮನೆ 🏠.',
        questions: [
          {
            taskPrompt: 'ನಾವು ಕುಟುಂಬದೊಂದಿಗೆ ಪ್ರೀತಿಯಿಂದ ವಾಸಿಸುವ ಸುಂದರವಾದ ಸ್ಥಳ ಯಾವುದು?',
            promptHi: 'हम परिवार के साथ जिस सुंदर घर में रहते हैं वह कौन सा है?',
            promptKn: 'ನಾವು ಕುಟುಂಬದೊಂದಿಗೆ ಪ್ರೀತಿಯಿಂದ ವಾಸಿಸುವ ಸುಂದರವಾದ ಸ್ಥಳ ಯಾವುದು?',
            taskItems: ['🏠', '🌳', '🌸'],
            options: ['ಮನೆ (Home)', 'ಮರ (Tree)', 'ಹೂವು (Flower)'],
            correctAnswer: 'ಮನೆ (Home)',
            successMessage: 'ಸರಿಯಾದ ಉತ್ತರ! ನಾವು ವಾಸಿಸುವ ಸ್ಥಳ ಮನೆ 🏠.'
          },
          {
            taskPrompt: 'ನಮಗೆ ತಂಪಾದ ನೆರಳು ಮತ್ತು ಶುದ್ಧ ಗಾಳಿ ನೀಡುವ ನಿಸರ್ಗದ ಗೆಳೆಯ ಯಾರು?',
            promptHi: 'हमें ठंडी छाया और ताज़ी हवा देने वाला कौन सा है?',
            promptKn: 'ನಮಗೆ ತಂಪಾದ ನೆರಳು ಮತ್ತು ಶುದ್ಧ ಗಾಳಿ ನೀಡುವ ನಿಸರ್ಗದ ಗೆಳೆಯ ಯಾರು?',
            taskItems: ['🌳', '🏠', '🚗'],
            options: ['ಮರ (Tree)', 'ಮನೆ (Home)', 'ಬಸ್ (Bus)'],
            correctAnswer: 'ಮರ (Tree)',
            successMessage: 'ಉತ್ತಮ! ನಮಗೆ ಹಸಿರು ನೆರಳು ನೀಡುವ ಮರ 🌳.'
          },
          {
            taskPrompt: 'ತೋಟದಲ್ಲಿ ರಂಗುರಂಗಾಗಿ ಅರಳುವ ಪರಿಮಳಯುಕ್ತ ವಸ್ತು ಯಾವುದು?',
            promptHi: 'बगीचे में खुशबू बिखेरने वाला सुंदर क्या है?',
            promptKn: 'ತೋಟದಲ್ಲಿ ರಂಗುರಂಗಾಗಿ ಅರಳುವ ಪರಿಮಳಯುಕ್ತ ವಸ್ತು ಯಾವುದು?',
            taskItems: ['🌸', '🪨', '🪵'],
            options: ['ಹೂವು (Flower)', 'ಕಲ್ಲು (Stone)', 'ಮರಳು (Sand)'],
            correctAnswer: 'ಹೂವು (Flower)',
            successMessage: 'ಅದ್ಭುತ! ಪರಿಮಳ ಸೂಸುವ ಸುಂದರ ಹೂವು 🌸.'
          }
        ],
        gameChallenge: {
          title: 'ಚಿತ್ರ ಮತ್ತು ಪದ ಜೋಡಣೆ (Word Match Game)',
          instruction: 'ಶಿಕ್ಷಕರು ಚಿತ್ರ ತೋರಿಸಿದಾಗ ವಿದ್ಯಾರ್ಥಿಗಳು ಕನ್ನಡ ಪದವನ್ನು ಗುರುತಿಸುತ್ತಾರೆ.',
          left: '🌳 ಮರ (Tree)',
          right: '🌸 ಹೂವು (Flower)'
        },
        videoTitle: 'ನಮ್ಮ ಸುತ್ತಮುತ್ತಲಿನ ಸರಳ ಕನ್ನಡ ಪದಗಳು',
        videoSubtitle: 'ಚಿತ್ರಗಳ ಮೂಲಕ ಪದಗಳನ್ನು ಕಲಿಯುವ ವಿಧಾನ',
        clipSteps: [
          {
            duration: 4,
            caption: 'ಮನೆ: ನಾವು ಕುಟುಂಬದೊಂದಿಗೆ ನೆಮ್ಮದಿಯಿಂದ ವಾಸಿಸುವ ಸ್ಥಳ.',
            visualHtml: '<div class="text-center"><div class="text-6xl mb-2">🏠</div><div class="text-2xl font-bold">ಮನೆ (Home)</div></div>'
          },
          {
            duration: 4,
            caption: 'ಮರ: ನಮಗೆ ತಂಪಾದ ನೆರಳು ಮತ್ತು ಶುದ್ಧ ಗಾಳಿ ನೀಡುವ ಹಸಿರು ಮರ.',
            visualHtml: '<div class="text-center"><div class="text-6xl mb-2">🌳</div><div class="text-2xl font-bold">ಮರ (Tree)</div></div>'
          },
          {
            duration: 4,
            caption: 'ಹೂವು: ಸುಂದರ ಪರಿಮಳ ಬೀರುವ ರಂಗುರಂಗಿನ ಹೂವು.',
            visualHtml: '<div class="text-center"><div class="text-6xl mb-2">🌸</div><div class="text-2xl font-bold">ಹೂವು (Flower)</div></div>'
          },
          {
            duration: 4,
            caption: 'ಸಾರಾಂಶ: ಮನೆ, ಮರ, ಹೂವು — ನಿಸರ್ಗ ಮತ್ತು ನಮ್ಮ ಬದುಕು.',
            visualHtml: '<div class="surface-card px-6 py-4 rounded-xl text-xl font-bold">🏠 ಮನೆ • 🌳 ಮರ • 🌸 ಹೂವು</div>'
          }
        ]
      }
    ]
  },
  {
    id: 'CarnaticMusic',
    name: 'Carnatic Music (NIOS 243)',
    icon: 'fa-music',
    topics: [
      {
        id: 'car_swaras',
        title: 'Sapta Swaras (Sa Ri Ga Ma Pa Da Ni)',
        description: 'Foundational seven musical notes and pitch order in Carnatic music.',
        taskPrompt: 'How many fundamental Sapta Swaras are there in Carnatic Music?',
        promptHi: 'कर्नाटक संगीत में कितने मूल सप्त स्वर होते हैं?',
        promptKn: 'ಕರ್ನಾಟಕ ಸಂಗೀತದಲ್ಲಿ ಎಷ್ಟು ಮೂಲ ಸಪ್ತ ಸ್ವರಗಳಿವೆ?',
        taskItems: ['Sa', 'Ri', 'Ga', 'Ma', 'Pa', 'Da', 'Ni'],
        options: ['5', '7', '9'],
        correctAnswer: '7',
        successMessage: 'Well done! There are 7 Sapta Swaras: Sa, Ri, Ga, Ma, Pa, Da, Ni.',
        questions: [
          {
            taskPrompt: 'How many fundamental Sapta Swaras are there in Carnatic Music?',
            promptHi: 'कर्नाटक संगीत में कितने मूल सप्त स्वर होते हैं?',
            promptKn: 'ಕರ್ನಾಟಕ ಸಂಗೀತದಲ್ಲಿ ಎಷ್ಟು ಮೂಲ ಸಪ್ತ ಸ್ವರಗಳಿವೆ?',
            taskItems: ['Sa', 'Ri', 'Ga', 'Ma', 'Pa', 'Da', 'Ni'],
            options: ['5', '7', '9'],
            correctAnswer: '7',
            successMessage: 'Well done! There are 7 Sapta Swaras: Sa, Ri, Ga, Ma, Pa, Da, Ni.'
          },
          {
            taskPrompt: 'Which two notes are constant (Achalaswaras) and never change pitch?',
            promptHi: 'कौन से दो स्वर अचल स्वर हैं जो कभी नहीं बदलते?',
            promptKn: 'ಯಾವ ಎರಡು ಸ್ವರಗಳು ಅಚಲ ಸ್ವರಗಳಾಗಿವೆ?',
            taskItems: ['Sa (Shadjam)', 'Pa (Panchamam)', 'Ri (Rishabham)'],
            options: ['Sa and Pa', 'Ri and Ga', 'Ma and Da'],
            correctAnswer: 'Sa and Pa',
            successMessage: 'Correct! Sa (Shadjam) and Pa (Panchamam) are always constant.'
          },
          {
            taskPrompt: 'What is the ascending order of notes (Sa to upper Sa) called?',
            promptHi: 'स्वरों के चढ़ते क्रम को क्या कहते हैं?',
            promptKn: 'ಸ್ವರಗಳ ಏರಿಕೆ ಕ್ರಮವನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?',
            taskItems: ['Arohanam ↗', 'Avarohanam ↘', 'Tala ♩'],
            options: ['Arohanam', 'Avarohanam', 'Shruti'],
            correctAnswer: 'Arohanam',
            successMessage: 'Excellent! Arohanam is ascending order; Avarohanam is descending.'
          }
        ],
        gameChallenge: {
          title: 'Swara Pitch Relay',
          instruction: 'Teacher sings a note. Team A sings the next ascending swara; Team B claps the steady Shruti beat.',
          left: 'Sa → Ri → Ga → Ma',
          right: 'Pa → Da → Ni → Ṡa'
        },
        videoTitle: 'Sapta Swaras & Mayamalavagowla Demo',
        videoSubtitle: 'Visual step-by-step introduction to the 7 Carnatic notes',
        clipSteps: [
          {
            duration: 4,
            caption: 'Step 1: Sa (Shadjam) is the base note. Listen carefully to your Shruti box first.',
            visualHtml: '<div class="text-center"><div class="text-6xl font-black mb-2">Sa</div><div class="text-sm text-zinc-500">Shadjam — Foundation Note 🎵</div></div>'
          },
          {
            duration: 4,
            caption: 'Step 2: Sing the rising Arohanam: Sa, Ri, Ga, Ma, Pa, Da, Ni, upper Sa!',
            visualHtml: '<div class="flex flex-wrap justify-center gap-2 text-lg font-bold"><span class="surface-card px-3 py-2 rounded-lg">Sa</span><span class="surface-card px-3 py-2 rounded-lg">Ri</span><span class="surface-card px-3 py-2 rounded-lg">Ga</span><span class="surface-card px-3 py-2 rounded-lg">Ma</span><span class="surface-card px-3 py-2 rounded-lg">Pa</span><span class="surface-card px-3 py-2 rounded-lg">Da</span><span class="surface-card px-3 py-2 rounded-lg">Ni</span><span class="surface-card px-3 py-2 rounded-lg">Ṡa</span></div>'
          },
          {
            duration: 4,
            caption: 'Step 3: Now descend smoothly in Avarohanam: Ṡa, Ni, Da, Pa, Ma, Ga, Ri, Sa!',
            visualHtml: '<div class="surface-card px-6 py-4 rounded-xl text-xl font-black">Ṡa • Ni • Da • Pa • Ma • Ga • Ri • Sa</div>'
          }
        ]
      },
      {
        id: 'car_talas',
        title: 'Talas & Rhythm (Adi & Rupaka)',
        description: 'Keeping uniform musical beats with traditional hand gestures.',
        taskPrompt: 'How many beats (aksharas) are in one cycle of Adi Tala?',
        promptHi: 'आदि ताल के एक चक्र में कितनी मात्राएँ होती हैं?',
        promptKn: 'ಆದಿ ತಾಳದ ಒಂದು ಆವರ್ತನದಲ್ಲಿ ಎಷ್ಟು ಅಕ್ಷರಗಳಿವೆ?',
        taskItems: ['Clap (1)', '2-3-4 (Fingers)', 'Clap-Wave (5-6)', 'Clap-Wave (7-8)'],
        options: ['3 beats', '6 beats', '8 beats'],
        correctAnswer: '8 beats',
        successMessage: 'Great rhythm! Adi Tala has 8 beats (4 + 2 + 2).',
        questions: [
          {
            taskPrompt: 'How many beats (aksharas) are in one cycle of Adi Tala?',
            promptHi: 'आदि ताल के एक चक्र में कितनी मात्राएँ होती हैं?',
            promptKn: 'ಆದಿ ತಾಳದ ಒಂದು ಆವರ್ತನದಲ್ಲಿ ಎಷ್ಟು ಅಕ್ಷರಗಳಿವೆ?',
            taskItems: ['Clap (1)', '2-3-4 (Fingers)', 'Clap-Wave (5-6)', 'Clap-Wave (7-8)'],
            options: ['3 beats', '6 beats', '8 beats'],
            correctAnswer: '8 beats',
            successMessage: 'Great rhythm! Adi Tala has 8 beats (4 + 2 + 2).'
          },
          {
            taskPrompt: 'How many beats are in one simple cycle of Rupaka Tala?',
            promptHi: 'रूपक ताल के एक चक्र में कितनी मात्राएँ होती हैं?',
            promptKn: 'ರೂಪಕ ತಾಳದಲ್ಲಿ ಎಷ್ಟು ಅಕ್ಷರಗಳಿವೆ?',
            taskItems: ['Clap (1)', 'Clap (2)', 'Wave (3)'],
            options: ['3 beats', '5 beats', '8 beats'],
            correctAnswer: '3 beats',
            successMessage: 'Spot on! Rupaka Tala has 3 beats: Clap, Clap, Wave.'
          },
          {
            taskPrompt: 'Which Melakarta raga is used to teach beginner Sarali Varisai?',
            promptHi: 'शुरुआती सरली वरिसै किस राग में सिखाई जाती है?',
            promptKn: 'ಆರಂಭಿಕ ಸರಳಿ ವರಿಸೆಗಳನ್ನು ಯಾವ ರಾಗದಲ್ಲಿ ಕಲಿಸಲಾಗುತ್ತದೆ?',
            taskItems: ['Mayamalavagowla', 'Mohanam', 'Kalyani'],
            options: ['Mayamalavagowla', 'Mohanam', 'Kalyani'],
            correctAnswer: 'Mayamalavagowla',
            successMessage: 'Correct! Mayamalavagowla is the traditional beginner raga.'
          }
        ],
        gameChallenge: {
          title: 'Clap & Wave Rhythm Circle',
          instruction: 'Count aloud 1 to 8 steadily in unison while clapping on beats 1, 5, and 7.',
          left: 'Adi Tala (8 Beats)',
          right: 'Rupaka Tala (3 Beats)'
        },
        videoTitle: 'Adi Tala 8-Beat Cycle Demo',
        videoSubtitle: 'Visual hand-gesture sequence for keeping steady rhythm',
        clipSteps: [
          {
            duration: 4,
            caption: 'Laghu (Beats 1 to 4): Clap on 1, then count pinky (2), ring (3), middle (4).',
            visualHtml: '<div class="flex gap-3 text-lg font-bold"><span class="surface-card px-4 py-3 rounded-xl">👏 1</span><span class="surface-card px-4 py-3 rounded-xl">2</span><span class="surface-card px-4 py-3 rounded-xl">3</span><span class="surface-card px-4 py-3 rounded-xl">4</span></div>'
          },
          {
            duration: 4,
            caption: 'Drutam 1 & 2 (Beats 5 to 8): Clap (5), Wave (6), Clap (7), Wave (8).',
            visualHtml: '<div class="flex gap-3 text-lg font-bold"><span class="surface-card px-4 py-3 rounded-xl">👏 5</span><span class="surface-card px-4 py-3 rounded-xl">✋ 6</span><span class="surface-card px-4 py-3 rounded-xl">👏 7</span><span class="surface-card px-4 py-3 rounded-xl">✋ 8</span></div>'
          }
        ]
      }
    ]
  },
  {
    id: 'DataEntry',
    name: 'Data Entry Operations (NIOS 229)',
    icon: 'fa-keyboard',
    topics: [
      {
        id: 'deo_basics',
        title: 'Computer Basics & Hardware',
        description: 'Input devices, CPU processing, output devices, and safe internet habits.',
        taskPrompt: 'Which of the following is an OUTPUT device that shows results on screen?',
        promptHi: 'निम्न में से कौन सा आउटपुट डिवाइस स्क्रीन पर परिणाम दिखाता है?',
        promptKn: 'ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವುದು ಔಟ್‌ಪುಟ್ ಸಾಧನವಾಗಿದೆ?',
        taskItems: ['⌨️ Keyboard', '🖱️ Mouse', '🖥️ Monitor'],
        options: ['Keyboard', 'Mouse', 'Monitor'],
        correctAnswer: 'Monitor',
        successMessage: 'Correct! A Monitor displays visual output from the computer.',
        questions: [
          {
            taskPrompt: 'Which of the following is an OUTPUT device that shows results on screen?',
            promptHi: 'निम्न में से कौन सा आउटपुट डिवाइस स्क्रीन पर परिणाम दिखाता है?',
            promptKn: 'ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವುದು ಔಟ್‌ಪುಟ್ ಸಾಧನವಾಗಿದೆ?',
            taskItems: ['⌨️ Keyboard', '🖱️ Mouse', '🖥️ Monitor'],
            options: ['Keyboard', 'Mouse', 'Monitor'],
            correctAnswer: 'Monitor',
            successMessage: 'Correct! A Monitor displays visual output from the computer.'
          },
          {
            taskPrompt: 'Which part is called the "brain" of the computer?',
            promptHi: 'कंप्यूटर का मस्तिष्क किसे कहा जाता है?',
            promptKn: 'ಕಂಪ್ಯೂಟರ್‌ನ ಮೆದುಳು ಎಂದು ಯಾವುದನ್ನು ಕರೆಯುತ್ತಾರೆ?',
            taskItems: ['CPU', 'Printer', 'Speaker'],
            options: ['CPU', 'Printer', 'Speaker'],
            correctAnswer: 'CPU',
            successMessage: 'Well done! The CPU processes instructions and calculations.'
          },
          {
            taskPrompt: 'Which safe habit protects your online account?',
            promptHi: 'कौन सी सुरक्षित आदत आपके खाते की सुरक्षा करती है?',
            promptKn: 'ಯಾವ ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸವು ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಕ್ಷಿಸುತ್ತದೆ?',
            taskItems: ['Strong Password', 'Share OTP', 'Write on Wall'],
            options: ['Strong Password', 'Share OTP', 'Write on Wall'],
            correctAnswer: 'Strong Password',
            successMessage: 'Awesome! Never share your password or OTP with anyone.'
          }
        ],
        gameChallenge: {
          title: 'Input vs Output Rally',
          instruction: 'Teacher names a computer part. Team A raises hands for Input; Team B for Output.',
          left: 'Input (Keyboard / Mouse)',
          right: 'Output (Monitor / Printer)'
        },
        videoTitle: 'How Computers Process Data',
        videoSubtitle: 'Input → Processing → Output → Storage visual guide',
        clipSteps: [
          {
            duration: 4,
            caption: 'Step 1: You type text or click using Input Devices like Keyboard and Mouse.',
            visualHtml: '<div class="text-5xl flex gap-6 justify-center"><span>⌨️</span><span>🖱️</span></div>'
          },
          {
            duration: 4,
            caption: 'Step 2: The CPU processes your instructions inside the computer.',
            visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl text-2xl font-black">CPU Processing ⚙️</div>'
          },
          {
            duration: 4,
            caption: 'Step 3: Results appear on the Monitor (Output) and can be saved to Storage.',
            visualHtml: '<div class="text-5xl flex gap-6 justify-center items-center"><span>🖥️</span><span>→</span><span>💾</span></div>'
          }
        ]
      },
      {
        id: 'deo_office',
        title: 'Word Shortcuts & Excel Formulas',
        description: 'Productivity shortcuts and basic spreadsheet calculations.',
        taskPrompt: 'Every formula in a spreadsheet (Excel) must start with which symbol?',
        promptHi: 'एक्सेल में हर फॉर्मूला किस चिह्न से शुरू होता है?',
        promptKn: 'ಎಕ್ಸೆಲ್‌ನಲ್ಲಿ ಪ್ರತಿಯೊಂದು ಸೂತ್ರವು ಯಾವ ಚಿಹ್ನೆಯಿಂದ ಪ್ರಾರಂಭವಾಗಬೇಕು?',
        taskItems: ['=', '#', '$'],
        options: ['=', '#', '$'],
        correctAnswer: '=',
        successMessage: 'Correct! Every Excel formula begins with the equals (=) sign.',
        questions: [
          {
            taskPrompt: 'Every formula in a spreadsheet (Excel) must start with which symbol?',
            promptHi: 'एक्सेल में हर फॉर्मूला किस चिह्न से शुरू होता है?',
            promptKn: 'ಎಕ್ಸೆಲ್‌ನಲ್ಲಿ ಪ್ರತಿಯೊಂದು ಸೂತ್ರವು ಯಾವ ಚಿಹ್ನೆಯಿಂದ ಪ್ರಾರಂಭವಾಗಬೇಕು?',
            taskItems: ['=', '#', '$'],
            options: ['=', '#', '$'],
            correctAnswer: '=',
            successMessage: 'Correct! Every Excel formula begins with the equals (=) sign.'
          },
          {
            taskPrompt: 'Which keyboard shortcut saves your document quickly?',
            promptHi: 'दस्तावेज़ को जल्दी सेव करने का शॉर्टकट क्या है?',
            promptKn: 'ನಿಮ್ಮ ದಾಖಲೆಯನ್ನು ಉಳಿಸಲು (Save) ಯಾವ ಶಾರ್ಟ್‌ಕಟ್ ಬಳಸುತ್ತೇವೆ?',
            taskItems: ['Ctrl + S', 'Ctrl + P', 'Ctrl + Z'],
            options: ['Ctrl + S', 'Ctrl + P', 'Ctrl + Z'],
            correctAnswer: 'Ctrl + S',
            successMessage: 'Spot on! Press Ctrl + S regularly to save your work.'
          },
          {
            taskPrompt: 'Which formula adds all numbers from cell B2 to B6?',
            promptHi: 'सेल B2 से B6 तक संख्याएँ जोड़ने का फॉर्मूला क्या है?',
            promptKn: 'B2 ನಿಂದ B6 ವರೆಗೆ ಸಂಖ್ಯೆಗಳನ್ನು ಕೂಡಲು ಯಾವ ಸೂತ್ರ ಬಳಸುತ್ತೇವೆ?',
            taskItems: ['=SUM(B2:B6)', '=MAX(B2:B6)', '=MIN(B2:B6)'],
            options: ['=SUM(B2:B6)', '=MAX(B2:B6)', '=MIN(B2:B6)'],
            correctAnswer: '=SUM(B2:B6)',
            successMessage: 'Great job! =SUM(B2:B6) totals the whole range.'
          }
        ],
        gameChallenge: {
          title: 'Shortcut Speed Check',
          instruction: 'Teacher calls an action (Save, Copy, Paste, Undo). Teams shout the Ctrl shortcut!',
          left: 'Ctrl + S (Save)',
          right: 'Ctrl + Z (Undo)'
        },
        videoTitle: 'Essential Shortcuts & =SUM()',
        videoSubtitle: 'Quick visual review for Data Entry practical exams',
        clipSteps: [
          {
            duration: 4,
            caption: 'Use Ctrl + S to save, Ctrl + C to copy, and Ctrl + V to paste text.',
            visualHtml: '<div class="flex flex-wrap gap-3 justify-center text-sm font-bold"><span class="surface-card px-4 py-2 rounded-lg">Ctrl + S = Save</span><span class="surface-card px-4 py-2 rounded-lg">Ctrl + C = Copy</span><span class="surface-card px-4 py-2 rounded-lg">Ctrl + V = Paste</span></div>'
          },
          {
            duration: 4,
            caption: 'In Excel, type =SUM(B2:B6) and press Enter to add numbers automatically!',
            visualHtml: '<div class="surface-card px-8 py-5 rounded-2xl text-2xl font-mono font-black">=SUM(B2:B6) ✅</div>'
          }
        ]
      }
    ]
  },
  {
    id: 'Vocational',
    name: 'Vocational Training (NIOS 256/605)',
    icon: 'fa-briefcase',
    topics: [
      {
        id: 'voc_skills',
        title: 'Tailoring & Kitchen Gardening',
        description: 'Practical livelihood skills, tool safety, and basic plant care.',
        taskPrompt: 'How should you safely pass a pair of scissors to a classmate?',
        promptHi: 'कैंची को सुरक्षित रूप से कैसे पकड़ाना चाहिए?',
        promptKn: 'ಕತ್ತರಿಯನ್ನು ಸಹಪಾಠಿಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಹೇಗೆ ನೀಡಬೇಕು?',
        taskItems: ['Closed, Handle First', 'Open Blades First', 'Throw Gently'],
        options: ['Closed, Handle First', 'Open Blades First', 'Throw Gently'],
        correctAnswer: 'Closed, Handle First',
        successMessage: 'Safe and smart! Always pass closed scissors handle-first.',
        questions: [
          {
            taskPrompt: 'How should you safely pass a pair of scissors to a classmate?',
            promptHi: 'कैंची को सुरक्षित रूप से कैसे पकड़ाना चाहिए?',
            promptKn: 'ಕತ್ತರಿಯನ್ನು ಸಹಪಾಠಿಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಹೇಗೆ ನೀಡಬೇಕು?',
            taskItems: ['Closed, Handle First', 'Open Blades First', 'Throw Gently'],
            options: ['Closed, Handle First', 'Open Blades First', 'Throw Gently'],
            correctAnswer: 'Closed, Handle First',
            successMessage: 'Safe and smart! Always pass closed scissors handle-first.'
          },
          {
            taskPrompt: 'When is the best time to water kitchen garden plants?',
            promptHi: 'बगीचे के पौधों को पानी देने का सबसे अच्छा समय कब है?',
            promptKn: 'ಗಿಡಗಳಿಗೆ ನೀರು ಹಾಕಲು ಉತ್ತಮ ಸಮಯ ಯಾವುದು?',
            taskItems: ['Morning or Evening', 'Midday Harsh Sun', 'Once a Month'],
            options: ['Morning or Evening', 'Midday Harsh Sun', 'Once a Month'],
            correctAnswer: 'Morning or Evening',
            successMessage: 'Correct! Morning or evening watering helps roots absorb water cleanly.'
          },
          {
            taskPrompt: 'What should you do with sewing needles immediately after stitching?',
            promptHi: 'सिलाई के बाद सुई को कहाँ रखना चाहिए?',
            promptKn: 'ಹೊಲಿಗೆ ಮುಗಿದ ತಕ್ಷಣ ಸೂಜಿಯನ್ನು ಎಲ್ಲಿ ಇಡಬೇಕು?',
            taskItems: ['Pincushion', 'On the Chair', 'On the Floor'],
            options: ['Pincushion', 'On the Chair', 'On the Floor'],
            correctAnswer: 'Pincushion',
            successMessage: 'Great habit! Always store needles safely in a pincushion.'
          }
        ],
        gameChallenge: {
          title: 'Safe vs Unsafe Workshop Check',
          instruction: 'Teacher reads a habit. Class raises thumbs up for Safe or points to the rule card to fix it.',
          left: 'Safe Tool Handling',
          right: 'Clean Workspace'
        },
        videoTitle: 'Workshop Safety & Plant Care',
        videoSubtitle: 'Visual checklist for tailoring and kitchen gardening',
        clipSteps: [
          {
            duration: 4,
            caption: 'Measure twice before cutting, keep needles in a pincushion, and pass scissors handle-first.',
            visualHtml: '<div class="text-5xl flex gap-6 justify-center"><span>📏</span><span>✂️</span><span>🧵</span></div>'
          },
          {
            duration: 4,
            caption: 'For kitchen gardens: use compost soil, sunny spots, and water every morning or evening.',
            visualHtml: '<div class="text-5xl flex gap-6 justify-center"><span>🌱</span><span>☀️</span><span>💧</span></div>'
          }
        ]
      },
      {
        id: 'voc_hygiene',
        title: 'Bakery Hygiene & Office Etiquette',
        description: 'Clean food handling rules and polite workplace habits.',
        taskPrompt: 'What is the very FIRST step before touching food or baking ingredients?',
        promptHi: 'खाना या बेकिंग सामग्री छूने से पहले सबसे पहला कदम क्या है?',
        promptKn: 'ಆಹಾರ ಅಥವಾ ಬೇಕರಿ ಪದಾರ್ಥಗಳನ್ನು ಮುಟ್ಟುವ ಮೊದಲು ಮೊದಲ ಹಂತ ಯಾವುದು?',
        taskItems: ['Wash Hands (20 sec)', 'Touch Hair', 'Start Immediately'],
        options: ['Wash Hands (20 sec)', 'Touch Hair', 'Start Immediately'],
        correctAnswer: 'Wash Hands (20 sec)',
        successMessage: 'Excellent! Washing hands with soap keeps food clean and safe.',
        questions: [
          {
            taskPrompt: 'What is the very FIRST step before touching food or baking ingredients?',
            promptHi: 'खाना या बेकिंग सामग्री छूने से पहले सबसे पहला कदम क्या है?',
            promptKn: 'ಆಹಾರ ಅಥವಾ ಬೇಕರಿ ಪದಾರ್ಥಗಳನ್ನು ಮುಟ್ಟುವ ಮೊದಲು ಮೊದಲ ಹಂತ ಯಾವುದು?',
            taskItems: ['Wash Hands (20 sec)', 'Touch Hair', 'Start Immediately'],
            options: ['Wash Hands (20 sec)', 'Touch Hair', 'Start Immediately'],
            correctAnswer: 'Wash Hands (20 sec)',
            successMessage: 'Excellent! Washing hands with soap keeps food clean and safe.'
          },
          {
            taskPrompt: 'Which habit shows good office assistance etiquette?',
            promptHi: 'अच्छे कार्यालय शिष्टाचार का कौन सा गुण है?',
            promptKn: 'ಉತ್ತಮ ಕಚೇರಿ ಶಿಸ್ತನ್ನು ತೋರಿಸುವ ಅಭ್ಯಾಸ ಯಾವುದು?',
            taskItems: ['Punctuality & Neat Filing', 'Being Late', 'Ignoring Callers'],
            options: ['Punctuality & Neat Filing', 'Being Late', 'Ignoring Callers'],
            correctAnswer: 'Punctuality & Neat Filing',
            successMessage: 'Well done! Being on time and organizing files neatly helps the whole team.'
          }
        ],
        gameChallenge: {
          title: 'Hygiene & Etiquette Team Check',
          instruction: 'Students name one kitchen safety rule and one polite greeting for answering calls.',
          left: 'Clean Apron & Hands',
          right: 'Polite Greeting'
        },
        videoTitle: 'Kitchen Safety & Office Manners',
        videoSubtitle: 'Simple daily routines for vocational readiness',
        clipSteps: [
          {
            duration: 4,
            caption: 'Wash hands for 20 seconds, wear a clean apron, and use dry oven mitts for hot trays.',
            visualHtml: '<div class="text-5xl flex gap-6 justify-center"><span>🧼</span><span>🧤</span><span>🍞</span></div>'
          },
          {
            duration: 4,
            caption: 'In an office: greet politely, arrive on time, and keep every file clearly labeled.',
            visualHtml: '<div class="text-5xl flex gap-6 justify-center"><span>⏰</span><span>📁</span><span>🤝</span></div>'
          }
        ]
      }
    ]
  }
];

// Merge full 20-question unit banks into every matching topic while keeping existing clipSteps
for (const subj of SUBJECTS) {
  for (const topic of subj.topics) {
    const bank = UNIT_QUIZ_BANKS[topic.id];
    if (bank && bank.length > 0) {
      const existing = topic.questions || [];
      topic.questions = bank.map((item, idx) => ({
        ...item,
        promptHi: existing[idx]?.promptHi || '',
        promptKn: existing[idx]?.promptKn || '',
        clipSteps: existing[idx]?.clipSteps || null
      }));
    }
  }
}
