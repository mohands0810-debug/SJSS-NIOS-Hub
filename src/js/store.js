/**
 * Sri Jnanakshi Shubhodaya School Persistent Data Store (localStorage-backed)
 * Supports all 8 school platform modules with export/import/reset.
 */
import {
  DEFAULT_PORTIONS,
  DEFAULT_SCHEDULE,
  DEFAULT_STUDENTS,
  DEFAULT_EXAMS,
  DEFAULT_ANNOUNCEMENTS
} from '../data/niosData.js';
import { ALL_SYLLABUS_NOTES, ALL_SYLLABUS_VIDEOS } from '../data/syllabusContent.js';

const STORAGE_KEY = 'sjss_nios_store_v3';

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function getDefaults() {
  return {
    portions: clone(DEFAULT_PORTIONS),
    schedule: clone(DEFAULT_SCHEDULE),
    notes: clone(ALL_SYLLABUS_NOTES),
    videos: clone(ALL_SYLLABUS_VIDEOS),
    students: clone(DEFAULT_STUDENTS),
    exams: clone(DEFAULT_EXAMS),
    announcements: clone(DEFAULT_ANNOUNCEMENTS),
    examHistory: [], // { id, examId, examTitle, subjectId, studentName, score, total, date }
    pdfNotes: [], // { id, pdfId, fileName, fileSize, subjectId, topic, disorder, description, uploadedAt }
    homework: [] // { id, title, subjectId, description, dueDate, disorder, status, pdfId, pdfName, pdfSize, createdAt, completedAt }
  };
}

class EduStore {
  constructor() {
    this.data = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaults();
      const parsed = JSON.parse(raw);
      const defs = getDefaults();
      const loadedExams = Array.isArray(parsed.exams) ? parsed.exams : defs.exams;
      // Ensure every default subject mock test exists even for returning users
      const mergedExams = [...loadedExams];
      defs.exams.forEach(defEx => {
        if (!mergedExams.some(e => e.id === defEx.id)) {
          mergedExams.push(defEx);
        }
      });
      return {
        portions: Array.isArray(parsed.portions) ? parsed.portions : defs.portions,
        schedule: Array.isArray(parsed.schedule) ? parsed.schedule : defs.schedule,
        notes: Array.isArray(parsed.notes) ? parsed.notes : defs.notes,
        videos: Array.isArray(parsed.videos) ? parsed.videos : defs.videos,
        students: Array.isArray(parsed.students) ? parsed.students : defs.students,
        exams: mergedExams,
        announcements: Array.isArray(parsed.announcements) ? parsed.announcements : defs.announcements,
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
        pdfNotes: Array.isArray(parsed.pdfNotes) ? parsed.pdfNotes : [],
        homework: Array.isArray(parsed.homework) ? parsed.homework : []
      };
    } catch (e) {
      return getDefaults();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.warn('Could not save to localStorage:', e);
    }
  }

  resetAll() {
    this.data = getDefaults();
    this.save();
  }

  exportJSON() {
    return JSON.stringify(this.data, null, 2);
  }

  sanitizeList(arr, fallback) {
    if (!Array.isArray(arr)) return fallback;
    return arr
      .filter(item => item && typeof item === 'object' && !Array.isArray(item))
      .slice(0, 500)
      .map(item => {
        const clean = {};
        for (const [k, v] of Object.entries(item)) {
          if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
          clean[k] = v;
        }
        return clean;
      });
  }

  importJSON(jsonText) {
    if (typeof jsonText !== 'string' || jsonText.length > 2_000_000) {
      throw new Error('Backup file is invalid or too large.');
    }
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Invalid backup structure.');
    }
    const defs = getDefaults();
    this.data = {
      portions: this.sanitizeList(parsed.portions, defs.portions),
      schedule: this.sanitizeList(parsed.schedule, defs.schedule),
      notes: this.sanitizeList(parsed.notes, defs.notes),
      videos: this.sanitizeList(parsed.videos, defs.videos),
      students: this.sanitizeList(parsed.students, defs.students),
      exams: this.sanitizeList(parsed.exams, defs.exams),
      announcements: this.sanitizeList(parsed.announcements, defs.announcements),
      examHistory: this.sanitizeList(parsed.examHistory, []),
      pdfNotes: this.sanitizeList(parsed.pdfNotes, []),
      homework: this.sanitizeList(parsed.homework, [])
    };
    this.save();
  }

  genId(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  }

  // Portions
  cyclePortionStatus(id) {
    const item = this.data.portions.find(p => p.id === id);
    if (!item) return null;
    const order = ['pending', 'in_progress', 'completed'];
    const idx = order.indexOf(item.status);
    item.status = order[(idx + 1) % order.length];
    this.save();
    return item;
  }

  addPortion(payload) {
    const item = { id: this.genId('por'), status: 'pending', ...payload };
    this.data.portions.push(item);
    this.save();
    return item;
  }

  deletePortion(id) {
    this.data.portions = this.data.portions.filter(p => p.id !== id);
    this.save();
  }

  // Schedule
  addSchedule(payload) {
    const item = { id: this.genId('sch'), ...payload };
    this.data.schedule.push(item);
    this.save();
    return item;
  }

  updateSchedule(id, payload) {
    const idx = this.data.schedule.findIndex(s => s.id === id);
    if (idx === -1) return null;
    this.data.schedule[idx] = { ...this.data.schedule[idx], ...payload };
    this.save();
    return this.data.schedule[idx];
  }

  deleteSchedule(id) {
    this.data.schedule = this.data.schedule.filter(s => s.id !== id);
    this.save();
  }

  // Notes
  toggleBookmarkNote(id) {
    const note = this.data.notes.find(n => n.id === id);
    if (!note) return null;
    note.bookmarked = !note.bookmarked;
    this.save();
    return note;
  }

  // Disorder-Organized PDF Notes
  addPdfNote(payload) {
    const item = {
      id: this.genId('pdfn'),
      uploadedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      ...payload
    };
    this.data.pdfNotes.unshift(item);
    this.save();
    return item;
  }

  deletePdfNote(id) {
    const found = this.data.pdfNotes.find(p => p.id === id);
    this.data.pdfNotes = this.data.pdfNotes.filter(p => p.id !== id);
    this.save();
    return found || null;
  }

  // Homework (Teacher Assign & Parent Track)
  addHomework(payload) {
    const item = {
      id: this.genId('hw'),
      status: 'pending',
      createdAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      completedAt: null,
      ...payload
    };
    this.data.homework.unshift(item);
    this.save();
    return item;
  }

  updateHomework(id, payload) {
    const idx = this.data.homework.findIndex(h => h.id === id);
    if (idx === -1) return null;
    this.data.homework[idx] = { ...this.data.homework[idx], ...payload };
    this.save();
    return this.data.homework[idx];
  }

  toggleHomeworkStatus(id) {
    const item = this.data.homework.find(h => h.id === id);
    if (!item) return null;
    item.status = item.status === 'completed' ? 'pending' : 'completed';
    item.completedAt = item.status === 'completed'
      ? new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
      : null;
    this.save();
    return item;
  }

  deleteHomework(id) {
    const found = this.data.homework.find(h => h.id === id);
    this.data.homework = this.data.homework.filter(h => h.id !== id);
    this.save();
    return found || null;
  }

  addNote(payload) {
    const note = { id: this.genId('note'), bookmarked: false, ...payload };
    this.data.notes.unshift(note);
    this.save();
    return note;
  }

  deleteNote(id) {
    this.data.notes = this.data.notes.filter(n => n.id !== id);
    this.save();
  }

  // Videos
  addVideo(payload) {
    const vid = { id: this.genId('vid'), ...payload };
    this.data.videos.unshift(vid);
    this.save();
    return vid;
  }

  deleteVideo(id) {
    this.data.videos = this.data.videos.filter(v => v.id !== id);
    this.save();
  }

  // Students
  addStudent(payload) {
    const stu = { id: this.genId('stu'), ...payload };
    this.data.students.push(stu);
    this.save();
    return stu;
  }

  updateStudent(id, payload) {
    const idx = this.data.students.findIndex(s => s.id === id);
    if (idx === -1) return null;
    this.data.students[idx] = { ...this.data.students[idx], ...payload };
    this.save();
    return this.data.students[idx];
  }

  deleteStudent(id) {
    this.data.students = this.data.students.filter(s => s.id !== id);
    this.save();
  }

  // Announcements
  addAnnouncement(payload) {
    const ann = { id: this.genId('ann'), date: 'Just now', ...payload };
    this.data.announcements.unshift(ann);
    this.save();
    return ann;
  }

  deleteAnnouncement(id) {
    this.data.announcements = this.data.announcements.filter(a => a.id !== id);
    this.save();
  }

  // Exam history
  recordExamAttempt(attempt) {
    const entry = {
      id: this.genId('att'),
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      ...attempt
    };
    this.data.examHistory.unshift(entry);
    if (this.data.examHistory.length > 30) this.data.examHistory.pop();
    this.save();
    return entry;
  }
}

export const store = new EduStore();
