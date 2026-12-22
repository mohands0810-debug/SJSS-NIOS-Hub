<h1 align="center">Sri Jnanakshi Shubhodaya School</h1>
<p align="center"><strong>Class 10 • NIOS Inclusive Digital Learning Hub</strong></p>
<p align="center">
  Simple, student-friendly digital learning platform built on the <strong>NIOS (National Institute of Open Schooling)</strong> framework.
</p>

<p align="center">
  <a href="https://sri-jnanakshi-shubhodaya-school.vercel.app/" target="_blank"><img src="https://img.shields.io/badge/Live%20Website-sri--jnanakshi--shubhodaya--school.vercel.app-0f172a?style=flat-square&logo=vercel" alt="Live Website" /></a>
  <img src="https://img.shields.io/badge/Curriculum-NIOS%20Only-0f172a?style=flat-square" alt="NIOS Curriculum" />
  <img src="https://img.shields.io/badge/Support%20Profiles-8%20Conditions-334155?style=flat-square" alt="8 Inclusive Learning Profiles" />
  <img src="https://img.shields.io/badge/Languages-English%20%7C%20%E0%B2%95%E0%B2%A8%E0%B3%8D%E0%B2%A8%E0%B2%A1%20%7C%20%E0%A4%B9%E0%A4%BF%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%80-334155?style=flat-square" alt="Multilingual" />
  <img src="https://img.shields.io/badge/PWA-Offline%20Ready-15803d?style=flat-square" alt="PWA Ready" />
  <img src="https://img.shields.io/badge/Privacy-No%20Fake%20Data-475569?style=flat-square" alt="No Fake Data" />
</p>

<p align="center">
  🌐 <strong>Live Website:</strong> <a href="https://sri-jnanakshi-shubhodaya-school.vercel.app/">https://sri-jnanakshi-shubhodaya-school.vercel.app/</a>
</p>

---

## Overview

A calm, student-friendly digital learning hub for **Sri Jnanakshi Shubhodaya School** organizing academic syllabus portions, timetables, condition-adapted study notes, visual videos, interactive quizzes, student records, exam preparation, and teacher management.

Starts completely clean with **no preloaded fake personal records** — student details, class timetables, and school notices stay empty until teachers add real data.

---

## Inclusive Learning Support Profiles (8 Conditions)

Study notes and interactive lessons adapt cleanly to each learner's preferred style:

| Condition | Recommended Learning Approach |
| :--- | :--- |
| **Autism Spectrum Disorder (ASD)** | Visual notes, picture cards, predictable routines, simple instructions |
| **Down Syndrome** | Large pictures, repetition, hands-on activities, simple step-by-step sentences |
| **ADHD** | Short bite-sized notes, clear visual highlights, activities & quizzes |
| **Dyslexia** | Audio-supported reading notes, phonics cues, larger spacing, multisensory aids |
| **Intellectual Disability (ID)** | Very simple language, repetition, practical real-life examples |
| **Cerebral Palsy (CP)** | Accessible digital notes, audio lessons, assistive communication support |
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
- **93 Study Notes & 93 Video Lessons**: 1-to-1 synced with every syllabus chapter, plus **252 validated interactive quiz questions** (20 per core unit).
- **8 Disorder-Adaptive Note Modes**: Notes dynamically transform content, spacing, audio buttons, and visual cues for **ASD, Down Syndrome, ADHD, Dyslexia, Intellectual Disability, Cerebral Palsy, Speech & Language Disorders, and Dyscalculia**.
- **Whole-Page Translation & Multilingual Audio**: English, Kannada (`ಕನ್ನಡ`), Hindi (`हिन्दी`), Tamil, Telugu, and Malayalam UI translation + Kannada/Hindi/English Read Aloud.
- **Popup-Free Printing**: In-page print sheets for Study Notes, Worksheets, Timetables, and Exam Papers.
- **Offline PWA & Security**: Installable offline (`sjss-nios-v7`), network-first service worker for same-origin assets, hardened with HTTP security headers (`vercel.json`), XSS escaping, and URL validation.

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
│   │   ├── curriculumData.js # NIOS interactive quizzes, team games & concept clips
│   │   ├── niosData.js       # 8 learning profiles, NIOS subjects, 93 chapters & mock tests
│   │   ├── quizBanks.js      # 20 validated questions per core unit (252 total questions)
│   │   └── syllabusContent.js # 1-to-1 chapter-aligned 93 Study Notes & 93 Video Lessons
│   └── js/
│       ├── app.js            # Core controller, module router, speech engine & clip player
│       ├── modules.js        # Renderers & CRUD handlers for all modules
│       ├── soundEngine.js    # Web Audio harmonic feedback synthesizer
│       ├── store.js          # localStorage persistence, JSON export/import & reset
│       └── translator.js     # Whole-page multilingual translator (EN/KN/HI/TA/TE/ML)
├── index.html                # Student-friendly responsive app shell
├── manifest.json             # PWA web app manifest
├── sw.js                     # Network-first offline service worker (sjss-nios-v7)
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
