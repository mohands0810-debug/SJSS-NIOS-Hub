/**
 * Sri Jnanakshi Shubhodaya School — NIOS Digital Learning Hub Renderer
 */
import { SCHOOL_INFO, NIOS_SUBJECTS, DAYS_OF_WEEK, LEARNING_PROFILES } from '../data/niosData.js';
import { UNIT_QUIZ_BANKS } from '../data/quizBanks.js';
import { store } from './store.js';
import { savePdfBlob, getPdfBlobUrl, deletePdfBlob, formatFileSize } from './pdfStore.js';

const savedProfileRaw = localStorage.getItem('sjss_learning_profile') || 'General';
const safeInitialProfile = LEARNING_PROFILES.some(p => p.id === savedProfileRaw) ? savedProfileRaw : 'General';
if (safeInitialProfile !== savedProfileRaw) {
  localStorage.setItem('sjss_learning_profile', safeInitialProfile);
}

const TIME_SLOT_PRESETS = [
  '09:00 – 09:45',
  '09:45 – 10:30',
  '10:45 – 11:30',
  '11:30 – 12:15',
  '01:00 – 01:45',
  '01:45 – 02:30'
];

const SUBJECT_UNIT_MAP = {
  English: ['eng_nios_comp', 'eng_nios_grammar'],
  CarnaticMusic: ['car_swaras', 'car_talas'],
  DataEntry: ['deo_basics', 'deo_office'],
  Vocational: ['voc_skills', 'voc_hygiene'],
  Mathematics: ['math_addition', 'math_shapes'],
  Kannada: ['kan_swaragalu', 'kan_ankigalu']
};

// Module-local UI state
const uiState = {
  portionSubject: 'ALL',
  portionStatus: 'ALL',
  scheduleDay: 'TODAY',
  scheduleView: 'day', // 'day' | 'week'
  scheduleSubject: 'ALL',
  noteSubject: 'ALL',
  noteSearch: '',
  noteBookmarksOnly: false,
  noteProjectorId: null,
  hwSubject: 'ALL',
  hwStatus: 'ALL',
  hwViewMode: 'teacher', // 'teacher' | 'parent'
  learningProfile: safeInitialProfile,
  studentSearch: '',
  studentView: 'cards', // 'cards' or 'table'
  examSubject: 'ALL',
  activeExam: null, // { exam, answers: {}, startedAt, remainingSec, timerId, submitted: false }
  teacherTab: 'portions', // 'portions' | 'schedule' | 'notes' | 'students' | 'announcements' | 'backup'
  toastTimer: null
};

// Bridge injected by app.js
let bridge = {
  switchModule: () => {},
  launchQuizTopic: () => {},
  launchConceptClip: () => {},
  speak: () => {},
  playSuccess: () => {},
  playTap: () => {}
};

export function initModules(appBridge) {
  bridge = { ...bridge, ...appBridge };
  exposeGlobalHandlers();
  renderAllModules();
}

export function renderModule(moduleName) {
  switch (moduleName) {
    case 'home': renderHome(); break;
    case 'portions': renderPortions(); break;
    case 'schedule': renderSchedule(); break;
    case 'notes': renderNotes(); break;
    case 'homework': renderHomework(); break;
    case 'students': renderStudents(); break;
    case 'exams': renderExams(); break;
    case 'teacher': renderTeacher(); break;
    default: break;
  }
}

export function renderAllModules() {
  renderHome();
  renderPortions();
  renderSchedule();
  renderNotes();
  renderHomework();
  renderStudents();
  renderExams();
  renderTeacher();
}

// Helpers
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeUrl(raw) {
  try {
    const parsed = new URL(String(raw || '').trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
  } catch (_) {}
  return '';
}

function printHtmlInPage(html) {
  const sheet = document.getElementById('printSheet');
  if (!sheet) {
    window.print();
    return;
  }
  sheet.innerHTML = html;
  document.body.classList.add('printing-sheet');

  const cleanup = () => {
    document.body.classList.remove('printing-sheet');
    sheet.innerHTML = '';
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);

  // Small frame delay ensures layout paints before print dialog opens
  requestAnimationFrame(() => {
    setTimeout(() => {
      window.print();
      // Fallback cleanup for browsers that do not fire afterprint reliably
      setTimeout(cleanup, 1200);
    }, 60);
  });
}

function getSubject(id) {
  return NIOS_SUBJECTS.find(s => s.id === id) || {
    id, code: 'NIOS', name: id, icon: 'fa-book', category: 'General'
  };
}

function getTodayName() {
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = names[new Date().getDay()];
  return today === 'Sunday' ? 'Monday' : today;
}

function showToast(msg) {
  let el = document.getElementById('eduToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'eduToast';
    el.className = 'fixed bottom-5 right-5 z-[120] btn-primary px-4 py-2.5 rounded-xl text-xs font-semibold shadow-xl transition-all duration-300';
    document.body.appendChild(el);
  }
  el.innerText = msg;
  el.style.opacity = '1';
  el.style.transform = 'translateY(0)';
  clearTimeout(uiState.toastTimer);
  uiState.toastTimer = setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
  }, 2400);
}

function openModal(html) {
  const modal = document.getElementById('appModal');
  const card = document.getElementById('appModalCard');
  if (!modal || !card) return;
  card.innerHTML = html;
  modal.classList.remove('hidden');
}

function closeModal() {
  const modal = document.getElementById('appModal');
  if (modal) modal.classList.add('hidden');
}

function subjectOptionsHtml(includeAll = true, selected = 'ALL') {
  const all = includeAll ? `<option value="ALL" ${selected === 'ALL' ? 'selected' : ''}>All Subjects</option>` : '';
  return all + NIOS_SUBJECTS.map(s =>
    `<option value="${s.id}" ${selected === s.id ? 'selected' : ''}>${esc(s.name)} (${esc(s.code)})</option>`
  ).join('');
}

// ============================================================
// 0. HOME / OVERVIEW
// ============================================================
function renderHome() {
  const el = document.getElementById('viewHome');
  if (!el) return;

  const { portions, schedule, notes, exams } = store.data;
  const completedPortions = portions.filter(p => p.status === 'completed').length;
  const pct = portions.length ? Math.round((completedPortions / portions.length) * 100) : 0;
  const today = getTodayName();
  const todaysClasses = schedule.filter(c => c.day === today).sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  const activeProfile = LEARNING_PROFILES.find(p => p.id === uiState.learningProfile) || LEARNING_PROFILES[0];

  el.innerHTML = `
    <!-- Clean Class 10 Dashboard Header -->
    <div class="surface-card rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-5">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="space-y-1.5">
          <div class="inline-flex items-center gap-2 surface-secondary px-3 py-1 rounded-full text-[11px] font-bold">
            <i class="fa-solid fa-graduation-cap text-[10px]"></i>
            <span>Class 10 • NIOS Secondary</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">${esc(SCHOOL_INFO.name)}</h2>
          <p class="text-xs sm:text-sm text-secondary">Simplified projector-friendly notes, daily class scheduling, interactive quizzes, and 20-question shuffled mock tests.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button onclick="switchModule('notes')" class="btn-primary px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer">
            <i class="fa-solid fa-book-open"></i><span>Notes</span>
          </button>
          <button onclick="switchModule('homework')" class="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer">
            <i class="fa-solid fa-house-laptop"></i><span>Homework</span>
          </button>
          <button onclick="switchModule('schedule')" class="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer">
            <i class="fa-solid fa-calendar-days"></i><span>Schedule</span>
          </button>
          <button onclick="switchModule('quizzes')" class="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer">
            <i class="fa-solid fa-shapes"></i><span>Quizzes</span>
          </button>
          <button onclick="switchModule('exams')" class="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer">
            <i class="fa-solid fa-file-pen"></i><span>Mock Tests</span>
          </button>
        </div>
      </div>

      <!-- Compact Class 10 Overview Strip -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-2 border-t border-zinc-200 dark:border-zinc-800">
        <div class="surface-secondary rounded-xl p-3 text-center">
          <div class="text-[10px] font-bold uppercase tracking-wider text-secondary">Subjects</div>
          <div class="text-xl font-extrabold mt-0.5">${NIOS_SUBJECTS.length}</div>
        </div>
        <div class="surface-secondary rounded-xl p-3 text-center">
          <div class="text-[10px] font-bold uppercase tracking-wider text-secondary">Chapters</div>
          <div class="text-xl font-extrabold mt-0.5">${portions.length}</div>
        </div>
        <div class="surface-secondary rounded-xl p-3 text-center">
          <div class="text-[10px] font-bold uppercase tracking-wider text-secondary">Study Notes</div>
          <div class="text-xl font-extrabold mt-0.5">${notes.length}</div>
        </div>
        <div class="surface-secondary rounded-xl p-3 text-center">
          <div class="text-[10px] font-bold uppercase tracking-wider text-secondary">Mock Tests</div>
          <div class="text-xl font-extrabold mt-0.5">${exams.length}</div>
        </div>
        <div class="surface-secondary rounded-xl p-3 text-center">
          <div class="text-[10px] font-bold uppercase tracking-wider text-secondary">Progress</div>
          <div class="text-xl font-extrabold mt-0.5">${pct}%</div>
        </div>
      </div>
    </div>

    <!-- Class 10 Subject Learning Cards (Direct Quick Launch) -->
    <div class="flex flex-col gap-3">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-bold uppercase tracking-wider text-secondary">Class 10 Subjects</h3>
        <button onclick="switchModule('portions')" class="text-xs font-semibold text-secondary hover:underline cursor-pointer">Full Syllabus →</button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        ${NIOS_SUBJECTS.map(s => {
          const subPortions = portions.filter(p => p.subjectId === s.id);
          const done = subPortions.filter(p => p.status === 'completed').length;
          const p = subPortions.length ? Math.round((done / subPortions.length) * 100) : 0;
          const quizTopic = subPortions.find(x => x.linkedQuizTopicId)?.linkedQuizTopicId || '';
          const subExam = exams.find(e => e.subjectId === s.id);
          return `
            <div class="surface-card rounded-2xl p-4 sm:p-5 flex flex-col gap-3 shadow-sm hover:border-zinc-400 dark:hover:border-zinc-600 transition">
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-10 h-10 surface-secondary rounded-xl flex items-center justify-center text-base flex-shrink-0">
                    <i class="fa-solid ${s.icon}"></i>
                  </div>
                  <div class="min-w-0">
                    <h4 class="font-bold text-sm sm:text-base tracking-tight truncate">${esc(s.name)}</h4>
                    <span class="text-[10px] font-mono font-bold text-secondary">${esc(s.code)} • ${subPortions.length} chapters</span>
                  </div>
                </div>
                <span class="text-xs font-mono font-bold text-secondary">${p}%</span>
              </div>
              <p class="text-xs text-secondary line-clamp-2 flex-1">${esc(s.description)}</p>
              <div class="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div class="h-full bg-zinc-900 dark:bg-zinc-100 rounded-full transition-all" style="width:${p}%"></div>
              </div>
              <div class="grid grid-cols-3 gap-1.5 pt-1">
                <button onclick="openLinkedNote('${s.id}')" class="btn-secondary py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer">
                  <i class="fa-solid fa-book-open mr-1 text-[10px]"></i>Notes
                </button>
                ${quizTopic ? `
                  <button onclick="openLinkedQuiz('${s.id}', '${quizTopic}')" class="btn-secondary py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer">
                    <i class="fa-solid fa-shapes mr-1 text-[10px]"></i>Quiz
                  </button>
                ` : `
                  <button onclick="openSubjectPortions('${s.id}')" class="btn-secondary py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer">
                    Syllabus
                  </button>
                `}
                ${subExam ? `
                  <button onclick="launchHomeMockTest('${subExam.id}')" class="btn-primary py-1.5 rounded-lg text-[11px] font-bold cursor-pointer">
                    <i class="fa-solid fa-file-pen mr-1 text-[9px]"></i>Mock
                  </button>
                ` : `
                  <button onclick="switchModule('exams')" class="btn-primary py-1.5 rounded-lg text-[11px] font-bold cursor-pointer">
                    Mock
                  </button>
                `}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Mock Test Section on Home Page (20 Shuffled Multi-Topic Questions) -->
    <div class="surface-card rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col gap-3.5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h3 class="font-bold text-sm sm:text-base flex items-center gap-2">
            <i class="fa-solid fa-file-pen opacity-80"></i>
            <span>Mock Tests — Exam Practice</span>
          </h3>
          <p class="text-[11px] text-secondary mt-0.5">Each mock test picks <strong>20 shuffled questions</strong> from multiple topics of the subject.</p>
        </div>
        <button onclick="switchModule('exams')" class="text-xs font-semibold text-secondary hover:underline cursor-pointer self-start sm:self-center">All Mock Tests →</button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        ${exams.map(ex => {
          const s = getSubject(ex.subjectId);
          return `
            <div class="surface-secondary rounded-xl p-3.5 flex flex-col gap-2.5">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-[10px] font-bold uppercase tracking-wider text-secondary">
                    <i class="fa-solid ${s.icon} mr-1"></i>${esc(s.name)} • ${esc(s.code)}
                  </div>
                  <h4 class="font-bold text-sm tracking-tight truncate mt-0.5">${esc(ex.title)}</h4>
                </div>
                <span class="surface-card px-2 py-0.5 rounded-md text-[10px] font-mono font-bold flex-shrink-0">20 min</span>
              </div>
              <div class="flex items-center gap-3 text-[11px] text-secondary font-medium">
                <span><i class="fa-solid fa-shuffle mr-1 text-[10px]"></i>20 Qs Shuffled</span>
                <span><i class="fa-solid fa-layer-group mr-1 text-[10px]"></i>Multi-Topic</span>
              </div>
              <button onclick="launchHomeMockTest('${ex.id}')" class="btn-primary w-full py-2 rounded-lg text-xs font-bold cursor-pointer">
                <i class="fa-solid fa-play mr-1 text-[10px]"></i>Start Mock Test
              </button>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Learning Support Mode -->
    <div class="surface-card rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col gap-3">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 class="font-bold text-sm sm:text-base"><i class="fa-solid fa-universal-access mr-1.5 opacity-75"></i>Choose Learning Support Style</h3>
          <p class="text-[11px] text-secondary">Adapts Study Notes into simplified, projector-friendly teaching cards for each learner.</p>
        </div>
        <select onchange="setLearningProfile(this.value)" class="app-input rounded-lg px-3 py-2 text-xs font-semibold sm:min-w-[230px]">
          ${LEARNING_PROFILES.map(p => `<option value="${p.id}" ${p.id === activeProfile.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
        </select>
      </div>
      <div class="surface-secondary rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div>
          <span class="font-bold"><i class="fa-solid ${activeProfile.icon} mr-1.5 opacity-75"></i>${esc(activeProfile.name)}:</span>
          <span class="text-secondary"> ${esc(activeProfile.noteStyle)} — ${esc(activeProfile.approach)}</span>
        </div>
        <button onclick="switchModule('notes')" class="btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer">
          Open Teaching Notes →
        </button>
      </div>
    </div>

    <!-- Today's Timetable Preview -->
    <div class="surface-card rounded-2xl p-4 sm:p-5">
      <div class="flex items-center justify-between mb-3 pb-2 border-b border-zinc-200 dark:border-zinc-800">
        <h3 class="font-bold text-sm"><i class="fa-solid fa-clock mr-1.5 opacity-70"></i>${today}'s Schedule</h3>
        <div class="flex items-center gap-2">
          <button onclick="openScheduleForm('${today}')" class="btn-secondary px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer">+ Add Class</button>
          <button onclick="switchModule('schedule')" class="text-[11px] font-semibold text-secondary hover:underline cursor-pointer">Open Scheduler →</button>
        </div>
      </div>
      ${todaysClasses.length ? `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          ${todaysClasses.map(c => {
            const s = getSubject(c.subjectId);
            return `
              <div class="surface-secondary rounded-xl p-3 text-xs">
                <div class="font-bold truncate">${esc(s.name)}</div>
                <div class="text-[11px] text-secondary truncate mt-0.5">${esc(c.topic)}</div>
                <div class="text-[10px] font-mono text-secondary mt-1">${esc(c.time)}</div>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <p class="text-xs text-secondary">No classes scheduled for ${today} yet. Click <strong>+ Add Class</strong> to plan your day.</p>
      `}
    </div>
  `;
}

// ============================================================
// 1. ACADEMIC PORTIONS (SYLLABUS & CHAPTERS)
// ============================================================
function renderPortions() {
  const el = document.getElementById('viewPortions');
  if (!el) return;

  const list = store.data.portions.filter(p =>
    (uiState.portionSubject === 'ALL' || p.subjectId === uiState.portionSubject) &&
    (uiState.portionStatus === 'ALL' || p.status === uiState.portionStatus)
  );

  const total = store.data.portions.length;
  const completed = store.data.portions.filter(p => p.status === 'completed').length;
  const inProgress = store.data.portions.filter(p => p.status === 'in_progress').length;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  const statusBadge = (st) => {
    if (st === 'completed') return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">Completed</span>`;
    if (st === 'in_progress') return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold border border-zinc-400 dark:border-zinc-500">In Progress</span>`;
    return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold text-secondary border border-zinc-200 dark:border-zinc-700">Pending</span>`;
  };

  el.innerHTML = `
    <div class="surface-card rounded-2xl p-4 sm:p-6 flex flex-col gap-4 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Academic Portions & Syllabus</h2>
          <p class="text-xs text-secondary mt-0.5">Subject-wise NIOS chapters, units, and live completion tracking.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <select onchange="setPortionFilter('subject', this.value)" class="app-input rounded-lg px-3 py-1.5 text-xs font-semibold">
            ${subjectOptionsHtml(true, uiState.portionSubject)}
          </select>
          <select onchange="setPortionFilter('status', this.value)" class="app-input rounded-lg px-3 py-1.5 text-xs font-semibold">
            <option value="ALL" ${uiState.portionStatus === 'ALL' ? 'selected' : ''}>All Status</option>
            <option value="completed" ${uiState.portionStatus === 'completed' ? 'selected' : ''}>Completed</option>
            <option value="in_progress" ${uiState.portionStatus === 'in_progress' ? 'selected' : ''}>In Progress</option>
            <option value="pending" ${uiState.portionStatus === 'pending' ? 'selected' : ''}>Pending</option>
          </select>
        </div>
      </div>

      <!-- Summary bar -->
      <div class="surface-secondary rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex flex-wrap gap-4 text-xs">
          <span><strong>${total}</strong> Total Units</span>
          <span><strong>${completed}</strong> Completed</span>
          <span><strong>${inProgress}</strong> In Progress</span>
          <span><strong>${total - completed - inProgress}</strong> Pending</span>
        </div>
        <div class="flex items-center gap-2 min-w-[180px]">
          <div class="flex-1 h-2 bg-zinc-300 dark:bg-zinc-700 rounded-full overflow-hidden">
            <div class="h-full bg-zinc-900 dark:bg-zinc-100 rounded-full transition-all" style="width:${pct}%"></div>
          </div>
          <span class="text-xs font-mono font-bold">${pct}%</span>
        </div>
      </div>

      <!-- Units List -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${list.length ? list.map(p => {
          const s = getSubject(p.subjectId);
          return `
            <div class="surface-secondary rounded-xl p-4 flex flex-col gap-2.5">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-secondary mb-1">
                    <i class="fa-solid ${s.icon}"></i>
                    <span>${esc(s.name)} • ${esc(s.code)} • ${esc(p.chapterNo)}</span>
                  </div>
                  <h4 class="font-bold text-sm tracking-tight">${esc(p.title)}</h4>
                </div>
                <button onclick="cyclePortion('${p.id}')" class="cursor-pointer flex-shrink-0" title="Click to update status">
                  ${statusBadge(p.status)}
                </button>
              </div>
              <p class="text-xs text-secondary leading-relaxed">${esc(p.description)}</p>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <span class="text-[11px] font-mono text-secondary"><i class="fa-regular fa-clock mr-1"></i>${p.hours || 6} hrs</span>
                <div class="flex flex-wrap gap-1.5">
                  <button onclick="cyclePortion('${p.id}')" class="btn-secondary px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer">
                    <i class="fa-solid fa-rotate mr-1 text-[10px]"></i>Status
                  </button>
                  ${p.linkedNoteId ? `<button onclick="openLinkedNote('${p.subjectId}')" class="btn-secondary px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer"><i class="fa-solid fa-book-open mr-1 text-[10px]"></i>Notes</button>` : ''}
                  ${p.linkedQuizTopicId ? `<button onclick="openLinkedQuiz('${p.subjectId}', '${p.linkedQuizTopicId}')" class="btn-primary px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer"><i class="fa-solid fa-play mr-1 text-[9px]"></i>Quiz</button>` : ''}
                </div>
              </div>
            </div>
          `;
        }).join('') : '<div class="col-span-full text-center py-10 text-xs text-secondary">No syllabus portions match the selected filters.</div>'}
      </div>
    </div>
  `;
}

// ============================================================
// 2. CLASS SCHEDULES (SIMPLE DAILY SCHEDULER)
// ============================================================
function parseStartMinutes(timeStr) {
  const m = String(timeStr || '').match(/(\d{1,2}):(\d{2})/);
  if (!m) return 9999;
  let hh = parseInt(m[1], 10);
  const mm = parseInt(m[2], 10);
  // Treat 01:00 - 06:59 as afternoon (PM) for school timetables
  if (hh >= 1 && hh <= 6) hh += 12;
  return hh * 60 + mm;
}

function renderSchedule() {
  const el = document.getElementById('viewSchedule');
  if (!el) return;

  const today = getTodayName();
  const activeDay = uiState.scheduleDay === 'TODAY' || !DAYS_OF_WEEK.includes(uiState.scheduleDay)
    ? today
    : uiState.scheduleDay;

  const filterBySub = (c) => uiState.scheduleSubject === 'ALL' || c.subjectId === uiState.scheduleSubject;
  const sortByTime = (a, b) => parseStartMinutes(a.time) - parseStartMinutes(b.time);

  const dayItems = store.data.schedule
    .filter(c => c.day === activeDay && filterBySub(c))
    .sort(sortByTime);

  const renderSlotCard = (c, idx, compact = false) => {
    const s = getSubject(c.subjectId);
    const quizTopic = (store.data.portions.find(p => p.subjectId === c.subjectId && p.linkedQuizTopicId) || {}).linkedQuizTopicId || '';
    return `
      <div class="surface-card rounded-xl p-3.5 ${compact ? 'flex flex-col gap-2' : 'flex flex-col sm:flex-row sm:items-center justify-between gap-3'} shadow-sm">
        <div class="flex items-start sm:items-center gap-3 min-w-0">
          <div class="flex flex-col items-center justify-center surface-secondary rounded-xl px-3 py-2 min-w-[96px] flex-shrink-0 text-center">
            <span class="text-[9px] font-bold uppercase tracking-wider text-secondary">Period ${idx + 1}</span>
            <span class="text-[11px] font-mono font-extrabold mt-0.5 whitespace-nowrap">${esc(c.time)}</span>
          </div>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="font-bold text-sm truncate"><i class="fa-solid ${s.icon} mr-1 opacity-75"></i>${esc(s.name)}</span>
              <span class="surface-secondary px-2 py-0.5 rounded-full text-[10px] font-semibold text-secondary">${esc(c.mode || 'Classroom')}</span>
            </div>
            <div class="text-xs font-medium mt-0.5">${esc(c.topic)}</div>
            <div class="text-[11px] text-secondary mt-0.5 flex flex-wrap gap-x-3">
              ${c.room ? `<span><i class="fa-solid fa-location-dot mr-1"></i>${esc(c.room)}</span>` : ''}
              ${c.teacher ? `<span><i class="fa-solid fa-chalkboard-user mr-1"></i>${esc(c.teacher)}</span>` : ''}
            </div>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 flex-shrink-0 no-print">
          <button onclick="openLinkedNote('${c.subjectId}')" class="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer" title="Open Notes">
            <i class="fa-solid fa-book-open mr-1 text-[10px]"></i>Notes
          </button>
          ${quizTopic ? `
            <button onclick="openLinkedQuiz('${c.subjectId}', '${quizTopic}')" class="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer" title="Open Quiz">
              <i class="fa-solid fa-shapes mr-1 text-[10px]"></i>Quiz
            </button>
          ` : ''}
          <button onclick="openScheduleForm('${c.day}', '${c.id}')" class="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer" title="Edit Class">
            <i class="fa-solid fa-pen text-[10px]"></i>
          </button>
          <button onclick="deleteScheduleSlot('${c.id}')" class="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer" title="Remove Class">
            <i class="fa-solid fa-trash text-[10px]"></i>
          </button>
        </div>
      </div>
    `;
  };

  el.innerHTML = `
    <div class="surface-card rounded-2xl p-4 sm:p-6 flex flex-col gap-4 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Daily Class Scheduler</h2>
          <p class="text-xs text-secondary mt-0.5">Plan and organize classes throughout the day with quick time slots.</p>
        </div>
        <div class="flex flex-wrap gap-2 no-print">
          <div class="surface-secondary p-1 rounded-lg flex items-center gap-1">
            <button onclick="setScheduleView('day')" class="${uiState.scheduleView === 'day' ? 'tab-active' : 'tab-inactive'} px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer">Day View</button>
            <button onclick="setScheduleView('week')" class="${uiState.scheduleView === 'week' ? 'tab-active' : 'tab-inactive'} px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer">Full Week</button>
          </div>
          <select onchange="setScheduleFilter('subject', this.value)" class="app-input rounded-lg px-2.5 py-1.5 text-xs font-semibold">
            ${subjectOptionsHtml(true, uiState.scheduleSubject)}
          </select>
          <button onclick="openScheduleForm('${activeDay}')" class="btn-primary px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
            <i class="fa-solid fa-plus mr-1"></i>Schedule Class
          </button>
          <button onclick="window.print()" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
            <i class="fa-solid fa-print"></i>
          </button>
        </div>
      </div>

      ${uiState.scheduleView === 'day' ? `
        <!-- Day Selector Tabs -->
        <div class="flex flex-wrap gap-1.5 no-print">
          ${DAYS_OF_WEEK.map(d => {
            const count = store.data.schedule.filter(c => c.day === d && filterBySub(c)).length;
            const isSelected = d === activeDay;
            return `
              <button onclick="setScheduleFilter('day', '${d}')"
                class="${isSelected ? 'btn-primary' : 'btn-secondary'} px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition">
                <span>${d}${d === today ? ' (Today)' : ''}</span>
                <span class="px-1.5 py-0.2 rounded-full text-[10px] font-mono ${isSelected ? 'bg-white/20' : 'surface-secondary text-secondary'}">${count}</span>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Daily Timeline -->
        <div class="surface-secondary rounded-2xl p-4 flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-sm"><i class="fa-regular fa-calendar mr-1.5 opacity-75"></i>${activeDay} Timetable (${dayItems.length} ${dayItems.length === 1 ? 'class' : 'classes'})</h3>
            <button onclick="openScheduleForm('${activeDay}')" class="text-xs font-semibold hover:underline cursor-pointer no-print">+ Add another class</button>
          </div>

          ${dayItems.length ? `
            <div class="flex flex-col gap-2.5">
              ${dayItems.map((c, idx) => renderSlotCard(c, idx, false)).join('')}
            </div>
          ` : `
            <div class="surface-card rounded-xl p-8 text-center flex flex-col items-center gap-3">
              <div class="w-11 h-11 surface-secondary rounded-xl flex items-center justify-center text-secondary">
                <i class="fa-regular fa-clock text-lg"></i>
              </div>
              <div>
                <div class="font-bold text-sm">No classes scheduled for ${activeDay}</div>
                <p class="text-xs text-secondary mt-0.5">Use quick time-slot presets to schedule periods throughout the day in seconds.</p>
              </div>
              <button onclick="openScheduleForm('${activeDay}')" class="btn-primary px-4 py-2 rounded-xl text-xs font-bold cursor-pointer">
                <i class="fa-solid fa-plus mr-1"></i>Add First Class for ${activeDay}
              </button>
            </div>
          `}
        </div>
      ` : `
        <!-- Full Week Overview -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          ${DAYS_OF_WEEK.map(day => {
            const items = store.data.schedule.filter(c => c.day === day && filterBySub(c)).sort(sortByTime);
            const isToday = day === today;
            return `
              <div class="surface-secondary rounded-xl p-3.5 flex flex-col gap-2.5 ${isToday ? 'ring-2 ring-zinc-900 dark:ring-zinc-100' : ''}">
                <div class="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
                  <span class="font-bold text-sm">${day}${isToday ? ' • Today' : ''}</span>
                  <button onclick="openScheduleForm('${day}')" class="btn-secondary px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer no-print">+ Add</button>
                </div>
                <div class="flex flex-col gap-2">
                  ${items.length ? items.map((c, idx) => renderSlotCard(c, idx, true)).join('') : '<p class="text-[11px] text-secondary py-2">No classes yet.</p>'}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;
}

// ============================================================
// 3. TOPIC-WISE NOTES
// ============================================================
// Helper: transform a bullet sentence for different learning disorders
function shortenSentence(str, maxWords = 10) {
  const clean = String(str || '').split(/[.!?;]/)[0].trim();
  const words = clean.split(/\s+/);
  return words.length > maxWords ? words.slice(0, maxWords).join(' ') + '...' : clean;
}

function highlightMathTokens(escapedHtml) {
  return escapedHtml.replace(/(\b\d+\b|₹\d+|=\w+\([^)]*\))/g, '<span class="inline-block px-1.5 py-0.5 mx-0.5 rounded surface-card border border-zinc-400 dark:border-zinc-500 font-mono font-bold text-[11px]">$1</span>');
}

function extractSpeechKeywords(points) {
  const stop = new Set(['the','and','for','with','your','that','this','from','into','when','are','use','can','all','each','not','has','have','will','you','our','one','two']);
  const words = [];
  for (const pt of (points || [])) {
    for (const raw of pt.replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/)) {
      const w = raw.trim();
      if (w.length >= 3 && !stop.has(w.toLowerCase()) && !words.some(x => x.toLowerCase() === w.toLowerCase())) {
        words.push(w);
        if (words.length >= 5) return words;
      }
    }
  }
  return words;
}

function renderAdaptedNoteBody(n, profileId) {
  const pts = n.points || [];

  // 1. AUTISM SPECTRUM (ASD): Calm predictable visual routine cards
  if (profileId === 'ASD') {
    const labels = ['First', 'Next', 'Then', 'Finally'];
    return `
      <div class="flex flex-col gap-2">
        ${pts.map((pt, i) => `
          <div class="surface-card rounded-lg p-3 text-xs flex items-start gap-2.5">
            <span class="px-2 py-0.5 rounded surface-secondary text-[10px] font-bold uppercase flex-shrink-0">${labels[i] || `Step ${i + 1}`}</span>
            <span class="leading-relaxed">${esc(pt)}</span>
          </div>
        `).join('')}
        <div class="text-[11px] text-secondary surface-card rounded-lg px-3 py-2 border border-dashed border-zinc-300 dark:border-zinc-700">
          <i class="fa-solid fa-leaf mr-1"></i><strong>Calm Routine:</strong> Read one card at a time. No rush.
        </div>
      </div>
    `;
  }

  // 2. DOWN SYNDROME: Simple short sentences + big numbered step cards + repeat together
  if (profileId === 'DownSyndrome') {
    return `
      <div class="flex flex-col gap-2.5">
        ${pts.map((pt, i) => `
          <div class="surface-card rounded-xl p-3.5 text-sm font-medium flex items-center gap-3">
            <span class="w-8 h-8 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 flex items-center justify-center font-extrabold text-sm flex-shrink-0">${i + 1}</span>
            <span class="leading-snug">${esc(shortenSentence(pt, 12))}</span>
          </div>
        `).join('')}
        <div class="surface-card rounded-xl p-3 text-xs font-semibold text-center border-2 border-zinc-300 dark:border-zinc-700">
          <i class="fa-solid fa-repeat mr-1"></i>Say Step 1 and Step 2 out loud together!
        </div>
      </div>
    `;
  }

  // 3. ADHD: Short bite-sized focus cards + 2-min quick check & stretch break
  if (profileId === 'ADHD') {
    return `
      <div class="flex flex-col gap-2">
        <div class="grid grid-cols-1 gap-2">
          ${pts.slice(0, 3).map((pt, i) => `
            <div class="surface-card rounded-lg p-3 text-xs border-l-4 border-l-zinc-900 dark:border-l-zinc-100">
              <span class="font-extrabold mr-1">⚡ Key ${i + 1}:</span>
              <span class="font-medium">${esc(shortenSentence(pt, 11))}</span>
            </div>
          `).join('')}
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] surface-card rounded-lg px-3 py-2 text-secondary">
          <span><i class="fa-regular fa-clock mr-1"></i><strong>2-Min Focus Check:</strong> Name 1 thing you learned!</span>
          <span><i class="fa-solid fa-person-walking mr-1"></i>Take a quick stretch break</span>
        </div>
      </div>
    `;
  }

  // 4. DYSLEXIA: Extra-large readable spacing + per-line Listen buttons
  if (profileId === 'Dyslexia') {
    return `
      <div class="flex flex-col gap-2.5">
        ${pts.map((pt, i) => `
          <div class="surface-card rounded-xl p-3.5 flex items-start justify-between gap-3">
            <span class="text-sm leading-loose tracking-wider font-medium">${esc(pt)}</span>
            <button onclick="speakNoteLine('${n.id}', ${i})" class="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex-shrink-0 cursor-pointer" title="Listen to this line">
              <i class="fa-solid fa-volume-high"></i>
            </button>
          </div>
        `).join('')}
      </div>
    `;
  }

  // 5. INTELLECTUAL DISABILITY (ID): Very simple language + Remember This repetition box
  if (profileId === 'ID') {
    const coreIdea = shortenSentence(pts[0] || n.summary, 9);
    return `
      <div class="flex flex-col gap-2.5">
        <div class="surface-card rounded-xl p-3.5 text-center border-2 border-zinc-900 dark:border-zinc-100">
          <div class="text-[10px] font-bold uppercase tracking-wider text-secondary mb-1">Remember This (Repeat 2×)</div>
          <div class="text-sm sm:text-base font-extrabold leading-snug">${esc(coreIdea)}</div>
        </div>
        <ul class="space-y-2 text-sm leading-relaxed">
          ${pts.map(pt => `<li class="surface-card rounded-lg px-3.5 py-2.5 font-medium">✓ ${esc(shortenSentence(pt, 10))}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // 6. SPEECH & LANGUAGE DISORDERS: Short phrases + tappable "Point & Say" chips
  if (profileId === 'Speech') {
    const keywords = extractSpeechKeywords(pts);
    return `
      <div class="flex flex-col gap-3">
        <div class="surface-card rounded-xl p-3">
          <div class="text-[10px] font-bold uppercase tracking-wider text-secondary mb-2">Point & Say (Tap a word to hear it)</div>
          <div class="flex flex-wrap gap-2">
            ${keywords.map(w => `
              <button onclick="speakShortPhrase('${esc(w)}')" class="btn-primary px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
                <i class="fa-solid fa-volume-high mr-1 text-[10px]"></i>${esc(w)}
              </button>
            `).join('')}
          </div>
        </div>
        <ul class="space-y-2 text-sm font-medium">
          ${pts.map(pt => `<li class="surface-card rounded-lg px-3 py-2">💬 ${esc(shortenSentence(pt, 8))}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // 7. DYSCALCULIA: Visual boxed numbers, formulas & counting grouping cues
  if (profileId === 'Dyscalculia') {
    return `
      <div class="flex flex-col gap-2.5">
        ${pts.map((pt, i) => `
          <div class="surface-card rounded-lg p-3 text-xs leading-relaxed flex items-start gap-2.5">
            <span class="px-2 py-0.5 rounded bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-mono font-bold text-[10px] flex-shrink-0">#${i + 1}</span>
            <span>${highlightMathTokens(esc(pt))}</span>
          </div>
        `).join('')}
        <div class="surface-card rounded-lg px-3 py-2 text-[11px] text-secondary border border-dashed border-zinc-400">
          <i class="fa-solid fa-cubes mr-1"></i><strong>Visual Tip:</strong> Count items slowly with your finger or group into sets of 5.
        </div>
      </div>
    `;
  }

  // Default (Standard)
  return `
    <ul class="space-y-1.5 text-xs leading-relaxed pl-1">
      ${pts.map(pt => `<li class="flex items-start gap-2"><span class="opacity-60 font-bold">•</span><span>${esc(pt)}</span></li>`).join('')}
    </ul>
  `;
}

function getTeacherCueForProfile(profileId, note) {
  switch (profileId) {
    case 'ASD': return 'Project one card at a time. Keep voice calm and follow the First → Next → Then sequence.';
    case 'DownSyndrome': return 'Say each numbered step slowly once, then repeat Step 1 & Step 2 together with the student.';
    case 'ADHD': return 'Keep it quick: cover the 3 key points in 2 minutes, ask 1 quick question, then take a brief stretch.';
    case 'Dyslexia': return 'Play Read Aloud first before asking the student to read. Tap the speaker icon on each line.';
    case 'ID': return 'Focus only on the boxed "Remember This" idea first. Repeat twice using one everyday example.';
    case 'Speech': return 'Tap the "Point & Say" word chips and invite the student to point, gesture, or repeat each word.';
    case 'Dyscalculia': return 'Point to each boxed number/formula on the projector and count out loud using fingers or objects.';
    default: return `Present on smart projector: read the summary, walk through the ${note.points?.length || 0} key points, then run the topic quiz.`;
  }
}

function getQuizTopicForNote(note) {
  const unitMatch = store.data.portions.find(p => p.subjectId === note.subjectId && p.linkedNoteId === note.id && p.linkedQuizTopicId);
  if (unitMatch) return unitMatch.linkedQuizTopicId;
  const fallback = store.data.portions.find(p => p.subjectId === note.subjectId && p.linkedQuizTopicId);
  return fallback ? fallback.linkedQuizTopicId : '';
}

function renderNotes() {
  const el = document.getElementById('viewNotes');
  if (!el) return;

  const q = uiState.noteSearch.toLowerCase();
  const list = store.data.notes.filter(n => {
    const matchSub = uiState.noteSubject === 'ALL' || n.subjectId === uiState.noteSubject;
    const matchBm = !uiState.noteBookmarksOnly || n.bookmarked;
    const matchQ = !q || n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q) || (n.points || []).join(' ').toLowerCase().includes(q);
    return matchSub && matchBm && matchQ;
  });

  const activeProfile = LEARNING_PROFILES.find(p => p.id === uiState.learningProfile) || LEARNING_PROFILES[0];
  const isLargeText = ['Dyslexia', 'DownSyndrome', 'ID'].includes(activeProfile.id);
  const textSizeCls = isLargeText ? 'text-sm leading-loose tracking-wide' : 'text-xs leading-relaxed';

  // Smart-Projector Single-Note Teaching Mode
  if (uiState.noteProjectorId) {
    const curIdx = list.findIndex(n => n.id === uiState.noteProjectorId);
    const activeNote = curIdx >= 0 ? list[curIdx] : (store.data.notes.find(n => n.id === uiState.noteProjectorId) || list[0]);
    if (activeNote) {
      const s = getSubject(activeNote.subjectId);
      const quizTopic = getQuizTopicForNote(activeNote);
      const idxLabel = curIdx >= 0 ? `${curIdx + 1} of ${list.length}` : 'Teaching Slide';
      const prevId = curIdx > 0 ? list[curIdx - 1].id : (list.length ? list[list.length - 1].id : '');
      const nextId = curIdx >= 0 && curIdx < list.length - 1 ? list[curIdx + 1].id : (list.length ? list[0].id : '');
      el.innerHTML = `
        <div class="surface-card rounded-2xl p-5 sm:p-8 flex flex-col gap-5 shadow-md border-2 border-zinc-300 dark:border-zinc-700">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
            <div class="flex flex-wrap items-center gap-2">
              <span class="btn-primary px-3 py-1 rounded-full text-[11px] font-bold">
                <i class="fa-solid fa-chalkboard mr-1"></i>Projector Teaching Mode
              </span>
              <span class="surface-secondary px-2.5 py-1 rounded-full text-[11px] font-mono font-bold text-secondary">${idxLabel}</span>
              <span class="text-xs font-semibold text-secondary"><i class="fa-solid ${s.icon} mr-1"></i>${esc(s.name)} • ${esc(activeNote.unit || 'Unit')}</span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <select onchange="setLearningProfile(this.value)" class="app-input rounded-lg px-2.5 py-1.5 text-xs font-semibold" title="Switch learner profile">
                ${LEARNING_PROFILES.map(p => `<option value="${p.id}" ${p.id === activeProfile.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
              </select>
              <button onclick="exitNoteProjector()" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
                <i class="fa-solid fa-compress mr-1"></i>All Notes
              </button>
            </div>
          </div>

          <div class="max-w-4xl mx-auto w-full flex flex-col gap-5 text-base">
            <div class="space-y-2">
              <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">${esc(activeNote.title)}</h2>
              <p class="text-sm sm:text-base text-secondary leading-relaxed">${esc(activeNote.summary)}</p>
            </div>

            <div class="surface-secondary rounded-2xl p-5 sm:p-6 text-base">
              ${renderAdaptedNoteBody(activeNote, activeProfile.id)}
            </div>

            ${activeNote.example ? `
              <div class="surface-card rounded-2xl p-5 border-l-4 border-l-zinc-900 dark:border-l-zinc-100 text-sm sm:text-base">
                <span class="font-bold uppercase text-[11px] tracking-wider text-secondary block mb-1">Classroom Example</span>
                <span class="font-medium">${activeProfile.id === 'Dyscalculia' ? highlightMathTokens(esc(activeNote.example)) : esc(activeNote.example)}</span>
              </div>
            ` : ''}

            <div class="surface-secondary rounded-xl p-3.5 text-xs sm:text-sm flex items-start gap-2.5 border border-dashed border-zinc-400 dark:border-zinc-600">
              <i class="fa-solid fa-lightbulb mt-0.5 opacity-80"></i>
              <div><strong>Teacher Tip (${esc(activeProfile.name)}):</strong> <span class="text-secondary">${esc(getTeacherCueForProfile(activeProfile.id, activeNote))}</span></div>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800 no-print">
            <div class="flex items-center gap-2">
              <button onclick="openNoteProjector('${prevId}')" class="btn-secondary px-4 py-2 rounded-xl text-xs font-bold cursor-pointer">
                <i class="fa-solid fa-chevron-left mr-1"></i>Prev Note
              </button>
              <button onclick="openNoteProjector('${nextId}')" class="btn-secondary px-4 py-2 rounded-xl text-xs font-bold cursor-pointer">
                Next Note<i class="fa-solid fa-chevron-right ml-1"></i>
              </button>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button onclick="readNoteAloud('${activeNote.id}')" class="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer">
                <i class="fa-solid fa-volume-high mr-1"></i>Read Aloud
              </button>
              <button onclick="printSingleNote('${activeNote.id}')" class="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer">
                <i class="fa-solid fa-print mr-1"></i>Print
              </button>
              ${quizTopic ? `
                <button onclick="exitNoteProjector(); openLinkedQuiz('${activeNote.subjectId}', '${quizTopic}')" class="btn-primary px-4 py-2 rounded-xl text-xs font-bold cursor-pointer">
                  <i class="fa-solid fa-shapes mr-1"></i>Quiz This Topic
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      `;
      return;
    }
  }

  el.innerHTML = `
    <div class="surface-card rounded-2xl p-4 sm:p-6 flex flex-col gap-4 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Simplified Teaching Notes</h2>
          <p class="text-xs text-secondary mt-0.5">Ready-to-teach, projector-friendly notes for individual learners • Showing <strong>${list.length}</strong> of <strong>${store.data.notes.length}</strong> chapters.</p>
        </div>
        <div class="flex flex-wrap gap-2 no-print">
          <input type="text" value="${esc(uiState.noteSearch)}" oninput="setNoteFilter('search', this.value)" placeholder="Search notes..." class="app-input rounded-lg px-3 py-1.5 text-xs w-36 sm:w-44">
          <select onchange="setNoteFilter('subject', this.value)" class="app-input rounded-lg px-3 py-1.5 text-xs font-semibold">
            ${subjectOptionsHtml(true, uiState.noteSubject)}
          </select>
          <select onchange="setLearningProfile(this.value)" class="app-input rounded-lg px-3 py-1.5 text-xs font-semibold" title="Adapt notes for learning style">
            ${LEARNING_PROFILES.map(p => `<option value="${p.id}" ${p.id === activeProfile.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
          </select>
          ${list.length ? `
            <button onclick="openNoteProjector('${list[0].id}')" class="btn-primary px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer" title="Open large smart-projector slide view">
              <i class="fa-solid fa-expand mr-1"></i>Projector View
            </button>
          ` : ''}
          <button onclick="openUploadPdfNoteModal()" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer" title="Upload PDF note for a specific disorder">
            <i class="fa-solid fa-file-arrow-up mr-1"></i>Upload PDF
          </button>
          <button onclick="setNoteFilter('bookmark')" class="${uiState.noteBookmarksOnly ? 'btn-primary' : 'btn-secondary'} px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
            <i class="fa-solid fa-bookmark mr-1"></i>Saved
          </button>
        </div>
      </div>

      <div class="surface-secondary rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div>
          <span class="font-bold"><i class="fa-solid ${activeProfile.icon} mr-1.5"></i>${esc(activeProfile.name)} Teaching Format:</span>
          <span class="text-secondary"> ${esc(activeProfile.noteStyle)} — ${esc(activeProfile.approach)}</span>
        </div>
        <span class="text-[10px] font-semibold text-secondary whitespace-nowrap"><i class="fa-solid fa-clock mr-1"></i>Ready to project & teach</span>
      </div>

      <!-- Uploaded Disorder-Specific PDF Notes Library -->
      ${(() => {
        const pdfList = (store.data.pdfNotes || []).filter(p => {
          const matchSub = uiState.noteSubject === 'ALL' || p.subjectId === uiState.noteSubject;
          const matchDisorder = activeProfile.id === 'General' || p.disorder === activeProfile.id || p.disorder === 'General';
          const matchQ = !q || (p.topic || '').toLowerCase().includes(q) || (p.fileName || '').toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q);
          return matchSub && matchDisorder && matchQ;
        });
        return `
          <div class="surface-secondary rounded-2xl p-4 flex flex-col gap-3 border border-zinc-200 dark:border-zinc-800">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-bold text-sm flex items-center gap-1.5">
                  <i class="fa-solid fa-file-pdf text-sm opacity-80"></i>
                  <span>Attached NIOS PDF Notes ${activeProfile.id !== 'General' ? `— ${esc(activeProfile.name)}` : '(All Disorders)'}</span>
                </h3>
                <p class="text-[11px] text-secondary mt-0.5">Upload syllabus PDFs organized topic-wise by disorder and project them directly on screen.</p>
              </div>
              <button onclick="openUploadPdfNoteModal()" class="btn-primary px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer no-print">
                <i class="fa-solid fa-plus mr-1"></i>Attach PDF Note
              </button>
            </div>
            ${pdfList.length ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                ${pdfList.map(p => {
                  const s = getSubject(p.subjectId);
                  const dProf = LEARNING_PROFILES.find(lp => lp.id === p.disorder) || LEARNING_PROFILES[0];
                  return `
                    <div class="surface-card rounded-xl p-3.5 flex flex-col gap-2">
                      <div class="flex items-start justify-between gap-2">
                        <div class="min-w-0">
                          <div class="text-[10px] font-bold uppercase tracking-wider text-secondary truncate">
                            <i class="fa-solid ${s.icon} mr-1"></i>${esc(s.name)} • ${esc(dProf.name)}
                          </div>
                          <h4 class="font-bold text-sm truncate mt-0.5">${esc(p.topic || p.fileName)}</h4>
                        </div>
                        <span class="surface-secondary px-1.5 py-0.5 rounded text-[9px] font-mono font-bold flex-shrink-0">PDF</span>
                      </div>
                      ${p.description ? `<p class="text-[11px] text-secondary line-clamp-2">${esc(p.description)}</p>` : ''}
                      <div class="text-[10px] font-mono text-secondary truncate">
                        ${esc(p.fileName)} • ${formatFileSize(p.fileSize)} • ${esc(p.uploadedAt || '')}
                      </div>
                      <div class="flex flex-wrap gap-1.5 pt-1 border-t border-zinc-200 dark:border-zinc-800 no-print">
                        <button onclick="viewStoredPdf('${p.pdfId}', '${esc(p.topic || p.fileName)}', '${esc(p.fileName)}')" class="btn-primary flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer">
                          <i class="fa-solid fa-expand mr-1 text-[10px]"></i>Project PDF
                        </button>
                        <button onclick="downloadStoredPdf('${p.pdfId}', '${esc(p.fileName)}')" class="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer" title="Download PDF">
                          <i class="fa-solid fa-download text-[10px]"></i>
                        </button>
                        <button onclick="deleteUploadedPdfNote('${p.id}')" class="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer" title="Remove PDF">
                          <i class="fa-solid fa-trash text-[10px]"></i>
                        </button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `
              <div class="surface-card rounded-xl p-4 text-xs text-secondary flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span>No PDF notes attached yet${activeProfile.id !== 'General' ? ` for <strong>${esc(activeProfile.name)}</strong>` : ''}. Click <strong>Attach PDF Note</strong> to upload a PDF, or use <strong>Print / PDF</strong> on any syllabus note below.</span>
              </div>
            `}
          </div>
        `;
      })()}

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${list.length ? list.map(n => {
          const s = getSubject(n.subjectId);
          const quizTopic = getQuizTopicForNote(n);
          return `
            <article class="surface-secondary rounded-xl p-4 sm:p-5 flex flex-col gap-3">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-[10px] font-bold uppercase tracking-wider text-secondary mb-1">
                    <i class="fa-solid ${s.icon} mr-1"></i>${esc(s.name)} • ${esc(n.unit || 'Unit')} • ${esc(n.readTime || '4 min')}
                  </div>
                  <h3 class="font-bold ${isLargeText ? 'text-lg' : 'text-base'} tracking-tight">${esc(n.title)}</h3>
                </div>
                <button onclick="toggleBookmark('${n.id}')" class="btn-secondary w-8 h-8 rounded-lg flex items-center justify-center text-xs cursor-pointer flex-shrink-0" title="Bookmark Note">
                  <i class="${n.bookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
                </button>
              </div>
              <p class="${textSizeCls} text-secondary">${esc(n.summary)}</p>
              ${renderAdaptedNoteBody(n, activeProfile.id)}
              ${n.example ? `
                <div class="surface-card rounded-lg p-3 ${textSizeCls} border-l-4 border-l-zinc-900 dark:border-l-zinc-100">
                  <span class="font-bold uppercase text-[10px] tracking-wider text-secondary block mb-0.5">${activeProfile.id === 'Dyscalculia' ? 'Visual Example' : 'Example'}</span>
                  <span>${activeProfile.id === 'Dyscalculia' ? highlightMathTokens(esc(n.example)) : esc(n.example)}</span>
                </div>
              ` : ''}
              <div class="text-[11px] text-secondary surface-card rounded-lg px-3 py-2 border border-dashed border-zinc-300 dark:border-zinc-700">
                <i class="fa-solid fa-chalkboard-user mr-1 opacity-75"></i><strong>Teacher Cue:</strong> ${esc(getTeacherCueForProfile(activeProfile.id, n))}
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800 no-print">
                <button onclick="openNoteProjector('${n.id}')" class="btn-primary px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
                  <i class="fa-solid fa-expand mr-1 text-[10px]"></i>Project Note
                </button>
                <div class="flex flex-wrap items-center gap-1.5">
                  ${quizTopic ? `
                    <button onclick="openLinkedQuiz('${n.subjectId}', '${quizTopic}')" class="btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
                      <i class="fa-solid fa-shapes mr-1 text-[10px]"></i>Quiz
                    </button>
                  ` : ''}
                  <button onclick="readNoteAloud('${n.id}')" class="btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer" title="Read Aloud">
                    <i class="fa-solid fa-volume-high text-[10px]"></i>
                  </button>
                  <button onclick="printSingleNote('${n.id}')" class="btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer" title="Print Note">
                    <i class="fa-solid fa-print text-[10px]"></i>
                  </button>
                </div>
              </div>
            </article>
          `;
        }).join('') : '<div class="col-span-full text-center py-10 text-xs text-secondary">No study notes found.</div>'}
      </div>
    </div>
  `;
}

// ============================================================
// 4. HOMEWORK (TEACHER ASSIGN & PARENT TRACKING)
// ============================================================
function formatDueDateDisplay(dateStr) {
  if (!dateStr) return 'No due date';
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function isHomeworkOverdue(hw) {
  if (!hw || hw.status === 'completed' || !hw.dueDate) return false;
  const todayStr = new Date().toISOString().slice(0, 10);
  return hw.dueDate < todayStr;
}

function renderHomework() {
  const el = document.getElementById('viewHomework');
  if (!el) return;

  const allHw = store.data.homework || [];
  const totalCount = allHw.length;
  const completedCount = allHw.filter(h => h.status === 'completed').length;
  const pendingCount = totalCount - completedCount;
  const overdueCount = allHw.filter(isHomeworkOverdue).length;

  const list = allHw.filter(h => {
    const matchSub = uiState.hwSubject === 'ALL' || h.subjectId === uiState.hwSubject;
    const matchStatus = uiState.hwStatus === 'ALL' || h.status === uiState.hwStatus;
    return matchSub && matchStatus;
  });

  const isParentView = uiState.hwViewMode === 'parent';

  el.innerHTML = `
    <div class="surface-card rounded-2xl p-4 sm:p-6 flex flex-col gap-4 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Homework Tracker</h2>
          <p class="text-xs text-secondary mt-0.5">
            ${isParentView
              ? 'Parent View — Track pending and completed homework, and open attached PDF worksheets.'
              : 'Assign manual or PDF homework for students. Parents can track completion status here.'}
          </p>
        </div>
        <div class="flex flex-wrap gap-2 no-print">
          <div class="surface-secondary p-1 rounded-lg flex items-center gap-1">
            <button onclick="setHomeworkViewMode('teacher')" class="${!isParentView ? 'tab-active' : 'tab-inactive'} px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer">Teacher View</button>
            <button onclick="setHomeworkViewMode('parent')" class="${isParentView ? 'tab-active' : 'tab-inactive'} px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer">Parent View</button>
          </div>
          ${!isParentView ? `
            <button onclick="openHomeworkForm()" class="btn-primary px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
              <i class="fa-solid fa-plus mr-1"></i>Assign Homework
            </button>
          ` : ''}
        </div>
      </div>

      <!-- Status Summary Strip -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div class="surface-secondary rounded-xl p-3 text-center">
          <div class="text-[10px] font-bold uppercase tracking-wider text-secondary">Total Assigned</div>
          <div class="text-xl font-extrabold mt-0.5">${totalCount}</div>
        </div>
        <div class="surface-secondary rounded-xl p-3 text-center">
          <div class="text-[10px] font-bold uppercase tracking-wider text-secondary">Pending</div>
          <div class="text-xl font-extrabold mt-0.5">${pendingCount}</div>
        </div>
        <div class="surface-secondary rounded-xl p-3 text-center">
          <div class="text-[10px] font-bold uppercase tracking-wider text-secondary">Completed</div>
          <div class="text-xl font-extrabold mt-0.5">${completedCount}</div>
        </div>
        <div class="surface-secondary rounded-xl p-3 text-center">
          <div class="text-[10px] font-bold uppercase tracking-wider text-secondary">Overdue</div>
          <div class="text-xl font-extrabold mt-0.5">${overdueCount}</div>
        </div>
      </div>

      <!-- Filters -->
      <div class="flex flex-wrap items-center justify-between gap-2 no-print">
        <div class="flex flex-wrap gap-1.5">
          ${['ALL', 'pending', 'completed'].map(st => `
            <button onclick="setHomeworkFilter('status', '${st}')"
              class="${uiState.hwStatus === st ? 'btn-primary' : 'btn-secondary'} px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
              ${st === 'ALL' ? 'All' : (st === 'pending' ? 'Pending' : 'Completed')}
            </button>
          `).join('')}
        </div>
        <select onchange="setHomeworkFilter('subject', this.value)" class="app-input rounded-lg px-3 py-1.5 text-xs font-semibold">
          ${subjectOptionsHtml(true, uiState.hwSubject)}
        </select>
      </div>

      <!-- Homework List -->
      ${list.length ? `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${list.map(hw => {
            const s = getSubject(hw.subjectId);
            const done = hw.status === 'completed';
            const overdue = isHomeworkOverdue(hw);
            const dProf = hw.disorder ? LEARNING_PROFILES.find(p => p.id === hw.disorder) : null;
            return `
              <article class="surface-secondary rounded-2xl p-4 flex flex-col gap-3 ${done ? 'opacity-85' : ''}">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-secondary mb-1">
                      <i class="fa-solid ${s.icon}"></i>
                      <span>${esc(s.name)}</span>
                      ${dProf && dProf.id !== 'General' ? `<span>• ${esc(dProf.name)}</span>` : ''}
                    </div>
                    <h3 class="font-bold text-base tracking-tight ${done ? 'line-through opacity-75' : ''}">${esc(hw.title)}</h3>
                  </div>
                  <button onclick="toggleHomeworkDone('${hw.id}')"
                    class="${done ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900' : (overdue ? 'border border-red-500 text-red-600 dark:text-red-400 surface-card' : 'surface-card border border-zinc-300 dark:border-zinc-700')} px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap cursor-pointer flex-shrink-0"
                    title="Click to toggle Pending / Completed">
                    <i class="fa-solid ${done ? 'fa-check' : (overdue ? 'fa-triangle-exclamation' : 'fa-clock')} mr-1"></i>
                    ${done ? 'Completed' : (overdue ? 'Overdue' : 'Pending')}
                  </button>
                </div>

                ${hw.description ? `<p class="text-xs leading-relaxed whitespace-pre-line">${esc(hw.description)}</p>` : ''}

                <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-secondary font-medium">
                  <span><i class="fa-regular fa-calendar mr-1"></i>Due: <strong>${esc(formatDueDateDisplay(hw.dueDate))}</strong></span>
                  ${hw.createdAt ? `<span>Assigned: ${esc(hw.createdAt)}</span>` : ''}
                  ${done && hw.completedAt ? `<span>Done: ${esc(hw.completedAt)}</span>` : ''}
                </div>

                ${hw.pdfId ? `
                  <div class="surface-card rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div class="flex items-center gap-2 min-w-0">
                      <i class="fa-solid fa-file-pdf text-sm opacity-80 flex-shrink-0"></i>
                      <div class="min-w-0">
                        <div class="font-semibold truncate text-[11px]">${esc(hw.pdfName || 'Homework.pdf')}</div>
                        <div class="text-[10px] text-secondary font-mono">${formatFileSize(hw.pdfSize || 0)}</div>
                      </div>
                    </div>
                    <div class="flex items-center gap-1.5 flex-shrink-0">
                      <button onclick="viewStoredPdf('${hw.pdfId}', '${esc(hw.title)}', '${esc(hw.pdfName || 'homework.pdf')}')" class="btn-secondary px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer">
                        <i class="fa-solid fa-eye mr-1 text-[10px]"></i>View PDF
                      </button>
                      <button onclick="downloadStoredPdf('${hw.pdfId}', '${esc(hw.pdfName || 'homework.pdf')}')" class="btn-secondary px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer" title="Download PDF">
                        <i class="fa-solid fa-download text-[10px]"></i>
                      </button>
                    </div>
                  </div>
                ` : ''}

                <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800 no-print">
                  <button onclick="toggleHomeworkDone('${hw.id}')" class="${done ? 'btn-secondary' : 'btn-primary'} px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer">
                    <i class="fa-solid ${done ? 'fa-rotate-left' : 'fa-check'} mr-1"></i>
                    ${done ? 'Mark Pending' : 'Mark Completed'}
                  </button>
                  ${!isParentView ? `
                    <div class="flex items-center gap-1.5">
                      <button onclick="openHomeworkForm('${hw.id}')" class="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer" title="Edit Homework">
                        <i class="fa-solid fa-pen text-[10px]"></i>
                      </button>
                      <button onclick="deleteHomeworkItem('${hw.id}')" class="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer" title="Delete Homework">
                        <i class="fa-solid fa-trash text-[10px]"></i>
                      </button>
                    </div>
                  ` : ''}
                </div>
              </article>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="surface-secondary rounded-2xl p-8 text-center flex flex-col items-center gap-3">
          <div class="w-12 h-12 surface-card rounded-xl flex items-center justify-center text-secondary">
            <i class="fa-solid fa-house-laptop text-lg"></i>
          </div>
          <div>
            <h3 class="font-bold text-sm">No Homework Assigned Yet</h3>
            <p class="text-xs text-secondary mt-1 max-w-md">
              ${isParentView
                ? 'There is no homework matching this filter right now. Check back once teachers assign new work.'
                : 'Click Assign Homework to type instructions manually (e.g., English Reading — pages 10–15) and optionally attach a PDF.'}
            </p>
          </div>
          ${!isParentView ? `
            <button onclick="openHomeworkForm()" class="btn-primary px-4 py-2 rounded-xl text-xs font-bold cursor-pointer">
              <i class="fa-solid fa-plus mr-1"></i>Assign First Homework
            </button>
          ` : ''}
        </div>
      `}
    </div>
  `;
}

// ============================================================
// 6. STUDENT DETAILS & ACADEMIC RECORDS
// ============================================================
function renderStudents() {
  const el = document.getElementById('viewStudents');
  if (!el) return;

  const q = uiState.studentSearch.toLowerCase();
  const list = store.data.students.filter(st =>
    !q || st.name.toLowerCase().includes(q) || st.rollNo.toLowerCase().includes(q) || (st.supportFocus || '').toLowerCase().includes(q)
  );

  const avgAtt = store.data.students.length ? Math.round(store.data.students.reduce((a, b) => a + (Number(b.attendance) || 0), 0) / store.data.students.length) : 0;
  const avgQuiz = store.data.students.length ? Math.round(store.data.students.reduce((a, b) => a + (Number(b.quizAvg) || 0), 0) / store.data.students.length) : 0;

  el.innerHTML = `
    <div class="surface-card rounded-2xl p-4 sm:p-6 flex flex-col gap-4 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Student Details & Academic Records</h2>
          <p class="text-xs text-secondary mt-0.5">Individual learner profiles, NIOS subjects, attendance, quiz averages, and support accommodations.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <input type="text" value="${esc(uiState.studentSearch)}" oninput="setStudentSearch(this.value)" placeholder="Search name or roll no..." class="app-input rounded-lg px-3 py-1.5 text-xs w-44">
          <button onclick="setStudentView('${uiState.studentView === 'cards' ? 'table' : 'cards'}')" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
            <i class="fa-solid ${uiState.studentView === 'cards' ? 'fa-table' : 'fa-grip'} mr-1"></i>${uiState.studentView === 'cards' ? 'Table' : 'Cards'}
          </button>
          <button onclick="openStudentForm()" class="btn-primary px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
            <i class="fa-solid fa-plus mr-1"></i>Add Student
          </button>
        </div>
      </div>

      <!-- KPI strip -->
      <div class="grid grid-cols-3 gap-3">
        <div class="surface-secondary rounded-xl p-3.5 text-center">
          <div class="text-[10px] font-bold uppercase text-secondary">Total Students</div>
          <div class="text-xl sm:text-2xl font-extrabold mt-0.5">${store.data.students.length}</div>
        </div>
        <div class="surface-secondary rounded-xl p-3.5 text-center">
          <div class="text-[10px] font-bold uppercase text-secondary">Avg Attendance</div>
          <div class="text-xl sm:text-2xl font-extrabold mt-0.5">${avgAtt}%</div>
        </div>
        <div class="surface-secondary rounded-xl p-3.5 text-center">
          <div class="text-[10px] font-bold uppercase text-secondary">Avg Quiz Score</div>
          <div class="text-xl sm:text-2xl font-extrabold mt-0.5">${avgQuiz}%</div>
        </div>
      </div>

      ${store.data.students.length === 0 ? `
        <div class="surface-secondary rounded-2xl p-8 text-center flex flex-col items-center gap-3">
          <div class="w-12 h-12 surface-card rounded-xl flex items-center justify-center text-lg text-secondary">
            <i class="fa-solid fa-user-graduate"></i>
          </div>
          <div>
            <h3 class="font-bold text-sm">No Student Records Added Yet</h3>
            <p class="text-xs text-secondary mt-1 max-w-md">For privacy and accuracy, no sample student details are preloaded. Add real student profiles here or from the Teacher Dashboard.</p>
          </div>
          <button onclick="openStudentForm()" class="btn-primary px-4 py-2 rounded-xl text-xs font-bold cursor-pointer">
            <i class="fa-solid fa-plus mr-1"></i>Add First Student
          </button>
        </div>
      ` : uiState.studentView === 'cards' ? `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          ${list.map(st => `
            <div class="surface-secondary rounded-xl p-4 flex flex-col gap-3">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="text-[10px] font-mono font-bold text-secondary">${esc(st.rollNo)}</span>
                  <h3 class="font-bold text-base tracking-tight">${esc(st.name)}</h3>
                  <div class="text-[11px] text-secondary">${esc(st.level)}</div>
                </div>
                <span class="surface-card px-2 py-0.5 rounded-md text-[10px] font-semibold border border-zinc-200 dark:border-zinc-700">${esc(st.supportFocus)}</span>
              </div>
              <div class="grid grid-cols-2 gap-2 text-xs">
                <div class="surface-card rounded-lg p-2">
                  <div class="text-[10px] text-secondary">Attendance</div>
                  <div class="font-extrabold">${st.attendance}%</div>
                </div>
                <div class="surface-card rounded-lg p-2">
                  <div class="text-[10px] text-secondary">Quiz Avg</div>
                  <div class="font-extrabold">${st.quizAvg}%</div>
                </div>
              </div>
              <div class="flex flex-wrap gap-1">
                ${(st.subjects || []).map(sid => `<span class="surface-card px-2 py-0.5 rounded text-[10px] font-semibold">${esc(getSubject(sid).name)}</span>`).join('')}
              </div>
              <div class="flex items-center justify-end gap-1.5 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <button onclick="viewStudentProfile('${st.id}')" class="btn-primary px-3 py-1 rounded-lg text-[11px] font-bold cursor-pointer">View Profile</button>
                <button onclick="openStudentForm('${st.id}')" class="btn-secondary px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer">Edit</button>
              </div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left">
            <thead>
              <tr class="border-b border-zinc-200 dark:border-zinc-800 text-[10px] uppercase tracking-wider text-secondary">
                <th class="py-2.5 px-2">Roll No</th>
                <th class="py-2.5 px-2">Name</th>
                <th class="py-2.5 px-2">Level</th>
                <th class="py-2.5 px-2">Support Focus</th>
                <th class="py-2.5 px-2">Attendance</th>
                <th class="py-2.5 px-2">Quiz Avg</th>
                <th class="py-2.5 px-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${list.map(st => `
                <tr class="border-b border-zinc-200 dark:border-zinc-800">
                  <td class="py-2.5 px-2 font-mono font-bold">${esc(st.rollNo)}</td>
                  <td class="py-2.5 px-2 font-bold">${esc(st.name)}</td>
                  <td class="py-2.5 px-2 text-secondary">${esc(st.level)}</td>
                  <td class="py-2.5 px-2">${esc(st.supportFocus)}</td>
                  <td class="py-2.5 px-2 font-bold">${st.attendance}%</td>
                  <td class="py-2.5 px-2 font-bold">${st.quizAvg}%</td>
                  <td class="py-2.5 px-2 text-right whitespace-nowrap">
                    <button onclick="viewStudentProfile('${st.id}')" class="btn-secondary px-2 py-1 rounded text-[10px] font-semibold cursor-pointer mr-1">View</button>
                    <button onclick="openStudentForm('${st.id}')" class="btn-secondary px-2 py-1 rounded text-[10px] font-semibold cursor-pointer">Edit</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `}
    </div>
  `;
}

// ============================================================
// 7. EXAMINATION PREPARATION & 20-Q SHUFFLED MOCK TESTS
// ============================================================
function fisherYatesShuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildShuffledMockQuestions(exam, targetCount = 20) {
  const baseQs = (exam.questions || []).map(q => ({
    q: q.q,
    options: [...q.options],
    answer: q.answer,
    explanation: q.explanation || `Correct answer: ${q.answer}`
  }));

  const unitKeys = SUBJECT_UNIT_MAP[exam.subjectId] || [];
  const unitBuckets = unitKeys.map(k =>
    fisherYatesShuffle((UNIT_QUIZ_BANKS[k] || []).map(item => ({
      q: item.taskPrompt,
      options: [...item.options],
      answer: item.correctAnswer,
      explanation: item.successMessage || `Correct answer: ${item.correctAnswer}`
    })))
  );

  // Pick evenly across topics (round-robin from shuffled buckets) to ensure multi-topic coverage
  const pool = [...fisherYatesShuffle(baseQs)];
  const seen = new Set(pool.map(x => x.q.trim().toLowerCase()));

  let added = true;
  let round = 0;
  while (pool.length < targetCount && added) {
    added = false;
    for (const bucket of unitBuckets) {
      if (round < bucket.length && pool.length < targetCount) {
        const cand = bucket[round];
        const key = cand.q.trim().toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          pool.push(cand);
        }
        added = true;
      }
    }
    round++;
  }

  // Final shuffle of question order AND option order
  return fisherYatesShuffle(pool.slice(0, targetCount)).map(item => ({
    ...item,
    options: fisherYatesShuffle(item.options)
  }));
}

function renderExams() {
  const el = document.getElementById('viewExams');
  if (!el) return;

  if (uiState.activeExam) {
    renderActiveMockTest(el);
    return;
  }

  const list = store.data.exams.filter(ex =>
    uiState.examSubject === 'ALL' || ex.subjectId === uiState.examSubject
  );

  el.innerHTML = `
    <div class="surface-card rounded-2xl p-4 sm:p-6 flex flex-col gap-4 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Examination Preparation & Mock Tests</h2>
          <p class="text-xs text-secondary mt-0.5">Every mock test selects <strong>20 shuffled questions</strong> across different topics of the subject.</p>
        </div>
        <select onchange="setExamSubject(this.value)" class="app-input rounded-lg px-3 py-1.5 text-xs font-semibold">
          ${subjectOptionsHtml(true, uiState.examSubject)}
        </select>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        ${list.map(ex => {
          const s = getSubject(ex.subjectId);
          return `
            <div class="surface-secondary rounded-xl p-5 flex flex-col gap-3">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="text-[10px] font-bold uppercase tracking-wider text-secondary mb-1">
                    <i class="fa-solid ${s.icon} mr-1"></i>${esc(s.name)} • ${esc(s.code)}
                  </div>
                  <h3 class="font-bold text-base tracking-tight">${esc(ex.title)}</h3>
                </div>
                <span class="surface-card px-2 py-1 rounded-lg text-[10px] font-mono font-bold flex-shrink-0">20 min</span>
              </div>
              <p class="text-xs text-secondary">${esc(ex.instructions)}</p>
              <div class="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-secondary">
                <span><i class="fa-solid fa-list-ol mr-1"></i>20 Questions</span>
                <span><i class="fa-solid fa-shuffle mr-1"></i>Shuffled</span>
                <span><i class="fa-solid fa-layer-group mr-1"></i>Multi-Topic</span>
              </div>
              <div class="flex flex-wrap gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <button onclick="startMockTest('${ex.id}')" class="btn-primary flex-1 px-3 py-2 rounded-lg text-xs font-bold cursor-pointer">
                  <i class="fa-solid fa-play mr-1 text-[10px]"></i>Start Mock Test
                </button>
                <button onclick="printExamPaper('${ex.id}')" class="btn-secondary px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer">
                  <i class="fa-solid fa-print mr-1"></i>Print Paper
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      ${store.data.examHistory.length ? `
        <div class="pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <h3 class="font-bold text-sm mb-2.5"><i class="fa-solid fa-clock-rotate-left mr-1.5 opacity-70"></i>Recent Mock Test Attempts</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left">
              <thead>
                <tr class="border-b border-zinc-200 dark:border-zinc-800 text-[10px] uppercase text-secondary">
                  <th class="py-2 px-2">Date</th>
                  <th class="py-2 px-2">Practice Paper</th>
                  <th class="py-2 px-2">Score</th>
                  <th class="py-2 px-2">Percentage</th>
                </tr>
              </thead>
              <tbody>
                ${store.data.examHistory.slice(0, 8).map(h => `
                  <tr class="border-b border-zinc-200 dark:border-zinc-800">
                    <td class="py-2 px-2 font-mono text-secondary">${esc(h.date)}</td>
                    <td class="py-2 px-2 font-semibold">${esc(h.examTitle)}</td>
                    <td class="py-2 px-2 font-bold">${h.score} / ${h.total}</td>
                    <td class="py-2 px-2 font-bold">${Math.round((h.score / h.total) * 100)}%</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderActiveMockTest(container) {
  const act = uiState.activeExam;
  const ex = act.exam;
  const mins = String(Math.floor(act.remainingSec / 60)).padStart(2, '0');
  const secs = String(act.remainingSec % 60).padStart(2, '0');

  let score = 0;
  if (act.submitted) {
    ex.questions.forEach((q, idx) => {
      if (act.answers[idx] === q.answer) score++;
    });
  }

  container.innerHTML = `
    <div class="surface-card rounded-2xl p-4 sm:p-6 flex flex-col gap-5 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h2 class="text-xl font-extrabold tracking-tight">${esc(ex.title)}</h2>
          <p class="text-xs text-secondary">${ex.questions.length} shuffled multi-topic questions • Select the best option for each question.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="surface-secondary px-3 py-1.5 rounded-lg text-xs font-semibold border border-zinc-300 dark:border-zinc-700">
            Answered: ${Object.keys(act.answers).length} / ${ex.questions.length}
          </span>
          <span id="mockTimerBadge" class="surface-secondary px-3 py-1.5 rounded-lg text-xs font-mono font-bold border border-zinc-300 dark:border-zinc-700">
            <i class="fa-regular fa-clock mr-1"></i>${mins}:${secs}
          </span>
          <button onclick="exitMockTest()" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">Back</button>
        </div>
      </div>

      ${act.submitted ? `
        <div class="surface-secondary rounded-xl p-5 text-center border-l-4 border-l-emerald-500">
          <div class="text-xs font-bold uppercase tracking-wider text-secondary">Mock Test Result</div>
          <div class="text-3xl font-extrabold mt-1">${score} / ${ex.questions.length} (${Math.round((score / ex.questions.length) * 100)}%)</div>
          <p class="text-xs text-secondary mt-1">Review the complete answer key and explanations below.</p>
        </div>
      ` : ''}

      <div class="flex flex-col gap-4">
        ${ex.questions.map((q, idx) => {
          const picked = act.answers[idx];
          const isCorrect = picked === q.answer;
          return `
            <div class="surface-secondary rounded-xl p-4 flex flex-col gap-3">
              <div class="font-bold text-sm">Q${idx + 1}. ${esc(q.q)}</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${q.options.map((opt, optIdx) => {
                  let cls = 'btn-secondary';
                  if (!act.submitted && picked === opt) cls = 'btn-primary';
                  if (act.submitted) {
                    if (opt === q.answer) cls = 'btn-primary ring-2 ring-emerald-500';
                    else if (picked === opt && opt !== q.answer) cls = 'btn-secondary ring-2 ring-zinc-500 opacity-75';
                  }
                  return `
                    <button ${act.submitted ? 'disabled' : `onclick="selectExamAnswer(${idx}, ${optIdx})"`}
                      class="${cls} px-3.5 py-2.5 rounded-lg text-xs font-semibold text-left transition cursor-pointer">
                      ${esc(opt)}
                    </button>
                  `;
                }).join('')}
              </div>
              ${act.submitted ? `
                <div class="text-xs p-2.5 surface-card rounded-lg ${isCorrect ? 'border-l-4 border-l-emerald-500' : 'border-l-4 border-l-zinc-500'}">
                  <strong>${isCorrect ? 'Correct!' : `Correct Answer: ${esc(q.answer)}`}</strong> — ${esc(q.explanation)}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <div class="flex items-center justify-end gap-2 pt-3 border-t border-zinc-200 dark:border-zinc-800">
        ${act.submitted ? `
          <button onclick="startMockTest('${ex.id}')" class="btn-secondary px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer">Retake Test</button>
          <button onclick="exitMockTest()" class="btn-primary px-4 py-2 rounded-lg text-xs font-bold cursor-pointer">Finish Review</button>
        ` : `
          <button onclick="submitMockTest()" class="btn-primary px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer">
            <i class="fa-solid fa-check mr-1.5"></i>Submit & Grade Test
          </button>
        `}
      </div>
    </div>
  `;
}

// ============================================================
// 8. TEACHER DASHBOARD (CRUD & MANAGEMENT)
// ============================================================
function renderTeacher() {
  const el = document.getElementById('viewTeacher');
  if (!el) return;

  const tabs = [
    { id: 'portions', label: 'Portions', icon: 'fa-list-check' },
    { id: 'schedule', label: 'Schedule', icon: 'fa-calendar-days' },
    { id: 'notes', label: 'Notes', icon: 'fa-book-open' },
    { id: 'students', label: 'Students', icon: 'fa-user-graduate' },
    { id: 'announcements', label: 'Notices', icon: 'fa-bullhorn' },
    { id: 'backup', label: 'Backup', icon: 'fa-database' }
  ];

  el.innerHTML = `
    <div class="surface-card rounded-2xl p-4 sm:p-6 flex flex-col gap-5 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Teacher Management Dashboard</h2>
          <p class="text-xs text-secondary mt-0.5">Add, manage, and share syllabus portions, timetables, notes, videos, student records, and notices. Saved locally on device.</p>
        </div>
        <span class="surface-secondary px-3 py-1 rounded-full text-[11px] font-semibold text-secondary self-start">
          <i class="fa-solid fa-shield-halved mr-1"></i>Local Persistent Store
        </span>
      </div>

      <!-- Teacher Sub-Tabs -->
      <div class="flex flex-wrap gap-1.5 surface-secondary p-1.5 rounded-xl">
        ${tabs.map(t => `
          <button onclick="setTeacherTab('${t.id}')" class="${uiState.teacherTab === t.id ? 'tab-active' : 'tab-inactive'} px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition">
            <i class="fa-solid ${t.icon} text-[11px]"></i><span>${t.label}</span>
          </button>
        `).join('')}
      </div>

      <div id="teacherTabBody">
        ${renderTeacherTabBody()}
      </div>
    </div>
  `;
}

function renderTeacherTabBody() {
  switch (uiState.teacherTab) {
    case 'portions':
      return `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <form onsubmit="handleAddPortion(event)" class="surface-secondary rounded-xl p-4 flex flex-col gap-3 text-xs h-fit">
            <h3 class="font-bold text-sm">Add Syllabus Portion</h3>
            <select name="subjectId" required class="app-input rounded-lg p-2">${subjectOptionsHtml(false)}</select>
            <input name="chapterNo" required placeholder="Unit / Chapter (e.g. Unit 5)" class="app-input rounded-lg p-2">
            <input name="title" required placeholder="Chapter Title" class="app-input rounded-lg p-2">
            <textarea name="description" rows="2" placeholder="Learning objectives / description" class="app-input rounded-lg p-2"></textarea>
            <input name="hours" type="number" min="1" value="6" placeholder="Estimated hours" class="app-input rounded-lg p-2">
            <button type="submit" class="btn-primary py-2 rounded-lg font-bold cursor-pointer"><i class="fa-solid fa-plus mr-1"></i>Add Portion</button>
          </form>
          <div class="lg:col-span-2 flex flex-col gap-2 max-h-[420px] overflow-y-auto pr-1">
            ${store.data.portions.map(p => `
              <div class="surface-secondary rounded-lg p-3 flex items-center justify-between gap-2 text-xs">
                <div class="min-w-0">
                  <div class="font-bold truncate">${esc(p.title)}</div>
                  <div class="text-[10px] text-secondary">${esc(getSubject(p.subjectId).name)} • ${esc(p.chapterNo)} • ${esc(p.status)}</div>
                </div>
                <button onclick="deleteTeacherItem('portion', '${p.id}')" class="btn-secondary px-2.5 py-1 rounded text-[10px] font-semibold cursor-pointer">Delete</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    case 'schedule':
      return `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <form onsubmit="handleAddSchedule(event)" class="surface-secondary rounded-xl p-4 flex flex-col gap-3 text-xs h-fit">
            <h3 class="font-bold text-sm">Add Timetable Slot</h3>
            <select name="day" required class="app-input rounded-lg p-2">${DAYS_OF_WEEK.map(d => `<option value="${d}">${d}</option>`).join('')}</select>
            <input name="time" required placeholder="09:30 – 10:15" class="app-input rounded-lg p-2">
            <select name="subjectId" required class="app-input rounded-lg p-2">${subjectOptionsHtml(false)}</select>
            <input name="topic" required placeholder="Session Topic" class="app-input rounded-lg p-2">
            <input name="teacher" required placeholder="Teacher Name" class="app-input rounded-lg p-2">
            <input name="room" required placeholder="Room / Lab" class="app-input rounded-lg p-2">
            <input name="mode" placeholder="Mode (e.g. Practical Lab)" value="Classroom" class="app-input rounded-lg p-2">
            <button type="submit" class="btn-primary py-2 rounded-lg font-bold cursor-pointer"><i class="fa-solid fa-plus mr-1"></i>Add Class</button>
          </form>
          <div class="lg:col-span-2 flex flex-col gap-2 max-h-[420px] overflow-y-auto pr-1">
            ${store.data.schedule.map(c => `
              <div class="surface-secondary rounded-lg p-3 flex items-center justify-between gap-2 text-xs">
                <div class="min-w-0">
                  <div class="font-bold truncate">${esc(c.day)} • ${esc(c.time)} — ${esc(getSubject(c.subjectId).name)}</div>
                  <div class="text-[10px] text-secondary truncate">${esc(c.topic)} • ${esc(c.teacher)} • ${esc(c.room)}</div>
                </div>
                <button onclick="deleteTeacherItem('schedule', '${c.id}')" class="btn-secondary px-2.5 py-1 rounded text-[10px] font-semibold cursor-pointer">Delete</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    case 'notes':
      return `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <form onsubmit="handleAddNote(event)" class="surface-secondary rounded-xl p-4 flex flex-col gap-3 text-xs h-fit">
            <h3 class="font-bold text-sm">Publish Study Note</h3>
            <select name="subjectId" required class="app-input rounded-lg p-2">${subjectOptionsHtml(false)}</select>
            <input name="unit" placeholder="Unit (e.g. Unit 2)" class="app-input rounded-lg p-2">
            <input name="title" required placeholder="Note Title" class="app-input rounded-lg p-2">
            <input name="summary" required placeholder="Short summary" class="app-input rounded-lg p-2">
            <textarea name="points" rows="4" required placeholder="Key points (one per line)" class="app-input rounded-lg p-2"></textarea>
            <input name="example" placeholder="Optional example" class="app-input rounded-lg p-2">
            <button type="submit" class="btn-primary py-2 rounded-lg font-bold cursor-pointer"><i class="fa-solid fa-plus mr-1"></i>Publish Note</button>
          </form>
          <div class="lg:col-span-2 flex flex-col gap-2 max-h-[420px] overflow-y-auto pr-1">
            ${store.data.notes.map(n => `
              <div class="surface-secondary rounded-lg p-3 flex items-center justify-between gap-2 text-xs">
                <div class="min-w-0">
                  <div class="font-bold truncate">${esc(n.title)}</div>
                  <div class="text-[10px] text-secondary">${esc(getSubject(n.subjectId).name)} • ${esc(n.unit || 'Unit')}</div>
                </div>
                <button onclick="deleteTeacherItem('note', '${n.id}')" class="btn-secondary px-2.5 py-1 rounded text-[10px] font-semibold cursor-pointer">Delete</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    case 'videos':
      return `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <form onsubmit="handleAddVideo(event)" class="surface-secondary rounded-xl p-4 flex flex-col gap-3 text-xs h-fit">
            <h3 class="font-bold text-sm">Add Video Resource</h3>
            <select name="subjectId" required class="app-input rounded-lg p-2">${subjectOptionsHtml(false)}</select>
            <input name="title" required placeholder="Video Title" class="app-input rounded-lg p-2">
            <input name="duration" placeholder="Duration (e.g. 05:20)" value="05:00" class="app-input rounded-lg p-2">
            <textarea name="description" rows="2" placeholder="What students will learn" class="app-input rounded-lg p-2"></textarea>
            <input name="externalUrl" type="url" required placeholder="https://www.youtube.com/..." class="app-input rounded-lg p-2">
            <button type="submit" class="btn-primary py-2 rounded-lg font-bold cursor-pointer"><i class="fa-solid fa-plus mr-1"></i>Add Video</button>
          </form>
          <div class="lg:col-span-2 flex flex-col gap-2 max-h-[420px] overflow-y-auto pr-1">
            ${store.data.videos.map(v => `
              <div class="surface-secondary rounded-lg p-3 flex items-center justify-between gap-2 text-xs">
                <div class="min-w-0">
                  <div class="font-bold truncate">${esc(v.title)}</div>
                  <div class="text-[10px] text-secondary">${esc(getSubject(v.subjectId).name)} • ${esc(v.duration || '05:00')}</div>
                </div>
                <button onclick="deleteTeacherItem('video', '${v.id}')" class="btn-secondary px-2.5 py-1 rounded text-[10px] font-semibold cursor-pointer">Delete</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    case 'students':
      return `
        <div class="flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-sm">Manage Student Profiles (${store.data.students.length})</h3>
            <button onclick="openStudentForm()" class="btn-primary px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer"><i class="fa-solid fa-plus mr-1"></i>Add Student</button>
          </div>
          <div class="flex flex-col gap-2 max-h-[420px] overflow-y-auto pr-1">
            ${store.data.students.map(st => `
              <div class="surface-secondary rounded-lg p-3 flex items-center justify-between gap-2 text-xs">
                <div class="min-w-0">
                  <div class="font-bold truncate">${esc(st.rollNo)} — ${esc(st.name)}</div>
                  <div class="text-[10px] text-secondary">${esc(st.level)} • ${esc(st.supportFocus)} • Att: ${st.attendance}% • Quiz: ${st.quizAvg}%</div>
                </div>
                <div class="flex gap-1.5 flex-shrink-0">
                  <button onclick="openStudentForm('${st.id}')" class="btn-secondary px-2.5 py-1 rounded text-[10px] font-semibold cursor-pointer">Edit</button>
                  <button onclick="deleteTeacherItem('student', '${st.id}')" class="btn-secondary px-2.5 py-1 rounded text-[10px] font-semibold cursor-pointer">Delete</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    case 'announcements':
      return `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <form onsubmit="handleAddAnnouncement(event)" class="surface-secondary rounded-xl p-4 flex flex-col gap-3 text-xs h-fit">
            <h3 class="font-bold text-sm">Post School Notice</h3>
            <input name="title" required placeholder="Notice Title" class="app-input rounded-lg p-2">
            <textarea name="message" rows="3" required placeholder="Announcement message..." class="app-input rounded-lg p-2"></textarea>
            <input name="author" placeholder="Posted by" value="Teacher Desk" class="app-input rounded-lg p-2">
            <button type="submit" class="btn-primary py-2 rounded-lg font-bold cursor-pointer"><i class="fa-solid fa-paper-plane mr-1"></i>Post Notice</button>
          </form>
          <div class="lg:col-span-2 flex flex-col gap-2">
            ${store.data.announcements.map(a => `
              <div class="surface-secondary rounded-lg p-3 flex items-start justify-between gap-2 text-xs">
                <div>
                  <div class="font-bold">${esc(a.title)} <span class="text-[10px] font-normal text-secondary">(${esc(a.date)})</span></div>
                  <p class="text-[11px] text-secondary mt-0.5">${esc(a.message)}</p>
                </div>
                <button onclick="deleteTeacherItem('announcement', '${a.id}')" class="btn-secondary px-2.5 py-1 rounded text-[10px] font-semibold cursor-pointer flex-shrink-0">Delete</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    case 'backup':
      return `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div class="surface-secondary rounded-xl p-4 flex flex-col gap-3">
            <h3 class="font-bold text-sm">Export & Backup School Data</h3>
            <p class="text-secondary">Download a JSON backup of all portions, timetables, notes, videos, student records, and notices to share with other teachers.</p>
            <button onclick="exportSchoolData()" class="btn-primary py-2 rounded-lg font-bold cursor-pointer w-fit px-4">
              <i class="fa-solid fa-download mr-1.5"></i>Download JSON Backup
            </button>
          </div>
          <div class="surface-secondary rounded-xl p-4 flex flex-col gap-3">
            <h3 class="font-bold text-sm">Import or Reset</h3>
            <p class="text-secondary">Restore from a backup JSON file or reset the platform back to the default NIOS starter dataset.</p>
            <div class="flex flex-wrap gap-2">
              <label class="btn-secondary py-2 px-4 rounded-lg font-semibold cursor-pointer">
                <i class="fa-solid fa-upload mr-1.5"></i>Import JSON
                <input type="file" accept=".json" onchange="importSchoolData(event)" class="hidden">
              </label>
              <button onclick="resetSchoolData()" class="btn-secondary py-2 px-4 rounded-lg font-semibold cursor-pointer">
                <i class="fa-solid fa-rotate-left mr-1.5"></i>Reset Defaults
              </button>
            </div>
          </div>
        </div>
      `;
    default:
      return '';
  }
}

// ============================================================
// Global Interactive Handlers
// ============================================================
function exposeGlobalHandlers() {
  window.closeAppModal = closeModal;

  // Home shortcuts
  window.openSubjectPortions = (subjectId) => {
    uiState.portionSubject = subjectId;
    bridge.switchModule('portions');
    renderPortions();
  };

  // Portions
  window.setPortionFilter = (type, val) => {
    if (type === 'subject') uiState.portionSubject = val;
    if (type === 'status') uiState.portionStatus = val;
    renderPortions();
  };
  window.cyclePortion = (id) => {
    const item = store.cyclePortionStatus(id);
    if (item) {
      bridge.playTap(2);
      showToast(`Status updated to ${item.status.replace('_', ' ')}`);
      renderPortions();
      renderHome();
      renderTeacher();
    }
  };
  window.openLinkedNote = (subjectId) => {
    uiState.noteSubject = subjectId;
    bridge.switchModule('notes');
    renderNotes();
  };
  window.openLinkedQuiz = (subjectId, topicId) => {
    bridge.launchQuizTopic(subjectId, topicId);
  };
  window.openLinkedClip = (subjectId, topicId) => {
    bridge.launchConceptClip(subjectId, topicId);
  };

  // Schedule
  window.setScheduleFilter = (type, val) => {
    if (type === 'day') uiState.scheduleDay = val;
    if (type === 'subject') uiState.scheduleSubject = val;
    renderSchedule();
  };
  window.setScheduleView = (view) => {
    uiState.scheduleView = view;
    renderSchedule();
  };
  window.openScheduleForm = (defaultDay = null, editId = null) => {
    const existing = editId ? store.data.schedule.find(c => c.id === editId) : null;
    const dayVal = existing?.day || (defaultDay && DAYS_OF_WEEK.includes(defaultDay) ? defaultDay : getTodayName());
    const timeVal = existing?.time || TIME_SLOT_PRESETS[0];
    openModal(`
      <div class="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
        <h3 class="text-base font-bold">${existing ? 'Edit Scheduled Class' : 'Schedule a Class'}</h3>
        <button onclick="closeAppModal()" class="btn-secondary w-7 h-7 rounded-lg text-xs cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <form onsubmit="handleSaveSchedule(event, '${existing ? existing.id : ''}')" class="flex flex-col gap-3 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Day</label>
            <select name="day" required class="app-input w-full rounded-lg p-2 font-semibold">
              ${DAYS_OF_WEEK.map(d => `<option value="${d}" ${d === dayVal ? 'selected' : ''}>${d}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Subject</label>
            <select name="subjectId" required class="app-input w-full rounded-lg p-2 font-semibold">
              ${subjectOptionsHtml(false, existing?.subjectId || 'English')}
            </select>
          </div>
        </div>
        <div>
          <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Quick Time Slot (or type custom)</label>
          <div class="flex flex-wrap gap-1.5 mb-2">
            ${TIME_SLOT_PRESETS.map(slot => `
              <button type="button" onclick="this.closest('form').querySelector('input[name=time]').value='${slot}'"
                class="btn-secondary px-2 py-1 rounded-md text-[10px] font-mono font-semibold cursor-pointer">${slot}</button>
            `).join('')}
          </div>
          <input name="time" required value="${esc(timeVal)}" placeholder="09:00 – 09:45" class="app-input w-full rounded-lg p-2 font-mono font-semibold">
        </div>
        <div>
          <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Topic / Chapter to Teach</label>
          <input name="topic" required value="${esc(existing?.topic || '')}" placeholder="e.g., Sapta Swaras revision & practice" class="app-input w-full rounded-lg p-2">
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Mode</label>
            <select name="mode" class="app-input w-full rounded-lg p-2">
              ${['Classroom', 'Smart Projector', 'Practical Lab', 'Revision', 'Mock Test'].map(m => `<option value="${m}" ${(existing?.mode || 'Smart Projector') === m ? 'selected' : ''}>${m}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Room (Optional)</label>
            <input name="room" value="${esc(existing?.room || '')}" placeholder="Room 101" class="app-input w-full rounded-lg p-2">
          </div>
          <div>
            <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Teacher (Optional)</label>
            <input name="teacher" value="${esc(existing?.teacher || '')}" placeholder="Name" class="app-input w-full rounded-lg p-2">
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
          <button type="button" onclick="closeAppModal()" class="btn-secondary px-4 py-2 rounded-lg font-semibold cursor-pointer">Cancel</button>
          <button type="submit" class="btn-primary px-4 py-2 rounded-lg font-bold cursor-pointer">${existing ? 'Save Changes' : 'Add to Schedule'}</button>
        </div>
      </form>
    `);
  };
  window.handleSaveSchedule = (e, editId) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      day: fd.get('day'),
      time: String(fd.get('time') || '').trim(),
      subjectId: fd.get('subjectId'),
      topic: String(fd.get('topic') || '').trim(),
      mode: String(fd.get('mode') || 'Classroom').trim(),
      room: String(fd.get('room') || '').trim(),
      teacher: String(fd.get('teacher') || '').trim()
    };
    if (editId) store.updateSchedule(editId, payload);
    else store.addSchedule(payload);
    uiState.scheduleDay = payload.day;
    closeModal();
    showToast(editId ? 'Class updated!' : `Scheduled for ${payload.day}`);
    renderSchedule();
    renderHome();
    renderTeacher();
  };
  window.deleteScheduleSlot = (id) => {
    store.deleteSchedule(id);
    showToast('Class removed from schedule.');
    renderSchedule();
    renderHome();
    renderTeacher();
  };

  // Notes Projector Mode
  window.openNoteProjector = (id) => {
    uiState.noteProjectorId = id;
    renderNotes();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  window.exitNoteProjector = () => {
    uiState.noteProjectorId = null;
    renderNotes();
  };

  // Stored PDF Viewer / Downloader (used by both PDF Notes & Homework)
  let activePdfObjectUrl = null;
  window.closePdfViewer = () => {
    if (activePdfObjectUrl) {
      URL.revokeObjectURL(activePdfObjectUrl);
      activePdfObjectUrl = null;
    }
    closeModal();
  };
  window.viewStoredPdf = async (pdfId, title, fileName) => {
    try {
      const rec = await getPdfBlobUrl(pdfId);
      if (!rec) {
        showToast('PDF file not found on this device.');
        return;
      }
      if (activePdfObjectUrl) URL.revokeObjectURL(activePdfObjectUrl);
      activePdfObjectUrl = rec.url;
      const modalCard = document.getElementById('appModalCard');
      if (modalCard) modalCard.classList.add('max-w-5xl');
      openModal(`
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <div class="min-w-0">
            <h3 class="text-base font-bold truncate"><i class="fa-solid fa-file-pdf mr-1.5 opacity-80"></i>${esc(title || rec.name)}</h3>
            <p class="text-[11px] font-mono text-secondary truncate">${esc(fileName || rec.name)} • ${formatFileSize(rec.size)}</p>
          </div>
          <div class="flex items-center gap-2 flex-shrink-0">
            <a href="${rec.url}" download="${esc(fileName || rec.name)}" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold">
              <i class="fa-solid fa-download mr-1"></i>Download
            </a>
            <button onclick="closePdfViewer(); document.getElementById('appModalCard')?.classList.remove('max-w-5xl');" class="btn-primary px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
              Close
            </button>
          </div>
        </div>
        <div class="w-full h-[68vh] rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900">
          <iframe src="${rec.url}" title="${esc(title || 'PDF Preview')}" class="w-full h-full border-0"></iframe>
        </div>
      `);
    } catch (err) {
      showToast(err.message || 'Could not open PDF.');
    }
  };
  window.downloadStoredPdf = async (pdfId, fileName) => {
    try {
      const rec = await getPdfBlobUrl(pdfId);
      if (!rec) {
        showToast('PDF file not found on this device.');
        return;
      }
      const a = document.createElement('a');
      a.href = rec.url;
      a.download = fileName || rec.name || 'document.pdf';
      a.click();
      setTimeout(() => URL.revokeObjectURL(rec.url), 1500);
    } catch (err) {
      showToast('Could not download PDF.');
    }
  };

  // Disorder-Organized PDF Notes Upload
  window.openUploadPdfNoteModal = () => {
    const defaultSubject = uiState.noteSubject !== 'ALL' ? uiState.noteSubject : 'English';
    const defaultDisorder = uiState.learningProfile || 'General';
    openModal(`
      <div class="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
        <h3 class="text-base font-bold"><i class="fa-solid fa-file-arrow-up mr-1.5"></i>Upload NIOS PDF Note</h3>
        <button onclick="closeAppModal()" class="btn-secondary w-7 h-7 rounded-lg text-xs cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <form onsubmit="handleUploadPdfNote(event)" class="flex flex-col gap-3 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Subject</label>
            <select name="subjectId" required class="app-input w-full rounded-lg p-2 font-semibold">${subjectOptionsHtml(false, defaultSubject)}</select>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Disorder / Learning Support</label>
            <select name="disorder" required class="app-input w-full rounded-lg p-2 font-semibold">
              ${LEARNING_PROFILES.map(p => `<option value="${p.id}" ${p.id === defaultDisorder ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Topic / Chapter Title</label>
          <input name="topic" required placeholder="e.g., Unit 1 — Snake Bite (Autism Visual Notes)" class="app-input w-full rounded-lg p-2">
        </div>
        <div>
          <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Short Description (Optional)</label>
          <input name="description" placeholder="e.g., Simplified visual cards for smart projector teaching" class="app-input w-full rounded-lg p-2">
        </div>
        <div>
          <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Attach PDF File (.pdf, max 15 MB)</label>
          <input name="pdfFile" type="file" accept="application/pdf,.pdf" required class="app-input w-full rounded-lg p-2 text-xs">
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
          <button type="button" onclick="closeAppModal()" class="btn-secondary px-4 py-2 rounded-lg font-semibold cursor-pointer">Cancel</button>
          <button type="submit" class="btn-primary px-4 py-2 rounded-lg font-bold cursor-pointer"><i class="fa-solid fa-upload mr-1"></i>Save PDF Note</button>
        </div>
      </form>
    `);
  };
  window.handleUploadPdfNote = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const file = fd.get('pdfFile');
    if (!file || !file.size) {
      showToast('Please select a PDF file.');
      return;
    }
    try {
      const pdfId = `pdf_note_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const saved = await savePdfBlob(pdfId, file);
      store.addPdfNote({
        pdfId: saved.id,
        fileName: saved.name,
        fileSize: saved.size,
        subjectId: String(fd.get('subjectId') || 'English'),
        disorder: String(fd.get('disorder') || 'General'),
        topic: String(fd.get('topic') || saved.name).trim(),
        description: String(fd.get('description') || '').trim()
      });
      closeModal();
      showToast('PDF note uploaded and organized!');
      renderNotes();
    } catch (err) {
      showToast(err.message || 'Failed to upload PDF.');
    }
  };
  window.deleteUploadedPdfNote = async (id) => {
    if (!confirm('Remove this uploaded PDF note?')) return;
    const removed = store.deletePdfNote(id);
    if (removed && removed.pdfId) {
      await deletePdfBlob(removed.pdfId);
    }
    showToast('PDF note removed.');
    renderNotes();
  };

  // Homework Tab Handlers (Teacher Assign & Parent Track)
  window.setHomeworkViewMode = (mode) => {
    uiState.hwViewMode = mode;
    renderHomework();
  };
  window.setHomeworkFilter = (type, val) => {
    if (type === 'subject') uiState.hwSubject = val;
    if (type === 'status') uiState.hwStatus = val;
    renderHomework();
  };
  window.openHomeworkForm = (editId = null) => {
    const existing = editId ? (store.data.homework || []).find(h => h.id === editId) : null;
    const defaultDue = existing?.dueDate || new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
    openModal(`
      <div class="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
        <h3 class="text-base font-bold">${existing ? 'Edit Homework' : 'Assign Homework'}</h3>
        <button onclick="closeAppModal()" class="btn-secondary w-7 h-7 rounded-lg text-xs cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <form onsubmit="handleSaveHomework(event, '${existing ? existing.id : ''}')" class="flex flex-col gap-3 text-xs">
        <div>
          <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Homework Title</label>
          <input name="title" required value="${esc(existing?.title || '')}" placeholder="e.g., English Reading" class="app-input w-full rounded-lg p-2 font-semibold">
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Subject</label>
            <select name="subjectId" required class="app-input w-full rounded-lg p-2 font-semibold">${subjectOptionsHtml(false, existing?.subjectId || 'English')}</select>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Due Date</label>
            <input name="dueDate" type="date" required value="${esc(defaultDue)}" class="app-input w-full rounded-lg p-2 font-semibold">
          </div>
        </div>
        <div>
          <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Learning Support / Disorder (Optional)</label>
          <select name="disorder" class="app-input w-full rounded-lg p-2">
            ${LEARNING_PROFILES.map(p => `<option value="${p.id}" ${(existing?.disorder || 'General') === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Instructions / Description (Manual Entry)</label>
          <textarea name="description" rows="3" placeholder="e.g., Read pages 10–15 and write 3 new words." class="app-input w-full rounded-lg p-2">${esc(existing?.description || '')}</textarea>
        </div>
        <div>
          <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Attach Homework PDF (Optional, max 15 MB)</label>
          <input name="pdfFile" type="file" accept="application/pdf,.pdf" class="app-input w-full rounded-lg p-2 text-xs">
          ${existing?.pdfName ? `<div class="text-[10px] text-secondary mt-1">Current PDF: <strong>${esc(existing.pdfName)}</strong> (uploading a new PDF replaces it)</div>` : ''}
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
          <button type="button" onclick="closeAppModal()" class="btn-secondary px-4 py-2 rounded-lg font-semibold cursor-pointer">Cancel</button>
          <button type="submit" class="btn-primary px-4 py-2 rounded-lg font-bold cursor-pointer">${existing ? 'Save Changes' : 'Assign Homework'}</button>
        </div>
      </form>
    `);
  };
  window.handleSaveHomework = async (e, editId) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const title = String(fd.get('title') || '').trim();
    const subjectId = String(fd.get('subjectId') || 'English');
    const dueDate = String(fd.get('dueDate') || '');
    const disorder = String(fd.get('disorder') || 'General');
    const description = String(fd.get('description') || '').trim();
    const file = fd.get('pdfFile');

    const payload = { title, subjectId, dueDate, disorder, description };

    try {
      if (file && file.size > 0) {
        const pdfId = `pdf_hw_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        const saved = await savePdfBlob(pdfId, file);
        if (editId) {
          const old = (store.data.homework || []).find(h => h.id === editId);
          if (old && old.pdfId) await deletePdfBlob(old.pdfId);
        }
        payload.pdfId = saved.id;
        payload.pdfName = saved.name;
        payload.pdfSize = saved.size;
      }

      if (editId) {
        store.updateHomework(editId, payload);
        showToast('Homework updated!');
      } else {
        store.addHomework(payload);
        showToast('Homework assigned!');
      }
      closeModal();
      renderHomework();
    } catch (err) {
      showToast(err.message || 'Could not save homework.');
    }
  };
  window.toggleHomeworkDone = (id) => {
    const item = store.toggleHomeworkStatus(id);
    if (item) {
      bridge.playTap(2);
      showToast(item.status === 'completed' ? 'Marked as Completed!' : 'Marked as Pending.');
      renderHomework();
    }
  };
  window.deleteHomeworkItem = async (id) => {
    if (!confirm('Delete this homework assignment?')) return;
    const removed = store.deleteHomework(id);
    if (removed && removed.pdfId) {
      await deletePdfBlob(removed.pdfId);
    }
    showToast('Homework deleted.');
    renderHomework();
  };

  // Notes
  window.setNoteFilter = (type, val) => {
    if (type === 'subject') uiState.noteSubject = val;
    if (type === 'search') uiState.noteSearch = val;
    if (type === 'bookmark') uiState.noteBookmarksOnly = !uiState.noteBookmarksOnly;
    const isSearch = type === 'search';
    renderNotes();
    if (isSearch) {
      const inp = document.querySelector('#viewNotes input[type="text"]');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    }
  };
  window.toggleBookmark = (id) => {
    store.toggleBookmarkNote(id);
    bridge.playTap(1);
    renderNotes();
  };
  window.readNoteAloud = (id) => {
    const n = store.data.notes.find(x => x.id === id);
    if (!n) return;
    bridge.speak(`${n.title}. ${n.summary}. ${(n.points || []).join('. ')}`);
  };
  window.speakNoteLine = (id, idx) => {
    const n = store.data.notes.find(x => x.id === id);
    if (!n || !n.points || !n.points[idx]) return;
    bridge.speak(n.points[idx]);
  };
  window.speakShortPhrase = (phrase) => {
    if (!phrase) return;
    bridge.speak(phrase);
  };
  window.printSingleNote = (id) => {
    const n = store.data.notes.find(x => x.id === id);
    if (!n) return;
    printHtmlInPage(`
      <h1>${esc(n.title)}</h1>
      <div class="print-meta">${esc(getSubject(n.subjectId).name)} • ${esc(n.unit || '')} • ${esc(SCHOOL_INFO.name)}</div>
      <p style="font-size:13px;margin:0 0 10px;">${esc(n.summary)}</p>
      <ul>${(n.points || []).map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      ${n.example ? `<div class="print-example"><strong>Example:</strong> ${esc(n.example)}</div>` : ''}
    `);
  };

  // Videos
  window.setVideoSubject = (val) => {
    uiState.videoSubject = val;
    renderVideos();
  };
  window.readVideoAloud = (id) => {
    const v = store.data.videos.find(x => x.id === id);
    if (!v) return;
    bridge.speak(`${v.title}. ${v.description}`);
  };

  // Students
  window.setStudentSearch = (val) => {
    uiState.studentSearch = val;
    renderStudents();
    const inp = document.querySelector('#viewStudents input[type="text"]');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  };
  window.setStudentView = (view) => {
    uiState.studentView = view;
    renderStudents();
  };
  window.viewStudentProfile = (id) => {
    const st = store.data.students.find(s => s.id === id);
    if (!st) return;
    openModal(`
      <div class="flex items-start justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
        <div>
          <span class="text-[10px] font-mono font-bold text-secondary">${esc(st.rollNo)}</span>
          <h3 class="text-lg font-extrabold">${esc(st.name)}</h3>
          <p class="text-xs text-secondary">${esc(st.level)}</p>
        </div>
        <button onclick="closeAppModal()" class="btn-secondary w-7 h-7 rounded-lg text-xs cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="grid grid-cols-2 gap-3 text-xs">
        <div class="surface-secondary p-3 rounded-xl"><div class="text-[10px] text-secondary">Attendance</div><div class="text-xl font-extrabold">${st.attendance}%</div></div>
        <div class="surface-secondary p-3 rounded-xl"><div class="text-[10px] text-secondary">Quiz Average</div><div class="text-xl font-extrabold">${st.quizAvg}%</div></div>
      </div>
      <div class="text-xs space-y-2">
        <div><strong>Support Focus:</strong> ${esc(st.supportFocus)}</div>
        <div><strong>Enrolled Subjects:</strong> ${(st.subjects || []).map(sid => esc(getSubject(sid).name)).join(', ')}</div>
        <div><strong>Guardian:</strong> ${esc(st.guardian || '—')} (${esc(st.phone || '—')})</div>
        <div class="surface-secondary p-3 rounded-xl"><strong>Teacher Notes:</strong> ${esc(st.notes || 'No remarks yet.')}</div>
      </div>
      <div class="flex justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
        <button onclick="openStudentForm('${st.id}')" class="btn-secondary px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer">Edit Record</button>
        <button onclick="closeAppModal()" class="btn-primary px-4 py-2 rounded-lg text-xs font-bold cursor-pointer">Close</button>
      </div>
    `);
  };
  window.openStudentForm = (id = null) => {
    const st = id ? store.data.students.find(s => s.id === id) : null;
    const selectedSubs = st ? (st.subjects || []) : ['English', 'CarnaticMusic', 'DataEntry', 'Vocational'];
    openModal(`
      <div class="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
        <h3 class="text-base font-bold">${st ? 'Edit Student Record' : 'Add New Student'}</h3>
        <button onclick="closeAppModal()" class="btn-secondary w-7 h-7 rounded-lg text-xs cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <form onsubmit="handleSaveStudent(event, '${st ? st.id : ''}')" class="flex flex-col gap-3 text-xs">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block text-[10px] font-bold text-secondary uppercase mb-1">Roll No</label><input name="rollNo" required value="${esc(st?.rollNo || 'SJSS-0' + (store.data.students.length + 1))}" class="app-input w-full rounded-lg p-2"></div>
          <div><label class="block text-[10px] font-bold text-secondary uppercase mb-1">Full Name</label><input name="name" required value="${esc(st?.name || '')}" class="app-input w-full rounded-lg p-2"></div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block text-[10px] font-bold text-secondary uppercase mb-1">NIOS Level / Batch</label><input name="level" value="${esc(st?.level || 'NIOS Secondary (Batch A)')}" class="app-input w-full rounded-lg p-2"></div>
          <div><label class="block text-[10px] font-bold text-secondary uppercase mb-1">Support Focus</label><input name="supportFocus" value="${esc(st?.supportFocus || 'Inclusive Whole Cohort')}" class="app-input w-full rounded-lg p-2"></div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block text-[10px] font-bold text-secondary uppercase mb-1">Attendance (%)</label><input name="attendance" type="number" min="0" max="100" value="${st?.attendance ?? 95}" class="app-input w-full rounded-lg p-2"></div>
          <div><label class="block text-[10px] font-bold text-secondary uppercase mb-1">Quiz Avg (%)</label><input name="quizAvg" type="number" min="0" max="100" value="${st?.quizAvg ?? 85}" class="app-input w-full rounded-lg p-2"></div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block text-[10px] font-bold text-secondary uppercase mb-1">Guardian Name</label><input name="guardian" value="${esc(st?.guardian || '')}" class="app-input w-full rounded-lg p-2"></div>
          <div><label class="block text-[10px] font-bold text-secondary uppercase mb-1">Contact Phone</label><input name="phone" value="${esc(st?.phone || '')}" class="app-input w-full rounded-lg p-2"></div>
        </div>
        <div>
          <label class="block text-[10px] font-bold text-secondary uppercase mb-1">Enrolled NIOS Subjects</label>
          <div class="grid grid-cols-2 gap-1.5">
            ${NIOS_SUBJECTS.map(s => `
              <label class="flex items-center gap-1.5 surface-secondary px-2.5 py-1.5 rounded-lg cursor-pointer">
                <input type="checkbox" name="subjects" value="${s.id}" ${selectedSubs.includes(s.id) ? 'checked' : ''}>
                <span>${esc(s.name)}</span>
              </label>
            `).join('')}
          </div>
        </div>
        <div><label class="block text-[10px] font-bold text-secondary uppercase mb-1">Teacher Remarks</label><textarea name="notes" rows="2" class="app-input w-full rounded-lg p-2">${esc(st?.notes || '')}</textarea></div>
        <div class="flex justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
          <button type="button" onclick="closeAppModal()" class="btn-secondary px-4 py-2 rounded-lg font-semibold cursor-pointer">Cancel</button>
          <button type="submit" class="btn-primary px-4 py-2 rounded-lg font-bold cursor-pointer">Save Student</button>
        </div>
      </form>
    `);
  };
  window.handleSaveStudent = (e, id) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      rollNo: fd.get('rollNo').trim(),
      name: fd.get('name').trim(),
      level: fd.get('level').trim(),
      supportFocus: fd.get('supportFocus').trim(),
      attendance: Math.min(100, Math.max(0, Number(fd.get('attendance')) || 0)),
      quizAvg: Math.min(100, Math.max(0, Number(fd.get('quizAvg')) || 0)),
      guardian: fd.get('guardian').trim(),
      phone: fd.get('phone').trim(),
      notes: fd.get('notes').trim(),
      subjects: fd.getAll('subjects')
    };
    if (id) store.updateStudent(id, payload);
    else store.addStudent(payload);
    closeModal();
    showToast(id ? 'Student record updated!' : 'Student added!');
    renderStudents();
    renderTeacher();
    renderHome();
  };

  // Exams
  window.setExamSubject = (val) => {
    uiState.examSubject = val;
    renderExams();
  };
  window.launchHomeMockTest = (examId) => {
    bridge.switchModule('exams');
    window.startMockTest(examId);
  };
  window.startMockTest = (examId) => {
    const baseExam = store.data.exams.find(e => e.id === examId);
    if (!baseExam) return;
    if (uiState.activeExam?.timerId) clearInterval(uiState.activeExam.timerId);
    const shuffledQuestions = buildShuffledMockQuestions(baseExam, 20);
    const examInstance = {
      ...baseExam,
      durationMinutes: 20,
      totalMarks: shuffledQuestions.length,
      questions: shuffledQuestions
    };
    uiState.activeExam = {
      exam: examInstance,
      answers: {},
      remainingSec: 20 * 60,
      submitted: false,
      timerId: null
    };
    uiState.activeExam.timerId = setInterval(() => {
      if (!uiState.activeExam || uiState.activeExam.submitted) {
        clearInterval(uiState.activeExam?.timerId);
        return;
      }
      uiState.activeExam.remainingSec--;
      const badge = document.getElementById('mockTimerBadge');
      if (badge) {
        const m = String(Math.floor(uiState.activeExam.remainingSec / 60)).padStart(2, '0');
        const s = String(uiState.activeExam.remainingSec % 60).padStart(2, '0');
        badge.innerHTML = `<i class="fa-regular fa-clock mr-1"></i>${m}:${s}`;
      }
      if (uiState.activeExam.remainingSec <= 0) {
        window.submitMockTest();
      }
    }, 1000);
    renderExams();
  };
  window.selectExamAnswer = (qIdx, optIdx) => {
    if (!uiState.activeExam || uiState.activeExam.submitted) return;
    const q = uiState.activeExam.exam.questions[qIdx];
    if (!q || optIdx < 0 || optIdx >= q.options.length) return;
    uiState.activeExam.answers[qIdx] = q.options[optIdx];
    bridge.playTap(1);
    renderExams();
  };
  window.submitMockTest = () => {
    if (!uiState.activeExam) return;
    clearInterval(uiState.activeExam.timerId);
    uiState.activeExam.submitted = true;
    const ex = uiState.activeExam.exam;
    let score = 0;
    ex.questions.forEach((q, idx) => {
      if (uiState.activeExam.answers[idx] === q.answer) score++;
    });
    store.recordExamAttempt({
      examId: ex.id,
      examTitle: ex.title,
      subjectId: ex.subjectId,
      score,
      total: ex.questions.length
    });
    bridge.playSuccess();
    renderExams();
  };
  window.exitMockTest = () => {
    if (uiState.activeExam?.timerId) clearInterval(uiState.activeExam.timerId);
    uiState.activeExam = null;
    renderExams();
  };
  window.printExamPaper = (examId) => {
    const baseEx = store.data.exams.find(e => e.id === examId);
    if (!baseEx) return;
    const qs = buildShuffledMockQuestions(baseEx, 20);
    printHtmlInPage(`
      <h1>${esc(SCHOOL_INFO.name)} — ${esc(baseEx.title)}</h1>
      <div class="print-meta">Student Name: ______________________ &nbsp;|&nbsp; Duration: 20 min &nbsp;|&nbsp; Total Marks: ${qs.length} (Shuffled Multi-Topic)</div>
      ${qs.map((q, i) => `
        <div class="print-q">
          <strong>Q${i + 1}. ${esc(q.q)}</strong>
          <div class="print-opts">${q.options.map((o, j) => `(${String.fromCharCode(65 + j)}) ${esc(o)}`).join(' &nbsp;&nbsp; ')}</div>
        </div>
      `).join('')}
      <div class="print-key"><strong>Teacher Answer Key:</strong> ${qs.map((q, i) => `Q${i + 1}: ${esc(q.answer)}`).join(' | ')}</div>
    `);
  };

  // Teacher Dashboard
  window.setTeacherTab = (tab) => {
    uiState.teacherTab = tab;
    renderTeacher();
  };
  window.handleAddPortion = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    store.addPortion({
      subjectId: fd.get('subjectId'),
      chapterNo: fd.get('chapterNo').trim(),
      title: fd.get('title').trim(),
      description: fd.get('description').trim(),
      hours: Number(fd.get('hours')) || 6
    });
    showToast('Syllabus portion added!');
    renderTeacher();
    renderPortions();
    renderHome();
  };
  window.handleAddSchedule = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    store.addSchedule({
      day: fd.get('day'),
      time: fd.get('time').trim(),
      subjectId: fd.get('subjectId'),
      topic: fd.get('topic').trim(),
      teacher: fd.get('teacher').trim(),
      room: fd.get('room').trim(),
      mode: fd.get('mode').trim() || 'Classroom'
    });
    showToast('Class added to timetable!');
    renderTeacher();
    renderSchedule();
    renderHome();
  };
  window.handleAddNote = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const points = String(fd.get('points')).split('\n').map(s => s.trim()).filter(Boolean);
    store.addNote({
      subjectId: fd.get('subjectId'),
      unit: fd.get('unit').trim() || 'Unit',
      title: fd.get('title').trim(),
      summary: fd.get('summary').trim(),
      readTime: '4 min read',
      points,
      example: fd.get('example').trim()
    });
    showToast('Study note published!');
    renderTeacher();
    renderNotes();
    renderHome();
  };
  window.handleAddVideo = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const validUrl = safeUrl(fd.get('externalUrl'));
    if (!validUrl) {
      showToast('Please enter a valid https:// or http:// video URL.');
      return;
    }
    store.addVideo({
      subjectId: fd.get('subjectId'),
      title: fd.get('title').trim(),
      duration: fd.get('duration').trim() || '05:00',
      level: getSubject(fd.get('subjectId')).code,
      description: fd.get('description').trim(),
      externalUrl: validUrl,
      type: 'external'
    });
    showToast('Video resource added!');
    renderTeacher();
    renderVideos();
    renderHome();
  };
  window.handleAddAnnouncement = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    store.addAnnouncement({
      title: fd.get('title').trim(),
      message: fd.get('message').trim(),
      author: fd.get('author').trim() || 'Teacher Desk'
    });
    showToast('Notice posted!');
    renderTeacher();
    renderHome();
  };
  window.deleteTeacherItem = (type, id) => {
    if (type === 'portion') store.deletePortion(id);
    if (type === 'schedule') store.deleteSchedule(id);
    if (type === 'note') store.deleteNote(id);
    if (type === 'video') store.deleteVideo(id);
    if (type === 'student') store.deleteStudent(id);
    if (type === 'announcement') store.deleteAnnouncement(id);
    showToast('Removed successfully.');
    renderAllModules();
  };
  window.setLearningProfile = (id) => {
    uiState.learningProfile = id || 'General';
    localStorage.setItem('sjss_learning_profile', uiState.learningProfile);
    renderHome();
    renderNotes();
    const prof = LEARNING_PROFILES.find(p => p.id === uiState.learningProfile);
    if (prof) showToast(`Learning style: ${prof.name}`);
  };
  window.copyAiPromptForNote = (id) => {
    const n = store.data.notes.find(x => x.id === id);
    const prof = LEARNING_PROFILES.find(p => p.id === uiState.learningProfile) || LEARNING_PROFILES[0];
    if (!n) return;
    const prompt = `Create educational learning notes for a student with ${prof.name}.\nSubject: ${getSubject(n.subjectId).name} (${n.unit || ''})\nTopic: ${n.title}\nPreferred format: ${prof.noteStyle}.\nApproach: ${prof.approach}\nUse simple, encouraging language with clear examples.`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(prompt).then(() => showToast('AI Notes Prompt copied!')).catch(() => showToast('Select & copy prompt from modal.'));
    } else {
      showToast('Copy unavailable on this browser.');
    }
  };
  window.exportSchoolData = () => {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sjss-nios-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup downloaded!');
  };
  window.importSchoolData = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        store.importJSON(String(reader.result));
        renderAllModules();
        showToast('Backup restored!');
      } catch (err) {
        showToast('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  };
  window.resetSchoolData = () => {
    if (!confirm('Reset all data back to default NIOS starter content?')) return;
    store.resetAll();
    renderAllModules();
    showToast('Reset to default NIOS dataset.');
  };
}
