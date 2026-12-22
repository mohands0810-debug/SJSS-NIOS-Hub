/**
 * Sri Jnanakshi Shubhodaya School — Whole-Page Multilingual Translator
 * Instant built-in UI dictionary (Kannada & Hindi) + live cached translation
 * for Kannada (kn), Hindi (hi), Tamil (ta), Telugu (te), and Malayalam (ml).
 * Preserves original English text via WeakMap for lossless switching back.
 */

export const UI_LANGUAGES = [
  { code: 'en', label: 'EN', fullName: 'English' },
  { code: 'kn', label: 'ಕನ್ನಡ', fullName: 'ಕನ್ನಡ (Kannada)' },
  { code: 'hi', label: 'हिन्दी', fullName: 'हिन्दी (Hindi)' },
  { code: 'ta', label: 'தமிழ்', fullName: 'தமிழ் (Tamil)' },
  { code: 'te', label: 'తెలుగు', fullName: 'తెలుగు (Telugu)' },
  { code: 'ml', label: 'മലയാളം', fullName: 'മലയാളം (Malayalam)' }
];

const CACHE_KEY = 'sjss_ui_tr_v1';
const LANG_KEY = 'sjss_ui_lang';

const UI_DICT = {
  kn: {
    'Home': 'ಮುಖಪುಟ',
    'Portions': 'ಪಠ್ಯಕ್ರಮ',
    'Schedule': 'ವೇಳಾಪಟ್ಟಿ',
    'Notes': 'ಟಿಪ್ಪಣಿಗಳು',
    'Videos': 'ವೀಡಿಯೊಗಳು',
    'Quizzes': 'ರಸಪ್ರಶ್ನೆ',
    'Students': 'ವಿದ್ಯಾರ್ಥಿಗಳು',
    'Exam Prep': 'ಪರೀಕ್ಷೆ',
    'Teacher': 'ಶಿಕ್ಷಕರು',
    'Read Aloud': 'ಓದು',
    'Dyslexia': 'ಡಿಸ್ಲೆಕ್ಸಿಯಾ',
    'Dark': 'ಕಪ್ಪು',
    'Light': 'ಬೆಳಕು',
    'Projector': 'ಪ್ರೊಜೆಕ್ಟರ್',
    'Academic Portions': 'ಶೈಕ್ಷಣಿಕ ಪಠ್ಯಕ್ರಮ',
    'Class Schedules': 'ತರಗತಿ ವೇಳಾಪಟ್ಟಿ',
    'Topic-wise Notes': 'ವಿಷಯವಾರು ಟಿಪ್ಪಣಿಗಳು',
    'Educational Videos': 'ಶೈಕ್ಷಣಿಕ ವೀಡಿಯೊಗಳು',
    'Interactive Quizzes': 'ಸಂವಾದಾತ್ಮಕ ರಸಪ್ರಶ್ನೆ',
    'Student Details': 'ವಿದ್ಯಾರ್ಥಿ ವಿವರಗಳು',
    'Examination Prep': 'ಪರೀಕ್ಷಾ ಸಿದ್ಧತೆ',
    'Teacher Dashboard': 'ಶಿಕ್ಷಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    'Platform Modules': 'ವೇದಿಕೆ ವಿಭಾಗಗಳು',
    'NIOS Subjects Offered': 'ಎನ್‌ಐಒಎಸ್ ವಿಷಯಗಳು',
    'School Notices': 'ಶಾಲಾ ಸೂಚನೆಗಳು',
    'Explore Syllabus': 'ಪಠ್ಯಕ್ರಮ ನೋಡಿ',
    'Start Interactive Quiz': 'ರಸಪ್ರಶ್ನೆ ಆರಂಭಿಸಿ',
    'Print': 'ಮುದ್ರಿಸು',
    'Print Paper': 'ಪ್ರಶ್ನೆಪತ್ರಿಕೆ ಮುದ್ರಿಸು',
    'Print Worksheet': 'ವರ್ಕ್‌ಶೀಟ್ ಮುದ್ರಿಸು',
    'Interactive': 'ಸಂವಾದಾತ್ಮಕ',
    'Task': 'ಕಾರ್ಯ',
    'Classroom': 'ತರಗತಿ',
    'Game': 'ಆಟ',
    'Concept': 'ಪರಿಕಲ್ಪನೆ',
    'Clip': 'ಕ್ಲಿಪ್',
    'The Pathway to Knowledge • NIOS Hub': 'ಎನ್‌ಐಒಎಸ್ ವಿದ್ಯಾರ್ಥಿ ಕಲಿಕಾ ಕೇಂದ್ರ',
    'Sri Jnanakshi Shubhodaya School': 'ಶ್ರೀ ಜ್ಞಾನಾಕ್ಷಿ ಶುಭೋದಯ ಶಾಲೆ',
    'NIOS (Open Schooling)': 'ಎನ್‌ಐಒಎಸ್ (ಮುಕ್ತ ಶಿಕ್ಷಣ)',
    'English (NIOS 202)': 'ಇಂಗ್ಲಿಷ್ (NIOS 202)',
    'Mathematics (NIOS 211)': 'ಗಣಿತ (NIOS 211)',
    'Kannada (NIOS 208)': 'ಕನ್ನಡ (NIOS 208)',
    'Carnatic Music (NIOS 243)': 'ಕರ್ನಾಟಕ ಸಂಗೀತ (NIOS 243)',
    'Data Entry Operations (NIOS 229)': 'ಡೇಟಾ ಎಂಟ್ರಿ ಕಾರ್ಯಾಚರಣೆಗಳು (NIOS 229)',
    'Vocational Training (NIOS 632)': 'ವೃತ್ತಿಪರ ತರಬೇತಿ (NIOS 632)',
    'All Subjects': 'ಎಲ್ಲಾ ವಿಷಯಗಳು',
    'All Status': 'ಎಲ್ಲಾ ಸ್ಥಿತಿ',
    'Saved': 'ಉಳಿಸಿದವು',
    'Reset': 'ಮರುಹೊಂದಿಸಿ',
    'Cancel': 'ರದ್ದುಮಾಡು',
    'Close': 'ಮುಚ್ಚಿ',
    'Edit': 'ತಿದ್ದುಪಡಿ',
    'Delete': 'ಅಳಿಸು',
    'Prev': 'ಹಿಂದಿನದು',
    'Next': 'ಮುಂದಿನದು',
    'Add Student': 'ವಿದ್ಯಾರ್ಥಿ ಸೇರಿಸಿ',
    'Add First Student': 'ಮೊದಲ ವಿದ್ಯಾರ್ಥಿ ಸೇರಿಸಿ',
    'Save Student': 'ವಿದ್ಯಾರ್ಥಿ ಉಳಿಸಿ',
    'View Profile': 'ಪ್ರೊಫೈಲ್ ನೋಡಿ',
    'Start Mock Test': 'ಅಣಕು ಪರೀಕ್ಷೆ ಆರಂಭಿಸಿ',
    'Submit & Grade Test': 'ಸಲ್ಲಿಸಿ ಮತ್ತು ಅಂಕ ನೋಡಿ',
    'Retake Test': 'ಮತ್ತೆ ಬರೆಯಿರಿ',
    'Finish Review': 'ಮುಕ್ತಾಯ',
    'Play Clip': 'ಕ್ಲಿಪ್ ಪ್ಲೇ ಮಾಡಿ',
    'Watch Online': 'ಆನ್‌ಲೈನ್ ನೋಡಿ',
    'Status': 'ಸ್ಥಿತಿ',
    'Pending': 'ಬಾಕಿ',
    'In Progress': 'ನಡೆಯುತ್ತಿದೆ',
    'Completed': 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    'All Status': 'ಎಲ್ಲಾ ಸ್ಥಿತಿ',
    'Total Students': 'ಒಟ್ಟು ವಿದ್ಯಾರ್ಥಿಗಳು',
    'Avg Attendance': 'ಸರಾಸರಿ ಹಾಜರಾತಿ',
    'Avg Quiz Score': 'ಸರಾಸರಿ ಅಂಕ',
    'Syllabus Done': 'ಪೂರ್ಣ ಪಠ್ಯಕ್ರಮ',
    'Study Notes': 'ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿಗಳು',
    'Mock Tests': 'ಅಣಕು ಪರೀಕ್ಷೆಗಳು',
    'NIOS Inclusive Digital Learning Hub': 'ಎನ್‌ಐಒಎಸ್ ಒಳಗೊಳ್ಳುವ ಡಿಜಿಟಲ್ ಕಲಿಕಾ ವೇದಿಕೆ',
    'Academic Portions & Syllabus': 'ಶೈಕ್ಷಣಿಕ ಪಠ್ಯಕ್ರಮ ಮತ್ತು ಅಧ್ಯಾಯಗಳು',
    'Class Schedules & Timetable': 'ತರಗತಿ ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ಸಮಯ',
    'Topic-wise Study Notes': 'ವಿಷಯವಾರು ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿಗಳು',
    'Educational Videos & Visual Clips': 'ಶೈಕ್ಷಣಿಕ ವೀಡಿಯೊಗಳು ಮತ್ತು ದೃಶ್ಯ ಕ್ಲಿಪ್‌ಗಳು',
    'Student Details & Academic Records': 'ವಿದ್ಯಾರ್ಥಿ ವಿವರಗಳು ಮತ್ತು ಶೈಕ್ಷಣಿಕ ದಾಖಲೆಗಳು',
    'Examination Preparation & Mock Tests': 'ಪರೀಕ್ಷಾ ಸಿದ್ಧತೆ ಮತ್ತು ಅಣಕು ಪರೀಕ್ಷೆಗಳು',
    'Teacher Management Dashboard': 'ಶಿಕ್ಷಕರ ನಿರ್ವಹಣಾ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್'
  },
  hi: {
    'Home': 'होम',
    'Portions': 'पाठ्यक्रम',
    'Schedule': 'समय-सारणी',
    'Notes': 'नोट्स',
    'Videos': 'वीडियो',
    'Quizzes': 'क्विज़',
    'Students': 'छात्र',
    'Exam Prep': 'परीक्षा तैयारी',
    'Teacher': 'शिक्षक',
    'Read Aloud': 'सुनें',
    'Dyslexia': 'डिस्लेक्सिया',
    'Dark': 'डार्क',
    'Light': 'लाइट',
    'Projector': 'प्रोजेक्टर',
    'Academic Portions': 'शैक्षणिक पाठ्यक्रम',
    'Class Schedules': 'कक्षा समय-सारणी',
    'Topic-wise Notes': 'विषयवार नोट्स',
    'Educational Videos': 'शैक्षणिक वीडियो',
    'Interactive Quizzes': 'इंटरैक्टिव क्विज़',
    'Student Details': 'छात्र विवरण',
    'Examination Prep': 'परीक्षा तैयारी',
    'Teacher Dashboard': 'शिक्षक डैशबोर्ड',
    'Platform Modules': 'प्लेटफ़ॉर्म मॉड्यूल',
    'NIOS Subjects Offered': 'एनआईओएस विषय',
    'School Notices': 'स्कूल सूचनाएँ',
    'Explore Syllabus': 'पाठ्यक्रम देखें',
    'Start Interactive Quiz': 'क्विज़ शुरू करें',
    'Print': 'प्रिंट',
    'Print Paper': 'पेपर प्रिंट करें',
    'Print Worksheet': 'वर्कशीट प्रिंट करें',
    'Interactive': 'इंटरैक्टिव',
    'Task': 'कार्य',
    'Classroom': 'कक्षा',
    'Game': 'खेल',
    'Concept': 'अवधारणा',
    'Clip': 'क्लिप',
    'The Pathway to Knowledge • NIOS Hub': 'एनआईओएस छात्र लर्निंग हब',
    'Sri Jnanakshi Shubhodaya School': 'श्री ज्ञानाक्षी शुभोदय स्कूल',
    'NIOS (Open Schooling)': 'एनआईओएस (मुक्त विद्यालय)',
    'English (NIOS 202)': 'अंग्रेज़ी (NIOS 202)',
    'Mathematics (NIOS 211)': 'गणित (NIOS 211)',
    'Kannada (NIOS 208)': 'कन्नड़ (NIOS 208)',
    'Carnatic Music (NIOS 243)': 'कर्नाटक संगीत (NIOS 243)',
    'Data Entry Operations (NIOS 229)': 'डेटा एंट्री ऑपरेशन (NIOS 229)',
    'Vocational Training (NIOS 632)': 'व्यावसायिक प्रशिक्षण (NIOS 632)',
    'All Subjects': 'सभी विषय',
    'All Status': 'सभी स्थिति',
    'Saved': 'सहेजे गए',
    'Reset': 'रीसेट',
    'Cancel': 'रद्द करें',
    'Close': 'बंद करें',
    'Edit': 'संपादित करें',
    'Delete': 'हटाएँ',
    'Prev': 'पिछला',
    'Next': 'अगला',
    'Add Student': 'छात्र जोड़ें',
    'Add First Student': 'पहला छात्र जोड़ें',
    'Save Student': 'छात्र सहेजें',
    'View Profile': 'प्रोफ़ाइल देखें',
    'Start Mock Test': 'मॉक टेस्ट शुरू करें',
    'Submit & Grade Test': 'सबमिट करें',
    'Retake Test': 'फिर से दें',
    'Finish Review': 'समाप्त',
    'Play Clip': 'क्लिप चलाएँ',
    'Watch Online': 'ऑनलाइन देखें',
    'Status': 'स्थिति',
    'Pending': 'लंबित',
    'In Progress': 'जारी',
    'Completed': 'पूर्ण',
    'All Status': 'सभी स्थिति',
    'Total Students': 'कुल छात्र',
    'Avg Attendance': 'औसत उपस्थिति',
    'Avg Quiz Score': 'औसत स्कोर',
    'Syllabus Done': 'पूर्ण पाठ्यक्रम',
    'Study Notes': 'अध्ययन नोट्स',
    'Mock Tests': 'मॉक टेस्ट',
    'NIOS Inclusive Digital Learning Hub': 'एनआईओएस समावेशी डिजिटल लर्निंग हब',
    'Academic Portions & Syllabus': 'शैक्षणिक पाठ्यक्रम और अध्याय',
    'Class Schedules & Timetable': 'कक्षा समय-सारणी',
    'Topic-wise Study Notes': 'विषयवार अध्ययन नोट्स',
    'Educational Videos & Visual Clips': 'शैक्षणिक वीडियो और विज़ुअल क्लिप',
    'Student Details & Academic Records': 'छात्र विवरण और शैक्षणिक रिकॉर्ड',
    'Examination Preparation & Mock Tests': 'परीक्षा तैयारी और मॉक टेस्ट',
    'Teacher Management Dashboard': 'शिक्षक प्रबंधन डैशबोर्ड'
  }
};

const originalTextMap = new WeakMap();
const originalAttrMap = new WeakMap();
const originalOptMap = new WeakMap();
const cache = new Map();
let currentLang = localStorage.getItem(LANG_KEY) || 'en';
let observer = null;
let observeTimer = null;
let activeJobId = 0;

function showTrStatus(msg) {
  let el = document.getElementById('vmTrBadge');
  if (!msg) {
    if (el) el.classList.add('hidden');
    return;
  }
  if (!el) {
    el = document.createElement('div');
    el.id = 'vmTrBadge';
    el.setAttribute('data-no-translate', 'true');
    el.className = 'fixed bottom-4 left-4 z-[120] btn-primary px-3 py-1.5 rounded-lg text-[11px] font-semibold shadow-lg pointer-events-none';
    document.body.appendChild(el);
  }
  el.innerText = msg;
  el.classList.remove('hidden');
}

try {
  const saved = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
  Object.entries(saved).forEach(([k, v]) => cache.set(k, v));
} catch (_) {}

function saveCache() {
  try {
    const obj = {};
    Array.from(cache.entries()).slice(-350).forEach(([k, v]) => { obj[k] = v; });
    localStorage.setItem(CACHE_KEY, JSON.stringify(obj));
  } catch (_) {}
}

export function getUiLanguage() {
  return currentLang;
}

function isHiddenByAncestor(el) {
  if (!el) return true;
  if (el.closest('.hidden, [aria-hidden="true"], #printSheet')) return true;
  return false;
}

function shouldSkipNode(node) {
  if (!node || !node.parentElement) return true;
  const parent = node.parentElement;
  const tag = parent.tagName;
  if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'SELECT', 'OPTION', 'TEXTAREA', 'INPUT', 'CODE', 'PRE'].includes(tag)) {
    return true;
  }
  if (parent.closest('[data-no-translate], #selVoice, #selUiLang, #landingSplash')) {
    return true;
  }
  if (isHiddenByAncestor(parent)) {
    return true;
  }
  const raw = originalTextMap.get(node) ?? node.nodeValue;
  const trimmed = (raw || '').trim();
  if (!trimmed || trimmed.length < 2) return true;
  // Skip pure numbers, punctuation, symbols, time ranges
  if (!/[A-Za-z]/.test(trimmed)) return true;
  return false;
}

function collectPlaceholderElements(root) {
  const els = [];
  root.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
    if (isHiddenByAncestor(el) || el.closest('[data-no-translate]')) return;
    if (!originalAttrMap.has(el)) {
      originalAttrMap.set(el, el.getAttribute('placeholder'));
    }
    const orig = originalAttrMap.get(el);
    if (orig && /[A-Za-z]/.test(orig)) els.push(el);
  });
  return els;
}

function collectTextNodes(root) {
  const nodes = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!shouldSkipNode(node)) {
      nodes.push(node);
    }
  }
  return nodes;
}

function collectSelectOptions(root) {
  const opts = [];
  root.querySelectorAll('select').forEach(sel => {
    if (sel.id === 'selVoice' || sel.id === 'selUiLang' || sel.closest('[data-no-translate]')) return;
    if (isHiddenByAncestor(sel)) return;
    sel.querySelectorAll('option').forEach(opt => {
      if (!originalOptMap.has(opt)) {
        originalOptMap.set(opt, opt.textContent);
      }
      const orig = originalOptMap.get(opt);
      if (orig && /[A-Za-z]/.test(orig)) opts.push(opt);
    });
  });
  return opts;
}

function cleanTranslatedText(str) {
  return String(str || '').replace(/<\/?g[^>]*>/gi, '').replace(/\s+/g, ' ').trim();
}

async function fetchTranslation(text, targetLang) {
  const key = `${targetLang}::${text}`;
  if (cache.has(key)) return cleanTranslatedText(cache.get(key));

  // Instant local dictionary check
  const dictHit = UI_DICT[targetLang]?.[text];
  if (dictHit) {
    cache.set(key, dictHit);
    return dictHit;
  }

  // 1. Server-side cached /api/translate
  try {
    const res = await fetch(`/api/translate?tl=${encodeURIComponent(targetLang)}&q=${encodeURIComponent(text.slice(0, 460))}`);
    if (res.ok) {
      const data = await res.json();
      const out = (data && data.translated) ? cleanTranslatedText(data.translated) : '';
      if (out && out.toLowerCase() !== text.toLowerCase()) {
        cache.set(key, out);
        return out;
      }
    }
  } catch (_) {}

  // 2. Direct browser fallback to MyMemory
  try {
    const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.slice(0, 460))}&langpair=en|${encodeURIComponent(targetLang)}`);
    if (r.ok) {
      const d = await r.json();
      const out = cleanTranslatedText(d?.responseData?.translatedText || '');
      if (out && out.toLowerCase() !== text.toLowerCase()) {
        cache.set(key, out);
        return out;
      }
    }
  } catch (_) {}

  return text;
}

function applyDictionaryImmediately(nodes, targetLang) {
  const dict = UI_DICT[targetLang];
  if (!dict) return;
  for (const node of nodes) {
    const orig = originalTextMap.get(node) ?? node.nodeValue;
    if (!originalTextMap.has(node)) originalTextMap.set(node, orig);
    const trimmed = orig.trim();
    const hit = dict[trimmed] || cache.get(`${targetLang}::${trimmed}`);
    if (hit) {
      const lead = orig.match(/^\s*/)[0];
      const trail = orig.match(/\s*$/)[0];
      node.nodeValue = `${lead}${cleanTranslatedText(hit)}${trail}`;
    }
  }
}

export async function translatePage(targetLang, { force = false } = {}) {
  const jobId = ++activeJobId;
  currentLang = targetLang || 'en';
  localStorage.setItem(LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;

  const sel = document.getElementById('selUiLang');
  if (sel && sel.value !== currentLang) sel.value = currentLang;

  // Pause observer while mutating text nodes
  if (observer) observer.disconnect();

  try {
    // When switching back to English, restore ALL nodes (including hidden views!)
    if (currentLang === 'en') {
      showTrStatus('');
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        if (originalTextMap.has(n)) {
          n.nodeValue = originalTextMap.get(n);
        }
      }
      document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
        if (originalAttrMap.has(el)) el.setAttribute('placeholder', originalAttrMap.get(el));
      });
      document.querySelectorAll('select option').forEach(opt => {
        if (originalOptMap.has(opt)) opt.textContent = originalOptMap.get(opt);
      });
      return;
    }

    const nodes = collectTextNodes(document.body);
    const placeholderEls = collectPlaceholderElements(document.body);
    const selectOpts = collectSelectOptions(document.body);

    // Record original English text for every visible node first
    for (const node of nodes) {
      if (!originalTextMap.has(node)) {
        originalTextMap.set(node, node.nodeValue);
      }
    }

    // Pass 1: Instant 0ms dictionary + cache translation on visible nodes, placeholders & dropdown options
    applyDictionaryImmediately(nodes, currentLang);
    for (const el of placeholderEls) {
      const orig = originalAttrMap.get(el).trim();
      const hit = UI_DICT[currentLang]?.[orig] || cache.get(`${currentLang}::${orig}`);
      if (hit) el.setAttribute('placeholder', cleanTranslatedText(hit));
    }
    for (const opt of selectOpts) {
      const orig = originalOptMap.get(opt).trim();
      const hit = UI_DICT[currentLang]?.[orig] || cache.get(`${currentLang}::${orig}`);
      if (hit) opt.textContent = cleanTranslatedText(hit);
    }

    // Pass 2: Gather ALL uncached visible strings on THIS page (no hidden-view starvation!)
    const toFetch = [];
    const seen = new Set();
    for (const node of nodes) {
      const orig = originalTextMap.get(node) || '';
      const trimmed = orig.trim();
      if (!trimmed) continue;
      if (UI_DICT[currentLang]?.[trimmed]) continue;
      if (!force && cache.has(`${currentLang}::${trimmed}`)) continue;
      if (!seen.has(trimmed)) {
        seen.add(trimmed);
        toFetch.push(trimmed);
      }
    }
    for (const el of placeholderEls) {
      const orig = originalAttrMap.get(el).trim();
      if (orig && !UI_DICT[currentLang]?.[orig] && (force || !cache.has(`${currentLang}::${orig}`)) && !seen.has(orig)) {
        seen.add(orig);
        toFetch.push(orig);
      }
    }
    for (const opt of selectOpts) {
      const orig = originalOptMap.get(opt).trim();
      if (orig && !UI_DICT[currentLang]?.[orig] && (force || !cache.has(`${currentLang}::${orig}`)) && !seen.has(orig)) {
        seen.add(orig);
        toFetch.push(orig);
      }
    }

    if (toFetch.length === 0) {
      showTrStatus('');
      return;
    }

    const langObj = UI_LANGUAGES.find(l => l.code === currentLang);
    showTrStatus(`Translating → ${langObj ? langObj.label : currentLang}...`);

    const queue = toFetch.slice(0, 250);
    const concurrency = 6;
    for (let i = 0; i < queue.length; i += concurrency) {
      if (jobId !== activeJobId) return;
      const chunk = queue.slice(i, i + concurrency);
      await Promise.all(chunk.map(txt => fetchTranslation(txt, currentLang)));
      if (jobId !== activeJobId) return;
      applyDictionaryImmediately(nodes, currentLang);
      for (const el of placeholderEls) {
        const orig = originalAttrMap.get(el).trim();
        const hit = UI_DICT[currentLang]?.[orig] || cache.get(`${currentLang}::${orig}`);
        if (hit) el.setAttribute('placeholder', cleanTranslatedText(hit));
      }
      for (const opt of selectOpts) {
        const orig = originalOptMap.get(opt).trim();
        const hit = UI_DICT[currentLang]?.[orig] || cache.get(`${currentLang}::${orig}`);
        if (hit) opt.textContent = cleanTranslatedText(hit);
      }
    }

    saveCache();
    showTrStatus('');
  } finally {
    startObserver();
  }
}

function startObserver() {
  if (!observer) {
    observer = new MutationObserver(() => {
      if (currentLang === 'en') return;
      clearTimeout(observeTimer);
      observeTimer = setTimeout(() => {
        translatePage(currentLang);
      }, 180);
    });
  }
  observer.observe(document.body, { childList: true, subtree: true });
}

export function initTranslator() {
  const sel = document.getElementById('selUiLang');
  if (sel) {
    sel.innerHTML = UI_LANGUAGES.map(l =>
      `<option value="${l.code}">${l.fullName}</option>`
    ).join('');
    sel.value = currentLang;
    sel.onchange = (e) => {
      translatePage(e.target.value);
    };
  }

  if (currentLang !== 'en') {
    setTimeout(() => translatePage(currentLang), 250);
  }
  startObserver();
}
