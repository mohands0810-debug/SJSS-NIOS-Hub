<h1 align="center">Sri Jnanakshi Shubhodaya School</h1>
<p align="center"><strong>Class 10 • NIOS Inclusive Digital Learning Hub</strong></p>
<p align="center">
  Simple, student-friendly digital learning platform built on the <strong>NIOS (National Institute of Open Schooling)</strong> framework.
</p>

<p align="center">
  <a href="https://sri-jnanakshi-shubhodaya-school.vercel.app/" target="_blank"><img src="https://img.shields.io/badge/Live%20Website-sri--jnanakshi--shubhodaya--school.vercel.app-0f172a?style=flat-square&logo=vercel" alt="Live Website" /></a>
  <img src="https://img.shields.io/badge/Curriculum-NIOS%20Only-0f172a?style=flat-square" alt="NIOS Curriculum" />
  <img src="https://img.shields.io/badge/Support%20Profiles-7%20Conditions-334155?style=flat-square" alt="7 Inclusive Learning Profiles" />
  <img src="https://img.shields.io/badge/Languages-English%20%7C%20%E0%B2%95%E0%B2%A8%E0%B3%8D%E0%B2%A8%E0%B2%A1%20%7C%20%E0%A4%B9%E0%A4%BF%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%80-334155?style=flat-square" alt="Multilingual" />
  <img src="https://img.shields.io/badge/PWA-Offline%20Ready-15803d?style=flat-square" alt="PWA Ready" />
  <img src="https://img.shields.io/badge/Privacy-No%20Fake%20Data-475569?style=flat-square" alt="No Fake Data" />
</p>

<p align="center">
  🌐 <strong>Live Website:</strong> <a href="https://sri-jnanakshi-shubhodaya-school.vercel.app/">https://sri-jnanakshi-shubhodaya-school.vercel.app/</a>
</p>

---

## Overview

A calm, student-friendly digital learning hub for **Sri Jnanakshi Shubhodaya School** built to save teachers' preparation time and improve exam readiness. It organizes Class 10 NIOS syllabus portions, daily class scheduling, simplified projector-friendly teaching notes, interactive quizzes, 20-question shuffled mock tests, and student records.

Starts completely clean with **no preloaded fake personal records** — student details, class timetables, and school notices stay empty until teachers add real data.

---

## Inclusive Learning Support Profiles (7 Conditions)

Study notes transform into simplified, projector-friendly teaching cards tailored to each learner's preferred style:

| Condition | Recommended Learning Approach |
| :--- | :--- |
| **Autism Spectrum Disorder (ASD)** | Visual notes, picture cards, predictable routines, simple instructions |
| **Down Syndrome** | Large pictures, repetition, hands-on activities, simple step-by-step sentences |
| **ADHD** | Short bite-sized notes, clear visual highlights, activities & quizzes |
| **Dyslexia** | Audio-supported reading notes, phonics cues, larger spacing, multisensory aids |
| **Intellectual Disability (ID)** | Very simple language, repetition, practical real-life examples |
| **Speech & Language Disorders** | Picture communication, visual vocabulary, audio support, short sentences |
| **Dyscalculia** | Visual mathematics notes, counting objects, clear grouping & exercises |

*Note: Every child is unique — learners with the same condition can have very different strengths and support needs.*

---

## NIOS Subjects Covered

| Code | Subject | Focus Areas |
| :--- | :--- | :--- |
| **NIOS 202** | **English** | Reading comprehension, grammar & tenses, formal writing, spoken communication |
| **NIOS 243** | **Carnatic Music** | Sapta swaras, Adi & Rupaka talas, Sarali varisai, Mayamalavagowla, geethams |
| **NIOS 229** | **Data Entry Operations** | Computer basics, MS Word shortcuts, Excel formulas (`=SUM()`), cyber safety |
| **NIOS 256/605** | **Vocational Training** | Bakery hygiene (`256`), tailoring (`605`), embroidery (`628`), preservation (`363`), gardening (`362`) |
| **NIOS 211** | **Mathematics** | Visual addition, everyday coin counting, 2D shapes, patterns |
| **NIOS 208** | **Kannada (ಕನ್ನಡ)** | ಸ್ವರಗಳು (ಅ–ಈ), ಅಂಕಿಗಳು (೧–೫), ಸರಳ ಪದಗಳು |

---

## Key Features

- **Official Class 10 NIOS Syllabus (93 Chapters)**: Complete Secondary curriculum across all 6 subjects with `Exam`, `TMA`, `Theory`, and `Practical` tags.
- **Simplified Projector-Friendly Teaching Notes (93 Notes + PDF Upload)**: One-click **Projector Teaching Mode** with large slide cards, **Teacher Cue** prompts, Prev/Next navigation, Read Aloud, Print/Save as PDF, direct topic quiz launch, **and PDF note uploads organized topic-wise by disorder** (stored locally via IndexedDB for instant projection).
- **Homework Tracker (Teacher Assign & Parent View)**: Dedicated **Homework** tab where teachers can assign **manual homework** (title, instructions, due date) **and/or attach PDF worksheets**, and parents can switch to **Parent View** to monitor **Pending / Completed / Overdue** status and view or download attached PDFs.
- **7 Disorder-Adaptive Note Modes**: Notes dynamically adapt layout, spacing, audio buttons, and visual cues for **ASD, Down Syndrome, ADHD, Dyslexia, Intellectual Disability, Speech & Language Disorders, and Dyscalculia** (plus Standard).
- **Daily Class Scheduler**: Easy **Day View / Full Week** planner with Mon–Sat tabs, quick time-slot presets (`09:00 – 09:45` to `01:45 – 02:30`), Edit/Delete, and direct Notes & Quiz links.
- **276 Validated Quiz Bank Questions**: 23 notes-aligned exam questions per core unit across all 12 units (plus interactive classroom quizzes and team games).
- **20-Question Shuffled Multi-Topic Mock Tests**: Accessible directly from the **Home page** and **Exam Prep** for all 6 NIOS subjects; dynamically picks 20 questions across topics and shuffles both question and option order every attempt.
- **Whole-Page Translation & Multilingual Audio**: 6 UI translation languages (EN/KN/HI/TA/TE/ML) + 3 Read Aloud voice languages (EN/KN/HI).
- **Popup-Free Printing & Offline PWA**: In-page print sheets, installable offline (`sjss-nios-v10`), and hardened HTTP security headers (`vercel.json`).

---

## Project Structure

```text
├── api/
│   ├── translate.js          # Serverless translation endpoint (MyMemory + Google fallback)
│   └── tts.js                # Serverless TTS audio streaming endpoint (Kannada / Hindi)
├── docs/
│   └── PROJECT_SPECIFICATION.md
├── src/
│   ├── assets/
│   │   └── school-icon.svg   # School emblem icon
│   ├── css/
│   │   └── style.css         # Theme system, animations, accessibility & print styles
│   ├── data/
│   │   ├── curriculumData.js # NIOS interactive quizzes & team games
│   │   ├── niosData.js       # 7 learning profiles, NIOS subjects, 93 chapters & 6 mock tests
│   │   ├── quizBanks.js      # 23 validated questions per core unit (276 total questions)
│   │   └── syllabusContent.js # 1-to-1 chapter-aligned 93 Study Notes
│   └── js/
│       ├── app.js            # Core controller, module router & speech engine
│       ├── modules.js        # Renderers & handlers (Home, Portions, Schedule, Notes, Homework, Mock Tests, Students)
│       ├── pdfStore.js       # IndexedDB binary storage for uploaded PDF notes & homework attachments
│       ├── soundEngine.js    # Web Audio harmonic feedback synthesizer
│       ├── store.js          # localStorage persistence, JSON export/import & reset
│       └── translator.js     # Whole-page multilingual translator (EN/KN/HI/TA/TE/ML)
├── index.html                # Student-friendly responsive app shell
├── manifest.json             # PWA web app manifest
├── sw.js                     # Network-first offline service worker (sjss-nios-v10)
└── vercel.json               # Deployment & HTTP security headers
```

---

## Running Locally

```bash
npx serve .
# or
python -m http.server 8000
```

---

<p align="center">
  <strong>Sri Jnanakshi Shubhodaya School</strong> — NIOS Inclusive Learning Hub
</p>
