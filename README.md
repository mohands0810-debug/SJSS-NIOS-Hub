<p align="center">
  <img src="src/assets/logo.jpg" alt="Vidya Marga Logo" width="180" />
</p>

<h1 align="center">Vidya Marga (ವಿದ್ಯಾ ಮಾರ್ಗ)</h1>
<p align="center"><strong>The Pathway to Knowledge — NIOS Inclusive Digital Learning Hub</strong></p>
<p align="center">
  Designed for <strong>Sri Jnanakshi Shubhodaya School</strong> • Built on the <strong>NIOS (National Institute of Open Schooling)</strong> Framework
</p>

<p align="center">
  <a href="https://vidya-marga.vercel.app/" target="_blank"><img src="https://img.shields.io/badge/Live%20Demo-vidya--marga.vercel.app-0f172a?style=flat-square&logo=vercel" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/Curriculum-NIOS%20Only-0f172a?style=flat-square" alt="NIOS Curriculum" />
  <img src="https://img.shields.io/badge/Languages-English%20%7C%20%E0%B2%95%E0%B2%A8%E0%B3%8D%E0%B2%A8%E0%B2%A1%20%7C%20%E0%A4%B9%E0%A4%BF%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%80-334155?style=flat-square" alt="Multilingual" />
  <img src="https://img.shields.io/badge/PWA-Offline%20Ready-15803d?style=flat-square" alt="PWA Ready" />
  <img src="https://img.shields.io/badge/Privacy-No%20Fake%20Data-475569?style=flat-square" alt="No Fake Data" />
</p>

<p align="center">
  🌐 <strong>Live Website:</strong> <a href="https://vidya-marga.vercel.app/">https://vidya-marga.vercel.app/</a>
</p>

---

## Overview

**Vidya Marga** is an accessible, teacher-led digital learning platform that organizes academic resources, schedules, study notes, videos, interactive quizzes, student records, exam preparation, and teacher management in one calm, distraction-free interface.

Built strictly for **NIOS** subjects with **no preloaded fake personal records** — student details, class timetables, and school notices start clean so schools can enter real data safely and back it up locally via JSON.

---

## NIOS Subjects Covered

| Code | Subject | Focus Areas |
| :--- | :--- | :--- |
| **NIOS 202** | **English** | Reading comprehension, grammar & tenses, formal writing, spoken communication |
| **NIOS 243** | **Carnatic Music** | Sapta swaras, Adi & Rupaka talas, Sarali varisai, Mayamalavagowla, geethams |
| **NIOS 229** | **Data Entry Operations** | Computer basics, MS Word shortcuts, Excel formulas (`=SUM()`), cyber safety |
| **NIOS 632** | **Vocational Training** | Tailoring safety, bakery hygiene, organic kitchen gardening, office etiquette |
| **NIOS 211** | **Mathematics** | Visual addition, everyday coin counting, 2D shapes, patterns |
| **NIOS 208** | **Kannada (ಕನ್ನಡ)** | ಸ್ವರಗಳು (ಅ–ಈ), ಅಂಕಿಗಳು (೧–೫), ಸರಳ ಪದಗಳು |

---

## 8 Core Platform Modules

1. **Academic Portions** — Subject-wise NIOS syllabus units with status tracking (`Pending` → `In Progress` → `Completed`), progress bars, and direct links to Notes & Quizzes.
2. **Class Schedules** — Weekly timetable (Mon–Sat) with Today highlight, day/subject filters, and print support.
3. **Topic-wise Notes** — Clean, readable study guides with search, bookmarking, **Read Aloud**, and single-note printing.
4. **Educational Videos** — Curated lesson cards with built-in narrated **Concept Clips** (closed captions + visual steps) and external lesson links.
5. **Interactive Quizzes** — Multi-question tasks, tap-to-count tokens, **Classroom Team Game**, custom activity builder, and synchronized Concept Clips.
6. **Student Details** — Privacy-first learner directory (Cards & Table views), attendance & quiz tracking, support accommodations, and Add/Edit profile modals. Starts empty until real records are added.
7. **Examination Preparation** — NIOS practice question papers, timed interactive mock tests, instant grading, answer key explanations, attempt history, and printable papers.
8. **Teacher Dashboard** — Persistent local management console for Portions, Schedules, Notes, Videos, Students, and Notices, plus **JSON Backup Export/Import** and **Reset Defaults**.

---

## Accessibility & Inclusive Design

- **Multilingual Narration**: Read Aloud in **English**, **ಕನ್ನಡ (Kannada)**, and **हिन्दी (Hindi)** using native voices and the `/api/tts` streaming endpoint.
- **Dyslexia-Friendly Mode**: One-click increased letter spacing, word spacing, and comfortable line height.
- **Light & Dark Monochrome Themes**: High-contrast, low-clutter interface calibrated for sensory comfort.
- **Projector Fullscreen Mode**: Hides teacher chrome for clear whole-class projection.
- **Soft Web Audio Feedback**: Toggleable gentle harmonic chimes (no harsh sounds).
- **Offline PWA Support**: Installable web app with service worker asset caching (`vidya-marga-v1`).
- **Reduced Motion**: Respects `prefers-reduced-motion` OS settings.

---

## Project Structure

```text
├── api/
│   └── tts.js                # Serverless TTS audio streaming endpoint (Kannada / Hindi)
├── docs/
│   └── PROJECT_SPECIFICATION.md
├── src/
│   ├── assets/
│   │   └── logo.jpg          # Vidya Marga official emblem
│   ├── css/
│   │   └── style.css         # Theme system, animations, accessibility & print styles
│   ├── data/
│   │   ├── curriculumData.js # NIOS interactive quizzes, team games & concept clips
│   │   └── niosData.js       # NIOS subjects, syllabus units, notes, videos & mock tests
│   └── js/
│       ├── app.js            # Core controller, module router, speech engine & clip player
│       ├── modules.js        # Renderers & CRUD handlers for all 8 platform modules
│       ├── soundEngine.js    # Web Audio harmonic feedback synthesizer
│       └── store.js          # localStorage persistence, JSON export/import & reset
├── index.html                # Responsive application shell
├── manifest.json             # PWA web app manifest
├── sw.js                     # Offline service worker cache
└── vercel.json               # Deployment configuration
```

---

## Running Locally

Because **Vidya Marga** uses native ES6 modules, serve it over a local HTTP server:

```bash
# Using Node
npx serve .

# Or using Python
python -m http.server 8000
```

Then open `http://localhost:8000` (or the printed port) in your browser.

---

## Deployment

Deploy directly to **Vercel** (zero build step required). The `/api/tts.js` serverless function is automatically detected and deployed for natural Kannada and Hindi speech streaming.

---

<p align="center">
  <strong>Vidya Marga (ವಿದ್ಯಾ ಮಾರ್ಗ)</strong> — The Pathway to Knowledge
</p>
