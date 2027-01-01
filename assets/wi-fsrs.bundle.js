/* Auto-generated classic JS bundle of assets/wi-fsrs/*.js (zero CORS on content:// & file://) */
(function(global){
"use strict";
const __factories = Object.create(null);
const __cache = Object.create(null);
function __def(id, fn) { __factories[id] = fn; }
function __req(id) {
  if (__cache[id]) return __cache[id];
  if (!__factories[id]) throw new Error('Missing bundled module: ' + id);
  const exp = {};
  __cache[id] = exp;
  __factories[id](exp, __req);
  return exp;
}
__def("icons", function(exports, __req) {
/**
 * Deutsch Workbook — Custom Vector SVG Iconography System (src/core/icons.js)
 * Uniform 24×24 viewBox, 2px stroke, round caps/joins (Zero raw OS emojis in UI chrome!).
 * Extensible: add new icons to ICONS and reuse across all 43+ modules via icon('name', size).
 */
const ICONS = {
  // Navigation
  home:          '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9.5"/><path d="M9.5 21v-6a1.5 1.5 0 0 1 1.5-1.5h2a1.5 1.5 0 0 1 1.5 1.5v6"/>',
  book:          '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  'book-open':   '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  layers:        '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/>',
  award:         '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  settings:      '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  user:          '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  'arrow-left':  '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  shift:         '<path d="M12 4 4 13h4.5v7h7v-7H20L12 4z"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right':'<path d="m9 18 6-6-6-6"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  sliders:       '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  'external-link':'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  search:        '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  compass:       '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  info:          '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  eye:           '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off':     '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>',
  'rotate-ccw':  '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
  close:         '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  menu:          '<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>',

  // Audio & Speaking
  volume:        '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  'volume-x':    '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',
  mic:           '<rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/>',
  play:          '<polygon points="6 4 20 12 6 20 6 4"/>',
  pause:         '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  stop:          '<rect x="5" y="5" width="14" height="14" rx="2"/>',
  repeat:        '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  headphones:    '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',

  // Learning & Feedback
  check:         '<polyline points="20 6 9 17 4 12"/>',
  'check-circle':'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  'x-circle':    '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
  alert:         '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
  sparkles:      '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/>',
  lightbulb:     '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  keyboard:      '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="9" x2="6.01" y2="9"/><line x1="10" y1="9" x2="10.01" y2="9"/><line x1="14" y1="9" x2="14.01" y2="9"/><line x1="18" y1="9" x2="18.01" y2="9"/><line x1="8" y1="15" x2="16" y2="15"/>',
  globe:         '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  clock:         '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  calendar:      '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  flame:         '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  zap:           '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  heart:         '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  star:          '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  gamepad:       '<line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/>',

  // System & Data
  sun:           '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon:          '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  download:      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  upload:        '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  trash:         '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  install:       '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 7v6"/><path d="m9 10 3 3 3-3"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
  'wifi-off':    '<line x1="2" y1="2" x2="22" y2="22"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M5 12.55a11 11 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
  lock:          '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  unlock:        '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
  cloud:         '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>'
};

/**
 * Renders a crisp inline SVG icon with uniform 2px stroke.
 * @param {string} name
 * @param {number} [size=20]
 * @param {string} [cls='']
 */
function icon(name, size = 20, cls = '') {
  const path = ICONS[name] || ICONS.book;
  return `<svg class="dw-svg ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}
exports.ICONS = ICONS;
exports.icon = icon;
});
__def("store", function(exports, __req) {
/**
 * Deutsch Workbook — Unified State & Persistence Store (src/core/store.js)
 * Fast synchronous localStorage hydration + async IndexedDB for large datasets,
 * idempotent XP awards, daily streak logic, and offline JSON Backup Export/Import.
 */
const STORAGE_KEY = 'esa_wi_fsrs_state_v1';
const IDB_NAME = 'esa_deutsch_fsrs_db';
const IDB_STORE = 'kv_store';
const IDB_FSRS_CARDS = 'fsrs_cards';
const IDB_FSRS_REVLOG = 'fsrs_revlog';
const IDB_VERSION = 2;

function createDefaultState() {
  return {
    schemaVersion: 1,
    profile: {
      displayName: 'Learner',
      targetGoal: 'ausbildung', // 'ausbildung' | 'goethe' | 'osd' | 'university'
      currentLevel: 'A1',
      supportLang: 'bn',        // 'bn' | 'en' | 'none'
      showEnglish: false,
      showBangla: true,
      theme: 'light',           // 'light' | 'sepia' | 'dark'
      ttsRate: 0.9,
      ttsPitch: 1.0,
      ttsVoiceURI: null,
      sfxEnabled: true
    },
    gamification: {
      totalXP: 0,
      level: 1,
      streakDays: 0,
      lastStudyDate: null,
      awardedIds: []
    },
    lastVisitedApp: null,
    fsrs: {
      cards: {},
      totalReviewed: 0
    },
    fsrsMeta: {
      schemaVersion: 2,
      migratedV2: false,
      desiredRetention: 0.90,
      learnAheadMin: 20,
      dailyNewLimit: 20,
      dailyReviewLimit: 150,
      autoEnrollMistakes: false,
      dueCount: 0,
      totalCards: 0,
      masteredCount: 0,
      totalReviewed: 0,
      today: { date: '', reviewed: 0, newStudied: 0, again: 0, hard: 0, good: 0, easy: 0 }
    },
    pomodoro: null,
    cloudMeta: {
      deletedCards: {},
      lastSyncedAt: 0,
      revision: 0,
      localUpdatedAt: 0,
      pendingChanges: false
    },
    apps: {}
  };
}

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function yesterdayISO() {
  const d = new Date(Date.now() - 86400000);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function computeLevel(xp) {
  // Smooth progressive curve: Lv1=0, Lv2=150, Lv3=350, Lv4=600...
  return Math.max(1, Math.floor(Math.sqrt((Math.max(0, xp) / 75) + 1)));
}

let state = loadState();
const listeners = new Set();

function loadState() {
  const base = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;
    return {
      ...base,
      ...parsed,
      profile: { ...base.profile, ...(parsed.profile || {}) },
      gamification: {
        ...base.gamification,
        ...(parsed.gamification || {}),
        awardedIds: Array.isArray(parsed.gamification?.awardedIds)
          ? parsed.gamification.awardedIds
          : []
      },
      fsrs: {
        cards: parsed.fsrs?.cards && typeof parsed.fsrs.cards === 'object' ? parsed.fsrs.cards : {},
        totalReviewed: Number(parsed.fsrs?.totalReviewed) || 0
      },
      fsrsMeta: {
        ...base.fsrsMeta,
        ...(parsed.fsrsMeta || {}),
        today: { ...base.fsrsMeta.today, ...(parsed.fsrsMeta?.today || {}) }
      },
      pomodoro: parsed.pomodoro && typeof parsed.pomodoro === 'object' ? parsed.pomodoro : null,
      cloudMeta: {
        ...base.cloudMeta,
        ...(parsed.cloudMeta || {}),
        deletedCards: parsed.cloudMeta?.deletedCards && typeof parsed.cloudMeta.deletedCards === 'object'
          ? parsed.cloudMeta.deletedCards
          : {}
      },
      apps: parsed.apps && typeof parsed.apps === 'object' ? parsed.apps : {}
    };
  } catch {
    return base;
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota exceeded or private browsing — fail gracefully
  }
  for (const fn of listeners) {
    try { fn(state); } catch { /* ignore subscriber error */ }
  }
}

/* ---------- IndexedDB Thin Wrapper (Large Logs / Drafts / Notebooks) ---------- */
let idbPromise = null;

function openIDB() {
  if (idbPromise) return idbPromise;
  idbPromise = new Promise((resolve, reject) => {
    try {
      if (typeof window === 'undefined' || !('indexedDB' in window) || !window.indexedDB) {
        return resolve(null);
      }
      const req = window.indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
        if (!db.objectStoreNames.contains(IDB_FSRS_CARDS)) {
          const cardStore = db.createObjectStore(IDB_FSRS_CARDS, { keyPath: 'id' });
          cardStore.createIndex('by_due', 'due', { unique: false });
        }
        if (!db.objectStoreNames.contains(IDB_FSRS_REVLOG)) {
          const logStore = db.createObjectStore(IDB_FSRS_REVLOG, { keyPath: 'seq', autoIncrement: true });
          logStore.createIndex('by_card', 'cardId', { unique: false });
          logStore.createIndex('by_ts', 'ts', { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    } catch {
      resolve(null);
    }
  }).catch(() => null);
  return idbPromise;
}

const store = {
  getState() {
    return state;
  },

  getProfile() {
    return state.profile;
  },

  updateProfile(patch) {
    state.profile = { ...state.profile, ...patch };
    persist();
    return state.profile;
  },

  getGamification() {
    return state.gamification;
  },

  getAppState(appId, defaults = {}) {
    const existing = state.apps[appId] || {};
    return { ...defaults, ...existing };
  },

  setAppState(appId, patch) {
    state.apps[appId] = { ...(state.apps[appId] || {}), ...patch, updatedAt: Date.now() };
    persist();
    return state.apps[appId];
  },

  setLastVisitedApp(appId) {
    state.lastVisitedApp = appId;
    persist();
  },

  recordStudyActivity() {
    const today = todayISO();
    const g = state.gamification;
    if (g.lastStudyDate === today) return g.streakDays;
    if (g.lastStudyDate === yesterdayISO()) {
      g.streakDays = (g.streakDays || 0) + 1;
    } else {
      g.streakDays = 1;
    }
    g.lastStudyDate = today;
    persist();
    return g.streakDays;
  },

  /**
   * Idempotent XP award — prevents XP farming on repeated button clicks.
   * @param {number} amount
   * @param {string} [idempotentKey]
   */
  awardXP(amount, idempotentKey) {
    const pts = Math.max(0, Math.round(Number(amount) || 0));
    if (pts <= 0) return { awarded: false, delta: 0, totalXP: state.gamification.totalXP, levelUp: false };

    const g = state.gamification;
    if (idempotentKey) {
      if (g.awardedIds.includes(idempotentKey)) {
        return { awarded: false, delta: 0, totalXP: g.totalXP, levelUp: false };
      }
      g.awardedIds.push(idempotentKey);
      // Cap stored idempotent history gracefully if huge
      if (g.awardedIds.length > 4000) {
        g.awardedIds = g.awardedIds.slice(-3000);
      }
    }

    const prevLv = g.level || 1;
    g.totalXP = (g.totalXP || 0) + pts;
    g.level = computeLevel(g.totalXP);
    this.recordStudyActivity();
    persist();

    return {
      awarded: true,
      delta: pts,
      totalXP: g.totalXP,
      level: g.level,
      levelUp: g.level > prevLv
    };
  },

  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  exportBackupJSON() {
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      platform: 'Deutsch Workbook',
      data: state
    }, null, 2);
  },

  async exportFullBackupJSON() {
    const cards = await this.idbGetAllFsrsCards();
    const revlog = await this.idbGetAllFsrsRevlog();
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      platform: 'Deutsch Workbook',
      schemaVersion: 2,
      data: state,
      fsrsV2: {
        meta: state.fsrsMeta,
        cards,
        revlog
      }
    }, null, 2);
  },

  async importBackupJSON(rawText) {
    const parsed = JSON.parse(rawText);
    const incoming = parsed?.data || parsed;
    if (!incoming || typeof incoming !== 'object' || !incoming.profile) {
      throw new Error('Invalid Deutsch Workbook backup file.');
    }
    const base = createDefaultState();
    state = {
      ...base,
      ...incoming,
      profile: { ...base.profile, ...(incoming.profile || {}) },
      gamification: {
        ...base.gamification,
        ...(incoming.gamification || {}),
        awardedIds: Array.isArray(incoming.gamification?.awardedIds)
          ? incoming.gamification.awardedIds
          : []
      },
      fsrs: {
        cards: incoming.fsrs?.cards && typeof incoming.fsrs.cards === 'object' ? incoming.fsrs.cards : {},
        totalReviewed: Number(incoming.fsrs?.totalReviewed) || 0
      },
      fsrsMeta: {
        ...base.fsrsMeta,
        ...(incoming.fsrsMeta || parsed?.fsrsV2?.meta || {}),
        today: { ...base.fsrsMeta.today, ...(incoming.fsrsMeta?.today || parsed?.fsrsV2?.meta?.today || {}) }
      },
      pomodoro: incoming.pomodoro && typeof incoming.pomodoro === 'object' ? incoming.pomodoro : null,
      cloudMeta: {
        ...base.cloudMeta,
        ...(incoming.cloudMeta || {}),
        deletedCards: incoming.cloudMeta?.deletedCards && typeof incoming.cloudMeta.deletedCards === 'object'
          ? incoming.cloudMeta.deletedCards
          : {}
      },
      apps: incoming.apps && typeof incoming.apps === 'object' ? incoming.apps : {}
    };

    if (parsed?.fsrsV2 && Array.isArray(parsed.fsrsV2.cards)) {
      await this.idbClearFsrs();
      await this.idbBulkPutFsrsCards(parsed.fsrsV2.cards);
      if (Array.isArray(parsed.fsrsV2.revlog) && parsed.fsrsV2.revlog.length) {
        await this.idbBulkPutFsrsRevlog(parsed.fsrsV2.revlog);
      }
      state.fsrsMeta.migratedV2 = true;
    } else if (Object.keys(state.fsrs.cards).length > 0) {
      // Legacy v1 backup -> trigger clean v1->v2 migration on next fsrs sync
      state.fsrsMeta.migratedV2 = false;
    }

    persist();
    return state;
  },

  recordCardDeleted(cardId, ts = Date.now()) {
    if (!cardId) return;
    if (!state.cloudMeta || typeof state.cloudMeta !== 'object') {
      state.cloudMeta = { deletedCards: {}, lastSyncedAt: 0, revision: 0, localUpdatedAt: ts, pendingChanges: true };
    }
    if (!state.cloudMeta.deletedCards || typeof state.cloudMeta.deletedCards !== 'object') {
      state.cloudMeta.deletedCards = {};
    }
    state.cloudMeta.deletedCards[String(cardId)] = Number(ts) || Date.now();
  },

  clearCardDeleted(cardId) {
    if (!cardId || !state.cloudMeta?.deletedCards) return;
    delete state.cloudMeta.deletedCards[String(cardId)];
  },

  async applyMergedSnapshot({ state: mergedState, cards = [], revlog = [] } = {}) {
    if (!mergedState || typeof mergedState !== 'object') return state;
    const base = createDefaultState();
    state = {
      ...base,
      ...mergedState,
      profile: { ...base.profile, ...(mergedState.profile || {}) },
      gamification: {
        ...base.gamification,
        ...(mergedState.gamification || {}),
        awardedIds: Array.isArray(mergedState.gamification?.awardedIds) ? mergedState.gamification.awardedIds : []
      },
      fsrs: {
        cards: {},
        totalReviewed: Number(mergedState.fsrs?.totalReviewed) || 0
      },
      fsrsMeta: {
        ...base.fsrsMeta,
        ...(mergedState.fsrsMeta || {}),
        today: { ...base.fsrsMeta.today, ...(mergedState.fsrsMeta?.today || {}) }
      },
      pomodoro: mergedState.pomodoro && typeof mergedState.pomodoro === 'object' ? mergedState.pomodoro : state.pomodoro,
      cloudMeta: {
        ...base.cloudMeta,
        ...(mergedState.cloudMeta || {}),
        deletedCards: mergedState.cloudMeta?.deletedCards && typeof mergedState.cloudMeta.deletedCards === 'object'
          ? mergedState.cloudMeta.deletedCards
          : {}
      },
      apps: mergedState.apps && typeof mergedState.apps === 'object' ? mergedState.apps : {}
    };

    await this.idbClearFsrs();
    if (Array.isArray(cards) && cards.length > 0) {
      await this.idbBulkPutFsrsCards(cards);
    }
    if (Array.isArray(revlog) && revlog.length > 0) {
      await this.idbBulkPutFsrsRevlog(revlog);
    }
    state.fsrsMeta.migratedV2 = true;
    persist();
    return state;
  },

  resetAll() {
    state = createDefaultState();
    persist();
    this.idbClear().catch(() => {});
    this.idbClearFsrs().catch(() => {});
  },

  /* ---------- IndexedDB FSRS v2 Stores (fsrs_cards & fsrs_revlog) ---------- */
  async idbGetAllFsrsCards() {
    const db = await openIDB();
    if (!db || !db.objectStoreNames.contains(IDB_FSRS_CARDS)) return [];
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_FSRS_CARDS, 'readonly');
      const req = tx.objectStore(IDB_FSRS_CARDS).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve([]);
    });
  },

  async idbPutFsrsCard(card) {
    const db = await openIDB();
    if (!db || !db.objectStoreNames.contains(IDB_FSRS_CARDS)) return false;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_FSRS_CARDS, 'readwrite');
      tx.objectStore(IDB_FSRS_CARDS).put(card);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  },

  async idbBulkPutFsrsCards(cards) {
    const db = await openIDB();
    if (!db || !db.objectStoreNames.contains(IDB_FSRS_CARDS)) return false;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_FSRS_CARDS, 'readwrite');
      const st = tx.objectStore(IDB_FSRS_CARDS);
      for (const c of (cards || [])) st.put(c);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  },

  async idbDeleteFsrsCard(id) {
    const db = await openIDB();
    if (!db || !db.objectStoreNames.contains(IDB_FSRS_CARDS)) return false;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_FSRS_CARDS, 'readwrite');
      tx.objectStore(IDB_FSRS_CARDS).delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  },

  async idbAppendFsrsRevlog(entry) {
    const db = await openIDB();
    if (!db || !db.objectStoreNames.contains(IDB_FSRS_REVLOG)) return null;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_FSRS_REVLOG, 'readwrite');
      const req = tx.objectStore(IDB_FSRS_REVLOG).add(entry);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  },

  async idbDeleteFsrsRevlog(seq) {
    const db = await openIDB();
    if (!db || !db.objectStoreNames.contains(IDB_FSRS_REVLOG) || seq == null) return false;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_FSRS_REVLOG, 'readwrite');
      tx.objectStore(IDB_FSRS_REVLOG).delete(seq);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  },

  async idbBulkPutFsrsRevlog(entries) {
    const db = await openIDB();
    if (!db || !db.objectStoreNames.contains(IDB_FSRS_REVLOG)) return false;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_FSRS_REVLOG, 'readwrite');
      const st = tx.objectStore(IDB_FSRS_REVLOG);
      for (const e of (entries || [])) st.put(e);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  },

  async idbGetAllFsrsRevlog() {
    const db = await openIDB();
    if (!db || !db.objectStoreNames.contains(IDB_FSRS_REVLOG)) return [];
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_FSRS_REVLOG, 'readonly');
      const req = tx.objectStore(IDB_FSRS_REVLOG).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve([]);
    });
  },

  async idbClearFsrs() {
    const db = await openIDB();
    if (!db) return false;
    return new Promise((resolve) => {
      const names = [IDB_FSRS_CARDS, IDB_FSRS_REVLOG].filter((n) => db.objectStoreNames.contains(n));
      if (!names.length) return resolve(true);
      const tx = db.transaction(names, 'readwrite');
      for (const n of names) tx.objectStore(n).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  },

  async idbGet(key) {
    const db = await openIDB();
    if (!db) return null;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => resolve(null);
    });
  },

  async idbSet(key, value) {
    const db = await openIDB();
    if (!db) return false;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(value, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  },

  async idbDelete(key) {
    const db = await openIDB();
    if (!db) return false;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  },

  async idbClear() {
    const db = await openIDB();
    if (!db) return false;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }
};
exports.store = store;
});
__def("audio", function(exports, __req) {
/**
 * Deutsch Workbook — German Audio, TTS & Warm Acoustic SFX Engine (src/core/audio.js)
 * Built specifically for Android Chrome stability & Tactile Warm Editorial sound craft:
 *  - Computed onend safety timeout so Android TTS loops NEVER freeze.
 *  - Warm Wooden Marimba & Soft Bell 0-KB Web Audio synthesis (zero harsh raw beeps!).
 */
const { store } = __req("store");
const { icon } = __req("icons");

const VOICE_BANNER_KEY = 'dw_tts_voice_banner_v1';
let voices = [];
let voicesSettled = false;
let voiceBannerShown = false;
let runToken = 0;
let speaking = false;
let seqPaused = false;
let activeDone = null;
let audioCtx = null;
const stateListeners = new Set();

function notify(isSpeaking) {
  speaking = isSpeaking;
  for (const fn of stateListeners) {
    try { fn(speaking); } catch { /* ignore */ }
  }
}

function hasTTS() {
  return typeof window !== 'undefined' && !!window.speechSynthesis;
}

function refreshVoices() {
  if (!hasTTS()) {
    voicesSettled = true;
    return [];
  }
  voices = window.speechSynthesis.getVoices() || [];
  if (voices.length > 0) voicesSettled = true;
  return voices;
}

if (hasTTS()) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
  setTimeout(() => {
    refreshVoices();
    voicesSettled = true;
  }, 450);
} else {
  voicesSettled = true;
}

function isVoiceBannerDismissed() {
  try {
    return localStorage.getItem(VOICE_BANNER_KEY) === '1';
  } catch {
    return false;
  }
}

function mountMissingVoiceBanner({ force = false } = {}) {
  if (typeof document === 'undefined') return false;
  if (!force && (voiceBannerShown || isVoiceBannerDismissed())) return false;
  if (document.getElementById('dw-tts-voice-banner')) return true;

  voiceBannerShown = true;
  const el = document.createElement('aside');
  el.id = 'dw-tts-voice-banner';
  el.className = 'dw-tts-banner dw-reveal-smooth';
  el.setAttribute('role', 'status');
  el.setAttribute('data-feat', 'F08');
  el.setAttribute('data-wi-no-inspect', 'true');
  el.innerHTML = `
    <span class="dw-tts-banner-ic" aria-hidden="true">${icon('volume-x', 17)}</span>
    <div class="dw-tts-banner-txt dw-bn">
      <strong>জার্মান ভয়েস প্যাক পাওয়া যায়নি</strong>
      <span>— ফোনের <code>Android Settings → Text-to-Speech → German (Germany)</code> ইনস্টল করুন।</span>
    </div>
    <button type="button" class="dw-tts-banner-close" aria-label="বার্তাটি বন্ধ করুন">${icon('close', 16)}</button>
  `;
  el.querySelector('.dw-tts-banner-close')?.addEventListener('click', () => {
    try { localStorage.setItem(VOICE_BANNER_KEY, '1'); } catch { /* ignore */ }
    el.remove();
  });

  const host = document.getElementById('dw-main') || document.getElementById('app') || document.body;
  if (host === document.body) document.body.appendChild(el);
  else host.prepend(el);
  return true;
}

function getAC() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/** Synthesizes a warm marimba/bell note (fundamental sine + soft 2nd harmonic) */
function marimbaNote(freq, dur = 0.18, vol = 0.13, delay = 0, freqEnd = null) {
  if (!store.getProfile().sfxEnabled) return;
  const ac = getAC();
  if (!ac) return;
  const now = ac.currentTime + delay;

  const osc1 = ac.createOscillator();
  const osc2 = ac.createOscillator();
  const gain1 = ac.createGain();
  const gain2 = ac.createGain();

  osc1.type = 'sine';
  osc2.type = 'triangle';
  osc1.frequency.setValueAtTime(freq, now);
  osc2.frequency.setValueAtTime(freq * 2, now);
  if (freqEnd) {
    osc1.frequency.exponentialRampToValueAtTime(freqEnd, now + dur);
    osc2.frequency.exponentialRampToValueAtTime(freqEnd * 2, now + dur);
  }

  gain1.gain.setValueAtTime(0.0001, now);
  gain1.gain.linearRampToValueAtTime(vol, now + 0.008);
  gain1.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  gain2.gain.setValueAtTime(0.0001, now);
  gain2.gain.linearRampToValueAtTime(vol * 0.22, now + 0.006);
  gain2.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.55);

  osc1.connect(gain1); gain1.connect(ac.destination);
  osc2.connect(gain2); gain2.connect(ac.destination);

  osc1.start(now); osc2.start(now);
  osc1.stop(now + dur + 0.02); osc2.stop(now + dur + 0.02);
}

/** Synthesizes a soft filtered air/paper sweep (for card flips) */
function paperBrush(dur = 0.065, vol = 0.05) {
  if (!store.getProfile().sfxEnabled) return;
  const ac = getAC();
  if (!ac) return;
  const len = Math.max(1, Math.floor(ac.sampleRate * dur));
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);

  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1100;
  filter.Q.value = 1.4;
  const gain = ac.createGain();
  gain.gain.value = vol;

  src.connect(filter); filter.connect(gain); gain.connect(ac.destination);
  src.start();
}

function pickGermanVoice(preferredURI, preferRegion = 'de-DE') {
  const list = voices.length ? voices : refreshVoices();
  if (preferredURI) {
    const exact = list.find((v) => v.voiceURI === preferredURI);
    if (exact) return exact;
  }
  const regionMatch = list.find((v) => v.lang && v.lang.toLowerCase() === preferRegion.toLowerCase());
  if (regionMatch) return regionMatch;
  return list.find((v) => /^de(?:-|_|$)/i.test(v.lang || '')) || null;
}

const audio = {
  isSupported() {
    return hasTTS();
  },

  isSpeaking() {
    return speaking;
  },

  getGermanVoices() {
    const list = voices.length ? voices : refreshVoices();
    return list.filter((v) => /^de(?:-|_|$)/i.test(v.lang || ''));
  },

  hasGermanVoice() {
    return this.getGermanVoices().length > 0;
  },

  showMissingVoiceBanner(opts = {}) {
    return mountMissingVoiceBanner(opts);
  },

  dismissMissingVoiceBanner() {
    try { localStorage.setItem(VOICE_BANNER_KEY, '1'); } catch { /* ignore */ }
    document.getElementById('dw-tts-voice-banner')?.remove();
  },

  onStateChange(fn) {
    stateListeners.add(fn);
    return () => stateListeners.delete(fn);
  },

  stopAll() {
    runToken++;
    seqPaused = false;
    if (activeDone) {
      const prev = activeDone;
      activeDone = null;
      prev(false);
    }
    if (hasTTS()) {
      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.resume();
      } catch { /* ignore */ }
    }
    notify(false);
  },

  pause() {
    seqPaused = true;
    if (hasTTS()) {
      try { window.speechSynthesis.pause(); } catch { /* ignore */ }
    }
  },

  resume() {
    seqPaused = false;
    if (hasTTS()) {
      try { window.speechSynthesis.resume(); } catch { /* ignore */ }
    }
  },

  speak(text, opts = {}) {
    const clean = String(text || '').trim();
    if (!clean) return Promise.resolve(false);

    const lang = opts.lang || 'de-DE';
    const isGerman = /^de/i.test(lang);

    if (!opts.keepQueue) {
      runToken++;
      if (activeDone) {
        const prev = activeDone;
        activeDone = null;
        prev(false);
      }
      if (hasTTS()) {
        try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
      }
    }
    const myToken = opts._token ?? runToken;

    // F08: If TTS is unsupported on device, show non-blocking one-time banner & preserve brief visual highlight
    if (!hasTTS()) {
      if (isGerman) mountMissingVoiceBanner();
      notify(true);
      return new Promise((resolve) => {
        let finished = false;
        const done = (ok) => {
          if (finished) return;
          finished = true;
          if (activeDone === done) activeDone = null;
          if (myToken === runToken) notify(false);
          resolve(ok && myToken === runToken);
        };
        activeDone = done;
        setTimeout(() => done(true), 420);
      });
    }

    const prof = store.getProfile();
    let esaRate = null;
    try {
      const rRaw = Number(localStorage.getItem('esa-deutsch-rate'));
      if (rRaw === 0.7 || rRaw === 1 || rRaw === 1.3) esaRate = rRaw;
      else if (localStorage.getItem('esa-deutsch-slow') === '1') esaRate = 0.7;
    } catch { /* ignore */ }
    const defaultRate = esaRate ?? (prof.ttsRate ?? 1.0);
    const rate = Math.max(0.7, Math.min(1.3, Number(opts.rate ?? defaultRate)));
    const pitch = Math.max(0.6, Math.min(1.4, Number(opts.pitch ?? prof.ttsPitch ?? 1.0)));

    return new Promise((resolve) => {
      if (myToken !== runToken) return resolve(false);

      const u = new SpeechSynthesisUtterance(clean);
      u.lang = lang;
      u.rate = rate;
      u.pitch = pitch;

      if (isGerman) {
        const v = pickGermanVoice(opts.voiceURI ?? prof.ttsVoiceURI, lang);
        if (v) {
          u.voice = v;
        } else if (voicesSettled) {
          mountMissingVoiceBanner();
        }
      }

      let finished = false;
      const timeoutMs = Math.max(2400, Math.round((clean.length * 165) / rate));
      let guardId = null;

      const done = (ok) => {
        if (finished) return;
        finished = true;
        clearTimeout(guardId);
        if (activeDone === done) activeDone = null;
        if (myToken === runToken) notify(false);
        resolve(ok && myToken === runToken);
      };
      activeDone = done;

      u.onstart = () => { if (myToken === runToken) notify(true); };
      u.onend = () => done(true);
      u.onerror = () => {
        if (isGerman && !this.hasGermanVoice()) mountMissingVoiceBanner();
        done(false);
      };

      guardId = setTimeout(() => done(true), timeoutMs);
      notify(true);

      // Tiny 35ms settle prevents Android Chrome speechSynthesis.cancel() from interrupting the new utterance!
      setTimeout(() => {
        if (finished || myToken !== runToken) return;
        try {
          window.speechSynthesis.speak(u);
        } catch {
          if (isGerman) mountMissingVoiceBanner();
          done(false);
        }
      }, opts.keepQueue ? 0 : 35);
    });
  },

  async speakSequence(items, opts = {}) {
    this.stopAll();
    const myToken = runToken;

    for (let i = 0; i < items.length; i++) {
      if (myToken !== runToken) return false;
      const item = typeof items[i] === 'string' ? { text: items[i] } : items[i];
      opts.onStep?.(i, item);
      item.onItem?.(i);

      if (item.text) {
        const ok = await this.speak(item.text, {
          ...opts,
          ...item,
          keepQueue: true,
          _token: myToken
        });
        if (!ok || myToken !== runToken) return false;
      }

      const gap = item.pauseMs ?? opts.pauseMs ?? 0;
      if (gap > 0) {
        let rem = gap;
        while (rem > 0 && myToken === runToken) {
          await new Promise((r) => setTimeout(r, 80));
          if (!seqPaused && !document.hidden) rem -= 80;
        }
      }
    }
    return myToken === runToken;
  },

  /* ---------- Warm Wooden Marimba & Soft Bell 0-KB Acoustic SFX ---------- */
  sfx: {
    tap()   { marimbaNote(640, 0.032, 0.06, 0, 420); },
    flip()  { paperBrush(0.065, 0.05); },
    ok()    { marimbaNote(523.25, 0.14, 0.12, 0); marimbaNote(659.25, 0.22, 0.13, 0.085); },
    bad()   { marimbaNote(240, 0.10, 0.08, 0, 210); marimbaNote(195, 0.14, 0.08, 0.09, 175); },
    level() { [523.25, 659.25, 783.99, 1174.66].forEach((f, i) => marimbaNote(f, 0.24, 0.11, i * 0.075)); },
    gong()  { marimbaNote(523.25, 0.78, 0.15, 0); marimbaNote(783.99, 0.68, 0.08, 0.02); }
  }
};

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  });
}
exports.audio = audio;
});
__def("ui", function(exports, __req) {
/**
 * Deutsch Workbook — Reusable Native-Feel UI Kit v2.0 (src/core/ui.js)
 * Zero browser alert(), confirm(), or prompt()! Zero raw OS emojis in system chrome!
 * Provides bottom-sheet modals, Focus Drill Feedback Drawer, shimmer skeletons,
 * dual-encoded der/die/das badges (● ◆ ■ ▲), animated audio pills,
 * universal [ä][ö][ü][ß] caret-preserving bar, and scoped CSS loader.
 */
const { audio } = __req("audio");
const { icon } = __req("icons");

const loadedCSS = new Set();
let activeModalClose = null;

const GENDER_SYMBOLS = {
  m:  { sym: '●', label: 'Maskulin' },
  f:  { sym: '◆', label: 'Feminin' },
  n:  { sym: '■', label: 'Neutrum' },
  pl: { sym: '▲', label: 'Plural' }
};

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBnDigits(n) {
  return String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

let autoIdSeq = 0;
function nextUid(prefix) {
  autoIdSeq += 1;
  return `${prefix}-${autoIdSeq}`;
}

function esc(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function inferGender(article, gender) {
  if (gender) return gender;
  const a = String(article || '').trim().toLowerCase();
  if (a === 'der') return 'm';
  if (a === 'das') return 'n';
  if (a === 'die') return 'f';
  return '';
}

const ui = {
  esc,

  /**
   * Locks #dw-main scrollTop across synchronous DOM redraws so clicking Reveal,
   * toggles, or local buttons NEVER jolts the page or loses the user's eye position!
   */
  preserveScroll(fn) {
    const main = document.getElementById('dw-main');
    if (main && main.scrollHeight > main.clientHeight + 2) {
      const y = main.scrollTop;
      const result = fn();
      main.scrollTop = y;
      requestAnimationFrame(() => { main.scrollTop = y; });
      return result;
    }
    const wy = typeof window !== 'undefined' ? (window.scrollY || document.documentElement.scrollTop || 0) : 0;
    const result = fn();
    if (typeof window !== 'undefined') {
      window.scrollTo(0, wy);
      requestAnimationFrame(() => { window.scrollTo(0, wy); });
    }
    return result;
  },

  /** Lazy-loads a module's scoped stylesheet once */
  loadScopedCSS(id, href) {
    if (loadedCSS.has(id)) return Promise.resolve();
    return new Promise((resolve) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.dataset.dwCss = id;
      link.onload = () => { loadedCSS.add(id); resolve(); };
      link.onerror = () => resolve();
      document.head.appendChild(link);
    });
  },

  /** Non-blocking modern top-right Sonner-style toast notification */
  toast(message, kind = 'info', duration = 2600) {
    let root = document.getElementById('dw-toast-root');
    if (!root && typeof document !== 'undefined' && document.body) {
      root = document.createElement('div');
      root.id = 'dw-toast-root';
      root.className = 'dw-toast-root';
      root.setAttribute('aria-live', 'polite');
      root.setAttribute('aria-atomic', 'true');
      document.body.appendChild(root);
    }
    if (!root) return;
    const icName = kind === 'success' ? 'check-circle' : (kind === 'error' || kind === 'warn') ? 'alert' : 'sparkles';
    const el = document.createElement('div');
    el.className = `dw-toast ${kind !== 'info' ? 'is-' + kind : ''}`;
    el.setAttribute('role', 'status');
    el.innerHTML = `<span class="dw-toast-ic" aria-hidden="true">${icon(icName, 16)}</span><span>${esc(String(message || ''))}</span>`;
    root.appendChild(el);

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      el.style.transition = 'opacity 180ms ease, transform 180ms ease';
      el.style.opacity = '0';
      el.style.transform = 'translateX(22px)';
      setTimeout(() => el.remove(), 190);
    };

    el.addEventListener('click', dismiss);
    setTimeout(dismiss, duration);
  },

  hasOpenModal() {
    return typeof activeModalClose === 'function';
  },

  closeModal() {
    if (activeModalClose) {
      const fn = activeModalClose;
      activeModalClose = null;
      fn();
    }
  },

  /**
   * Opens a native slide-up bottom sheet modal.
   * @param {object} opts
   * @param {string} opts.title
   * @param {string} opts.bodyHtml
   * @param {Array<{label:string, variant?:string, onClick?:function, close?:boolean}>} [opts.actions]
   * @param {boolean} [opts.dismissible=true]
   * @param {function} [opts.onDismiss]
   */
  modal({ title = '', bodyHtml = '', content = null, actions = [], dismissible = true, onDismiss = null, onClose = null } = {}) {
    this.closeModal();
    let root = document.getElementById('dw-modal-root');
    if (!root && typeof document !== 'undefined' && document.body) {
      root = document.createElement('div');
      root.id = 'dw-modal-root';
      root.className = 'dw-modal-root';
      root.hidden = true;
      document.body.appendChild(root);
    }
    if (!root) return () => {};

    root.hidden = false;
    root.innerHTML = `
      <div class="dw-modal-sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <div class="dw-modal-head">
          <h3 class="dw-modal-title">${esc(title)}</h3>
          ${dismissible ? `<button type="button" class="dw-modal-close" data-dw-close aria-label="Close">${icon('close', 18)}</button>` : ''}
        </div>
        <div class="dw-modal-body">${bodyHtml}</div>
        ${actions.length ? `<div class="dw-modal-actions">${actions.map((a, i) => `
          <button type="button" class="dw-btn dw-btn-${a.variant || 'secondary'}" data-dw-act="${i}">${esc(a.label)}</button>
        `).join('')}</div>` : ''}
      </div>
    `;

    if (content instanceof Node) {
      const bodyEl = root.querySelector('.dw-modal-body');
      if (bodyEl) bodyEl.appendChild(content);
    }

    let closed = false;
    const onRootClick = (e) => {
      if (dismissible && (e.target === root || e.target.closest('[data-dw-close]'))) {
        close(true);
      }
    };

    const close = (byDismiss = false) => {
      if (closed) return;
      closed = true;
      root.removeEventListener('click', onRootClick);
      root.hidden = true;
      root.innerHTML = '';
      if (activeModalClose === close) activeModalClose = null;
      window.dispatchEvent(new Event('dw:overlay-close'));
      if (byDismiss && typeof onDismiss === 'function') onDismiss();
      if (typeof onClose === 'function') onClose(byDismiss);
    };
    activeModalClose = close;
    window.dispatchEvent(new Event('dw:overlay-open'));

    if (dismissible) {
      root.addEventListener('click', onRootClick);
    }

    root.querySelectorAll('[data-dw-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.sfx.tap();
        const act = actions[Number(btn.dataset.dwAct)];
        if (act?.onClick) act.onClick(close);
        if (act?.close !== false) close(false);
      });
    });

    return close;
  },

  /** Backwards-compatible alias for ui.modal() */
  openModal(opts) {
    return this.modal(opts);
  },

  /** Promise-based native confirmation bottom sheet (replaces browser confirm()) */
  confirmSheet({
    title = 'Confirm',
    message = '',
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    danger = false
  } = {}) {
    return new Promise((resolve) => {
      let settled = false;
      const done = (val) => {
        if (settled) return;
        settled = true;
        resolve(val);
      };
      this.modal({
        title,
        bodyHtml: `<p class="dw-bn" style="margin:0;color:var(--text-secondary);font-size:0.94rem;line-height:1.65">${esc(message)}</p>`,
        dismissible: true,
        onDismiss: () => done(false),
        actions: [
          { label: cancelLabel, variant: 'secondary', onClick: () => done(false) },
          { label: confirmLabel, variant: danger ? 'danger' : 'primary', onClick: () => done(true) }
        ]
      });
    });
  },

  /**
   * Unified Focus-Drill Slide-Up Feedback Drawer (docs/05-ui-ux-patterns-and-motion.md)
   * Provides consistent marimba SFX, German answer audio replay, Bangla/English tip & Continue CTA.
   */
  showFeedbackDrawer({
    ok = true,
    title = '',
    correctDe = '',
    tipBn = '',
    tipEn = '',
    xpDelta = 0,
    continueLabel = 'Weiter · Continue',
    onContinue = null,
    playSfx = true
  } = {}) {
    this.closeModal();
    const root = document.getElementById('dw-modal-root');
    if (!root) return () => {};

    if (playSfx) {
      if (ok) audio.sfx.ok();
      else audio.sfx.bad();
    }

    const heading = title || (ok ? 'Richtig! Great job!' : 'Nicht ganz — Schau mal:');
    const statusCls = ok ? 'is-success' : 'is-error';
    const icName = ok ? 'check-circle' : 'alert';

    root.hidden = false;
    root.innerHTML = `
      <div class="dw-modal-sheet dw-feedback-sheet ${statusCls}" role="dialog" aria-modal="true" aria-label="${esc(heading)}">
        <div class="dw-fb-head">
          ${icon(icName, 22)}
          <span style="flex:1">${esc(heading)}</span>
          ${xpDelta > 0 ? `<span class="dw-badge dw-badge-live dw-num">+${Number(xpDelta)} XP</span>` : ''}
        </div>
        ${correctDe ? `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:var(--radius-sm);padding:10px 12px;margin-bottom:10px">
            <div style="font-size:1.02rem;font-weight:800;color:var(--text-primary)">${esc(correctDe)}</div>
            <div id="dw-fb-audio-slot"></div>
          </div>
        ` : ''}
        ${tipBn ? `<div class="dw-bn" style="font-size:0.9rem;color:var(--text-primary);margin-bottom:4px">${esc(tipBn)}</div>` : ''}
        ${tipEn ? `<div style="font-size:0.84rem;color:var(--text-secondary);line-height:1.5;margin-bottom:6px">${esc(tipEn)}</div>` : ''}
        <div style="margin-top:14px">
          <button type="button" class="dw-btn ${ok ? 'dw-btn-success' : 'dw-btn-primary'} dw-btn-full" id="dw-fb-next">
            <span>${esc(continueLabel)}</span>
            ${icon('arrow-right', 18)}
          </button>
        </div>
      </div>
    `;

    if (correctDe) {
      const slot = root.querySelector('#dw-fb-audio-slot');
      if (slot) slot.appendChild(this.createAudioPill(correctDe, { ariaLabel: `Listen: ${correctDe}` }));
    }

    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      root.hidden = true;
      root.innerHTML = '';
      if (activeModalClose === close) activeModalClose = null;
      window.dispatchEvent(new Event('dw:overlay-close'));
    };
    activeModalClose = close;
    window.dispatchEvent(new Event('dw:overlay-open'));

    root.querySelector('#dw-fb-next')?.addEventListener('click', () => {
      audio.sfx.tap();
      close();
      if (typeof onContinue === 'function') onContinue();
    });

    return close;
  },

  /**
   * Renders a German noun obeying the Mandatory Dual-Encoded Gender Color & Plural Rule:
   *  der ● (#1D4ED8) · die ◆ (#BE123C) · das ■ (#15803D) · Plural ▲ (#B45309)
   * Pass { masked: true } in article-recall tests so color never leaks the answer!
   */
  renderNounBadge({ article = '', gender = '', noun = '', plural = '', showPlural = true, masked = false } = {}) {
    const g = inferGender(article, gender);
    const meta = GENDER_SYMBOLS[g] || GENDER_SYMBOLS.m;

    let artHtml = '';
    if (masked) {
      artHtml = `<span class="dw-art dw-gender-masked" aria-label="Hidden article">?</span>`;
    } else if (article) {
      artHtml = `<span class="dw-art dw-g-${esc(g || 'm')}" title="${esc(meta.label)}"><span class="dw-art-sym" aria-hidden="true">${meta.sym}</span><span>${esc(article)}</span></span>`;
    }

    const plHtml = !masked && showPlural && plural
      ? `<span class="dw-plural">(Pl: ${esc(plural)})</span>`
      : '';

    return `<span class="dw-noun">${artHtml}${noun ? `<span>${esc(noun)}</span>` : ''}${plHtml}</span>`;
  },

  /** Renders an inline prose German noun with subtle semantic gender underline */
  renderInlineNoun({ text = '', gender = 'm', masked = false } = {}) {
    if (masked) return `<span style="font-weight:700">${esc(text)}</span>`;
    return `<span class="dw-inline-noun dw-ul-${esc(gender || 'm')}">${esc(text)}</span>`;
  },

  /**
   * Global Scroll-Safe Input Guard for Android Chrome:
   * Prevents accidental soft-keyboard popups when scrolling over <input>/<textarea>.
   */
  initScrollSafeInputs() {
    if (window.__dwScrollGuardReady) return;
    window.__dwScrollGuardReady = true;

    let startX = 0;
    let startY = 0;
    let dragged = false;

    document.addEventListener('touchstart', (e) => {
      const t = e.touches && e.touches[0];
      if (!t) return;
      startX = t.clientX;
      startY = t.clientY;
      dragged = false;
    }, { passive: true, capture: true });

    document.addEventListener('touchmove', (e) => {
      const t = e.touches && e.touches[0];
      if (!t) return;
      if (Math.abs(t.clientX - startX) > 8 || Math.abs(t.clientY - startY) > 8) {
        dragged = true;
      }
    }, { passive: true, capture: true });

    document.addEventListener('touchend', (e) => {
      if (!dragged) return;
      const el = e.target;
      // Only block accidental focus on UNFOCUSED inputs during scroll; never blur an active typing input!
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && document.activeElement !== el) {
        e.preventDefault();
      }
    }, { passive: false, capture: true });
  },

  /**
   * Legacy inline umlaut bar hook — superseded by the universal floating
   * German Keyboard Accessory Bar (#dw-kbd-bar in src/core/german-keyboard-bar.js)
   * which auto-docks above the soft keyboard for ALL text inputs across A1→B2.
   * Kept as a zero-height backwards-compatible no-op so legacy/future callers never crash.
   * @param {HTMLInputElement|HTMLTextAreaElement} [_inputEl]
   */
  createUmlautBar(_inputEl) {
    const noop = document.createElement('span');
    noop.className = 'dw-umlaut-legacy-noop';
    noop.hidden = true;
    noop.setAttribute('aria-hidden', 'true');
    return noop;
  },

  /** Creates a reactive German TTS audio button with animated 3-bar soundwave */
  createAudioPill(text, opts = {}) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dw-audio-pill';
    btn.setAttribute('aria-label', opts.ariaLabel || `Play German audio: ${text}`);
    btn.innerHTML = `<span class="dw-audio-ic">${icon('volume', 16)}</span><span class="dw-wave" aria-hidden="true"><i></i><i></i><i></i></span>${opts.label ? `<span>${esc(opts.label)}</span>` : ''}`;
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      btn.classList.add('is-speaking');
      await audio.speak(text, opts);
      btn.classList.remove('is-speaking');
    });
    return btn;
  },

  /** Shimmer skeleton layout for zero-spinner native transitions */
  renderSkeleton(count = 3) {
    const cards = Array.from({ length: Math.max(1, count) }, () => '<div class="dw-skel dw-skel-card"></div>').join('');
    return `
      <div class="dw-page" aria-busy="true" aria-label="Loading module">
        <div class="dw-skel" style="height:108px"></div>
        ${cards}
      </div>
    `;
  },

  /** Clean reusable editorial empty state card */
  renderEmptyState({ iconName = 'book-open', title = 'Nothing here yet', message = '', ctaLabel = '', ctaId = 'dw-empty-cta' } = {}) {
    return `
      <div class="dw-card" style="text-align:center;padding:28px 18px">
        <div class="dw-app-ic" style="margin:0 auto 12px;width:54px;height:54px">${icon(iconName, 26)}</div>
        <h3 style="margin:0 0 6px;font-size:1.04rem;font-weight:800">${esc(title)}</h3>
        ${message ? `<p class="dw-bn" style="margin:0 0 16px;font-size:0.88rem;color:var(--text-secondary)">${esc(message)}</p>` : ''}
        ${ctaLabel ? `<button type="button" class="dw-btn dw-btn-primary" id="${esc(ctaId)}">${esc(ctaLabel)}</button>` : ''}
      </div>
    `;
  },

  /* =========================================================================
   * Universal Mobile 3-Tier UI Primitives (universal-mobile-ui-architecture/)
   * ========================================================================= */

  /**
   * Inline Tier-2 Control Sheet trigger button (HTML string) — opens shell.openControlSheet()
   * via delegated [data-dw-open-ctrl] listener with zero circular imports.
   */
  renderControlTrigger({
    badgeCount = 0,
    label = '',
    ariaLabel = 'অপশন ও ফিল্টার',
    feat = '',
    compact = false
  } = {}) {
    const count = Math.max(0, Number(badgeCount) || 0);
    return `
      <button type="button" class="dw-inline-ctrl-btn ${compact ? 'is-compact' : ''} ${count > 0 ? 'has-badge' : ''}" data-dw-open-ctrl="1" aria-label="${esc(ariaLabel)}"${feat ? ` data-feat="${esc(feat)}"` : ''}>
        ${icon('sliders', compact ? 15 : 16)}
        ${label ? `<span class="dw-bn">${esc(label)}</span>` : ''}
        ${count > 0 ? `<span class="dw-ctrl-badge dw-num">${toBnDigits(count)}</span>` : ''}
      </button>
    `;
  },

  /** Live DOM button version of renderControlTrigger() */
  createControlTrigger(opts = {}) {
    const wrap = document.createElement('div');
    wrap.innerHTML = this.renderControlTrigger(opts).trim();
    return wrap.firstElementChild;
  },

  /**
   * Primitive #2 — Ultra-slim 44px Context Strip + optional 3px Progress Rail.
   * Replaces oversized 238px heroes & duplicate-back 92px chapter cards.
   */
  renderContextStrip({
    id = '',
    eyebrow = '',
    title = '',
    badge = '',
    progressPct = null,
    showNav = false,
    prevDisabled = false,
    nextDisabled = false,
    prevLabel = 'আগের অধ্যায়',
    nextLabel = 'পরের অধ্যায়',
    picker = false,
    pickerFeat = '',
    tip = null,
    showGear = false,
    gearBadge = 0,
    gearFeat = '',
    cta = null,
    sticky = false,
    feat = '',
    className = ''
  } = {}) {
    const stripId = id || nextUid('dw-ctx');
    const tipObj = typeof tip === 'string' ? { text: tip } : (tip && typeof tip === 'object' ? tip : null);
    const hasProgress = progressPct !== null && progressPct !== undefined && !Number.isNaN(Number(progressPct));
    const pct = hasProgress ? Math.max(0, Math.min(100, Number(progressPct))) : 0;

    const titleCore = `
      <span class="dw-ctx-text">
        ${eyebrow ? `<span class="dw-ctx-eyebrow dw-bn">${esc(eyebrow)}</span>` : ''}
        <span class="dw-ctx-title dw-bn">${esc(title)}</span>
      </span>
      ${badge ? `<span class="dw-ctx-badge dw-num">${esc(badge)}</span>` : ''}
      ${picker ? `<span class="dw-ctx-chev" aria-hidden="true">${icon('chevron-down', 15)}</span>` : ''}
    `;

    return `
      <div class="dw-ctx-wrap ${sticky ? 'is-sticky' : ''} ${esc(className)}" id="${esc(stripId)}" data-dw-ctx-strip="1"${feat ? ` data-feat="${esc(feat)}"` : ''}>
        <div class="dw-ctx-strip">
          <div class="dw-ctx-row">
            ${showNav ? `<button type="button" class="dw-ctx-icbtn" data-ctx-prev="1" aria-label="${esc(prevLabel)}"${prevDisabled ? ' disabled' : ''}>${icon('chevron-left', 16)}</button>` : ''}
            ${picker
              ? `<button type="button" class="dw-ctx-main is-picker" data-ctx-picker="1"${pickerFeat ? ` data-feat="${esc(pickerFeat)}"` : ''}>${titleCore}</button>`
              : `<div class="dw-ctx-main">${titleCore}</div>`
            }
            <div class="dw-ctx-acts">
              ${showNav ? `<button type="button" class="dw-ctx-icbtn" data-ctx-next="1" aria-label="${esc(nextLabel)}"${nextDisabled ? ' disabled' : ''}>${icon('chevron-right', 16)}</button>` : ''}
              ${tipObj ? `<button type="button" class="dw-ctx-icbtn dw-ctx-tipbtn" data-ctx-tip="1" aria-expanded="false" aria-controls="${esc(stripId)}-tip" aria-label="${esc(tipObj.label || 'টিপস দেখুন')}"${tipObj.feat ? ` data-feat="${esc(tipObj.feat)}"` : ''}>${icon('lightbulb', 16)}</button>` : ''}
              ${showGear ? this.renderControlTrigger({ badgeCount: gearBadge, compact: true, feat: gearFeat }) : ''}
              ${cta ? `<button type="button" class="dw-ctx-cta dw-bn" data-ctx-cta="1"${cta.feat ? ` data-feat="${esc(cta.feat)}"` : ''}>${cta.ic ? icon(cta.ic, 14) : ''}<span>${esc(cta.label || '')}</span></button>` : ''}
            </div>
          </div>
          ${hasProgress ? `<div class="dw-ctx-rail" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><div class="dw-ctx-rail-fill" style="width:${pct}%"></div></div>` : ''}
        </div>
        ${tipObj ? `
          <div class="dw-ctx-tip-panel dw-bn" id="${esc(stripId)}-tip" hidden>
            ${tipObj.bodyHtml ? tipObj.bodyHtml : `<p style="margin:0">${esc(tipObj.text || '')}</p>`}
          </div>
        ` : ''}
      </div>
    `;
  },

  /** Binds interactive callbacks on a rendered Context Strip (idempotent, 0px scroll jump) */
  bindContextStrip(root, { id = '', onPrev = null, onNext = null, onTitleClick = null, onCta = null, onTip = null } = {}) {
    if (!root) return;
    const el = id ? root.querySelector(`#${CSS.escape(id)}`) : root.querySelector('[data-dw-ctx-strip="1"]');
    if (!el || el.dataset.dwCtxBound === '1') return;
    el.dataset.dwCtxBound = '1';

    el.querySelector('[data-ctx-prev]')?.addEventListener('click', () => {
      audio.sfx.tap();
      onPrev?.();
    });
    el.querySelector('[data-ctx-next]')?.addEventListener('click', () => {
      audio.sfx.tap();
      onNext?.();
    });
    el.querySelector('[data-ctx-picker]')?.addEventListener('click', () => {
      audio.sfx.tap();
      onTitleClick?.();
    });
    el.querySelector('[data-ctx-cta]')?.addEventListener('click', () => {
      audio.sfx.tap();
      onCta?.();
    });

    const tipBtn = el.querySelector('[data-ctx-tip]');
    const tipPanel = el.querySelector('.dw-ctx-tip-panel');
    if (tipBtn) {
      tipBtn.addEventListener('click', () => {
        audio.sfx.tap();
        if (typeof onTip === 'function') {
          onTip();
          return;
        }
        if (!tipPanel) return;
        const willOpen = tipPanel.hidden;
        tipPanel.hidden = !willOpen;
        tipBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        tipBtn.classList.toggle('is-active', willOpen);
        if (willOpen) {
          tipPanel.classList.remove('dw-reveal-smooth');
          void tipPanel.offsetWidth;
          tipPanel.classList.add('dw-reveal-smooth');
        }
      });
    }
  },

  /**
   * Primitive #3 — Collapsible 32px Tip / Disclaimer / Info Chip.
   * Replaces permanent 91px–131px banners; expands smoothly in-place with 0px scroll jump.
   */
  renderTipChip({
    id = '',
    label = '',
    text = '',
    bodyHtml = '',
    tone = 'info',
    iconName = '',
    open = false,
    feat = '',
    className = ''
  } = {}) {
    const chipId = id || nextUid('dw-tip');
    const ic = iconName || (tone === 'warn' ? 'alert' : tone === 'accent' ? 'info' : 'lightbulb');
    const body = bodyHtml || (text ? `<p style="margin:0">${esc(text)}</p>` : '');
    return `
      <div class="dw-tip-wrap is-${esc(tone)} ${open ? 'is-open' : ''} ${esc(className)}" data-dw-tip-chip="1"${feat ? ` data-feat="${esc(feat)}"` : ''}>
        <button type="button" class="dw-tip-chip" aria-expanded="${open ? 'true' : 'false'}" aria-controls="${esc(chipId)}-panel">
          <span class="dw-tip-ic" aria-hidden="true">${icon(ic, 15)}</span>
          <span class="dw-tip-lbl dw-bn">${esc(label)}</span>
          <span class="dw-tip-chev" aria-hidden="true">${icon('chevron-down', 15)}</span>
        </button>
        <div class="dw-tip-panel dw-bn" id="${esc(chipId)}-panel"${open ? '' : ' hidden'}>
          ${body}
        </div>
      </div>
    `;
  },

  /** Binds all collapsible Tip Chips inside root (idempotent, 0px scroll jump) */
  bindTipChips(root) {
    if (!root) return;
    root.querySelectorAll('[data-dw-tip-chip="1"]').forEach((wrap) => {
      if (wrap.dataset.dwTipBound === '1') return;
      wrap.dataset.dwTipBound = '1';
      const btn = wrap.querySelector('.dw-tip-chip');
      const panel = wrap.querySelector('.dw-tip-panel');
      if (!btn || !panel) return;
      btn.addEventListener('click', () => {
        audio.sfx.tap();
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        wrap.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        if (willOpen) {
          panel.classList.remove('dw-reveal-smooth');
          void panel.offsetWidth;
          panel.classList.add('dw-reveal-smooth');
        }
      });
    });
  },

  /**
   * Primitive #4 — Universal Smooth Accordion List.
   * Default item 0 open (or custom defaultOpen[]), optional Open/Close All mini-toggle,
   * in-place aria-expanded toggle with 0px scroll jump.
   */
  renderAccordionList({
    id = '',
    items = [],
    defaultOpen = [0],
    allowMultiple = true,
    showToggleAll = null,
    feat = '',
    className = ''
  } = {}) {
    const groupId = id || nextUid('dw-acc');
    const openSet = new Set(Array.isArray(defaultOpen) ? defaultOpen : []);
    const showAllBar = showToggleAll === null ? items.length >= 3 : !!showToggleAll;
    const allOpenInitially = items.length > 0 && items.every((it, idx) => (it.open !== undefined ? !!it.open : openSet.has(idx)));

    return `
      <div class="dw-acc-group ${esc(className)}" id="${esc(groupId)}" data-dw-acc-group="1" data-allow-multi="${allowMultiple ? '1' : '0'}"${feat ? ` data-feat="${esc(feat)}"` : ''}>
        ${showAllBar ? `
          <div class="dw-acc-bar">
            <span class="dw-acc-count dw-bn">${toBnDigits(items.length)}টি বিষয়</span>
            <button type="button" class="dw-acc-toggle-all dw-bn" data-acc-all="1" data-state="${allOpenInitially ? 'open' : 'closed'}">
              ${allOpenInitially ? 'সব বন্ধ করুন' : 'সব খুলুন'}
            </button>
          </div>
        ` : ''}
        <div class="dw-acc-list">
          ${items.map((it, idx) => {
            const isOpen = it.open !== undefined ? !!it.open : openSet.has(idx);
            const itemId = `${groupId}-i${idx}`;
            return `
              <div class="dw-acc-item ${isOpen ? 'is-open' : ''}" data-acc-item="${idx}"${it.feat ? ` data-feat="${esc(it.feat)}"` : ''}>
                <button type="button" class="dw-acc-head" aria-expanded="${isOpen ? 'true' : 'false'}" aria-controls="${esc(itemId)}">
                  ${it.iconName ? `<span class="dw-acc-ic" aria-hidden="true">${icon(it.iconName, 17)}</span>` : ''}
                  <span class="dw-acc-titles">
                    <span class="dw-acc-title dw-bn">${esc(it.title || '')}</span>
                    ${it.subtitle ? `<span class="dw-acc-sub dw-bn">${esc(it.subtitle)}</span>` : ''}
                  </span>
                  ${it.badge ? `<span class="dw-acc-badge ${it.badgeTone ? 'is-' + esc(it.badgeTone) : ''} dw-num">${esc(it.badge)}</span>` : ''}
                  <span class="dw-acc-chev" aria-hidden="true">${icon('chevron-down', 17)}</span>
                </button>
                <div class="dw-acc-body" id="${esc(itemId)}"${isOpen ? '' : ' hidden'}>
                  ${it.bodyHtml || ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  /** Binds all Smooth Accordion groups inside root (idempotent, 0px scroll jump) */
  bindAccordions(root) {
    if (!root) return;
    root.querySelectorAll('[data-dw-acc-group="1"]').forEach((group) => {
      if (group.dataset.dwAccBound === '1') return;
      group.dataset.dwAccBound = '1';
      const allowMulti = group.dataset.allowMulti !== '0';
      const items = Array.from(group.querySelectorAll(':scope > .dw-acc-list > .dw-acc-item'));
      const toggleAllBtn = group.querySelector(':scope > .dw-acc-bar > [data-acc-all]');

      const syncAllLabel = () => {
        if (!toggleAllBtn || !items.length) return;
        const allOpen = items.every((it) => it.classList.contains('is-open'));
        toggleAllBtn.dataset.state = allOpen ? 'open' : 'closed';
        toggleAllBtn.textContent = allOpen ? 'সব বন্ধ করুন' : 'সব খুলুন';
      };

      const setItemState = (item, open, animate = true) => {
        const head = item.querySelector(':scope > .dw-acc-head');
        const body = item.querySelector(':scope > .dw-acc-body');
        if (!head || !body) return;
        item.classList.toggle('is-open', open);
        head.setAttribute('aria-expanded', open ? 'true' : 'false');
        body.hidden = !open;
        if (open && animate) {
          body.classList.remove('dw-reveal-smooth');
          void body.offsetWidth;
          body.classList.add('dw-reveal-smooth');
        }
      };

      items.forEach((item) => {
        const head = item.querySelector(':scope > .dw-acc-head');
        head?.addEventListener('click', () => {
          audio.sfx.tap();
          const willOpen = !item.classList.contains('is-open');
          if (willOpen && !allowMulti) {
            items.forEach((other) => {
              if (other !== item && other.classList.contains('is-open')) {
                setItemState(other, false, false);
              }
            });
          }
          setItemState(item, willOpen, true);
          syncAllLabel();
        });
      });

      toggleAllBtn?.addEventListener('click', () => {
        audio.sfx.tap();
        const shouldOpenAll = toggleAllBtn.dataset.state !== 'open';
        items.forEach((item) => setItemState(item, shouldOpenAll, shouldOpenAll));
        syncAllLabel();
      });
    });
  },

  /** Convenience helper: binds all declarative primitives (Tip Chips + Accordions) inside root */
  bindPrimitives(root) {
    this.bindTipChips(root);
    this.bindAccordions(root);
  }
};
exports.ui = ui;
exports.esc = esc;
});
__def("pronunciation-bn", function(exports, __req) {
/**
 * Deutsch Workbook — Standard Hochdeutsch German → Pure Bengali Pronunciation Engine (src/core/pronunciation-bn.js)
 * Converts any German word or sentence into clear, standard Hochdeutsch (Standarddeutsch)
 * Bengali phonetic pronunciation (বাংলা উচ্চারণ), combining a curated Goethe A1 exact-override
 * dictionary with IPA-accurate Hochdeutsch phonological rules:
 *   - ch (front /ç/ -> শ/হ্, back /x/ -> খ), sch (/ʃ/ -> শ), sp-/st- initial (/ʃp/ʃt/ -> শ্প/শ্ট)
 *   - v (/f/ -> ফ, loanwords -> ভ), w (/v/ -> ভ), z/tz (/ts/ -> ৎস), ß (/s/ -> স), j (/j/ -> ইয়)
 *   - s+vowel (/z/ -> য), ei/ai (/aɪ/ -> আই), ie (/iː/ -> ঈ), eu/äu (/ɔʏ/ -> অয়), au (/aʊ/ -> আউ)
 *   - ä/ö/ü rounded vowels, -tion -> ৎসিওন, -ig -> ইশ, final -er -> আ, final devoicing -b/-d/-g -> প/ট/ক
 */

const EXACT_WORDS = {
  // Core Greetings & Politeness
  hallo: 'হালো',
  guten: 'গুটেন',
  gute: 'গুটে',
  morgen: 'মর্গেন',
  tag: 'টাক',
  abend: 'আবেন্ড',
  nacht: 'নাখ্ট',
  tschüss: 'চ্যুস',
  auf: 'আউফ',
  wiedersehen: 'ভিডাযেহেন',
  bis: 'বিস',
  bald: 'বাল্ট',
  willkommen: 'ভিলকমেন',
  danke: 'ডাঙ্কে',
  vielen: 'ফিলেন',
  dank: 'ডাঙ্ক',
  bitte: 'বিটে',
  schön: 'শ্যোন',
  entschuldigung: 'এন্টশুল্ডিগুং',
  leid: 'লাইট',
  kein: 'কাইন',
  keine: 'কাইনে',
  keinen: 'কাইনেন',
  problem: 'প্রব্লেম',
  freut: 'ফ্রয়ট',
  mich: 'মিশ',
  sehr: 'যেয়া',
  gut: 'গুট',
  ja: 'ইয়া',
  nein: 'নাইন',
  doch: 'ডখ',
  natürlich: 'নাট্যুয়ালিশ',
  gern: 'গেয়ার্ন',
  gerne: 'গেয়ার্নে',

  // Pronouns & W-Words
  ich: 'ইশ',
  du: 'ডু',
  er: 'এয়া',
  sie: 'যি',
  es: 'এস',
  wir: 'ভিয়া',
  ihr: 'ইয়া',
  mir: 'মিয়া',
  dir: 'ডিয়া',
  ihnen: 'ইনেন',
  uns: 'উন্স',
  euch: 'অয়শ',
  mein: 'মাইন',
  meine: 'মাইনে',
  meinen: 'মাইনেন',
  meiner: 'মাইনা',
  dein: 'ডাইন',
  deine: 'ডাইনে',
  deinen: 'ডাইনেন',
  sein: 'যাইন',
  seine: 'যাইনে',
  unser: 'উনযা',
  unsere: 'উনযারে',
  wer: 'ভেয়া',
  was: 'ভাস',
  wie: 'ভি',
  wo: 'ভো',
  woher: 'ভোহেয়া',
  wohin: 'ভোহিন',
  wann: 'ভান',
  warum: 'ভারুম',
  welche: 'ভেলশে',
  welcher: 'ভেলশা',
  welches: 'ভেলশেস',
  welchen: 'ভেলশেন',
  viel: 'ফিল',
  viele: 'ফিলে',

  // Articles & Prepositions
  der: 'ডেয়া',
  die: 'ডি',
  das: 'ডাস',
  den: 'ডেন',
  dem: 'ডেম',
  des: 'ডেস',
  ein: 'আইন',
  eine: 'আইনে',
  einen: 'আইনেন',
  einem: 'আইনেম',
  einer: 'আইনা',
  aus: 'আউস',
  in: 'ইন',
  im: 'ইম',
  ins: 'ইন্স',
  an: 'আন',
  am: 'আম',
  um: 'উম',
  zu: 'ৎসু',
  zum: 'ৎসুম',
  zur: 'ৎসুয়া',
  mit: 'মিট',
  von: 'ফন',
  vom: 'ফম',
  bei: 'বাই',
  beim: 'বাইম',
  nach: 'নাখ',
  vor: 'ফোয়া',
  für: 'ফ্যুয়া',
  ohne: 'ওনে',
  gegen: 'গেগেন',
  über: 'উ্যবা',
  unter: 'উন্টা',
  neben: 'নেবেন',
  hinter: 'হিন্টা',
  zwischen: 'ৎসভিশেন',
  seit: 'যাইট',
  und: 'উন্ড',
  oder: 'ওডা',
  aber: 'আবা',
  denn: 'ডেন',
  weil: 'ভাইল',
  dass: 'ডাস',
  nicht: 'নিশ্ট',
  nichts: 'নিশ্টস',
  nie: 'নি',
  immer: 'ইমা',
  oft: 'অফ্ট',
  jetzt: 'ইয়েৎস্ট',
  heute: 'হয়টে',
  gestern: 'গেস্টার্ন',
  später: 'শ্প্যাটা',
  schon: 'শোন',
  noch: 'নখ',
  auch: 'আউখ',
  nur: 'নুয়া',
  hier: 'হিয়া',
  dort: 'ডর্ট',

  // Core A1 Verbs
  bin: 'বিন',
  bist: 'বিস্ট',
  ist: 'ইস্ট',
  sind: 'যিন্ড',
  seid: 'যাইট',
  war: 'ভা',
  habe: 'হাবে',
  hast: 'হাস্ট',
  hat: 'হাট',
  haben: 'হাবেন',
  habt: 'হাপ্ট',
  heiße: 'হাইসে',
  heißt: 'হাইস্ট',
  heißen: 'হাইসেন',
  komme: 'কমে',
  kommst: 'কমস্ট',
  kommt: 'কম্ট',
  kommen: 'কমেন',
  wohne: 'ভোনে',
  wohnst: 'ভোনস্ট',
  wohnt: 'ভোন্ট',
  wohnen: 'ভোনেন',
  lerne: 'লেয়ার্নে',
  lernst: 'লেয়ার্নস্ট',
  lernt: 'লেয়ার্ন্ট',
  lernen: 'লেয়ার্নেন',
  spreche: 'শ্প্রেহে',
  sprichst: 'শ্প্রিহস্ট',
  spricht: 'শ্প্রিহ্ট',
  sprechen: 'শ্প্রেহেন',
  gehe: 'গেহে',
  gehst: 'গেহস্ট',
  geht: 'গেহ্ট',
  gehen: 'গেহেন',
  mache: 'মাখে',
  machst: 'মাখস্ট',
  macht: 'মাখ্ট',
  machen: 'মাখেন',
  fahre: 'ফারে',
  fährst: 'ফেয়ার্স্ট',
  fährt: 'ফেয়ার্ট',
  fahren: 'ফারেন',
  esse: 'এসে',
  isst: 'ইস্ট',
  essen: 'এসেন',
  trinke: 'ট্রিঙ্কে',
  trinkst: 'ট্রিঙ্কস্ট',
  trinkt: 'ট্রিঙ্কট',
  trinken: 'ট্রিঙ্কেন',
  kaufe: 'কাউফে',
  kaufst: 'কাউফস্ট',
  kauft: 'কাউফ্ট',
  kaufen: 'কাউফেন',
  arbeite: 'আর্বাইটে',
  arbeitest: 'আর্বাইটেস্ট',
  arbeitet: 'আর্বাইটেট',
  arbeiten: 'আর্বাইটেন',
  möchte: 'ম্যোখ্টে',
  möchtest: 'ম্যোখ্টেস্ট',
  möchten: 'ম্যোখ্টেন',
  kann: 'কান',
  kannst: 'কানস্ট',
  können: 'ক্যোনেন',
  muss: 'মুস',
  musst: 'মুস্ট',
  müssen: 'ম্যুসেন',
  will: 'ভিল',
  willst: 'ভিলস্ট',
  wollen: 'ভলেন',
  soll: 'যল',
  sollen: 'যলেন',
  darf: 'ডার্ফ',
  darfst: 'ডার্ফস্ট',
  dürfen: 'ড্যুর্ফেন',
  stehe: 'শ্টেহে',
  stehst: 'শ্টেহস্ট',
  steht: 'শ্টেহ্ট',
  stehen: 'শ্টেহেন',
  lese: 'লেযে',
  liest: 'লিস্ট',
  lesen: 'লেযেন',
  schreibe: 'শ্রাইবে',
  schreibst: 'শ্রাইবস্ট',
  schreibt: 'শ্রাইব্ট',
  schreiben: 'শ্রাইবেন',
  verstehe: 'ফেয়ারশ্টেহে',
  verstehst: 'ফেয়ারশ্টেহস্ট',
  versteht: 'ফেয়ারশ্টেহ্ট',
  verstehen: 'ফেয়ারশ্টেহেন',
  helfe: 'হেল্ফে',
  hilfst: 'হিল্ফস্ট',
  hilft: 'হিল্ফ্ট',
  helfen: 'হেল্ফেন',
  nehme: 'নেমে',
  nimmst: 'নিমস্ট',
  nimmt: 'নিম্ট',
  nehmen: 'নেমেন',
  sehe: 'যেহে',
  siehst: 'যিস্ট',
  sieht: 'যিট',
  sehen: 'যেহেন',
  gebe: 'গেবে',
  gibst: 'গিবস্ট',
  gibt: 'গিব্ট',
  geben: 'গেবেন',
  schlafe: 'শ্লাফে',
  schläfst: 'শ্ল্যাফস্ট',
  schläft: 'শ্ল্যাফ্ট',
  schlafen: 'শ্লাফেন',
  werde: 'ভেয়ার্ডে',
  wirst: 'ভিয়ার্স্ট',
  wird: 'ভিয়ার্ট',
  werden: 'ভেয়ার্ডেন',

  // High-Frequency A1 Nouns, Countries, Numbers & Loanwords
  deutsch: 'ডয়চ',
  deutschland: 'ডয়চল্যান্ড',
  bangladesch: 'বাংলাদেশ',
  bengalisch: 'বেঙ্গালিশ',
  englisch: 'এংলিশ',
  dhaka: 'ঢাকা',
  berlin: 'বেয়ার্লিন',
  münchen: 'ম্যুন্শেন',
  hamburg: 'হাম্বুর্ক',
  köln: 'ক্যোল্ন',
  österreich: 'ও্যস্টারাইশ',
  name: 'নামে',
  vorname: 'ফোয়া-নামে',
  nachname: 'নাখ-নামে',
  familienname: 'ফামিলিয়েন-নামে',
  student: 'শ্টুডেন্ট',
  studentin: 'শ্টুডেন্টিন',
  lehrer: 'লেয়ারা',
  lehrerin: 'লেয়ারারিন',
  arzt: 'আর্টস্ট',
  ärztin: 'অ্যার্ৎস্টিন',
  vater: 'ফাটা',
  mutter: 'মুটা',
  eltern: 'এল্টার্ন',
  bruder: 'ব্রুডা',
  schwester: 'শ্ভেস্টা',
  familie: 'ফামিলিয়ে',
  freund: 'ফ্রয়ন্ড',
  freunde: 'ফ্রয়ন্ডে',
  kind: 'কিন্ড',
  kinder: 'কিন্ডা',
  buch: 'বুখ',
  bücher: 'ব্যুহা',
  schule: 'শুলে',
  kurs: 'কুর্স',
  deutschkurs: 'ডয়চ-কুর্স',
  unterricht: 'উন্টারিশ্ট',
  prüfung: 'প্র্যুফুং',
  ausbildung: 'আউসবিল্ডুং',
  arbeit: 'আর্বাইট',
  beruf: 'বেরুফ',
  wohnung: 'ভোনুং',
  haus: 'হাউস',
  zimmer: 'ৎসিমা',
  küche: 'ক্যুহে',
  stadt: 'শ্টাট',
  straße: 'শ্ট্রাসে',
  bahnhof: 'বানহোফ',
  zug: 'ৎসুক',
  bus: 'বুস',
  auto: 'আউটো',
  fahrrad: 'ফার্রাট',
  flughafen: 'ফ্লুকহাফেন',
  krankenhaus: 'ক্রাঙ্কেনহাউস',
  apotheke: 'আপোটেকের',
  supermarkt: 'যুপার্মার্ক্ট',
  wasser: 'ভাসা',
  kaffee: 'কাফে',
  tee: 'টে',
  brot: 'ব্রোট',
  brötchen: 'ব্র্যোটশেন',
  suppe: 'যুপে',
  käse: 'কেযে',
  obst: 'ওব্স্ট',
  gemüse: 'গেম্যুযে',
  reis: 'রাইস',
  fisch: 'ফিশ',
  fleisch: 'ফ্লাইশ',
  zeit: 'ৎসাইট',
  uhr: 'উয়া',
  jahr: 'ইয়া',
  jahre: 'ইয়ারে',
  monat: 'মোনাট',
  woche: 'ভখে',
  wochenende: 'ভখেন-এন্ডে',
  termin: 'টেয়ার্মিন',
  wetter: 'ভেটা',
  sonne: 'যনে',
  regen: 'রেগেন',
  winter: 'ভিন্টা',
  sommer: 'যমা',
  frühling: 'ফ্র্যুলিং',
  herbst: 'হেয়ার্বস্ট',
  video: 'ভিডিও',
  euro: 'অয়রো',
  herr: 'হেয়ার',
  frau: 'ফ্রাউ',
  mädchen: 'ম্যাডশেন',
  tür: 'ত্যুয়া',
  eins: 'আইন্স',
  zwei: 'ৎসভাই',
  drei: 'ড্রাই',
  vier: 'ফিয়া',
  fünf: 'ফ্যুন্ফ',
  sechs: 'যেক্স',
  sieben: 'যিবেন',
  acht: 'আখ্ট',
  neun: 'নয়ন',
  zehn: 'ৎসেন',
  elf: 'এল্ফ',
  zwölf: 'ৎসভ্যোল্ফ',
  zwanzig: 'ৎসভানৎসিশ',
  dreißig: 'ড্রাইসিশ',
  hundert: 'হুন্ডার্ট',
  bisschen: 'বিসশেন',
  niveau: 'নিভো',
  niveaus: 'নিভোস',
  leer: 'লেয়া',
  meer: 'মেয়া',
  grün: 'গ্র্যুন',
  grüne: 'গ্র্যুনে',
  grünen: 'গ্র্যুনেন',
  blau: 'ব্লাউ',
  blaue: 'ব্লাউয়ে',
  früh: 'ফ্র্যু',
  früher: 'ফ্র্যুয়া',
  frühstück: 'ফ্র্যুশট্যুক',
  frühstücken: 'ফ্র্যুশট্যুকেন',
  brüder: 'ব্র্যুডা',
  größe: 'গ্র্যোসে',
  fröhlich: 'ফ্র্যোলিশ',
  drücken: 'ড্র্যুকেন',
  budget: 'ব্যুজে',
  zwo: 'ৎসভো',
  neue: 'নয়ে',
  neues: 'নয়েস',
  neuen: 'নয়েন',
  neuer: 'নয়া',
  'w-frage': 'ভে-ফ্রাগে',
  'w-fragen': 'ভে-ফ্রাগেন',
  'e-mail': 'ই-মেইল',
  's-bahn': 'এস-বান',
  'u-bahn': 'উ-বান',
  't-shirt': 'টি-শার্ট'
};

/** Rule-based Hochdeutsch phonological transliterator for any word not in EXACT_WORDS */
function transliterateGermanWord(raw) {
  const clean = String(raw || '').trim();
  if (!clean) return '';
  if (/^\d+([.,:]\d+)?$/.test(clean)) return clean;

  const lower = clean.toLocaleLowerCase('de-DE');
  if (EXACT_WORDS[lower]) return EXACT_WORDS[lower];

  // Compound hyphenated words (e.g., E-Mail-Adresse, U-Bahn)
  if (lower.includes('-')) {
    return lower.split('-').map((p) => transliterateGermanWord(p)).join('-');
  }

  let s = lower;
  let out = '';
  let i = 0;

  while (i < s.length) {
    const rest = s.slice(i);
    const ch = s[i];
    const next = s[i + 1] || '';
    const prev = i > 0 ? s[i - 1] : '';

    const isVowel = (c) => Boolean(c) && 'aeiouäöü'.includes(c);
    const lastOut = out.slice(-1);
    const nonBaseEnd = !lastOut || /[ংঃৎঁািীুূৃেৈোৌ্]/.test(lastOut);
    const startOfSyl = i === 0 || isVowel(prev) || nonBaseEnd;

    // Multi-char Hochdeutsch clusters (longest first!)
    if (rest.startsWith('tsch')) { out += 'চ'; i += 4; continue; }
    if (rest.startsWith('tion')) { out += 'ৎসিওন'; i += 4; continue; }
    if (rest.startsWith('schr') && isVowel(rest[4] || '')) { out += 'শ্র'; i += 4; continue; }
    if (rest.startsWith('schl') && isVowel(rest[4] || '')) { out += 'শ্ল'; i += 4; continue; }
    if (rest.startsWith('sch'))  { out += 'শ'; i += 3; continue; }
    if (rest.startsWith('chs'))  { out += 'ক্স'; i += 3; continue; }
    if (rest.startsWith('pf'))   { out += 'প্ফ'; i += 2; continue; }
    if (rest.startsWith('qu'))   { out += 'ক্ভ'; i += 2; continue; }
    if (rest.startsWith('tz'))   { out += 'ৎস'; i += 2; continue; }
    if (rest.startsWith('ck'))   { out += 'ক'; i += 2; continue; }
    // ng before vowel (Buchhandlungen, Wohnungen, singen) -> consonant ঙ so following matra attaches cleanly (zero ◌!); coda ng -> ং
    if (rest.startsWith('ng'))   { out += isVowel(rest[2] || '') ? 'ঙ' : 'ং'; i += 2; continue; }
    if (rest.startsWith('nk'))   { out += 'ঙ্ক'; i += 2; continue; }
    if (rest.startsWith('ph'))   { out += 'ফ'; i += 2; continue; }
    if (rest.startsWith('th'))   { out += 'ট'; i += 2; continue; }

    // Initial sp- / st- = /ʃp/ /ʃt/
    if (i === 0 && rest.startsWith('sp')) { out += 'শ্প'; i += 2; continue; }
    if (i === 0 && rest.startsWith('st')) { out += 'শ্ট'; i += 2; continue; }

    // Onset Cr / Cl liquid clusters before a vowel (gr -> গ্র, bl -> ব্ল, etc.)
    // Guard against separable prefix boundaries (ab-rufen, auf-räumen)
    const isSepBoundary = (i === 1 && s.startsWith('ab')) || (i === 2 && s.startsWith('auf'));
    if (!isSepBoundary && rest.length >= 3 && isVowel(rest[2])) {
      const CR_MAP = { br: 'ব্র', dr: 'ড্র', fr: 'ফ্র', gr: 'গ্র', kr: 'ক্র', pr: 'প্র', tr: 'ট্র' };
      const CL_MAP = { bl: 'ব্ল', fl: 'ফ্ল', gl: 'গ্ল', kl: 'ক্ল', pl: 'প্ল' };
      const pair = rest.slice(0, 2);
      if (CR_MAP[pair]) { out += CR_MAP[pair]; i += 2; continue; }
      if (CL_MAP[pair]) { out += CL_MAP[pair]; i += 2; continue; }
    }

    // ch: back vowel (a, o, u, au) -> খ (/x/), else front -> শ/হ (/ç/)
    if (rest.startsWith('ch')) {
      const prev2 = i > 1 ? s.slice(i - 2, i) : '';
      if (prev === 'a' || prev === 'o' || prev === 'u' || prev2 === 'au') out += 'খ';
      else out += 'শ';
      i += 2;
      continue;
    }

    // Diphthongs (always use independent vowel form after another vowel/matra/non-base -> ZERO ◌!)
    if (rest.startsWith('ei') || rest.startsWith('ai')) { out += startOfSyl ? 'আই' : 'াই'; i += 2; continue; }
    if (rest.startsWith('eu') || rest.startsWith('äu')) { out += startOfSyl ? 'অয়' : 'য়'; i += 2; continue; }
    if (rest.startsWith('au')) { out += startOfSyl ? 'আউ' : 'াউ'; i += 2; continue; }
    if (rest.startsWith('ie')) { out += startOfSyl ? 'ঈ' : 'ি'; i += 2; continue; }

    // Word-final -er -> আ/য়া, -ig -> ইশ
    if (rest === 'er' && i > 1) { out += startOfSyl ? 'য়া' : 'া'; i += 2; continue; }
    if (rest === 'ig' && i > 1) { out += startOfSyl ? 'ইশ' : 'িশ'; i += 2; continue; }

    // Silent lengthening h after vowel
    if (ch === 'h' && i > 0 && isVowel(prev) && !isVowel(next)) {
      i++;
      continue;
    }

    // Doubled consonants (tt, mm, nn, ll, ss, rr, pp, ff)
    if (ch === next && !isVowel(ch)) {
      i++;
      continue;
    }

    // Vowels (initial/post-vowel/post-diacritic independent vs medial matra -> guarantees ZERO broken ◌ glyphs!)
    // Also guard standalone 'র' (not Ra-phala '্র') before Ya-phala '্য' with ZWJ (\u200D) so 'র' NEVER turns into Reph ('র্')!
    const needZwjBeforeYo = out.endsWith('র') && !out.endsWith('্র');
    if (ch === 'a') { out += startOfSyl ? 'আ' : 'া'; i++; continue; }
    if (ch === 'e') { out += startOfSyl ? 'এ' : 'ে'; i++; continue; }
    if (ch === 'i') { out += startOfSyl ? 'ই' : 'ি'; i++; continue; }
    if (ch === 'o') { out += startOfSyl ? 'ও' : 'ো'; i++; continue; }
    if (ch === 'u') { out += startOfSyl ? 'উ' : 'ু'; i++; continue; }
    if (ch === 'ä') { out += startOfSyl ? 'অ্যা' : (needZwjBeforeYo ? '\u200D্যা' : '্যা'); i++; continue; }
    if (ch === 'ö') { out += startOfSyl ? 'ও্য' : (needZwjBeforeYo ? '\u200D্যো' : '্যো'); i++; continue; }
    if (ch === 'ü') { out += startOfSyl ? 'উ্য' : (needZwjBeforeYo ? '\u200D্যু' : '্যু'); i++; continue; }
    if (ch === 'y') { out += startOfSyl ? 'ই' : 'ি'; i++; continue; }

    // Consonants with Hochdeutsch rules + final devoicing
    const atEnd = i === s.length - 1;
    switch (ch) {
      case 'b': out += atEnd ? 'প' : 'ব'; break;
      case 'd': out += atEnd ? 'ট' : 'ড'; break;
      case 'g': out += atEnd ? 'ক' : 'গ'; break;
      case 'c': out += (next === 'e' || next === 'i' || next === 'ä') ? 'ৎস' : 'ক'; break;
      case 'f': out += 'ফ'; break;
      case 'h': out += 'হ'; break;
      case 'j': out += 'ইয়'; break;
      case 'k': out += 'ক'; break;
      case 'l': out += 'ল'; break;
      case 'm': out += 'ম'; break;
      case 'n': out += 'ন'; break;
      case 'p': out += 'প'; break;
      case 'q': out += 'ক'; break;
      case 'r': out += 'র'; break;
      case 's': out += (isVowel(next) && (i === 0 || isVowel(prev))) ? 'য' : 'স'; break;
      case 'ß': out += 'স'; break;
      case 't': out += 'ট'; break;
      case 'v': out += 'ফ'; break;
      case 'w': out += 'ভ'; break;
      case 'x': out += 'ক্স'; break;
      case 'z': out += 'ৎস'; break;
      default: out += ch; break;
    }
    i++;
  }

  return out;
}

/**
 * Converts a full German word, phrase, or sentence into clean, readable standard Bengali pronunciation.
 * Preserves punctuation (., !, ?, :, ,) cleanly.
 */
function toBanglaPron(germanText) {
  const input = String(germanText || '').trim();
  if (!input) return '';

  return input
    .split(/(\s+)/)
    .map((part) => {
      if (/^\s+$/.test(part)) return ' ';
      const m = part.match(/^([„“«»"'(\[]*)([A-Za-zÄÖÜäöüß0-9-]+)([.,!?;:„“«»"')\]—–-]*)$/);
      if (!m) return part;
      const [, lead, core, trail] = m;
      return `${lead}${transliterateGermanWord(core)}${trail}`;
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Renders the standardized, always-visible, larger-font Bengali pronunciation line
 * used consistently across ALL Deutsch Workbook modules.
 */
function renderPronLine(germanText, esc) {
  const pron = toBanglaPron(germanText);
  if (!pron) return '';
  return `<div class="dw-pron-bn" aria-label="বাংলা উচ্চারণ"><span class="dw-pron-tag">উচ্চারণ:</span> ${esc(pron)}</div>`;
}
exports.toBanglaPron = toBanglaPron;
exports.renderPronLine = renderPronLine;
});
__def("german-morphology", function(exports, __req) {
/**
 * Deutsch Workbook — German Verb Morphology Engine, Split-Verb Detector & Inflection Resolver
 * (src/core/german-morphology.js)
 *
 * Powers 100% accurate A1–B2 German grammar offline:
 *   1. 4-Tense Verb Synthesizer (Präsens, Perfekt, Präteritum, Imperativ)
 *   2. ~70 Curated Irregular / Modal / Strong Base Verb Stems (auto-inherited by 300+ compounds!)
 *   3. Separable (Trennbar) & Inseparable (Untrennbar) Prefix Engine
 *   4. Contextual Split-Verb Detector ("Ich stehe um 7 Uhr auf." -> aufstehen on tapping stehe OR auf!)
 *   5. Reverse Inflection Resolver (verbs, Partizip II, adjectives, noun plurals/cases)
 *   6. German Compound Noun Decomposer (inherits exact gender & plural from head noun!)
 */

const SEPARABLE_PREFIXES = [
  'spazieren', 'herunter', 'zusammen', 'kennen', 'zurück', 'vorbei', 'voraus', 'weiter', 'heraus', 'herein', 'hinaus', 'hinein',
  'fern', 'fest', 'frei', 'heim', 'hoch', 'klar', 'los', 'mit', 'nach', 'statt',
  'teil', 'vor', 'weg', 'ab', 'an', 'auf', 'aus', 'bei', 'ein', 'her', 'hin', 'um', 'zu'
];

const INSEPARABLE_PREFIXES = ['be', 'emp', 'ent', 'er', 'ge', 'miss', 'ver', 'zer'];

// Curated strong / irregular / modal base verb stems (auto-inherited by prefixed compounds!)
const CORE_BASE_VERBS = {
  sein: {
    aux: 's', ich: 'bin', du: 'bist', er: 'ist', wir: 'sind', ihr: 'seid', sie: 'sind',
    prät: 'war', p2: 'gewesen', imp: 'sei', impIhr: 'seid', impSie: 'seien Sie'
  },
  haben: {
    aux: 'h', ich: 'habe', du: 'hast', er: 'hat', wir: 'haben', ihr: 'habt', sie: 'haben',
    prät: 'hatte', p2: 'gehabt', imp: 'hab'
  },
  werden: {
    aux: 's', du: 'wirst', er: 'wird',
    prät: 'wurde', p2: 'geworden', imp: 'werde'
  },
  wissen: {
    aux: 'h', ich: 'weiß', du: 'weißt', er: 'weiß', ihr: 'wisst',
    prät: 'wusste', p2: 'gewusst', imp: 'wisse'
  },
  können: {
    aux: 'h', modal: true, ich: 'kann', du: 'kannst', er: 'kann', ihr: 'könnt',
    prät: 'konnte', p2: 'gekonnt'
  },
  müssen: {
    aux: 'h', modal: true, ich: 'muss', du: 'musst', er: 'muss', ihr: 'müsst',
    prät: 'musste', p2: 'gemusst'
  },
  wollen: {
    aux: 'h', modal: true, ich: 'will', du: 'willst', er: 'will', ihr: 'wollt',
    prät: 'wollte', p2: 'gewollt'
  },
  dürfen: {
    aux: 'h', modal: true, ich: 'darf', du: 'darfst', er: 'darf', ihr: 'dürft',
    prät: 'durfte', p2: 'gedurft'
  },
  sollen: {
    aux: 'h', modal: true, ich: 'soll', du: 'sollst', er: 'soll', ihr: 'sollt',
    prät: 'sollte', p2: 'gesollt'
  },
  mögen: {
    aux: 'h', modal: true, ich: 'mag', du: 'magst', er: 'mag', ihr: 'mögt',
    prät: 'mochte', p2: 'gemocht'
  },
  möchten: {
    aux: 'h', modal: true, ich: 'möchte', du: 'möchtest', er: 'möchte', wir: 'möchten', ihr: 'möchtet', sie: 'möchten',
    prät: 'wollte', p2: 'gewollt'
  },
  tun: {
    aux: 'h', ich: 'tue', du: 'tust', er: 'tut', wir: 'tun', ihr: 'tut', sie: 'tun',
    prät: 'tat', p2: 'getan', imp: 'tu'
  },
  heißen: { aux: 'h', du: 'heißt', er: 'heißt', prät: 'hieß', p2: 'geheißen', imp: 'heiß' },
  gehen: { aux: 's', prät: 'ging', p2: 'gegangen', imp: 'geh' },
  kommen: { aux: 's', prät: 'kam', p2: 'gekommen', imp: 'komm' },
  fahren: { aux: 's', du: 'fährst', er: 'fährt', prät: 'fuhr', p2: 'gefahren', imp: 'fahr' },
  sprechen: { aux: 'h', du: 'sprichst', er: 'spricht', prät: 'sprach', p2: 'gesprochen', imp: 'sprich' },
  essen: { aux: 'h', du: 'isst', er: 'isst', prät: 'aß', p2: 'gegessen', imp: 'iss' },
  lesen: { aux: 'h', du: 'liest', er: 'liest', prät: 'las', p2: 'gelesen', imp: 'lies' },
  sehen: { aux: 'h', du: 'siehst', er: 'sieht', prät: 'sah', p2: 'gesehen', imp: 'sieh' },
  nehmen: { aux: 'h', du: 'nimmst', er: 'nimmt', prät: 'nahm', p2: 'genommen', imp: 'nimm' },
  geben: { aux: 'h', du: 'gibst', er: 'gibt', prät: 'gab', p2: 'gegeben', imp: 'gib' },
  helfen: { aux: 'h', du: 'hilfst', er: 'hilft', prät: 'half', p2: 'geholfen', imp: 'hilf' },
  treffen: { aux: 'h', du: 'triffst', er: 'trifft', prät: 'traf', p2: 'getroffen', imp: 'triff' },
  vergessen: { aux: 'h', du: 'vergisst', er: 'vergisst', prät: 'vergaß', p2: 'vergessen', imp: 'vergiss' },
  schlafen: { aux: 'h', du: 'schläfst', er: 'schläft', prät: 'schlief', p2: 'geschlafen', imp: 'schlaf' },
  laufen: { aux: 's', du: 'läufst', er: 'läuft', prät: 'lief', p2: 'gelaufen', imp: 'lauf' },
  tragen: { aux: 'h', du: 'trägst', er: 'trägt', prät: 'trug', p2: 'getragen', imp: 'trag' },
  waschen: { aux: 'h', du: 'wäschst', er: 'wäscht', prät: 'wusch', p2: 'gewaschen', imp: 'wasch' },
  backen: { aux: 'h', du: 'bäckst', er: 'bäckt', prät: 'backte', p2: 'gebacken', imp: 'back' },
  fallen: { aux: 's', du: 'fällst', er: 'fällt', prät: 'fiel', p2: 'gefallen', imp: 'fall' },
  halten: { aux: 'h', du: 'hältst', er: 'hält', prät: 'hielt', p2: 'gehalten', imp: 'halt' },
  lassen: { aux: 'h', du: 'lässt', er: 'lässt', prät: 'ließ', p2: 'gelassen', imp: 'lass' },
  fangen: { aux: 'h', du: 'fängst', er: 'fängt', prät: 'fing', p2: 'gefangen', imp: 'fang' },
  laden: { aux: 'h', du: 'lädst', er: 'lädt', prät: 'lud', p2: 'geladen', imp: 'lad' },
  stehen: { aux: 'h', prät: 'stand', p2: 'gestanden', imp: 'steh' },
  liegen: { aux: 'h', prät: 'lag', p2: 'gelegen', imp: 'lieg' },
  sitzen: { aux: 'h', du: 'sitzt', prät: 'saß', p2: 'gesessen', imp: 'sitz' },
  bleiben: { aux: 's', prät: 'blieb', p2: 'geblieben', imp: 'bleib' },
  schreiben: { aux: 'h', prät: 'schrieb', p2: 'geschrieben', imp: 'schreib' },
  steigen: { aux: 's', prät: 'stieg', p2: 'gestiegen', imp: 'steig' },
  ziehen: { aux: 'h', prät: 'zog', p2: 'gezogen', imp: 'zieh' },
  fliegen: { aux: 's', prät: 'flog', p2: 'geflogen', imp: 'flieg' },
  schwimmen: { aux: 's', prät: 'schwamm', p2: 'geschwommen', imp: 'schwimm' },
  singen: { aux: 'h', prät: 'sang', p2: 'gesungen', imp: 'sing' },
  trinken: { aux: 'h', prät: 'trank', p2: 'getrunken', imp: 'trink' },
  finden: { aux: 'h', prät: 'fand', p2: 'gefunden', imp: 'find' },
  beginnen: { aux: 'h', prät: 'begann', p2: 'begonnen', imp: 'beginn' },
  gewinnen: { aux: 'h', prät: 'gewann', p2: 'gewonnen', imp: 'gewinn' },
  bringen: { aux: 'h', prät: 'brachte', p2: 'gebracht', imp: 'bring' },
  denken: { aux: 'h', prät: 'dachte', p2: 'gedacht', imp: 'denk' },
  brennen: { aux: 'h', prät: 'brannte', p2: 'gebrannt', imp: 'brenn' },
  gleichen: { aux: 'h', prät: 'glich', p2: 'geglichen', imp: 'gleich' },
  kennen: { aux: 'h', prät: 'kannte', p2: 'gekannt', imp: 'kenn' },
  nennen: { aux: 'h', prät: 'nannte', p2: 'genannt', imp: 'nenn' },
  rennen: { aux: 's', prät: 'rannte', p2: 'gerannt', imp: 'renn' },
  bitten: { aux: 'h', prät: 'bat', p2: 'gebeten', imp: 'bitte' },
  bieten: { aux: 'h', prät: 'bot', p2: 'geboten', imp: 'biet' },
  biegen: { aux: 's', prät: 'bog', p2: 'gebogen', imp: 'bieg' },
  heben: { aux: 'h', prät: 'hob', p2: 'gehoben', imp: 'heb' },
  rufen: { aux: 'h', prät: 'rief', p2: 'gerufen', imp: 'ruf' },
  schließen: { aux: 'h', du: 'schließt', prät: 'schloss', p2: 'geschlossen', imp: 'schließ' },
  schieben: { aux: 'h', prät: 'schob', p2: 'geschoben', imp: 'schieb' },
  verlieren: { aux: 'h', prät: 'verlor', p2: 'verloren', imp: 'verlier' },
  empfehlen: { aux: 'h', du: 'empfiehlst', er: 'empfiehlt', prät: 'empfahl', p2: 'empfohlen', imp: 'empfiehl' },
  sterben: { aux: 's', du: 'stirbst', er: 'stirbt', prät: 'starb', p2: 'gestorben', imp: 'stirb' },
  werfen: { aux: 'h', du: 'wirfst', er: 'wirft', prät: 'warf', p2: 'geworfen', imp: 'wirf' },
  brechen: { aux: 'h', du: 'brichst', er: 'bricht', prät: 'brach', p2: 'gebrochen', imp: 'brich' },
  scheinen: { aux: 'h', prät: 'schien', p2: 'geschienen', imp: 'schein' },
  tun_aux: undefined,
  betragen: { aux: 'h', du: 'beträgst', er: 'beträgt', prät: 'betrug', p2: 'betragen', imp: 'betrag' },
  raten: { aux: 'h', du: 'rätst', er: 'rät', prät: 'riet', p2: 'geraten', imp: 'rat' },
  braten: { aux: 'h', du: 'brätst', er: 'brät', prät: 'briet', p2: 'gebraten', imp: 'brat' },
  wachsen: { aux: 's', du: 'wächst', er: 'wächst', prät: 'wuchs', p2: 'gewachsen', imp: 'wachs' },
  riechen: { aux: 'h', prät: 'roch', p2: 'gerochen', imp: 'riech' },
  springen: { aux: 's', prät: 'sprang', p2: 'gesprungen', imp: 'spring' },
  schneiden: { aux: 'h', prät: 'schnitt', p2: 'geschnitten', imp: 'schneid' },
  streiten: { aux: 'h', prät: 'stritt', p2: 'gestritten', imp: 'streit' },
  verbinden: { aux: 'h', prät: 'verband', p2: 'verbunden', imp: 'verbind' },
  entscheiden: { aux: 'h', prät: 'entschied', p2: 'entschieden', imp: 'entscheid' },
  gelten: { aux: 'h', du: 'giltst', er: 'gilt', prät: 'galt', p2: 'gegolten', imp: 'gilt' },
  schlagen: { aux: 'h', du: 'schlägst', er: 'schlägt', prät: 'schlug', p2: 'geschlagen', imp: 'schlag' },
  wiegen: { aux: 'h', prät: 'wog', p2: 'gewogen', imp: 'wieg' },
  gießen: { aux: 'h', du: 'gießt', prät: 'goss', p2: 'gegossen', imp: 'gieß' },
  befinden: { aux: 'h', prät: 'befand', p2: 'befunden', imp: 'befinde' },
  geschehen: { aux: 's', er: 'geschieht', prät: 'geschah', p2: 'geschehen' },
  erhalten: { aux: 'h', du: 'erhältst', er: 'erhält', prät: 'erhielt', p2: 'erhalten', imp: 'erhalt' }
};
delete CORE_BASE_VERBS.tun_aux;

// Cache synthesized verb objects by entry id
const synthCache = new Map();

function capFirst(s) {
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function getBaseStem(baseInf) {
  if (baseInf.endsWith('eln') || baseInf.endsWith('ern')) return baseInf.slice(0, -1);
  if (baseInf.endsWith('en')) return baseInf.slice(0, -2);
  if (baseInf.endsWith('n')) return baseInf.slice(0, -1);
  return baseInf;
}

function detectInseparablePrefix(inf) {
  for (const p of INSEPARABLE_PREFIXES) {
    if (inf.startsWith(p) && inf.length >= p.length + 4) {
      const rest = inf.slice(p.length);
      if (CORE_BASE_VERBS[rest] || /(en|ern|eln)$/.test(rest)) return p;
    }
  }
  return '';
}

function buildPrateritumTable(baseStem, needsE, irrPrat, sepPrefix) {
  const fmt = (f) => (sepPrefix ? `${f} … ${sepPrefix}` : f);
  let ich, du, er, wir, ihr, sie;

  if (irrPrat) {
    if (irrPrat.endsWith('te') || irrPrat.endsWith('de')) {
      // Weak/mixed/modal Präteritum stem ending in -te / -de (hatte, konnte, brachte, wurde)
      ich = irrPrat;
      du = irrPrat + 'st';
      er = irrPrat;
      wir = irrPrat + 'n';
      ihr = irrPrat + 't';
      sie = irrPrat + 'n';
    } else {
      // Strong verb Präteritum stem (war, ging, kam, sprach, fuhr, stand, aß, las, sah)
      const pS = /(s|ß|z|x)$/.test(irrPrat);
      const pTD = /(t|d)$/.test(irrPrat);
      ich = irrPrat;
      du = irrPrat + (pS || pTD ? 'est' : 'st');
      er = irrPrat;
      wir = irrPrat + 'en';
      ihr = irrPrat + (pTD ? 'et' : 't');
      sie = irrPrat + 'en';
    }
  } else {
    const p = baseStem + (needsE ? 'ete' : 'te');
    ich = p;
    du = p + 'st';
    er = p;
    wir = p + 'n';
    ihr = p + 't';
    sie = p + 'n';
  }

  return {
    ich: fmt(ich),
    du: fmt(du),
    'er/sie/es': fmt(er),
    wir: fmt(wir),
    ihr: fmt(ihr),
    'sie/Sie': fmt(sie)
  };
}

/**
 * Synthesizes complete 4-tense German verb conjugation (Präsens, Perfekt, Präteritum, Imperativ).
 * @param {Object} entry - Canonical lexicon entry with pos === 'verb' | 'modal'
 * @returns {Object|null}
 */
function synthesizeVerb(entry) {
  if (!entry || (entry.pos !== 'verb' && entry.pos !== 'modal')) return null;
  if (entry.id && synthCache.has(entry.id)) return synthCache.get(entry.id);

  const inf = String(entry.w || '').trim().toLowerCase();
  if (!inf || inf.length < 3) return null;

  const vf = entry.vf || {};
  const sep = vf.sep || '';
  const baseInf = sep && inf.startsWith(sep) ? inf.slice(sep.length) : inf;
  const insepPrefix = sep ? '' : (vf.insep ? (detectInseparablePrefix(inf) || 'insep') : detectInseparablePrefix(inf));
  const isInsep = Boolean(vf.insep || insepPrefix);
  const isIeren = baseInf.endsWith('ieren');

  // Resolve inherited irregular base rules:
  // 1. Direct match on full inf (e.g. vergessen, empfehlen, bekommen)
  // 2. Direct match on baseInf (e.g. abfahren -> fahren, aufstehen -> stehen)
  // 3. Inseparable compound match (e.g. verstehen -> stehen, bekommen -> kommen, bestehen -> stehen)
  let baseRule = CORE_BASE_VERBS[inf] || CORE_BASE_VERBS[baseInf] || null;
  let inheritedFromInsep = false;
  if (!baseRule && isInsep && insepPrefix && insepPrefix !== 'insep') {
    const rootAfterInsep = inf.slice(insepPrefix.length);
    if (CORE_BASE_VERBS[rootAfterInsep]) {
      baseRule = CORE_BASE_VERBS[rootAfterInsep];
      inheritedFromInsep = true;
    }
  }

  const irr = { ...(baseRule || {}), ...(vf.irr || {}) };
  // Auxiliary resolution: explicit vf.aux overrides baseRule.aux, default 'h' (haben)
  // Note: inseparable transitive compounds of sein-verbs (bekommen, verstehen, bestehen) take 'haben'!
  const auxCode = vf.aux || (inheritedFromInsep ? 'h' : (baseRule?.aux || 'h'));
  const auxVerb = auxCode === 's' ? 'sein' : 'haben';

  const baseStem = getBaseStem(baseInf);
  const needsE = /(t|d|chn|ffn|tm|dm|gn)$/.test(baseStem);
  const sEnd = /(s|ß|z|x)$/.test(baseStem);
  const isEln = baseInf.endsWith('eln');

  const prefixInsepIfNeeded = (form) => {
    if (!form) return form;
    if (inheritedFromInsep && insepPrefix && insepPrefix !== 'insep' && !form.startsWith(insepPrefix)) {
      return insepPrefix + form;
    }
    return form;
  };

  // ---------- 1. PRÄSENS ----------
  const fmtSplit = (f) => (sep ? `${f} … ${sep}` : f);
  const pIch = irr.ich ? prefixInsepIfNeeded(irr.ich)
    : isEln ? baseStem.slice(0, -2) + 'le'
    : baseStem + 'e';
  const pDu = irr.du ? prefixInsepIfNeeded(irr.du)
    : baseStem + (needsE ? 'est' : sEnd ? 't' : 'st');
  const pEr = irr.er ? prefixInsepIfNeeded(irr.er)
    : baseStem + (needsE ? 'et' : 't');
  const pWir = irr.wir ? prefixInsepIfNeeded(irr.wir) : baseInf;
  const pIhr = irr.ihr ? prefixInsepIfNeeded(irr.ihr)
    : baseStem + (needsE ? 'et' : 't');
  const pSie = irr.sie ? prefixInsepIfNeeded(irr.sie) : baseInf;

  const praesens = {
    ich: fmtSplit(pIch),
    du: fmtSplit(pDu),
    'er/sie/es': fmtSplit(pEr),
    wir: fmtSplit(pWir),
    ihr: fmtSplit(pIhr),
    'sie/Sie': fmtSplit(pSie)
  };

  // ---------- 2. PARTIZIP II & PERFEKT ----------
  let partizip2 = '';
  if (vf.irr?.p2) {
    partizip2 = vf.irr.p2;
  } else if (CORE_BASE_VERBS[inf]?.p2) {
    partizip2 = CORE_BASE_VERBS[inf].p2;
  } else if (sep && baseRule?.p2) {
    // auf + gestanden = aufgestanden; ab + gefahren = abgefahren
    partizip2 = sep + baseRule.p2;
  } else if (inheritedFromInsep && baseRule?.p2) {
    // ver + standen = verstanden; be + kommen = bekommen (strip ge-)
    const stripped = baseRule.p2.startsWith('ge') ? baseRule.p2.slice(2) : baseRule.p2;
    partizip2 = insepPrefix + stripped;
  } else if (isInsep || isIeren) {
    // besucht, bezahlt, studiert, buchstabiert, anprobiert
    partizip2 = (sep ? sep : '') + baseStem + (needsE ? 'et' : 't');
  } else if (sep) {
    partizip2 = sep + 'ge' + baseStem + (needsE ? 'et' : 't');
  } else {
    partizip2 = 'ge' + baseStem + (needsE ? 'et' : 't');
  }

  const auxForms = auxVerb === 'sein'
    ? { ich: 'bin', du: 'bist', 'er/sie/es': 'ist', wir: 'sind', ihr: 'seid', 'sie/Sie': 'sind' }
    : { ich: 'habe', du: 'hast', 'er/sie/es': 'hat', wir: 'haben', ihr: 'habt', 'sie/Sie': 'haben' };

  const perfekt = {};
  for (const [pron, af] of Object.entries(auxForms)) {
    perfekt[pron] = `${af} ${partizip2}`;
  }

  // ---------- 3. PRÄTERITUM ----------
  const irrPrat = vf.irr?.prät
    || CORE_BASE_VERBS[inf]?.prät
    || (baseRule?.prät ? prefixInsepIfNeeded(baseRule.prät) : null);
  const praeteritum = buildPrateritumTable(baseStem, needsE, irrPrat, sep);

  // ---------- 4. IMPERATIV ----------
  let imperativ = null;
  if (!irr.modal && entry.pos !== 'modal') {
    const rawDuImp = irr.imp
      ? prefixInsepIfNeeded(irr.imp)
      : (baseStem + (needsE ? 'e' : ''));
    const rawIhrImp = irr.impIhr ? prefixInsepIfNeeded(irr.impIhr) : pIhr;
    const rawSieImp = irr.impSie || `${baseInf} Sie`;
    imperativ = {
      du: capFirst(sep ? `${rawDuImp} ${sep}!` : `${rawDuImp}!`),
      ihr: capFirst(sep ? `${rawIhrImp} ${sep}!` : `${rawIhrImp}!`),
      Sie: capFirst(sep ? `${baseInf} Sie ${sep}!` : `${rawSieImp}!`)
    };
  }

  const result = {
    infinitive: entry.w,
    displayInf: sep ? `${sep}·${baseInf}` : entry.w,
    separable: Boolean(sep),
    sepPrefix: sep,
    inseparable: isInsep,
    auxiliary: auxVerb,
    caseGov: vf.case || '',
    partizip2,
    praesens,
    perfekt,
    praeteritum,
    imperativ
  };

  if (entry.id) synthCache.set(entry.id, result);
  return result;
}

/**
 * Strips the visual ' … ' marker so TTS speaks natural German ("ich stehe auf").
 */
function cleanFormForSpeech(formStr) {
  return String(formStr || '').replace(/\s*…\s*/g, ' ').replace(/\s+/g, ' ').trim();
}

// ============================================================================
// CONTEXTUAL SPLIT-VERB DETECTOR ("Ich stehe um 7 Uhr auf." -> aufstehen!)
// ============================================================================

const DETACHABLE_PREFIX_SET = new Set(SEPARABLE_PREFIXES);
const ARTICLE_OR_PREP_FOLLOW = new Set([
  'der', 'die', 'das', 'den', 'dem', 'des',
  'ein', 'eine', 'einen', 'einem', 'einer', 'eines',
  'kein', 'keine', 'keinen', 'keinem', 'keiner',
  'mein', 'meine', 'meinen', 'meinem', 'meiner',
  'dein', 'deine', 'deinen', 'deinem', 'deiner',
  'sein', 'seine', 'seinen', 'seinem', 'seiner',
  'ihr', 'ihre', 'ihren', 'ihrem', 'ihrer',
  'unser', 'unsere', 'unseren', 'unserem', 'unserer',
  'dieser', 'diese', 'dieses', 'diesen', 'diesem',
  'mir', 'dir', 'ihm', 'uns', 'euch', 'ihnen', 'mich', 'dich', 'ihn'
]);

const CLAUSE_TOKEN_RE = /[A-Za-zÄÖÜäöüßÉé]+/g;

function tokenizeClause(clauseText) {
  return Array.from(String(clauseText || '').matchAll(CLAUSE_TOKEN_RE), (m) => m[0]);
}

function isLikelyPrepositionUsage(tokens, idx) {
  // If a prefix token (e.g. "auf") is followed inside the clause by an article, pronoun, or capitalized noun
  // (e.g. "auf dem Tisch", "aus Bangladesch", "mit Freunden"), it is a PREPOSITION, NOT a detached verb prefix!
  const next = tokens[idx + 1];
  if (!next) return false; // End of clause! Prime detached prefix position!
  const nextLow = next.toLowerCase();
  if (ARTICLE_OR_PREP_FOLLOW.has(nextLow)) return true;
  if (/^[A-ZÄÖÜ]/.test(next)) return true;
  return false;
}

/**
 * Detects German separable verbs split across a clause.
 * Handles BOTH tapping the finite verb ("stehe") AND tapping the trailing prefix ("auf")!
 *
 * @param {string} tappedToken
 * @param {string} clauseText
 * @param {{ getById: Function, resolveBaseVerb: Function }} storeApi
 * @returns {Object|null} { entry, matchedForm, baseEntry }
 */
function detectSeparableVerbInClause(tappedToken, clauseText, storeApi) {
  if (!tappedToken || !clauseText || !storeApi) return null;
  const tokens = tokenizeClause(clauseText);
  if (tokens.length < 2) return null;

  const tapLow = tappedToken.toLowerCase();
  const tapIdx = tokens.findIndex((t) => t.toLowerCase() === tapLow);
  if (tapIdx === -1) return null;

  // CASE A: User tapped a trailing separable prefix (e.g., "auf" at end of "Ich stehe um 7 Uhr auf")
  if (DETACHABLE_PREFIX_SET.has(tapLow) && !isLikelyPrepositionUsage(tokens, tapIdx)) {
    // Only consider trailing position (last 2 tokens of clause)
    if (tapIdx >= tokens.length - 2) {
      // Scan earlier clause tokens for a finite verb (known base verb OR regular stem candidate!)
      for (let i = 0; i < Math.min(tapIdx, 5); i++) {
        const baseCands = storeApi.getBaseVerbCandidates(tokens[i]);
        for (const baseInf of baseCands) {
          const sepEntry = storeApi.getById(`v:${tapLow}${baseInf}`);
          if (sepEntry) {
            return {
              entry: sepEntry,
              baseEntry: storeApi.getById(`v:${baseInf}`),
              matchedForm: {
                surface: `${tokens[i]} … ${tappedToken}`,
                tappedRaw: tappedToken,
                verbToken: tokens[i],
                prefixToken: tappedToken,
                tagBn: `বাক্যে বিচ্ছিন্ন ক্রিয়া: ${tokens[i]} … ${tappedToken}`
              }
            };
          }
        }
      }
    }
  }

  // CASE B: User tapped a finite verb earlier in the clause (e.g., "stehe", "wache", "stelle", "hole")
  const tappedBaseCands = storeApi.getBaseVerbCandidates(tappedToken);
  if (tappedBaseCands.length > 0 && tapIdx < tokens.length - 1) {
    // Check last 2 tokens of clause for a detached separable prefix
    const startCheck = Math.max(tapIdx + 1, tokens.length - 2);
    for (let j = tokens.length - 1; j >= startCheck; j--) {
      const pLow = tokens[j].toLowerCase();
      if (!DETACHABLE_PREFIX_SET.has(pLow)) continue;
      if (isLikelyPrepositionUsage(tokens, j)) continue;

      for (const baseInf of tappedBaseCands) {
        const sepEntry = storeApi.getById(`v:${pLow}${baseInf}`);
        if (sepEntry) {
          return {
            entry: sepEntry,
            baseEntry: storeApi.getById(`v:${baseInf}`),
            matchedForm: {
              surface: `${tappedToken} … ${tokens[j]}`,
              tappedRaw: tappedToken,
              verbToken: tappedToken,
              prefixToken: tokens[j],
              tagBn: `বাক্যে বিচ্ছিন্ন ক্রিয়া: ${tappedToken} … ${tokens[j]}`
            }
          };
        }
      }
    }
  }

  return null;
}

// ============================================================================
// GERMAN COMPOUND NUMBER RESOLVER (1–9999 + Ordinals: zweiundzwanzig -> ২২, dreihundertzwo -> ৩০২)
// ============================================================================
const NUM_ONES = { ein: 1, eins: 1, zwei: 2, zwo: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9 };
const NUM_TEENS = {
  zehn: 10, elf: 11, zwölf: 12, dreizehn: 13, vierzehn: 14,
  fünfzehn: 15, sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19
};
const NUM_TENS = { zwanzig: 20, dreißig: 30, vierzig: 40, fünfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90 };
const ORD_IRREG = {
  erst: 1, zweit: 2, dritt: 3, viert: 4, fünft: 5, sechst: 6, siebt: 7, siebent: 7,
  acht: 8, neunt: 9, zehnt: 10, elft: 11, zwölft: 12,
  dreizehnt: 13, vierzehnt: 14, fünfzehnt: 15, sechzehnt: 16, siebzehnt: 17, achtzehnt: 18, neunzehnt: 19,
  zwanzigst: 20, dreißigst: 30, vierzigst: 40, fünfzigst: 50, sechzigst: 60, siebzigst: 70, achtzigst: 80, neunzigst: 90, hundertst: 100
};
const BARE_GROUP_ORD_BN = {
  zweit: 'দুজনে / জোড়ায় জোড়ায় (zu zweit); দ্বিতীয় (zweite)',
  dritt: 'তিনজনে (zu dritt); তৃতীয় (dritte)',
  viert: 'চারজনে (zu viert); চতুর্থ (vierte)',
  fünft: 'পাঁচজনে (zu fünft); পঞ্চম (fünfte)',
  sechst: 'ছয়জনে (zu sechst); ষষ্ঠ (sechste)',
  siebt: 'সাতজনে (zu siebt); সপ্তম (siebte)',
  neunt: 'নয়জনে (zu neunt); নবম (neunte)',
  zehnt: 'দশজনে (zu zehnt); দশম (zehnte)'
};
const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBnDigits(n) {
  return String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

function parseGermanUnder100(seg) {
  if (!seg) return 0;
  if (NUM_ONES[seg] !== undefined) return NUM_ONES[seg];
  if (NUM_TEENS[seg] !== undefined) return NUM_TEENS[seg];
  if (NUM_TENS[seg] !== undefined) return NUM_TENS[seg];
  const m = seg.match(/^(ein|zwei|zwo|drei|vier|fünf|sechs|sieben|acht|neun)und(zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig)$/);
  if (m) return NUM_ONES[m[1]] + NUM_TENS[m[2]];
  return null;
}

function parseGermanUnder1000(seg) {
  if (!seg) return 0;
  const hIdx = seg.indexOf('hundert');
  if (hIdx === -1) return parseGermanUnder100(seg);
  const left = seg.slice(0, hIdx);
  const right = seg.slice(hIdx + 7);
  const mult = left === '' ? 1 : (NUM_ONES[left] ?? NUM_TEENS[left] ?? null);
  if (mult === null) return null;
  const rem = right ? parseGermanUnder100(right.replace(/^und/, '')) : 0;
  if (rem === null) return null;
  return mult * 100 + rem;
}

function parseGermanNumber1To9999(seg) {
  if (!seg) return null;
  const tIdx = seg.indexOf('tausend');
  if (tIdx === -1) return parseGermanUnder1000(seg);
  const left = seg.slice(0, tIdx);
  const right = seg.slice(tIdx + 7);
  const mult = left === '' ? 1 : parseGermanUnder1000(left);
  if (mult === null || mult < 1) return null;
  const rem = right ? parseGermanUnder1000(right.replace(/^und/, '')) : 0;
  if (rem === null) return null;
  return mult * 1000 + rem;
}

function resolveGermanNumber(rawToken) {
  const lk = String(rawToken || '').toLowerCase().trim();
  if (lk.length < 3) return null;

  // Bare colloquial "zwo" (= 2, স্পষ্ট উচ্চারণের জন্য দুইয়ের বিকল্প)
  if (lk === 'zwo') {
    return { id: 'num:zwo', w: 'zwo', pos: 'num', m: 'সংখ্যা ২ (2 — ফোন বা ঘোষণায় zwei-এর স্পষ্ট বিকল্প)' };
  }

  // Pattern 0a: Bare group/ordinal stems (zu zweit, zu dritt, zu viert)
  if (BARE_GROUP_ORD_BN[lk]) {
    return { id: `num:${lk}`, w: lk, pos: 'num', m: BARE_GROUP_ORD_BN[lk] };
  }

  if (lk.length < 4) return null;

  // Pattern 0b: Simple & irregular ordinals 1st–100th (ersten, dritten, fünften, zwanzigsten)
  const ordStemMatch = lk.match(/^([a-zäöüß]+?)(e|en|er|es|em)$/);
  if (ordStemMatch && ORD_IRREG[ordStemMatch[1]]) {
    const val = ORD_IRREG[ordStemMatch[1]];
    return { id: `num:${ordStemMatch[1]}e`, w: `${ordStemMatch[1]}e`, pos: 'num', m: `${toBnDigits(val)}-তম (${val}.)` };
  }
  if (lk.length < 5) return null;

  // Strip optional ordinal endings (-sten, -ste, -ster, -stes, -ten, -te, -ter, -tes)
  const ordBase = lk.replace(/(sten|ste|ster|stes|ten|te|ter|tes)$/, '');
  const isOrd = ordBase !== lk && ordBase.length >= 4;
  const target = isOrd ? ordBase : lk;

  // Pattern 1+: Any compound German number 21–9999 (zweiundzwanzig, dreihundertzwo, eintausendzweihundertzwölf)
  if (target.includes('und') || target.includes('hundert') || target.includes('tausend')) {
    const val = parseGermanNumber1To9999(target);
    if (val !== null && val > 0) {
      return {
        id: `num:${target}`,
        w: target,
        pos: 'num',
        m: isOrd ? `${toBnDigits(val)}-তম (${val}.)` : `সংখ্যা ${toBnDigits(val)} (${val})`
      };
    }
  }
  return null;
}

// ============================================================================
// REVERSE MORPHOLOGY & GERMAN COMPOUND NOUN DECOMPOSER
// ============================================================================

function unUmlautVariants(str) {
  const out = new Set([str]);
  if (/[äöü]/.test(str)) {
    out.add(str.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u'));
    // Single-char reversals for stems with 2 umlauts
    out.add(str.replace(/ä/, 'a'));
    out.add(str.replace(/ö/, 'o'));
    out.add(str.replace(/ü/, 'u'));
  }
  return Array.from(out);
}

/**
 * Rule-based reverse morphological resolver for regular inflections not pre-indexed in surfaceMap.
 */
function resolveRegularInflection(rawToken, storeApi) {
  const lk = String(rawToken || '').toLowerCase();
  if (lk.length < 3) return null;
  const isCap = /^[A-ZÄÖÜ]/.test(rawToken);

  // 0. Separable zu-infinitive (kennenzulernen -> kennenlernen, aufzustehen -> aufstehen)
  if (lk.includes('zu') && /(en|ern|eln)$/.test(lk)) {
    for (const p of SEPARABLE_PREFIXES) {
      if (lk.startsWith(p + 'zu') && lk.length >= p.length + 5) {
        const base = lk.slice(p.length + 2);
        const v = storeApi.getById('v:' + p + base);
        if (v) return { entry: v, tagBn: 'zu-Infinitiv (বিচ্ছিন্ন ক্রিয়া)' };
      }
    }
  }

  // 1. Regular Partizip II: ge<stem>t / <prefix>ge<stem>t / <stem>iert
  if (lk.endsWith('t') && lk.length >= 5) {
    // Standard ge-...-t
    if (lk.startsWith('ge')) {
      const stem = lk.slice(2, -1);
      for (const cand of [stem + 'en', stem.replace(/e$/, '') + 'en', stem + 'n']) {
        const v = storeApi.getById('v:' + cand);
        if (v) return { entry: v, tagBn: 'Partizip II (Perfekt)' };
      }
    }
    // Separable prefix + ge-...-t (e.g. eingekauft, aufgemacht, abgeholt)
    for (const p of SEPARABLE_PREFIXES) {
      if (lk.startsWith(p + 'ge') && lk.length >= p.length + 5) {
        const stem = lk.slice(p.length + 2, -1);
        for (const cand of [p + stem + 'en', p + stem.replace(/e$/, '') + 'en']) {
          const v = storeApi.getById('v:' + cand);
          if (v) return { entry: v, tagBn: 'Partizip II (Perfekt)' };
        }
      }
    }
    // Inseparable or -iert (besucht, bezahlt, studiert, buchstabiert)
    const stem = lk.slice(0, -1);
    for (const cand of [stem + 'en', stem.replace(/e$/, '') + 'en']) {
      const v = storeApi.getById('v:' + cand);
      if (v) return { entry: v, tagBn: 'Partizip II / বর্তমান রূপ' };
    }
  }

  // 2. Regular Verb present / past endings
  const verbSuffixes = [
    ['test', 'Präteritum (du)'],
    ['ten', 'Präteritum (wir/sie)'],
    ['tet', 'Präteritum (ihr)'],
    ['est', 'Präsens (du)'],
    ['et', 'Präsens (er/sie/es · ihr)'],
    ['st', 'Präsens (du)'],
    ['te', 'Präteritum (ich/er·sie·es)'],
    ['t', 'Präsens (er/sie/es · ihr)'],
    ['e', 'Präsens (ich)']
  ];
  for (const [suf, tagBn] of verbSuffixes) {
    if (lk.length > suf.length + 2 && lk.endsWith(suf)) {
      const stem = lk.slice(0, -suf.length);
      for (const cand of [stem + 'en', stem + 'n', stem + 'eln', stem + 'ern']) {
        const v = storeApi.getById('v:' + cand);
        if (v) return { entry: v, tagBn };
      }
    }
  }

  // 2b. Attached separable verb finite forms in subordinate clauses (weil/wenn/dass: zurückgibt, anfängt, mitnimmt, zurückgebe)
  if (!isCap && storeApi.getBaseVerbCandidates) {
    for (const p of SEPARABLE_PREFIXES) {
      if (lk.startsWith(p) && lk.length >= p.length + 3) {
        const rest = lk.slice(p.length);
        for (const baseInf of storeApi.getBaseVerbCandidates(rest)) {
          const v = storeApi.getById('v:' + p + baseInf);
          if (v) return { entry: v, tagBn: 'উপবাক্যে বিচ্ছিন্ন ক্রিয়া (Nebensatz)' };
        }
      }
    }
  }

  // 3. Noun plural / case endings (prioritized when capitalized!)
  if (isCap) {
    // 3a. Dativ Plural -n on irregular plurals indexed in surfaceMap (den Kindern -> Kinder -> Kind, den Büchern -> Bücher -> Buch)
    if (lk.endsWith('n') && lk.length >= 5 && storeApi.findNounBySurface) {
      const datPlHit = storeApi.findNounBySurface(lk.slice(0, -1));
      if (datPlHit) return { entry: datPlHit, tagBn: 'বহুবচন (Dativ)' };
    }
    const nounSuffixes = [
      ['innen', 'নারী বহুবচন'],
      ['ern', 'বহুবচন (Dativ)'],
      ['en', 'বহুবচন / বিভক্তি'],
      ['er', 'বহুবচন (Plural)'],
      ['es', 'বিভক্তি (Genitiv)'],
      ['in', 'স্ত্রীলিঙ্গ রূপ'],
      ['e', 'বহুবচন (Plural)'],
      ['n', 'বহুবচন / বিভক্তি'],
      ['s', 'বহুবচন / Genitiv']
    ];
    for (const [suf, tagBn] of nounSuffixes) {
      if (lk.length > suf.length + 2 && lk.endsWith(suf)) {
        const base = lk.slice(0, -suf.length);
        for (const variant of unUmlautVariants(base)) {
          const n = storeApi.findByLowerPos(variant, 'noun');
          if (n) return { entry: n, tagBn };
        }
      }
    }
    // 3c. Standalone deverbal -ung / -ungen noun derived from a known verb (Besichtigung -> besichtigen)
    const ungHit = synthesizeDeverbalUngHead(lk, rawToken, storeApi);
    if (ungHit) return { entry: ungHit, tagBn: 'ক্রিয়াজাত বিশেষ্য (-ung → die)' };
  }

  // 4. Adjective declensions, comparatives & superlatives (guten, fleißige, älter, schönsten, hohen, dunklen, teuren)
  const adjSuffixes = [
    ['sten', 'সর্বোচ্চ তুলনা (Superlativ)'],
    ['ster', 'সর্বোচ্চ তুলনা (Superlativ)'],
    ['stes', 'সর্বোচ্চ তুলনা (Superlativ)'],
    ['ste', 'সর্বোচ্চ তুলনা (Superlativ)'],
    ['eren', 'তুলনামূলক (Komparativ)'],
    ['erer', 'তুলনামূলক (Komparativ)'],
    ['eres', 'তুলনামূলক (Komparativ)'],
    ['ere', 'তুলনামূলক (Komparativ)'],
    ['ens', 'সর্বোচ্চ তুলনা (অব্যয় রূপ)'],
    ['en', 'বিশেষণ রূপ'],
    ['er', 'বিশেষণ / তুলনামূলক রূপ'],
    ['es', 'বিশেষণ রূপ'],
    ['em', 'বিশেষণ রূপ (Dativ)'],
    ['e', 'বিশেষণ রূপ']
  ];
  for (const [suf, tagBn] of adjSuffixes) {
    if (lk.length > suf.length + 1 && lk.endsWith(suf)) {
      const base = lk.slice(0, -suf.length);
      const irregularAdjBases = [];
      if (base === 'hoh' || base === 'höh' || base === 'höch') irregularAdjBases.push('hoch');
      if (base === 'bess' || base === 'best') irregularAdjBases.push('gut');
      if (base === 'mehr' || base === 'meist') irregularAdjBases.push('viel');
      if (base === 'näch') irregularAdjBases.push('nah');
      if (base.endsWith('kl') && base.length >= 4) irregularAdjBases.push(base.slice(0, -1) + 'el');
      if (base.endsWith('ur') && base.length >= 4) irregularAdjBases.push(base.slice(0, -1) + 'er');

      for (const variant of [...unUmlautVariants(base), ...irregularAdjBases]) {
        const hit = storeApi.findByLowerPos(variant, 'adj')
          || storeApi.findByLowerPos(variant, 'pron')
          || storeApi.findByLowerPos(variant, 'art')
          || storeApi.findByLowerPos(variant, 'num');
        if (hit) return { entry: hit, tagBn };
      }
      // Declined Partizip II used as adjective (gebrannten -> brennen, bestandenen -> bestehen, gegrillter -> grillen)
      if (['e', 'en', 'er', 'es', 'em'].includes(suf) && base.length >= 4 && storeApi.findPartizip2) {
        const p2Verb = storeApi.findPartizip2(base);
        if (p2Verb) return { entry: p2Verb, tagBn: 'Partizip II (বিশেষণ রূপ)' };
      }
    }
  }

  return null;
}

function synthesizeDeverbalUngHead(rightPart, rawRightDisplay, storeApi) {
  const m = rightPart.match(/^([a-zäöüß]{3,})(ung|ungen)$/);
  if (!m) return null;
  const stem = m[1];
  const verbCands = [stem + 'en', stem + 'n'];
  if (stem.endsWith('l') || stem.endsWith('r')) {
    verbCands.push(stem.slice(0, -1) + 'e' + stem.slice(-1) + 'n'); // handl -> handeln, wandr -> wandern
  }
  for (const vc of verbCands) {
    const v = storeApi.findByLowerPos(vc, 'verb');
    if (v) {
      const singRaw = rawRightDisplay.replace(/ungen$/i, 'ung');
      const singCap = singRaw.charAt(0).toUpperCase() + singRaw.slice(1);
      return {
        id: `n:${singCap}`,
        w: singCap,
        pos: 'noun',
        a: 'die',
        g: 'f',
        pl: `die ${singCap}en`,
        m: v.m
      };
    }
  }
  return null;
}

/**
 * Decomposes unseen German compound nouns (e.g. Krankenhauszimmer -> Krankenhaus + das Zimmer,
 * Buchhandlung -> Buch + die Handlung, WLAN-Passwort -> WLAN + das Passwort, Erdbeerkuchen -> Erdbeere + der Kuchen).
 * Inherits 100% grammatically accurate German gender & plural from the right-hand head noun!
 */
function decomposeCompoundNoun(rawToken, storeApi, depth = 0) {
  const clean = String(rawToken || '').trim();
  if (clean.length < 6 || !/^[A-ZÄÖÜ0-9]/.test(clean)) return null;

  // 0. Hyphenated compounds (WLAN-Passwort, WG-Zimmer, A1-Wörterbuch, Goethe-Zertifikat, 3-Zimmer-Wohnung)
  if (clean.includes('-')) {
    const lastDash = clean.lastIndexOf('-');
    const leftRaw = clean.slice(0, lastDash).trim();
    const rightRaw = clean.slice(lastDash + 1).trim();
    if (leftRaw.length >= 2 && rightRaw.length >= 3 && /^[A-ZÄÖÜ]/.test(rightRaw)) {
      const rLow = rightRaw.toLowerCase();
      const headNoun = storeApi.findByLowerPos(rLow, 'noun')
        || storeApi.findNounBySurface?.(rLow)
        || (rLow.endsWith('n') ? storeApi.findNounBySurface?.(rLow.slice(0, -1)) : null)
        || (depth < 1 ? decomposeCompoundNoun(rightRaw, storeApi, depth + 1) : null);
      if (headNoun) {
        const lLow = leftRaw.toLowerCase();
        const modEntry = storeApi.findByLowerPos(lLow, 'noun')
          || storeApi.findByLowerPos(lLow, 'adj')
          || (depth < 1 && /^[A-ZÄÖÜ]/.test(leftRaw) ? decomposeCompoundNoun(leftRaw, storeApi, depth + 1) : null)
          || { w: leftRaw, m: leftRaw };
        const headPlBase = headNoun.pl && !headNoun.pl.startsWith('—')
          ? headNoun.pl.replace(/^die\s+/i, '').trim()
          : '';
        return {
          id: `n:${clean}`,
          w: clean,
          displayCompound: `${leftRaw}-${headNoun.w}`,
          pos: 'noun',
          a: headNoun.a || '',
          g: headNoun.g || '',
          pl: headPlBase ? `die ${leftRaw}-${headPlBase}` : '',
          m: modEntry.m === leftRaw ? `${leftRaw} · ${headNoun.m}` : `${modEntry.m} + ${headNoun.m}`,
          compoundParts: {
            modifier: { w: modEntry.w, m: modEntry.m },
            head: { w: headNoun.w, a: headNoun.a, g: headNoun.g, m: headNoun.m }
          },
          tip: `জার্মানে যৌগিক শব্দের আর্টিকেল সবসময় শেষের শব্দ (${headNoun.a ? headNoun.a + ' ' : ''}${headNoun.w}) থেকে আসে।`
        };
      }
    }
  }

  if (clean.length < 6 || !/^[A-ZÄÖÜ]/.test(clean)) return null;
  const lk = clean.toLowerCase();
  const TWO_CHAR_PREFIX_MODS = new Set(['ab', 'an', 'um', 'zu', 'in']);

  // Two-pass compound splitter:
  //   Pass 1 (directOnly = true): prefers clean 2-part splits where BOTH modifier & head exist directly (e.g. Krankenhaus + Zimmer)!
  //   Pass 2 (directOnly = false): only when no direct 2-part split exists and depth < 1, allows 3-part recursive sub-compounds!
  const passes = depth < 1 ? [true, false] : [true];

  for (const directOnly of passes) {
    for (let i = 2; i <= lk.length - 3; i++) {
      if (i === 2 && !TWO_CHAR_PREFIX_MODS.has(lk.slice(0, 2))) continue;
      const rightPart = lk.slice(i);
      const rightDisplay = clean.slice(i);
      const rightCap = rightDisplay.charAt(0).toUpperCase() + rightDisplay.slice(1);
      const headNoun = storeApi.findByLowerPos(rightPart, 'noun')
        || storeApi.findNounBySurface?.(rightPart)
        || (rightPart.endsWith('n') && rightPart.length >= 4 ? storeApi.findNounBySurface?.(rightPart.slice(0, -1)) : null)
        || synthesizeDeverbalUngHead(rightPart, rightDisplay, storeApi)
        || (!directOnly && depth < 1 && rightCap.length >= 6 ? decomposeCompoundNoun(rightCap, storeApi, depth + 1) : null);
      if (!headNoun) continue;

      const leftRaw = lk.slice(0, i);
      const leftCands = [leftRaw, leftRaw + 'e'];
      if (leftRaw.endsWith('es') && leftRaw.length > 4) leftCands.push(leftRaw.slice(0, -2));
      if (leftRaw.endsWith('en') && leftRaw.length > 4) leftCands.push(leftRaw.slice(0, -2), leftRaw.slice(0, -1));
      if (leftRaw.endsWith('er') && leftRaw.length > 4) {
        for (const v of unUmlautVariants(leftRaw.slice(0, -2))) leftCands.push(v);
      }
      if (leftRaw.endsWith('s') && leftRaw.length > 3) leftCands.push(leftRaw.slice(0, -1));
      if (leftRaw.endsWith('n') && leftRaw.length > 3) leftCands.push(leftRaw.slice(0, -1));

      let modEntry = null;
      for (const lc of leftCands) {
        modEntry = storeApi.findByLowerPos(lc, 'noun')
          || storeApi.findNounBySurface?.(lc)
          || storeApi.findByLowerPos(lc, 'adj')
          || storeApi.findByLowerPos(lc, 'adv')
          || storeApi.findByLowerPos(lc, 'prep')
          || storeApi.findByLowerPos(lc, 'verb')
          || storeApi.findByLowerPos(lc + 'en', 'verb')
          || (/(e|er|el)$/.test(lc) ? storeApi.findByLowerPos(lc + 'n', 'verb') : null);
        if (modEntry) break;
      }
      if (!modEntry && !directOnly && depth < 1 && i >= 6) {
        modEntry = decomposeCompoundNoun(clean.slice(0, i), storeApi, depth + 1);
      }

      if (modEntry) {
        const headPlBase = headNoun.pl && !headNoun.pl.startsWith('—')
          ? headNoun.pl.replace(/^die\s+/i, '').replace(/\s*\(.*\)$/, '').trim()
          : '';
        const modPrefixDisplay = clean.slice(0, i);
        const compoundPl = headPlBase
          ? `die ${modPrefixDisplay}${headPlBase.toLowerCase()}`
          : '';
        const singularCanon = `${modPrefixDisplay}${headNoun.w.toLowerCase()}`;

        return {
          id: `n:${singularCanon}`,
          w: singularCanon,
          displayCompound: `${modPrefixDisplay}·${headNoun.w.toLowerCase()}`,
          pos: 'noun',
          a: headNoun.a || '',
          g: headNoun.g || '',
          pl: compoundPl,
          m: `${modEntry.m} + ${headNoun.m}`,
          compoundParts: {
            modifier: { w: modEntry.w, m: modEntry.m },
            head: { w: headNoun.w, a: headNoun.a, g: headNoun.g, m: headNoun.m }
          },
          tip: `জার্মানে যৌগিক শব্দের আর্টিকেল সবসময় শেষের শব্দ (${headNoun.a ? headNoun.a + ' ' : ''}${headNoun.w}) থেকে আসে।`
        };
      }
    }
  }

  return null;
}
exports.SEPARABLE_PREFIXES = SEPARABLE_PREFIXES;
exports.INSEPARABLE_PREFIXES = INSEPARABLE_PREFIXES;
exports.CORE_BASE_VERBS = CORE_BASE_VERBS;
exports.synthesizeVerb = synthesizeVerb;
exports.cleanFormForSpeech = cleanFormForSpeech;
exports.detectSeparableVerbInClause = detectSeparableVerbInClause;
exports.resolveGermanNumber = resolveGermanNumber;
exports.resolveRegularInflection = resolveRegularInflection;
exports.decomposeCompoundNoun = decomposeCompoundNoun;
});
__def("sentence-diff", function(exports, __req) {
/**
 * Deutsch Workbook — Sentence FSRS ID, Word-Aligned Character-by-Character Diff,
 * Live Typing Slots & Progressive Hint Engine (src/core/sentence-diff.js)
 *
 * Pure, zero-DOM ES module shared by fsrs.js, fsrs-modes.js, fsrs-view.js,
 * and Node automated unit tests.
 *
 * Blueprint: word-inspector-fsrs-blueprint/08-sentence-mining-and-fsrs/02-sentence-fsrs-schema-and-diff-engine.md
 */

const UMLAUT_FOLD = {
  ä: 'a', ö: 'o', ü: 'u', ß: 'ss',
  Ä: 'a', Ö: 'o', Ü: 'u', ẞ: 'ss'
};

const BASE_TO_UMLAUT = { a: 'ä', o: 'ö', u: 'ü' };
const DIGRAPH_TO_UMLAUT = { ae: 'ä', oe: 'ö', ue: 'ü', ss: 'ß' };

/**
 * Normalizes a German sentence for deterministic deduplication & ID hashing.
 * Ignores outer/extra whitespace, case, and punctuation differences.
 */
function normalizeSentenceKey(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/ẞ/g, 'ß')
    .replace(/[„“"«»'’.,!?;:()[\]{}—–…]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Synchronous FNV-1a 32-bit hex hash (zero crypto dependency, Node + browser identical). */
function fnv1a32(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

/**
 * Generates a canonical, collision-free, human-readable Sentence Card ID (`s:<hash>-<slug>`).
 * Deduplicates `"Ich heiße Nadia."` and `"ich   heiße  nadia"` to the exact same ID.
 */
function makeSentenceId(sentenceDe) {
  const norm = normalizeSentenceKey(sentenceDe);
  if (!norm) return '';
  const hash = fnv1a32(norm);
  const slug = norm
    .split(' ')
    .slice(0, 2)
    .join('-')
    .replace(/[^a-z0-9äöüß-]/g, '')
    .slice(0, 18);
  return `s:${hash}${slug ? '-' + slug : ''}`;
}

/** Folds a German word to ASCII lowercase for fuzzy word-level alignment. */
function foldGerman(str) {
  let out = '';
  for (const ch of String(str || '')) {
    if (UMLAUT_FOLD[ch]) out += UMLAUT_FOLD[ch];
    else out += ch.toLowerCase();
  }
  return out;
}

/**
 * Splits a sentence into structured word tokens preserving leading/trailing punctuation
 * (while keeping internal hyphens/apostrophes like `E-Mail`, `U-Bahn`, `geht's` intact).
 * @returns {Array<{ raw: string, leadingPunct: string, word: string, trailingPunct: string }>}
 */
function tokenizeSentence(sentence) {
  const cleaned = String(sentence || '').trim().replace(/\s+/g, ' ');
  if (!cleaned) return [];
  const rawTokens = cleaned.split(' ');
  const out = [];

  for (const raw of rawTokens) {
    const m = raw.match(/^([„“"«»(\[]*)([A-Za-zÄÖÜäöüßẞÉéÈèÊêÀàÂâÇç0-9](?:[A-Za-zÄÖÜäöüßẞÉéÈèÊêÀàÂâÇç0-9'’-]*[A-Za-zÄÖÜäöüßẞÉéÈèÊêÀàÂâÇç0-9])?)([.,!?;:„“"«»)\]]*)$/);
    if (m) {
      out.push({
        raw,
        leadingPunct: m[1] || '',
        word: m[2],
        trailingPunct: m[3] || ''
      });
    } else if (/[A-Za-zÄÖÜäöüßẞ0-9]/.test(raw)) {
      const lead = (raw.match(/^[^A-Za-zÄÖÜäöüßẞ0-9]+/) || [''])[0];
      const trail = (raw.match(/[^A-Za-zÄÖÜäöüßẞ0-9]+$/) || [''])[0];
      const core = raw.slice(lead.length, raw.length - trail.length) || raw;
      out.push({ raw, leadingPunct: lead, word: core, trailingPunct: trail });
    } else if (out.length > 0) {
      // Attach standalone punctuation to previous word's trailingPunct
      out[out.length - 1].trailingPunct += raw;
    }
  }
  return out;
}

function isUmlautBasePair(a, b) {
  const la = a.toLowerCase();
  const lb = b.toLowerCase();
  return BASE_TO_UMLAUT[la] === lb || BASE_TO_UMLAUT[lb] === la;
}

function isDigraphMatch(digraph, singleChar) {
  const ld = digraph.toLowerCase();
  const ls = singleChar === 'ẞ' ? 'ß' : singleChar.toLowerCase();
  return DIGRAPH_TO_UMLAUT[ld] === ls;
}

/**
 * Character-level DP alignment for a single German word pair (`targetWord` vs `typedWord`).
 * Supports 2-to-1 German digraphs (`ae↔ä`, `oe↔ö`, `ue↔ü`, `ss↔ß`) as clean `umlaut-warn`
 * and case-only differences as `case-warn` without misaligning subsequent characters!
 */
function diffWordChars(targetWord, typedWord) {
  const T = Array.from(String(targetWord || ''));
  const U = Array.from(String(typedWord || ''));
  const m = T.length;
  const n = U.length;

  // dp[i][j] = min alignment cost for T[0..i-1] and U[0..j-1]
  const dp = Array.from({ length: m + 1 }, () => new Float64Array(n + 1));
  const bt = Array.from({ length: m + 1 }, () => new Uint8Array(n + 1));
  // Backtrack op codes:
  // 1 = match/sub (1:1), 2 = delete from target (missing), 3 = insert in typed (extra)
  // 4 = 1 target umlaut/ß <-> 2 typed ASCII chars (e.g. ß <-> ss, ä <-> ae)
  // 5 = 2 target ASCII chars <-> 1 typed umlaut/ß (e.g. ss <-> ß)

  for (let i = 1; i <= m; i++) {
    dp[i][0] = i;
    bt[i][0] = 2;
  }
  for (let j = 1; j <= n; j++) {
    dp[0][j] = j;
    bt[0][j] = 3;
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const tc = T[i - 1];
      const uc = U[j - 1];

      let subCost = 1.0;
      if (tc === uc) subCost = 0;
      else if (tc.toLowerCase() === uc.toLowerCase() || (tc === 'ẞ' && uc === 'ß') || (tc === 'ß' && uc === 'ẞ')) subCost = 0.25;
      else if (isUmlautBasePair(tc, uc)) subCost = 0.35;

      let best = dp[i - 1][j - 1] + subCost;
      let op = 1;

      const delCost = dp[i - 1][j] + 1.0;
      if (delCost < best) { best = delCost; op = 2; }

      const insCost = dp[i][j - 1] + 1.0;
      if (insCost < best) { best = insCost; op = 3; }

      // German digraph: typed 2 chars (ss/ae/oe/ue) for target 1 char (ß/ä/ö/ü)
      if (j >= 2 && isDigraphMatch(U[j - 2] + U[j - 1], tc)) {
        const dgCost = dp[i - 1][j - 2] + 0.3;
        if (dgCost < best) { best = dgCost; op = 4; }
      }
      // Reverse digraph: typed 1 umlaut/ß for target 2 chars (ss/ae/oe/ue)
      if (i >= 2 && isDigraphMatch(T[i - 2] + T[i - 1], uc)) {
        const rdgCost = dp[i - 2][j - 1] + 0.3;
        if (rdgCost < best) { best = rdgCost; op = 5; }
      }

      dp[i][j] = best;
      bt[i][j] = op;
    }
  }

  // Reconstruct alignment backwards
  const chars = [];
  let i = m;
  let j = n;
  let hasCaseWarn = false;
  let hasUmlautWarn = false;
  let hasHardError = false;

  while (i > 0 || j > 0) {
    const op = bt[i][j];
    if (op === 1) {
      const tc = T[i - 1];
      const uc = U[j - 1];
      let status = 'wrong';
      if (tc === uc) {
        status = 'exact';
      } else if (tc.toLowerCase() === uc.toLowerCase()) {
        status = 'case-warn';
        hasCaseWarn = true;
      } else if (isUmlautBasePair(tc, uc)) {
        status = 'umlaut-warn';
        hasUmlautWarn = true;
      } else {
        status = 'wrong';
        hasHardError = true;
      }
      chars.push({ target: tc, typed: uc, status });
      i--;
      j--;
    } else if (op === 2) {
      hasHardError = true;
      chars.push({ target: T[i - 1], typed: '', status: 'missing' });
      i--;
    } else if (op === 3) {
      hasHardError = true;
      chars.push({ target: '', typed: U[j - 1], status: 'extra' });
      j--;
    } else if (op === 4) {
      hasUmlautWarn = true;
      chars.push({ target: T[i - 1], typed: U[j - 2] + U[j - 1], status: 'umlaut-warn' });
      i--;
      j -= 2;
    } else if (op === 5) {
      hasUmlautWarn = true;
      chars.push({ target: T[i - 2] + T[i - 1], typed: U[j - 1], status: 'umlaut-warn' });
      i -= 2;
      j--;
    } else {
      break;
    }
  }
  chars.reverse();

  const status = hasHardError
    ? 'bad'
    : (hasCaseWarn || hasUmlautWarn ? 'warn' : 'exact');

  return { status, chars, hasCaseWarn, hasUmlautWarn, cost: dp[m][n] };
}

/** Normalized word similarity cost in [0, 1] for Word-Level DP alignment. */
function wordAlignCost(targetWord, typedWord) {
  if (targetWord === typedWord) return 0;
  const ft = foldGerman(targetWord);
  const fu = foldGerman(typedWord);
  if (ft === fu) return 0.12; // Case or umlaut difference only -> strongly align!

  // Quick Levenshtein on folded words
  const m = ft.length;
  const n = fu.length;
  const maxLen = Math.max(m, n, 1);
  if (Math.abs(m - n) / maxLen > 0.65) return 0.95;

  let prev = Array.from({ length: n + 1 }, (_, k) => k);
  for (let i = 1; i <= m; i++) {
    const curr = [i];
    for (let j = 1; j <= n; j++) {
      const c = ft[i - 1] === fu[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + c);
    }
    prev = curr;
  }
  const ratio = prev[n] / maxLen;
  return ratio <= 0.55 ? 0.15 + ratio * 0.8 : 1.15;
}

/**
 * Full Two-Stage Word-Aligned Character-by-Character Sentence Grader.
 * Missing 1 letter in word #2 NEVER cascades red errors onto words #3..#15!
 */
function gradeSentenceAttempt(targetDe, typedRaw, { hintsUsed = 0 } = {}) {
  const tTokens = tokenizeSentence(targetDe);
  const uTokens = tokenizeSentence(typedRaw);
  const m = tTokens.length;
  const n = uTokens.length;

  // Stage 1: Word-Level DP alignment
  const dp = Array.from({ length: m + 1 }, () => new Float64Array(n + 1));
  const bt = Array.from({ length: m + 1 }, () => new Uint8Array(n + 1)); // 1=align, 2=missing word, 3=extra word

  for (let i = 1; i <= m; i++) { dp[i][0] = i * 0.9; bt[i][0] = 2; }
  for (let j = 1; j <= n; j++) { dp[0][j] = j * 0.9; bt[0][j] = 3; }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const sub = dp[i - 1][j - 1] + wordAlignCost(tTokens[i - 1].word, uTokens[j - 1].word);
      const del = dp[i - 1][j] + 0.9;
      const ins = dp[i][j - 1] + 0.9;
      if (sub <= del && sub <= ins) { dp[i][j] = sub; bt[i][j] = 1; }
      else if (del <= ins) { dp[i][j] = del; bt[i][j] = 2; }
      else { dp[i][j] = ins; bt[i][j] = 3; }
    }
  }

  const aligned = [];
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    const op = bt[i][j];
    if (op === 1) { aligned.push({ t: tTokens[i - 1], u: uTokens[j - 1] }); i--; j--; }
    else if (op === 2) { aligned.push({ t: tTokens[i - 1], u: null }); i--; }
    else { aligned.push({ t: null, u: uTokens[j - 1] }); j--; }
  }
  aligned.reverse();

  // Stage 2: Character-level diff per aligned word pair + metrics + Bengali tips
  const wordDiffs = [];
  const tipsBn = [];
  const seenTipKeys = new Set();
  const pushTip = (key, msg) => {
    if (tipsBn.length >= 3 || seenTipKeys.has(key)) return;
    seenTipKeys.add(key);
    tipsBn.push(msg);
  };

  let scoreSum = 0;
  let slotTotal = 0;
  let wordsCorrect = 0;
  let warnWords = 0;
  let badWords = 0;
  let missingWords = 0;
  let extraWords = 0;

  for (const pair of aligned) {
    if (pair.t && pair.u) {
      const wd = diffWordChars(pair.t.word, pair.u.word);
      wordDiffs.push({
        targetWord: pair.t.word,
        typedWord: pair.u.word,
        trailingPunct: pair.t.trailingPunct,
        status: wd.status,
        chars: wd.chars
      });
      if (wd.status === 'exact') wordsCorrect++;
      else if (wd.status === 'warn') warnWords++;
      else badWords++;
      for (const c of wd.chars) {
        slotTotal += 1;
        if (c.status === 'exact') scoreSum += 1;
        else if (c.status === 'case-warn' || c.status === 'umlaut-warn') scoreSum += 0.75;
      }
      if (wd.hasUmlautWarn) {
        pushTip(`um:${pair.t.word}`, `উমলাউট/ß খেয়াল করুন: '${pair.u.word}' → '${pair.t.word}'`);
      } else if (wd.hasCaseWarn) {
        pushTip(`case:${pair.t.word}`, `বড়/ছোট হাতের অক্ষর খেয়াল করুন: '${pair.u.word}' → '${pair.t.word}'`);
      }
    } else if (pair.t && !pair.u) {
      missingWords++;
      const tChars = Array.from(pair.t.word);
      slotTotal += tChars.length;
      wordDiffs.push({
        targetWord: pair.t.word,
        typedWord: '',
        trailingPunct: pair.t.trailingPunct,
        status: 'missing',
        chars: tChars.map((ch) => ({ target: ch, typed: '', status: 'missing' }))
      });
    } else if (!pair.t && pair.u) {
      extraWords++;
      const uChars = Array.from(pair.u.word);
      slotTotal += uChars.length;
      wordDiffs.push({
        targetWord: '',
        typedWord: pair.u.word,
        trailingPunct: '',
        status: 'extra',
        chars: uChars.map((ch) => ({ target: '', typed: ch, status: 'extra' }))
      });
    }
  }

  if (missingWords > 0) {
    pushTip('miss-w', `${missingWords}টি শব্দ বাদ পড়েছে — লাল বক্সের শব্দগুলো দেখে নিন।`);
  }
  if (extraWords > 0) {
    pushTip('extra-w', `${extraWords}টি বাড়তি শব্দ লেখা হয়েছে।`);
  }

  // Stage 3: Gentle punctuation check
  const targetEndPunct = (String(targetDe || '').trim().match(/[.!?]$/) || [''])[0];
  const typedEndPunct = (String(typedRaw || '').trim().match(/[.!?]$/) || [''])[0];
  let punctTipBn = '';
  if (targetEndPunct && targetEndPunct !== typedEndPunct && wordsCorrect === m && extraWords === 0) {
    punctTipBn = `বাক্যের শেষে '${targetEndPunct}' চিহ্নটি মনে রাখুন।`;
    pushTip('punct', punctTipBn);
  }

  const charAccuracyPct = slotTotal > 0 ? Math.round((scoreSum / slotTotal) * 100) : 0;
  const wordAccuracyPct = m > 0 ? Math.round((wordsCorrect / m) * 100) : 0;
  const exactMatch = m > 0 && wordsCorrect === m && extraWords === 0 && missingWords === 0;
  const strictExact = exactMatch && (!targetEndPunct || targetEndPunct === typedEndPunct);

  let suggestedRating = 1; // আবার
  if (exactMatch && hintsUsed === 0) suggestedRating = 4; // সহজ
  else if (exactMatch || (charAccuracyPct >= 95 && badWords === 0 && missingWords === 0 && extraWords === 0 && warnWords <= 1)) suggestedRating = 3; // ভালো
  else if (charAccuracyPct >= 75) suggestedRating = 2; // কঠিন
  else suggestedRating = 1; // আবার

  return {
    exactMatch,
    strictExact,
    charAccuracyPct,
    wordAccuracyPct,
    wordsCorrect,
    wordsTotal: m,
    missingWords,
    extraWords,
    wordDiffs,
    tipsBn,
    punctTipBn,
    suggestedRating
  };
}

/**
 * Ultra-fast (< 0.5ms) live keystroke slot calculator for Word-Wrapped Sentence Spelling UI.
 * Never shifts remaining words when the user types inside the current word!
 */
function computeLiveSentenceSlots(targetDe, typedRaw) {
  const tTokens = tokenizeSentence(targetDe);
  const rawStr = String(typedRaw || '');
  const hasTrailingSpace = /\s$/.test(rawStr);
  const trimmed = rawStr.trim();
  const uRawParts = trimmed ? trimmed.split(/\s+/) : [];

  // Strip punctuation from typed words when aligning live slots
  const uWords = uRawParts.map((p) => p.replace(/^[„“"«»(\[]+|[.,!?;:„“"«»)\]]+$/g, ''));

  // Which word index has the active cursor?
  const activeWordIdx = uWords.length === 0
    ? 0
    : hasTrailingSpace
      ? uWords.length
      : uWords.length - 1;

  let allExact = tTokens.length > 0 && uWords.length === tTokens.length;

  const words = tTokens.map((tok, wi) => {
    const tChars = Array.from(tok.word);
    const uWord = uWords[wi] || '';
    const uChars = Array.from(uWord);
    const isActiveWord = wi === activeWordIdx;

    const chars = tChars.map((tc, ci) => {
      const uc = uChars[ci];
      if (uc !== undefined) {
        if (uc === tc) return { target: tc, disp: uc, status: 'ok' };
        if (uc.toLowerCase() === tc.toLowerCase() || isUmlautBasePair(tc, uc)) {
          allExact = false;
          return { target: tc, disp: uc, status: 'warn' };
        }
        allExact = false;
        return { target: tc, disp: uc, status: 'bad' };
      }
      allExact = false;
      const isCur = isActiveWord && ci === uChars.length;
      return { target: tc, disp: '_', status: isCur ? 'cur' : 'empty' };
    });

    // If user typed extra chars beyond word length on this word, show subtle overflow indicator
    if (uChars.length > tChars.length) {
      allExact = false;
    }

    return {
      word: tok.word,
      leadingPunct: tok.leadingPunct,
      trailingPunct: tok.trailingPunct,
      chars,
      hasOverflow: uChars.length > tChars.length
    };
  });

  return {
    words,
    typedWordCount: uWords.length,
    totalWords: tTokens.length,
    isComplete: allExact
  };
}

/**
 * Progressive Hint Engine (`+1 অক্ষর` or `+1 শব্দ`):
 * Always advances cleanly across word boundaries without wasting a hint on spaces!
 */
function computeSentenceHint(targetDe, typedRaw, mode = 'char') {
  const tTokens = tokenizeSentence(targetDe);
  if (!tTokens.length) return String(typedRaw || '');

  const rawStr = String(typedRaw || '');
  const trimmed = rawStr.trim();
  const uWords = trimmed
    ? trimmed.split(/\s+/).map((p) => p.replace(/^[„“"«»(\[]+|[.,!?;:„“"«»)\]]+$/g, ''))
    : [];

  // Find first word index where typed word is missing or does not match target word
  let wi = 0;
  while (wi < tTokens.length && wi < uWords.length && uWords[wi] === tTokens[wi].word) {
    wi++;
  }

  // Already completely matched all target words!
  if (wi >= tTokens.length) {
    return String(targetDe || '').trim();
  }

  const prefixWords = tTokens.slice(0, wi).map((t) => `${t.leadingPunct}${t.word}${t.trailingPunct}`);
  const targetWord = tTokens[wi].word;
  const hasMoreWords = wi + 1 < tTokens.length;

  if (mode === 'word') {
    const completed = [...prefixWords, `${tTokens[wi].leadingPunct}${targetWord}${tTokens[wi].trailingPunct}`];
    return completed.join(' ') + (hasMoreWords ? ' ' : '');
  }

  // mode === 'char': preserve exact matching character prefix of word wi, then reveal 1 next char
  const curTyped = uWords[wi] || '';
  const tChars = Array.from(targetWord);
  const uChars = Array.from(curTyped);
  let ci = 0;
  while (ci < tChars.length && ci < uChars.length && uChars[ci] === tChars[ci]) {
    ci++;
  }
  const nextWordPart = tChars.slice(0, Math.min(tChars.length, ci + 1)).join('');
  const finishedWord = ci + 1 >= tChars.length;
  const nextTokenText = finishedWord
    ? `${tTokens[wi].leadingPunct}${nextWordPart}${tTokens[wi].trailingPunct}`
    : `${tTokens[wi].leadingPunct}${nextWordPart}`;

  const parts = [...prefixWords, nextTokenText];
  return parts.join(' ') + (finishedWord && hasMoreWords ? ' ' : '');
}
exports.normalizeSentenceKey = normalizeSentenceKey;
exports.fnv1a32 = fnv1a32;
exports.makeSentenceId = makeSentenceId;
exports.tokenizeSentence = tokenizeSentence;
exports.diffWordChars = diffWordChars;
exports.gradeSentenceAttempt = gradeSentenceAttempt;
exports.computeLiveSentenceSlots = computeLiveSentenceSlots;
exports.computeSentenceHint = computeSentenceHint;
});
__def("fsrs-engine", function(exports, __req) {
/**
 * Deutsch Workbook — Official FSRS-5 Spaced Repetition Math Engine (src/core/fsrs-engine.js)
 *
 * Pure stateless implementation of the official 19-weight FSRS-5 scheduler:
 *   - Power-law forgetting curve R(t, S) = (1 + 19/81 * t / S)^(-0.5)
 *   - Proper exponential stability growth (3d -> 11d -> 35d -> 101d -> 270d -> 1.8y)
 *   - Same-day review stability (w17, w18) + Post-lapse stability (w11..w14)
 *   - Configurable desiredRetention (0.85 / 0.90 / 0.95) & ±5% fuzzing (>= 7d)
 *   - Intra-session Learn-Ahead queue builder (default 20 min)
 *   - Bug-free Bengali interval & countdown formatting (minutes / hours / days / months / years)
 */

const MIN_MS = 60 * 1000;
const HOUR_MS = 60 * MIN_MS;
const DAY_MS = 24 * HOUR_MS;
const MAX_CUSTOM_MINUTES = 365 * 24 * 60; // 365 days hard safety ceiling

const DEFAULT_BUTTON_INTERVALS = Object.freeze({
  mode: 'fsrs', // 'fsrs' | 'smart-custom' | 'fixed-custom'
  againMin: 1,
  hardMin: 6,
  goodMin: 3 * 24 * 60,   // 3 days
  easyMin: 16 * 24 * 60   // 16 days
});

/**
 * Future-proof sanitizer & monotonic guard for user-configured 4-button intervals.
 * Guarantees: valid mode, finite clamped [1m..365d], and againMin <= hardMin <= goodMin <= easyMin.
 */
function sanitizeButtonIntervals(raw = {}) {
  const src = (raw && typeof raw === 'object') ? raw : {};
  const mode = (src.mode === 'smart-custom' || src.mode === 'fixed-custom') ? src.mode : 'fsrs';
  const toSafeMin = (val, fallback) => {
    const n = Math.round(Number(val));
    if (!Number.isFinite(n) || n < 1) return fallback;
    return clamp(n, 1, MAX_CUSTOM_MINUTES);
  };
  const againMin = toSafeMin(src.againMin, DEFAULT_BUTTON_INTERVALS.againMin);
  const hardMin = Math.max(againMin, toSafeMin(src.hardMin, DEFAULT_BUTTON_INTERVALS.hardMin));
  const goodMin = Math.max(hardMin, toSafeMin(src.goodMin, DEFAULT_BUTTON_INTERVALS.goodMin));
  const easyMin = Math.max(goodMin, toSafeMin(src.easyMin, DEFAULT_BUTTON_INTERVALS.easyMin));
  return { mode, againMin, hardMin, goodMin, easyMin };
}

/** Converts integer minutes to clean { value, unit: 'm' | 'h' | 'd' } for Settings UI */
function splitMinutesToDisplay(mins) {
  const m = clamp(Math.round(Number(mins) || 1), 1, MAX_CUSTOM_MINUTES);
  if (m % (24 * 60) === 0) return { value: m / (24 * 60), unit: 'd' };
  if (m % 60 === 0 && m >= 60) return { value: m / 60, unit: 'h' };
  return { value: m, unit: 'm' };
}

/** Converts { value, unit } from Settings UI into safe integer minutes [1m..365d] */
function combineValueUnitToMinutes(value, unit = 'm') {
  const num = Math.max(1, Math.round(Number(value) || 1));
  const mult = unit === 'd' ? 24 * 60 : unit === 'h' ? 60 : 1;
  return clamp(num * mult, 1, MAX_CUSTOM_MINUTES);
}

const FSRS5_WEIGHTS = [
  0.40255,  // w0:  S0(Again)
  1.18385,  // w1:  S0(Hard)
  3.17300,  // w2:  S0(Good)
  15.69105, // w3:  S0(Easy)
  7.19490,  // w4:  D0 base
  0.53450,  // w5:  D0 slope
  1.46040,  // w6:  deltaD per rating step
  0.00460,  // w7:  mean reversion toward D0(4)
  1.54575,  // w8:  recall growth exp(w8) ≈ 4.69
  0.11920,  // w9:  stability saturation decay
  1.01925,  // w10: retrievability gap sensitivity
  1.93950,  // w11: lapse stability base
  0.11000,  // w12: lapse difficulty exponent
  0.29605,  // w13: lapse prior stability exponent
  2.26980,  // w14: lapse retrievability gap exponent
  0.23150,  // w15: Hard penalty
  2.98980,  // w16: Easy bonus
  0.51655,  // w17: Same-day stability slope
  0.66210   // w18: Same-day stability offset
];

const FSRS_DECAY = -0.5;
const FSRS_FACTOR = 19 / 81;
const MAX_INTERVAL_DAYS = 3650;
const MASTERY_STABILITY_DAYS = 21;
const LEECH_LAPSES_THRESHOLD = 8;

const W = FSRS5_WEIGHTS;

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function initDifficulty(g) {
  return clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
}

function nextDifficulty(d, g) {
  const deltaD = -W[6] * (g - 3);
  const damped = d + deltaD * ((10 - d) / 9);
  return clamp(W[7] * initDifficulty(4) + (1 - W[7]) * damped, 1, 10);
}

function retrievability(elapsedDays, stability) {
  return Math.pow(1 + FSRS_FACTOR * Math.max(0, elapsedDays) / Math.max(0.01, stability), FSRS_DECAY);
}

function intervalDaysForRetention(stability, desiredRetention = 0.90) {
  const rd = clamp(Number(desiredRetention) || 0.90, 0.75, 0.97);
  const raw = (Math.max(0.01, stability) / FSRS_FACTOR) * (Math.pow(rd, 1 / FSRS_DECAY) - 1);
  return clamp(Math.round(raw), 1, MAX_INTERVAL_DAYS);
}

/** Inverse of intervalDaysForRetention: calibrates FSRS-5 stability S cleanly from a custom day interval */
function stabilityForIntervalDays(days, desiredRetention = 0.90) {
  const rd = clamp(Number(desiredRetention) || 0.90, 0.75, 0.97);
  const denom = Math.max(0.001, Math.pow(rd, 1 / FSRS_DECAY) - 1);
  const s = (Math.max(0.1, Number(days) || 1) * FSRS_FACTOR) / denom;
  return clamp(s, 0.1, MAX_INTERVAL_DAYS);
}

function nextRecallStability(d, s, r, g) {
  const hardPenalty = g === 2 ? W[15] : 1;
  const easyBonus = g === 4 ? W[16] : 1;
  const mult = Math.exp(W[8]) * (11 - d) * Math.pow(Math.max(0.1, s), -W[9])
    * (Math.exp(W[10] * (1 - r)) - 1) * hardPenalty * easyBonus + 1;
  return clamp(s * mult, 0.1, MAX_INTERVAL_DAYS);
}

function nextForgetStability(d, s, r) {
  const sNew = W[11] * Math.pow(d, -W[12]) * (Math.pow(Math.max(0.1, s) + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r));
  return clamp(Math.min(s, sNew), 0.1, MAX_INTERVAL_DAYS);
}

function sameDayStability(s, g) {
  return clamp(Math.max(0.1, s) * Math.exp(W[17] * (g - 3 + W[18])), 0.1, MAX_INTERVAL_DAYS);
}

function applyFuzz(days, seed) {
  if (days < 7) return days;
  const maxDelta = days < 30 ? Math.min(3, Math.round(days * 0.05)) : Math.round(days * 0.05);
  if (maxDelta < 1) return days;
  // Deterministic lightweight hash so fuzz spreads cards evenly without weird jumps
  const h = Math.sin(seed * 12.9898 + days * 78.233) * 43758.5453;
  const frac = (h - Math.floor(h)) * 2 - 1; // [-1, 1]
  return clamp(days + Math.round(frac * maxDelta), 1, MAX_INTERVAL_DAYS);
}

/**
 * Pure official FSRS-5 next-state computation.
 * @param {Object} card - LeanCard { st, s, d, reps, lapses, last, due }
 * @param {1|2|3|4} rating - 1=Again, 2=Hard, 3=Good, 4=Easy
 * @param {Object} [opts] - { now, desiredRetention, enableFuzz }
 */
function computeNextFSRS5(card, rating, opts = {}) {
  const now = Number(opts.now) || Date.now();
  const desiredRetention = Number(opts.desiredRetention) || 0.90;
  const enableFuzz = Boolean(opts.enableFuzz);
  const btnCfg = opts.buttonIntervals ? sanitizeButtonIntervals(opts.buttonIntervals) : DEFAULT_BUTTON_INTERVALS;
  const customMinsByRating = [0, btnCfg.againMin, btnCfg.hardMin, btnCfg.goodMin, btnCfg.easyMin];
  const g = clamp(Math.round(Number(rating) || 3), 1, 4);

  const prevSt = card.st || card.state || 'new';
  let s = Number(card.s ?? card.stability) || 0;
  let d = Number(card.d ?? card.difficulty) || initDifficulty(3);
  let reps = Number(card.reps) || 0;
  let lapses = Number(card.lapses) || 0;
  const prevLast = card.last ?? card.lastReviewAt ?? null;

  let nextSt = 'review';
  let intervalMs = DAY_MS;
  let ivlDays = 1;
  const elapsedDays = prevLast ? Math.max(0, (now - prevLast) / DAY_MS) : 0;

  // Mode 3: Manual Fixed Custom 4-Button Mode (Non-destructive: keeps FSRS-5 S/D healthy so switching back is 100% seamless!)
  if (btnCfg.mode === 'fixed-custom') {
    const mins = customMinsByRating[g];
    intervalMs = mins * MIN_MS;
    const isSubDay = mins < 24 * 60;
    ivlDays = isSubDay ? 0 : Math.max(1, Math.round(mins / (24 * 60)));

    if (prevSt === 'new' || reps === 0) {
      d = initDifficulty(g);
      reps = 1;
      if (g === 1) lapses += 1;
      s = isSubDay ? W[g - 1] : stabilityForIntervalDays(ivlDays, desiredRetention);
      nextSt = (g === 1 || isSubDay) ? 'learning' : 'review';
    } else {
      const r = retrievability(elapsedDays, Math.max(0.1, s));
      d = nextDifficulty(d, g);
      reps += 1;
      if (g === 1) {
        lapses += 1;
        s = prevSt === 'review' ? nextForgetStability(d, s, r) : sameDayStability(Math.max(0.2, s), 1);
        nextSt = 'relearning';
      } else {
        s = isSubDay
          ? sameDayStability(Math.max(0.2, s), g)
          : Math.max(stabilityForIntervalDays(ivlDays, desiredRetention), s > 0 ? s : W[g - 1]);
        nextSt = isSubDay ? 'learning' : 'review';
      }
    }

    return {
      st: nextSt,
      s: Number(s.toFixed(3)),
      d: Number(d.toFixed(2)),
      ivl: ivlDays,
      intervalMs,
      due: now + intervalMs,
      last: now,
      reps,
      lapses,
      elapsedDays: Number(elapsedDays.toFixed(3))
    };
  }

  const isSmartCustom = btnCfg.mode === 'smart-custom';

  if (prevSt === 'new' || reps === 0) {
    s = W[g - 1];
    d = initDifficulty(g);
    reps = 1;
    if (isSmartCustom) {
      const mins = customMinsByRating[g];
      if (g === 1) lapses += 1;
      if (mins < 24 * 60) {
        nextSt = 'learning';
        intervalMs = mins * MIN_MS;
        ivlDays = 0;
      } else {
        nextSt = 'review';
        ivlDays = Math.max(1, Math.round(mins / (24 * 60)));
        s = stabilityForIntervalDays(ivlDays, desiredRetention);
        if (enableFuzz) ivlDays = applyFuzz(ivlDays, now);
        intervalMs = ivlDays * DAY_MS;
      }
    } else if (g === 1) {
      nextSt = 'learning';
      intervalMs = 1 * MIN_MS;
      ivlDays = 0;
      lapses += 1;
    } else if (g === 2) {
      nextSt = 'learning';
      intervalMs = 6 * MIN_MS;
      ivlDays = 0;
    } else {
      nextSt = 'review';
      ivlDays = intervalDaysForRetention(s, desiredRetention);
      if (g === 4) ivlDays = Math.max(ivlDays, intervalDaysForRetention(W[2], desiredRetention) + 1);
      if (enableFuzz) ivlDays = applyFuzz(ivlDays, now);
      intervalMs = ivlDays * DAY_MS;
    }
  } else {
    const isSameDay = elapsedDays < 1 || prevSt === 'learning' || prevSt === 'relearning';
    const r = retrievability(elapsedDays, Math.max(0.1, s));
    d = nextDifficulty(d, g);
    reps += 1;

    if (prevSt === 'learning' || prevSt === 'relearning') {
      s = sameDayStability(Math.max(0.2, s), g);
      if (g === 1) {
        nextSt = 'relearning';
        intervalMs = (isSmartCustom ? btnCfg.againMin : 1) * MIN_MS;
        ivlDays = intervalMs >= DAY_MS ? Math.round(intervalMs / DAY_MS) : 0;
        if (prevSt === 'learning') lapses += 1;
      } else if (g === 2) {
        nextSt = prevSt;
        intervalMs = (isSmartCustom ? btnCfg.hardMin : 10) * MIN_MS;
        ivlDays = intervalMs >= DAY_MS ? Math.round(intervalMs / DAY_MS) : 0;
      } else if (g === 3) {
        nextSt = 'review';
        const fsrsGood = Math.max(1, intervalDaysForRetention(s, desiredRetention));
        const customGoodDays = isSmartCustom
          ? (btnCfg.goodMin < 24 * 60 ? 1 : Math.max(1, Math.round(btnCfg.goodMin / (24 * 60))))
          : fsrsGood;
        ivlDays = isSmartCustom ? customGoodDays : fsrsGood;
        if (isSmartCustom) s = Math.max(s, stabilityForIntervalDays(ivlDays, desiredRetention));
        if (enableFuzz) ivlDays = applyFuzz(ivlDays, now);
        intervalMs = ivlDays * DAY_MS;
      } else {
        nextSt = 'review';
        const goodIvl = isSmartCustom
          ? (btnCfg.goodMin < 24 * 60 ? 1 : Math.max(1, Math.round(btnCfg.goodMin / (24 * 60))))
          : Math.max(1, intervalDaysForRetention(s, desiredRetention));
        const customEasyDays = isSmartCustom ? Math.max(1, Math.round(btnCfg.easyMin / (24 * 60))) : 0;
        ivlDays = isSmartCustom
          ? Math.max(goodIvl + 1, customEasyDays)
          : Math.max(goodIvl + 1, Math.round(goodIvl * 1.4));
        if (isSmartCustom) s = Math.max(s, stabilityForIntervalDays(ivlDays, desiredRetention));
        if (enableFuzz) ivlDays = applyFuzz(ivlDays, now);
        intervalMs = ivlDays * DAY_MS;
      }
    } else if (g === 1) {
      // Lapse from review state -> relearning (custom againMin or 10m) with FSRS-5 post-lapse stability
      lapses += 1;
      nextSt = 'relearning';
      s = nextForgetStability(d, s, r);
      intervalMs = (isSmartCustom ? Math.min(btnCfg.againMin, 24 * 60) : 10) * MIN_MS;
      ivlDays = intervalMs >= DAY_MS ? Math.round(intervalMs / DAY_MS) : 0;
    } else if (isSameDay) {
      // Early same-day review of a review card
      s = sameDayStability(s, g);
      nextSt = 'review';
      ivlDays = Math.max(1, intervalDaysForRetention(s, desiredRetention));
      if (g === 4) ivlDays = Math.max(ivlDays + 1, 2);
      if (enableFuzz) ivlDays = applyFuzz(ivlDays, now);
      intervalMs = ivlDays * DAY_MS;
    } else {
      // Standard long-term FSRS-5 review recall (guarantees exponential growth -> zero Review Overload!)
      const hardS = nextRecallStability(nextDifficulty(card.d ?? d, 2), s, r, 2);
      const goodS = nextRecallStability(nextDifficulty(card.d ?? d, 3), s, r, 3);
      const easyS = nextRecallStability(nextDifficulty(card.d ?? d, 4), s, r, 4);

      let hardIvl = intervalDaysForRetention(hardS, desiredRetention);
      let goodIvl = intervalDaysForRetention(goodS, desiredRetention);
      let easyIvl = intervalDaysForRetention(easyS, desiredRetention);

      // Strict monotonicity guarantee: Hard <= Good < Easy
      if (goodIvl < hardIvl) goodIvl = hardIvl;
      if (easyIvl <= goodIvl) easyIvl = Math.min(MAX_INTERVAL_DAYS, goodIvl + 1);

      if (g === 2) { s = hardS; ivlDays = hardIvl; }
      else if (g === 3) { s = goodS; ivlDays = goodIvl; }
      else { s = easyS; ivlDays = easyIvl; }

      if (enableFuzz) ivlDays = applyFuzz(ivlDays, now);
      nextSt = 'review';
      intervalMs = ivlDays * DAY_MS;
    }
  }

  return {
    st: nextSt,
    s: Number(s.toFixed(3)),
    d: Number(d.toFixed(2)),
    ivl: ivlDays,
    intervalMs,
    due: now + intervalMs,
    last: now,
    reps,
    lapses,
    elapsedDays: Number(elapsedDays.toFixed(3))
  };
}

function isCardMastered(card) {
  return (card?.st || card?.state) === 'review' && (Number(card?.s ?? card?.stability) || 0) >= MASTERY_STABILITY_DAYS;
}

function isCardLeech(card) {
  return (Number(card?.lapses) || 0) >= LEECH_LAPSES_THRESHOLD;
}

/** Returns local midnight timestamp for tomorrow (used by Anki-style Bury / Skip Today) */
function nextMidnightTs(now = Date.now()) {
  const d = new Date(now);
  d.setHours(24, 0, 0, 0);
  return d.getTime();
}

function isCardBuried(card, now = Date.now()) {
  return !card?.suspended && Number(card?.buriedUntil || 0) > now;
}

/**
 * Builds the prioritized intra-session study queue with Anki Learn-Ahead & Bury/Skip support!
 */
function buildSessionQueue(allCards, { now = Date.now(), learnAheadMin = 20, remainingNewBudget = 20 } = {}) {
  let buriedCount = 0;
  const active = allCards.filter((c) => {
    if (c.suspended) return false;
    if (Number(c.buriedUntil || 0) > now) {
      buriedCount += 1;
      return false;
    }
    return true;
  });
  const learningDue = [];
  const reviewDue = [];
  const newCards = [];
  const learnAhead = [];
  const aheadCutoff = now + Math.max(0, learnAheadMin) * MIN_MS;

  for (const c of active) {
    const due = Number(c.due || 0);
    if (c.st === 'new') {
      newCards.push(c);
    } else if (c.st === 'learning' || c.st === 'relearning') {
      if (due <= now) learningDue.push(c);
      else if (due <= aheadCutoff) learnAhead.push(c);
    } else if (due <= now) {
      reviewDue.push(c);
    }
  }

  learningDue.sort((a, b) => (a.due || 0) - (b.due || 0));
  reviewDue.sort((a, b) => (a.due || 0) - (b.due || 0));
  newCards.sort((a, b) => (a.added || 0) - (b.added || 0));
  learnAhead.sort((a, b) => (a.due || 0) - (b.due || 0));

  const allowedNew = remainingNewBudget < 0 ? newCards : newCards.slice(0, Math.max(0, remainingNewBudget));

  // Interleave review + allowedNew cleanly (2 review : 1 new)
  const mainQueue = [];
  let ri = 0;
  let ni = 0;
  while (ri < reviewDue.length || ni < allowedNew.length) {
    if (ri < reviewDue.length) mainQueue.push(reviewDue[ri++]);
    if (ri < reviewDue.length) mainQueue.push(reviewDue[ri++]);
    if (ni < allowedNew.length) mainQueue.push(allowedNew[ni++]);
  }

  const queue = [...learningDue, ...mainQueue, ...learnAhead];
  return {
    queue,
    counts: {
      learning: learningDue.length + learnAhead.length,
      review: reviewDue.length,
      newCount: allowedNew.length,
      buriedCount,
      total: queue.length,
      learnAheadOnly: learningDue.length === 0 && mainQueue.length === 0 && learnAhead.length > 0
    }
  };
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBnNum(n) {
  return String(n ?? 0).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

/**
 * Bug-free Bengali interval formatter (eliminates '২৪ ঘ.' bug & supports years!).
 */
function formatIntervalBn(ms) {
  const val = Math.max(0, Number(ms) || 0);
  if (val < 60 * 1000) return '১ মি.';
  if (val < 59.5 * MIN_MS) {
    return `${toBnNum(Math.max(1, Math.round(val / MIN_MS)))} মি.`;
  }
  if (val < 23.5 * HOUR_MS) {
    return `${toBnNum(Math.max(1, Math.round(val / HOUR_MS)))} ঘ.`;
  }
  const days = Math.max(1, Math.round(val / DAY_MS));
  if (days < 30) {
    return `${toBnNum(days)} দিন`;
  }
  if (days < 365) {
    const months = Number((days / 30).toFixed(1));
    const txt = Number.isInteger(months) ? String(months) : String(months).replace(/\.0$/, '');
    return `${toBnNum(txt)} মাস`;
  }
  const years = Number((days / 365).toFixed(1));
  const txt = Number.isInteger(years) ? String(years) : String(years).replace(/\.0$/, '');
  return `${toBnNum(txt)} বছর`;
}

function formatRelativeDueBn(dueAt, now = Date.now()) {
  const diff = Number(dueAt || 0) - now;
  if (diff <= 0) return 'এখনই বাকি';
  if (diff < 60 * 1000) {
    const secs = Math.max(1, Math.ceil(diff / 1000));
    return `${toBnNum(secs)} সে. পর`;
  }
  return `${formatIntervalBn(diff)} পর`;
}
exports.MIN_MS = MIN_MS;
exports.HOUR_MS = HOUR_MS;
exports.DAY_MS = DAY_MS;
exports.MAX_CUSTOM_MINUTES = MAX_CUSTOM_MINUTES;
exports.DEFAULT_BUTTON_INTERVALS = DEFAULT_BUTTON_INTERVALS;
exports.FSRS5_WEIGHTS = FSRS5_WEIGHTS;
exports.FSRS_DECAY = FSRS_DECAY;
exports.FSRS_FACTOR = FSRS_FACTOR;
exports.MAX_INTERVAL_DAYS = MAX_INTERVAL_DAYS;
exports.MASTERY_STABILITY_DAYS = MASTERY_STABILITY_DAYS;
exports.LEECH_LAPSES_THRESHOLD = LEECH_LAPSES_THRESHOLD;
exports.sanitizeButtonIntervals = sanitizeButtonIntervals;
exports.splitMinutesToDisplay = splitMinutesToDisplay;
exports.combineValueUnitToMinutes = combineValueUnitToMinutes;
exports.initDifficulty = initDifficulty;
exports.nextDifficulty = nextDifficulty;
exports.retrievability = retrievability;
exports.intervalDaysForRetention = intervalDaysForRetention;
exports.stabilityForIntervalDays = stabilityForIntervalDays;
exports.computeNextFSRS5 = computeNextFSRS5;
exports.isCardMastered = isCardMastered;
exports.isCardLeech = isCardLeech;
exports.nextMidnightTs = nextMidnightTs;
exports.isCardBuried = isCardBuried;
exports.buildSessionQueue = buildSessionQueue;
exports.toBnNum = toBnNum;
exports.formatIntervalBn = formatIntervalBn;
exports.formatRelativeDueBn = formatRelativeDueBn;
});
__def("verb-matrix-engine", function(exports, __req) {
/**
 * Deutsch Workbook — Free-Choice 6-Form × 4-Tense German Verb Conjugation Matrix Engine
 * (src/core/verb-matrix-engine.js)
 *
 * Pure, zero-DOM ES module shared by fsrs-modes.js, fsrs-view.js, and automated Node tests.
 * Supports:
 *   - All 4 German tenses (Präsens, Perfekt, Präteritum, Imperativ) across A1 → B2
 *   - Complete learner freedom: full submit (all 6), partial submit (1–2 forms), or explicit Skip per row
 *   - Skipped/blank rows are NEVER penalized as red/wrong — shown calmly as neutral references
 *   - Character-level German diff (ss↔ß, ae/oe/ue↔ä/ö/ü) + targeted Bengali grammar coaching
 *
 * Blueprint: word-inspector-fsrs-blueprint/09-advanced-fsrs-studio-and-verb-matrix/01-free-choice-verb-matrix-engine.md
 */
const { cleanFormForSpeech } = __req("german-morphology");
const { diffWordChars, tokenizeSentence } = __req("sentence-diff");
const { toBnNum } = __req("fsrs-engine");

const VERB_TENSES = [
  { key: 'praesens',    short: 'Präsens',    labelBn: 'Präsens (বর্তমান কাল)' },
  { key: 'perfekt',     short: 'Perfekt',    labelBn: 'Perfekt (কথ্য অতীত)' },
  { key: 'praeteritum', short: 'Präteritum', labelBn: 'Präteritum (লিখিত অতীত)' },
  { key: 'imperativ',   short: 'Imperativ',  labelBn: 'Imperativ (আদেশ/অনুরোধ)' }
];

const SIX_PRONOUNS = [
  { key: 'ich',       label: 'ich',       short: 'ich', leadRe: /^ich\s+/i },
  { key: 'du',        label: 'du',        short: 'du',  leadRe: /^du\s+/i },
  { key: 'er/sie/es', label: 'er/sie/es', short: 'er',  leadRe: /^(?:er|sie|es|er\/sie\/es)\s+/i },
  { key: 'wir',       label: 'wir',       short: 'wir', leadRe: /^wir\s+/i },
  { key: 'ihr',       label: 'ihr',       short: 'ihr', leadRe: /^ihr\s+/i },
  { key: 'sie/Sie',   label: 'sie/Sie',   short: 'sie', leadRe: /^(?:sie|sie\/sie)\s+/i }
];

const IMPERATIV_PRONOUNS = [
  { key: 'du',  label: 'du (তুমি)',   short: 'du',  leadRe: /^du\s+/i },
  { key: 'ihr', label: 'ihr (তোমরা)', short: 'ihr', leadRe: /^ihr\s+/i },
  { key: 'Sie', label: 'Sie (আপনি)',  short: 'Sie', leadRe: null }
];

function unwrapVerbForms(cardOrVf) {
  if (!cardOrVf) return null;
  if (cardOrVf.praesens) return cardOrVf;
  return cardOrVf.verbForms || null;
}

/**
 * Builds structured rows for a verb card and tense (`praesens` | `perfekt` | `praeteritum` | `imperativ`).
 */
function buildVerbMatrixRows(cardOrVf, tense = 'praesens') {
  const vf = unwrapVerbForms(cardOrVf);
  const meta = VERB_TENSES.find((t) => t.key === tense) || VERB_TENSES[0];
  if (!vf) {
    return {
      tense: meta.key,
      tenseShort: meta.short,
      tenseLabel: meta.labelBn,
      available: false,
      unavailableReasonBn: 'এই কার্ডটির ক্রিয়া-রূপ পাওয়া যায়নি।',
      auxiliary: 'haben',
      partizip2: '',
      separable: false,
      sepPrefix: '',
      displayInf: '',
      rows: []
    };
  }

  if (meta.key === 'imperativ' && !vf.imperativ) {
    return {
      tense: 'imperativ',
      tenseShort: meta.short,
      tenseLabel: meta.labelBn,
      available: false,
      unavailableReasonBn: 'মোডাল ক্রিয়ার Imperativ (আদেশসূচক রূপ) হয় না।',
      auxiliary: vf.auxiliary || 'haben',
      partizip2: vf.partizip2 || '',
      separable: Boolean(vf.separable),
      sepPrefix: vf.sepPrefix || '',
      displayInf: vf.displayInf || vf.infinitive || '',
      rows: []
    };
  }

  const table = meta.key === 'perfekt'
    ? vf.perfekt
    : meta.key === 'praeteritum'
      ? vf.praeteritum
      : meta.key === 'imperativ'
        ? vf.imperativ
        : vf.praesens;

  const pronDefs = meta.key === 'imperativ' ? IMPERATIV_PRONOUNS : SIX_PRONOUNS;
  const rows = [];

  for (const p of pronDefs) {
    const rawExpected = table?.[p.key];
    if (!rawExpected) continue;
    const isSplit = meta.key !== 'perfekt' && Boolean(vf.separable) && rawExpected.includes('…');
    const [partA = rawExpected, partB = ''] = isSplit
      ? rawExpected.split('…').map((s) => s.trim())
      : [rawExpected, ''];
    const expectedClean = cleanFormForSpeech(rawExpected).replace(/!+$/, '').trim();
    const speakText = meta.key === 'imperativ'
      ? rawExpected
      : `${p.short} ${expectedClean}`;

    rows.push({
      key: p.key,
      pronLabel: p.label,
      pronShort: p.short,
      leadRe: p.leadRe,
      expectedDisplay: rawExpected,
      expectedClean,
      isSplit,
      partA,
      partB,
      speakText
    });
  }

  return {
    tense: meta.key,
    tenseShort: meta.short,
    tenseLabel: meta.labelBn,
    available: rows.length > 0,
    unavailableReasonBn: '',
    auxiliary: vf.auxiliary || 'haben',
    partizip2: vf.partizip2 || '',
    separable: Boolean(vf.separable),
    sepPrefix: vf.sepPrefix || '',
    displayInf: vf.displayInf || vf.infinitive || '',
    rows
  };
}

/**
 * Forgivingly normalizes a learner's typed verb conjugation row:
 * - strips optional leading matching pronoun ("ich heiße" -> "heiße")
 * - converts separable separators ("stehst ... auf" / "stehst … auf" -> "stehst auf")
 * - strips trailing "!" on Imperativ
 */
function normalizeVerbRowInput(raw, row, tense = 'praesens') {
  let s = String(raw || '').trim();
  if (!s) return '';

  // Normalize separable ellipsis/dots into clean single space
  s = s.replace(/\s*(?:…|\.{2,3})\s*/g, ' ').replace(/\s+/g, ' ').trim();

  // Strip optional leading pronoun (never strip "Sie" on Imperativ "Stehen Sie auf!")
  if (row?.leadRe && tense !== 'imperativ') {
    s = s.replace(row.leadRe, '').trim();
  }

  // Strip trailing exclamation mark on Imperativ
  if (tense === 'imperativ') {
    s = s.replace(/!+$/, '').trim();
  }

  return s.replace(/\s+/g, ' ').trim();
}

/**
 * Aligns and diffs typed tokens against expected tokens for a single verb row
 * (works seamlessly for 1-word forms like "heiße" AND 2-3 word forms like "bin aufgestanden" or "stehst auf").
 */
function buildRowCharDiff(expectedClean, typedNorm, tense) {
  const expToks = tokenizeSentence(expectedClean);
  const typToks = tokenizeSentence(typedNorm);
  const maxLen = Math.max(expToks.length, typToks.length);

  const words = [];
  let hasHardErr = false;
  let hasUmlautWarn = false;
  let hasCaseWarn = false;

  for (let i = 0; i < maxLen; i++) {
    const et = expToks[i]?.word || '';
    const ut = typToks[i]?.word || '';
    if (et && ut) {
      // On non-imperativ verb forms (ich/du/er...), lowercase comparison is primary;
      // on Imperativ "Stehen Sie auf", "Sie" capitalization matters slightly
      const targetForDiff = tense === 'imperativ' ? et : et.toLowerCase();
      const typedForDiff = tense === 'imperativ' ? ut : ut.toLowerCase();
      const d = diffWordChars(targetForDiff, typedForDiff);
      if (d.status === 'bad') hasHardErr = true;
      if (d.hasUmlautWarn) hasUmlautWarn = true;
      if (d.hasCaseWarn) hasCaseWarn = true;
      words.push({ targetWord: et, typedWord: ut, status: d.status, chars: d.chars });
    } else if (et && !ut) {
      hasHardErr = true;
      words.push({
        targetWord: et,
        typedWord: '',
        status: 'missing',
        chars: Array.from(et).map((ch) => ({ target: ch, typed: '', status: 'missing' }))
      });
    } else if (!et && ut) {
      hasHardErr = true;
      words.push({
        targetWord: '',
        typedWord: ut,
        status: 'extra',
        chars: Array.from(ut).map((ch) => ({ target: '', typed: ch, status: 'extra' }))
      });
    }
  }

  return { words, hasHardErr, hasUmlautWarn, hasCaseWarn };
}

/**
 * Grades a single conjugation row cleanly, diagnosing German grammar traps in Bengali.
 * Skipped or blank rows return `status: 'skipped'` and are NEVER marked wrong!
 */
function gradeVerbRow(row, rawInput, { isSkipped = false, tense = 'praesens', verbForms = null } = {}) {
  const trimmed = String(rawInput || '').trim();
  if (isSkipped || !trimmed) {
    return {
      ...row,
      status: 'skipped',
      typedRaw: trimmed,
      typedNorm: '',
      charDiff: null,
      tipBn: ''
    };
  }

  const typedNorm = normalizeVerbRowInput(trimmed, row, tense);
  const expLower = row.expectedClean.toLowerCase();
  const typLower = typedNorm.toLowerCase();

  // Exact match check (imperativ allows gentle case forgiveness on first letter, finite verbs case-insensitive)
  if (typLower === expLower) {
    return {
      ...row,
      status: 'ok',
      typedRaw: trimmed,
      typedNorm,
      charDiff: buildRowCharDiff(row.expectedClean, typedNorm, tense),
      tipBn: ''
    };
  }

  const charDiff = buildRowCharDiff(row.expectedClean, typedNorm, tense);

  // Check if only minor umlaut/ß or Imperativ case warning (zero hard errors!)
  if (!charDiff.hasHardErr && (charDiff.hasUmlautWarn || charDiff.hasCaseWarn)) {
    const tipBn = charDiff.hasUmlautWarn
      ? `উমলাউট/ß খেয়াল করুন: '${typedNorm}' → '${row.expectedClean}'`
      : `বড়/ছোট হাতের অক্ষর খেয়াল করুন: '${typedNorm}' → '${row.expectedClean}'`;
    return {
      ...row,
      status: 'warn',
      typedRaw: trimmed,
      typedNorm,
      charDiff,
      tipBn
    };
  }

  // Targeted German pedagogical coaching for hard errors
  let tipBn = '';

  // 1. Perfekt Auxiliary Trap (haben vs sein)
  if (tense === 'perfekt' && verbForms?.partizip2 && typLower.includes(verbForms.partizip2.toLowerCase())) {
    const wrongAux = verbForms.auxiliary === 'sein' ? 'haben' : 'sein';
    tipBn = `Partizip II (${verbForms.partizip2}) সঠিক! তবে এখানে ${wrongAux} নয়, ${verbForms.auxiliary} বসে: ${row.expectedClean}`;
  }
  // 2. Separable Prefix Trap (Trennbare Verben: forgot trailing prefix or fused prefix)
  else if (row.isSplit && row.partA && row.partB) {
    const fused = `${row.partB}${row.partA}`.toLowerCase();
    if (typLower === row.partA.toLowerCase() || typLower === fused) {
      tipBn = `বিচ্ছিন্ন ক্রিয়া (${verbForms?.displayInf || ''}) — '${row.partB}' অংশটি বাক্যের শেষে আলাদা বসে: ${row.expectedDisplay}`;
    }
  }
  // 3. Stem-Vowel Change Trap on du / er-sie-es in Präsens
  if (!tipBn && tense === 'praesens' && (row.key === 'du' || row.key === 'er/sie/es') && verbForms?.infinitive) {
    const infBase = verbForms.sepPrefix && verbForms.infinitive.startsWith(verbForms.sepPrefix)
      ? verbForms.infinitive.slice(verbForms.sepPrefix.length)
      : verbForms.infinitive;
    const infStem = infBase.replace(/en$|n$/, '').toLowerCase();
    const expStem = row.partA.replace(/(?:est|st|et|t)$/, '').toLowerCase();
    if (infStem && expStem && infStem !== expStem && !typLower.startsWith(expStem)) {
      tipBn = `${row.key} রূপে মূল স্বরবর্ণ পরিবর্তিত হয় — সঠিক রূপ: ${row.expectedDisplay}`;
    }
  }
  // 4. Generic umlaut hint if detected alongside other diff
  if (!tipBn && charDiff.hasUmlautWarn) {
    tipBn = `উমলাউট/ß ও বানান খেয়াল করুন — সঠিক রূপ: ${row.expectedDisplay}`;
  }

  return {
    ...row,
    status: 'bad',
    typedRaw: trimmed,
    typedNorm,
    charDiff,
    tipBn
  };
}

/**
 * Free-Choice Verb Matrix Aggregator:
 * Grades ONLY the rows the user wrote (1, 2, ... or all 6), leaving blank/skipped rows unpenalized!
 */
function gradeVerbMatrix(cardOrVf, tense = 'praesens', inputsMap = {}, skippedSet = new Set()) {
  const vf = unwrapVerbForms(cardOrVf);
  const built = buildVerbMatrixRows(vf, tense);
  const skipCheck = skippedSet instanceof Set ? skippedSet : new Set(Array.isArray(skippedSet) ? skippedSet : []);

  let attemptedCount = 0;
  let skippedCount = 0;
  let okCount = 0;
  let warnCount = 0;
  let badCount = 0;
  let scoreSum = 0;

  const gradedRows = built.rows.map((row) => {
    const raw = inputsMap?.[row.key] || '';
    const isSkipped = skipCheck.has(row.key);
    const gr = gradeVerbRow(row, raw, { isSkipped, tense: built.tense, verbForms: vf });
    if (gr.status === 'skipped') {
      skippedCount++;
    } else {
      attemptedCount++;
      if (gr.status === 'ok') { okCount++; scoreSum += 1.0; }
      else if (gr.status === 'warn') { warnCount++; scoreSum += 0.75; }
      else { badCount++; }
    }
    return gr;
  });

  const totalRows = built.rows.length;
  const accuracyPct = attemptedCount > 0 ? Math.round((scoreSum / attemptedCount) * 100) : null;
  const allAttemptedOk = attemptedCount > 0 && badCount === 0 && warnCount === 0;
  const allRowsComplete = totalRows > 0 && attemptedCount === totalRows && allAttemptedOk;

  let summaryBn = '';
  if (attemptedCount === 0) {
    summaryBn = `সব ${toBnNum(totalRows)}টি রূপ রেফারেন্স হিসেবে দেখানো হলো (০টি লেখা হয়েছে)`;
  } else if (allRowsComplete) {
    summaryBn = `অসাধারণ! সব ${toBnNum(totalRows)}/${toBnNum(totalRows)}টি ফর্মই ১০০% সঠিক!`;
  } else if (allAttemptedOk) {
    summaryBn = `দারুণ! আপনার লেখা ${toBnNum(attemptedCount)}টির মধ্যে ${toBnNum(okCount)}টিই সঠিক! (${toBnNum(skippedCount)}টি এড়িয়ে যাওয়া হয়েছে)`;
  } else {
    const skipNote = skippedCount > 0 ? ` · ${toBnNum(skippedCount)}টি এড়িয়ে যাওয়া হয়েছে` : '';
    summaryBn = `আপনার লেখা ${toBnNum(attemptedCount)}টির মধ্যে ${toBnNum(okCount)}টি সঠিক${warnCount > 0 ? `, ${toBnNum(warnCount)}টি বানান/উমলাউট` : ''}${badCount > 0 ? `, ${toBnNum(badCount)}টি ভুল` : ''}${skipNote}`;
  }

  let suggestedRating = null;
  if (attemptedCount > 0) {
    if (allRowsComplete) suggestedRating = 4;       // সহজ
    else if (allAttemptedOk) suggestedRating = 3;   // ভালো
    else if (accuracyPct >= 70) suggestedRating = 2; // কঠিন
    else suggestedRating = 1;                        // আবার
  }

  return {
    ...built,
    totalRows,
    attemptedCount,
    skippedCount,
    okCount,
    warnCount,
    badCount,
    accuracyPct,
    allAttemptedOk,
    allRowsComplete,
    summaryBn,
    suggestedRating,
    rows: gradedRows
  };
}
exports.VERB_TENSES = VERB_TENSES;
exports.buildVerbMatrixRows = buildVerbMatrixRows;
exports.normalizeVerbRowInput = normalizeVerbRowInput;
exports.gradeVerbRow = gradeVerbRow;
exports.gradeVerbMatrix = gradeVerbMatrix;
});
__def("verb-practice-chain", function(exports, __req) {
/**
 * Deutsch Workbook — Mandatory Everyday German Verb Forms Typing Chain Engine
 * (src/core/verb-practice-chain.js)
 *
 * Pure, zero-DOM ES module for Anki FSRS-5 Verb Practice.
 * Applies STRICTLY to German Verb / Modal cards (NEVER to nouns, sentences, or non-verbs!).
 *
 * Pedagogical Design:
 *   When practicing a German verb in Anki, typing only the Infinitiv (e.g., "fahren") is NOT enough
 *   to speak real everyday German. This engine guides the learner step-by-step through every
 *   high-frequency personal-life form of that verb using the exact same live letter-slot typing flow:
 *     - Action verbs (regular, irregular, separable, inseparable):
 *         1. Infinitiv (মূল রূপ)
 *         2. ich (Präsens — আমি)
 *         3. du (Präsens — তুমি)
 *         4. er/sie/es (Präsens — সে)
 *         5. wir / sie / Sie (Präsens — আমরা / তারা / আপনি)
 *         6. ihr (Präsens — তোমরা)
 *         7. Perfekt · ich (কথ্য অতীত — আমি করেছি/গিয়েছি)
 *         8. Imperativ · du (দৈনন্দিন অনুরোধ/আদেশ) — or Präteritum · ich if no Imperativ
 *     - sein / haben (everyday past is Präteritum + Perfekt):
 *         Steps 1–6 (Infinitiv + Präsens) + 7. Präteritum · ich (war/hatte) + 8. Perfekt · ich
 *     - Modal verbs (können, müssen, wollen, dürfen, sollen, mögen, möchten):
 *         Steps 1–6 (Infinitiv + Präsens) + 7. Präteritum · ich (konnte/musste/wollte...)
 *
 * Completion Lock:
 *   The card CANNOT be completed or rated until ALL essential steps are accurately typed!
 */
const { cleanFormForSpeech } = __req("german-morphology");
const { diffWordChars, tokenizeSentence } = __req("sentence-diff");
const { toBnNum } = __req("fsrs-engine");

function unwrapVerbForms(cardOrVf) {
  if (!cardOrVf) return null;
  if (cardOrVf.praesens) return cardOrVf;
  return cardOrVf.verbForms || null;
}

/**
 * Strictly returns true ONLY for non-sentence Verb / Modal cards that have synthesized verbForms.
 * Nouns, sentences, adjectives, and phrases always return false!
 */
function isMandatoryVerbCard(card) {
  if (!card || card.isSentence || card.kind === 'sentence') return false;
  if (card.pos !== 'verb' && card.pos !== 'modal') return false;
  return Boolean(card.verbForms && card.verbForms.praesens);
}

/**
 * Builds the ordered list of essential everyday-life German forms to type for a verb.
 */
function buildEssentialVerbSteps(cardOrVf) {
  const vf = unwrapVerbForms(cardOrVf);
  if (!vf || !vf.praesens) return [];

  const infRaw = String(vf.infinitive || cardOrVf?.word || '').trim();
  const infClean = infRaw.replace(/·/g, '').trim();
  if (!infClean) return [];

  const lowInf = infClean.toLowerCase();
  const isModal = Boolean(cardOrVf?.pos === 'modal' || !vf.imperativ);
  const isSeinOrHaben = lowInf === 'sein' || lowInf === 'haben';
  const steps = [];

  const pushForm = ({
    id,
    pillLabel,
    tense,
    tenseTagBn,
    pronKey = '',
    pronLabel,
    usageBn,
    rawExpected,
    leadRe = null,
    placeholderBn = 'সঠিক ফর্ম লিখুন…',
    speakText = ''
  }) => {
    if (!rawExpected) return;
    const isSplit = tense !== 'perfekt' && tense !== 'infinitiv' && Boolean(vf.separable) && String(rawExpected).includes('…');
    const [partA = rawExpected, partB = ''] = isSplit
      ? String(rawExpected).split('…').map((s) => s.trim())
      : [String(rawExpected), ''];
    const targetClean = cleanFormForSpeech(rawExpected).replace(/!+$/, '').trim();
    const targetDisplay = String(rawExpected).trim();
    steps.push({
      id,
      pillLabel,
      tense,
      tenseTagBn,
      pronKey,
      pronLabel,
      usageBn,
      targetDisplay,
      targetClean,
      isSplit,
      partA,
      partB,
      leadRe,
      placeholderBn,
      speakText: speakText || targetClean
    });
  };

  // Step 1: Main Infinitiv form (100% spoiler-free placeholder!)
  pushForm({
    id: 'inf',
    pillLabel: 'মূল রূপ',
    tense: 'infinitiv',
    tenseTagBn: 'Infinitiv · মূল ক্রিয়া',
    pronLabel: 'মূল রূপ (Infinitiv)',
    usageBn: 'ক্রিয়াটির মূল ডিকশনারি রূপ লিখুন',
    rawExpected: infClean,
    placeholderBn: vf.separable ? 'বিচ্ছিন্ন ক্রিয়ার মূল রূপ লিখুন…' : 'মূল ক্রিয়া (Infinitiv) লিখুন…',
    speakText: infClean
  });

  // Steps 2–6: All 5 distinct everyday Präsens conjugations (wir covers sie/Sie too!)
  const praesensPlan = [
    {
      id: 'pr_ich',
      pillLabel: 'ich',
      pronKey: 'ich',
      pronLabel: 'ich (আমি)',
      usageBn: 'বর্তমান কাল · নিজের কথা বলতে প্রতিদিন ব্যবহৃত',
      leadRe: /^ich\s+/i,
      speakPrefix: 'ich'
    },
    {
      id: 'pr_du',
      pillLabel: 'du',
      pronKey: 'du',
      pronLabel: 'du (তুমি)',
      usageBn: 'বর্তমান কাল · বন্ধু বা পরিবারের সাথে কথা বলা',
      leadRe: /^du\s+/i,
      speakPrefix: 'du'
    },
    {
      id: 'pr_er',
      pillLabel: 'er/sie',
      pronKey: 'er/sie/es',
      pronLabel: 'er / sie / es (সে)',
      usageBn: 'বর্তমান কাল · অন্য কারো কথা বলতে ব্যবহৃত',
      leadRe: /^(?:er|sie|es|er\/sie\/es)\s+/i,
      speakPrefix: 'er'
    },
    {
      id: 'pr_wir',
      pillLabel: 'wir/Sie',
      pronKey: 'wir',
      pronLabel: 'wir / sie / Sie (আমরা / তারা / আপনি)',
      usageBn: 'বর্তমান কাল · দলগত ও ভদ্র সম্বোধন (একই রূপ)',
      leadRe: /^(?:wir|sie|wir\/sie\/sie)\s+/i,
      speakPrefix: 'wir'
    },
    {
      id: 'pr_ihr',
      pillLabel: 'ihr',
      pronKey: 'ihr',
      pronLabel: 'ihr (তোমরা)',
      usageBn: 'বর্তমান কাল · একাধিক বন্ধু বা সহকর্মীর সাথে',
      leadRe: /^ihr\s+/i,
      speakPrefix: 'ihr'
    }
  ];

  for (const item of praesensPlan) {
    const expected = vf.praesens?.[item.pronKey];
    if (!expected) continue;
    const cleanSpeech = cleanFormForSpeech(expected);
    pushForm({
      id: item.id,
      pillLabel: item.pillLabel,
      tense: 'praesens',
      tenseTagBn: 'Präsens · বর্তমান কাল',
      pronKey: item.pronKey,
      pronLabel: item.pronLabel,
      usageBn: item.usageBn,
      rawExpected: expected,
      leadRe: item.leadRe,
      placeholderBn: vf.separable
        ? 'ক্রিয়া + আলাদা অংশ লিখুন…'
        : `${item.pronLabel.split(' ')[0]}-এর সঠিক বর্তমান রূপ লিখুন…`,
      speakText: `${item.speakPrefix} ${cleanSpeech}`
    });
  }

  // Step 7 & 8: Everyday Past Tense + Practical Daily Request (100% spoiler-free!)
  if (isSeinOrHaben) {
    // For sein & haben: Präteritum (war / hatte) is the #1 spoken past, plus Perfekt (bin gewesen / habe gehabt)
    if (vf.praeteritum?.ich) {
      const cleanPrat = cleanFormForSpeech(vf.praeteritum.ich);
      pushForm({
        id: 'prat_ich',
        pillLabel: 'অতীত',
        tense: 'praeteritum',
        tenseTagBn: 'Präteritum · দৈনন্দিন অতীত',
        pronKey: 'ich',
        pronLabel: 'ich (অতীত — ছিলাম / ছিল)',
        usageBn: `${infClean}-এর অতীতে কথ্য ভাষায় সবচেয়ে বেশি ব্যবহৃত রূপ`,
        rawExpected: vf.praeteritum.ich,
        leadRe: /^ich\s+/i,
        placeholderBn: 'অতীতের রূপ (Präteritum) লিখুন…',
        speakText: `ich ${cleanPrat}`
      });
    }
    if (vf.perfekt?.ich) {
      const cleanPf = cleanFormForSpeech(vf.perfekt.ich);
      pushForm({
        id: 'pf_ich',
        pillLabel: 'Perfekt',
        tense: 'perfekt',
        tenseTagBn: 'Perfekt · কথ্য অতীত',
        pronKey: 'ich',
        pronLabel: 'ich (Perfekt — কথ্য অতীত)',
        usageBn: 'সাহায্যকারী ক্রিয়া (haben / sein) + Partizip II',
        rawExpected: vf.perfekt.ich,
        leadRe: /^ich\s+/i,
        placeholderBn: 'সাহায্যকারী ক্রিয়া + Partizip II লিখুন…',
        speakText: `ich ${cleanPf}`
      });
    }
  } else if (isModal) {
    // For Modal verbs: Präteritum (konnte, musste, wollte...) is standard spoken past; no Imperativ
    if (vf.praeteritum?.ich) {
      const cleanPrat = cleanFormForSpeech(vf.praeteritum.ich);
      pushForm({
        id: 'prat_ich',
        pillLabel: 'অতীত',
        tense: 'praeteritum',
        tenseTagBn: 'Präteritum · মোডাল অতীত',
        pronKey: 'ich',
        pronLabel: 'ich (অতীত — পারতাম / হতো)',
        usageBn: 'মোডাল ক্রিয়ার অতীতে দৈনন্দিন ব্যবহৃত Präteritum রূপ',
        rawExpected: vf.praeteritum.ich,
        leadRe: /^ich\s+/i,
        placeholderBn: 'মোডাল ক্রিয়ার অতীত রূপ লিখুন…',
        speakText: `ich ${cleanPrat}`
      });
    }
  } else {
    // Action verbs: Step 7 = Perfekt (ich) (#1 everyday spoken past!), Step 8 = Imperativ (du) (everyday command/request!)
    if (vf.perfekt?.ich) {
      const cleanPf = cleanFormForSpeech(vf.perfekt.ich);
      pushForm({
        id: 'pf_ich',
        pillLabel: 'Perfekt',
        tense: 'perfekt',
        tenseTagBn: 'Perfekt · কথ্য অতীত',
        pronKey: 'ich',
        pronLabel: 'ich (Perfekt — আমি করেছি/গিয়েছি)',
        usageBn: 'দৈনন্দিন কথোপকথনে অতীত বলতে সবচেয়ে বেশি ব্যবহৃত রূপ (haben / sein + Partizip II)',
        rawExpected: vf.perfekt.ich,
        leadRe: /^ich\s+/i,
        placeholderBn: 'সাহায্যকারী ক্রিয়া + Partizip II লিখুন…',
        speakText: `ich ${cleanPf}`
      });
    }
    if (vf.imperativ?.du) {
      pushForm({
        id: 'imp_du',
        pillLabel: 'আদেশ',
        tense: 'imperativ',
        tenseTagBn: 'Imperativ · দৈনন্দিন অনুরোধ/আদেশ',
        pronKey: 'du',
        pronLabel: 'du! (তুমি — অনুরোধ / আদেশ)',
        usageBn: 'কাউকে কিছু করতে বলার সময় ব্যবহৃত সহজ রূপ',
        rawExpected: vf.imperativ.du,
        leadRe: /^du\s+/i,
        placeholderBn: 'আদেশ/অনুরোধ রূপ লিখুন (! ছাড়াও চলবে)…',
        speakText: vf.imperativ.du
      });
    } else if (vf.praeteritum?.ich) {
      const cleanPrat = cleanFormForSpeech(vf.praeteritum.ich);
      pushForm({
        id: 'prat_ich',
        pillLabel: 'অতীত',
        tense: 'praeteritum',
        tenseTagBn: 'Präteritum · লিখিত অতীত',
        pronKey: 'ich',
        pronLabel: 'ich (অতীত)',
        usageBn: 'লিখিত ও গল্পের অতীত রূপ',
        rawExpected: vf.praeteritum.ich,
        leadRe: /^ich\s+/i,
        placeholderBn: 'অতীত রূপ লিখুন…',
        speakText: `ich ${cleanPrat}`
      });
    }
  }

  return steps;
}

/**
 * Initializes mutable practice state for a verb card's mandatory typing chain.
 */
function createVerbChainState(cardOrVf) {
  const vf = unwrapVerbForms(cardOrVf);
  const steps = buildEssentialVerbSteps(cardOrVf);
  return {
    verbForms: vf,
    steps,
    stepIdx: 0,
    completedIds: [],
    typedByStepId: {},
    hintsByStepId: {},
    mistakesByStepId: {},
    totalHints: 0,
    totalMistakes: 0,
    lastFeedback: null, // { status: 'bad' | 'warn', messageBn, tipBn, charDiff }
    isComplete: steps.length === 0
  };
}

/**
 * Forgiving input normalizer for a single verb chain step:
 * - normalizes separable ellipsis ("stehe ... auf" / "stehe … auf" -> "stehe auf")
 * - strips optional leading matching pronoun ("ich fahre" -> "fahre", "ich bin gefahren" -> "bin gefahren")
 * - strips optional trailing "!" on Imperativ
 * - strips optional middle dot "·" on Infinitiv ("auf·stehen" -> "aufstehen")
 */
function normalizeChainStepInput(raw, step) {
  let s = String(raw || '').trim();
  if (!s) return '';

  if (step?.tense === 'infinitiv') {
    s = s.replace(/·/g, '').replace(/\s+/g, ' ').trim();
    return s;
  }

  s = s.replace(/\s*(?:…|\.{2,3})\s*/g, ' ').replace(/\s+/g, ' ').trim();

  if (step?.leadRe) {
    s = s.replace(step.leadRe, '').trim();
  }

  if (step?.tense === 'imperativ') {
    s = s.replace(/!+$/, '').trim();
  }

  return s.replace(/\s+/g, ' ').trim();
}

function buildStepCharDiff(expectedClean, typedNorm) {
  const expToks = tokenizeSentence(expectedClean);
  const typToks = tokenizeSentence(typedNorm);
  const maxLen = Math.max(expToks.length, typToks.length);
  const words = [];
  let hasHardErr = false;
  let hasUmlautWarn = false;

  for (let i = 0; i < maxLen; i++) {
    const et = expToks[i]?.word || '';
    const ut = typToks[i]?.word || '';
    if (et && ut) {
      const d = diffWordChars(et.toLowerCase(), ut.toLowerCase());
      if (d.status === 'bad') hasHardErr = true;
      if (d.hasUmlautWarn) hasUmlautWarn = true;
      words.push({ targetWord: et, typedWord: ut, status: d.status, chars: d.chars });
    } else if (et && !ut) {
      hasHardErr = true;
      words.push({
        targetWord: et,
        typedWord: '',
        status: 'missing',
        chars: Array.from(et).map((ch) => ({ target: ch, typed: '', status: 'missing' }))
      });
    } else if (!et && ut) {
      hasHardErr = true;
      words.push({
        targetWord: '',
        typedWord: ut,
        status: 'extra',
        chars: Array.from(ut).map((ch) => ({ target: '', typed: ch, status: 'extra' }))
      });
    }
  }
  return { words, hasHardErr, hasUmlautWarn };
}

function buildStepCoachingTip(step, typedNorm, charDiff, vf) {
  const typLower = typedNorm.toLowerCase();

  // 1. Umlaut / ß exact slip
  if (!charDiff.hasHardErr && charDiff.hasUmlautWarn) {
    return `উমলাউট/ß খেয়াল করুন: '${typedNorm}' নয়, সঠিক হলো '${step.targetClean}' (নিচের বার থেকে ä/ö/ü/ß ট্যাপ করুন)।`;
  }

  // 2. Perfekt auxiliary trap (haben vs sein)
  if (step.tense === 'perfekt' && vf?.partizip2 && typLower.includes(vf.partizip2.toLowerCase())) {
    const wrongAux = vf.auxiliary === 'sein' ? 'haben' : 'sein';
    return `Partizip II (${vf.partizip2}) একদম সঠিক! তবে এখানে ${wrongAux} নয়, '${vf.auxiliary}' বসে → ${step.targetClean}`;
  }

  // 3. Separable prefix omitted or fused
  if (step.isSplit && step.partA && step.partB) {
    const fused = `${step.partB}${step.partA}`.toLowerCase();
    if (typLower === step.partA.toLowerCase() || typLower === fused) {
      return `বিচ্ছিন্ন ক্রিয়া (${vf?.displayInf || ''}) — '${step.partB}' অংশটি শেষে আলাদা লিখে দিন (যেমন: ${step.targetClean})`;
    }
  }

  // 4. Stem-vowel change trap on du / er-sie-es
  if (step.tense === 'praesens' && (step.pronKey === 'du' || step.pronKey === 'er/sie/es') && vf?.infinitive) {
    const infBase = vf.sepPrefix && vf.infinitive.startsWith(vf.sepPrefix)
      ? vf.infinitive.slice(vf.sepPrefix.length)
      : vf.infinitive;
    const infStem = infBase.replace(/en$|n$/, '').toLowerCase();
    const expStem = step.partA.replace(/(?:est|st|et|t)$/, '').toLowerCase();
    if (infStem && expStem && infStem !== expStem && !typLower.startsWith(expStem)) {
      return `${step.pronKey} রূপে মূল স্বরবর্ণ পরিবর্তিত হয় — একটু ভেবে আবার লিখুন (চাইলে '+১ অক্ষর ইঙ্গিত' নিন)।`;
    }
  }

  if (charDiff.hasUmlautWarn) {
    return 'উমলাউট (ä, ö, ü) বা ß এবং বানানটি আবার মিলিয়ে লিখুন।';
  }

  return '';
}

/**
 * Checks whether the learner's current typed text matches the active step cleanly.
 * - If `autoCheck === true` (on live `input` event): ONLY advances on exact match; never penalizes partial typing!
 * - If `autoCheck === false` (on explicit Check / Enter): diagnoses errors in Bengali & keeps the learner on this step until accurate!
 * - Card `isComplete` becomes `true` STRICTLY after ALL essential steps have been completed!
 */
function evaluateVerbChainStep(state, rawInput, { autoCheck = false } = {}) {
  if (!state || state.isComplete) {
    return { ok: true, advanced: false, completedCard: true, step: null };
  }
  const step = state.steps[state.stepIdx];
  if (!step) {
    state.isComplete = true;
    return { ok: true, advanced: false, completedCard: true, step: null };
  }

  const typedNorm = normalizeChainStepInput(rawInput, step);
  const expLower = step.targetClean.toLowerCase();
  const typLower = typedNorm.toLowerCase();

  // Exact match! Mark step completed and advance cleanly.
  if (typedNorm && typLower === expLower) {
    if (!state.completedIds.includes(step.id)) {
      state.completedIds.push(step.id);
    }
    state.typedByStepId[step.id] = step.targetClean;
    state.lastFeedback = null;

    const finishedStep = step;
    if (state.stepIdx + 1 < state.steps.length) {
      state.stepIdx += 1;
      return {
        ok: true,
        advanced: true,
        completedCard: false,
        finishedStep,
        nextStep: state.steps[state.stepIdx]
      };
    }

    // ALL essential steps typed accurately — card is now unlocked for FSRS rating!
    state.isComplete = true;
    return {
      ok: true,
      advanced: true,
      completedCard: true,
      finishedStep,
      nextStep: null,
      recommendedRating: computeChainRecommendedRating(state)
    };
  }

  // While typing live, do not interrupt or penalize incomplete input
  if (autoCheck) {
    return { ok: false, advanced: false, completedCard: false, step };
  }

  // Explicit submit with empty or incorrect input -> stay locked on this step with helpful coaching!
  state.totalMistakes += 1;
  state.mistakesByStepId[step.id] = (state.mistakesByStepId[step.id] || 0) + 1;

  if (!typedNorm) {
    state.lastFeedback = {
      status: 'bad',
      messageBn: `আগে ${step.pronLabel}-এর সঠিক রূপটি লিখুন (না লিখে পরের ধাপে যাওয়া যাবে না)।`,
      tipBn: 'মনে না পড়লে „+১ অক্ষর ইঙ্গিত“ ব্যবহার করে লিখে অনুশীলন করুন।',
      charDiff: null
    };
    return { ok: false, advanced: false, completedCard: false, step, feedback: state.lastFeedback };
  }

  const charDiff = buildStepCharDiff(step.targetClean, typedNorm);
  const tipBn = buildStepCoachingTip(step, typedNorm, charDiff, state.verbForms);
  const isUmlautOnly = !charDiff.hasHardErr && charDiff.hasUmlautWarn;

  state.lastFeedback = {
    status: isUmlautOnly ? 'warn' : 'bad',
    messageBn: isUmlautOnly
      ? 'প্রায় সঠিক! শুধু উমলাউট (ä/ö/ü) বা ß ঠিক করে আবার লিখুন।'
      : `বানান বা ফর্মে ভুল আছে — ${step.pronLabel}-এর সঠিক রূপটি আবার লিখুন।`,
    tipBn,
    charDiff
  };

  return { ok: false, advanced: false, completedCard: false, step, feedback: state.lastFeedback };
}

/**
 * Reveals 1 next character for the active step, cleanly jumping across spaces
 * so a single hint tap never wastes on a whitespace character.
 */
function computeChainStepHint(state, currentRaw = '') {
  if (!state || state.isComplete) return { nextTyped: '', autoMatched: false };
  const step = state.steps[state.stepIdx];
  if (!step) return { nextTyped: '', autoMatched: false };

  const target = step.targetClean;
  const norm = normalizeChainStepInput(currentRaw, step);

  // Find longest matching prefix so hints repair from the first wrong character!
  let matchLen = 0;
  const tChars = Array.from(target);
  const uChars = Array.from(norm);
  while (matchLen < tChars.length && matchLen < uChars.length && tChars[matchLen].toLowerCase() === uChars[matchLen].toLowerCase()) {
    matchLen += 1;
  }

  let nextLen = Math.min(tChars.length, matchLen + 1);
  if (tChars[nextLen - 1] === ' ' && nextLen < tChars.length) {
    nextLen += 1;
  }

  state.totalHints += 1;
  state.hintsByStepId[step.id] = (state.hintsByStepId[step.id] || 0) + 1;
  state.lastFeedback = null;

  const nextTyped = tChars.slice(0, nextLen).join('');
  return {
    nextTyped,
    autoMatched: nextTyped.toLowerCase() === target.toLowerCase()
  };
}

/**
 * Computes FSRS-5 recommended rating once ALL essential forms have been completed.
 */
function computeChainRecommendedRating(state) {
  if (!state || !state.isComplete) return null;
  const penalty = (state.totalMistakes || 0) * 2 + (state.totalHints || 0);
  if (penalty === 0) return 4;        // সহজ (all forms typed cleanly with 0 mistakes & 0 hints!)
  if (penalty <= 3) return 3;         // ভালো
  if (penalty <= 8) return 2;         // কঠিন
  return 1;                           // আবার
}

/**
 * Formats concise Bengali lock status text while remaining verb forms are pending.
 */
function formatChainLockMessageBn(state) {
  if (!state || state.isComplete) return '';
  const total = state.steps.length;
  const done = state.completedIds.length;
  const remaining = Math.max(0, total - done);
  return `কার্ড সম্পূর্ণ করতে আরও ${toBnNum(remaining)}টি প্রয়োজনীয় ফর্ম লিখুন (${toBnNum(done)}/${toBnNum(total)} সম্পন্ন)`;
}
exports.isMandatoryVerbCard = isMandatoryVerbCard;
exports.buildEssentialVerbSteps = buildEssentialVerbSteps;
exports.createVerbChainState = createVerbChainState;
exports.normalizeChainStepInput = normalizeChainStepInput;
exports.evaluateVerbChainStep = evaluateVerbChainStep;
exports.computeChainStepHint = computeChainStepHint;
exports.computeChainRecommendedRating = computeChainRecommendedRating;
exports.formatChainLockMessageBn = formatChainLockMessageBn;
});
__def("lexicon-store", function(exports, __req) {
/**
 * Deutsch Workbook — Lazy JSON Lexicon Store & Case-Aware Dual-Index (src/core/lexicon-store.js)
 *
 * Powers O(1) instant German→Bengali word resolution from A1 through B2 (~4,500 canonical lemmas):
 *   - Lazy-loads level shards: public/lexicon/{core,a1,a2,b1,b2}.json via native fetch().json()
 *   - Maintains 4 O(1) maps: byId, exactMap, lowerMap, surfaceMap (never overwriting canonical lemmas!)
 *   - Integrates german-morphology.js: 4-tense verb indexing, Contextual Split-Verb Detector,
 *     reverse inflection resolver, and German Compound Noun Decomposer.
 */
const { synthesizeVerb, cleanFormForSpeech, detectSeparableVerbInClause, resolveRegularInflection, decomposeCompoundNoun, resolveGermanNumber } = __req("german-morphology");

const POS_BN_MAP = {
  verb: 'ক্রিয়া (Verb)',
  modal: 'মোডাল ক্রিয়া (Modalverb)',
  noun: 'বিশেষ্য (Nomen)',
  adj: 'বিশেষণ (Adjektiv)',
  adv: 'ক্রিয়া-বিশেষণ (Adverb)',
  pron: 'সর্বনাম (Pronomen)',
  art: 'আর্টিকেল (Artikel)',
  prep: 'অব্যয় (Präposition)',
  conj: 'সংযোজক অব্যয় (Konjunktion)',
  num: 'সংখ্যা (Zahl)',
  expr: 'অভিব্যক্তি (Ausdruck)',
  part: 'অব্যয় / পার্টিকেল'
};

const byId = new Map();       // id ("v:heißen", "n:Morgen") -> Entry
const exactMap = new Map();   // exact case ("Morgen", "morgen", "Sie", "sie") -> Entry[]
const lowerMap = new Map();   // lowercase -> Entry[]
const surfaceMap = new Map(); // lowercase inflected form -> Array<{ id, tagBn, tense? }>
const loadedShards = new Set();
const inflightShards = new Map();

function pushUnique(map, key, val, matchFn) {
  if (!key) return;
  let arr = map.get(key);
  if (!arr) {
    arr = [];
    map.set(key, arr);
  }
  if (!arr.some(matchFn)) arr.push(val);
}

function registerSurface(token, id, tagBn, tense = '') {
  const lk = String(token || '').trim().toLowerCase();
  if (!lk || lk.length < 2) return;
  pushUnique(
    surfaceMap,
    lk,
    { id, tagBn, tense },
    (x) => x.id === id && x.tense === tense
  );
}

function getPosBnLabel(entry) {
  if (!entry) return 'জার্মান শব্দ';
  if (entry.posBn) return entry.posBn;
  if (entry.pos === 'verb' && entry.vf?.sep) return 'বিচ্ছিন্ন ক্রিয়া (Trennbares Verb)';
  return POS_BN_MAP[entry.pos] || 'জার্মান শব্দ';
}

function indexEntry(entry, shardName) {
  if (!entry || !entry.id || !entry.w) return;
  const enriched = {
    ...entry,
    lv: entry.lv || shardName.toUpperCase(),
    posBn: getPosBnLabel(entry)
  };

  // Canonical ID map (higher-priority core shard wins if same id re-encountered)
  if (!byId.has(enriched.id) || shardName === 'core') {
    byId.set(enriched.id, enriched);
  } else {
    return;
  }

  pushUnique(exactMap, enriched.w, enriched, (e) => e.id === enriched.id);
  pushUnique(lowerMap, enriched.w.toLowerCase(), enriched, (e) => e.id === enriched.id);

  // 1. Index Noun Plural into surfaceMap (e.g. Bücher -> n:Buch)
  if (enriched.pos === 'noun' && enriched.pl && !enriched.pl.startsWith('—')) {
    const plClean = String(enriched.pl)
      .replace(/^(die|der|das)\s+/i, '')
      .replace(/\s*\(.*\)$/, '')
      .trim();
    if (plClean && plClean.toLowerCase() !== enriched.w.toLowerCase()) {
      registerSurface(plClean, enriched.id, 'বহুবচন (Plural)', 'plural');
    }
  }

  // 2. Index Pronoun / Article / Determiner Case Forms into surfaceMap
  if (enriched.forms && typeof enriched.forms === 'object') {
    const caseLabels = {
      nom: 'Nominativ (কর্তা)',
      akk: 'Akkusativ (কর্মকারক)',
      dat: 'Dativ (সম্প্রদানকারক)',
      gen: 'Genitiv (সম্বন্ধকারক)',
      f: 'স্ত্রীলিঙ্গ রূপ',
      m: 'পুংলিঙ্গ রূপ',
      n: 'ক্লীবলিঙ্গ রূপ',
      pl: 'বহুবচন রূপ'
    };
    for (const [k, formVal] of Object.entries(enriched.forms)) {
      const vals = Array.isArray(formVal) ? formVal : [formVal];
      for (const fv of vals) {
        if (fv && fv.toLowerCase() !== enriched.w.toLowerCase()) {
          registerSurface(fv, enriched.id, caseLabels[k] || `${k} রূপ`, k);
        }
      }
    }
  }

  // 3. Index Verb & Modal Conjugated Forms (Präsens, Partizip II, Präteritum, Imperativ)
  if (enriched.pos === 'verb' || enriched.pos === 'modal') {
    const synth = synthesizeVerb(enriched);
    if (!synth) return;

    // Only register single-word finite forms into surfaceMap; separable finite stems are resolved via Split-Verb Detector!
    if (!synth.separable) {
      // Group pronouns sharing the same surface form (e.g., du + er/sie/es -> heißt)
      const praesGroups = new Map();
      for (const [pron, form] of Object.entries(synth.praesens)) {
        const clean = cleanFormForSpeech(form).toLowerCase();
        if (!clean || clean === enriched.w.toLowerCase()) continue;
        if (!praesGroups.has(clean)) praesGroups.set(clean, []);
        praesGroups.get(clean).push(pron);
      }
      for (const [formTok, prons] of praesGroups.entries()) {
        registerSurface(formTok, enriched.id, `${prons.join(' / ')} · Präsens`, 'praesens');
      }

      const pratGroups = new Map();
      for (const [pron, form] of Object.entries(synth.praeteritum)) {
        const clean = cleanFormForSpeech(form).toLowerCase();
        if (!clean || clean === enriched.w.toLowerCase()) continue;
        if (!pratGroups.has(clean)) pratGroups.set(clean, []);
        pratGroups.get(clean).push(pron);
      }
      for (const [formTok, prons] of pratGroups.entries()) {
        registerSurface(formTok, enriched.id, `${prons.join(' / ')} · Präteritum`, 'praeteritum');
      }

      if (synth.imperativ?.du) {
        const impTok = synth.imperativ.du.replace(/!$/, '').trim().toLowerCase();
        if (impTok && impTok !== enriched.w.toLowerCase()) {
          registerSurface(impTok, enriched.id, 'Imperativ (du)', 'imperativ');
        }
      }
    }

    // ALWAYS register Partizip II (works for BOTH regular, irregular, AND separable like aufgestanden!)
    if (synth.partizip2 && synth.partizip2.toLowerCase() !== enriched.w.toLowerCase()) {
      registerSurface(synth.partizip2, enriched.id, 'Partizip II (Perfekt)', 'perfekt');
    }
  }
}

const morphStoreApi = {
  getById(id) {
    return byId.get(id) || null;
  },
  findByLowerPos(lowerWord, pos) {
    const arr = lowerMap.get(lowerWord);
    if (!arr) return null;
    return arr.find((e) => e.pos === pos) || null;
  },
  findNounBySurface(lowerWord) {
    const hits = surfaceMap.get(lowerWord);
    if (!hits) return null;
    for (const h of hits) {
      const ent = byId.get(h.id);
      if (ent && ent.pos === 'noun') return ent;
    }
    return null;
  },
  findPartizip2(lowerWord) {
    const hits = surfaceMap.get(lowerWord);
    if (!hits) return null;
    for (const h of hits) {
      if (h.tense === 'perfekt') {
        const ent = byId.get(h.id);
        if (ent && (ent.pos === 'verb' || ent.pos === 'modal')) return ent;
      }
    }
    return null;
  },
  getBaseVerbCandidates(rawToken) {
    const lk = String(rawToken || '').trim().toLowerCase();
    if (!lk || lk.length < 2) return [];
    const cands = new Set();
    // 1. Direct infinitive verb
    const direct = byId.get('v:' + lk);
    if (direct && !direct.vf?.sep) cands.add(direct.w.toLowerCase());
    // 2. Pre-indexed conjugated verb form (stehe -> stehen, fährt -> fahren, fängt -> fangen)
    const surf = surfaceMap.get(lk);
    if (surf) {
      for (const hit of surf) {
        const ent = byId.get(hit.id);
        if (ent && ent.pos === 'verb' && !ent.vf?.sep) cands.add(ent.w.toLowerCase());
      }
    }
    // 3. Regular finite-verb suffix stripping (handles stems whose bare verb isn't standalone: wache->wachen, stelle->stellen, hole->holen, bereite->bereiten, räume->räumen)
    if (lk.endsWith('en') && lk.length >= 4) cands.add(lk);
    for (const suf of ['est', 'et', 'st', 'te', 't', 'e']) {
      if (lk.length > suf.length + 2 && lk.endsWith(suf)) {
        const stem = lk.slice(0, -suf.length);
        cands.add(stem + 'en');
        cands.add(stem + 'n');
      }
    }
    return Array.from(cands);
  }
};

function dedupEntries(list) {
  const seen = new Set();
  const out = [];
  for (const e of list) {
    if (!e || seen.has(e.id)) continue;
    seen.add(e.id);
    out.push(e);
  }
  return out;
}

const lexiconStore = {
  /** Direct ingestion helper (used by fetch loader AND Node unit tests!) */
  ingestShard(shardJson) {
    const name = String(shardJson?.shard || 'custom').toLowerCase();
    if (loadedShards.has(name)) return;
    const entries = Array.isArray(shardJson?.entries) ? shardJson.entries : [];
    for (const entry of entries) {
      indexEntry(entry, name);
    }
    loadedShards.add(name);
  },

  /** Resets in-memory indexes (useful for isolated tests) */
  reset() {
    byId.clear();
    exactMap.clear();
    lowerMap.clear();
    surfaceMap.clear();
    loadedShards.clear();
    inflightShards.clear();
  },

  /** Lazy-loads requested JSON shards (checks inline bundle first for content:// & file:// safety) */
  async ensureLoaded(shards = ['core', 'a1', 'esati']) {
    const list = Array.isArray(shards) ? shards : [shards];
    const tasks = list.map((rawName) => {
      const name = String(rawName || '').toLowerCase();
      if (!name || loadedShards.has(name)) return Promise.resolve();
      if (inflightShards.has(name)) return inflightShards.get(name);

      // Zero-CORS fast path for bundled single-file index.html (Android Chrome content:// & file://)
      if (typeof window !== 'undefined' && window.__ESA_LEXICON_SHARDS && window.__ESA_LEXICON_SHARDS[name]) {
        this.ingestShard(window.__ESA_LEXICON_SHARDS[name]);
        return Promise.resolve();
      }

      if (typeof fetch !== 'function') return Promise.resolve();
      const fileSlug = name === 'esati' ? 'esati-a1-b2' : name;
      const url = `./assets/lexicon/${fileSlug}.json`;
      const p = fetch(url)
        .then((res) => {
          if (!res.ok) return null; // Optional future shard not authored yet
          return res.json();
        })
        .then((json) => {
          if (json) this.ingestShard(json);
        })
        .catch(() => {
          // Offline / content:// missing shard — fail gracefully without breaking loaded shards!
        })
        .finally(() => {
          inflightShards.delete(name);
        });

      inflightShards.set(name, p);
      return p;
    });
    await Promise.all(tasks);
  },

  isReady() {
    return loadedShards.has('core') || loadedShards.has('a1');
  },

  getById(id) {
    return byId.get(id) || null;
  },

  getAllEntries() {
    return Array.from(byId.values());
  },

  getStats() {
    return {
      loadedShards: Array.from(loadedShards),
      lemmaCount: byId.size,
      surfaceCount: surfaceMap.size
    };
  },

  /**
   * 6-Tier Contextual German Word Resolution Engine.
   * Returns null if not recognized, or:
   * {
   *   primary: Entry,
   *   matchedForm: { surface, tagBn, tense?, splitPair? } | null,
   *   alternates: Entry[],
   *   verbForms: Object | null
   * }
   */
  resolve(rawToken, { clause = '', isSentenceStart = false } = {}) {
    const clean = String(rawToken || '')
      .replace(/^[„“«»"'(\[]+|[.,!?;:„“«»"')\]—–]+$/g, '')
      .trim();
    if (!clean || clean.length < 2) return null;
    const lk = clean.toLowerCase();

    // Helper to package final result with synthesized verb forms
    const pack = (primary, matchedForm = null, alternates = []) => {
      if (!primary) return null;
      const alts = dedupEntries(alternates).filter((e) => e.id !== primary.id);
      const verbForms = (primary.pos === 'verb' || primary.pos === 'modal')
        ? synthesizeVerb(primary)
        : null;
      return { primary, matchedForm, alternates: alts, verbForms };
    };

    // Tier 0: Contextual Split-Verb Detector ("Ich stehe um 7 Uhr auf." -> v:aufstehen)
    if (clause) {
      const splitHit = detectSeparableVerbInClause(clean, clause, morphStoreApi);
      if (splitHit) {
        const extraAlts = [
          splitHit.baseEntry,
          ...(exactMap.get(clean) || []),
          ...(lowerMap.get(lk) || [])
        ];
        return pack(
          splitHit.entry,
          {
            surface: splitHit.matchedForm.surface,
            tappedRaw: clean,
            tagBn: splitHit.matchedForm.tagBn,
            tense: 'praesens',
            isSplitVerb: true,
            verbToken: splitHit.matchedForm.verbToken,
            prefixToken: splitHit.matchedForm.prefixToken
          },
          extraAlts
        );
      }
    }

    const exactHits = exactMap.get(clean) || [];
    const lowerHits = lowerMap.get(lk) || [];
    const surfHits = surfaceMap.get(lk) || [];
    const surfEntries = surfHits.map((h) => byId.get(h.id)).filter(Boolean);

    // Tier 1: Exact-Case Canonical Match (preserves Sie vs sie, Morgen vs morgen, Essen vs essen!)
    if (exactHits.length > 0) {
      if (!isSentenceStart) {
        return pack(exactHits[0], null, [...exactHits.slice(1), ...lowerHits, ...surfEntries]);
      }
      // At sentence start, a capitalized token like "Morgen" or "Kommst" could be lowercase adverb/verb!
      const nonNounLower = lowerHits.find((e) => e.pos !== 'noun');
      if (nonNounLower && exactHits[0].pos === 'noun' && clause) {
        // Heuristic: "Morgen gehe ich..." (followed by lowercase verb) -> favor adverb as primary, noun as alt
        const tokens = clause.match(/[A-Za-zÄÖÜäöüß]+/g) || [];
        if (tokens.length >= 2 && tokens[0].toLowerCase() === lk && /^[a-zäöüß]/.test(tokens[1])) {
          return pack(nonNounLower, null, [...exactHits, ...lowerHits, ...surfEntries]);
        }
      }
      return pack(exactHits[0], null, [...exactHits.slice(1), ...lowerHits, ...surfEntries]);
    }

    // Tier 2: Pre-Indexed Surface-Form Map (heißt -> heißen, bin -> sein, Bücher -> Buch, mich -> ich!)
    if (surfHits.length > 0) {
      // If capitalized mid-sentence, prefer noun plural over lowercase verb form when both match
      const isCapMid = !isSentenceStart && /^[A-ZÄÖÜ]/.test(clean);
      const chosenHit = isCapMid
        ? (surfHits.find((h) => byId.get(h.id)?.pos === 'noun') || surfHits[0])
        : surfHits[0];
      const primary = byId.get(chosenHit.id);
      if (primary) {
        return pack(
          primary,
          { surface: clean, tagBn: chosenHit.tagBn, tense: chosenHit.tense || '' },
          [...lowerHits, ...surfEntries]
        );
      }
    }

    // Tier 3: Case-Insensitive Canonical Match (sentence-start "Kommst", "Heute", "Wie", etc.)
    if (lowerHits.length > 0) {
      return pack(lowerHits[0], null, [...lowerHits.slice(1), ...surfEntries]);
    }

    // Tier 4: Rule-Based Morphological Suffix Resolver
    const morphHit = resolveRegularInflection(clean, morphStoreApi);
    if (morphHit) {
      return pack(morphHit.entry, { surface: clean, tagBn: morphHit.tagBn });
    }

    // Tier 4b: Compound German numbers (zweiundzwanzig -> 22, dreihundert -> 300)
    const numHit = resolveGermanNumber(clean);
    if (numHit) {
      return pack({ ...numHit, posBn: POS_BN_MAP.num }, null);
    }

    // Tier 4c: Elision cleanup (geht's -> geht -> gehen)
    if (/[’']s$/i.test(clean)) {
      const stripped = clean.replace(/[’']s$/i, '');
      const elided = this.resolve(stripped, { clause, isSentenceStart });
      if (elided) return elided;
    }

    // Tier 5: German Compound Noun Decomposer (Krankenhauszimmer -> Krankenhaus + das Zimmer)
    const compEntry = decomposeCompoundNoun(clean, morphStoreApi);
    if (compEntry) {
      return pack(
        { ...compEntry, posBn: 'যৌগিক বিশেষ্য (Kompositum)' },
        { surface: clean, tagBn: 'যৌগিক শব্দ বিশ্লেষণ' }
      );
    }

    return null;
  }
};
exports.POS_BN_MAP = POS_BN_MAP;
exports.lexiconStore = lexiconStore;
exports.getPosBnLabel = getPosBnLabel;
});
__def("tap-engine", function(exports, __req) {
/**
 * Deutsch Workbook — Zero-Span Tap & Long-Press Engine (src/core/tap-engine.js)
 *
 * Kindle / Apple Books-grade zero-bloat word inspection:
 *   - 0 extra <span> DOM nodes created on render, 0 MutationObserver thrash!
 *   - Uses native document.caretRangeFromPoint / caretPositionFromPoint (< 0.1ms)
 *   - Supports hyphenated compounds (E-Mail, U-Bahn, T-Shirt), accents (Café),
 *     German words embedded in .dw-bn questions/explanations, and modals (#dw-modal-root)!
 *   - 350ms Long-Press inside interactive <button>/<a>/.dw-chip with capture-phase click
 *     suppression (inspect quiz options & builder tiles without accidentally submitting!).
 *   - Zero-DOM-mutation transient word highlighting via CSS Custom Highlight API + fallback overlay.
 */

const WORD_CHAR_RE = /[A-Za-zÄÖÜäöüßÉéÈèÊêÀàÂâÇç]/;
const HYPHEN_OR_APOS_RE = /[-’']/;
const BANGLA_RE = /[\u0980-\u09FF]/;

// German abbreviations & ordinal dates that must NOT prematurely terminate a sentence!
const DE_ABBREV_RE = /(?:^|[\s„"(])(z\.B|d\.h|u\.a|o\.ä|v\.a|s\.o|bzw|usw|ca|etc|Nr|Tel|Str|Dr|Prof|Hr|Fr|Mio|Mrd|Std|Min|Sek|Jan|Feb|Mär|Apr|Jun|Jul|Aug|Sep|Okt|Nov|Dez|\d{1,2})\.$/i;
const ARTICLE_NOUN_ONLY_RE = /^(der|die|das|ein|eine|einen|einem|einer|kein|keine|keinen|mein|meine|dein|deine)\s+[A-ZÄÖÜ][a-zäöüß-]+$/;
const BN_INSTRUCTION_PREFIX_RE = /^(ইঙ্গিত|টিপস|উচ্চারণ|নিয়ম|বি\.দ্র\.|নোট)\s*[:：]/;

const HARD_SKIP_SELECTOR = [
  'input', 'textarea', 'select', 'option', 'svg', 'canvas',
  'header.bar', 'footer.app-footer', '.modal-backdrop', '.toast', '#installModal', '#installToast', '.keys', '#settingsDrawer', '#settingsBackdrop', '.drawer-panel',
  '#dw-topbar', '#dw-bottomnav', '#dw-wi-sheet', '#dw-wi-backdrop',
  '#dw-pomo-sheet', '#dw-pomo-backdrop', '#dw-btn-pomo',
  '#dw-kbd-bar', '#dw-app-drawer', '#dw-drawer-backdrop', '#dw-ctrl-sheet', '#dw-ctrl-backdrop', '.dw-toast-root',
  '.dw-pron-bn', '.dw-pron-tag', '.dw-num',
  '[data-wi-no-inspect="true"]'
].join(', ');

const INTERACTIVE_SELECTOR = 'button, a, [role="button"], [role="tab"], .dw-btn, .dw-chip, .dw-audio-pill';

// Only tiny EN/DE homographs that could appear in leftover English UI chrome
const AMBIGUOUS_EN_DE = new Set([
  'in', 'an', 'man', 'was', 'hat', 'war', 'die', 'arm', 'tag', 'bar', 'bad', 'rot', 'so', 'nur', 'am', 'im', 'is'
]);

const ENGLISH_CHROME_WORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'your', 'you', 'this', 'that', 'are', 'have', 'will',
  'tap', 'any', 'cell', 'all', 'categories', 'showing', 'words', 'progress', 'practice',
  'study', 'germany', 'level', 'core', 'apps', 'games', 'live', 'planned', 'spec', 'ready',
  'exam', 'modules', 'total', 'streak', 'rank', 'home', 'profile', 'settings', 'audio',
  'voice', 'speed', 'sync', 'export', 'import', 'reset', 'expressions', 'grammar', 'story',
  'planner', 'reference', 'atlas', 'guide', 'play', 'repeat', 'mode', 'stop', 'checked',
  'grade', 'foundation', 'short', 'production', 'full', 'sentences', 'rule', 'common',
  'mistake', 'continue', 'chapter', 'done', 'unlocked', 'glossary', 'worksheet', 'reveal',
  'model', 'answer', 'check', 'exact', 'match', 'close', 'drill', 'builder', 'reading',
  'learn', 'chart', 'case', 'hands', 'free', 'shadow', 'timed', 'resume', 'quick', 'once',
  'auto', 'completed', 'active', 'curriculum', 'learner', 'workbook', 'english', 'bangla',
  'german', 'switch', 'hearing', 'listening', 'writing', 'speaking', 'hello', 'my', 'come'
]);

let hlBoxEl = null;
let lpRingEl = null;
let installed = false;

function getCaretPoint(x, y) {
  if (typeof document.caretRangeFromPoint === 'function') {
    const r = document.caretRangeFromPoint(x, y);
    if (r && r.startContainer) return { node: r.startContainer, offset: r.startOffset };
  }
  if (typeof document.caretPositionFromPoint === 'function') {
    const pos = document.caretPositionFromPoint(x, y);
    if (pos && pos.offsetNode) return { node: pos.offsetNode, offset: pos.offset };
  }
  return null;
}

const INLINE_WORD_TOKEN_SELECTOR = '.a1rls-word-tok, [data-word-tok]';

function getBlockAncestor(el) {
  let cur = el;
  while (cur && cur !== document.body) {
    const tag = cur.tagName;
    // Inline single-word token buttons (e.g. App 11 Reading words) must walk up to their full sentence block!
    if (tag === 'BUTTON' && cur.matches?.(INLINE_WORD_TOKEN_SELECTOR)) {
      cur = cur.parentElement;
      continue;
    }
    if (tag === 'P' || tag === 'DIV' || tag === 'LI' || tag === 'TD' || tag === 'TH'
      || tag === 'H1' || tag === 'H2' || tag === 'H3' || tag === 'H4'
      || tag === 'BLOCKQUOTE' || tag === 'SECTION' || tag === 'ARTICLE' || tag === 'BUTTON') {
      return cur;
    }
    cur = cur.parentElement;
  }
  return el;
}

function extractClause(blockEl, tappedWord, nodeText, wordStart) {
  const full = String(blockEl?.textContent || nodeText || '').replace(/\s+/g, ' ').trim();
  if (!full) return '';
  if (full.length <= 180) return full;

  // Locate tappedWord near nodeText snippet inside full block text
  const snippet = nodeText.slice(Math.max(0, wordStart - 16), Math.min(nodeText.length, wordStart + tappedWord.length + 16)).replace(/\s+/g, ' ').trim();
  let anchor = snippet ? full.indexOf(snippet) : -1;
  if (anchor === -1) anchor = full.indexOf(tappedWord);
  if (anchor === -1) return nodeText.slice(0, 180);

  let left = anchor;
  while (left > 0 && !/[.!?;:\n„“"]/.test(full[left - 1]) && anchor - left < 90) left--;
  let right = anchor + tappedWord.length;
  while (right < full.length && !/[.!?;:\n„“"]/.test(full[right]) && right - left < 180) right++;
  return full.slice(left, right).trim();
}

/**
 * Cleans speaker labels, list numbers, and wrapping quotation marks from a captured German sentence.
 */
function cleanCapturedSentence(raw) {
  let s = String(raw || '').replace(/\s+/g, ' ').trim();
  if (!s) return '';

  // Strip leading list numbering ("1. ", "2) ", "• ", "– ")
  s = s.replace(/^(?:\d{1,2}[.)]\s+|[•–—-]\s+)/, '').trim();

  // Strip leading dialogue speaker prefix ("Anna: ", "Kellner: ", "Q: ", "A: ")
  s = s.replace(/^[A-ZÄÖÜ][A-Za-zÄÖÜäöüß]{0,16}:\s+/, '').trim();

  // Strip matched wrapping quotation marks („…“, “…”, "…", «…»)
  const quotePairs = [
    ['„', '“'],
    ['„', '"'],
    ['“', '”'],
    ['"', '"'],
    ['«', '»']
  ];
  for (const [openQ, closeQ] of quotePairs) {
    if (s.startsWith(openQ) && s.endsWith(closeQ) && s.length > 2) {
      s = s.slice(openQ.length, s.length - closeQ.length).trim();
    }
  }
  return s.replace(/\s+/g, ' ').trim();
}

/**
 * Checks whether a cleaned string qualifies as a genuine capturable German sentence
 * (2–35 German words, 8–260 chars, not single Article+Noun, not Bangla-dominant or English UI chrome).
 */
function isCapturableSentence(sentenceDe) {
  const s = cleanCapturedSentence(sentenceDe);
  if (!s || s.length < 8 || s.length > 260) return false;
  if (BANGLA_RE.test(s)) return false;
  if (ARTICLE_NOUN_ONLY_RE.test(s)) return false;
  // Reject dictionary/card header metadata like "🟢 das Brötchen Pl: die Brötchen"
  if (/\bPl\s*:|\bPlural\s*:|[🔵🔴🟢🟣●◆■▲]/i.test(s)) return false;

  const words = s.match(/[A-Za-zÄÖÜäöüßẞÉéÈèÊêÀàÂâÇç]+/g) || [];
  if (words.length < 2 || words.length > 35) return false;

  // Reject pure English UI chrome phrases (unless it contains German umlaut/ß)
  if (!/[äöüÄÖÜßẞ]/.test(s)) {
    let enHits = 0;
    for (const w of words) {
      if (ENGLISH_CHROME_WORDS.has(w.toLowerCase())) enHits++;
    }
    if (enHits >= Math.ceil(words.length * 0.5) && enHits >= 2) return false;
  }

  return true;
}

/**
 * Pure abbreviation-safe sentence boundary scanner.
 * Protects German abbreviations (`z.B.`, `d.h.`, `Dr.`, `Nr.`, `1. Mai`) from premature splitting.
 */
function extractSentenceFromBlock(blockText, tappedWord, nodeText = '', wordStart = 0) {
  const full = String(blockText || nodeText || '').replace(/\r/g, '').replace(/[ \t]+/g, ' ').trim();
  if (!full) return '';

  const snippet = nodeText
    ? nodeText.slice(Math.max(0, wordStart - 16), Math.min(nodeText.length, wordStart + (tappedWord?.length || 0) + 16)).replace(/\s+/g, ' ').trim()
    : '';
  let anchor = snippet ? full.indexOf(snippet) : -1;
  if (anchor === -1 && tappedWord) anchor = full.indexOf(tappedWord);
  if (anchor === -1) anchor = 0;

  // Scan left to start of sentence (ignoring abbreviation periods!)
  let left = anchor;
  while (left > 0) {
    const prev = full[left - 1];
    if (prev === '\n') break;
    if (/[!?]/.test(prev) && /\s/.test(full[left] || ' ')) break;
    if (prev === '.' && /\s/.test(full[left] || ' ')) {
      const prefixSlice = full.slice(Math.max(0, left - 20), left);
      if (!DE_ABBREV_RE.test(prefixSlice)) break;
    }
    left--;
  }

  // Scan right to end of sentence (including terminal punctuation, ignoring abbreviation periods!)
  let right = anchor + (tappedWord?.length || 0);
  while (right < full.length) {
    const ch = full[right];
    if (ch === '\n') break;
    if (/[!?]/.test(ch)) {
      right++;
      // Include immediate closing quote if present
      if (/[“"»]/.test(full[right] || '')) right++;
      break;
    }
    if (ch === '.') {
      const prefixSlice = full.slice(Math.max(0, right - 19), right + 1);
      const nextCh = full[right + 1] || '';
      if (!DE_ABBREV_RE.test(prefixSlice) && (!nextCh || /[\s“"»)\]]/.test(nextCh))) {
        right++;
        if (/[“"»]/.test(full[right] || '')) right++;
        break;
      }
    }
    right++;
  }

  let candidate = full.slice(left, right).trim();

  // If sentence contains Bangla (e.g., German sentence quoted inside a Bangla prompt), extract the German quote
  if (BANGLA_RE.test(candidate)) {
    const qMatch = candidate.match(/[„"«]([^„“"«»\u0980-\u09FF]{8,220})[“"»]/);
    if (qMatch && qMatch[1]) {
      candidate = qMatch[1].trim();
    } else {
      return '';
    }
  }

  const cleaned = cleanCapturedSentence(candidate);
  return isCapturableSentence(cleaned) ? cleaned : '';
}

function collectGermanBlockText(blockEl) {
  if (!blockEl || typeof document === 'undefined') return '';
  // Walk text nodes skipping pronunciation badges, UI chrome buttons, badges, and pure Bangla sibling nodes
  // (Inline word-token buttons like .a1rls-word-tok ARE part of the German sentence and must be collected!)
  const parts = [];
  const walk = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      parts.push(node.textContent || '');
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node;
    if (el.hidden) return;
    if (el.matches?.('.dw-pron-bn, .dw-pron-tag, .dw-badge, svg, input, textarea, select')) return;
    if (el.tagName === 'BUTTON' && !el.matches?.(INLINE_WORD_TOKEN_SELECTOR)) return;
    if (el !== blockEl && (el.classList?.contains('dw-bn') || el.classList?.contains('bn') || el.classList?.contains('bn-i') || el.classList?.contains('bnbig') || el.getAttribute?.('lang') === 'bn') && BANGLA_RE.test(el.textContent || '')) return;
    for (const child of el.childNodes) walk(child);
  };
  walk(blockEl);
  return parts
    .join(' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?;:)\]])/g, '$1')
    .replace(/([(\[„])\s+/g, '$1')
    .trim();
}

function extractSiblingBangla(blockEl) {
  if (!blockEl || typeof document === 'undefined') return '';
  const explicit = blockEl.closest?.('[data-sentence-bn]')?.getAttribute('data-sentence-bn');
  if (explicit && explicit.trim()) return explicit.trim();

  let container = blockEl.parentElement;
  for (let hop = 0; hop < 2 && container && container !== document.body; hop++) {
    const candidates = Array.from(container.querySelectorAll('.dw-bn:not(.dw-pron-bn):not(.a1rls-sent-pron), .bn, .bnbig'))
      .filter((el) => {
        if (el.hidden) return false;
        if (el.closest?.('.dw-pron-bn, .a1rls-sent-pron, button, label, .a1hub-tip-strip, .dw-wi-tip')) return false;
        if (el.querySelector?.('.dw-pron-bn')) return false;
        const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (txt.length < 2 || txt.length > 240) return false;
        if (!BANGLA_RE.test(txt)) return false;
        if (BN_INSTRUCTION_PREFIX_RE.test(txt)) return false;
        return true;
      });

    // Only harvest automatically if the container holds an unambiguous single-item translation (<= 2 bn nodes)
    if (candidates.length === 1) {
      return (candidates[0].textContent || '').replace(/\s+/g, ' ').trim();
    }
    if (candidates.length === 2) {
      // Pick the first candidate that appears after blockEl in document order
      const after = candidates.find((c) => Boolean(blockEl.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING));
      if (after) return (after.textContent || '').replace(/\s+/g, ' ').trim();
    }

    if (container.matches?.('.dw-card, section, article, li, tr')) break;
    container = container.parentElement;
  }
  return '';
}

function deriveSourceApp() {
  if (typeof window === 'undefined') return '';
  const h = String(window.location.hash || '');
  const m = h.match(/^#\/app\/([a-z0-9-]+)/i);
  if (m) return m[1];
  const mEsa = h.match(/^#((?:A1|A2|B1|B2)(?:\/[a-z0-9-]+)?)/i);
  return mEsa ? mEsa[1] : '';
}

/**
 * Checks whether an ambiguous EN/DE homograph (like "in", "was", "man") is actually inside
 * pure English UI chrome rather than German or Bengali-German learning content.
 */
function isLikelyEnglishChrome(word, clause) {
  const lk = String(word || '').toLowerCase();
  if (!AMBIGUOUS_EN_DE.has(lk)) return false;
  if (!clause) return false;
  // If embedded inside Bengali learning text (e.g. .dw-bn), treat as German!
  if (BANGLA_RE.test(clause)) return false;
  // If clause has German umlaut/ß, treat as German!
  if (/[äöüÄÖÜß]/.test(clause)) return false;

  const toks = (clause.match(/[A-Za-zÄÖÜäöüß]+/g) || []).map((t) => t.toLowerCase());
  let enHits = 0;
  for (const t of toks) {
    if (t !== lk && ENGLISH_CHROME_WORDS.has(t)) enHits++;
  }
  return enHits >= 2 || (toks.length <= 3 && enHits >= 1);
}

/**
 * Extracts exact German word, compound candidates, Range, bounding rect, and surrounding clause
 * directly under viewport coordinates (x, y) — zero DOM mutation!
 */
function extractWordAtPoint(x, y) {
  const caret = getCaretPoint(x, y);
  if (!caret || caret.node.nodeType !== Node.TEXT_NODE) return null;

  const textNode = caret.node;
  const parentEl = textNode.parentElement;
  if (!parentEl) return null;
  if (parentEl.closest(HARD_SKIP_SELECTOR)) return null;

  const text = textNode.textContent || '';
  if (text.length < 2) return null;

  // Determine character index directly under caret
  let idx = Math.min(Math.max(0, caret.offset), text.length - 1);
  if (!WORD_CHAR_RE.test(text[idx])) {
    if (idx > 0 && WORD_CHAR_RE.test(text[idx - 1])) idx = idx - 1;
    else return null;
  }

  // Expand left & right across word chars + internal hyphens/apostrophes (E-Mail-Adresse, U-Bahn, geht's)
  let start = idx;
  while (start > 0) {
    const ch = text[start - 1];
    if (WORD_CHAR_RE.test(ch)) {
      start--;
    } else if (HYPHEN_OR_APOS_RE.test(ch) && start >= 2 && WORD_CHAR_RE.test(text[start - 2])) {
      start--;
    } else {
      break;
    }
  }
  let end = idx + 1;
  while (end < text.length) {
    const ch = text[end];
    if (WORD_CHAR_RE.test(ch)) {
      end++;
    } else if (HYPHEN_OR_APOS_RE.test(ch) && end + 1 < text.length && WORD_CHAR_RE.test(text[end + 1])) {
      end++;
    } else {
      break;
    }
  }

  const rawToken = text.slice(start, end).trim();
  if (rawToken.length < 2 || BANGLA_RE.test(rawToken)) return null;

  // Verify the tap actually landed on this word's visual bounding box (no false margin taps!)
  const range = document.createRange();
  range.setStart(textNode, start);
  range.setEnd(textNode, end);
  const rects = Array.from(range.getClientRects());
  if (!rects.length) return null;

  const hitRect = rects.find((r) =>
    x >= r.left - 8 && x <= r.right + 8 &&
    y >= r.top - 6  && y <= r.bottom + 6
  );
  if (!hitRect) return null;

  // Also compute sub-part under finger if hyphenated (fallback if full compound isn't in lexicon)
  let subPart = '';
  if (rawToken.includes('-')) {
    let s2 = idx;
    while (s2 > start && WORD_CHAR_RE.test(text[s2 - 1])) s2--;
    let e2 = idx + 1;
    while (e2 < end && WORD_CHAR_RE.test(text[e2])) e2++;
    subPart = text.slice(s2, e2);
  }

  const blockEl = getBlockAncestor(parentEl);
  const clause = extractClause(blockEl, rawToken, text, start);
  if (isLikelyEnglishChrome(rawToken, clause)) return null;

  // Extract full capturable German sentence + unambiguous sibling Bengali translation (A1->B2)
  const explicitDe = parentEl.closest?.('[data-sentence-de]')?.getAttribute('data-sentence-de');
  const sentenceDe = explicitDe
    ? (isCapturableSentence(explicitDe) ? cleanCapturedSentence(explicitDe) : '')
    : extractSentenceFromBlock(collectGermanBlockText(blockEl), rawToken, text, start);
  const sentenceBn = sentenceDe ? extractSiblingBangla(blockEl) : '';
  const sourceApp = deriveSourceApp();

  // Determine if word is at the start of its sentence/clause
  let isSentenceStart = false;
  if (parentEl.matches?.(INLINE_WORD_TOKEN_SELECTOR)) {
    const prev = parentEl.previousSibling;
    const prevTxt = prev ? String(prev.textContent || '').trim() : '';
    isSentenceStart = !prev || (prev.nodeType === Node.TEXT_NODE && (prevTxt === '' ? !prev.previousSibling : /[.!?„“":\n]$/.test(prevTxt)));
  } else {
    const beforeInNode = text.slice(0, start).trim();
    isSentenceStart = beforeInNode === '' || /[.!?„“":\n]$/.test(beforeInNode);
  }

  return {
    word: rawToken,
    subPart: subPart && subPart !== rawToken ? subPart : '',
    clause,
    sentenceDe,
    sentenceBn,
    sourceApp,
    isSentenceStart,
    range,
    rect: hitRect,
    element: parentEl,
    interactiveEl: parentEl.closest(INTERACTIVE_SELECTOR)
  };
}

/** Highlights the tapped Range cleanly with ZERO DOM mutation! */
function highlightWordRange(range, rect) {
  clearWordHighlight();
  if (!range) return;

  // Tier 1: CSS Custom Highlight API (native Chrome 105+ / Android WebView)
  if (typeof CSS !== 'undefined' && CSS.highlights && typeof Highlight !== 'undefined') {
    try {
      CSS.highlights.set('dw-wi-active', new Highlight(range));
      return;
    } catch { /* fall back to overlay */ }
  }

  // Tier 2: Floating translucent overlay rect
  const r = rect || range.getBoundingClientRect();
  if (!r || r.width <= 0) return;
  if (!hlBoxEl) {
    hlBoxEl = document.createElement('div');
    hlBoxEl.id = 'dw-wi-hl-box';
    hlBoxEl.className = 'dw-wi-hl-box';
    hlBoxEl.setAttribute('aria-hidden', 'true');
    document.body.appendChild(hlBoxEl);
  }
  hlBoxEl.style.left = `${Math.max(0, r.left - 3)}px`;
  hlBoxEl.style.top = `${Math.max(0, r.top - 2)}px`;
  hlBoxEl.style.width = `${r.width + 6}px`;
  hlBoxEl.style.height = `${r.height + 4}px`;
  hlBoxEl.hidden = false;
}

function clearWordHighlight() {
  if (typeof CSS !== 'undefined' && CSS.highlights) {
    try { CSS.highlights.delete('dw-wi-active'); } catch { /* ignore */ }
  }
  if (hlBoxEl) hlBoxEl.hidden = true;
}

function showLongPressRing(x, y) {
  if (!lpRingEl) {
    lpRingEl = document.createElement('div');
    lpRingEl.id = 'dw-wi-lp-ring';
    lpRingEl.className = 'dw-wi-lp-ring';
    lpRingEl.setAttribute('aria-hidden', 'true');
    document.body.appendChild(lpRingEl);
  }
  lpRingEl.style.left = `${x}px`;
  lpRingEl.style.top = `${y}px`;
  lpRingEl.hidden = false;
}

function hideLongPressRing() {
  if (lpRingEl) lpRingEl.hidden = true;
}

/**
 * Initializes the global Zero-Span Tap + 350ms Long-Press Engine.
 */
function initTapEngine({ onInspect }) {
  if (installed) return;
  installed = true;

  let downX = 0;
  let downY = 0;
  let tracking = false;
  let dragged = false;
  let lpTimer = null;
  let lpRingTimer = null;
  let lpFired = false;
  let suppressClickUntil = 0;

  const cancelTimers = () => {
    clearTimeout(lpTimer);
    clearTimeout(lpRingTimer);
    lpTimer = null;
    lpRingTimer = null;
    hideLongPressRing();
  };

  // Capture-phase click suppressor so lifting finger after ANY duration long-press (350ms or 2s+)
  // NEVER submits an underlying quiz button, while never blocking taps inside #dw-wi-sheet!
  document.addEventListener('click', (e) => {
    if (performance.now() < suppressClickUntil && !e.target?.closest?.('#dw-wi-sheet, #dw-wi-backdrop')) {
      suppressClickUntil = 0;
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, { capture: true });

  document.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (e.target?.closest?.(HARD_SKIP_SELECTOR)) return;

    downX = e.clientX;
    downY = e.clientY;
    tracking = true;
    dragged = false;
    lpFired = false;
    cancelTimers();

    // Arm 350ms Long-Press inspector on ALL German words (interactive buttons AND normal text!)
    // so holding >= 350ms / 1s+ ALWAYS opens the bottom sheet right under the finger!
    const interactiveEl = e.target?.closest?.(INTERACTIVE_SELECTOR);
    const hitPreview = extractWordAtPoint(downX, downY);
    if (hitPreview) {
      lpRingTimer = setTimeout(() => {
        if (tracking && !dragged) showLongPressRing(downX, downY);
      }, interactiveEl ? 160 : 210);

      lpTimer = setTimeout(() => {
        if (!tracking || dragged) return;
        hideLongPressRing();
        const hit = extractWordAtPoint(downX, downY) || hitPreview;
        if (hit) {
          const opened = onInspect({ ...hit, sourceType: 'longpress' });
          if (opened) {
            lpFired = true;
            suppressClickUntil = performance.now() + 400;
            highlightWordRange(hit.range, hit.rect);
          }
        }
      }, 350);
    }
  }, { passive: true });

  document.addEventListener('pointermove', (e) => {
    if (!tracking) return;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 14) {
      dragged = true;
      cancelTimers();
    }
  }, { passive: true });

  document.addEventListener('pointercancel', () => {
    tracking = false;
    cancelTimers();
  }, { passive: true });

  document.addEventListener('pointerup', (e) => {
    const wasTracking = tracking;
    const wasDragged = dragged;
    const hadLpFired = lpFired;
    tracking = false;
    cancelTimers();

    if (hadLpFired) {
      // Refresh click suppression window from actual finger-lift timestamp (supports 1s–5s+ holds!)
      suppressClickUntil = performance.now() + 320;
      return;
    }

    if (!wasTracking || wasDragged) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    // Single tap on non-interactive learning text (passages, .dw-bn questions, grammar, modals!)
    const interactiveEl = e.target?.closest?.(INTERACTIVE_SELECTOR);
    if (interactiveEl) return;

    const hit = extractWordAtPoint(e.clientX, e.clientY);
    if (!hit) return;

    const opened = onInspect({ ...hit, sourceType: 'tap' });
    if (opened) {
      highlightWordRange(hit.range, hit.rect);
    }
  }, { passive: true });

  // Clear timers & fallback overlay on scroll so scrolling never triggers long-press or floats detached
  document.addEventListener('scroll', () => {
    cancelTimers();
    if (hlBoxEl && !hlBoxEl.hidden) hlBoxEl.hidden = true;
  }, { capture: true, passive: true });
}
exports.DE_ABBREV_RE = DE_ABBREV_RE;
exports.cleanCapturedSentence = cleanCapturedSentence;
exports.isCapturableSentence = isCapturableSentence;
exports.extractSentenceFromBlock = extractSentenceFromBlock;
exports.isLikelyEnglishChrome = isLikelyEnglishChrome;
exports.extractWordAtPoint = extractWordAtPoint;
exports.highlightWordRange = highlightWordRange;
exports.clearWordHighlight = clearWordHighlight;
exports.initTapEngine = initTapEngine;
});
__def("fsrs", function(exports, __req) {
/**
 * Deutsch Workbook — Offline Anki FSRS-5 Deck Manager, Lean IDB Cache & Migration Engine
 * (src/core/fsrs.js)
 *
 * Features:
 *   - Official 19-weight FSRS-5 math (delegated to fsrs-engine.js)
 *   - Lean Card Reference storage (~95 bytes/card) in IndexedDB v2 (fsrs_cards + fsrs_revlog)
 *     with localStorage fallback & < 1 KB hot summary in dw_v1_state.fsrsMeta (0ms topbar badge!)
 *   - Live card hydration via lexiconStore + german-morphology (0 duplicated conjugation tables!)
 *   - Automatic idempotent v1 -> v2 migration (merges broken 'heißt' cards cleanly into 'v:heißen'!)
 *   - 10-step session Undo stack, 30-day Retention & 7-day Forecast analytics, enrollMistake() hook.
 */
const { store } = __req("store");
const { lexiconStore, getPosBnLabel } = __req("lexicon-store");
const { synthesizeVerb } = __req("german-morphology");
const { toBanglaPron } = __req("pronunciation-bn");
const { computeNextFSRS5, buildSessionQueue, isCardMastered, isCardLeech, isCardBuried, nextMidnightTs, DEFAULT_BUTTON_INTERVALS, sanitizeButtonIntervals, splitMinutesToDisplay, combineValueUnitToMinutes, formatIntervalBn, formatRelativeDueBn, toBnNum, DAY_MS } = __req("fsrs-engine");
const { makeSentenceId, normalizeSentenceKey } = __req("sentence-diff");

exports.computeNextFSRS5 = computeNextFSRS5;
exports.DEFAULT_BUTTON_INTERVALS = DEFAULT_BUTTON_INTERVALS;
exports.sanitizeButtonIntervals = sanitizeButtonIntervals;
exports.splitMinutesToDisplay = splitMinutesToDisplay;
exports.combineValueUnitToMinutes = combineValueUnitToMinutes;
exports.formatIntervalBn = formatIntervalBn;
exports.formatRelativeDueBn = formatRelativeDueBn;
exports.toBnNum = toBnNum;
exports.isCardMastered = isCardMastered;
exports.isCardLeech = isCardLeech;
exports.isCardBuried = isCardBuried;
exports.nextMidnightTs = nextMidnightTs;
exports.makeSentenceId = makeSentenceId;
exports.normalizeSentenceKey = normalizeSentenceKey;

// Backwards-compatible alias
function computeNextFSRS(card, rating, now = Date.now()) {
  const m = getMeta();
  return computeNextFSRS5(card, rating, {
    now,
    desiredRetention: m.desiredRetention,
    buttonIntervals: sanitizeButtonIntervals(m.buttonIntervals)
  });
}

const FALLBACK_LS_KEY = 'esa_v2_fsrs_fallback';
const REVLOG_FALLBACK_LS_KEY = 'esa_v2_fsrs_revlog_fallback';
const cardsMap = new Map(); // id ("v:heißen", "n:Bahnhof", "c:custom") -> LeanCard
let revlogCache = [];       // In-memory mirror of fsrs_revlog for fast analytics
const undoStack = [];       // Up to 10 snapshots for 1-tap Undo
const fsrsListeners = new Set();
let initialized = false;
let initPromise = null;

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function slugifyCustom(word) {
  return 'c:' + String(word || '').trim().toLowerCase().replace(/\s+/g, '-');
}

function getMeta() {
  const st = store.getState();
  if (!st.fsrsMeta || typeof st.fsrsMeta !== 'object') {
    st.fsrsMeta = {
      schemaVersion: 2,
      migratedV2: false,
      desiredRetention: 0.90,
      learnAheadMin: 20,
      dailyNewLimit: 20,
      dailyReviewLimit: 150,
      dailyReviewGoal: 20,
      autoEnrollMistakes: false,
      buttonIntervals: { ...DEFAULT_BUTTON_INTERVALS },
      dueCount: 0,
      totalCards: 0,
      masteredCount: 0,
      totalReviewed: 0,
      today: { date: todayISO(), reviewed: 0, newStudied: 0, again: 0, hard: 0, good: 0, easy: 0 }
    };
  }
  const today = todayISO();
  if (!st.fsrsMeta.today || st.fsrsMeta.today.date !== today) {
    st.fsrsMeta.today = { date: today, reviewed: 0, newStudied: 0, again: 0, hard: 0, good: 0, easy: 0 };
  }
  return st.fsrsMeta;
}

function saveFallbackLocal() {
  try {
    localStorage.setItem(FALLBACK_LS_KEY, JSON.stringify(Array.from(cardsMap.values())));
  } catch { /* ignore */ }
}

function loadFallbackLocal() {
  try {
    const raw = localStorage.getItem(FALLBACK_LS_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveRevlogFallbackLocal() {
  try {
    const recent = revlogCache.length > 500 ? revlogCache.slice(-500) : revlogCache;
    localStorage.setItem(REVLOG_FALLBACK_LS_KEY, JSON.stringify(recent));
  } catch { /* ignore */ }
}

function loadRevlogFallbackLocal() {
  try {
    const raw = localStorage.getItem(REVLOG_FALLBACK_LS_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function syncHotMeta(now = Date.now()) {
  const meta = getMeta();
  const all = Array.from(cardsMap.values());
  const { counts } = buildSessionQueue(all, {
    now,
    learnAheadMin: meta.learnAheadMin,
    remainingNewBudget: meta.dailyNewLimit < 0 ? -1 : Math.max(0, meta.dailyNewLimit - (meta.today.newStudied || 0))
  });
  meta.dueCount = counts.total;
  meta.totalCards = all.length;
  meta.masteredCount = all.filter(isCardMastered).length;
  store.updateProfile({}); // Clean single persist of tiny hot summary
}

function notify() {
  const count = fsrs.getDueCount();
  for (const fn of fsrsListeners) {
    try { fn(count); } catch { /* ignore */ }
  }
}

/**
 * Pure migration helper (exported for Node unit tests!):
 * Remaps & deduplicates legacy v1 cards (e.g. "heißen" + "heißt" -> single "v:heißen" card!).
 */
function migrateLegacyCardsMap(legacyCardsObj, resolver = lexiconStore) {
  const merged = new Map();
  for (const old of Object.values(legacyCardsObj || {})) {
    if (!old || !old.word) continue;
    const rawWord = String(old.word).trim();
    const res = resolver.resolve(rawWord);
    // Prefer noun if legacy card explicitly had an article
    let entry = res?.primary || null;
    if (old.article && entry && entry.pos !== 'noun' && res?.alternates) {
      const nounAlt = res.alternates.find((a) => a.pos === 'noun');
      if (nounAlt) entry = nounAlt;
    }

    const id = entry ? entry.id : slugifyCustom(rawWord);
    const lean = {
      id,
      st: old.state || old.st || 'new',
      s: Number(old.stability ?? old.s) || 0,
      d: Number(old.difficulty ?? old.d) || 5.28,
      due: Number(old.dueAt ?? old.due) || Date.now(),
      last: old.lastReviewAt ?? old.last ?? null,
      reps: Number(old.reps) || 0,
      lapses: Number(old.lapses) || 0,
      ivl: Math.max(0, Math.round((Number(old.intervalMs) || 0) / DAY_MS)),
      added: Number(old.addedAt ?? old.added) || Date.now(),
      tags: Array.isArray(old.tags) ? old.tags : [],
      ctxDe: old.exampleDe || old.ctxDe || '',
      suspended: Boolean(old.suspended)
    };

    if (!entry) {
      lean.custom = {
        w: rawWord,
        pos: old.article ? 'noun' : 'expr',
        a: old.article || '',
        g: old.gender || '',
        pl: old.plural || '',
        m: old.meaningBn || '',
        ex: old.exampleDe || '',
        exBn: old.exampleBn || ''
      };
    }

    // Smart deduplication merge if two legacy cards resolve to the SAME canonical lemma!
    if (merged.has(id)) {
      const prev = merged.get(id);
      const keepBetter = (lean.s > prev.s || lean.reps > prev.reps) ? lean : prev;
      merged.set(id, {
        ...keepBetter,
        lapses: (prev.lapses || 0) + (lean.lapses || 0),
        added: Math.min(prev.added || Date.now(), lean.added || Date.now()),
        ctxDe: prev.ctxDe || lean.ctxDe || ''
      });
    } else {
      merged.set(id, lean);
    }
  }
  return Array.from(merged.values());
}

const fsrs = {
  /** Async initialization: hydrates IndexedDB v2 cards + revlog + runs one-time v1->v2 migration */
  async init() {
    if (initialized) return;
    if (initPromise) return initPromise;

    initPromise = (async () => {
      await lexiconStore.ensureLoaded(['core', 'a1', 'esati']);

      const idbCards = await store.idbGetAllFsrsCards();
      const loadedCards = idbCards.length > 0 ? idbCards : loadFallbackLocal();
      cardsMap.clear();
      for (const c of loadedCards) {
        if (c && c.id) cardsMap.set(c.id, c);
      }

      const idbRevlog = await store.idbGetAllFsrsRevlog();
      revlogCache = idbRevlog.length > 0 ? idbRevlog : loadRevlogFallbackLocal();

      // Safe idempotent v1 -> v2 migration
      const st = store.getState();
      const meta = getMeta();
      const legacyCards = st.fsrs?.cards || {};
      if (!meta.migratedV2 && Object.keys(legacyCards).length > 0) {
        const migrated = migrateLegacyCardsMap(legacyCards, lexiconStore);
        for (const mc of migrated) {
          if (!cardsMap.has(mc.id)) cardsMap.set(mc.id, mc);
        }
        meta.totalReviewed = Math.max(meta.totalReviewed || 0, Number(st.fsrs?.totalReviewed) || 0);
        meta.migratedV2 = true;
        st.fsrs.cards = {}; // Free localStorage quota!
        await store.idbBulkPutFsrsCards(Array.from(cardsMap.values()));
        saveFallbackLocal();
      } else if (!meta.migratedV2) {
        meta.migratedV2 = true;
      }

      initialized = true;
      syncHotMeta();
      notify();
    })();

    return initPromise;
  },

  /** Forces reload from IndexedDB (called after JSON backup import or Reset All) */
  async reloadFromStorage() {
    initialized = false;
    initPromise = null;
    undoStack.length = 0;
    cardsMap.clear();
    revlogCache = [];
    await this.init();
  },

  /** Live hydration: merges LeanCard + Lexicon Entry (or Sentence payload) + synthesized 4-tense verb forms */
  hydrateCard(lean) {
    if (!lean) return null;

    if (lean.kind === 'sentence' || String(lean.id || '').startsWith('s:')) {
      const de = String(lean.sent?.de || lean.custom?.w || '').trim();
      const bn = String(lean.sent?.bn || lean.custom?.m || '').trim();
      const wordCount = (de.match(/[A-Za-zÄÖÜäöüßẞÉéÈèÊêÀàÂâÇç0-9]+/g) || []).length;
      return {
        ...lean,
        kind: 'sentence',
        isSentence: true,
        word: de,
        sentenceDe: de,
        pos: 'sentence',
        posBn: 'বাক্য (Sentence)',
        article: '',
        gender: '',
        plural: '',
        meaningBn: bn,
        pronBn: toBanglaPron(de),
        exampleDe: '',
        exampleBn: '',
        tipBn: '',
        level: lean.sent?.lv || (lean.tags?.[0] || 'A1'),
        sourceApp: lean.sent?.src || '',
        wordCount,
        verbForms: null,
        isMastered: isCardMastered(lean),
        isLeech: isCardLeech(lean),
        isCustom: true
      };
    }

    const lexEntry = lexiconStore.getById(lean.id);
    let entry = lexEntry || lean.custom || null;
    let word = entry?.w || lean.id.replace(/^[a-z]+:/, '');
    let pos = entry?.pos || 'expr';
    let article = entry?.a || '';
    let gender = entry?.g || '';
    let plural = entry?.pl || '';

    // Auto-enrich missing noun articles from lexicon (covers legacy/custom noun cards seamlessly!)
    if (!article && word) {
      const stripped = String(word).replace(/^(der|die|das)\s+/i, '').trim();
      const leadArtMatch = String(word).match(/^(der|die|das)\s+(.+)$/i);
      if (leadArtMatch) {
        article = leadArtMatch[1].toLowerCase();
        word = leadArtMatch[2].trim();
        pos = 'noun';
      } else if (pos === 'noun' || /^[A-ZÄÖÜ]/.test(stripped)) {
        const resolved = lexiconStore.resolve(stripped);
        const nounHit = resolved?.primary?.pos === 'noun' && resolved.primary.a
          ? resolved.primary
          : resolved?.alternates?.find((a) => a.pos === 'noun' && a.a);
        if (nounHit) {
          article = nounHit.a;
          gender = gender || nounHit.g || '';
          plural = plural || nounHit.pl || '';
          pos = 'noun';
          word = nounHit.w || stripped;
        }
      }
    }
    if (article && !gender) {
      const lowA = article.toLowerCase();
      gender = lowA === 'der' ? 'm' : lowA === 'die' ? 'f' : lowA === 'das' ? 'n' : '';
    }
    if (article && pos !== 'noun') pos = 'noun';

    // Auto-enrich custom/legacy verb cards from lexicon so verbForms & mandatory verb typing ALWAYS work!
    if (!article && pos !== 'verb' && pos !== 'modal' && word && /^[a-zäöüß]/i.test(word) && !/^[A-ZÄÖÜ]/.test(word)) {
      const resolved = lexiconStore.resolve(word);
      const verbHit = (resolved?.primary?.pos === 'verb' || resolved?.primary?.pos === 'modal')
        ? resolved.primary
        : resolved?.alternates?.find((a) => a.pos === 'verb' || a.pos === 'modal');
      if (verbHit) {
        entry = { ...verbHit, ...(entry?.m ? { m: entry.m } : {}) };
        pos = verbHit.pos;
        word = verbHit.w || word;
      }
    }

    const speakText = article ? `${article} ${word}` : word;
    const verbForms = (pos === 'verb' || pos === 'modal') && entry ? synthesizeVerb(entry) : null;

    return {
      ...lean,
      kind: 'word',
      isSentence: false,
      word,
      pos,
      posBn: entry ? getPosBnLabel({ ...entry, pos, a: article }) : (article ? 'বিশেষ্য (Nomen)' : 'জার্মান শব্দ'),
      article,
      gender,
      plural,
      meaningBn: entry?.m || '',
      pronBn: entry?.pron || toBanglaPron(speakText),
      exampleDe: entry?.ex || '',
      exampleBn: entry?.exBn || '',
      tipBn: entry?.tip || '',
      level: entry?.lv || (lean.tags?.[0] || ''),
      verbForms,
      isBuried: isCardBuried(lean),
      isMastered: isCardMastered(lean),
      isLeech: isCardLeech(lean),
      isCustom: lean.id.startsWith('c:')
    };
  },

  getSettings() {
    const m = getMeta();
    return {
      desiredRetention: m.desiredRetention ?? 0.90,
      learnAheadMin: m.learnAheadMin ?? 20,
      dailyNewLimit: m.dailyNewLimit ?? 20,
      dailyReviewLimit: m.dailyReviewLimit ?? 150,
      dailyReviewGoal: m.dailyReviewGoal ?? 20,
      autoEnrollMistakes: Boolean(m.autoEnrollMistakes),
      buttonIntervals: sanitizeButtonIntervals(m.buttonIntervals)
    };
  },

  updateSettings(patch) {
    const m = getMeta();
    if (patch.desiredRetention != null) m.desiredRetention = Number(patch.desiredRetention);
    if (patch.learnAheadMin != null) m.learnAheadMin = Number(patch.learnAheadMin);
    if (patch.dailyNewLimit != null) m.dailyNewLimit = Number(patch.dailyNewLimit);
    if (patch.dailyReviewLimit != null) m.dailyReviewLimit = Number(patch.dailyReviewLimit);
    if (patch.dailyReviewGoal != null) m.dailyReviewGoal = Math.max(5, Number(patch.dailyReviewGoal) || 20);
    if (patch.autoEnrollMistakes != null) m.autoEnrollMistakes = Boolean(patch.autoEnrollMistakes);
    if (patch.buttonIntervals != null) {
      const merged = { ...sanitizeButtonIntervals(m.buttonIntervals), ...patch.buttonIntervals };
      m.buttonIntervals = sanitizeButtonIntervals(merged);
    }
    syncHotMeta();
    notify();
  },

  resetButtonIntervals() {
    const m = getMeta();
    m.buttonIntervals = { ...DEFAULT_BUTTON_INTERVALS };
    syncHotMeta();
    notify();
    return this.getSettings().buttonIntervals;
  },

  getAllCards() {
    return Array.from(cardsMap.values())
      .sort((a, b) => (a.due || 0) - (b.due || 0))
      .map((c) => this.hydrateCard(c));
  },

  getCardById(id) {
    const c = cardsMap.get(id);
    return c ? this.hydrateCard(c) : null;
  },

  hasCardById(id) {
    return cardsMap.has(id);
  },

  /** Backwards-compatible word lookup */
  getCard(word) {
    const res = lexiconStore.resolve(word);
    if (res && cardsMap.has(res.primary.id)) return this.hydrateCard(cardsMap.get(res.primary.id));
    const cid = slugifyCustom(word);
    if (cardsMap.has(cid)) return this.hydrateCard(cardsMap.get(cid));
    return null;
  },

  hasCard(word) {
    return !!this.getCard(word);
  },

  getSessionQueue(now = Date.now(), { filterPos = null, cardKind = 'all', levelFilter = 'all', onlyLeeches = false } = {}) {
    const meta = getMeta();
    let all = Array.from(cardsMap.values());
    if (onlyLeeches) {
      all = all.filter((c) => isCardLeech(c));
    }
    if (cardKind === 'sentence') {
      all = all.filter((c) => c.kind === 'sentence' || String(c.id || '').startsWith('s:'));
    } else if (cardKind === 'word') {
      all = all.filter((c) => c.kind !== 'sentence' && !String(c.id || '').startsWith('s:'));
    }
    if (levelFilter && levelFilter !== 'all') {
      const targetLv = String(levelFilter).toUpperCase();
      all = all.filter((c) => {
        const h = this.hydrateCard(c);
        if (String(h.level || '').toUpperCase() === targetLv) return true;
        return Array.isArray(c.tags) && c.tags.some((t) => String(t).toUpperCase() === targetLv);
      });
    }
    if (filterPos) {
      all = all.filter((c) => {
        const h = this.hydrateCard(c);
        if (filterPos === 'sentence') return h.isSentence;
        if (filterPos === 'verb') return !h.isSentence && (h.pos === 'verb' || h.pos === 'modal');
        if (filterPos === 'noun') return !h.isSentence && h.pos === 'noun' && !!h.article;
        return true;
      });
    }
    const remainingNewBudget = meta.dailyNewLimit < 0
      ? -1
      : Math.max(0, meta.dailyNewLimit - (meta.today.newStudied || 0));

    const { queue, counts } = buildSessionQueue(all, {
      now,
      learnAheadMin: meta.learnAheadMin,
      remainingNewBudget
    });
    return {
      queue: queue.map((c) => this.hydrateCard(c)),
      counts
    };
  },

  getDueCards(now = Date.now()) {
    return this.getSessionQueue(now).queue;
  },

  getDueCount(now = Date.now()) {
    if (!initialized) return getMeta().dueCount || 0;
    return this.getSessionQueue(now).counts.total;
  },

  getNextUpcomingDue(now = Date.now()) {
    let soonest = Infinity;
    for (const c of cardsMap.values()) {
      if (c.suspended || Number(c.buriedUntil || 0) > now) continue;
      if ((c.due || 0) > now && c.due < soonest) soonest = c.due;
    }
    return Number.isFinite(soonest) ? soonest : null;
  },

  getBuriedCount(now = Date.now()) {
    let count = 0;
    for (const c of cardsMap.values()) {
      if (isCardBuried(c, now)) count++;
    }
    return count;
  },

  getStats(now = Date.now()) {
    const meta = getMeta();
    if (!initialized) {
      return {
        total: meta.totalCards || 0,
        due: meta.dueCount || 0,
        mastered: meta.masteredCount || 0,
        totalReviewed: meta.totalReviewed || 0,
        today: meta.today,
        queueCounts: { learning: 0, review: 0, newCount: 0, total: meta.dueCount || 0 }
      };
    }
    const all = Array.from(cardsMap.values());
    const { counts } = this.getSessionQueue(now);
    const sentenceCards = all.filter((c) => c.kind === 'sentence' || String(c.id || '').startsWith('s:'));
    const sentenceDue = this.getSessionQueue(now, { cardKind: 'sentence' }).counts.total;
    const wordDue = this.getSessionQueue(now, { cardKind: 'word' }).counts.total;
    return {
      total: all.length,
      due: counts.total,
      wordCount: all.length - sentenceCards.length,
      sentenceCount: sentenceCards.length,
      wordDue,
      sentenceDue,
      mastered: all.filter(isCardMastered).length,
      leeches: all.filter(isCardLeech).length,
      buried: counts.buriedCount || 0,
      totalReviewed: meta.totalReviewed || 0,
      dailyReviewGoal: meta.dailyReviewGoal ?? 20,
      today: meta.today,
      queueCounts: counts
    };
  },

  /** Per-category & CEFR level breakdown for FSRS Studio v3 Stats Tab (A1 -> B2) */
  getCategoryBreakdown() {
    const out = {
      words: { total: 0, mastered: 0 },
      sentences: { total: 0, mastered: 0 },
      verbs: { total: 0, mastered: 0 },
      nouns: { total: 0, mastered: 0 },
      leeches: 0,
      levels: { A1: 0, A2: 0, B1: 0, B2: 0 }
    };
    for (const lean of cardsMap.values()) {
      const h = this.hydrateCard(lean);
      if (!h) continue;
      if (h.isLeech) out.leeches++;
      const lv = String(h.level || '').toUpperCase();
      if (out.levels[lv] !== undefined) out.levels[lv]++;
      if (h.isSentence) {
        out.sentences.total++;
        if (h.isMastered) out.sentences.mastered++;
      } else {
        out.words.total++;
        if (h.isMastered) out.words.mastered++;
        if (h.pos === 'verb' || h.pos === 'modal') {
          out.verbs.total++;
          if (h.isMastered) out.verbs.mastered++;
        } else if (h.pos === 'noun') {
          out.nouns.total++;
          if (h.isMastered) out.nouns.mastered++;
        }
      }
    }
    return out;
  },

  /** Lemma-First Enrollment directly from a Lexicon Entry */
  addCardFromEntry(entry, { contextDe = '', tag = '' } = {}) {
    if (!entry || !entry.id) return { card: null, added: false };
    if (cardsMap.has(entry.id)) {
      const existing = cardsMap.get(entry.id);
      if (contextDe && !existing.ctxDe) {
        existing.ctxDe = contextDe;
        store.idbPutFsrsCard(existing);
        saveFallbackLocal();
      }
      return { card: this.hydrateCard(existing), added: false };
    }

    const now = Date.now();
    const tags = [];
    if (entry.lv) tags.push(entry.lv);
    if (tag) tags.push(tag);

    const lean = {
      id: entry.id,
      st: 'new',
      s: 0,
      d: 5.28,
      due: now,
      last: null,
      reps: 0,
      lapses: 0,
      ivl: 0,
      added: now,
      updatedAt: now,
      tags,
      ctxDe: String(contextDe || '').trim().slice(0, 180),
      suspended: false
    };

    // If compound/synthetic entry not stored inside shards, embed lightweight custom descriptor
    if (!lexiconStore.getById(entry.id)) {
      lean.custom = {
        w: entry.w,
        pos: entry.pos || 'noun',
        a: entry.a || '',
        g: entry.g || '',
        pl: entry.pl || '',
        m: entry.m || '',
        ex: entry.ex || '',
        exBn: entry.exBn || ''
      };
    }

    cardsMap.set(lean.id, lean);
    store.clearCardDeleted(lean.id);
    store.idbPutFsrsCard(lean);
    saveFallbackLocal();
    syncHotMeta(now);
    notify();
    return { card: this.hydrateCard(lean), added: true };
  },

  /** Custom or legacy word add (automatically resolves to canonical lemma + noun article if found!) */
  addCard(entryObj) {
    let rawWord = String(entryObj?.word || '').trim();
    if (!rawWord) return { card: null, added: false };

    let explicitArticle = String(entryObj?.article || '').trim().toLowerCase();
    let explicitGender = String(entryObj?.gender || '').trim().toLowerCase();
    const leadMatch = rawWord.match(/^(der|die|das)\s+(.+)$/i);
    if (leadMatch) {
      if (!explicitArticle) explicitArticle = leadMatch[1].toLowerCase();
      rawWord = leadMatch[2].trim();
    }
    if (explicitArticle && !explicitGender) {
      explicitGender = explicitArticle === 'der' ? 'm' : explicitArticle === 'die' ? 'f' : explicitArticle === 'das' ? 'n' : '';
    }

    const res = lexiconStore.resolve(rawWord);
    if (res && !entryObj.forceCustom) {
      // If user explicitly provided article OR capitalized a German noun, prefer the noun sense with article!
      // Conversely, if user typed lowercase without article (or explicit pos='verb'), prefer verb sense (e.g. 'essen' -> v:essen)!
      let chosen = res.primary;
      const wantsVerb = entryObj.pos === 'verb' || entryObj.pos === 'modal';
      const wantsNoun = !wantsVerb && (Boolean(explicitArticle) || /^[A-ZÄÖÜ]/.test(rawWord));
      if (wantsNoun && (chosen.pos !== 'noun' || !chosen.a)) {
        const nounAlt = (res.alternates || []).find((a) => a.pos === 'noun' && a.a);
        if (nounAlt) chosen = nounAlt;
      } else if (!wantsNoun && chosen.pos !== 'verb' && chosen.pos !== 'modal') {
        const verbAlt = (res.alternates || []).find((a) => a.pos === 'verb' || a.pos === 'modal');
        if (verbAlt) chosen = verbAlt;
      }
      return this.addCardFromEntry(chosen, { contextDe: entryObj.exampleDe || '' });
    }

    const id = slugifyCustom(rawWord);
    if (cardsMap.has(id)) {
      const existing = cardsMap.get(id);
      if (explicitArticle && existing.custom && !existing.custom.a) {
        existing.custom = { ...existing.custom, pos: 'noun', a: explicitArticle, g: explicitGender };
        store.idbPutFsrsCard(existing);
        saveFallbackLocal();
      }
      return { card: this.hydrateCard(existing), added: false };
    }
    const now = Date.now();
    const lean = {
      id,
      st: 'new',
      s: 0,
      d: 5.28,
      due: now,
      last: null,
      reps: 0,
      lapses: 0,
      ivl: 0,
      added: now,
      updatedAt: now,
      tags: ['Custom'],
      ctxDe: String(entryObj.exampleDe || '').trim().slice(0, 180),
      suspended: false,
      custom: {
        w: rawWord,
        pos: explicitArticle ? 'noun' : (entryObj.pos === 'verb' || entryObj.pos === 'modal' ? entryObj.pos : 'expr'),
        a: explicitArticle || '',
        g: explicitGender || '',
        pl: entryObj.plural || '',
        m: entryObj.meaningBn || '',
        ex: entryObj.exampleDe || '',
        exBn: entryObj.exampleBn || ''
      }
    };
    cardsMap.set(id, lean);
    store.clearCardDeleted(id);
    store.idbPutFsrsCard(lean);
    saveFallbackLocal();
    syncHotMeta(now);
    notify();
    return { card: this.hydrateCard(lean), added: true };
  },

  /** Enrolls a complete German sentence (A1->B2) into FSRS-5 with deduplicating canonical ID (`s:...`). */
  addSentenceCard({ sentenceDe, meaningBn = '', level = '', sourceApp = '', tags = [] } = {}) {
    const cleanDe = String(sentenceDe || '').replace(/\s+/g, ' ').trim().slice(0, 260);
    const id = makeSentenceId(cleanDe);
    if (!cleanDe || !id) return { card: null, added: false };

    const cleanBn = String(meaningBn || '').replace(/\s+/g, ' ').trim().slice(0, 260);
    if (cardsMap.has(id)) {
      const existing = cardsMap.get(id);
      if (cleanBn && existing.sent && !existing.sent.bn) {
        existing.sent = { ...existing.sent, bn: cleanBn };
        store.idbPutFsrsCard(existing);
        saveFallbackLocal();
      }
      return { card: this.hydrateCard(existing), added: false };
    }

    const now = Date.now();
    const lv = String(level || store.getProfile()?.currentLevel || 'A1').toUpperCase();
    const cleanTags = Array.from(new Set([lv, ...(Array.isArray(tags) ? tags : [])].filter(Boolean)));
    const lean = {
      id,
      kind: 'sentence',
      st: 'new',
      s: 0,
      d: 5.28,
      due: now,
      last: null,
      reps: 0,
      lapses: 0,
      ivl: 0,
      added: now,
      updatedAt: now,
      tags: cleanTags,
      ctxDe: '',
      suspended: false,
      sent: {
        de: cleanDe,
        bn: cleanBn,
        lv,
        src: String(sourceApp || '').trim()
      }
    };

    cardsMap.set(id, lean);
    store.clearCardDeleted(id);
    store.idbPutFsrsCard(lean);
    saveFallbackLocal();
    syncHotMeta(now);
    notify();
    return { card: this.hydrateCard(lean), added: true };
  },

  hasSentence(sentenceDe) {
    const id = makeSentenceId(sentenceDe);
    return Boolean(id && cardsMap.has(id));
  },

  getSentenceCard(sentenceDe) {
    const id = makeSentenceId(sentenceDe);
    const c = id ? cardsMap.get(id) : null;
    return c ? this.hydrateCard(c) : null;
  },

  removeSentence(sentenceDe) {
    const id = makeSentenceId(sentenceDe);
    if (!id) return false;
    return this.removeCardById(id);
  },

  /** Updates custom meaning/example/sentence text, suspend toggle, or resets FSRS progress */
  updateCard(id, patch) {
    const c = cardsMap.get(id);
    if (!c) return null;
    if (patch.suspended !== undefined) c.suspended = Boolean(patch.suspended);
    if (patch.ctxDe !== undefined) c.ctxDe = String(patch.ctxDe || '').trim().slice(0, 180);
    if (Array.isArray(patch.tags)) c.tags = patch.tags.filter(Boolean);
    if (patch.resetProgress) {
      c.st = 'new';
      c.s = 0;
      c.d = 5.28;
      c.reps = 0;
      c.lapses = 0;
      c.ivl = 0;
      c.last = null;
      c.due = Date.now();
    }
    if (c.kind === 'sentence' || String(c.id || '').startsWith('s:')) {
      const nextSent = { ...(c.sent || {}) };
      if (patch.sentenceDe !== undefined) {
        const cleanDe = String(patch.sentenceDe || '').replace(/\s+/g, ' ').trim().slice(0, 260);
        if (cleanDe) nextSent.de = cleanDe;
      }
      if (patch.meaningBn !== undefined) {
        nextSent.bn = String(patch.meaningBn || '').replace(/\s+/g, ' ').trim().slice(0, 260);
      }
      if (patch.level !== undefined && patch.level) {
        nextSent.lv = String(patch.level).toUpperCase();
      }
      c.sent = nextSent;
    } else if (c.custom) {
      const nextCustom = { ...c.custom };
      if (patch.meaningBn !== undefined) nextCustom.m = String(patch.meaningBn || '').trim();
      if (patch.article !== undefined) {
        const a = String(patch.article || '').trim().toLowerCase();
        nextCustom.a = ['der', 'die', 'das'].includes(a) ? a : '';
        nextCustom.g = nextCustom.a === 'der' ? 'm' : nextCustom.a === 'die' ? 'f' : nextCustom.a === 'das' ? 'n' : '';
        nextCustom.pos = nextCustom.a ? 'noun' : (nextCustom.pos === 'noun' ? 'expr' : nextCustom.pos);
      }
      c.custom = nextCustom;
    }
    c.updatedAt = Date.now();
    store.idbPutFsrsCard(c);
    saveFallbackLocal();
    saveRevlogFallbackLocal();
    syncHotMeta();
    notify();
    return this.hydrateCard(c);
  },

  removeCardById(id) {
    if (!id || !cardsMap.has(id)) return false;
    cardsMap.delete(id);
    store.recordCardDeleted(id, Date.now());
    store.idbDeleteFsrsCard(id);
    saveFallbackLocal();
    saveRevlogFallbackLocal();
    syncHotMeta();
    notify();
    return true;
  },

  removeCard(wordOrId) {
    if (cardsMap.has(wordOrId)) return this.removeCardById(wordOrId);
    const hit = this.getCard(wordOrId);
    if (hit) return this.removeCardById(hit.id);
    return false;
  },

  previewRatings(card, now = Date.now()) {
    const { desiredRetention, buttonIntervals } = this.getSettings();
    const labels = { 1: 'আবার', 2: 'কঠিন', 3: 'ভালো', 4: 'সহজ' };
    return [1, 2, 3, 4].map((r) => {
      const next = computeNextFSRS5(card, r, { now, desiredRetention, buttonIntervals, enableFuzz: false });
      return {
        rating: r,
        label: labels[r],
        intervalText: formatIntervalBn(next.intervalMs),
        intervalMs: next.intervalMs
      };
    });
  },

  async reviewCard(idOrWord, rating, { mode = 'buchstabieren', msSpent = 0, now = Date.now() } = {}) {
    const lean = cardsMap.get(idOrWord) || (this.getCard(idOrWord) ? cardsMap.get(this.getCard(idOrWord).id) : null);
    if (!lean) return null;

    const meta = getMeta();
    const prevSnapshot = JSON.parse(JSON.stringify(lean));
    const prevToday = { ...meta.today };
    const wasNew = lean.st === 'new';

    const next = computeNextFSRS5(lean, rating, {
      now,
      desiredRetention: meta.desiredRetention,
      buttonIntervals: sanitizeButtonIntervals(meta.buttonIntervals),
      enableFuzz: true
    });

    const updated = {
      ...lean,
      st: next.st,
      s: next.s,
      d: next.d,
      ivl: next.ivl,
      due: next.due,
      last: next.last,
      updatedAt: now,
      reps: next.reps,
      lapses: next.lapses
    };
    cardsMap.set(updated.id, updated);

    // Update daily stats
    meta.totalReviewed = (meta.totalReviewed || 0) + 1;
    meta.today.reviewed = (meta.today.reviewed || 0) + 1;
    if (wasNew) meta.today.newStudied = (meta.today.newStudied || 0) + 1;
    if (rating === 1) meta.today.again = (meta.today.again || 0) + 1;
    else if (rating === 2) meta.today.hard = (meta.today.hard || 0) + 1;
    else if (rating === 3) meta.today.good = (meta.today.good || 0) + 1;
    else meta.today.easy = (meta.today.easy || 0) + 1;

    // Append immutable revlog entry to IndexedDB
    const logItem = {
      cardId: updated.id,
      ts: now,
      r: rating,
      mode,
      prevS: prevSnapshot.s,
      newS: updated.s,
      prevD: prevSnapshot.d,
      newD: updated.d,
      elapsed: next.elapsedDays,
      ivl: updated.ivl,
      ms: Math.min(120000, Math.max(0, Math.round(msSpent)))
    };

    store.idbPutFsrsCard(updated);
    saveFallbackLocal();
    const seq = await store.idbAppendFsrsRevlog(logItem);
    const logWithSeq = seq != null ? { ...logItem, seq } : logItem;
    revlogCache.push(logWithSeq);
    saveRevlogFallbackLocal();

    // Push Undo snapshot (max 10)
    undoStack.push({ prevCard: prevSnapshot, prevToday, revlogSeq: seq });
    if (undoStack.length > 10) undoStack.shift();

    store.recordStudyActivity();
    syncHotMeta(now);
    notify();
    return this.hydrateCard(updated);
  },

  /** Anki-style Bury / Skip Today: hides card until tomorrow with ZERO FSRS penalty + 1-tap Undo! */
  buryCard(id, now = Date.now()) {
    const lean = cardsMap.get(id);
    if (!lean) return null;
    const prevSnapshot = JSON.parse(JSON.stringify(lean));
    const updated = { ...lean, buriedUntil: nextMidnightTs(now) };
    cardsMap.set(updated.id, updated);
    store.idbPutFsrsCard(updated);
    saveFallbackLocal();

    undoStack.push({ type: 'bury', prevCard: prevSnapshot });
    if (undoStack.length > 10) undoStack.shift();

    syncHotMeta(now);
    notify();
    return this.hydrateCard(updated);
  },

  /** Unburies all cards skipped earlier today so learner can practice them anytime */
  unburyAllToday(now = Date.now()) {
    let restored = 0;
    const changed = [];
    for (const c of cardsMap.values()) {
      if (Number(c.buriedUntil || 0) > now) {
        const next = { ...c, buriedUntil: 0 };
        cardsMap.set(next.id, next);
        changed.push(next);
        restored += 1;
      }
    }
    if (restored > 0) {
      store.idbBulkPutFsrsCards(changed);
      saveFallbackLocal();
      syncHotMeta(now);
      notify();
    }
    return restored;
  },

  canUndo() {
    return undoStack.length > 0;
  },

  async undoLastReview() {
    const snap = undoStack.pop();
    if (!snap) return null;

    if (snap.type === 'bury') {
      cardsMap.set(snap.prevCard.id, snap.prevCard);
      await store.idbPutFsrsCard(snap.prevCard);
      saveFallbackLocal();
      syncHotMeta();
      notify();
      return { restoredId: snap.prevCard.id, type: 'bury', card: this.hydrateCard(snap.prevCard) };
    }

    cardsMap.set(snap.prevCard.id, snap.prevCard);
    const meta = getMeta();
    meta.totalReviewed = Math.max(0, (meta.totalReviewed || 1) - 1);
    meta.today = { ...snap.prevToday };

    await store.idbPutFsrsCard(snap.prevCard);
    if (snap.revlogSeq != null) {
      await store.idbDeleteFsrsRevlog(snap.revlogSeq);
      revlogCache = revlogCache.filter((x) => x.seq !== snap.revlogSeq);
    } else {
      revlogCache.pop();
    }

    saveFallbackLocal();
    saveRevlogFallbackLocal();
    syncHotMeta();
    notify();
    return { restoredId: snap.prevCard.id, type: 'review', card: this.hydrateCard(snap.prevCard) };
  },

  /** Computes 30-day True Retention % & 7-day Upcoming Workload Forecast from IndexedDB revlog */
  getAnalytics(now = Date.now()) {
    const cutoff30 = now - 30 * DAY_MS;
    const recent = revlogCache.filter((x) => (x.ts || 0) >= cutoff30);
    const total30 = recent.length;
    const passed30 = recent.filter((x) => x.r >= 2).length;
    const retentionPct = total30 > 0 ? Math.round((passed30 / total30) * 100) : null;

    // 7-day forecast buckets: today, +1d .. +6d
    const startOfToday = new Date(now);
    startOfToday.setHours(0, 0, 0, 0);
    const baseMs = startOfToday.getTime();
    const labels = ['আজ', 'কাল', '+২ দি.', '+৩ দি.', '+৪ দি.', '+৫ দি.', '+৬ দি.'];
    const forecast = labels.map((label, i) => ({ dayOffset: i, label, count: 0 }));

    for (const c of cardsMap.values()) {
      if (c.suspended) continue;
      const due = Number(c.due || 0);
      if (due <= baseMs + DAY_MS) {
        forecast[0].count++;
      } else {
        const diffDays = Math.floor((due - baseMs) / DAY_MS);
        if (diffDays >= 1 && diffDays < 7) forecast[diffDays].count++;
      }
    }

    return {
      total30,
      passed30,
      retentionPct,
      forecast
    };
  },

  /** Cross-app hook: enrolls a missed German word as its canonical lemma */
  enrollMistake(rawWord, { contextDe = '', tag = '', autoAdd = null } = {}) {
    const shouldAdd = autoAdd === null ? this.getSettings().autoEnrollMistakes : Boolean(autoAdd);
    if (!shouldAdd) return null;
    const res = lexiconStore.resolve(rawWord, { clause: contextDe });
    if (!res) return null;
    return this.addCardFromEntry(res.primary, { contextDe, tag });
  },

  subscribe(fn) {
    fsrsListeners.add(fn);
    return () => fsrsListeners.delete(fn);
  }
};
exports.fsrs = fsrs;
exports.computeNextFSRS = computeNextFSRS;
exports.migrateLegacyCardsMap = migrateLegacyCardsMap;
});
__def("sync-merge", function(exports, __req) {
/**
 * ESATI BD Deutsch A1–B2 — Pure Zero-Data-Loss Cloud Sync Merge Engine
 * (Ported & extended from ShieldPlatform Advance src/core/sync-merge.js)
 *
 * Deterministic, stateless multi-device conflict resolver for offline-first PWA sync:
 *   - Guarantees Anki FSRS-5 cards, delete tombstones, revlog, controllable 4-button intervals,
 *     and A1–B2 course progress (seen, best scores, completed steps, exam scores)
 *     from multiple devices NEVER overwrite or erase each other!
 */

function computeLevelFromXP(xp) {
  return Math.max(1, Math.floor(Math.sqrt((Math.max(0, Number(xp) || 0) / 75) + 1)));
}

function isPlainObject(v) {
  return Boolean(v && typeof v === 'object' && !Array.isArray(v));
}

function structuredCloneSafe(val) {
  if (val === undefined || val === null) return val;
  return JSON.parse(JSON.stringify(val));
}

function unionPrimitiveArrays(a, b) {
  const seen = new Set();
  const out = [];
  for (const item of [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]) {
    const key = typeof item === 'object' ? JSON.stringify(item) : `${typeof item}:${String(item)}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(item);
    }
  }
  return out;
}

function mergeAppObjects(localObj, remoteObj) {
  if (!isPlainObject(localObj)) return isPlainObject(remoteObj) ? structuredCloneSafe(remoteObj) : {};
  if (!isPlainObject(remoteObj)) return structuredCloneSafe(localObj);

  const lUpd = Number(localObj.updatedAt) || 0;
  const rUpd = Number(remoteObj.updatedAt) || 0;
  const preferRemote = rUpd > lUpd;
  const keys = new Set([...Object.keys(localObj), ...Object.keys(remoteObj)]);
  const out = {};

  for (const k of keys) {
    const lv = localObj[k];
    const rv = remoteObj[k];
    if (lv === undefined) { out[k] = structuredCloneSafe(rv); continue; }
    if (rv === undefined) { out[k] = structuredCloneSafe(lv); continue; }

    if (k === 'updatedAt') {
      out[k] = Math.max(Number(lv) || 0, Number(rv) || 0);
    } else if (Array.isArray(lv) && Array.isArray(rv)) {
      out[k] = unionPrimitiveArrays(lv, rv);
    } else if (isPlainObject(lv) && isPlainObject(rv)) {
      out[k] = mergeAppObjects(lv, rv);
    } else if (typeof lv === 'boolean' && typeof rv === 'boolean') {
      if (/done|complete|pass|unlock|master|read|seen|checked/i.test(k)) {
        out[k] = lv || rv;
      } else {
        out[k] = preferRemote ? rv : lv;
      }
    } else if (typeof lv === 'number' && typeof rv === 'number') {
      if (/score|best|xp|count|streak|total|correct|max|attempt|done|completed/i.test(k)) {
        out[k] = Math.max(lv, rv);
      } else {
        out[k] = preferRemote ? rv : lv;
      }
    } else {
      out[k] = preferRemote ? rv : lv;
    }
  }
  return out;
}

function mergeAppsMap(localApps = {}, remoteApps = {}) {
  const keys = new Set([...Object.keys(localApps || {}), ...Object.keys(remoteApps || {})]);
  const out = {};
  for (const appId of keys) {
    out[appId] = mergeAppObjects(localApps?.[appId], remoteApps?.[appId]);
  }
  return out;
}

/** Monotonically merges ESATI BD A1–B2 per-level progress ({ seen, best, steps, exam }) */
function mergeCourseLevelProgress(localProg, remoteProg) {
  const l = isPlainObject(localProg) ? localProg : {};
  const r = isPlainObject(remoteProg) ? remoteProg : {};

  const seen = { ...(isPlainObject(r.seen) ? r.seen : {}), ...(isPlainObject(l.seen) ? l.seen : {}) };
  for (const k of Object.keys(seen)) {
    seen[k] = Boolean(l.seen?.[k] || r.seen?.[k]);
  }

  const best = {};
  const bestKeys = new Set([
    ...Object.keys(isPlainObject(l.best) ? l.best : {}),
    ...Object.keys(isPlainObject(r.best) ? r.best : {})
  ]);
  for (const k of bestKeys) {
    const lv = typeof l.best?.[k] === 'number' ? l.best[k] : -1;
    const rv = typeof r.best?.[k] === 'number' ? r.best[k] : -1;
    const mx = Math.max(lv, rv);
    if (mx >= 0) best[k] = mx;
  }

  const steps = {};
  const stepMods = new Set([
    ...Object.keys(isPlainObject(l.steps) ? l.steps : {}),
    ...Object.keys(isPlainObject(r.steps) ? r.steps : {})
  ]);
  for (const mod of stepMods) {
    const ls = isPlainObject(l.steps?.[mod]) ? l.steps[mod] : {};
    const rs = isPlainObject(r.steps?.[mod]) ? r.steps[mod] : {};
    const mergedSteps = {};
    for (const sk of new Set([...Object.keys(ls), ...Object.keys(rs)])) {
      if (ls[sk] || rs[sk]) mergedSteps[sk] = 1;
    }
    steps[mod] = mergedSteps;
  }

  const lExam = typeof l.exam === 'number' ? l.exam : null;
  const rExam = typeof r.exam === 'number' ? r.exam : null;
  let exam = null;
  if (lExam !== null && rExam !== null) exam = Math.max(lExam, rExam);
  else exam = lExam !== null ? lExam : rExam;

  const lt = isPlainObject(l.trainer) ? l.trainer : {};
  const rt = isPlainObject(r.trainer) ? r.trainer : {};
  const mergeMaxNumMap = (a, b) => {
    const out = {};
    const ks = new Set([...Object.keys(isPlainObject(a) ? a : {}), ...Object.keys(isPlainObject(b) ? b : {})]);
    for (const k of ks) {
      const av = typeof a?.[k] === 'number' ? a[k] : -1;
      const bv = typeof b?.[k] === 'number' ? b[k] : -1;
      const mx = Math.max(av, bv);
      if (mx >= 0) out[k] = mx;
    }
    return out;
  };
  const mergedSchreiben = {};
  const sKeys = new Set([...Object.keys(isPlainObject(lt.schreiben) ? lt.schreiben : {}), ...Object.keys(isPlainObject(rt.schreiben) ? rt.schreiben : {})]);
  for (const k of sKeys) {
    const ls = lt.schreiben?.[k];
    const rs = rt.schreiben?.[k];
    if (ls && rs) {
      mergedSchreiben[k] = (Number(rs.updatedAt) || 0) > (Number(ls.updatedAt) || 0) ? structuredCloneSafe(rs) : structuredCloneSafe(ls);
    } else if (ls || rs) {
      mergedSchreiben[k] = structuredCloneSafe(ls || rs);
    }
  }
  const lm = isPlainObject(lt.mock) ? lt.mock : {};
  const rm = isPlainObject(rt.mock) ? rt.mock : {};
  const mergedMock = { ...((Number(rm.updatedAt) || 0) > (Number(lm.updatedAt) || 0) ? rm : lm) };
  if (typeof lm.bestPct === 'number' || typeof rm.bestPct === 'number') {
    mergedMock.bestPct = Math.max(typeof lm.bestPct === 'number' ? lm.bestPct : 0, typeof rm.bestPct === 'number' ? rm.bestPct : 0);
  }
  const trainer = {
    lesen: mergeMaxNumMap(lt.lesen, rt.lesen),
    hoeren: mergeMaxNumMap(lt.hoeren, rt.hoeren),
    schreiben: mergedSchreiben,
    mock: mergedMock
  };

  return { seen, best, steps, exam, trainer };
}

function mergeEsatiCourses(localCourses = {}, remoteCourses = {}) {
  const keys = new Set([...Object.keys(localCourses || {}), ...Object.keys(remoteCourses || {})]);
  const out = {};
  for (const k of keys) {
    out[k] = mergeCourseLevelProgress(localCourses?.[k], remoteCourses?.[k]);
  }
  return out;
}

function mergeGamification(localG = {}, remoteG = {}) {
  const totalXP = Math.max(Number(localG.totalXP) || 0, Number(remoteG.totalXP) || 0);
  const awardedIds = unionPrimitiveArrays(localG.awardedIds, remoteG.awardedIds).slice(-4000);
  const lDate = String(localG.lastStudyDate || '');
  const rDate = String(remoteG.lastStudyDate || '');

  let lastStudyDate = null;
  let streakDays = 0;
  if (lDate && rDate) {
    if (lDate === rDate) {
      lastStudyDate = lDate;
      streakDays = Math.max(Number(localG.streakDays) || 0, Number(remoteG.streakDays) || 0);
    } else if (rDate > lDate) {
      lastStudyDate = rDate;
      streakDays = Number(remoteG.streakDays) || 0;
    } else {
      lastStudyDate = lDate;
      streakDays = Number(localG.streakDays) || 0;
    }
  } else if (rDate) {
    lastStudyDate = rDate;
    streakDays = Number(remoteG.streakDays) || 0;
  } else if (lDate) {
    lastStudyDate = lDate;
    streakDays = Number(localG.streakDays) || 0;
  }

  return {
    totalXP,
    level: computeLevelFromXP(totalXP),
    streakDays,
    lastStudyDate,
    awardedIds
  };
}

function cardFreshnessTs(card) {
  if (!card || typeof card !== 'object') return 0;
  return Math.max(
    Number(card.updatedAt) || 0,
    Number(card.last) || 0,
    Number(card.added) || 0
  );
}

function mergeFsrsCards(localCards = [], remoteCards = [], localTombstones = {}, remoteTombstones = {}) {
  const tombstones = {};
  const allTKeys = new Set([...Object.keys(localTombstones || {}), ...Object.keys(remoteTombstones || {})]);
  for (const id of allTKeys) {
    const ts = Math.max(Number(localTombstones?.[id]) || 0, Number(remoteTombstones?.[id]) || 0);
    if (ts > 0) tombstones[id] = ts;
  }

  const localMap = new Map();
  for (const c of (localCards || [])) {
    if (c && c.id) localMap.set(c.id, c);
  }
  const remoteMap = new Map();
  for (const c of (remoteCards || [])) {
    if (c && c.id) remoteMap.set(c.id, c);
  }

  const allIds = new Set([...localMap.keys(), ...remoteMap.keys()]);
  const merged = [];

  for (const id of allIds) {
    const lc = localMap.get(id) || null;
    const rc = remoteMap.get(id) || null;
    const delTs = tombstones[id] || 0;

    let winner = null;
    if (lc && rc) {
      const lt = cardFreshnessTs(lc);
      const rt = cardFreshnessTs(rc);
      if (rt > lt) winner = rc;
      else if (lt > rt) winner = lc;
      else winner = (Number(rc.reps) || 0) > (Number(lc.reps) || 0) ? rc : lc;
    } else {
      winner = lc || rc;
    }

    if (!winner) continue;
    const winTs = cardFreshnessTs(winner);
    if (delTs > 0 && delTs >= winTs) continue;
    if (delTs > 0 && winTs > delTs) delete tombstones[id];
    merged.push(structuredCloneSafe(winner));
  }

  const tEntries = Object.entries(tombstones).sort((a, b) => b[1] - a[1]).slice(0, 2000);
  return {
    cards: merged,
    tombstones: Object.fromEntries(tEntries)
  };
}

function mergeFsrsRevlog(localLog = [], remoteLog = []) {
  const seen = new Map();
  for (const e of [...(localLog || []), ...(remoteLog || [])]) {
    if (!e || !e.cardId || !e.ts) continue;
    const key = `${e.cardId}|${Number(e.ts)}|${Number(e.r) || 0}`;
    if (!seen.has(key)) {
      const clean = { ...e };
      delete clean.seq;
      seen.set(key, clean);
    }
  }
  return Array.from(seen.values()).sort((a, b) => (Number(a.ts) || 0) - (Number(b.ts) || 0));
}

function mergeFsrsMeta(localMeta = {}, remoteMeta = {}, mergedCards = [], preferRemote = false) {
  const base = preferRemote ? { ...localMeta, ...remoteMeta } : { ...remoteMeta, ...localMeta };
  const lDate = String(localMeta?.today?.date || '');
  const rDate = String(remoteMeta?.today?.date || '');
  let today = base.today || { date: '', reviewed: 0, newStudied: 0, again: 0, hard: 0, good: 0, easy: 0 };

  if (lDate && lDate === rDate) {
    today = {
      date: lDate,
      reviewed: Math.max(Number(localMeta.today?.reviewed) || 0, Number(remoteMeta.today?.reviewed) || 0),
      newStudied: Math.max(Number(localMeta.today?.newStudied) || 0, Number(remoteMeta.today?.newStudied) || 0),
      again: Math.max(Number(localMeta.today?.again) || 0, Number(remoteMeta.today?.again) || 0),
      hard: Math.max(Number(localMeta.today?.hard) || 0, Number(remoteMeta.today?.hard) || 0),
      good: Math.max(Number(localMeta.today?.good) || 0, Number(remoteMeta.today?.good) || 0),
      easy: Math.max(Number(localMeta.today?.easy) || 0, Number(remoteMeta.today?.easy) || 0)
    };
  } else if (rDate > lDate) {
    today = { ...remoteMeta.today };
  } else if (lDate) {
    today = { ...localMeta.today };
  }

  return {
    ...base,
    migratedV2: true,
    totalReviewed: Math.max(Number(localMeta?.totalReviewed) || 0, Number(remoteMeta?.totalReviewed) || 0),
    totalCards: mergedCards.length,
    today
  };
}

/**
 * Master Zero-Data-Loss Merge: combines local device snapshot + remote Private Gist snapshot.
 */
function mergeSyncPayloads(local, remote, user = null) {
  const lState = local?.state || {};
  const rState = remote?.state || null;

  const { cards, tombstones } = mergeFsrsCards(
    local?.cards || [],
    remote?.cards || [],
    local?.tombstones || lState.cloudMeta?.deletedCards || {},
    remote?.tombstones || rState?.cloudMeta?.deletedCards || {}
  );
  const revlog = mergeFsrsRevlog(local?.revlog || [], remote?.revlog || []);
  const courseProgress = mergeEsatiCourses(local?.courseProgress || {}, remote?.courseProgress || {});

  if (!rState) {
    const outState = structuredCloneSafe(lState);
    if (user?.name && (!outState.profile?.displayName || outState.profile.displayName === 'Learner')) {
      outState.profile = { ...(outState.profile || {}), displayName: String(user.name).slice(0, 40) };
    }
    outState.cloudMeta = { ...(outState.cloudMeta || {}), deletedCards: tombstones };
    return { state: outState, cards, tombstones, revlog, courseProgress, changedLocal: false };
  }

  const lUpd = Number(local?.updatedAt || lState.cloudMeta?.localUpdatedAt) || 0;
  const rUpd = Number(remote?.updatedAt || rState.cloudMeta?.localUpdatedAt) || 0;
  const preferRemote = rUpd > lUpd;

  const baseProfile = preferRemote
    ? { ...(lState.profile || {}), ...(rState.profile || {}) }
    : { ...(rState.profile || {}), ...(lState.profile || {}) };
  if (user?.name && (!baseProfile.displayName || baseProfile.displayName === 'Learner')) {
    baseProfile.displayName = String(user.name).slice(0, 40);
  }

  const mergedState = {
    schemaVersion: Math.max(Number(lState.schemaVersion) || 1, Number(rState.schemaVersion) || 1),
    profile: baseProfile,
    gamification: mergeGamification(lState.gamification, rState.gamification),
    lastVisitedApp: (preferRemote ? rState.lastVisitedApp : lState.lastVisitedApp) || lState.lastVisitedApp || rState.lastVisitedApp || null,
    fsrs: {
      cards: {},
      totalReviewed: Math.max(Number(lState.fsrs?.totalReviewed) || 0, Number(rState.fsrs?.totalReviewed) || 0)
    },
    fsrsMeta: mergeFsrsMeta(lState.fsrsMeta, rState.fsrsMeta, cards, preferRemote),
    pomodoro: null,
    apps: mergeAppsMap(lState.apps, rState.apps),
    cloudMeta: {
      ...(lState.cloudMeta || {}),
      deletedCards: tombstones,
      localUpdatedAt: Math.max(lUpd, rUpd)
    }
  };

  return {
    state: mergedState,
    cards,
    tombstones,
    revlog,
    courseProgress,
    changedLocal: true
  };
}
exports.computeLevelFromXP = computeLevelFromXP;
exports.mergeAppObjects = mergeAppObjects;
exports.mergeAppsMap = mergeAppsMap;
exports.mergeCourseLevelProgress = mergeCourseLevelProgress;
exports.mergeEsatiCourses = mergeEsatiCourses;
exports.mergeGamification = mergeGamification;
exports.cardFreshnessTs = cardFreshnessTs;
exports.mergeFsrsCards = mergeFsrsCards;
exports.mergeFsrsRevlog = mergeFsrsRevlog;
exports.mergeFsrsMeta = mergeFsrsMeta;
exports.mergeSyncPayloads = mergeSyncPayloads;
});
__def("github-sync", function(exports, __req) {
/**
 * ESATI BD Deutsch A1–B2 — Private GitHub Gist Zero-Data-Loss Cloud Sync Engine
 * (assets/wi-fsrs/github-sync.js)
 *
 * Syncs ALL Anki FSRS-5 cards, delete tombstones, review history, controllable 4-button
 * time settings, and A1–B2 course progress privately to a Secret GitHub Gist (`public: false`)
 * owned by the user's GitHub ID — ZERO Cloudflare, ZERO Supabase, ZERO hardcoded secrets!
 */
const { store } = __req("store");
const { fsrs } = __req("fsrs");
const { ui, esc } = __req("ui");
const { icon } = __req("icons");
const { audio } = __req("audio");
const { mergeSyncPayloads } = __req("sync-merge");

const AUTH_STORAGE_KEY = 'esa_gh_sync_auth_v1';
const GIST_FILENAME = 'deutsch-a1-b2-sync.json';
const GIST_DESCRIPTION = 'ESATI BD Deutsch A1-B2 — Anki FSRS & Progress Cloud Sync (Private)';
const TOKEN_CREATE_URL = 'https://github.com/settings/tokens/new?scopes=gist&description=Deutsch-A1-B2-Anki-FSRS-Sync';
const COURSE_STORAGE_KEYS = [
  'esa-deutsch-a1-bn-v1',
  'esa-deutsch-a2-v1',
  'esa-deutsch-b1-v1',
  'esa-deutsch-b2-v1'
];

const listeners = new Set();
let initialized = false;
let applyingRemote = false;
let persistingMeta = false;
let dirtyWhileSyncing = false;
let syncInFlight = null;
let debounceTimer = null;
let reconnectTimer = null;
let retryTimer = null;
let retryCount = 0;
let lastPullAt = 0;
const RETRY_DELAYS_MS = [5000, 15000, 30000];

let auth = loadAuth();
let syncState = {
  connected: Boolean(auth?.token && auth?.user?.login),
  user: auth?.user || null,
  gistId: auth?.gistId || '',
  gistUrl: auth?.gistUrl || '',
  status: Boolean(auth?.token) ? 'idle' : 'disconnected', // 'disconnected' | 'idle' | 'syncing' | 'synced' | 'offline' | 'error'
  lastSyncedAt: Number(store.getState()?.cloudMeta?.lastSyncedAt) || 0,
  revision: Number(store.getState()?.cloudMeta?.revision) || 0,
  pendingChanges: Boolean(store.getState()?.cloudMeta?.pendingChanges),
  errorMsg: ''
};

function loadAuth() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (p && typeof p.token === 'string' && p.token.trim().length >= 10) return p;
    return null;
  } catch {
    return null;
  }
}

function saveAuth(next) {
  auth = next || null;
  try {
    if (auth) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
    else localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch { /* ignore content:// storage restriction */ }
}

function emit() {
  const snap = githubSync.getState();
  for (const fn of listeners) {
    try { fn(snap); } catch { /* ignore */ }
  }
}

function isOnline() {
  return typeof navigator === 'undefined' ? true : navigator.onLine !== false;
}

function getDeviceLabel() {
  try {
    const ua = navigator.userAgent || '';
    if (/Android/i.test(ua)) return 'Android Phone';
    if (/iPhone|iPad/i.test(ua)) return 'iOS Device';
    return 'Desktop Browser';
  } catch {
    return 'Web Device';
  }
}

function readAllCourseProgress() {
  const out = {};
  for (const k of COURSE_STORAGE_KEYS) {
    try {
      const raw = localStorage.getItem(k);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          out[k] = {
            seen: parsed.seen || {},
            best: parsed.best || {},
            steps: parsed.steps || {},
            exam: typeof parsed.exam === 'number' ? parsed.exam : null,
            trainer: (parsed.trainer && typeof parsed.trainer === 'object') ? parsed.trainer : {}
          };
        }
      }
    } catch { /* ignore */ }
  }
  return out;
}

function writeAllCourseProgress(mergedMap) {
  if (!mergedMap || typeof mergedMap !== 'object') return;
  for (const k of COURSE_STORAGE_KEYS) {
    if (!mergedMap[k]) continue;
    try {
      const existingRaw = localStorage.getItem(k);
      const existing = existingRaw ? JSON.parse(existingRaw) : {};
      const next = { ...existing, ...mergedMap[k] };
      localStorage.setItem(k, JSON.stringify(next));
    } catch { /* ignore */ }
  }
  try {
    window.dispatchEvent(new CustomEvent('esa:course-progress-synced', { detail: mergedMap }));
  } catch { /* ignore */ }
}

async function ghFetch(url, token, opts = {}) {
  const headers = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': '2022-11-28',
    ...(opts.headers || {})
  };
  if (opts.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  const resp = await fetch(url, {
    ...opts,
    headers,
    cache: 'no-store'
  });
  let data = null;
  const ct = resp.headers.get('content-type') || '';
  if (ct.includes('application/json')) {
    data = await resp.json().catch(() => null);
  }
  return { ok: resp.ok, status: resp.status, data };
}

async function findExistingSyncGist(token) {
  // Check cached gistId first if we have one
  if (auth?.gistId) {
    const check = await ghFetch(`https://api.github.com/gists/${encodeURIComponent(auth.gistId)}`, token);
    if (check.ok && check.data?.id && check.data?.files?.[GIST_FILENAME]) {
      return check.data;
    }
  }

  // Otherwise scan the user's gists (newest 100) to auto-discover existing private sync gist on any new phone!
  const list = await ghFetch('https://api.github.com/gists?per_page=100', token);
  if (!list.ok || !Array.isArray(list.data)) return null;
  const match = list.data.find((g) => g?.files && Boolean(g.files[GIST_FILENAME]));
  if (!match) return null;

  // Fetch full gist object so we get `content`
  const full = await ghFetch(`https://api.github.com/gists/${encodeURIComponent(match.id)}`, token);
  return full.ok ? full.data : null;
}

async function parseRemotePayloadFromGist(gistObj, token) {
  const file = gistObj?.files?.[GIST_FILENAME];
  if (!file) return null;
  let text = file.content || '';
  if (file.truncated && file.raw_url) {
    const r = await fetch(file.raw_url, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store'
    });
    if (r.ok) text = await r.text();
  }
  if (!text || !text.trim()) return null;
  try {
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

async function collectLocalSnapshot() {
  const st = store.getState();
  let cards = await store.idbGetAllFsrsCards();
  let revlog = await store.idbGetAllFsrsRevlog();
  // Fallback to live in-memory FSRS cards if IDB is unavailable (e.g., restricted origin)
  if (!cards.length && fsrs.getAllCards().length > 0) {
    try {
      const fbRaw = localStorage.getItem('esa_v2_fsrs_fallback');
      if (fbRaw) {
        const fb = JSON.parse(fbRaw);
        if (Array.isArray(fb) && fb.length) cards = fb;
      }
    } catch { /* ignore */ }
  }
  if (!revlog.length) {
    try {
      const rfb = localStorage.getItem('esa_v2_fsrs_revlog_fallback');
      if (rfb) {
        const arr = JSON.parse(rfb);
        if (Array.isArray(arr) && arr.length) revlog = arr;
      }
    } catch { /* ignore */ }
  }
  return {
    schemaVersion: 2,
    platform: 'ESATI BD Deutsch A1-B2',
    state: st,
    cards,
    tombstones: st.cloudMeta?.deletedCards || {},
    revlog,
    courseProgress: readAllCourseProgress(),
    updatedAt: Number(st.cloudMeta?.localUpdatedAt) || Date.now(),
    deviceLabel: getDeviceLabel()
  };
}

function scheduleRetry() {
  if (!syncState.connected || !syncState.pendingChanges || !isOnline()) return;
  clearTimeout(retryTimer);
  const delay = RETRY_DELAYS_MS[Math.min(retryCount, RETRY_DELAYS_MS.length - 1)];
  retryCount += 1;
  retryTimer = setTimeout(() => {
    if (syncState.connected && syncState.pendingChanges && isOnline() && !syncInFlight) {
      githubSync.syncNow({ silent: false, fromReconnect: true }).catch(() => {});
    }
  }, delay);
}

function markLocalDirty() {
  if (applyingRemote || persistingMeta) return;
  const st = store.getState();
  const now = Date.now();
  if (!st.cloudMeta || typeof st.cloudMeta !== 'object') {
    st.cloudMeta = { deletedCards: {}, lastSyncedAt: 0, revision: 0, localUpdatedAt: now, pendingChanges: true };
  } else {
    st.cloudMeta.localUpdatedAt = now;
    st.cloudMeta.pendingChanges = true;
  }
  syncState.pendingChanges = true;
  if (syncInFlight) dirtyWhileSyncing = true;
  if (syncState.connected && !isOnline()) {
    syncState.status = 'offline';
  }

  // Persist pendingChanges + localUpdatedAt immediately so closing browser while offline NEVER loses the queue!
  persistingMeta = true;
  try {
    store.updateProfile({});
  } finally {
    persistingMeta = false;
  }

  if (!syncState.connected) return;
  emit();

  clearTimeout(debounceTimer);
  if (!isOnline()) return;
  debounceTimer = setTimeout(() => {
    if (isOnline() && syncState.connected) {
      githubSync.syncNow({ silent: true }).catch(() => {});
    }
  }, 4200);
}

function formatSyncTimeBn(ts) {
  if (!ts) return 'এখনো সিঙ্ক হয়নি';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'এইমাত্র সিঙ্ক হয়েছে';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} মি. আগে`;
  try {
    return new Date(ts).toLocaleString('bn-BD', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' });
  } catch {
    return new Date(ts).toLocaleTimeString();
  }
}

const githubSync = {
  getState() {
    return { ...syncState };
  },

  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  init() {
    if (initialized) return;
    initialized = true;

    // Ask browser for Persistent Storage so Android Chrome won't evict offline practice/Anki data
    try {
      if (typeof navigator !== 'undefined' && navigator.storage && typeof navigator.storage.persist === 'function') {
        navigator.storage.persist().catch(() => {});
      }
    } catch { /* ignore */ }

    store.subscribe(() => markLocalDirty());
    fsrs.subscribe(() => markLocalDirty());

    const flushOnResume = (delayMs = 0) => {
      if (!syncState.connected || !isOnline()) return;
      const hadPending = Boolean(syncState.pendingChanges || syncState.status === 'offline' || syncState.status === 'error');
      const stale = Date.now() - lastPullAt > 90000;
      if (!hadPending && !stale) return;
      clearTimeout(reconnectTimer);
      reconnectTimer = setTimeout(() => {
        if (syncState.connected && isOnline() && !syncInFlight) {
          this.syncNow({ silent: !hadPending, fromReconnect: hadPending }).catch(() => {});
        }
      }, delayMs);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('esa:course-progress-saved', () => markLocalDirty());
      window.addEventListener('online', () => {
        retryCount = 0;
        clearTimeout(retryTimer);
        if (syncState.connected) {
          // Wait 1200ms so Android Wi-Fi/4G DNS & TLS stack finishes waking up cleanly
          flushOnResume(1200);
        }
      });
      window.addEventListener('offline', () => {
        clearTimeout(debounceTimer);
        clearTimeout(reconnectTimer);
        clearTimeout(retryTimer);
        if (syncState.connected) {
          syncState.status = 'offline';
          emit();
        }
      });
      window.addEventListener('focus', () => flushOnResume(350));
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) flushOnResume(350);
      });
    }

    // Lightweight 25s watchdog: auto-flushes queued offline edits if mobile network recovers silently
    if (typeof setInterval === 'function') {
      setInterval(() => {
        if (syncState.connected && syncState.pendingChanges && isOnline() && !syncInFlight) {
          this.syncNow({ silent: false, fromReconnect: true }).catch(() => {});
        }
      }, 25000);
    }

    if (syncState.connected && isOnline()) {
      const hadPendingAtBoot = Boolean(syncState.pendingChanges);
      setTimeout(() => {
        this.syncNow({ silent: !hadPendingAtBoot, fromReconnect: hadPendingAtBoot }).catch(() => {});
      }, 1200);
    } else if (syncState.connected && !isOnline()) {
      syncState.status = 'offline';
      emit();
    }
  },

  /** Connects using a GitHub Personal Access Token (gist scope), verifies user ID, and runs first zero-data-loss merge! */
  async connectWithToken(rawToken) {
    const token = String(rawToken || '').trim();
    if (!token || token.length < 10) {
      throw new Error('সঠিক GitHub Token দিন (কমপক্ষে ১০ অক্ষর)।');
    }
    if (!isOnline()) {
      throw new Error('কানেক্ট করতে ইন্টারনেট সংযোগ চালু থাকতে হবে।');
    }

    syncState.status = 'syncing';
    syncState.errorMsg = '';
    emit();

    const userRes = await ghFetch('https://api.github.com/user', token);
    if (!userRes.ok || !userRes.data?.login) {
      syncState.status = 'error';
      syncState.errorMsg = userRes.status === 401
        ? 'টোকেনটি সঠিক নয় বা মেয়াদ শেষ হয়েছে।'
        : 'GitHub অ্যাকাউন্ট যাচাই করা যায়নি।';
      emit();
      throw new Error(syncState.errorMsg);
    }

    const user = {
      id: userRes.data.id,
      login: userRes.data.login,
      name: userRes.data.name || userRes.data.login,
      avatar: userRes.data.avatar_url || ''
    };

    saveAuth({
      token,
      user,
      gistId: auth?.user?.login === user.login ? (auth.gistId || '') : '',
      gistUrl: auth?.user?.login === user.login ? (auth.gistUrl || '') : ''
    });

    syncState.connected = true;
    syncState.user = user;
    syncState.gistId = auth.gistId;
    syncState.gistUrl = auth.gistUrl;
    emit();

    const result = await this.syncNow({ silent: true, forcePush: true });
    if (!result.ok) {
      throw new Error(result.error || 'Private Gist তৈরি বা সিঙ্ক করতে সমস্যা হয়েছে। টোকেনে `gist` পারমিশন আছে কি না দেখুন।');
    }
    return { user, gistId: syncState.gistId, cardsCount: result.cardsCount };
  },

  /** Full pull -> Zero-Data-Loss Smart Merge -> local apply -> Private Gist push */
  async syncNow({ silent = false, forcePush = false, fromReconnect = false } = {}) {
    if (!auth?.token || !syncState.connected) {
      return { ok: false, error: 'GitHub কানেক্ট করা নেই।' };
    }
    if (!isOnline()) {
      syncState.status = 'offline';
      emit();
      return { ok: false, error: 'আপনি এখন অফলাইনে আছেন। সব অনুশীলন ফোনে সেভ আছে — নেট এলে অটো সিঙ্ক হবে।' };
    }
    if (syncInFlight) return syncInFlight;

    const wasPending = Boolean(syncState.pendingChanges);
    dirtyWhileSyncing = false;
    syncInFlight = (async () => {
      syncState.status = 'syncing';
      syncState.errorMsg = '';
      emit();

      try {
        await fsrs.init();
        const local = await collectLocalSnapshot();
        const remoteGist = await findExistingSyncGist(auth.token);
        const remotePayload = remoteGist ? await parseRemotePayloadFromGist(remoteGist, auth.token) : null;

        const merged = mergeSyncPayloads(local, remotePayload, auth.user);
        const now = Date.now();
        const nextRev = Math.max(Number(local.state?.cloudMeta?.revision) || 0, Number(remotePayload?.revision) || 0) + 1;

        merged.state.cloudMeta = {
          ...(merged.state.cloudMeta || {}),
          deletedCards: merged.tombstones,
          lastSyncedAt: now,
          revision: nextRev,
          localUpdatedAt: Math.max(Number(merged.state.cloudMeta?.localUpdatedAt) || 0, now),
          pendingChanges: false
        };

        // Apply merged data locally without re-triggering dirty debounce
        applyingRemote = true;
        try {
          await store.applyMergedSnapshot({
            state: merged.state,
            cards: merged.cards,
            revlog: merged.revlog
          });
          // Also keep localStorage fallbacks updated for content:// / restricted browsers
          try {
            localStorage.setItem('esa_v2_fsrs_fallback', JSON.stringify(merged.cards));
            const recentLog = merged.revlog.length > 500 ? merged.revlog.slice(-500) : merged.revlog;
            localStorage.setItem('esa_v2_fsrs_revlog_fallback', JSON.stringify(recentLog));
          } catch { /* ignore */ }

          writeAllCourseProgress(merged.courseProgress);
          await fsrs.reloadFromStorage();
        } finally {
          applyingRemote = false;
        }

        // Push merged payload to Private GitHub Gist (`public: false`)
        const payloadToPush = {
          schemaVersion: 2,
          platform: 'ESATI BD Deutsch A1-B2',
          revision: nextRev,
          updatedAt: now,
          deviceLabel: getDeviceLabel(),
          githubUser: auth.user.login,
          state: merged.state,
          cards: merged.cards,
          tombstones: merged.tombstones,
          revlog: merged.revlog.slice(-2500),
          courseProgress: merged.courseProgress
        };

        const body = JSON.stringify({
          description: GIST_DESCRIPTION,
          public: false,
          files: {
            [GIST_FILENAME]: {
              content: JSON.stringify(payloadToPush)
            }
          }
        });

        let savedGist = null;
        if (remoteGist?.id) {
          const patchRes = await ghFetch(`https://api.github.com/gists/${encodeURIComponent(remoteGist.id)}`, auth.token, {
            method: 'PATCH',
            body
          });
          if (!patchRes.ok) {
            throw new Error(patchRes.status === 401 || patchRes.status === 403
              ? 'GitHub টোকেনে `gist` পারমিশন নেই অথবা মেয়াদ শেষ হয়েছে।'
              : `GitHub Gist আপডেট ব্যর্থ (HTTP ${patchRes.status})`);
          }
          savedGist = patchRes.data;
        } else if (forcePush || merged.cards.length > 0 || Object.keys(merged.courseProgress).length > 0 || !remoteGist) {
          const createRes = await ghFetch('https://api.github.com/gists', auth.token, {
            method: 'POST',
            body
          });
          if (!createRes.ok) {
            throw new Error(createRes.status === 401 || createRes.status === 403
              ? 'GitHub টোকেনে `gist` পারমিশন নেই! নতুন টোকেন বানানোর সময় `gist` টিক দিন।'
              : `Private Gist তৈরি ব্যর্থ (HTTP ${createRes.status})`);
          }
          savedGist = createRes.data;
        }

        if (savedGist?.id) {
          saveAuth({
            ...auth,
            gistId: savedGist.id,
            gistUrl: savedGist.html_url || `https://gist.github.com/${auth.user.login}/${savedGist.id}`
          });
          syncState.gistId = auth.gistId;
          syncState.gistUrl = auth.gistUrl;
        }

        lastPullAt = now;
        retryCount = 0;
        clearTimeout(retryTimer);
        syncState.status = 'synced';
        syncState.lastSyncedAt = now;
        syncState.revision = nextRev;
        syncState.pendingChanges = dirtyWhileSyncing;
        syncState.errorMsg = '';
        emit();

        if (!silent) {
          const msg = fromReconnect && wasPending
            ? `নেট ফিরে এসেছে — অফলাইনের সব অনুশীলন ও ${merged.cards.length}টি Anki কার্ড সিঙ্ক হয়েছে ✓`
            : `GitHub ক্লাউড সিঙ্ক সম্পন্ন! (${merged.cards.length}টি Anki কার্ড সুরক্ষিত)`;
          ui.toast(msg, 'success', 2600);
        }
        return { ok: true, cardsCount: merged.cards.length, revision: nextRev };
      } catch (err) {
        const onlineNow = isOnline();
        syncState.status = onlineNow ? 'error' : 'offline';
        syncState.errorMsg = err?.message || 'সিঙ্ক করা যায়নি।';
        emit();
        if (onlineNow && syncState.pendingChanges) {
          scheduleRetry();
        }
        if (!silent && !fromReconnect) {
          ui.toast(syncState.errorMsg, 'error', 3200);
        }
        return { ok: false, error: syncState.errorMsg };
      } finally {
        syncInFlight = null;
        if (dirtyWhileSyncing && syncState.connected && isOnline()) {
          dirtyWhileSyncing = false;
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(() => {
            if (isOnline() && syncState.connected && !syncInFlight) {
              githubSync.syncNow({ silent: true }).catch(() => {});
            }
          }, 1500);
        }
      }
    })();

    return syncInFlight;
  },

  disconnect() {
    clearTimeout(debounceTimer);
    clearTimeout(reconnectTimer);
    clearTimeout(retryTimer);
    retryCount = 0;
    dirtyWhileSyncing = false;
    saveAuth(null);
    syncState = {
      connected: false,
      user: null,
      gistId: '',
      gistUrl: '',
      status: 'disconnected',
      lastSyncedAt: 0,
      revision: 0,
      pendingChanges: false,
      errorMsg: ''
    };
    emit();
    ui.toast('এই ডিভাইস থেকে GitHub সিঙ্ক বিচ্ছিন্ন করা হয়েছে (আপনার Gist ডেটা সুরক্ষিত আছে)', 'info', 2600);
  },

  /** Opens the native bottom-sheet modal to connect, view status, sync now, or disconnect */
  openSyncModal() {
    const renderBody = () => {
      const st = this.getState();
      const wrap = document.createElement('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.gap = '12px';

      if (st.connected && st.user) {
        const cardCount = fsrs.getAllCards().length;
        const statusLabel = st.status === 'syncing'
          ? 'সিঙ্ক হচ্ছে…'
          : st.status === 'offline'
            ? (st.pendingChanges ? 'অফলাইনে সেভ আছে — নেট এলেই অটো সিঙ্ক হবে ✓' : 'অফলাইন মোড (নেট এলেই অটো সিঙ্ক)')
            : st.status === 'error'
              ? `পুনরায় চেষ্টা চলছে (${st.errorMsg})`
              : st.pendingChanges
                ? 'অফলাইন পরিবর্তন সিঙ্কের অপেক্ষায়…'
                : 'সব ডেটা সুরক্ষিত ও সিঙ্কড ✓';

        const offlineBox = (st.status === 'offline' || st.pendingChanges)
          ? `<div class="dw-bn" style="padding:10px 12px;border-radius:12px;background:var(--state-warning-bg);color:var(--state-warning);font-size:0.8rem;font-weight:700;line-height:1.55">
              💾 আপনার অফলাইন অনুশীলন, কুইজ স্কোর ও Anki কার্ড এই ফোনে নিরাপদে সেভ আছে। ইন্টারনেট চালু হলেই অটোমেটিক GitHub-এ সিঙ্ক হয়ে যাবে।
            </div>`
          : '';

        wrap.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;background:var(--bg-elevated);border:1px solid var(--border-subtle)">
            ${st.user.avatar ? `<img src="${esc(st.user.avatar)}" alt="" width="44" height="44" style="border-radius:50%;border:2px solid var(--brand-primary);flex:none" />` : `<div class="dw-app-ic">${icon('cloud', 22)}</div>`}
            <div style="min-width:0;flex:1">
              <div style="font-weight:800;font-size:1rem;color:var(--text-primary)">${esc(st.user.name)}</div>
              <div style="font-size:0.82rem;color:var(--text-secondary)">@${esc(st.user.login)} · Private GitHub Gist</div>
              <div class="dw-bn" style="font-size:0.78rem;margin-top:2px;color:${st.status === 'error' ? 'var(--state-error)' : (st.status === 'offline' || st.pendingChanges) ? 'var(--state-warning)' : 'var(--state-success)'};font-weight:700">${esc(statusLabel)}</div>
            </div>
          </div>
          ${offlineBox}

          <div class="dw-stat-grid" style="grid-template-columns:repeat(2,1fr)">
            <div class="dw-stat-box">
              <strong class="dw-num">${cardCount}</strong>
              <span class="dw-bn">মোট Anki কার্ড</span>
            </div>
            <div class="dw-stat-box">
              <strong class="dw-bn" style="font-size:0.88rem">${esc(formatSyncTimeBn(st.lastSyncedAt))}</strong>
              <span class="dw-bn">সর্বশেষ সিঙ্ক</span>
            </div>
          </div>

          <p class="dw-bn" style="margin:0;font-size:0.78rem;color:var(--text-secondary)">
            আপনার সব Anki FSRS-5 কার্ড, কাস্টম ৪-বাটন সময়, রিভিউ হিস্ট্রি ও A1–B2 কোর্স প্রোগ্রেস আপনার GitHub আইডির প্রাইভেট Gist-এ অটোমেটিক জিরো-ডেটা-লস মার্জ হয়ে সংরক্ষিত থাকে।
          </p>

          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="dw-btn dw-btn-primary" id="dw-gh-sync-now" style="flex:1;min-height:42px" ${st.status === 'syncing' ? 'disabled' : ''}>
              ${icon('repeat', 15)}<span>${st.status === 'syncing' ? 'সিঙ্ক হচ্ছে…' : 'এখনই সিঙ্ক করুন'}</span>
            </button>
            ${st.gistUrl ? `<a class="dw-btn dw-btn-secondary" href="${esc(st.gistUrl)}" target="_blank" rel="noopener" style="min-height:42px;text-decoration:none">${icon('external-link', 15)}<span>Gist দেখুন</span></a>` : ''}
          </div>
          <button type="button" class="dw-btn dw-btn-ghost dw-btn-full" id="dw-gh-disconnect" style="min-height:38px;color:var(--state-error);font-size:0.8rem">
            ${icon('unlock', 14)}<span>এই ডিভাইস থেকে বিচ্ছিন্ন করুন</span>
          </button>
        `;

        wrap.querySelector('#dw-gh-sync-now')?.addEventListener('click', async () => {
          audio.sfx.tap();
          await this.syncNow({ silent: false, forcePush: true });
          this.openSyncModal();
        });
        wrap.querySelector('#dw-gh-disconnect')?.addEventListener('click', async () => {
          const ok = await ui.confirmSheet({
            title: 'GitHub সিঙ্ক বিচ্ছিন্ন করবেন?',
            message: 'শুধু এই ব্রাউজার থেকে লগআউট হবে। আপনার Private GitHub Gist-এ থাকা সব Anki কার্ড ও প্রোগ্রেস সম্পূর্ণ সুরক্ষিত থাকবে।',
            confirmLabel: 'বিচ্ছিন্ন করুন',
            cancelLabel: 'বাতিল',
            danger: true
          });
          if (ok) {
            this.disconnect();
            this.openSyncModal();
          }
        });
      } else {
        wrap.innerHTML = `
          <div style="padding:12px;border-radius:14px;background:var(--bg-elevated);border:1px solid var(--border-subtle)">
            <div class="dw-bn" style="font-weight:800;font-size:0.9rem;color:var(--text-primary);margin-bottom:4px">আপনার GitHub আইডি দিয়ে চিরস্থায়ী অফলাইন+ক্লাউড সিঙ্ক</div>
            <p class="dw-bn" style="margin:0;font-size:0.8rem;color:var(--text-secondary)">
              কোনো Cloudflare বা Supabase ছাড়াই আপনার সব <b>Anki FSRS কার্ড</b>, কাস্টম সময় ও <b>A1–B2 প্রোগ্রেস</b> আপনার নিজস্ব <b>Private GitHub Gist</b>-এ অটো সেভ ও যেকোনো ফোনে সিঙ্ক থাকবে।
            </p>
          </div>

          <ol class="dw-bn" style="margin:0;padding-left:20px;font-size:0.8rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:6px">
            <li>নিচের <b>GitHub Token তৈরি করুন</b> বাটনে চাপুন (শুধু <code>gist</code> টিক দেওয়া থাকবে — একদম নিরাপদ)।</li>
            <li><b>Generate token</b> চেপে কোডটি কপি করে নিচের বক্সে পেস্ট করুন।</li>
            <li>অন্য ফোন/ব্রাউজারে একই টোকেন দিলেই আপনার সব কার্ড ও প্রোগ্রেস অটোমেটিক চলে আসবে!</li>
          </ol>

          <a class="dw-btn dw-btn-secondary dw-btn-full" href="${TOKEN_CREATE_URL}" target="_blank" rel="noopener" style="min-height:42px;text-decoration:none">
            ${icon('external-link', 15)}<span>১. GitHub Token তৈরি করুন (gist-only)</span>
          </a>

          <div class="dw-field" style="margin:0">
            <label for="dw-gh-token-inp" class="dw-bn" style="font-size:0.8rem;font-weight:700;color:var(--text-secondary)">২. আপনার GitHub Personal Access Token পেস্ট করুন</label>
            <input type="password" id="dw-gh-token-inp" class="dw-input" data-no-umlaut-bar="true" autocomplete="off" spellcheck="false" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" />
          </div>

          <div id="dw-gh-err" class="dw-bn" style="font-size:0.78rem;color:var(--state-error);font-weight:700;display:none"></div>

          <button type="button" class="dw-btn dw-btn-primary dw-btn-full" id="dw-gh-connect-btn" style="min-height:44px">
            ${icon('cloud', 16)}<span>কানেক্ট ও সিঙ্ক করুন</span>
          </button>
        `;

        const inp = wrap.querySelector('#dw-gh-token-inp');
        const btn = wrap.querySelector('#dw-gh-connect-btn');
        const errEl = wrap.querySelector('#dw-gh-err');

        const doConnect = async () => {
          const val = (inp?.value || '').trim();
          if (!val) {
            errEl.textContent = 'অনুগ্রহ করে GitHub Token পেস্ট করুন।';
            errEl.style.display = 'block';
            return;
          }
          errEl.style.display = 'none';
          btn.disabled = true;
          btn.innerHTML = `${icon('repeat', 15)}<span>যাচাই ও সিঙ্ক হচ্ছে…</span>`;
          try {
            const res = await this.connectWithToken(val);
            audio.sfx.ok();
            ui.toast(`@${res.user.login} কানেক্টেড! (${res.cardsCount}টি Anki কার্ড সিঙ্কড)`, 'success', 2800);
            this.openSyncModal();
          } catch (e) {
            btn.disabled = false;
            btn.innerHTML = `${icon('cloud', 16)}<span>কানেক্ট ও সিঙ্ক করুন</span>`;
            errEl.textContent = e?.message || 'কানেক্ট করা যায়নি।';
            errEl.style.display = 'block';
          }
        };

        btn?.addEventListener('click', () => { audio.sfx.tap(); doConnect(); });
        inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doConnect(); } });
      }
      return wrap;
    };

    ui.modal({
      title: 'GitHub ক্লাউড সিঙ্ক (Private Gist)',
      content: renderBody(),
      dismissible: true
    });
  }
};
exports.githubSync = githubSync;
});
__def("word-inspector", function(exports, __req) {
/**
 * Deutsch Workbook — Universal German Word Inspector Bottom Sheet v2 (src/core/word-inspector.js)
 *
 * Zero-Span, A1–B2 Morphology-Powered Inspector:
 *   - Powered by tap-engine.js (caretRangeFromPoint + 350ms Long-Press)
 *   - Powered by lexicon-store.js (Lazy JSON Shards + Case-Aware Dual-Index)
 *   - Powered by german-morphology.js (4 Tenses: Präsens / Perfekt / Präteritum / Imperativ +
 *     Contextual Split-Verb Detector + Compound Noun Decomposer)
 *   - Lemma-First Anki FSRS enrollment + Multi-Sense switcher + Swipe-Down dismiss + ARIA!
 */
const { lexiconStore, getPosBnLabel } = __req("lexicon-store");
const { synthesizeVerb, cleanFormForSpeech } = __req("german-morphology");
const { initTapEngine, clearWordHighlight, isCapturableSentence } = __req("tap-engine");
const { toBanglaPron } = __req("pronunciation-bn");
const { audio } = __req("audio");
const { icon } = __req("icons");
const { esc, ui } = __req("ui");
const { fsrs } = __req("fsrs");

let sheetOpen = false;
let sheetOpenedAt = 0;
let currentContext = null; // { entry, matchedForm, alternates, verbForms, clause, tappedRaw, activeTense }
let swipeBound = false;

function isWordInspectorOpen() {
  return sheetOpen;
}

/** Backwards-compatible lookup export */
function lookupGermanWord(raw, opts = {}) {
  const res = lexiconStore.resolve(raw, opts);
  return res ? res.primary : null;
}

/** No-op legacy export kept so external callers never break */
function attachWordInspector() {}

function ensureSheetEls() {
  let backdrop = document.getElementById('dw-wi-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'dw-wi-backdrop';
    backdrop.className = 'dw-wi-backdrop';
    backdrop.hidden = true;
    backdrop.addEventListener('click', () => {
      if (performance.now() - sheetOpenedAt < 280) return;
      hideWordInspector();
    });
    document.body.appendChild(backdrop);
  }
  let sheet = document.getElementById('dw-wi-sheet');
  if (!sheet) {
    sheet = document.createElement('div');
    sheet.id = 'dw-wi-sheet';
    sheet.className = 'dw-wi-sheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-labelledby', 'dw-wi-title');
    sheet.hidden = true;
    document.body.appendChild(sheet);
  }
  if (!swipeBound) {
    swipeBound = true;
    bindSwipeDismiss(sheet, backdrop);
  }
  return { backdrop, sheet };
}

function bindSwipeDismiss(sheet, backdrop) {
  let startY = 0;
  let startTime = 0;
  let dragging = false;
  let lastDy = 0;

  sheet.addEventListener('pointerdown', (e) => {
    const onHandle = !!e.target?.closest?.('.dw-wi-handle, .dw-wi-head');
    if (!onHandle && sheet.scrollTop > 0) return;
    if (e.target?.closest?.('button, input, textarea')) return;
    startY = e.clientY;
    startTime = performance.now();
    dragging = true;
    lastDy = 0;
  }, { passive: true });

  sheet.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dy = e.clientY - startY;
    if (dy <= 0) {
      if (lastDy > 0) {
        sheet.style.transform = 'translateY(0)';
        lastDy = 0;
      }
      return;
    }
    lastDy = dy;
    sheet.style.transition = 'none';
    sheet.style.transform = `translateY(${dy}px)`;
    backdrop.style.opacity = String(Math.max(0.15, 1 - dy / 320));
  }, { passive: true });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    const elapsed = Math.max(1, performance.now() - startTime);
    const vy = lastDy / elapsed;
    if (lastDy > 72 || (lastDy > 28 && vy > 0.65)) {
      hideWordInspector();
    } else {
      sheet.style.transition = 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)';
      sheet.style.transform = 'translateY(0)';
      backdrop.style.opacity = '';
    }
    lastDy = 0;
  };

  sheet.addEventListener('pointerup', endDrag, { passive: true });
  sheet.addEventListener('pointercancel', endDrag, { passive: true });
}

function hideWordInspector() {
  const wasOpen = sheetOpen;
  sheetOpen = false;
  currentContext = null;
  const backdrop = document.getElementById('dw-wi-backdrop');
  const sheet = document.getElementById('dw-wi-sheet');
  if (sheet) {
    sheet.hidden = true;
    sheet.style.transform = '';
    sheet.style.transition = '';
  }
  if (backdrop) {
    backdrop.hidden = true;
    backdrop.style.opacity = '';
  }
  clearWordHighlight();
  if (wasOpen) window.dispatchEvent(new Event('dw:overlay-close'));
}

function renderTenseGrid(verbForms, tenseKey, matchedForm) {
  if (!verbForms) return '';
  const lowMatch = String(matchedForm?.verbToken || matchedForm?.tappedRaw || matchedForm?.surface || '').toLowerCase();

  if (tenseKey === 'imperativ') {
    if (!verbForms.imperativ) {
      return `<div class="dw-bn" style="font-size:0.82rem;color:var(--text-muted);padding:8px 2px">মোডাল ক্রিয়ার সাধারণত Imperativ রূপ ব্যবহৃত হয় না।</div>`;
    }
    const items = [
      ['du (তুমি)', verbForms.imperativ.du],
      ['ihr (তোমরা)', verbForms.imperativ.ihr],
      ['Sie (আপনি)', verbForms.imperativ.Sie]
    ];
    return `
      <div class="dw-wi-conj-grid">
        ${items.map(([lbl, form]) => `
          <button type="button" class="dw-wi-conj-cell" data-wi-say="${esc(form)}">
            <span class="dw-wi-conj-p">${esc(lbl)}</span>
            <strong class="dw-wi-conj-f">${esc(form)}</strong>
          </button>
        `).join('')}
      </div>
    `;
  }

  const table = tenseKey === 'perfekt'
    ? verbForms.perfekt
    : tenseKey === 'praeteritum'
      ? verbForms.praeteritum
      : verbForms.praesens;

  const order = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
  const longForm = order.some((p) => String(table[p] || '').length > 16);

  const metaStrip = tenseKey === 'perfekt'
    ? `
      <div class="dw-wi-perf-meta">
        <span class="dw-badge ${verbForms.auxiliary === 'sein' ? 'dw-badge-warn' : 'dw-badge-spec'}">Hilfsverb: ${esc(verbForms.auxiliary)}</span>
        <span class="dw-badge dw-badge-plan">Partizip II: <strong>${esc(verbForms.partizip2)}</strong></span>
      </div>
    `
    : '';

  return `
    ${metaStrip}
    <div class="dw-wi-conj-grid ${longForm ? 'is-single-col' : ''}">
      ${order.filter((p) => table[p]).map((pron) => {
        const form = table[pron];
        const firstPart = String(form).split(/\s+/)[0].toLowerCase();
        const fullClean = cleanFormForSpeech(form).toLowerCase();
        const isMatch = lowMatch && (
          fullClean === lowMatch
          || firstPart === lowMatch
          || (tenseKey === 'perfekt' && verbForms.partizip2.toLowerCase() === lowMatch)
        );
        const sayPron = pron.split('/')[0];
        const say = `${sayPron} ${cleanFormForSpeech(form)}`;
        return `
          <button type="button" class="dw-wi-conj-cell ${isMatch ? 'is-match' : ''}" data-wi-say="${esc(say)}">
            <span class="dw-wi-conj-p">${esc(pron)}</span>
            <strong class="dw-wi-conj-f">${esc(form)}</strong>
          </button>
        `;
      }).join('')}
    </div>
  `;
}

function renderCaseStrip(entry, tappedRaw) {
  if (!entry?.forms || typeof entry.forms !== 'object') return '';
  const caseKeys = ['nom', 'akk', 'dat', 'gen'].filter((k) => entry.forms[k]);
  if (caseKeys.length < 2) return '';
  const labels = { nom: 'Nom', akk: 'Akk', dat: 'Dat', gen: 'Gen' };
  const lowTap = String(tappedRaw || '').toLowerCase();

  return `
    <div style="margin-top:10px">
      <div class="dw-bn" style="font-size:0.76rem;font-weight:800;color:var(--text-secondary);margin-bottom:5px">কারক রূপ (Kasus) — ট্যাপ করে শুনুন</div>
      <div class="dw-wi-case-grid">
        ${caseKeys.map((k) => {
          const val = Array.isArray(entry.forms[k]) ? entry.forms[k].join(' / ') : entry.forms[k];
          const firstSay = Array.isArray(entry.forms[k]) ? entry.forms[k][0] : entry.forms[k];
          const isMatch = Array.isArray(entry.forms[k])
            ? entry.forms[k].some((x) => x.toLowerCase() === lowTap)
            : String(val).toLowerCase() === lowTap;
          return `
            <button type="button" class="dw-wi-case-cell ${isMatch ? 'is-match' : ''}" data-wi-say="${esc(firstSay)}">
              <span class="dw-wi-conj-p">${labels[k]}</span>
              <strong class="dw-wi-conj-f">${esc(val)}</strong>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function hasCardInFsrs(entry) {
  if (!entry) return false;
  if (typeof fsrs.hasCardById === 'function') return fsrs.hasCardById(entry.id);
  return fsrs.hasCard(entry.w);
}

function enrollEntryInFsrs(entry, clause, pronBn, verbForms) {
  if (typeof fsrs.addCardFromEntry === 'function') {
    return fsrs.addCardFromEntry(entry, { contextDe: clause || '' });
  }
  return fsrs.addCard({
    word: entry.w,
    article: entry.a || '',
    gender: entry.g || '',
    plural: entry.pl || '',
    posBn: getPosBnLabel(entry),
    meaningBn: entry.m || '',
    pronBn,
    exampleDe: entry.ex || clause || '',
    exampleBn: entry.exBn || '',
    conjugation: verbForms?.praesens || null
  });
}

function removeEntryFromFsrs(entry) {
  if (typeof fsrs.removeCardById === 'function') return fsrs.removeCardById(entry.id);
  return fsrs.removeCard(entry.w);
}

function renderSheetContent() {
  const { backdrop, sheet } = ensureSheetEls();
  const ctx = currentContext;
  if (!ctx) return;

  const { entry, matchedForm, alternates, verbForms, clause, sentenceDe, sentenceBn, sourceApp, tappedRaw, activeTense } = ctx;
  const lemma = entry ? entry.w : tappedRaw;
  const displayWord = verbForms?.displayInf || entry?.displayCompound || lemma;
  const speakText = entry?.a ? `${entry.a} ${lemma}` : lemma;
  const pronBn = entry?.pron || toBanglaPron(speakText);
  const posLabel = entry ? getPosBnLabel(entry) : 'জার্মান শব্দ';
  const inFsrs = entry ? hasCardInFsrs(entry) : false;

  // Determine primary capturable sentence for 1-tap Sentence FSRS box
  const capSentDe = sentenceDe
    ? sentenceDe
    : (entry?.ex && isCapturableSentence(entry.ex) ? entry.ex : '');
  const capSentBn = sentenceDe ? (sentenceBn || '') : (entry?.exBn || '');
  const capSentSaved = capSentDe ? fsrs.hasSentence(capSentDe) : false;
  const showSeparateEx = Boolean(entry?.ex && entry.ex !== capSentDe);
  const exSentSaved = showSeparateEx && isCapturableSentence(entry.ex) ? fsrs.hasSentence(entry.ex) : false;

  const headHtml = entry?.a
    ? ui.renderNounBadge({ article: entry.a, gender: entry.g, noun: displayWord, plural: entry.pl })
    : `<span id="dw-wi-title" style="font-size:1.26rem;font-weight:800;color:var(--text-primary);word-break:break-word">${esc(displayWord)}</span>`;

  // Split-verb or inflected-form context pill
  let formPillHtml = '';
  if (matchedForm?.isSplitVerb) {
    formPillHtml = `
      <div class="dw-wi-split-pill dw-bn">
        ${icon('sparkles', 14)}
        <span>বাক্যে বিচ্ছিন্ন ক্রিয়া: <strong>${esc(matchedForm.verbToken)} … ${esc(matchedForm.prefixToken)}</strong> → <strong>${esc(lemma)}</strong></span>
      </div>
    `;
  } else if (matchedForm && tappedRaw && tappedRaw.toLowerCase() !== lemma.toLowerCase()) {
    formPillHtml = `
      <div class="dw-bn" style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px">
        বাক্যে ছিল: <strong>${esc(tappedRaw)}</strong> <span style="opacity:0.8">(${esc(matchedForm.tagBn || 'রূপভেদ')})</span>
      </div>
    `;
  }

  // Multi-sense / case disambiguation alternate pills
  const altRowHtml = alternates && alternates.length > 0
    ? `
      <div class="dw-wi-alt-row" role="group" aria-label="অন্য সম্ভাব্য অর্থ">
        <span class="dw-bn dw-wi-alt-lbl">অন্য অর্থ:</span>
        ${alternates.slice(0, 3).map((alt) => `
          <button type="button" class="dw-wi-alt-pill" data-wi-alt="${esc(alt.id)}">
            ${esc(alt.a ? `${alt.a} ${alt.w}` : alt.w)} <span class="dw-bn" style="opacity:0.8">(${esc(alt.m.slice(0, 18))})</span>
          </button>
        `).join('')}
      </div>
    `
    : '';

  // Compound noun breakdown strip (Tier 5)
  const compoundHtml = entry?.compoundParts
    ? `
      <div class="dw-wi-compound dw-bn">
        <span class="dw-badge dw-badge-plan">${esc(entry.compoundParts.modifier.w)} (${esc(entry.compoundParts.modifier.m)})</span>
        <span>+</span>
        <span class="dw-badge dw-badge-spec">${esc(entry.compoundParts.head.a ? `${entry.compoundParts.head.a} ` : '')}${esc(entry.compoundParts.head.w)} (${esc(entry.compoundParts.head.m)})</span>
      </div>
    `
    : '';

  // 4-Tense Verb Block
  let verbSectionHtml = '';
  if (verbForms) {
    const tenses = [
      ['praesens', 'Präsens'],
      ['perfekt', 'Perfekt'],
      ['praeteritum', 'Präteritum'],
      ['imperativ', 'Imperativ']
    ];
    verbSectionHtml = `
      <div style="margin-top:11px">
        <div class="dw-bn" style="font-size:0.76rem;font-weight:800;color:var(--text-secondary);margin-bottom:6px">
          ক্রিয়ার রূপ — ট্যাপ করে শুনুন
        </div>
        <div class="dw-wi-tense-row" role="tablist" aria-label="জার্মান ক্রিয়ার কাল">
          ${tenses.map(([tk, lbl]) => `
            <button type="button" role="tab" aria-selected="${activeTense === tk}" class="dw-wi-tense-btn ${activeTense === tk ? 'is-active' : ''}" data-wi-tense="${tk}">
              ${lbl}
            </button>
          `).join('')}
        </div>
        <div id="dw-wi-tense-body">
          ${renderTenseGrid(verbForms, activeTense, matchedForm)}
        </div>
      </div>
    `;
  }

  // Plural pronunciation line for nouns
  const pluralLineHtml = (entry?.pos === 'noun' && entry.pl && !entry.pl.startsWith('—'))
    ? `<div class="dw-bn" style="font-size:0.8rem;color:var(--text-secondary);margin-top:5px"><strong>বহুবচন (Plural):</strong> ${esc(entry.pl)} <span style="opacity:0.78">(${esc(toBanglaPron(entry.pl))})</span></div>`
    : '';

  // Graceful unknown-word custom card fallback (with smart suffix gender auto-hint & article picker!)
  const likelyNoun = /^[A-ZÄÖÜ]/.test(String(lemma || ''));
  const suffixGuess = (!entry && likelyNoun) ? guessNounArticleBySuffix(lemma) : { art: '', suffix: '' };
  const suggestedArt = suffixGuess.art;
  const suffixRuleHintBn = suggestedArt ? getSuffixGenderNoteBn(lemma, suggestedArt, suffixGuess.suffix) : '';
  const unknownFallbackHtml = !entry
    ? `
      <div class="dw-wi-tip" style="margin-top:10px">
        ${suffixRuleHintBn ? `<div class="dw-bn" style="font-size:0.8rem;font-weight:700;color:var(--brand-primary);margin-bottom:6px">${esc(suffixRuleHintBn)}</div>` : ''}
        <div class="dw-bn" style="font-size:0.82rem;color:var(--text-primary);margin-bottom:8px">
          শব্দটি এখনো অফলাইন ডিকশনারিতে নেই — চাইলে নিজের বাংলা অর্থ লিখে Anki-তে সেভ করতে পারেন:
        </div>
        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:8px" role="group" aria-label="আর্টিকেল বাছাই">
          <span class="dw-bn" style="font-size:0.74rem;font-weight:800;color:${likelyNoun ? 'var(--brand-primary)' : 'var(--text-muted)'}">আর্টিকেল:</span>
          ${[['', 'নেই'], ['der', '● der'], ['die', '◆ die'], ['das', '■ das']].map(([val, lbl]) => `
            <button type="button" class="dw-chip ${val === suggestedArt ? 'is-active' : ''}" data-wi-cust-art="${val}" style="min-height:30px;padding:3px 9px;font-size:0.74rem">${lbl}</button>
          `).join('')}
        </div>
        <div style="display:flex;gap:6px">
          <input type="text" id="dw-wi-custom-bn" class="dw-input allow-select" placeholder="বাংলা অর্থ লিখুন…" style="min-height:40px;font-size:0.84rem" />
          <button type="button" class="dw-btn dw-btn-accent" id="dw-wi-custom-save" style="min-height:40px;padding:6px 12px;font-size:0.8rem;white-space:nowrap">সেভ</button>
        </div>
      </div>
    `
    : '';

  sheet.innerHTML = `
    <div class="dw-wi-handle" aria-hidden="true"></div>
    <div class="dw-wi-head">
      <div style="flex:1;min-width:0">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap" ${entry?.a ? 'id="dw-wi-title"' : ''}>
          ${headHtml}
        </div>
        <div style="margin-top:5px;display:flex;align-items:center;gap:5px;flex-wrap:wrap">
          <span class="dw-badge dw-badge-spec">${esc(posLabel)}</span>
          ${verbForms ? `<span class="dw-badge ${verbForms.auxiliary === 'sein' ? 'dw-badge-warn' : 'dw-badge-plan'}">Hilfsverb: ${esc(verbForms.auxiliary)}</span>` : ''}
          ${entry?.lv ? `<span class="dw-badge dw-badge-plan">${esc(entry.lv)}</span>` : ''}
        </div>
        ${formPillHtml}
        ${altRowHtml}
      </div>
      <button type="button" class="dw-modal-close" id="dw-wi-close" aria-label="বন্ধ করুন">${icon('close', 18)}</button>
    </div>

    <div class="dw-wi-meaning">
      ${entry ? `<div class="dw-bn" style="font-size:1.08rem;font-weight:800;color:var(--text-primary)">${esc(entry.m)}</div>` : ''}
      <div class="dw-pron-bn" style="margin-top:${entry ? '4px' : '0'}"><span class="dw-pron-tag">উচ্চারণ</span>${esc(pronBn)}</div>
      ${pluralLineHtml}
      ${compoundHtml}
    </div>

    <div class="dw-wi-actions">
      <button type="button" class="dw-btn dw-btn-primary" id="dw-wi-say-1x" style="min-height:44px;font-size:0.82rem;padding:8px 12px">${icon('volume', 15)}<span>শুনুন</span></button>
      <button type="button" class="dw-btn dw-btn-secondary" id="dw-wi-say-slow" style="min-height:44px;font-size:0.82rem;padding:8px 10px"><span>0.7x</span></button>
      ${entry ? `
        <button type="button" class="dw-btn ${inFsrs ? 'dw-btn-success' : 'dw-btn-accent'}" id="dw-wi-fsrs" style="flex:1;min-height:44px;font-size:0.82rem;padding:8px 10px">
          ${icon(inFsrs ? 'check-circle' : 'layers', 15)}
          <span>${inFsrs ? 'Anki ডেকে আছে' : '+ Anki FSRS'}</span>
        </button>
      ` : ''}
    </div>

    ${verbSectionHtml}
    ${renderCaseStrip(entry, tappedRaw)}
    ${unknownFallbackHtml}

    ${capSentDe ? `
      <div class="dw-wi-sent-box" id="dw-wi-sent-box">
        <div class="dw-wi-sent-head">
          <span class="dw-badge dw-badge-spec">${icon('book-open', 12)}<span>পুরো বাক্য FSRS</span></span>
          <div style="display:flex;align-items:center;gap:6px">
            ${capSentBn ? `<button type="button" class="dw-wi-alt-pill dw-bn" id="dw-wi-sent-edit-bn">অর্থ এডিট</button>` : ''}
            <button type="button" class="dw-audio-pill" id="dw-wi-sent-say" style="min-height:34px;min-width:34px;padding:4px 8px" aria-label="পুরো বাক্য শুনুন">${icon('volume', 14)}</button>
          </div>
        </div>
        <div class="dw-wi-sent-de">„${esc(capSentDe)}“</div>
        ${capSentBn ? `<div class="dw-bn dw-wi-sent-bn" id="dw-wi-sent-bn-txt">${esc(capSentBn)}</div>` : ''}
        <div id="dw-wi-sent-bn-wrap" ${capSentBn ? 'hidden' : ''} style="margin-top:6px">
          <input type="text" id="dw-wi-sent-bn" class="dw-input allow-select" value="${esc(capSentBn)}" placeholder="বাক্যের বাংলা অর্থ লিখুন (ঐচ্ছিক)…" style="min-height:38px;font-size:0.82rem" />
        </div>
        <button type="button" class="dw-btn ${capSentSaved ? 'dw-btn-success' : 'dw-btn-accent'} dw-btn-full" id="dw-wi-sent-save" style="min-height:40px;font-size:0.8rem;margin-top:8px">
          ${icon(capSentSaved ? 'check-circle' : 'layers', 15)}
          <span>${capSentSaved ? 'বাক্যটি Anki ডেকে আছে' : '+ পুরো বাক্যটি FSRS-এ রাখুন'}</span>
        </button>
      </div>
    ` : ''}

    ${showSeparateEx ? `
      <div class="dw-wi-tip">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <div style="font-size:0.9rem;font-weight:800;color:var(--text-primary)">„${esc(entry.ex)}“</div>
          <div style="display:flex;align-items:center;gap:5px;flex-shrink:0">
            ${isCapturableSentence(entry.ex) ? `
              <button type="button" class="dw-wi-alt-pill dw-bn ${exSentSaved ? 'is-saved' : ''}" id="dw-wi-ex-save">
                ${exSentSaved ? '✓ বাক্য আছে' : '+ বাক্য'}
              </button>
            ` : ''}
            <button type="button" class="dw-audio-pill" id="dw-wi-ex-say" style="min-height:36px;min-width:36px;padding:4px 8px">${icon('volume', 14)}</button>
          </div>
        </div>
        ${entry.exBn ? `<div class="dw-bn" style="font-size:0.82rem;color:var(--text-secondary);margin-top:3px">${esc(entry.exBn)}</div>` : ''}
      </div>
    ` : ''}

    ${entry?.tip ? `
      <div class="dw-wi-tip" style="margin-top:8px">
        <div class="dw-bn" style="font-size:0.82rem;color:var(--text-primary)"><strong>টিপস:</strong> ${esc(entry.tip)}</div>
      </div>
    ` : ''}
  `;

  backdrop.hidden = false;
  sheet.hidden = false;
  sheet.scrollTop = 0;
  if (!sheetOpen) sheetOpenedAt = performance.now();
  sheetOpen = true;
  window.dispatchEvent(new Event('dw:overlay-open'));

  // Bind controls
  const closeBtn = sheet.querySelector('#dw-wi-close');
  closeBtn?.addEventListener('click', () => hideWordInspector());
  try { closeBtn?.focus({ preventScroll: true }); } catch { /* ignore */ }

  sheet.querySelector('#dw-wi-say-1x')?.addEventListener('click', () => audio.speak(speakText));
  sheet.querySelector('#dw-wi-say-slow')?.addEventListener('click', () => audio.speak(speakText, { rate: 0.7 }));
  sheet.querySelector('#dw-wi-ex-say')?.addEventListener('click', () => audio.speak(entry.ex));
  sheet.querySelector('#dw-wi-sent-say')?.addEventListener('click', () => audio.speak(capSentDe));

  // 1-Tap Sentence Capture inside Word Inspector (independent from single-word enrollment!)
  sheet.querySelector('#dw-wi-sent-edit-bn')?.addEventListener('click', () => {
    audio.sfx.tap();
    const wrap = sheet.querySelector('#dw-wi-sent-bn-wrap');
    const txt = sheet.querySelector('#dw-wi-sent-bn-txt');
    const inp = sheet.querySelector('#dw-wi-sent-bn');
    if (wrap) {
      wrap.hidden = !wrap.hidden;
      if (txt) txt.hidden = !wrap.hidden;
      if (!wrap.hidden && inp) inp.focus();
    }
  });

  sheet.querySelector('#dw-wi-sent-save')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (!capSentDe) return;
    if (fsrs.hasSentence(capSentDe)) {
      fsrs.removeSentence(capSentDe);
      btn.className = 'dw-btn dw-btn-accent dw-btn-full';
      btn.innerHTML = `${icon('layers', 15)}<span>+ পুরো বাক্যটি FSRS-এ রাখুন</span>`;
      ui.toast('বাক্যটি Anki ডেক থেকে সরানো হয়েছে', 'info', 1600);
    } else {
      const customBn = (sheet.querySelector('#dw-wi-sent-bn')?.value || capSentBn || '').trim();
      const srcLv = String(sourceApp || '').match(/^(A1|A2|B1|B2)/i)?.[1]?.toUpperCase() || '';
      fsrs.addSentenceCard({
        sentenceDe: capSentDe,
        meaningBn: customBn,
        level: srcLv || entry?.lv || '',
        sourceApp: sourceApp || ''
      });
      audio.sfx.ok();
      btn.className = 'dw-btn dw-btn-success dw-btn-full';
      btn.innerHTML = `${icon('check-circle', 15)}<span>বাক্যটি Anki ডেকে আছে</span>`;
      ui.toast('পুরো বাক্য Anki FSRS ডেকে যোগ হয়েছে!', 'success', 2000);
    }
  });

  sheet.querySelector('#dw-wi-ex-save')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (!entry?.ex) return;
    if (fsrs.hasSentence(entry.ex)) {
      fsrs.removeSentence(entry.ex);
      btn.classList.remove('is-saved');
      btn.textContent = '+ বাক্য';
      ui.toast('উদাহরণ বাক্য ডেক থেকে সরানো হয়েছে', 'info', 1500);
    } else {
      fsrs.addSentenceCard({
        sentenceDe: entry.ex,
        meaningBn: entry.exBn || '',
        level: entry.lv || '',
        sourceApp: sourceApp || ''
      });
      audio.sfx.ok();
      btn.classList.add('is-saved');
      btn.textContent = '✓ বাক্য আছে';
      ui.toast('উদাহরণ বাক্য Anki FSRS ডেকে যোগ হয়েছে!', 'success', 1900);
    }
  });

  const bindSayCells = () => {
    sheet.querySelectorAll('[data-wi-say]').forEach((btn) => {
      btn.addEventListener('click', () => audio.speak(btn.dataset.wiSay));
    });
  };
  bindSayCells();

  // In-place 4-Tense switcher (zero scroll jump!)
  sheet.querySelectorAll('[data-wi-tense]').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.sfx.tap();
      currentContext.activeTense = btn.dataset.wiTense;
      sheet.querySelectorAll('[data-wi-tense]').forEach((b) => {
        const isAct = b.dataset.wiTense === currentContext.activeTense;
        b.classList.toggle('is-active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      const bodyEl = sheet.querySelector('#dw-wi-tense-body');
      if (bodyEl) {
        bodyEl.innerHTML = renderTenseGrid(verbForms, currentContext.activeTense, matchedForm);
        bindSayCells();
      }
    });
  });

  // In-place Multi-Sense / Case Disambiguation switcher
  sheet.querySelectorAll('[data-wi-alt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.sfx.tap();
      const altEntry = lexiconStore.getById(btn.dataset.wiAlt);
      if (!altEntry) return;
      const nextAlts = [entry, ...alternates.filter((a) => a.id !== altEntry.id)].filter(Boolean);
      const nextVerb = (altEntry.pos === 'verb' || altEntry.pos === 'modal') ? synthesizeVerb(altEntry) : null;
      currentContext = {
        ...currentContext,
        entry: altEntry,
        matchedForm: null,
        alternates: nextAlts,
        verbForms: nextVerb,
        activeTense: 'praesens'
      };
      renderSheetContent();
    });
  });

  // Lemma-First + Anki FSRS toggle
  sheet.querySelector('#dw-wi-fsrs')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const labelWithArt = entry?.a ? `${entry.a} ${lemma}` : lemma;
    if (hasCardInFsrs(entry)) {
      removeEntryFromFsrs(entry);
      btn.className = 'dw-btn dw-btn-accent';
      btn.innerHTML = `${icon('layers', 15)}<span>+ Anki FSRS</span>`;
      ui.toast(`„${labelWithArt}“ Anki ডেক থেকে সরানো হয়েছে`, 'info', 1600);
    } else {
      enrollEntryInFsrs(entry, clause, pronBn, verbForms);
      audio.sfx.ok();
      btn.className = 'dw-btn dw-btn-success';
      btn.innerHTML = `${icon('check-circle', 15)}<span>Anki ডেকে আছে</span>`;
      ui.toast(`„${labelWithArt}“ Anki FSRS ডেকে যোগ হয়েছে!`, 'success', 1900);
    }
  });

  // Inline custom card save for unknown words (pre-initialized with smart suffix article guess!)
  let pickedCustomArt = suggestedArt || '';
  sheet.querySelectorAll('[data-wi-cust-art]').forEach((b) => {
    b.addEventListener('click', () => {
      audio.sfx.tap();
      pickedCustomArt = b.dataset.wiCustArt || '';
      sheet.querySelectorAll('[data-wi-cust-art]').forEach((x) => {
        x.classList.toggle('is-active', (x.dataset.wiCustArt || '') === pickedCustomArt);
      });
    });
  });

  sheet.querySelector('#dw-wi-custom-save')?.addEventListener('click', () => {
    const rawBn = (sheet.querySelector('#dw-wi-custom-bn')?.value || '').trim();
    if (!rawBn) {
      ui.toast('আগে বাংলা অর্থ লিখুন।', 'warn');
      return;
    }
    const cleanGender = pickedCustomArt === 'der' ? 'm' : pickedCustomArt === 'die' ? 'f' : pickedCustomArt === 'das' ? 'n' : '';
    const savedLabel = pickedCustomArt ? `${pickedCustomArt} ${lemma}` : lemma;
    fsrs.addCard({
      word: lemma,
      article: pickedCustomArt,
      gender: cleanGender,
      meaningBn: rawBn,
      pronBn,
      exampleDe: clause || ''
    });
    audio.sfx.ok();
    ui.toast(`„${savedLabel}“ কাস্টম কার্ড হিসেবে Anki ডেকে যোগ হয়েছে!`, 'success', 1900);
    hideWordInspector();
  });
}

const AMBIGUOUS_EN_DE_CTX = new Set([
  'in', 'an', 'man', 'was', 'hat', 'war', 'die', 'arm', 'tag', 'bar', 'bad', 'rot', 'so', 'nur', 'am', 'im', 'is'
]);

function guessNounArticleBySuffix(word) {
  const low = String(word || '').toLowerCase();
  const fMatch = low.match(/(ung|heit|keit|schaft|tion|tät|erei|ik|enz|anz)$/);
  if (fMatch) return { art: 'die', suffix: `-${fMatch[1]}` };
  const nMatch = low.match(/(chen|lein|ment|tum)$/);
  if (nMatch) return { art: 'das', suffix: `-${nMatch[1]}` };
  const mMatch = low.match(/(ling|ismus)$/);
  if (mMatch) return { art: 'der', suffix: `-${mMatch[1]}` };
  return { art: '', suffix: '' };
}

function getSuffixGenderNoteBn(word, art, suffix = '') {
  const sufLbl = suffix ? `${suffix} প্রত্যয়` : 'প্রত্যয়';
  if (art === 'die') return `প্রত্যয় সূত্র: „${word}“ শব্দের শেষে ${sufLbl} থাকায় এর আর্টিকেল সাধারণত ◆ die হয়।`;
  if (art === 'das') return `প্রত্যয় সূত্র: „${word}“ শব্দের শেষে ${sufLbl} থাকায় এর আর্টিকেল সাধারণত ■ das হয়।`;
  if (art === 'der') return `প্রত্যয় সূত্র: „${word}“ শব্দের শেষে ${sufLbl} থাকায় এর আর্টিকেল সাধারণত ● der হয়।`;
  return '';
}

/**
 * Checks if an unindexed token sits inside a genuine German sentence/clause
 * (at least 1 non-ambiguous German neighbor resolves in lexiconStore, or >= 2 German neighbors resolve).
 */
function hasGermanContextTokens(raw, clause, sentenceDe) {
  const sample = String(clause || sentenceDe || '').trim();
  if (!sample) return false;
  if (/[äöüÄÖÜßẞ]/.test(sample)) return true;
  const rawLow = String(raw || '').toLowerCase();
  const toks = sample.match(/[A-Za-zÄÖÜäöüßẞÉé]+(?:-[A-Za-zÄÖÜäöüßẞÉé]+)*/g) || [];
  let strongHits = 0;
  let totalHits = 0;
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i];
    const tl = t.toLowerCase();
    if (tl === rawLow || tl.length < 2) continue;
    if (lexiconStore.resolve(t, { isSentenceStart: i === 0 })) {
      totalHits++;
      if (!AMBIGUOUS_EN_DE_CTX.has(tl)) strongHits++;
      if (strongHits >= 1 || totalHits >= 2) return true;
    }
  }
  return false;
}

/**
 * Opens Word Inspector Bottom Sheet v2 for any German word (optionally with sentence context).
 * Returns true if the sheet opened.
 */
function openWordInspector(clickedWord, opts = {}) {
  const raw = String(clickedWord || '').trim();
  if (!raw || raw.length < 2) return false;

  const clause = typeof opts === 'object' && opts !== null ? (opts.clause || '') : '';
  const sentenceDe = typeof opts === 'object' && opts !== null ? (opts.sentenceDe || '') : '';
  const sentenceBn = typeof opts === 'object' && opts !== null ? (opts.sentenceBn || '') : '';
  const sourceApp = typeof opts === 'object' && opts !== null ? (opts.sourceApp || '') : '';
  const isSentenceStart = Boolean(opts?.isSentenceStart);
  const subPart = opts?.subPart || '';

  let res = lexiconStore.resolve(raw, { clause, isSentenceStart });
  if (!res && subPart) {
    res = lexiconStore.resolve(subPart, { clause, isSentenceStart: false });
  }

  // Open whenever resolved, OR contains German diacritic, OR user held long-press / resides inside a verified German clause!
  const hasGermanChar = /[äöüÄÖÜßẞéÉ]/.test(raw);
  const inGermanCtx = !res && !hasGermanChar && (
    opts?.sourceType === 'longpress' ||
    hasGermanContextTokens(raw, clause, sentenceDe)
  );
  if (!res && !hasGermanChar && !opts?.forceOpen && !inGermanCtx) {
    return false;
  }

  const initialTense = res?.matchedForm?.tense === 'perfekt'
    ? 'perfekt'
    : res?.matchedForm?.tense === 'praeteritum'
      ? 'praeteritum'
      : 'praesens';

  currentContext = {
    entry: res?.primary || null,
    matchedForm: res?.matchedForm || null,
    alternates: res?.alternates || [],
    verbForms: res?.verbForms || null,
    clause,
    sentenceDe,
    sentenceBn,
    sourceApp,
    tappedRaw: raw,
    activeTense: initialTense
  };

  renderSheetContent();
  return true;
}

/** Opens Word Inspector directly by canonical lexicon ID (e.g. from Deck Manager!) */
function openWordInspectorById(id) {
  const entry = lexiconStore.getById(id);
  if (!entry) return false;
  const verbForms = (entry.pos === 'verb' || entry.pos === 'modal') ? synthesizeVerb(entry) : null;
  currentContext = {
    entry,
    matchedForm: null,
    alternates: [],
    verbForms,
    clause: '',
    sentenceDe: '',
    sentenceBn: '',
    sourceApp: '',
    tappedRaw: entry.w,
    activeTense: 'praesens'
  };
  renderSheetContent();
  return true;
}

function initGlobalWordInspector() {
  if (window.__dwWordInspectorReady) return;
  window.__dwWordInspectorReady = true;

  // Kick off non-blocking core + A1 + ESATI A1-B2 JSON shard load immediately
  lexiconStore.ensureLoaded(['core', 'a1', 'esati']);

  initTapEngine({
    onInspect: (hit) => {
      const opened = openWordInspector(hit.word, {
        clause: hit.clause,
        sentenceDe: hit.sentenceDe,
        sentenceBn: hit.sentenceBn,
        sourceApp: hit.sourceApp,
        isSentenceStart: hit.isSentenceStart,
        subPart: hit.subPart,
        sourceType: hit.sourceType
      });
      if (opened) audio.sfx.tap();
      return opened;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sheetOpen) hideWordInspector();
  });
}
exports.isWordInspectorOpen = isWordInspectorOpen;
exports.lookupGermanWord = lookupGermanWord;
exports.attachWordInspector = attachWordInspector;
exports.hideWordInspector = hideWordInspector;
exports.openWordInspector = openWordInspector;
exports.openWordInspectorById = openWordInspectorById;
exports.initGlobalWordInspector = initGlobalWordInspector;
});
__def("german-keyboard-bar", function(exports, __req) {
/**
 * Deutsch Workbook — Universal Floating German Keyboard Accessory Bar
 * (src/core/german-keyboard-bar.js)
 *
 * Automatically docks directly above the mobile soft keyboard (via window.visualViewport)
 * whenever ANY eligible <input>, <textarea>, or contenteditable field receives focus
 * anywhere across the entire platform (current A1 apps, #/fsrs, Settings, Word Inspector,
 * modals, and all future A2/B1/B2 modules — zero per-app wiring required!).
 *
 * Keys:
 *   - Default (lowercase):  ä  ö  ü  ß
 *   - Shift ON (uppercase): Ä  Ö  Ü  ẞ  (toggled via right-side upward Shift arrow)
 *
 * Blueprint: word-inspector-fsrs-blueprint/07-universal-german-keyboard-bar/01-universal-keyboard-bar-spec.md
 */
const { audio } = __req("audio");
const { icon } = __req("icons");

const LOWER_CHARS = ['ä', 'ö', 'ü', 'ß'];
const UPPER_CHARS = ['Ä', 'Ö', 'Ü', 'ẞ'];
const ELIGIBLE_INPUT_TYPES = new Set(['', 'text', 'search', 'email', 'url']);
const TAP_SLOP_PX = 10;

let barEl = null;
let charBtns = [];
let shiftBtn = null;
let dismissBtn = null;
let activeInput = null;
let isVisible = false;
let isUpper = false;
let hideTimer = null;
let scrollTimer = null;
let rafId = 0;
let initialized = false;

/**
 * Returns true if `el` should trigger the floating German keyboard accessory bar.
 * Excludes numeric/range/file/checkbox/radio/date/password/readonly/disabled fields
 * and any element opted out via [data-no-umlaut-bar="true"].
 * @param {EventTarget | null} el
 */
function isEligibleGermanInput(el) {
  if (!el || !(el instanceof HTMLElement)) return false;
  if (el.closest('#dw-kbd-bar')) return false;
  if (el.closest('[data-no-umlaut-bar="true"]')) return false;
  if (el.disabled || el.readOnly) return false;
  if (el.tagName === 'TEXTAREA') return true;
  if (el.tagName === 'INPUT') {
    const type = (el.getAttribute('type') || 'text').toLowerCase().trim();
    return ELIGIBLE_INPUT_TYPES.has(type);
  }
  if (el.isContentEditable) return true;
  return false;
}

function renderKeyLabels() {
  const chars = isUpper ? UPPER_CHARS : LOWER_CHARS;
  for (let i = 0; i < charBtns.length; i++) {
    const btn = charBtns[i];
    const ch = chars[i];
    btn.textContent = ch;
    btn.dataset.char = ch;
    btn.setAttribute('aria-label', `জার্মান অক্ষর ${ch} লিখুন`);
  }
  if (shiftBtn) {
    shiftBtn.classList.toggle('is-active', isUpper);
    shiftBtn.setAttribute('aria-pressed', isUpper ? 'true' : 'false');
    shiftBtn.setAttribute(
      'aria-label',
      isUpper ? 'ছোট হাতের অক্ষর চালু করুন (ä ö ü ß)' : 'বড় হাতের অক্ষর চালু করুন (Ä Ö Ü ẞ)'
    );
  }
}

function setUpper(nextUpper) {
  isUpper = Boolean(nextUpper);
  renderKeyLabels();
}

function clearViewportCssVars() {
  const root = document.documentElement;
  root.style.removeProperty('--dw-vv-h');
  root.style.removeProperty('--dw-kb-offset');
  root.style.removeProperty('--dw-kbd-bar-h');
}

function applyViewportPosition() {
  if (!barEl || !isVisible) return;
  if (activeInput && !activeInput.isConnected) {
    hideGermanKeyboardBar();
    return;
  }
  const root = document.documentElement;
  const barH = barEl.offsetHeight || 56;
  const vv = window.visualViewport;
  if (vv) {
    const kbOffset = Math.max(0, Math.round(window.innerHeight - (vv.height + vv.offsetTop)));
    const visH = Math.max(220, Math.round(vv.height));
    barEl.style.bottom = `${kbOffset}px`;
    barEl.style.left = `${Math.max(0, Math.round(vv.offsetLeft))}px`;
    barEl.style.width = `${Math.round(vv.width)}px`;
    barEl.classList.toggle('has-soft-kb', kbOffset >= 20);
    root.style.setProperty('--dw-vv-h', `${visH}px`);
    root.style.setProperty('--dw-kb-offset', `${kbOffset}px`);
    root.style.setProperty('--dw-kbd-bar-h', `${barH}px`);
  } else {
    barEl.style.bottom = '0px';
    barEl.style.left = '0px';
    barEl.style.width = '100%';
    barEl.classList.remove('has-soft-kb');
    root.style.setProperty('--dw-kb-offset', '0px');
    root.style.setProperty('--dw-kbd-bar-h', `${barH}px`);
  }
}

function syncViewportPosition() {
  if (!barEl || !isVisible) return;
  if (rafId) return;
  rafId = requestAnimationFrame(() => {
    rafId = 0;
    applyViewportPosition();
  });
}

function ensureInputNotCovered() {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    if (!isVisible || !activeInput || !activeInput.isConnected || !barEl) return;
    const vv = window.visualViewport;
    const viewHeight = vv ? vv.height : window.innerHeight;
    const barHeight = barEl.offsetHeight || 56;
    // Leave ~74px breathing room below the input so Check/Hint/Skip buttons stay visible above #dw-kbd-bar!
    const safeBottom = viewHeight - barHeight - 74;
    const rect = activeInput.getBoundingClientRect();
    const main = document.getElementById('dw-main');
    if (main && main.contains(activeInput) && main.scrollHeight > main.clientHeight + 2) {
      if (rect.bottom > safeBottom) {
        main.scrollBy({ top: rect.bottom - safeBottom, behavior: 'smooth' });
      } else if (rect.top < 62) {
        main.scrollBy({ top: rect.top - 68, behavior: 'smooth' });
      }
      return;
    }
    if (rect.bottom > safeBottom) {
      try { window.scrollBy({ top: rect.bottom - safeBottom, behavior: 'smooth' }); } catch { /* ignore */ }
    } else if (rect.top < 62) {
      try { window.scrollBy({ top: rect.top - 68, behavior: 'smooth' }); } catch { /* ignore */ }
    }
  }, 190);
}

function insertCharIntoInput(el, ch) {
  if (!el || !el.isConnected || el.disabled || el.readOnly) {
    hideGermanKeyboardBar();
    return;
  }

  if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
    let start = null;
    let end = null;
    try {
      start = el.selectionStart;
      end = el.selectionEnd;
    } catch {
      start = null;
      end = null;
    }

    const val = el.value || '';
    const s = typeof start === 'number' ? start : val.length;
    const e = typeof end === 'number' ? end : s;

    if (typeof el.maxLength === 'number' && el.maxLength > 0) {
      if (val.length - (e - s) + ch.length > el.maxLength) return;
    }

    let inserted = false;
    if (typeof start === 'number' && typeof el.setRangeText === 'function') {
      try {
        el.setRangeText(ch, s, e, 'end');
        inserted = true;
      } catch {
        inserted = false;
      }
    }
    if (!inserted) {
      el.value = val.slice(0, s) + ch + val.slice(e);
      const nextPos = s + ch.length;
      try {
        el.setSelectionRange(nextPos, nextPos);
      } catch { /* ignore for input types without selection API */ }
    }

    if (document.activeElement !== el) {
      try { el.focus({ preventScroll: true }); } catch { el.focus(); }
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    audio.sfx.tap();
    return;
  }

  if (el.isContentEditable) {
    if (document.activeElement !== el) {
      try { el.focus({ preventScroll: true }); } catch { el.focus(); }
    }
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      if (el.contains(range.commonAncestorContainer)) {
        range.deleteContents();
        const node = document.createTextNode(ch);
        range.insertNode(node);
        range.setStartAfter(node);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      } else {
        el.appendChild(document.createTextNode(ch));
      }
    } else {
      el.appendChild(document.createTextNode(ch));
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    audio.sfx.tap();
  }
}

function bindFocusSafeTap(btn, onTrigger) {
  let downX = 0;
  let downY = 0;
  let pointerActive = false;
  let moved = false;
  let lastHandledAt = 0;

  // CRITICAL: preventDefault on pointerdown & mousedown prevents focus loss and soft-keyboard flicker!
  btn.addEventListener('mousedown', (e) => {
    e.preventDefault();
  });

  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    pointerActive = true;
    moved = false;
    downX = e.clientX;
    downY = e.clientY;
    btn.classList.add('is-pressed');
  });

  btn.addEventListener('pointermove', (e) => {
    if (!pointerActive) return;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > TAP_SLOP_PX) {
      moved = true;
      btn.classList.remove('is-pressed');
    }
  });

  const endPress = () => {
    pointerActive = false;
    btn.classList.remove('is-pressed');
  };

  btn.addEventListener('pointercancel', endPress);
  btn.addEventListener('pointerleave', () => {
    btn.classList.remove('is-pressed');
  });

  btn.addEventListener('pointerup', (e) => {
    const wasActive = pointerActive;
    const wasMoved = moved;
    endPress();
    if (!wasActive || wasMoved) return;
    e.preventDefault();
    lastHandledAt = Date.now();
    onTrigger();
  });

  // Accessibility fallback (keyboard Enter/Space or synthetic click() in tests)
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (Date.now() - lastHandledAt < 350) return;
    onTrigger();
  });
}

function ensureDom() {
  if (barEl) return;

  barEl = document.createElement('div');
  barEl.id = 'dw-kbd-bar';
  barEl.className = 'dw-kbd-bar';
  barEl.setAttribute('role', 'toolbar');
  barEl.setAttribute('aria-label', 'জার্মান বিশেষ অক্ষর কিবোর্ড বার');
  barEl.setAttribute('data-wi-no-inspect', 'true');
  barEl.hidden = true;

  // Prevent background drag/click inside the bar container from blurring the active input
  barEl.addEventListener('mousedown', (e) => e.preventDefault());
  barEl.addEventListener('pointerdown', (e) => e.preventDefault());

  const inner = document.createElement('div');
  inner.className = 'dw-kbd-inner';

  const keysGroup = document.createElement('div');
  keysGroup.className = 'dw-kbd-keys';

  charBtns = LOWER_CHARS.map((ch) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.tabIndex = -1;
    btn.className = 'dw-kbd-key';
    btn.textContent = ch;
    btn.dataset.char = ch;
    bindFocusSafeTap(btn, () => {
      const target = (activeInput && activeInput.isConnected)
        ? activeInput
        : (isEligibleGermanInput(document.activeElement) ? document.activeElement : null);
      if (!target) {
        hideGermanKeyboardBar();
        return;
      }
      activeInput = target;
      insertCharIntoInput(target, btn.dataset.char || ch);
    });
    keysGroup.appendChild(btn);
    return btn;
  });

  const divider = document.createElement('span');
  divider.className = 'dw-kbd-divider';
  divider.setAttribute('aria-hidden', 'true');

  shiftBtn = document.createElement('button');
  shiftBtn.type = 'button';
  shiftBtn.tabIndex = -1;
  shiftBtn.id = 'dw-kbd-shift';
  shiftBtn.className = 'dw-kbd-shift';
  shiftBtn.innerHTML = icon('shift', 19, 'dw-kbd-shift-ic');
  bindFocusSafeTap(shiftBtn, () => {
    setUpper(!isUpper);
    audio.sfx.tap();
  });

  dismissBtn = document.createElement('button');
  dismissBtn.type = 'button';
  dismissBtn.tabIndex = -1;
  dismissBtn.id = 'dw-kbd-dismiss';
  dismissBtn.className = 'dw-kbd-dismiss';
  dismissBtn.setAttribute('aria-label', 'কিবোর্ড নামান');
  dismissBtn.innerHTML = icon('chevron-down', 18);
  bindFocusSafeTap(dismissBtn, () => {
    audio.sfx.tap();
    const target = activeInput || document.activeElement;
    if (target && typeof target.blur === 'function') target.blur();
    hideGermanKeyboardBar();
  });

  inner.appendChild(keysGroup);
  inner.appendChild(divider);
  inner.appendChild(shiftBtn);
  inner.appendChild(dismissBtn);
  barEl.appendChild(inner);
  document.body.appendChild(barEl);

  renderKeyLabels();
}

function showFor(el) {
  ensureDom();
  clearTimeout(hideTimer);
  const switchedInput = activeInput !== el;
  activeInput = el;

  if (!isVisible) {
    isVisible = true;
    setUpper(false);
    barEl.hidden = false;
    barEl.classList.add('is-open');
    document.documentElement.classList.add('dw-kbd-open');
  }

  applyViewportPosition();
  if (switchedInput) ensureInputNotCovered();
}

/** Immediately hides the floating German keyboard accessory bar and resets Shift to lowercase. */
function hideGermanKeyboardBar() {
  clearTimeout(hideTimer);
  clearTimeout(scrollTimer);
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  activeInput = null;
  clearViewportCssVars();
  if (!isVisible) return;
  isVisible = false;
  setUpper(false);
  document.documentElement.classList.remove('dw-kbd-open');
  if (barEl) {
    barEl.classList.remove('is-open', 'has-soft-kb');
    barEl.hidden = true;
  }
}

/** Installs global focus delegation & visualViewport docking once at app boot. */
function initGermanKeyboardBar() {
  if (initialized) return;
  initialized = true;
  ensureDom();

  document.addEventListener('focusin', (e) => {
    const target = e.target;
    if (isEligibleGermanInput(target)) {
      showFor(target);
    } else if (isVisible && !(target instanceof HTMLElement && target.closest('#dw-kbd-bar'))) {
      hideGermanKeyboardBar();
    }
  }, true);

  document.addEventListener('focusout', () => {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      const ae = document.activeElement;
      if (isEligibleGermanInput(ae)) {
        showFor(ae);
      } else {
        hideGermanKeyboardBar();
      }
    }, 120);
  }, true);

  // Guard against Enter-triggered DOM re-renders that destroy the active input without focusout
  document.addEventListener('keydown', (e) => {
    if (!isVisible) return;
    if (e.key === 'Escape') {
      if (activeInput && typeof activeInput.blur === 'function') activeInput.blur();
      hideGermanKeyboardBar();
      return;
    }
    if (e.key === 'Enter') {
      setTimeout(() => {
        if (!isVisible) return;
        const ae = document.activeElement;
        if (!activeInput || !activeInput.isConnected || !isEligibleGermanInput(ae)) {
          hideGermanKeyboardBar();
        }
      }, 60);
    }
  }, true);

  // Sync smoothly with Android soft keyboard opening/closing/resizing
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncViewportPosition);
    window.visualViewport.addEventListener('scroll', syncViewportPosition);
  }
  window.addEventListener('resize', syncViewportPosition);
}
exports.isEligibleGermanInput = isEligibleGermanInput;
exports.hideGermanKeyboardBar = hideGermanKeyboardBar;
exports.initGermanKeyboardBar = initGermanKeyboardBar;
});
__def("fsrs-modes", function(exports, __req) {
/**
 * Deutsch Workbook — 4 Smart Anki FSRS Study Mode Renderers & Validators (src/views/fsrs-modes.js)
 *
 * Modes:
 *   1. Buchstabieren (Disambiguated Lemma-First Active Spelling w/ capitalization coach)
 *   2. Flashcard     (Spoiler-Free Active Recall + Full 4-Tense / Example / Context Reveal)
 *   3. Verb-Form     (Explicit Pronoun + Tense Drill w/ Dual-Box for Trennbare Verben!)
 *   4. Artikel       (Color-Masked der / die / das + Plural Mastery Drill)
 */
const { cleanFormForSpeech } = __req("german-morphology");
const { computeLiveSentenceSlots } = __req("sentence-diff");
const { VERB_TENSES, buildVerbMatrixRows } = __req("verb-matrix-engine");
const { normalizeChainStepInput, formatChainLockMessageBn, computeChainRecommendedRating } = __req("verb-practice-chain");

function requiresArticleForCard(card) {
  if (!card || card.isSentence) return false;
  const art = String(card.article || '').trim().toLowerCase();
  return card.pos === 'noun' && (art === 'der' || art === 'die' || art === 'das');
}

function getBuchstabierenTarget(card) {
  if (!card) return '';
  if (requiresArticleForCard(card)) {
    return `${String(card.article).trim().toLowerCase()} ${String(card.word || '').trim()}`;
  }
  return String(card.word || '').trim();
}

function getNounSuffixCoachBn(word, article) {
  const low = String(word || '').toLowerCase();
  const art = String(article || '').toLowerCase();
  if (/(ung|heit|keit|schaft|tion|tät|in)$/.test(low)) {
    return 'প্রত্যয় টিপস: -ung / -heit / -keit / -tion / -in → সবসময় ◆ die!';
  }
  if (/(chen|lein|ment|um)$/.test(low)) {
    return 'প্রত্যয় টিপস: -chen / -lein / -ment / -um → প্রায় সবসময় ■ das!';
  }
  if (art === 'der') return 'মনে রাখুন: ● der (পুংলিঙ্গ / Maskulin) — আর্টিকেলসহ শব্দটি ২ বার শুনুন।';
  if (art === 'die') return 'মনে রাখুন: ◆ die (স্ত্রীলিঙ্গ / Feminin) — আর্টিকেলসহ শব্দটি ২ বার শুনুন।';
  if (art === 'das') return 'মনে রাখুন: ■ das (ক্লীবলিঙ্গ / Neutrum) — আর্টিকেলসহ শব্দটি ২ বার শুনুন।';
  return '';
}

function getBuchstabierenInstruction(card) {
  if (card.pos === 'modal') return 'মোডাল ক্রিয়া · মূল রূপ (Infinitiv) লিখুন';
  if (card.pos === 'verb' && card.verbForms?.separable) return 'বিচ্ছিন্ন ক্রিয়া (Trennbares Verb) · মূল রূপ লিখুন';
  if (card.pos === 'verb') return 'ক্রিয়া (Verb) · মূল রূপ (Infinitiv) লিখুন';
  if (requiresArticleForCard(card)) return 'বিশেষ্য (Nomen) · আর্টিকেলসহ লিখুন (der / die / das)';
  if (card.pos === 'noun') return 'বিশেষ্য (Nomen) · মূল শব্দ লিখুন';
  return `${card.posBn || 'জার্মান শব্দ'} · মূল রূপ লিখুন`;
}

/**
 * Cleanly normalizes whitespace while STRICTLY preserving the leading German article!
 * Nouns with articles MUST be typed WITH their article (der / die / das) to pass.
 */
function normalizeBuchInput(raw) {
  return String(raw || '').replace(/\s+/g, ' ').trim();
}

/**
 * Strict, pedagogical Buchstabieren validator:
 *  - For nouns with der/die/das: typing the noun WITHOUT its article NEVER passes!
 *  - Gives targeted Bengali coaching for missing-article, wrong-article, wrong-spelling, and capitalization.
 */
function gradeBuchstabierenAnswer(rawInput, card, { hintsUsed = 0 } = {}) {
  const clean = normalizeBuchInput(rawInput);
  const expWord = String(card?.word || '').trim();
  const needsArt = requiresArticleForCard(card);

  if (!needsArt) {
    if (clean && clean.toLowerCase() === expWord.toLowerCase()) {
      return {
        ok: true,
        status: 'exact',
        resultText: hintsUsed > 0 ? 'ইঙ্গিতসহ বানান সঠিক হয়েছে!' : 'বানান ১০০% সঠিক!',
        capCoachText: (card?.pos === 'noun' && /^[a-zäöü]/.test(clean))
          ? `টিপস: জার্মান বিশেষ্য সবসময় বড় হাতে শুরু হয় — ${expWord}`
          : '',
        recommendedRating: hintsUsed === 0 ? 3 : 2
      };
    }
    return {
      ok: false,
      status: clean ? 'wrong' : 'empty',
      resultText: clean ? `বানানে ভুল আছে — সঠিক উত্তর: ${expWord}` : `সঠিক উত্তর: ${expWord}`,
      capCoachText: '',
      recommendedRating: 1
    };
  }

  const expArt = String(card.article).trim().toLowerCase();
  const fullTarget = `${expArt} ${expWord}`;
  const artMatch = clean.match(/^(der|die|das)\s+(.+)$/i);

  if (artMatch) {
    const typedArt = artMatch[1].toLowerCase();
    const typedNoun = artMatch[2].trim();
    const artOk = typedArt === expArt;
    const nounOk = typedNoun.toLowerCase() === expWord.toLowerCase();

    if (artOk && nounOk) {
      return {
        ok: true,
        status: 'exact',
        resultText: hintsUsed > 0 ? 'ইঙ্গিতসহ আর্টিকেল ও বানান সঠিক!' : 'দারুণ! আর্টিকেল ও বানান ১০০% সঠিক!',
        capCoachText: /^[a-zäöü]/.test(typedNoun)
          ? `টিপস: জার্মান বিশেষ্য সবসময় বড় হাতে শুরু হয় — ${fullTarget}`
          : '',
        recommendedRating: hintsUsed === 0 ? 3 : 2
      };
    }
    if (!artOk && nounOk) {
      return {
        ok: false,
        status: 'wrong-article',
        resultText: `আর্টিকেল ভুল হয়েছে (${typedArt} নয়, ${expArt} হবে)! সঠিক উত্তর: ${fullTarget}`,
        capCoachText: getNounSuffixCoachBn(expWord, expArt),
        recommendedRating: 1
      };
    }
    if (artOk && !nounOk) {
      return {
        ok: false,
        status: 'wrong-spelling',
        resultText: `আর্টিকেল (${expArt}) সঠিক, কিন্তু শব্দের বানানে ভুল আছে! সঠিক উত্তর: ${fullTarget}`,
        capCoachText: '',
        recommendedRating: 1
      };
    }
    return {
      ok: false,
      status: 'wrong',
      resultText: `আর্টিকেল ও বানান মিলিয়ে নিন — সঠিক উত্তর: ${fullTarget}`,
      capCoachText: getNounSuffixCoachBn(expWord, expArt),
      recommendedRating: 1
    };
  }

  // User typed ONLY the noun without its article — strictly reject (NEVER pass without article!)
  if (clean && clean.toLowerCase() === expWord.toLowerCase()) {
    return {
      ok: false,
      status: 'missing-article',
      resultText: `আর্টিকেল বাদ পড়েছে! শুধু „${expWord}“ লিখলে পাস হবে না — আর্টিকেলসহ লিখুন: ${fullTarget}`,
      capCoachText: getNounSuffixCoachBn(expWord, expArt),
      recommendedRating: 1
    };
  }

  return {
    ok: false,
    status: clean ? 'wrong' : 'empty',
    resultText: clean
      ? `আর্টিকেলসহ (der/die/das) সঠিক উত্তর: ${fullTarget}`
      : `সঠিক উত্তর: ${fullTarget}`,
    capCoachText: getNounSuffixCoachBn(expWord, expArt),
    recommendedRating: 1
  };
}

function renderLetterSlots(target, typed, esc, opts = {}) {
  const requireArticle = Boolean(opts?.requireArticle);
  const chars = Array.from(target || '');
  const tChars = Array.from(typed || '');

  const renderCharBox = (ch, i) => {
    if (ch === ' ') return `<span class="dw-buch-space"></span>`;
    if (ch === '-') return `<span class="dw-buch-ch is-ok" style="min-width:18px;padding:0 3px">-</span>`;
    const u = tChars[i];
    let cls = '';
    let disp = '_';
    if (u !== undefined) {
      disp = u;
      cls = u.toLowerCase() === ch.toLowerCase() ? 'is-ok' : 'is-bad';
    } else if (i === tChars.length) {
      cls = 'is-cur';
    }
    return `<span class="dw-buch-ch ${cls}">${esc(disp)}</span>`;
  };

  if (requireArticle) {
    const spIdx = chars.indexOf(' ');
    if (spIdx > 0) {
      const artHtml = chars.slice(0, spIdx).map((ch, i) => renderCharBox(ch, i)).join('');
      const wordHtml = chars.slice(spIdx + 1).map((ch, j) => renderCharBox(ch, spIdx + 1 + j)).join('');
      return `
        <div class="dw-buch-slots" aria-label="আর্টিকেল ও বানান অক্ষর বক্স">
          <span class="dw-buch-art-group" title="আর্টিকেল (der / die / das)">
            <span class="dw-buch-art-tag dw-bn">আর্টিকেল</span>
            ${artHtml}
          </span>
          <span class="dw-buch-word-group">${wordHtml}</span>
        </div>
      `;
    }
  }

  return `
    <div class="dw-buch-slots" aria-label="বানান অক্ষর বক্স">
      ${chars.map((ch, i) => renderCharBox(ch, i)).join('')}
    </div>
  `;
}

function renderBuchstabierenFront(card, typedVal, revealed, esc, icon) {
  const needsArt = requiresArticleForCard(card);
  const target = getBuchstabierenTarget(card);
  const normTyped = normalizeBuchInput(typedVal);
  return `
    <div data-wi-no-inspect="true">
      <div style="text-align:center;padding:2px 4px 6px">
        <span class="dw-badge ${needsArt ? 'dw-badge-warn' : 'dw-badge-spec'}" style="margin-bottom:6px">${esc(getBuchstabierenInstruction(card))}</span>
        <div class="dw-bn" style="font-size:1.18rem;font-weight:800;color:var(--text-primary);margin-top:2px;line-height:1.38">
          ${esc(card.meaningBn || 'অডিও শুনে জার্মান শব্দটি বানান করুন')}
        </div>
        <div style="margin-top:6px;display:flex;justify-content:center;gap:8px">
          <button type="button" class="dw-audio-pill" id="dw-fsrs-hear">${icon('volume', 15)}<span>শুনুন</span></button>
          <button type="button" class="dw-audio-pill" id="dw-fsrs-hear-slow"><span>0.7x</span></button>
        </div>
      </div>

      <div id="dw-buch-slots-wrap">${renderLetterSlots(target, normTyped, esc, { requireArticle: needsArt })}</div>

      <input type="text" id="dw-buch-input" class="dw-input allow-select" value="${esc(typedVal)}" placeholder="${needsArt ? 'আর্টিকেলসহ লিখুন (যেমন: der / die / das + শব্দ)…' : 'মূল জার্মান বানান লিখুন…'}" autocomplete="off" autocapitalize="none" spellcheck="false" />

      ${!revealed ? `
        <div style="display:grid;grid-template-columns:1fr 1.3fr;gap:8px;margin-top:8px">
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-buch-hint" style="min-height:42px;font-size:0.8rem">${icon('lightbulb', 15)}<span>+১ অক্ষর ইঙ্গিত</span></button>
          <button type="button" class="dw-btn dw-btn-primary" id="dw-buch-check" style="min-height:42px;font-size:0.82rem">${icon('check-circle', 15)}<span>যাচাই করুন</span></button>
        </div>
      ` : ''}
    </div>
  `;
}

function renderFlashcardFront(card, hideArticle, revealed, esc, ui, icon) {
  const displayWord = card.verbForms?.displayInf || card.word;
  const frontWordHtml = (card.article && !hideArticle)
    ? ui.renderNounBadge({ article: card.article, gender: card.gender, noun: card.word, plural: '' })
    : `<span style="font-size:1.42rem;font-weight:800;color:var(--text-primary)">${esc(displayWord)}</span>`;

  return `
    <div data-wi-no-inspect="true" style="text-align:center;padding:10px 6px">
      <div style="margin-bottom:6px">${frontWordHtml}</div>
      <div class="dw-pron-bn" style="margin-top:4px"><span class="dw-pron-tag">উচ্চারণ</span>${esc(card.pronBn)}</div>
      <div style="margin-top:10px;display:flex;justify-content:center;gap:8px;flex-wrap:wrap">
        <button type="button" class="dw-audio-pill" id="dw-fsrs-hear">${icon('volume', 15)}<span>শুনুন</span></button>
        <button type="button" class="dw-audio-pill" id="dw-fsrs-hear-slow"><span>0.7x</span></button>
        ${card.article ? `
          <button type="button" class="dw-chip ${hideArticle ? 'is-active' : ''}" id="dw-fsrs-hide-art" style="min-height:34px;font-size:0.74rem;padding:4px 10px">
            ${hideArticle ? 'আর্টিকেল লুকানো' : 'আর্টিকেল দেখানো'}
          </button>
        ` : ''}
      </div>
      ${!revealed ? `
        <button type="button" class="dw-btn dw-btn-primary dw-btn-full" id="dw-fsrs-reveal" style="margin-top:14px">
          ${icon('check-circle', 17)}<span>বাংলা অর্থ ও বিবরণ দেখুন</span>
        </button>
      ` : ''}
    </div>
  `;
}

/**
 * Deterministically picks a pedagogically appropriate Pronoun + Tense target for a Verb card.
 */
function buildVerbDrillPrompt(card, seedOffset = 0) {
  const vf = card.verbForms;
  if (!vf) return null;
  const reps = Number(card.reps) || 0;
  const hash = (Array.from(card.id).reduce((s, ch) => s + ch.charCodeAt(0), 0) + reps + seedOffset);

  let tense = 'praesens';
  if (reps === 2) tense = 'perfekt';
  else if (reps >= 3) {
    const cycle = ['praesens', 'perfekt', 'praeteritum', ...(vf.imperativ ? ['imperativ'] : [])];
    tense = cycle[hash % cycle.length];
  }

  if (tense === 'imperativ' && vf.imperativ) {
    const pickSie = hash % 2 === 1;
    const pron = pickSie ? 'Sie (আপনি)' : 'du (তুমি)';
    const expected = pickSie ? vf.imperativ.Sie : vf.imperativ.du;
    return {
      tense: 'imperativ',
      tenseLabel: 'Imperativ (আদেশ/অনুরোধ)',
      pron,
      expected,
      expectedClean: expected.replace(/!$/, '').trim(),
      isSplit: false,
      speakAnswer: expected
    };
  }

  // Prioritize du and er/sie/es where stem-vowel changes occur!
  const prons = tense === 'perfekt'
    ? ['ich', 'du', 'er/sie/es', 'wir']
    : ['du', 'er/sie/es', 'ich', 'ihr', 'wir'];
  const pron = prons[hash % prons.length];
  const table = tense === 'perfekt' ? vf.perfekt : tense === 'praeteritum' ? vf.praeteritum : vf.praesens;
  const expected = table[pron];
  const isSplit = tense !== 'perfekt' && vf.separable && expected.includes('…');
  const [partA = expected, partB = ''] = isSplit ? expected.split('…').map((s) => s.trim()) : [expected, ''];

  const tenseLabels = {
    praesens: 'Präsens (বর্তমান কাল)',
    perfekt: 'Perfekt (কথ্য অতীত)',
    praeteritum: 'Präteritum (লিখিত অতীত)'
  };

  return {
    tense,
    tenseLabel: tenseLabels[tense],
    pron,
    pronShort: pron.split('/')[0],
    expected,
    expectedClean: cleanFormForSpeech(expected),
    isSplit,
    partA,
    partB,
    auxiliary: vf.auxiliary,
    partizip2: vf.partizip2,
    speakAnswer: `${pron.split('/')[0]} ${cleanFormForSpeech(expected)}`
  };
}

function checkVerbDrillAnswer(prompt, rawA, rawB = '') {
  if (!prompt) return { ok: false, feedbackBn: '' };
  const a = String(rawA || '').trim().toLowerCase().replace(/!$/, '');
  const b = String(rawB || '').trim().toLowerCase().replace(/!$/, '');
  const combined = prompt.isSplit ? `${a} ${b}`.replace(/\s+/g, ' ').trim() : a;
  const exp = prompt.expectedClean.toLowerCase();
  const expWithPron = prompt.pronShort ? `${prompt.pronShort} ${exp}` : exp;

  if (combined === exp || combined === expWithPron || (prompt.isSplit && a === exp)) {
    return { ok: true, feedbackBn: 'দারুণ! কনজুগেশন ১০০% সঠিক!' };
  }

  // Helpful auxiliary coaching for Perfekt (haben vs sein!)
  if (prompt.tense === 'perfekt' && prompt.partizip2 && combined.includes(prompt.partizip2.toLowerCase())) {
    const wrongAux = prompt.auxiliary === 'sein' ? 'haben' : 'sein';
    return {
      ok: false,
      feedbackBn: `Partizip II (${prompt.partizip2}) সঠিক! তবে এখানে ${wrongAux} নয়, ${prompt.auxiliary} বসে: ${prompt.expectedClean}`
    };
  }

  return { ok: false, feedbackBn: `সঠিক রূপ: ${prompt.expected}` };
}

function renderVerbFormFront(card, prompt, typedA, typedB, revealed, esc, icon) {
  return `
    <div data-wi-no-inspect="true">
      <div class="dw-add-kind-row" style="margin-bottom:10px;grid-template-columns:repeat(3,1fr)" role="tablist" aria-label="ভার্ব প্র্যাকটিস ধরন">
        <button type="button" role="tab" aria-selected="false" class="dw-add-kind-btn" data-vsub="chain">সব ফর্ম ★</button>
        <button type="button" role="tab" aria-selected="false" class="dw-add-kind-btn" data-vsub="matrix">পূর্ণ টেবিল</button>
        <button type="button" role="tab" aria-selected="true" class="dw-add-kind-btn is-active" data-vsub="single">১টি ফর্ম</button>
      </div>
      <div style="text-align:center;padding:4px 4px 10px">
        <div style="display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin-bottom:8px">
          <span class="dw-badge dw-badge-spec">${icon('zap', 12)} ভার্ব ফর্ম ড্রিল</span>
          <span class="dw-badge dw-badge-plan">${esc(prompt.tenseLabel)}</span>
        </div>
        <div class="dw-bn" style="font-size:0.86rem;color:var(--text-secondary)">
          মূল ক্রিয়া: <strong style="color:var(--text-primary)">${esc(card.verbForms?.displayInf || card.word)}</strong> (${esc(card.meaningBn)})
        </div>
        <div style="margin-top:8px;font-size:1.2rem;font-weight:800;color:var(--brand-primary)">
          ${esc(prompt.pron)} + ${esc(card.word)} = ?
        </div>
      </div>

      ${prompt.isSplit ? `
        <div class="dw-vform-split">
          <input type="text" id="dw-vform-a" class="dw-input allow-select" value="${esc(typedA)}" placeholder="ক্রিয়া (যেমন: steht)" autocomplete="off" autocapitalize="none" spellcheck="false" />
          <span style="font-weight:800;color:var(--text-muted)">…</span>
          <input type="text" id="dw-vform-b" class="dw-input allow-select" value="${esc(typedB)}" placeholder="অংশ (${esc(prompt.partB.slice(0, 2))}…)" autocomplete="off" autocapitalize="none" spellcheck="false" style="max-width:115px" />
        </div>
      ` : `
        <input type="text" id="dw-vform-a" class="dw-input allow-select" value="${esc(typedA)}" placeholder="${prompt.tense === 'perfekt' ? 'যেমন: habe gemacht / bin gegangen' : 'সঠিক ভার্ব রূপ লিখুন…'}" autocomplete="off" autocapitalize="none" spellcheck="false" />
      `}

      ${!revealed ? `
        <div style="display:flex;gap:8px;margin-top:8px">
          <button type="button" class="dw-btn dw-btn-primary" id="dw-vform-check" style="flex:1;min-height:42px;font-size:0.82rem">${icon('check-circle', 15)}<span>যাচাই করুন</span></button>
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-fsrs-reveal" style="min-height:42px;font-size:0.82rem"><span>উত্তর দেখুন</span></button>
        </div>
      ` : ''}
    </div>
  `;
}

function renderArtikelFront(card, pickedArt, revealed, esc, icon) {
  const choices = card.gender === 'pl'
    ? [
        { k: 'der', g: 'm', sym: '●', sub: 'পুংলিঙ্গ' },
        { k: 'die', g: 'f', sym: '◆', sub: 'স্ত্রীলিঙ্গ' },
        { k: 'das', g: 'n', sym: '■', sub: 'ক্লীবলিঙ্গ' },
        { k: 'pl',  g: 'pl', sym: '▲', sub: 'বহুবচন (die)' }
      ]
    : [
        { k: 'der', g: 'm', sym: '●', sub: 'পুংলিঙ্গ' },
        { k: 'die', g: 'f', sym: '◆', sub: 'স্ত্রীলিঙ্গ' },
        { k: 'das', g: 'n', sym: '■', sub: 'ক্লীবলিঙ্গ' }
      ];

  const correctKey = card.gender === 'pl' ? 'pl' : card.article;

  return `
    <div data-wi-no-inspect="true" style="text-align:center;padding:8px 4px">
      <span class="dw-badge dw-badge-spec" style="margin-bottom:8px">আর্টিকেল ড্রিল (der / die / das)</span>
      <div style="font-size:1.45rem;font-weight:800;color:var(--text-primary);margin-top:4px">
        <span style="color:var(--text-muted)">___</span> ${esc(card.word)}
      </div>
      <div class="dw-bn" style="font-size:0.95rem;font-weight:700;color:var(--text-secondary);margin-top:4px">${esc(card.meaningBn)}</div>
      <div style="margin:8px 0 12px;display:flex;justify-content:center">
        <button type="button" class="dw-audio-pill" id="dw-fsrs-hear-noun-only">${icon('volume', 15)}<span>শব্দ শুনুন</span></button>
      </div>

      <div class="dw-art-drill-grid">
        ${choices.map((ch) => {
          let stateCls = '';
          if (revealed) {
            if (ch.k === correctKey) stateCls = 'is-ok';
            else if (pickedArt === ch.k) stateCls = 'is-bad';
          }
          return `
            <button type="button" class="dw-art-drill-btn dw-g-${ch.g} ${stateCls}" data-art-pick="${ch.k}" ${revealed ? 'disabled' : ''}>
              <strong style="font-size:1rem">${ch.sym} ${ch.k === 'pl' ? 'die (Pl.)' : ch.k}</strong>
              <span class="dw-bn" style="font-size:0.72rem;opacity:0.86">${ch.sub}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderRichRevealedBack(card, {
  resultOk = null,
  resultText = '',
  capCoachText = '',
  activeTense = 'praesens',
  ratings = [],
  recommendedRating = null,
  esc,
  ui,
  icon
}) {
  const vf = card.verbForms;
  let verbMiniHtml = '';
  if (vf) {
    const tenses = [
      ['praesens', 'Präsens'],
      ['perfekt', 'Perfekt'],
      ['praeteritum', 'Präteritum'],
      ['imperativ', 'Imperativ']
    ];
    const table = activeTense === 'perfekt'
      ? vf.perfekt
      : activeTense === 'praeteritum'
        ? vf.praeteritum
        : activeTense === 'imperativ'
          ? vf.imperativ
          : vf.praesens;

    const rows = activeTense === 'imperativ'
      ? (vf.imperativ ? [['du', vf.imperativ.du], ['ihr', vf.imperativ.ihr], ['Sie', vf.imperativ.Sie]] : [])
      : ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'].map((p) => [p, table?.[p]]).filter(([, f]) => f);

    verbMiniHtml = `
      <div style="margin-top:10px">
        <div class="dw-wi-tense-row">
          ${tenses.map(([tk, lbl]) => `
            <button type="button" class="dw-wi-tense-btn ${activeTense === tk ? 'is-active' : ''}" data-fsrs-tense="${tk}">${lbl}</button>
          `).join('')}
        </div>
        ${activeTense === 'perfekt' ? `<div style="margin-bottom:6px;display:flex;gap:5px;flex-wrap:wrap"><span class="dw-badge ${vf.auxiliary === 'sein' ? 'dw-badge-warn' : 'dw-badge-spec'}">Hilfsverb: ${esc(vf.auxiliary)}</span><span class="dw-badge dw-badge-plan">Partizip II: ${esc(vf.partizip2)}</span></div>` : ''}
        ${rows.length ? `
          <div class="dw-wi-conj-grid">
            ${rows.map(([p, f]) => {
              const say = activeTense === 'imperativ' ? f : `${p.split('/')[0]} ${cleanFormForSpeech(f)}`;
              return `
                <button type="button" class="dw-wi-conj-cell" data-fsrs-say="${esc(say)}">
                  <span class="dw-wi-conj-p">${esc(p)}</span>
                  <strong class="dw-wi-conj-f">${esc(f)}</strong>
                </button>
              `;
            }).join('')}
          </div>
        ` : `<div class="dw-bn" style="font-size:0.8rem;color:var(--text-muted)">মোডাল ক্রিয়ার Imperativ হয় না।</div>`}
      </div>
    `;
  }

  const boxBg = resultOk === true
    ? 'var(--state-success-bg)'
    : resultOk === false
      ? 'var(--state-error-bg)'
      : 'var(--bg-elevated)';
  const boxBorder = resultOk === true
    ? 'var(--state-success)'
    : resultOk === false
      ? 'var(--state-error)'
      : 'var(--border-strong)';

  return `
    <div class="dw-reveal-smooth" style="padding:12px;border-radius:var(--radius-sm);background:${boxBg};border:1.5px solid ${boxBorder}">
      ${resultText ? `
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:6px">
          <div class="dw-bn" style="font-size:0.82rem;font-weight:800;color:${resultOk ? 'var(--state-success)' : 'var(--state-error)'};flex:1">${esc(resultText)}</div>
          ${resultOk === false ? `<button type="button" class="dw-wi-alt-pill dw-bn" id="dw-buch-retry">আবার লিখুন</button>` : ''}
        </div>
      ` : ''}
      ${capCoachText ? `<div class="dw-bn" style="font-size:0.78rem;color:var(--brand-primary);margin-bottom:6px">${esc(capCoachText)}</div>` : ''}

      <div style="font-size:1.14rem;font-weight:800;color:var(--text-primary)">
        ${card.article
          ? ui.renderNounBadge({ article: card.article, gender: card.gender, noun: card.word, plural: card.plural })
          : esc(vf?.displayInf || card.word)}
      </div>
      <div class="dw-pron-bn" style="margin-top:4px"><span class="dw-pron-tag">উচ্চারণ</span>${esc(card.pronBn)}</div>
      ${card.meaningBn ? `<div class="dw-bn" style="font-size:0.98rem;font-weight:800;color:var(--text-primary);margin-top:5px">${esc(card.meaningBn)}</div>` : ''}

      ${verbMiniHtml}

      ${card.exampleDe ? `
        <div style="margin-top:9px;padding-top:8px;border-top:1px solid var(--border-subtle)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
            <div style="font-size:0.86rem;font-weight:800;color:var(--text-primary)">„${esc(card.exampleDe)}“</div>
            <button type="button" class="dw-audio-pill" data-fsrs-say="${esc(card.exampleDe)}" style="min-height:32px;min-width:32px;padding:4px">${icon('volume', 14)}</button>
          </div>
          ${card.exampleBn ? `<div class="dw-bn" style="font-size:0.82rem;color:var(--text-secondary);margin-top:2px">${esc(card.exampleBn)}</div>` : ''}
        </div>
      ` : ''}

      ${card.ctxDe && card.ctxDe !== card.exampleDe ? `
        <div class="dw-bn" style="margin-top:7px;padding:6px 9px;border-radius:var(--radius-xs);background:var(--bg-surface);font-size:0.78rem;color:var(--text-secondary)">
          <strong>আপনি যে বাক্যে পড়েছিলেন:</strong> „${esc(card.ctxDe)}“
        </div>
      ` : ''}

      ${card.tipBn ? `<div class="dw-bn" style="margin-top:7px;font-size:0.79rem;color:var(--text-primary)"><strong>টিপস:</strong> ${esc(card.tipBn)}</div>` : ''}
      ${card.isLeech ? `<div class="dw-bn dw-wi-split-pill" style="margin-top:7px">${icon('alert', 14)}<span>এই শব্দটি বারবার ভুল হচ্ছে — উপরের টিপস ও উদাহরণটি মনোযোগ দিয়ে দেখুন!</span></div>` : ''}
    </div>

    <div class="dw-bn" style="font-size:0.77rem;font-weight:800;color:var(--text-secondary);text-align:center;margin-top:2px">
      কতটা সহজে মনে পড়েছে? (FSRS-5 পরবর্তী সময় নির্ধারণ করবে)
    </div>
    <div class="dw-fsrs-rate-grid">
      ${ratings.map((r) => `
        <button type="button" class="dw-fsrs-rate-btn is-r${r.rating} ${recommendedRating === r.rating ? 'is-recommended' : ''}" data-rate="${r.rating}">
          <strong>${esc(r.label)}</strong>
          <span class="dw-num">${esc(r.intervalText)}</span>
        </button>
      `).join('')}
    </div>
  `;
}

/**
 * Word-Wrapped Live Character-by-Character Slot Grid for complete German sentences (4–20+ words).
 * Wraps intact at word boundaries so even long B2 sentences never overflow 360px mobile screens!
 */
function renderSentenceLiveSlots(targetDe, typedRaw, esc) {
  const live = computeLiveSentenceSlots(targetDe, typedRaw);
  const compact = String(targetDe || '').length > 52;
  return `
    <div class="dw-sent-slots ${compact ? 'is-compact' : ''}" aria-label="বাক্য বানান অক্ষর বক্স">
      ${live.words.map((w) => `
        <span class="dw-sent-word ${w.hasOverflow ? 'has-overflow' : ''}">
          ${w.leadingPunct ? `<span class="dw-sent-punct">${esc(w.leadingPunct)}</span>` : ''}
          ${w.chars.map((c) => `<span class="dw-sent-ch ${c.status !== 'empty' ? `is-${c.status}` : ''}">${esc(c.disp)}</span>`).join('')}
          ${w.trailingPunct ? `<span class="dw-sent-punct">${esc(w.trailingPunct)}</span>` : ''}
        </span>
      `).join('')}
    </div>
  `;
}

function renderSentenceFront(card, typedVal, revealed, esc, icon, toBnNum) {
  const targetDe = card.sentenceDe || card.word;
  return `
    <div data-wi-no-inspect="true">
      <div style="text-align:center;padding:4px 4px 8px">
        <div style="display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin-bottom:8px">
          <span class="dw-badge dw-badge-spec">${icon('book-open', 12)}<span>বাক্য লিখন · ${toBnNum(card.wordCount || 0)} শব্দ</span></span>
          ${card.level ? `<span class="dw-badge dw-badge-plan">${esc(card.level)}</span>` : ''}
        </div>
        <div class="dw-bn" style="font-size:0.78rem;color:var(--text-secondary);font-weight:700">বাংলা অর্থ দেখে হুবহু জার্মান বাক্যটি লিখুন:</div>
        <div class="dw-bn" style="font-size:1.12rem;font-weight:800;color:var(--text-primary);margin-top:4px;line-height:1.42">
          ${esc(card.meaningBn || 'অডিও শুনে হুবহু জার্মান বাক্যটি লিখুন')}
        </div>
        <div style="margin-top:8px;display:flex;justify-content:center;gap:8px">
          <button type="button" class="dw-audio-pill" id="dw-fsrs-hear">${icon('volume', 15)}<span>শুনুন</span></button>
          <button type="button" class="dw-audio-pill" id="dw-fsrs-hear-slow"><span>0.7x</span></button>
        </div>
      </div>

      <div id="dw-sent-slots-wrap">${renderSentenceLiveSlots(targetDe, typedVal, esc)}</div>

      <textarea id="dw-sent-input" class="dw-textarea allow-select" rows="2" placeholder="হুবহু জার্মান বাক্যটি এখানে লিখুন…" autocomplete="off" autocapitalize="sentences" spellcheck="false" style="min-height:66px;font-size:0.96rem;font-weight:700;line-height:1.42">${esc(typedVal)}</textarea>

      ${!revealed ? `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px">
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-sent-hint-ch" style="min-height:40px;font-size:0.78rem;padding:6px 8px">${icon('lightbulb', 14)}<span>+১ অক্ষর</span></button>
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-sent-hint-w" style="min-height:40px;font-size:0.78rem;padding:6px 8px">${icon('sparkles', 14)}<span>+১ শব্দ</span></button>
        </div>
        <div style="display:flex;gap:8px;margin-top:7px">
          <button type="button" class="dw-btn dw-btn-primary" id="dw-sent-check" style="flex:1.3;min-height:44px;font-size:0.84rem">${icon('check-circle', 16)}<span>যাচাই করুন</span></button>
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-fsrs-reveal" style="flex:0.8;min-height:44px;font-size:0.8rem"><span>উত্তর দেখুন</span></button>
        </div>
      ` : ''}
    </div>
  `;
}

function renderSentenceRevealedBack(card, { grade = null, ratings = [], esc, icon, toBnNum }) {
  const targetDe = card.sentenceDe || card.word;
  const isOk = grade ? (grade.exactMatch || grade.charAccuracyPct >= 95) : null;
  const boxBg = grade
    ? (grade.exactMatch ? 'var(--state-success-bg)' : grade.charAccuracyPct >= 75 ? 'var(--state-warning-bg)' : 'var(--state-error-bg)')
    : 'var(--bg-elevated)';
  const boxBorder = grade
    ? (grade.exactMatch ? 'var(--state-success)' : grade.charAccuracyPct >= 75 ? 'var(--state-warning)' : 'var(--state-error)')
    : 'var(--border-strong)';

  const diffHtml = grade ? `
    <div style="margin-bottom:10px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:7px">
        <span class="dw-bn" style="font-size:0.84rem;font-weight:800;color:${grade.exactMatch ? 'var(--state-success)' : grade.charAccuracyPct >= 75 ? 'var(--state-warning)' : 'var(--state-error)'}">
          ${grade.exactMatch
            ? 'দারুণ! হুবহু ১০০% সঠিক!'
            : `${toBnNum(grade.charAccuracyPct)}% মিল · ${toBnNum(grade.wordsCorrect)}/${toBnNum(grade.wordsTotal)} শব্দ সঠিক`}
        </span>
        ${!grade.exactMatch ? `<button type="button" class="dw-wi-alt-pill dw-bn" id="dw-sent-retry">আবার চেষ্টা</button>` : ''}
      </div>

      <div class="dw-sent-diff" aria-label="অক্ষর-ভিত্তিক যাচাই">
        ${grade.wordDiffs.map((wd) => `
          <span class="dw-sent-dword is-${wd.status}">
            ${wd.chars.map((c) => {
              const show = c.status === 'missing' ? c.target : (c.typed || c.target);
              const tipAttr = (c.status === 'case-warn' || c.status === 'umlaut-warn' || c.status === 'wrong') && c.target
                ? ` title="সঠিক: ${esc(c.target)}"` : '';
              return `<span class="dw-sent-dch is-${c.status}"${tipAttr}>${esc(show)}</span>`;
            }).join('')}${wd.trailingPunct ? `<span class="dw-sent-dpunct">${esc(wd.trailingPunct)}</span>` : ''}
          </span>
        `).join('')}
      </div>

      ${grade.tipsBn?.length ? `
        <div style="display:flex;flex-direction:column;gap:4px;margin-top:8px">
          ${grade.tipsBn.map((tip) => `
            <div class="dw-bn dw-sent-tip">${icon('lightbulb', 13)}<span>${esc(tip)}</span></div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  ` : '';

  const recRating = grade ? grade.suggestedRating : null;

  return `
    <div class="dw-reveal-smooth" style="padding:12px;border-radius:var(--radius-sm);background:${boxBg};border:1.5px solid ${boxBorder}">
      ${diffHtml}

      <!-- Revealed correct German sentence (NOT wrapped in data-wi-no-inspect -> tappable with Word Inspector!) -->
      <div style="padding:10px 11px;border-radius:var(--radius-xs);background:var(--bg-surface);border:1px solid var(--border-subtle)">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px">
          <div style="font-family:var(--font-de);font-size:1.02rem;font-weight:800;line-height:1.45;color:var(--text-primary);word-break:break-word">
            ${esc(targetDe)}
          </div>
          <button type="button" class="dw-audio-pill" data-fsrs-say="${esc(targetDe)}" style="min-height:34px;min-width:34px;padding:4px 8px;flex-shrink:0" aria-label="বাক্য শুনুন">${icon('volume', 15)}</button>
        </div>
        <div class="dw-pron-bn" style="margin-top:5px"><span class="dw-pron-tag">উচ্চারণ</span>${esc(card.pronBn)}</div>
        ${card.meaningBn ? `<div class="dw-bn" style="font-size:0.9rem;font-weight:700;color:var(--text-secondary);margin-top:4px">${esc(card.meaningBn)}</div>` : ''}
        <div class="dw-bn" style="font-size:0.72rem;color:var(--text-muted);margin-top:5px">
          টিপস: উপরের বাক্যের যেকোনো শব্দে ট্যাপ করলে তার অর্থ ও ক্রিয়ার রূপ দেখতে পাবেন।
        </div>
      </div>

      ${card.isLeech ? `<div class="dw-bn dw-wi-split-pill" style="margin-top:8px">${icon('alert', 14)}<span>এই বাক্যটি বারবার ভুল হচ্ছে — ধীরে উচ্চারণ শুনে ২–৩ বার লিখে অনুশীলন করুন!</span></div>` : ''}
    </div>

    <div class="dw-bn" style="font-size:0.77rem;font-weight:800;color:var(--text-secondary);text-align:center;margin-top:2px">
      কতটা সহজে মনে পড়েছে? ${isOk === true ? '(দারুণ হয়েছে!)' : ''}
    </div>
    <div class="dw-fsrs-rate-grid">
      ${ratings.map((r) => `
        <button type="button" class="dw-fsrs-rate-btn is-r${r.rating} ${recRating === r.rating ? 'is-recommended' : ''}" data-rate="${r.rating}">
          <strong>${esc(r.label)}</strong>
          <span class="dw-num">${esc(r.intervalText)}</span>
        </button>
      `).join('')}
    </div>
  `;
}

/**
 * Interactive Free-Choice 6-Form × 4-Tense German Verb Conjugation Matrix Renderer.
 * Allows submitting ALL 6 forms, ONLY 1–2 forms (leaving others blank/skipped), or skipping rows cleanly!
 */
function renderVerbMatrixCard(card, {
  activeTense = 'praesens',
  tenseDrafts = {},
  ratings = [],
  esc,
  icon,
  toBnNum
}) {
  const vf = card.verbForms;
  const built = buildVerbMatrixRows(vf, activeTense);
  const draft = tenseDrafts[activeTense] || { inputs: {}, skipped: new Set(), grade: null };
  const skippedSet = draft.skipped instanceof Set ? draft.skipped : new Set();
  const grade = draft.grade || null;

  // Count how many non-skipped rows currently have text
  const filledCount = built.rows.filter((row) => !skippedSet.has(row.key) && String(draft.inputs?.[row.key] || '').trim().length > 0).length;
  const totalRows = built.rows.length;

  // Determine best recommended FSRS rating across any checked tenses on this card
  let bestRecRating = grade?.suggestedRating ?? null;
  if (bestRecRating === null) {
    for (const d of Object.values(tenseDrafts)) {
      if (d?.grade?.suggestedRating != null) {
        bestRecRating = d.grade.suggestedRating;
        break;
      }
    }
  }
  const hasAnyChecked = Boolean(grade) || Object.values(tenseDrafts).some((d) => Boolean(d?.grade));

  const renderRowCharDiffHtml = (charDiff) => {
    if (!charDiff || !charDiff.words?.length) return '';
    return charDiff.words.map((wd) => `
      <span class="dw-sent-dword">
        ${wd.chars.map((c) => {
          const show = c.status === 'missing' ? c.target : (c.typed || c.target);
          return `<span class="dw-sent-dch is-${c.status}">${esc(show)}</span>`;
        }).join('')}
      </span>
    `).join(' ');
  };

  return `
    <div data-wi-no-inspect="true">
      <!-- Sub-Mode Switcher: Mandatory Chain vs Full 6-Form Matrix vs Quick 1-Form -->
      <div class="dw-add-kind-row" style="margin-bottom:10px;grid-template-columns:repeat(3,1fr)" role="tablist" aria-label="ভার্ব প্র্যাকটিস ধরন">
        <button type="button" role="tab" aria-selected="false" class="dw-add-kind-btn" data-vsub="chain">সব ফর্ম ★</button>
        <button type="button" role="tab" aria-selected="true" class="dw-add-kind-btn is-active" data-vsub="matrix">পূর্ণ টেবিল</button>
        <button type="button" role="tab" aria-selected="false" class="dw-add-kind-btn" data-vsub="single">১টি ফর্ম</button>
      </div>

      <!-- Verb Title + Meaning + Audio -->
      <div class="dw-vm-header">
        <div style="min-width:0;flex:1">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <strong style="font-size:1.15rem;font-weight:800;color:var(--text-primary)">${esc(vf?.displayInf || card.word)}</strong>
            ${vf?.separable ? `<span class="dw-badge dw-badge-spec" style="font-size:0.66rem">বিচ্ছিন্ন ক্রিয়া</span>` : ''}
            ${activeTense === 'perfekt' && vf ? `<span class="dw-badge ${vf.auxiliary === 'sein' ? 'dw-badge-warn' : 'dw-badge-plan'}" style="font-size:0.66rem">Hilfsverb: ${esc(vf.auxiliary)}</span>` : ''}
          </div>
          ${card.meaningBn ? `<div class="dw-bn" style="font-size:0.86rem;color:var(--text-secondary);margin-top:2px">${esc(card.meaningBn)}</div>` : ''}
        </div>
        <button type="button" class="dw-audio-pill" id="dw-fsrs-hear" style="min-height:36px;min-width:36px;padding:6px 10px" aria-label="ক্রিয়া শুনুন">${icon('volume', 15)}</button>
      </div>

      <!-- 4-Tense Interactive Tabs -->
      <div class="dw-wi-tense-row" style="margin-top:10px" role="tablist" aria-label="জার্মান ক্রিয়ার কাল">
        ${VERB_TENSES.map((t) => {
          const disabled = t.key === 'imperativ' && !vf?.imperativ;
          const tGrade = tenseDrafts[t.key]?.grade;
          const dotCls = tGrade
            ? (tGrade.allAttemptedOk ? 'is-ok' : tGrade.attemptedCount > 0 ? 'is-warn' : '')
            : '';
          return `
            <button type="button" role="tab" aria-selected="${activeTense === t.key}" class="dw-wi-tense-btn ${activeTense === t.key ? 'is-active' : ''}" data-vm-tense="${t.key}" ${disabled ? 'disabled style="opacity:0.42"' : ''}>
              <span>${esc(t.short)}</span>
              ${dotCls ? `<i class="dw-vm-tdot ${dotCls}" aria-hidden="true"></i>` : ''}
            </button>
          `;
        }).join('')}
      </div>

      ${!built.available ? `
        <div class="dw-bn" style="padding:14px;text-align:center;border-radius:var(--radius-sm);background:var(--bg-elevated);color:var(--text-secondary);font-size:0.84rem">
          ${esc(built.unavailableReasonBn)}
        </div>
      ` : !grade ? `
        <!-- Free-Choice Input Rows -->
        <div class="dw-bn" style="font-size:0.75rem;color:var(--text-secondary);margin-bottom:8px;line-height:1.4">
          যেকোনো ১–২টি বা সবগুলো ফর্ম লিখে যাচাই করুন — খালি রাখলে বা <strong>এড়ান</strong> চাপলে সেটি বাদ দিয়ে শুধু আপনার লেখাগুলোই যাচাই হবে।
        </div>

        <div class="dw-vm-list">
          ${built.rows.map((row) => {
            const isSkipped = skippedSet.has(row.key);
            const val = draft.inputs?.[row.key] || '';
            return `
              <div class="dw-vm-row ${isSkipped ? 'is-skipped' : ''}">
                <span class="dw-vm-pron">${esc(row.pronLabel)}</span>
                <input
                  type="text"
                  class="dw-input allow-select dw-vm-in"
                  data-vm-in="${esc(row.key)}"
                  value="${esc(val)}"
                  placeholder="${isSkipped ? 'এড়িয়ে যাওয়া হয়েছে' : (activeTense === 'perfekt' ? 'যেমন: habe … / bin …' : row.isSplit ? 'যেমন: ফর্ম + অংশ' : 'লিখুন… (খালি = স্কিপ)')}"
                  ${isSkipped ? 'disabled' : ''}
                  autocomplete="off"
                  autocapitalize="none"
                  spellcheck="false"
                />
                <button type="button" class="dw-vm-skip-btn ${isSkipped ? 'is-skipped' : ''}" data-vm-skip="${esc(row.key)}">
                  ${isSkipped ? 'লিখুন' : 'এড়ান'}
                </button>
              </div>
            `;
          }).join('')}
        </div>

        <div style="display:flex;gap:8px;margin-top:10px">
          <button type="button" class="dw-btn dw-btn-primary" id="dw-vm-check" style="flex:1;min-height:44px;font-size:0.84rem">
            ${icon('check-circle', 16)}
            <span id="dw-vm-check-lbl">${filledCount > 0 ? `যাচাই করুন (${toBnNum(filledCount)}/${toBnNum(totalRows)}টি লেখা)` : 'সব উত্তর দেখুন'}</span>
          </button>
          ${filledCount > 0 ? `
            <button type="button" class="dw-btn dw-btn-secondary" id="dw-vm-clear" style="min-height:44px;padding:8px 12px;font-size:0.78rem">মুছুন</button>
          ` : ''}
        </div>
      ` : `
        <!-- Checked Partial / Full Verdict Panel -->
        <div class="dw-reveal-smooth dw-vm-summary is-${grade.attemptedCount === 0 ? 'neutral' : grade.allAttemptedOk ? 'ok' : grade.accuracyPct >= 70 ? 'warn' : 'bad'}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <span class="dw-bn" style="font-size:0.84rem;font-weight:800">${esc(grade.summaryBn)}</span>
            <button type="button" class="dw-wi-alt-pill dw-bn" id="dw-vm-retry">বাকি / ভুলগুলো আবার লিখুন</button>
          </div>
        </div>

        <div class="dw-vm-res-list">
          ${grade.rows.map((row) => {
            const sym = row.status === 'ok' ? '✓' : row.status === 'warn' ? '~' : row.status === 'bad' ? '✗' : '–';
            return `
              <div class="dw-vm-res-row is-${row.status}">
                <span class="dw-vm-badge is-${row.status}" aria-hidden="true">${sym}</span>
                <div class="dw-vm-res-body">
                  <div style="display:flex;align-items:baseline;gap:6px;flex-wrap:wrap">
                    <span class="dw-vm-res-pron">${esc(row.pronLabel)}</span>
                    ${row.status === 'ok' ? `
                      <strong class="dw-vm-res-val is-ok">${esc(row.expectedDisplay)}</strong>
                    ` : row.status === 'skipped' ? `
                      <span class="dw-bn dw-vm-skip-tag">এড়িয়ে গেছেন</span>
                      <strong class="dw-vm-res-ref">${esc(row.expectedDisplay)}</strong>
                    ` : `
                      <span class="dw-vm-res-diff">${renderRowCharDiffHtml(row.charDiff)}</span>
                      <span class="dw-bn" style="font-size:0.76rem;color:var(--text-secondary)">→ <strong style="color:var(--text-primary)">${esc(row.expectedDisplay)}</strong></span>
                    `}
                  </div>
                  ${row.tipBn ? `<div class="dw-bn dw-vm-res-tip">${icon('lightbulb', 12)}<span>${esc(row.tipBn)}</span></div>` : ''}
                </div>
                <button type="button" class="dw-audio-pill" data-fsrs-say="${esc(row.speakText)}" style="min-height:32px;min-width:32px;padding:4px 7px;flex-shrink:0" aria-label="${esc(row.speakText)} শুনুন">${icon('volume', 13)}</button>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>

    ${hasAnyChecked ? `
      <div class="dw-bn" style="font-size:0.77rem;font-weight:800;color:var(--text-secondary);text-align:center;margin-top:4px">
        এই ভার্বটি কতটা আয়ত্তে ছিল? (চাইলে অন্য কালের ট্যাবেও প্র্যাকটিস করতে পারেন)
      </div>
      <div class="dw-fsrs-rate-grid">
        ${ratings.map((r) => `
          <button type="button" class="dw-fsrs-rate-btn is-r${r.rating} ${bestRecRating === r.rating ? 'is-recommended' : ''}" data-rate="${r.rating}">
            <strong>${esc(r.label)}</strong>
            <span class="dw-num">${esc(r.intervalText)}</span>
          </button>
        `).join('')}
      </div>
    ` : ''}
  `;
}

/**
 * Renders live letter slots for the active step in the Mandatory Everyday Verb Forms Chain.
 */
function renderVerbChainStepSlots(step, rawTyped, esc) {
  if (!step) return '';
  const norm = normalizeChainStepInput(rawTyped, step);
  const showPronLead = step.tense !== 'infinitiv' && step.tense !== 'imperativ' && step.pronKey;
  const pronLeadText = step.pronKey === 'wir' ? 'wir / Sie' : step.pronKey;
  return `
    <div class="dw-vchain-slots-row">
      ${showPronLead ? `<span class="dw-vchain-pron-lead">${esc(pronLeadText)}</span>` : ''}
      ${renderLetterSlots(step.targetClean, norm, esc, { requireArticle: false })}
    </div>
  `;
}

/**
 * Mandatory Step-by-Step Everyday Verb Forms Typing Card Renderer (Verbs / Modals ONLY).
 * Locks card completion & FSRS rating buttons until EVERY essential form is accurately typed!
 */
function renderVerbChainCard(card, {
  chainState,
  typedVal = '',
  activeTense = 'praesens',
  ratings = [],
  showVerbSubTabs = false,
  esc,
  ui,
  icon,
  toBnNum
}) {
  const vf = card.verbForms;
  const steps = chainState?.steps || [];
  const total = steps.length;
  const doneCount = chainState?.completedIds?.length || 0;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  const activeStep = !chainState?.isComplete ? steps[chainState?.stepIdx || 0] : null;
  const infDone = Boolean(chainState?.completedIds?.includes('inf'));

  const subTabsHtml = showVerbSubTabs ? `
    <div class="dw-add-kind-row" style="margin-bottom:10px;grid-template-columns:repeat(3,1fr)" role="tablist" aria-label="ভার্ব প্র্যাকটিস ধরন">
      <button type="button" role="tab" aria-selected="true" class="dw-add-kind-btn is-active" data-vsub="chain">সব ফর্ম ★</button>
      <button type="button" role="tab" aria-selected="false" class="dw-add-kind-btn" data-vsub="matrix">পূর্ণ টেবিল</button>
      <button type="button" role="tab" aria-selected="false" class="dw-add-kind-btn" data-vsub="single">১টি ফর্ম</button>
    </div>
  ` : '';

  const pillsHtml = `
    <div class="dw-vchain-pills" aria-label="ভার্ব ফর্ম ধাপসমূহ">
      ${steps.map((st, idx) => {
        const isDone = chainState.completedIds.includes(st.id);
        const isCur = !chainState.isComplete && idx === chainState.stepIdx;
        if (isDone) {
          return `<button type="button" class="dw-vchain-pill is-done" data-fsrs-say="${esc(st.speakText)}" title="${esc(st.targetDisplay)} শুনুন">✓ ${esc(st.pillLabel)}</button>`;
        }
        return `<span class="dw-vchain-pill ${isCur ? 'is-active' : ''}">${isCur ? '● ' : ''}${esc(st.pillLabel)}</span>`;
      }).join('')}
    </div>
    <div class="dw-ctx-rail" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" style="margin-top:6px">
      <div class="dw-ctx-rail-fill" style="width:${pct}%"></div>
    </div>
  `;

  if (!chainState.isComplete && activeStep) {
    const fb = chainState.lastFeedback;
    const renderDiffHtml = (charDiff) => {
      if (!charDiff?.words?.length) return '';
      return `
        <div class="dw-sent-diff" style="margin-top:5px">
          ${charDiff.words.map((wd) => `
            <span class="dw-sent-dword">
              ${wd.chars.map((c) => {
                const show = c.status === 'missing' ? '_' : (c.typed || c.target);
                return `<span class="dw-sent-dch is-${c.status}">${esc(show)}</span>`;
              }).join('')}
            </span>
          `).join('')}
        </div>
      `;
    };

    return `
      <div data-wi-no-inspect="true" style="display:flex;flex-direction:column;gap:9px">
        ${subTabsHtml}

        <!-- Verb Prompt Header (Infinitiv stays hidden on Step 1 just like Buchstabieren; shown from Step 2 onward!) -->
        <div style="text-align:center;padding:2px 4px 2px">
          <div style="display:flex;justify-content:center;gap:5px;flex-wrap:wrap;margin-bottom:5px">
            <span class="dw-badge dw-badge-warn dw-bn">ক্রিয়া প্র্যাকটিস · ধাপ ${toBnNum(chainState.stepIdx + 1)}/${toBnNum(total)}</span>
            ${vf?.separable ? `<span class="dw-badge dw-badge-spec">বিচ্ছিন্ন ক্রিয়া</span>` : ''}
            ${card.pos === 'modal' ? `<span class="dw-badge dw-badge-plan">মোডাল ক্রিয়া</span>` : ''}
          </div>

          <div class="dw-bn" style="font-size:1.12rem;font-weight:800;color:var(--text-primary);line-height:1.35">
            ${esc(card.meaningBn || 'অডিও শুনে জার্মান ক্রিয়ার প্রতিটি প্রয়োজনীয় ফর্ম লিখুন')}
          </div>

          ${infDone ? `
            <div style="margin-top:4px;font-size:0.9rem;color:var(--text-secondary)" class="dw-bn">
              মূল ক্রিয়া: <strong style="font-family:var(--font-de);color:var(--brand-primary);font-size:0.98rem">${esc(vf?.displayInf || card.word)}</strong>
            </div>
          ` : ''}

          <div style="margin-top:6px;display:flex;justify-content:center;gap:7px;flex-wrap:wrap">
            <button type="button" class="dw-audio-pill" id="dw-vchain-hear">${icon('volume', 14)}<span>${infDone ? 'এই ফর্ম শুনুন' : 'শুনুন'}</span></button>
            <button type="button" class="dw-audio-pill" id="dw-vchain-hear-slow"><span>0.7x</span></button>
          </div>
        </div>

        ${pillsHtml}

        <!-- Active Mandatory Step Typing Stage -->
        <div class="dw-vchain-stage" data-vchain-step="${esc(activeStep.id)}">
          <div class="dw-vchain-stage-head">
            <div style="min-width:0;flex:1">
              <span class="dw-badge dw-badge-spec" style="font-size:0.68rem">${esc(activeStep.tenseTagBn)}</span>
              <div style="font-size:1.02rem;font-weight:800;color:var(--text-primary);margin-top:4px">${esc(activeStep.pronLabel)}</div>
              <div class="dw-bn" style="font-size:0.75rem;color:var(--text-secondary);margin-top:1px">${esc(activeStep.usageBn)}</div>
            </div>
          </div>

          <div id="dw-vchain-slots-wrap">${renderVerbChainStepSlots(activeStep, typedVal, esc)}</div>

          <input
            type="text"
            id="dw-vchain-input"
            class="dw-input allow-select"
            value="${esc(typedVal)}"
            placeholder="${esc(activeStep.placeholderBn)}"
            autocomplete="off"
            autocapitalize="none"
            spellcheck="false"
          />

          ${fb ? `
            <div class="dw-vchain-fb ${fb.status === 'warn' ? 'is-warn' : ''}" role="alert">
              <div class="dw-bn" style="font-weight:800">${esc(fb.messageBn)}</div>
              ${fb.charDiff ? renderDiffHtml(fb.charDiff) : ''}
              ${fb.tipBn ? `<div class="dw-bn" style="margin-top:4px;color:var(--text-primary)"><strong>টিপস:</strong> ${esc(fb.tipBn)}</div>` : ''}
            </div>
          ` : ''}

          <div style="display:grid;grid-template-columns:1fr 1.25fr;gap:8px">
            <button type="button" class="dw-btn dw-btn-secondary" id="dw-vchain-hint" style="min-height:42px;font-size:0.78rem">
              ${icon('lightbulb', 14)}<span>+১ অক্ষর ইঙ্গিত</span>
            </button>
            <button type="button" class="dw-btn dw-btn-primary" id="dw-vchain-check" style="min-height:42px;font-size:0.82rem">
              ${icon('check-circle', 15)}<span>যাচাই করুন</span>
            </button>
          </div>
        </div>

        <!-- Explicit Lock Status: Card CANNOT be rated until every essential form is typed! -->
        <div class="dw-vchain-lock dw-bn" id="dw-vchain-lock-banner">
          ${icon('alert', 14)}
          <span>${esc(formatChainLockMessageBn(chainState))}</span>
        </div>
      </div>
    `;
  }

  // Completed ALL essential forms — unlock full summary + 4 FSRS-5 rating buttons!
  const recRating = computeChainRecommendedRating(chainState);
  const doneSummaryText = chainState.totalMistakes === 0 && chainState.totalHints === 0
    ? `অসাধারণ! সব ${toBnNum(total)}/${toBnNum(total)}টি প্রয়োজনীয় ভার্ব ফর্ম নির্ভুলভাবে লিখেছেন!`
    : `সম্পন্ন! সব ${toBnNum(total)}/${toBnNum(total)}টি প্রয়োজনীয় ফর্ম লেখা শেষ (ভুল: ${toBnNum(chainState.totalMistakes)}, ইঙ্গিত: ${toBnNum(chainState.totalHints)})।`;

  return `
    <div data-wi-no-inspect="true" style="display:flex;flex-direction:column;gap:8px">
      ${subTabsHtml}
      ${pillsHtml}

      <div class="dw-reveal-smooth" style="padding:11px;border-radius:var(--radius-sm);background:var(--state-success-bg);border:1.5px solid var(--state-success)">
        <div class="dw-bn" style="font-size:0.82rem;font-weight:800;color:var(--state-success)">
          ✓ ${esc(doneSummaryText)}
        </div>
        <div class="dw-vchain-done-grid" aria-label="সম্পন্নকৃত ভার্ব ফর্মসমূহ">
          ${steps.map((st) => `
            <button type="button" class="dw-vchain-done-item" data-fsrs-say="${esc(st.speakText)}">
              <div style="min-width:0">
                <span class="dw-bn">${esc(st.pillLabel)}</span>
                <strong>${esc(st.targetDisplay)}</strong>
              </div>
              <span style="color:var(--brand-primary);flex-shrink:0">${icon('volume', 13)}</span>
            </button>
          `).join('')}
        </div>
      </div>
    </div>

    ${renderRichRevealedBack(card, {
      resultOk: true,
      resultText: '',
      capCoachText: '',
      activeTense,
      ratings,
      recommendedRating: recRating,
      esc,
      ui,
      icon
    })}
  `;
}
exports.requiresArticleForCard = requiresArticleForCard;
exports.getBuchstabierenTarget = getBuchstabierenTarget;
exports.getNounSuffixCoachBn = getNounSuffixCoachBn;
exports.getBuchstabierenInstruction = getBuchstabierenInstruction;
exports.normalizeBuchInput = normalizeBuchInput;
exports.gradeBuchstabierenAnswer = gradeBuchstabierenAnswer;
exports.renderLetterSlots = renderLetterSlots;
exports.renderBuchstabierenFront = renderBuchstabierenFront;
exports.renderFlashcardFront = renderFlashcardFront;
exports.buildVerbDrillPrompt = buildVerbDrillPrompt;
exports.checkVerbDrillAnswer = checkVerbDrillAnswer;
exports.renderVerbFormFront = renderVerbFormFront;
exports.renderArtikelFront = renderArtikelFront;
exports.renderRichRevealedBack = renderRichRevealedBack;
exports.renderSentenceLiveSlots = renderSentenceLiveSlots;
exports.renderSentenceFront = renderSentenceFront;
exports.renderSentenceRevealedBack = renderSentenceRevealedBack;
exports.renderVerbMatrixCard = renderVerbMatrixCard;
exports.renderVerbChainStepSlots = renderVerbChainStepSlots;
exports.renderVerbChainCard = renderVerbChainCard;
});
__def("fsrs-view", function(exports, __req) {
/**
 * Deutsch Workbook — Offline Anki FSRS-5 & 4-Mode Mastery Studio (src/views/fsrs-view.js)
 * Route: #/fsrs
 * Features:
 *   - Official 19-weight FSRS-5 + Learn-Ahead intra-session queue + live countdown refresh
 *   - 4 Study Modes: Buchstabieren · Flashcard · Verb-Form (Trennbare Verben!) · Artikel (der/die/das)
 *   - 1-Tap Undo, Smart Lexicon Quick-Add, Search & 7 Filter Chips, Edit/Suspend, Confirm-Delete
 *   - 30-Day True Retention %, 7-Day Workload Forecast Bar Chart & FSRS-5 Settings
 */
const { fsrs, formatRelativeDueBn, toBnNum, splitMinutesToDisplay, combineValueUnitToMinutes } = __req("fsrs");
const { lexiconStore } = __req("lexicon-store");
const { openWordInspectorById } = __req("word-inspector");
const { toBanglaPron } = __req("pronunciation-bn");
const { esc } = __req("ui");
const { githubSync } = __req("github-sync");
const { requiresArticleForCard, getBuchstabierenTarget, normalizeBuchInput, gradeBuchstabierenAnswer, renderLetterSlots, renderBuchstabierenFront, renderFlashcardFront, buildVerbDrillPrompt, checkVerbDrillAnswer, renderVerbFormFront, renderArtikelFront, renderRichRevealedBack, renderSentenceLiveSlots, renderSentenceFront, renderSentenceRevealedBack, renderVerbMatrixCard, renderVerbChainStepSlots, renderVerbChainCard } = __req("fsrs-modes");
const { gradeSentenceAttempt, computeSentenceHint } = __req("sentence-diff");
const { gradeVerbMatrix, buildVerbMatrixRows } = __req("verb-matrix-engine");
const { isMandatoryVerbCard, createVerbChainState, evaluateVerbChainStep, computeChainStepHint } = __req("verb-practice-chain");

let refreshTimer = null;
let unsubFsrs = null;

const fsrsView = {
  mount(container, ctx) {
    const { audio, ui, icon, store, shell } = ctx;

    let tab = 'review';                 // 'review' | 'deck' | 'stats'
    let scrollToIntervalsAfterRender = false;
    try {
      if (sessionStorage.getItem('dw_fsrs_jump') === 'intervals') {
        sessionStorage.removeItem('dw_fsrs_jump');
        tab = 'stats';
        scrollToIntervalsAfterRender = true;
      }
    } catch { /* ignore */ }
    let cardKindFilter = 'all';         // 'all' | 'word' | 'sentence'
    let onlyLeeches = false;            // Focus solely on repeatedly missed cards
    let studyMode = 'buchstabieren';    // 'buchstabieren' | 'flashcard' | 'verb-form' | 'artikel'
    let verbSubMode = 'chain';          // 'chain' (mandatory essential forms) | 'matrix' (6-form) | 'single' (quick 1-form)
    let verbMatrixTense = 'praesens';   // 'praesens' | 'perfekt' | 'praeteritum' | 'imperativ'
    let verbMatrixDrafts = {};          // { [tense]: { inputs: {}, skipped: Set, grade: null } }
    let verbChainState = null;          // Mandatory sequential verb forms chain state
    let verbChainTyped = '';            // Current step input value
    let revealed = false;
    let cardShownAt = Date.now();
    let typedVal = '';
    let typedVerbA = '';
    let typedVerbB = '';
    let hintCount = 0;
    let hideArticle = true;
    let pickedArt = null;
    let resultOk = null;
    let resultText = '';
    let capCoachText = '';
    let sentenceGrade = null;
    let recommendedRating = null;
    let activeRevealTense = 'praesens';
    let currentCardId = null;
    let currentVerbPrompt = null;

    // Deck Manager state
    let deckQuery = '';
    let deckFilter = 'all';
    let deckLevelFilter = 'all';        // 'all' | 'A1' | 'A2' | 'B1' | 'B2'
    let quickSuggest = null;
    let addKind = 'word';               // 'word' | 'sentence'
    let addWordArt = '';                // '' | 'der' | 'die' | 'das'
    let sentAddLevel = 'A1';            // 'A1' | 'A2' | 'B1' | 'B2' | 'দৈনন্দিন'

    const resetCardInteraction = () => {
      revealed = false;
      cardShownAt = Date.now();
      typedVal = '';
      typedVerbA = '';
      typedVerbB = '';
      hintCount = 0;
      pickedArt = null;
      resultOk = null;
      resultText = '';
      capCoachText = '';
      sentenceGrade = null;
      recommendedRating = null;
      activeRevealTense = 'praesens';
      currentVerbPrompt = null;
      verbMatrixTense = 'praesens';
      verbMatrixDrafts = {};
      verbChainState = null;
      verbChainTyped = '';
    };

    const getTenseDraft = (tense) => {
      if (!verbMatrixDrafts[tense]) {
        verbMatrixDrafts[tense] = { inputs: {}, skipped: new Set(), grade: null };
      }
      return verbMatrixDrafts[tense];
    };

    const getActiveQueue = (now = Date.now()) => {
      const filterPos = cardKindFilter === 'sentence'
        ? null
        : (studyMode === 'verb-form' ? 'verb' : studyMode === 'artikel' ? 'noun' : null);
      return fsrs.getSessionQueue(now, { filterPos, cardKind: cardKindFilter, onlyLeeches });
    };

    const draw = () => {
      const now = Date.now();
      const stats = fsrs.getStats(now);
      const { queue, counts } = getActiveQueue(now);
      const curCard = queue[0] || null;

      if (curCard && curCard.id !== currentCardId) {
        currentCardId = curCard.id;
        resetCardInteraction();
        if (studyMode === 'verb-form' && curCard.verbForms) {
          currentVerbPrompt = buildVerbDrillPrompt(curCard);
          activeRevealTense = currentVerbPrompt?.tense || 'praesens';
        }
      } else if (!curCard) {
        currentCardId = null;
      } else if (studyMode === 'verb-form' && curCard.verbForms && !currentVerbPrompt) {
        currentVerbPrompt = buildVerbDrillPrompt(curCard);
        activeRevealTense = currentVerbPrompt?.tense || 'praesens';
      }

      const qc = stats.queueCounts || { newCount: 0, learning: 0, review: 0 };
      const dailyGoal = stats.dailyReviewGoal || 20;
      const todayRev = stats.today?.reviewed || 0;
      const goalPct = Math.min(100, Math.round((todayRev / Math.max(1, dailyGoal)) * 100));
      const goalMet = todayRev >= dailyGoal;
      const buriedCount = stats.buried || 0;

      // Tier-2 Topbar ⚙ Control Sheet for Anki FSRS Studio (zero screen clutter!)
      if (shell?.setControlSheet) {
        const ctrlSections = [
          {
            id: 'fsrs-kind',
            title: 'কার্ডের ধরন ফিল্টার',
            type: 'pills',
            items: [
              { label: `সব ডিউ (${toBnNum(stats.due)})`, value: 'all', active: cardKindFilter === 'all', onSelect: () => { cardKindFilter = 'all'; currentCardId = null; resetCardInteraction(); draw(); } },
              { label: `শব্দ (${toBnNum(stats.wordDue ?? stats.due)})`, value: 'word', active: cardKindFilter === 'word', onSelect: () => { cardKindFilter = 'word'; currentCardId = null; resetCardInteraction(); draw(); } },
              { label: `বাক্য (${toBnNum(stats.sentenceDue ?? 0)})`, value: 'sentence', active: cardKindFilter === 'sentence', onSelect: () => { cardKindFilter = 'sentence'; if (studyMode === 'verb-form' || studyMode === 'artikel') studyMode = 'buchstabieren'; currentCardId = null; resetCardInteraction(); draw(); } }
            ]
          },
          {
            id: 'fsrs-focus',
            title: 'ফোকাস অপশন',
            type: 'toggles',
            items: [
              {
                label: `শুধু কঠিন কার্ড (Leech · ${toBnNum(stats.leeches || 0)})`,
                active: onlyLeeches,
                onToggle: (v) => { onlyLeeches = v; currentCardId = null; resetCardInteraction(); draw(); }
              }
            ]
          }
        ];
        if (buriedCount > 0) {
          ctrlSections.push({
            id: 'fsrs-unbury',
            title: 'আজ এড়িয়ে যাওয়া কার্ড',
            type: 'actions',
            items: [
              {
                ic: 'repeat',
                label: `আজ এড়ানো ${toBnNum(buriedCount)}টি কার্ড আবার আনুন`,
                variant: 'primary',
                closeOnClick: true,
                onClick: () => {
                  const n = fsrs.unburyAllToday();
                  ui.toast(`${toBnNum(n)}টি এড়ানো কার্ড আবার রিভিউতে আনা হয়েছে`, 'success', 1700);
                  currentCardId = null;
                  resetCardInteraction();
                  draw();
                }
              }
            ]
          });
        }
        ctrlSections.push({
          id: 'fsrs-interval-jump',
          title: '৪টি বাটনের সময়',
          type: 'actions',
          items: [
            {
              ic: 'clock',
              label: '৪টি বাটনের সময় সেটিংস →',
              variant: 'secondary',
              closeOnClick: true,
              onClick: () => {
                tab = 'stats';
                draw();
                setTimeout(() => {
                  container.querySelector('#dw-fsrs-btn-intervals-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 80);
              }
            }
          ]
        });
        const activeFilterBadge = (cardKindFilter !== 'all' ? 1 : 0) + (onlyLeeches ? 1 : 0) + (buriedCount > 0 ? 1 : 0);
        shell.setControlSheet({
          title: 'Anki FSRS অপশন',
          subtitle: `মোট ${toBnNum(stats.total)} কার্ড · বাকি ${toBnNum(stats.due)}`,
          badgeCount: activeFilterBadge,
          sections: ctrlSections
        });
      }

      const topHeaderHtml = tab === 'stats'
        ? `
          <!-- Full FSRS-5 Hero on Stats Tab -->
          <section class="dw-hero-card" style="padding:14px 16px">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
              <div>
                <div style="font-size:1.06rem;font-weight:800">Anki FSRS-5 স্পেস রিপিটেশন</div>
                <div class="dw-bn" style="font-size:0.78rem;opacity:0.9;margin-top:2px">
                  শব্দ (আর্টিকেলসহ) · বাক্য · ৬-ফর্ম ভার্ব ম্যাট্রিক্স
                </div>
              </div>
              <span class="dw-badge dw-num" style="background:rgba(255,255,255,0.22);color:#FFFFFF;padding:5px 10px;font-size:0.78rem">
                বাকি: ${toBnNum(stats.due)}
              </span>
            </div>
            <div class="dw-goal-wrap" id="dw-fsrs-goal-bar">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:0.74rem;font-weight:800">
                <span class="dw-bn">আজকের লক্ষ্য: ${toBnNum(todayRev)} / ${toBnNum(dailyGoal)} রিভিউ</span>
                <span class="dw-bn">${goalMet ? '✓ লক্ষ্য পূরণ!' : `${toBnNum(goalPct)}%`}</span>
              </div>
              <div class="dw-goal-track">
                <div class="dw-goal-fill ${goalMet ? 'is-done' : ''}" style="width:${goalPct}%"></div>
              </div>
            </div>
            <div class="dw-fsrs-buckets">
              <span class="dw-fsrs-b is-new">নতুন: ${toBnNum(qc.newCount)}</span>
              <span class="dw-fsrs-b is-lrn">শেখা চলছে: ${toBnNum(qc.learning)}</span>
              <span class="dw-fsrs-b is-rev">রিভিউ: ${toBnNum(qc.review)}</span>
            </div>
            <div class="dw-stat-grid" style="margin-top:10px">
              <div class="dw-stat-box"><strong class="dw-num">${toBnNum(stats.due)}</strong><span>এখনই বাকি</span></div>
              <div class="dw-stat-box"><strong class="dw-num">${toBnNum(stats.total)}</strong><span>মোট কার্ড</span></div>
              <div class="dw-stat-box"><strong class="dw-num">${toBnNum(stats.mastered)}</strong><span>আয়ত্ত (২১+ দি.)</span></div>
            </div>
          </section>
        `
        : `
          <!-- Ultra-Slim 46px Live Goal & Queue Bar (Frees ~165px for mobile typing & keyboard scrolling!) -->
          <section class="dw-fsrs-slim-bar" id="dw-fsrs-goal-bar">
            <div class="dw-fsrs-slim-row">
              <div class="dw-fsrs-slim-meta">
                <span class="dw-bn dw-num">লক্ষ্য ${toBnNum(todayRev)}/${toBnNum(dailyGoal)}</span>
                <span class="dw-fsrs-dot-pill is-new dw-num">নতুন ${toBnNum(qc.newCount)}</span>
                <span class="dw-fsrs-dot-pill is-lrn dw-num">শেখা ${toBnNum(qc.learning)}</span>
                <span class="dw-fsrs-dot-pill is-rev dw-num">রিভিউ ${toBnNum(qc.review)}</span>
              </div>
              <span class="dw-badge dw-badge-spec dw-num">বাকি ${toBnNum(stats.due)}</span>
            </div>
            <div class="dw-ctx-rail" role="progressbar" aria-valuenow="${goalPct}" aria-valuemin="0" aria-valuemax="100">
              <div class="dw-ctx-rail-fill" style="width:${goalPct}%"></div>
            </div>
          </section>
        `;

      container.innerHTML = `
        <div class="dw-page" style="gap:9px;padding-top:10px">
          ${topHeaderHtml}

          <!-- 3 Studio Tabs -->
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">
            <button type="button" class="dw-btn ${tab === 'review' ? 'dw-btn-primary' : 'dw-btn-secondary'}" data-ftab="review" style="min-height:38px;font-size:0.78rem;padding:5px 4px">
              ${icon('zap', 14)}<span>রিভিউ (${toBnNum(stats.due)})</span>
            </button>
            <button type="button" class="dw-btn ${tab === 'deck' ? 'dw-btn-primary' : 'dw-btn-secondary'}" data-ftab="deck" style="min-height:38px;font-size:0.78rem;padding:5px 4px">
              ${icon('layers', 14)}<span>ডেক (${toBnNum(stats.total)})</span>
            </button>
            <button type="button" class="dw-btn ${tab === 'stats' ? 'dw-btn-primary' : 'dw-btn-secondary'}" data-ftab="stats" style="min-height:38px;font-size:0.78rem;padding:5px 4px">
              ${icon('award', 14)}<span>পরিসংখ্যান</span>
            </button>
          </div>

          ${tab === 'review'
            ? renderReviewTab(curCard, counts, stats, now)
            : tab === 'deck'
              ? renderDeckTab(now)
              : renderStatsTab(stats, now)}
        </div>
      `;

      bindEvents(curCard);
    };

    const renderReviewTab = (card, counts, stats, now) => {
      const kindFilters = [
        ['all', `সব ডিউ (${toBnNum(stats.due)})`],
        ['word', `শব্দ (${toBnNum(stats.wordDue ?? stats.due)})`],
        ['sentence', `বাক্য (${toBnNum(stats.sentenceDue ?? 0)})`]
      ];

      const kindBarHtml = `
        <div class="dw-kind-bar" role="tablist" aria-label="কার্ডের ধরন ফিল্টার">
          ${kindFilters.map(([kf, lbl]) => `
            <button type="button" role="tab" aria-selected="${cardKindFilter === kf}" class="dw-kind-btn ${cardKindFilter === kf ? 'is-active' : ''}" data-ckind="${kf}">
              ${lbl}
            </button>
          `).join('')}
        </div>
      `;

      const modes = cardKindFilter === 'sentence'
        ? [
            ['buchstabieren', 'keyboard', 'বাক্য লিখন'],
            ['flashcard', 'book-open', 'ফ্ল্যাশকার্ড']
          ]
        : [
            ['buchstabieren', 'keyboard', 'বানান'],
            ['flashcard', 'book-open', 'ফ্ল্যাশকার্ড'],
            ['verb-form', 'zap', 'ভার্ব ফর্ম'],
            ['artikel', 'layers', 'আর্টিকেল']
          ];

      const modeBarHtml = `
        ${kindBarHtml}
        <div class="dw-chip-row" role="tablist" aria-label="স্টাডি মোড">
          ${modes.map(([mk, ic, lbl]) => `
            <button type="button" class="dw-chip ${studyMode === mk ? 'is-active' : ''}" data-smode="${mk}" style="min-height:36px">
              ${icon(ic, 14)}<span>${lbl}</span>
            </button>
          `).join('')}
          ${(stats.leeches > 0 || onlyLeeches) ? `
            <button type="button" class="dw-chip ${onlyLeeches ? 'is-active' : ''}" id="dw-fsrs-leech-toggle" style="min-height:36px;border-color:var(--state-warning)">
              ${icon('alert', 14)}<span>কঠিন (${toBnNum(stats.leeches || 0)})</span>
            </button>
          ` : ''}
        </div>
      `;

      if (!card) {
        const nextDue = fsrs.getNextUpcomingDue(now);
        const filteredEmpty = (studyMode === 'verb-form' || studyMode === 'artikel' || cardKindFilter !== 'all' || onlyLeeches) && stats.due > 0;
        const emptyTitle = stats.total === 0
          ? 'এখনো কোনো শব্দ বা বাক্য Anki ডেকে যোগ করা হয়নি!'
          : filteredEmpty
            ? (cardKindFilter === 'sentence'
              ? 'এই মুহূর্তে কোনো বাক্য (Sentence) কার্ড বাকি নেই!'
              : cardKindFilter === 'word'
                ? 'এই মুহূর্তে কোনো একক শব্দ বাকি নেই!'
                : studyMode === 'verb-form'
                  ? 'এই মুহূর্তে কোনো ক্রিয়া (Verb) কার্ড বাকি নেই!'
                  : 'এই মুহূর্তে কোনো বিশেষ্য (Noun) কার্ড বাকি নেই!')
            : 'দারুণ! এখনকার সব রিভিউ শেষ!';
        return `
          ${modeBarHtml}
          <section class="dw-card" style="text-align:center;padding:22px 16px;display:flex;flex-direction:column;gap:10px;align-items:center">
            <div class="dw-app-ic" style="width:54px;height:54px;color:var(--state-success)">${icon('check-circle', 28)}</div>
            <h3 class="dw-bn" style="margin:0;font-size:1.02rem;font-weight:800">
              ${emptyTitle}
            </h3>
            <p class="dw-bn" style="margin:0;font-size:0.84rem;color:var(--text-secondary)">
              ${stats.total === 0
                ? 'যেকোনো অধ্যায়ের জার্মান শব্দে ট্যাপ করে শব্দ বা পুরো বাক্য "+ Anki FSRS" চাপলেই এখানে চলে আসবে।'
                : filteredEmpty
                  ? `অন্যান্য ক্যাটেগরির ${toBnNum(stats.due)}টি কার্ড এখন বাকি আছে।`
                  : nextDue
                    ? `পরবর্তী কার্ড বাকি হবে: <strong id="dw-fsrs-countdown">${esc(formatRelativeDueBn(nextDue, now))}</strong> (সময় হলেই অটো লোড হবে)।`
                    : 'নতুন জার্মান শব্দ বা বাক্য যোগ করতে যেকোনো অধ্যায়ে ট্যাপ করুন অথবা ডেক ট্যাব ব্যবহার করুন।'}
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:4px">
              ${filteredEmpty ? `<button type="button" class="dw-btn dw-btn-primary" id="dw-fsrs-switch-all">সব কার্ডে ফিরে যান</button>` : ''}
              ${(stats.buried || 0) > 0 ? `<button type="button" class="dw-btn dw-btn-accent" id="dw-fsrs-unbury-all">${icon('repeat', 15)}<span>আজ এড়ানো কার্ড (${toBnNum(stats.buried)}) আবার আনুন</span></button>` : ''}
              ${fsrs.canUndo() ? `<button type="button" class="dw-btn dw-btn-secondary" id="dw-fsrs-undo">${icon('repeat', 15)}<span>পূর্বেরটি ফেরান</span></button>` : ''}
              <button type="button" class="dw-btn ${filteredEmpty ? 'dw-btn-secondary' : 'dw-btn-primary'}" id="dw-fsrs-open-deck">
                ${icon('layers', 15)}<span>আমার ডেক / যোগ করুন</span>
              </button>
            </div>
          </section>
        `;
      }

      const ratings = fsrs.previewRatings(card, now);
      const isMandatoryVerb = isMandatoryVerbCard(card);
      const isVerbChainActive = isMandatoryVerb && (
        studyMode === 'buchstabieren' || (studyMode === 'verb-form' && verbSubMode === 'chain')
      );
      if (isVerbChainActive && !verbChainState) {
        verbChainState = createVerbChainState(card);
      }
      const isVerbMatrixActive = !card.isSentence && studyMode === 'verb-form' && verbSubMode === 'matrix' && Boolean(card.verbForms);

      let frontHtml = '';
      if (card.isSentence) {
        frontHtml = studyMode === 'flashcard'
          ? renderFlashcardFront(card, hideArticle, revealed, esc, ui, icon)
          : renderSentenceFront(card, typedVal, revealed, esc, icon, toBnNum);
      } else if (isVerbChainActive) {
        frontHtml = renderVerbChainCard(card, {
          chainState: verbChainState,
          typedVal: verbChainTyped,
          activeTense: activeRevealTense,
          ratings,
          showVerbSubTabs: studyMode === 'verb-form',
          esc,
          ui,
          icon,
          toBnNum
        });
      } else if (isVerbMatrixActive) {
        frontHtml = renderVerbMatrixCard(card, {
          activeTense: verbMatrixTense,
          tenseDrafts: verbMatrixDrafts,
          ratings,
          esc,
          icon,
          toBnNum
        });
      } else if (studyMode === 'buchstabieren') {
        frontHtml = renderBuchstabierenFront(card, typedVal, revealed, esc, icon);
      } else if (studyMode === 'flashcard') {
        frontHtml = renderFlashcardFront(card, hideArticle, revealed, esc, ui, icon);
      } else if (studyMode === 'verb-form' && currentVerbPrompt) {
        frontHtml = renderVerbFormFront(card, currentVerbPrompt, typedVerbA, typedVerbB, revealed, esc, icon);
      } else if (studyMode === 'artikel') {
        frontHtml = renderArtikelFront(card, pickedArt, revealed, esc, icon);
      }

      const backHtml = (!isVerbMatrixActive && !isVerbChainActive && revealed)
        ? (card.isSentence
          ? renderSentenceRevealedBack(card, { grade: sentenceGrade, ratings, esc, icon, toBnNum })
          : renderRichRevealedBack(card, {
              resultOk,
              resultText,
              capCoachText,
              activeTense: activeRevealTense,
              ratings,
              recommendedRating,
              esc,
              ui,
              icon
            }))
        : '';

      return `
        ${modeBarHtml}
        <section class="dw-card" style="display:flex;flex-direction:column;gap:10px;padding:12px 13px">
          <div class="dw-section-head" style="gap:6px">
            <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;min-width:0">
              <span class="dw-badge dw-badge-spec">${esc(card.posBn || 'জার্মান শব্দ')}</span>
              ${counts.learnAheadOnly ? `<span class="dw-badge dw-badge-warn">পুনরাবৃত্তি</span>` : ''}
            </div>
            <div style="display:flex;align-items:center;gap:5px;flex-shrink:0">
              ${fsrs.canUndo() ? `<button type="button" class="dw-chip" id="dw-fsrs-undo" style="min-height:30px;padding:3px 8px;font-size:0.72rem">${icon('repeat', 12)}<span>Undo</span></button>` : ''}
              <button type="button" class="dw-fsrs-skip-btn dw-bn" id="dw-fsrs-skip" title="উত্তর না দিয়ে আজকের জন্য এড়িয়ে যান">${icon('arrow-right', 13)}<span>এড়িয়ে যান</span></button>
              <button type="button" class="dw-fsrs-skip-btn dw-bn" id="dw-fsrs-card-menu" aria-label="কার্ড বাদ দিন বা স্থগিত করুন" title="বাদ দিন / স্থগিত / মুছুন">${icon('trash', 13)}<span>বাদ দিন</span></button>
            </div>
          </div>

          ${frontHtml}
          ${backHtml}
        </section>
      `;
    };

    const renderDeckTab = (now) => {
      const allCards = fsrs.getAllCards();
      const sentenceTotal = allCards.filter((c) => c.isSentence).length;
      const q = deckQuery.trim().toLowerCase();
      const filtered = allCards.filter((c) => {
        if (deckFilter === 'due' && ((c.due || 0) > now || c.suspended)) return false;
        if (deckFilter === 'sentence' && !c.isSentence) return false;
        if (deckFilter === 'verb' && (c.isSentence || (c.pos !== 'verb' && c.pos !== 'modal'))) return false;
        if (deckFilter === 'noun' && (c.isSentence || c.pos !== 'noun')) return false;
        if (deckFilter === 'mastered' && !c.isMastered) return false;
        if (deckFilter === 'leech' && !c.isLeech) return false;
        if (deckFilter === 'suspended' && !c.suspended) return false;
        if (deckLevelFilter !== 'all') {
          const lv = String(c.level || '').toUpperCase();
          const hasTag = Array.isArray(c.tags) && c.tags.some((t) => String(t).toUpperCase() === deckLevelFilter);
          if (lv !== deckLevelFilter && !hasTag) return false;
        }
        if (q) {
          const hay = `${c.article} ${c.word} ${c.meaningBn} ${(c.tags || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const filters = [
        ['all', `সব (${toBnNum(allCards.length)})`],
        ['due', 'এখনই বাকি'],
        ['sentence', `বাক্য (${toBnNum(sentenceTotal)})`],
        ['verb', 'ক্রিয়া'],
        ['noun', 'বিশেষ্য'],
        ['mastered', 'আয়ত্ত'],
        ['leech', 'কঠিন'],
        ['suspended', 'স্থগিত']
      ];

      const sentLevels = ['A1', 'A2', 'B1', 'B2', 'দৈনন্দিন'];

      return `
        <!-- Dual Quick Add: Word OR Complete Sentence -->
        <section class="dw-card" style="display:flex;flex-direction:column;gap:9px">
          <div class="dw-add-kind-row" role="tablist" aria-label="কার্ডের ধরন">
            <button type="button" role="tab" aria-selected="${addKind === 'word'}" class="dw-add-kind-btn ${addKind === 'word' ? 'is-active' : ''}" data-add-kind="word">
              ${icon('sparkles', 14)}<span>শব্দ যোগ করুন</span>
            </button>
            <button type="button" role="tab" aria-selected="${addKind === 'sentence'}" class="dw-add-kind-btn ${addKind === 'sentence' ? 'is-active' : ''}" data-add-kind="sentence">
              ${icon('book-open', 14)}<span>বাক্য যোগ করুন</span>
            </button>
          </div>

          ${addKind === 'word' ? `
            <input type="text" id="dw-fsrs-add-de" class="dw-input allow-select" placeholder="জার্মান শব্দ লিখুন (যেমন: der Bahnhof, die Wohnung বা lernen)" />
            <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap" role="group" aria-label="শব্দের ধরন বা আর্টিকেল">
              <span class="dw-bn" style="font-size:0.72rem;font-weight:800;color:var(--text-muted)">ধরন / আর্টিকেল:</span>
              ${[['', 'অটো'], ['verb', '⚡ ক্রিয়া'], ['der', '● der'], ['die', '◆ die'], ['das', '■ das']].map(([val, lbl]) => `
                <button type="button" class="dw-chip ${addWordArt === val ? 'is-active' : ''}" data-add-art="${val}" style="min-height:28px;padding:2px 9px;font-size:0.72rem">${lbl}</button>
              `).join('')}
            </div>
            <div id="dw-fsrs-add-suggest"></div>
            <input type="text" id="dw-fsrs-add-bn" class="dw-input allow-select" placeholder="বাংলা অর্থ (ডিকশনারিতে থাকলে অটো পূরণ হবে)" />
            <button type="button" class="dw-btn dw-btn-primary dw-btn-full" id="dw-fsrs-add-btn" style="min-height:44px">
              ${icon('check-circle', 16)}<span>শব্দটি ডেকে যোগ করুন</span>
            </button>
          ` : `
            <textarea id="dw-fsrs-sent-de" class="dw-textarea allow-select" rows="2" placeholder="যেকোনো জার্মান বাক্য লিখুন (যেমন: Ich möchte bitte einen Kaffee trinken.)"></textarea>
            <div id="dw-fsrs-sent-preview"></div>
            <input type="text" id="dw-fsrs-sent-bn" class="dw-input allow-select" placeholder="বাক্যের বাংলা অর্থ (যেমন: আমি দয়া করে এক কাপ কফি পান করতে চাই।)" />
            <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">
              <span class="dw-bn" style="font-size:0.74rem;font-weight:800;color:var(--text-muted)">লেভেল:</span>
              ${sentLevels.map((lv) => `
                <button type="button" class="dw-chip ${sentAddLevel === lv ? 'is-active' : ''}" data-sent-lv="${esc(lv)}" style="min-height:30px;padding:3px 9px;font-size:0.72rem">${esc(lv)}</button>
              `).join('')}
            </div>
            <button type="button" class="dw-btn dw-btn-primary dw-btn-full" id="dw-fsrs-sent-add-btn" style="min-height:44px">
              ${icon('check-circle', 16)}<span>বাক্যটি FSRS ডেকে যোগ করুন</span>
            </button>
          `}
        </section>

        <!-- Search & Filter Bar -->
        <input type="search" id="dw-deck-search" class="dw-input allow-select" value="${esc(deckQuery)}" placeholder="ডেক থেকে শব্দ, বাক্য বা বাংলা অর্থ খুঁজুন…" />
        <div class="dw-chip-row">
          ${filters.map(([fk, lbl]) => `
            <button type="button" class="dw-chip ${deckFilter === fk ? 'is-active' : ''}" data-dfilter="${fk}" style="min-height:34px;font-size:0.75rem">${lbl}</button>
          `).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">
          <span class="dw-bn" style="font-size:0.72rem;font-weight:800;color:var(--text-muted)">লেভেল:</span>
          ${[['all', 'সব'], ['A1', 'A1'], ['A2', 'A2'], ['B1', 'B1'], ['B2', 'B2']].map(([lv, lbl]) => `
            <button type="button" class="dw-chip ${deckLevelFilter === lv ? 'is-active' : ''}" data-dlv="${lv}" style="min-height:28px;padding:2px 9px;font-size:0.72rem">${lbl}</button>
          `).join('')}
        </div>

        <div class="dw-section-head">
          <h3 class="dw-section-title" style="font-size:0.92rem">সংরক্ষিত কার্ডসমূহ (${toBnNum(filtered.length)})</h3>
        </div>

        ${filtered.length === 0 ? ui.renderEmptyState({
          iconName: 'layers',
          title: allCards.length === 0 ? 'ডেকটি এখনো খালি' : 'কোনো কার্ড পাওয়া যায়নি',
          message: allCards.length === 0
            ? 'ওপরের ফর্ম থেকে অথবা যেকোনো অধ্যায়ের জার্মান শব্দে ট্যাপ করে শব্দ বা পুরো বাক্য Anki FSRS-এ যোগ করুন।'
            : 'অন্য ফিল্টার বা সার্চ শব্দ চেষ্টা করুন।'
        }) : `
          <div style="display:flex;flex-direction:column;gap:8px">
            ${filtered.map((c) => {
              const isDue = !c.suspended && (c.due || 0) <= now;
              return `
                <div class="dw-card" style="padding:11px 13px;display:flex;align-items:center;gap:8px;opacity:${c.suspended ? '0.62' : '1'}">
                  <div style="flex:1;min-width:0;cursor:pointer" data-deck-inspect="${esc(c.id)}" data-deck-is-sent="${c.isSentence ? '1' : '0'}">
                    ${c.isSentence ? `
                      <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:3px">
                        <span class="dw-badge dw-badge-spec" style="font-size:0.66rem;padding:2px 7px">বাক্য · ${toBnNum(c.wordCount || 0)} শব্দ</span>
                        ${c.level ? `<span class="dw-badge dw-badge-plan" style="font-size:0.66rem;padding:2px 7px">${esc(c.level)}</span>` : ''}
                      </div>
                      <div style="font-size:0.93rem;font-weight:800;line-height:1.38;color:var(--text-primary);word-break:break-word">${esc(c.word)}</div>
                    ` : `
                      <div style="font-size:0.96rem;font-weight:800">
                        ${c.article ? ui.renderNounBadge({ article: c.article, gender: c.gender, noun: c.word, plural: '' }) : esc(c.verbForms?.displayInf || c.word)}
                      </div>
                    `}
                    ${c.meaningBn ? `<div class="dw-bn" style="font-size:0.83rem;color:var(--text-secondary);margin-top:2px">${esc(c.meaningBn)}</div>` : ''}
                    <div style="margin-top:5px;display:flex;gap:5px;flex-wrap:wrap">
                      <span class="dw-badge ${c.suspended ? 'dw-badge-plan' : isDue ? 'dw-badge-live' : 'dw-badge-plan'}">${esc(c.suspended ? 'স্থগিত' : formatRelativeDueBn(c.due, now))}</span>
                      <span class="dw-badge dw-badge-spec dw-num">রিভিউ: ${toBnNum(c.reps || 0)}</span>
                      ${c.s >= 1 ? `<span class="dw-badge dw-badge-plan dw-num">S: ${toBnNum(Math.round(c.s))} দি.</span>` : ''}
                      ${c.isLeech ? `<span class="dw-badge dw-badge-warn">কঠিন</span>` : ''}
                    </div>
                  </div>
                  <button type="button" class="dw-audio-pill" data-deck-say="${esc(c.article ? `${c.article} ${c.word}` : c.word)}" style="min-height:36px;min-width:36px;padding:6px" aria-label="শুনুন">${icon('volume', 15)}</button>
                  <button type="button" class="dw-icon-pill" data-deck-edit="${esc(c.id)}" aria-label="এডিট বা স্থগিত" style="min-height:36px;min-width:36px">${icon('settings', 15)}</button>
                  <button type="button" class="dw-icon-pill" data-deck-del="${esc(c.id)}" aria-label="মুছুন" style="min-height:36px;min-width:36px;color:var(--state-error)">${icon('trash', 15)}</button>
                </div>
              `;
            }).join('')}
          </div>
        `}
      `;
    };

    const renderStatsTab = (stats, now) => {
      const analytics = fsrs.getAnalytics(now);
      const cat = fsrs.getCategoryBreakdown();
      const cfg = fsrs.getSettings();
      const maxBar = Math.max(1, ...analytics.forecast.map((f) => f.count));

      return `
        <!-- 30-Day True Retention KPI -->
        <section class="dw-card" style="display:flex;flex-direction:column;gap:10px">
          <h3 class="dw-section-title" style="font-size:0.94rem">${icon('award', 16)}<span>৩০ দিনের রিটেনশন ও পারফরম্যান্স</span></h3>
          <div class="dw-stat-grid">
            <div class="dw-stat-box" style="background:var(--bg-elevated);color:var(--text-primary)">
              <strong class="dw-num" style="color:var(--brand-primary)">${analytics.retentionPct != null ? `${toBnNum(analytics.retentionPct)}%` : '—'}</strong>
              <span style="color:var(--text-secondary)">রিটেনশন (৩০ দি.)</span>
            </div>
            <div class="dw-stat-box" style="background:var(--bg-elevated);color:var(--text-primary)">
              <strong class="dw-num" style="color:var(--state-success)">${toBnNum(stats.today?.reviewed || 0)}</strong>
              <span style="color:var(--text-secondary)">আজকের রিভিউ</span>
            </div>
            <div class="dw-stat-box" style="background:var(--bg-elevated);color:var(--text-primary)">
              <strong class="dw-num" style="color:var(--brand-accent)">${toBnNum(stats.totalReviewed || 0)}</strong>
              <span style="color:var(--text-secondary)">সর্বমোট রিভিউ</span>
            </div>
          </div>
        </section>

        <!-- Per-Category Mastery Breakdown (Words / Sentences / Verbs / Leeches) -->
        <section class="dw-card" style="display:flex;flex-direction:column;gap:10px" id="dw-fsrs-cat-card">
          <h3 class="dw-section-title" style="font-size:0.94rem">${icon('layers', 16)}<span>ক্যাটাগরি-ভিত্তিক ডেক বিশ্লেষণ (A1–B2)</span></h3>
          <div class="dw-cat-grid">
            <div class="dw-cat-box">
              <span class="dw-bn dw-cat-lbl">একক শব্দ</span>
              <strong class="dw-num">${toBnNum(cat.words.total)}</strong>
              <span class="dw-bn dw-cat-sub">আয়ত্ত: ${toBnNum(cat.words.mastered)}</span>
            </div>
            <div class="dw-cat-box">
              <span class="dw-bn dw-cat-lbl">বাক্য (Sentence)</span>
              <strong class="dw-num">${toBnNum(cat.sentences.total)}</strong>
              <span class="dw-bn dw-cat-sub">আয়ত্ত: ${toBnNum(cat.sentences.mastered)}</span>
            </div>
            <div class="dw-cat-box">
              <span class="dw-bn dw-cat-lbl">ক্রিয়া (Verb)</span>
              <strong class="dw-num">${toBnNum(cat.verbs.total)}</strong>
              <span class="dw-bn dw-cat-sub">আয়ত্ত: ${toBnNum(cat.verbs.mastered)}</span>
            </div>
            <div class="dw-cat-box ${cat.leeches > 0 ? 'is-warn' : ''}">
              <span class="dw-bn dw-cat-lbl">কঠিন (Leech)</span>
              <strong class="dw-num">${toBnNum(cat.leeches)}</strong>
              <span class="dw-bn dw-cat-sub">${cat.leeches > 0 ? 'বেশি মনোযোগ দিন' : 'কোনোটি নেই'}</span>
            </div>
          </div>
          ${cat.leeches > 0 ? `
            <button type="button" class="dw-btn dw-btn-accent dw-btn-full" id="dw-stats-drill-leeches" style="min-height:40px;font-size:0.8rem">
              ${icon('alert', 15)}<span>কঠিন কার্ডগুলো এখনই প্র্যাকটিস করুন (${toBnNum(cat.leeches)})</span>
            </button>
          ` : ''}
        </section>

        <!-- 7-Day Upcoming Workload Forecast -->
        <section class="dw-card" style="display:flex;flex-direction:column;gap:10px">
          <h3 class="dw-section-title" style="font-size:0.94rem">${icon('clock', 16)}<span>আগামী ৭ দিনের রিভিউ পূর্বাভাস</span></h3>
          <div class="dw-forecast-chart">
            ${analytics.forecast.map((f) => {
              const hPct = f.count > 0 ? Math.max(14, Math.round((f.count / maxBar) * 100)) : 4;
              return `
                <div class="dw-fc-col">
                  <span class="dw-fc-val dw-num">${toBnNum(f.count)}</span>
                  <div class="dw-fc-track">
                    <div class="dw-fc-bar ${f.dayOffset === 0 ? 'is-today' : ''}" style="height:${hPct}%"></div>
                  </div>
                  <span class="dw-fc-lbl dw-bn">${esc(f.label)}</span>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Custom 4-Button Interval Control (Flexible 3-Mode + 4 Future-Proof Safety Guards!) -->
        ${(() => {
          const bi = cfg.buttonIntervals;
          const previewRatings = fsrs.previewRatings({ st: 'new', s: 0, d: 5.28, reps: 0, lapses: 0 }, now);
          const rows = [
            { key: 'againMin', rCls: 'is-r1', name: 'আবার', sub: 'ভুলে গেলে',   mins: bi.againMin },
            { key: 'hardMin',  rCls: 'is-r2', name: 'কঠিন', sub: 'কষ্টে মনে পড়লে', mins: bi.hardMin },
            { key: 'goodMin',  rCls: 'is-r3', name: 'ভালো', sub: 'সঠিক মনে পড়লে', mins: bi.goodMin },
            { key: 'easyMin',  rCls: 'is-r4', name: 'সহজ',  sub: 'একদম সহজ হলে',  mins: bi.easyMin }
          ];
          const modeNote = bi.mode === 'smart-custom'
            ? 'নতুন ও শেখা কার্ডে আপনার ৪টি সময় কাজ করবে; ২য় রিভিউ থেকে আসল FSRS-5 অটো সময় বাড়াবে — ভবিষ্যতে কখনোই রিভিউয়ের চাপ জমবে না!'
            : bi.mode === 'fixed-custom'
              ? 'প্রতিটি কার্ডেই সবসময় ঠিক আপনার সেট করা ৪টি সময় দেখাবে (পরীক্ষার আগে দ্রুত রিভিশনের জন্য দারুণ; পরে ১ ট্যাপে FSRS-5-এ ফেরা যাবে)।'
              : 'অফিশিয়াল ১৯-ওয়েট FSRS-5 অ্যালগরিদম স্বয়ংক্রিয়ভাবে সেরা সময় হিসাব করছে। নিচের যেকোনো সময় বদলালেই স্মার্ট কাস্টম চালু হবে!';
          return `
            <section class="dw-card" id="dw-fsrs-btn-intervals-card" style="display:flex;flex-direction:column;gap:11px">
              <div class="dw-section-head">
                <h3 class="dw-section-title" style="font-size:0.94rem">${icon('clock', 16)}<span>৪টি বাটনের সময় নিয়ন্ত্রণ</span></h3>
                <span class="dw-badge ${bi.mode === 'fsrs' ? 'dw-badge-plan' : 'dw-badge-spec'} dw-bn">
                  ${bi.mode === 'fsrs' ? 'ডিফল্ট' : bi.mode === 'smart-custom' ? 'স্মার্ট কাস্টম' : 'ফিক্সড কাস্টম'}
                </span>
              </div>

              <!-- 3-Mode Selector -->
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px" role="tablist" aria-label="রিভিউ বাটন সময় মোড">
                ${[
                  ['fsrs', 'অফিশিয়াল FSRS-5'],
                  ['smart-custom', 'স্মার্ট কাস্টম ★'],
                  ['fixed-custom', 'সবসময় ফিক্সড']
                ].map(([mId, mLbl]) => `
                  <button type="button" role="tab" aria-selected="${bi.mode === mId}" class="dw-chip dw-bn ${bi.mode === mId ? 'is-active' : ''}" data-bi-mode="${mId}" style="justify-content:center;min-height:38px;font-size:0.72rem;padding:4px 6px">${mLbl}</button>
                `).join('')}
              </div>

              <div class="dw-bi-note dw-bn ${bi.mode === 'smart-custom' ? 'is-smart' : bi.mode === 'fixed-custom' ? 'is-fixed' : ''}">
                ${esc(modeNote)}
              </div>

              <!-- 4 Editable Button Rows (Number + Unit: মিনিট / ঘণ্টা / দিন) -->
              <div class="dw-bi-list">
                ${rows.map((rw) => {
                  const parts = splitMinutesToDisplay(rw.mins);
                  return `
                    <div class="dw-bi-row ${rw.rCls}">
                      <div class="dw-bi-lbl dw-bn">
                        <strong>${rw.name}</strong>
                        <span>${rw.sub}</span>
                      </div>
                      <input type="number" class="dw-input dw-bi-num dw-num" data-bi-val="${rw.key}" data-no-umlaut-bar="true" inputmode="numeric" min="1" max="365" value="${parts.value}" aria-label="${rw.name} সময় সংখ্যা" />
                      <select class="dw-select dw-bi-unit dw-bn" data-bi-unit="${rw.key}" aria-label="${rw.name} সময় একক">
                        <option value="m" ${parts.unit === 'm' ? 'selected' : ''}>মিনিট</option>
                        <option value="h" ${parts.unit === 'h' ? 'selected' : ''}>ঘণ্টা</option>
                        <option value="d" ${parts.unit === 'd' ? 'selected' : ''}>দিন</option>
                      </select>
                    </div>
                  `;
                }).join('')}
              </div>

              <!-- Live 4-Button Preview -->
              <div>
                <div class="dw-bn" style="font-size:0.74rem;font-weight:800;color:var(--text-muted);margin-bottom:5px">লাইভ প্রিভিউ (নতুন কার্ডে যেমন দেখাবে):</div>
                <div class="dw-fsrs-rate-grid" aria-label="৪ বাটন লাইভ প্রিভিউ">
                  ${previewRatings.map((r) => `
                    <div class="dw-fsrs-rate-btn is-r${r.rating}" style="pointer-events:none;min-height:46px">
                      <strong>${esc(r.label)}</strong>
                      <span class="dw-num">${esc(r.intervalText)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- 1-Tap Quick Presets & Guaranteed Safe Reset -->
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button type="button" class="dw-chip dw-bn" data-bi-preset="anki" style="min-height:34px;font-size:0.74rem">Anki আদর্শ (১মি·১০মি·১দি·৪দি)</button>
                <button type="button" class="dw-chip dw-bn" data-bi-preset="exam" style="min-height:34px;font-size:0.74rem">পরীক্ষা স্প্রিন্ট (১মি·৫মি·১২ঘ·২দি)</button>
                <button type="button" class="dw-chip dw-bn" id="dw-bi-reset" style="min-height:34px;font-size:0.74rem;border-color:var(--brand-primary);color:var(--brand-primary)">${icon('repeat', 13)}<span>ডিফল্ট FSRS-5 রিসেট</span></button>
              </div>
            </section>
          `;
        })()}

        <!-- FSRS-5 Tuning Settings -->
        <section class="dw-card" style="display:flex;flex-direction:column;gap:12px">
          <h3 class="dw-section-title" style="font-size:0.94rem">${icon('settings', 16)}<span>FSRS-5 অ্যালগরিদম সেটিংস</span></h3>

          <div>
            <div class="dw-bn" style="font-size:0.8rem;font-weight:800;color:var(--text-secondary);margin-bottom:6px">টার্গেট রিটেনশন (Desired Retention)</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
              ${[[0.85, '৮৫% হালকা'], [0.90, '৯০% আদর্শ'], [0.95, '৯৫% পরীক্ষা']].map(([val, lbl]) => `
                <button type="button" class="dw-chip ${Math.abs(cfg.desiredRetention - val) < 0.01 ? 'is-active' : ''}" data-set-ret="${val}" style="justify-content:center;min-height:38px;font-size:0.76rem">${lbl}</button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="dw-bn" style="font-size:0.8rem;font-weight:800;color:var(--text-secondary);margin-bottom:6px">দৈনিক রিভিউ লক্ষ্য (Daily Goal)</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
              ${[[10, '১০'], [20, '২০'], [30, '৩০'], [50, '৫০']].map(([val, lbl]) => `
                <button type="button" class="dw-chip ${cfg.dailyReviewGoal === val ? 'is-active' : ''}" data-set-goal="${val}" style="justify-content:center;min-height:36px;font-size:0.78rem">${lbl}</button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="dw-bn" style="font-size:0.8rem;font-weight:800;color:var(--text-secondary);margin-bottom:6px">দৈনিক নতুন কার্ডের সীমা</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
              ${[[10, '১০'], [20, '২০'], [30, '৩০'], [-1, 'সব']].map(([val, lbl]) => `
                <button type="button" class="dw-chip ${cfg.dailyNewLimit === val ? 'is-active' : ''}" data-set-new="${val}" style="justify-content:center;min-height:36px;font-size:0.78rem">${lbl}</button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="dw-bn" style="font-size:0.8rem;font-weight:800;color:var(--text-secondary);margin-bottom:6px">Learn-Ahead সময়সীমা (সেশনে ভুল কার্ড ফেরা)</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
              ${[[10, '১০ মি.'], [20, '২০ মি.'], [30, '৩০ মি.']].map(([val, lbl]) => `
                <button type="button" class="dw-chip ${cfg.learnAheadMin === val ? 'is-active' : ''}" data-set-ahead="${val}" style="justify-content:center;min-height:36px;font-size:0.78rem">${lbl}</button>
              `).join('')}
            </div>
          </div>

          <button type="button" class="dw-btn ${cfg.autoEnrollMistakes ? 'dw-btn-primary' : 'dw-btn-secondary'} dw-btn-full" id="dw-fsrs-toggle-auto" style="min-height:42px;font-size:0.8rem">
            <span>কুইজে ভুল শব্দ অটো Anki-তে যোগ: ${cfg.autoEnrollMistakes ? 'চালু (ON)' : 'বন্ধ (OFF)'}</span>
          </button>
        </section>

        <section class="dw-card" style="display:flex;flex-direction:column;gap:10px">
          <div class="dw-section-head" style="margin:0">
            <h2 class="dw-section-title dw-bn" style="font-size:0.95rem">${icon('cloud', 17)} GitHub ক্লাউড সিঙ্ক (Private Gist)</h2>
            <span class="dw-badge ${githubSync.getState().connected ? 'dw-badge-live' : 'dw-badge-plan'}">${githubSync.getState().connected ? '@' + esc(githubSync.getState().user?.login || 'GitHub') : 'সংযুক্ত নয়'}</span>
          </div>
          <p class="dw-bn" style="margin:0;font-size:0.78rem;color:var(--text-secondary)">আপনার GitHub আইডির প্রাইভেট Gist-এ সব Anki কার্ড, কাস্টম সময় ও A1–B2 প্রোগ্রেস অটো-সিঙ্ক ও স্থায়ীভাবে সংরক্ষণ করুন।</p>
          <button type="button" class="dw-btn ${githubSync.getState().connected ? 'dw-btn-secondary' : 'dw-btn-primary'} dw-btn-full" id="dw-fsrs-open-gh-sync" style="min-height:42px;font-size:0.82rem">
            ${icon('cloud', 15)}<span>${githubSync.getState().connected ? 'সিঙ্ক স্ট্যাটাস দেখুন ও সিঙ্ক করুন' : 'GitHub দিয়ে কানেক্ট ও সিঙ্ক চালু করুন'}</span>
          </button>
        </section>

        <section class="dw-card" style="display:flex;flex-direction:column;gap:10px">
          <div class="dw-section-head" style="margin:0">
            <h2 class="dw-section-title dw-bn" style="font-size:0.95rem">${icon('download', 17)} অফলাইন ব্যাকআপ (JSON Export / Import)</h2>
          </div>
          <p class="dw-bn" style="margin:0;font-size:0.78rem;color:var(--text-secondary)">আপনার সব Anki কার্ড, কাস্টম সময় ও রিভিউ হিস্ট্রি একটি JSON ফাইলে সেভ করে রাখুন অথবা অন্য ডিভাইস থেকে রিস্টোর করুন।</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="dw-btn dw-btn-secondary" id="dw-fsrs-export-json" style="flex:1;min-height:40px;font-size:0.8rem">
              ${icon('download', 15)}<span>ব্যাকআপ ডাউনলোড</span>
            </button>
            <button type="button" class="dw-btn dw-btn-secondary" id="dw-fsrs-import-json" style="flex:1;min-height:40px;font-size:0.8rem">
              ${icon('upload', 15)}<span>ব্যাকআপ রিস্টোর</span>
            </button>
            <input type="file" id="dw-fsrs-import-file" accept=".json,application/json" hidden />
          </div>
        </section>
      `;
    };

    const openEditModal = (card) => {
      const content = document.createElement('div');
      content.style.display = 'flex';
      content.style.flexDirection = 'column';
      content.style.gap = '10px';
      content.innerHTML = card.isSentence ? `
        <span class="dw-badge dw-badge-spec" style="align-self:flex-start">বাক্য (Sentence)</span>
        <label class="dw-bn" style="font-size:0.8rem;font-weight:700">জার্মান বাক্য:</label>
        <textarea id="dw-edit-sent-de" class="dw-textarea allow-select" rows="2">${esc(card.sentenceDe || card.word)}</textarea>
        <label class="dw-bn" style="font-size:0.8rem;font-weight:700">বাংলা অর্থ:</label>
        <input type="text" id="dw-edit-bn" class="dw-input allow-select" value="${esc(card.meaningBn)}" />
        <div style="display:flex;gap:8px;margin-top:4px">
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-edit-suspend" style="flex:1;min-height:42px;font-size:0.8rem">
            ${card.suspended ? 'পুনরায় চালু করুন' : 'স্থগিত (Suspend)'}
          </button>
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-edit-reset" style="flex:1;min-height:42px;font-size:0.8rem;color:var(--state-warning)">
            প্রোগ্রেস রিসেট
          </button>
        </div>
        <button type="button" class="dw-btn dw-btn-primary dw-btn-full" id="dw-edit-save" style="min-height:44px">সংরক্ষণ করুন</button>
      ` : `
        <div style="font-size:1.05rem;font-weight:800">${esc(card.article ? `${card.article} ${card.word}` : card.word)}</div>
        ${card.isCustom ? `
          <label class="dw-bn" style="font-size:0.8rem;font-weight:700">আর্টিকেল (বিশেষ্য হলে):</label>
          <div style="display:flex;gap:6px;flex-wrap:wrap" role="group" aria-label="আর্টিকেল এডিট">
            ${[['', 'নেই'], ['der', '● der'], ['die', '◆ die'], ['das', '■ das']].map(([val, lbl]) => `
              <button type="button" class="dw-chip ${(card.article || '') === val ? 'is-active' : ''}" data-edit-art="${val}" style="min-height:34px;padding:4px 10px;font-size:0.78rem">${lbl}</button>
            `).join('')}
          </div>
          <label class="dw-bn" style="font-size:0.8rem;font-weight:700">বাংলা অর্থ:</label>
          <input type="text" id="dw-edit-bn" class="dw-input allow-select" value="${esc(card.meaningBn)}" />
        ` : `<div class="dw-bn" style="font-size:0.86rem;color:var(--text-secondary)">${esc(card.meaningBn)}</div>`}
        <label class="dw-bn" style="font-size:0.8rem;font-weight:700">কনটেক্সট বাক্য (ঐচ্ছিক):</label>
        <input type="text" id="dw-edit-ctx" class="dw-input allow-select" value="${esc(card.ctxDe || '')}" placeholder="যেমন: Wie heißt du?" />
        <div style="display:flex;gap:8px;margin-top:4px">
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-edit-suspend" style="flex:1;min-height:42px;font-size:0.8rem">
            ${card.suspended ? 'পুনরায় চালু করুন' : 'স্থগিত (Suspend)'}
          </button>
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-edit-reset" style="flex:1;min-height:42px;font-size:0.8rem;color:var(--state-warning)">
            প্রোগ্রেস রিসেট
          </button>
        </div>
        <button type="button" class="dw-btn dw-btn-primary dw-btn-full" id="dw-edit-save" style="min-height:44px">সংরক্ষণ করুন</button>
      `;

      ui.modal({ title: card.isSentence ? 'বাক্য এডিট করুন' : 'কার্ড ম্যানেজ করুন', content });

      content.querySelector('#dw-edit-suspend')?.addEventListener('click', () => {
        fsrs.updateCard(card.id, { suspended: !card.suspended });
        ui.closeModal();
        ui.toast(card.suspended ? 'কার্ড পুনরায় চালু হয়েছে' : 'কার্ড স্থগিত করা হয়েছে', 'info');
        draw();
      });
      content.querySelector('#dw-edit-reset')?.addEventListener('click', () => {
        fsrs.updateCard(card.id, { resetProgress: true });
        ui.closeModal();
        ui.toast('FSRS প্রোগ্রেস নতুন করে শুরু হয়েছে', 'info');
        draw();
      });
      let editArtVal = card.article || '';
      content.querySelectorAll('[data-edit-art]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          editArtVal = b.dataset.editArt || '';
          content.querySelectorAll('[data-edit-art]').forEach((x) => {
            x.classList.toggle('is-active', (x.dataset.editArt || '') === editArtVal);
          });
        });
      });

      content.querySelector('#dw-edit-save')?.addEventListener('click', () => {
        if (card.isSentence) {
          const nextDe = (content.querySelector('#dw-edit-sent-de')?.value || '').trim();
          const nextBn = (content.querySelector('#dw-edit-bn')?.value || '').trim();
          if (!nextDe) {
            ui.toast('জার্মান বাক্য খালি রাখা যাবে না।', 'warn');
            return;
          }
          fsrs.updateCard(card.id, { sentenceDe: nextDe, meaningBn: nextBn });
        } else {
          const patch = { ctxDe: content.querySelector('#dw-edit-ctx')?.value || '' };
          if (card.isCustom) {
            patch.meaningBn = content.querySelector('#dw-edit-bn')?.value || '';
            patch.article = editArtVal;
          }
          fsrs.updateCard(card.id, patch);
        }
        ui.closeModal();
        ui.toast('পরিবর্তন সংরক্ষিত হয়েছে!', 'success');
        draw();
      });
    };

    const bindEvents = (curCard) => {
      container.querySelectorAll('[data-ftab]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          tab = b.dataset.ftab;
          draw();
        });
      });

      container.querySelector('#dw-fsrs-open-deck')?.addEventListener('click', () => {
        audio.sfx.tap();
        tab = 'deck';
        draw();
      });

      container.querySelector('#dw-fsrs-switch-all')?.addEventListener('click', () => {
        audio.sfx.tap();
        cardKindFilter = 'all';
        onlyLeeches = false;
        studyMode = 'buchstabieren';
        currentCardId = null;
        resetCardInteraction();
        draw();
      });

      container.querySelector('#dw-fsrs-leech-toggle')?.addEventListener('click', () => {
        audio.sfx.tap();
        onlyLeeches = !onlyLeeches;
        currentCardId = null;
        resetCardInteraction();
        ui.preserveScroll(() => draw());
      });

      container.querySelectorAll('[data-ckind]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          cardKindFilter = b.dataset.ckind;
          if (cardKindFilter === 'sentence' && (studyMode === 'verb-form' || studyMode === 'artikel')) {
            studyMode = 'buchstabieren';
          }
          currentCardId = null;
          resetCardInteraction();
          ui.preserveScroll(() => draw());
        });
      });

      container.querySelectorAll('[data-smode]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          studyMode = b.dataset.smode;
          currentCardId = null;
          resetCardInteraction();
          ui.preserveScroll(() => draw());
        });
      });

      container.querySelector('#dw-fsrs-undo')?.addEventListener('click', async () => {
        audio.sfx.tap();
        const res = await fsrs.undoLastReview();
        if (res) {
          currentCardId = res.restoredId;
          resetCardInteraction();
          ui.toast(res.type === 'bury' ? 'এড়ানো কার্ডটি আবার ফেরানো হয়েছে' : 'আগের রেটিং বাতিল করা হয়েছে', 'info', 1600);
          draw();
        }
      });

      container.querySelector('#dw-fsrs-unbury-all')?.addEventListener('click', () => {
        audio.sfx.tap();
        const n = fsrs.unburyAllToday();
        if (n > 0) {
          ui.toast(`${toBnNum(n)}টি এড়ানো কার্ড আবার আনা হয়েছে`, 'success', 1700);
          currentCardId = null;
          resetCardInteraction();
          draw();
        }
      });

      if (curCard) {
        const speakText = curCard.article ? `${curCard.article} ${curCard.word}` : curCard.word;
        container.querySelector('#dw-fsrs-hear')?.addEventListener('click', () => audio.speak(speakText));
        container.querySelector('#dw-fsrs-hear-slow')?.addEventListener('click', () => audio.speak(speakText, { rate: 0.7 }));
        container.querySelector('#dw-fsrs-hear-noun-only')?.addEventListener('click', () => audio.speak(curCard.word));

        // 1-Tap Skip / উত্তর দেব না (Bury for today — zero FSRS penalty + Undoable!)
        container.querySelector('#dw-fsrs-skip')?.addEventListener('click', () => {
          audio.sfx.tap();
          const label = curCard.article ? `${curCard.article} ${curCard.word}` : curCard.word;
          fsrs.buryCard(curCard.id);
          currentCardId = null;
          resetCardInteraction();
          ui.toast(`„${label.slice(0, 28)}“ আজকের জন্য এড়ানো হয়েছে (Undo করা যাবে)`, 'info', 1800);
          draw();
        });

        // Card Dismiss / Suspend / Delete Sheet ("বাদ দিন")
        container.querySelector('#dw-fsrs-card-menu')?.addEventListener('click', () => {
          audio.sfx.tap();
          const label = curCard.article ? `${curCard.article} ${curCard.word}` : curCard.word;
          const body = document.createElement('div');
          body.style.display = 'flex';
          body.style.flexDirection = 'column';
          body.style.gap = '8px';
          body.innerHTML = `
            <div class="dw-bn" style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:2px">
              <strong>„${esc(label)}“</strong> — এই কার্ডটি নিয়ে কী করতে চান?
            </div>
            <button type="button" class="dw-btn dw-btn-secondary dw-btn-full dw-bn" id="dw-cm-bury" style="min-height:46px;justify-content:flex-start;text-align:left">
              ${icon('arrow-right', 16)}
              <span>আজকের জন্য এড়িয়ে যান (কাল আবার আসবে · কোনো পেনাল্টি নেই)</span>
            </button>
            <button type="button" class="dw-btn dw-btn-secondary dw-btn-full dw-bn" id="dw-cm-suspend" style="min-height:46px;justify-content:flex-start;text-align:left">
              ${icon('alert', 16)}
              <span>স্থগিত করুন / Suspend (রিভিউতে আর আসবে না, ডেকে থাকবে)</span>
            </button>
            <button type="button" class="dw-btn dw-btn-danger dw-btn-full dw-bn" id="dw-cm-delete" style="min-height:46px;justify-content:flex-start;text-align:left">
              ${icon('trash', 16)}
              <span>ডেক থেকে স্থায়ীভাবে বাদ দিন (মুছুন)</span>
            </button>
          `;
          ui.modal({ title: 'কার্ড এড়ান বা বাদ দিন', content: body, actions: [{ label: 'বাতিল', variant: 'secondary' }] });

          body.querySelector('#dw-cm-bury')?.addEventListener('click', () => {
            audio.sfx.tap();
            fsrs.buryCard(curCard.id);
            ui.closeModal();
            currentCardId = null;
            resetCardInteraction();
            ui.toast('কার্ডটি আজকের জন্য এড়িয়ে যাওয়া হয়েছে', 'info', 1600);
            draw();
          });
          body.querySelector('#dw-cm-suspend')?.addEventListener('click', () => {
            audio.sfx.tap();
            fsrs.updateCard(curCard.id, { suspended: true });
            ui.closeModal();
            currentCardId = null;
            resetCardInteraction();
            ui.toast('কার্ডটি স্থগিত (Suspend) করা হয়েছে — ডেক থেকে যেকোনো সময় চালু করতে পারবেন', 'info', 2200);
            draw();
          });
          body.querySelector('#dw-cm-delete')?.addEventListener('click', async () => {
            ui.closeModal();
            const ok = await ui.confirmSheet({
              title: 'কার্ডটি ডেক থেকে মুছে ফেলবেন?',
              message: `„${label}“ কার্ডটি এবং এর পুরো FSRS রিভিউ হিস্ট্রি স্থায়ীভাবে মুছে যাবে।`,
              confirmLabel: 'হ্যাঁ, বাদ দিন',
              cancelLabel: 'বাতিল',
              danger: true
            });
            if (ok) {
              audio.sfx.tap();
              fsrs.removeCardById(curCard.id);
              currentCardId = null;
              resetCardInteraction();
              ui.toast(`„${label.slice(0, 28)}“ ডেক থেকে বাদ দেওয়া হয়েছে`, 'info', 1700);
              draw();
            }
          });
        });

        container.querySelector('#dw-fsrs-hide-art')?.addEventListener('click', () => {
          audio.sfx.tap();
          hideArticle = !hideArticle;
          ui.preserveScroll(() => draw());
        });

        // Mandatory Everyday Verb Forms Typing Chain bindings (Verbs / Modals ONLY)
        const vchainInp = container.querySelector('#dw-vchain-input');
        const activeChainStep = (verbChainState && !verbChainState.isComplete)
          ? verbChainState.steps[verbChainState.stepIdx]
          : null;

        if (activeChainStep) {
          container.querySelector('#dw-vchain-hear')?.addEventListener('click', () => {
            audio.speak(activeChainStep.speakText);
          });
          container.querySelector('#dw-vchain-hear-slow')?.addEventListener('click', () => {
            audio.speak(activeChainStep.speakText, { rate: 0.7 });
          });
        }

        const handleVerbChainAdvance = (res) => {
          if (res.finishedStep?.speakText) {
            audio.speak(res.finishedStep.speakText);
          }
          audio.sfx.ok();
          verbChainTyped = '';
          if (res.completedCard) {
            revealed = true;
            recommendedRating = res.recommendedRating ?? 3;
            ui.toast('দারুণ! সব প্রয়োজনীয় ভার্ব ফর্ম সম্পন্ন হয়েছে!', 'success', 1600);
          }
          ui.preserveScroll(() => draw());
          if (!res.completedCard) {
            const nextIn = container.querySelector('#dw-vchain-input');
            nextIn?.focus();
          }
        };

        const runVerbChainCheck = () => {
          if (!verbChainState || verbChainState.isComplete) return;
          const res = evaluateVerbChainStep(verbChainState, verbChainTyped, { autoCheck: false });
          if (res.ok) {
            handleVerbChainAdvance(res);
          } else {
            audio.sfx.bad();
            ui.preserveScroll(() => draw());
            const retryIn = container.querySelector('#dw-vchain-input');
            if (retryIn) {
              retryIn.focus();
              try { retryIn.setSelectionRange(retryIn.value.length, retryIn.value.length); } catch { /* ignore */ }
            }
          }
        };

        vchainInp?.addEventListener('input', (e) => {
          if (!verbChainState || verbChainState.isComplete) return;
          verbChainTyped = e.target.value;
          const curStep = verbChainState.steps[verbChainState.stepIdx];
          const wrap = container.querySelector('#dw-vchain-slots-wrap');
          if (wrap && curStep) {
            wrap.innerHTML = renderVerbChainStepSlots(curStep, verbChainTyped, esc);
          }
          const liveRes = evaluateVerbChainStep(verbChainState, verbChainTyped, { autoCheck: true });
          if (liveRes.ok) {
            handleVerbChainAdvance(liveRes);
          }
        });

        vchainInp?.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && verbChainState && !verbChainState.isComplete) {
            e.preventDefault();
            runVerbChainCheck();
          }
        });

        container.querySelector('#dw-vchain-check')?.addEventListener('click', runVerbChainCheck);

        container.querySelector('#dw-vchain-hint')?.addEventListener('click', () => {
          if (!verbChainState || verbChainState.isComplete) return;
          audio.sfx.tap();
          const h = computeChainStepHint(verbChainState, verbChainTyped);
          verbChainTyped = h.nextTyped;
          if (vchainInp) {
            vchainInp.value = verbChainTyped;
            vchainInp.focus();
            try { vchainInp.setSelectionRange(verbChainTyped.length, verbChainTyped.length); } catch { /* ignore */ }
          }
          const curStep = verbChainState.steps[verbChainState.stepIdx];
          const wrap = container.querySelector('#dw-vchain-slots-wrap');
          if (wrap && curStep) {
            wrap.innerHTML = renderVerbChainStepSlots(curStep, verbChainTyped, esc);
          }
          if (h.autoMatched) {
            const res = evaluateVerbChainStep(verbChainState, verbChainTyped, { autoCheck: true });
            if (res.ok) handleVerbChainAdvance(res);
          }
        });

        // Mode 1: Buchstabieren bindings
        const buchInp = container.querySelector('#dw-buch-input');

        // Sentence Character-by-Character Study bindings
        const sentInp = container.querySelector('#dw-sent-input');
        const targetSent = curCard.sentenceDe || curCard.word;

        sentInp?.addEventListener('input', (e) => {
          typedVal = e.target.value;
          const wrap = container.querySelector('#dw-sent-slots-wrap');
          if (wrap) wrap.innerHTML = renderSentenceLiveSlots(targetSent, typedVal, esc);
        });

        const runSentenceCheck = () => {
          if (!curCard.isSentence) return;
          const g = gradeSentenceAttempt(targetSent, typedVal, { hintsUsed: hintCount });
          sentenceGrade = g;
          revealed = true;
          resultOk = g.exactMatch;
          recommendedRating = g.suggestedRating;
          if (g.exactMatch || g.charAccuracyPct >= 90) audio.sfx.ok();
          else audio.sfx.bad();
          audio.speak(targetSent);
          ui.preserveScroll(() => draw());
        };

        sentInp?.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !e.shiftKey && !revealed) {
            e.preventDefault();
            runSentenceCheck();
          }
        });

        container.querySelector('#dw-sent-check')?.addEventListener('click', runSentenceCheck);

        container.querySelector('#dw-sent-hint-ch')?.addEventListener('click', () => {
          audio.sfx.tap();
          hintCount += 1;
          typedVal = computeSentenceHint(targetSent, typedVal, 'char');
          if (sentInp) {
            sentInp.value = typedVal;
            sentInp.focus();
            try { sentInp.setSelectionRange(typedVal.length, typedVal.length); } catch { /* ignore */ }
          }
          const wrap = container.querySelector('#dw-sent-slots-wrap');
          if (wrap) wrap.innerHTML = renderSentenceLiveSlots(targetSent, typedVal, esc);
        });

        container.querySelector('#dw-sent-hint-w')?.addEventListener('click', () => {
          audio.sfx.tap();
          hintCount += 2;
          typedVal = computeSentenceHint(targetSent, typedVal, 'word');
          if (sentInp) {
            sentInp.value = typedVal;
            sentInp.focus();
            try { sentInp.setSelectionRange(typedVal.length, typedVal.length); } catch { /* ignore */ }
          }
          const wrap = container.querySelector('#dw-sent-slots-wrap');
          if (wrap) wrap.innerHTML = renderSentenceLiveSlots(targetSent, typedVal, esc);
        });

        container.querySelector('#dw-sent-retry')?.addEventListener('click', () => {
          audio.sfx.tap();
          revealed = false;
          sentenceGrade = null;
          ui.preserveScroll(() => draw());
          const nextTa = container.querySelector('#dw-sent-input');
          if (nextTa) {
            nextTa.focus();
            try { nextTa.setSelectionRange(nextTa.value.length, nextTa.value.length); } catch { /* ignore */ }
          }
        });

        const needsArt = requiresArticleForCard(curCard);
        const buchTarget = getBuchstabierenTarget(curCard);

        const runBuchCheck = () => {
          if (revealed) return;
          const res = gradeBuchstabierenAnswer(typedVal, curCard, { hintsUsed: hintCount });
          revealed = true;
          resultOk = res.ok;
          resultText = res.resultText;
          capCoachText = res.capCoachText;
          recommendedRating = res.recommendedRating;
          if (res.ok) audio.sfx.ok();
          else audio.sfx.bad();
          audio.speak(speakText);
          ui.preserveScroll(() => draw());
        };

        buchInp?.addEventListener('input', (e) => {
          typedVal = e.target.value;
          const normTyped = normalizeBuchInput(typedVal);
          const wrap = container.querySelector('#dw-buch-slots-wrap');
          if (wrap) wrap.innerHTML = renderLetterSlots(buchTarget, normTyped, esc, { requireArticle: needsArt });

          // Strict auto-pass: for nouns with article, passes ONLY when BOTH article AND noun match!
          const liveCheck = gradeBuchstabierenAnswer(typedVal, curCard, { hintsUsed: hintCount });
          if (liveCheck.ok && !revealed) {
            audio.sfx.ok();
            audio.speak(speakText);
            revealed = true;
            resultOk = true;
            resultText = liveCheck.resultText;
            capCoachText = liveCheck.capCoachText;
            recommendedRating = liveCheck.recommendedRating;
            ui.preserveScroll(() => draw());
          }
        });

        buchInp?.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !revealed) {
            e.preventDefault();
            runBuchCheck();
          }
        });

        container.querySelector('#dw-buch-check')?.addEventListener('click', runBuchCheck);

        container.querySelector('#dw-buch-retry')?.addEventListener('click', () => {
          audio.sfx.tap();
          revealed = false;
          resultOk = null;
          resultText = '';
          capCoachText = '';
          typedVal = '';
          ui.preserveScroll(() => draw());
          const nextInp = container.querySelector('#dw-buch-input');
          nextInp?.focus();
        });

        container.querySelector('#dw-buch-hint')?.addEventListener('click', () => {
          audio.sfx.tap();
          const normTyped = normalizeBuchInput(typedVal);
          let nextLen = Math.min(buchTarget.length, Math.max(normTyped.length + 1, hintCount + 1));
          // Advance cleanly across the space right after der/die/das so 1 hint never wastes on a space!
          if (buchTarget[nextLen - 1] === ' ' && nextLen < buchTarget.length) nextLen += 1;
          hintCount = nextLen;
          typedVal = buchTarget.slice(0, hintCount);
          if (buchInp) {
            buchInp.value = typedVal;
            buchInp.focus();
            try { buchInp.setSelectionRange(typedVal.length, typedVal.length); } catch { /* ignore */ }
          }
          const wrap = container.querySelector('#dw-buch-slots-wrap');
          if (wrap) wrap.innerHTML = renderLetterSlots(buchTarget, typedVal, esc, { requireArticle: needsArt });
          if (typedVal.toLowerCase() === buchTarget.toLowerCase()) {
            revealed = true;
            resultOk = true;
            resultText = 'ইঙ্গিতসহ সম্পূর্ণ হয়েছে!';
            recommendedRating = 2;
            audio.speak(speakText);
            ui.preserveScroll(() => draw());
          }
        });

        // Mode 3: Verb-Form Sub-Mode Switcher (Full 6-Form Matrix vs Quick 1-Form)
        container.querySelectorAll('[data-vsub]').forEach((b) => {
          b.addEventListener('click', () => {
            audio.sfx.tap();
            verbSubMode = b.dataset.vsub;
            if (verbSubMode === 'single' && curCard.verbForms && !currentVerbPrompt) {
              currentVerbPrompt = buildVerbDrillPrompt(curCard);
              activeRevealTense = currentVerbPrompt?.tense || 'praesens';
            }
            ui.preserveScroll(() => draw());
          });
        });

        // Mode 3A: Free-Choice 6-Form × 4-Tense Verb Matrix bindings
        container.querySelectorAll('[data-vm-tense]').forEach((b) => {
          b.addEventListener('click', () => {
            if (b.disabled) return;
            audio.sfx.tap();
            verbMatrixTense = b.dataset.vmTense;
            ui.preserveScroll(() => draw());
          });
        });

        const vmDraft = getTenseDraft(verbMatrixTense);
        const vmRowsBuilt = curCard.verbForms ? buildVerbMatrixRows(curCard, verbMatrixTense) : null;

        const updateVmCheckLabel = () => {
          const lbl = container.querySelector('#dw-vm-check-lbl');
          if (!lbl || !vmRowsBuilt) return;
          const filled = vmRowsBuilt.rows.filter(
            (rw) => !vmDraft.skipped.has(rw.key) && String(vmDraft.inputs[rw.key] || '').trim().length > 0
          ).length;
          lbl.textContent = filled > 0
            ? `যাচাই করুন (${toBnNum(filled)}/${toBnNum(vmRowsBuilt.rows.length)}টি লেখা)`
            : 'সব উত্তর দেখুন';
        };

        const runVerbMatrixCheck = () => {
          if (!curCard.verbForms) return;
          const g = gradeVerbMatrix(curCard, verbMatrixTense, vmDraft.inputs, vmDraft.skipped);
          vmDraft.grade = g;
          if (g.attemptedCount === 0 || g.allAttemptedOk) audio.sfx.ok();
          else audio.sfx.bad();
          const firstRow = g.rows.find((rw) => rw.status !== 'skipped') || g.rows[0];
          if (firstRow?.speakText) audio.speak(firstRow.speakText);
          ui.preserveScroll(() => draw());
        };

        const vmInputs = Array.from(container.querySelectorAll('[data-vm-in]'));
        vmInputs.forEach((inp, idx) => {
          const key = inp.dataset.vmIn;
          inp.addEventListener('input', (e) => {
            vmDraft.inputs[key] = e.target.value;
            updateVmCheckLabel();
          });
          inp.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter') return;
            e.preventDefault();
            const nextEnabled = vmInputs.slice(idx + 1).find((x) => !x.disabled);
            if (nextEnabled) nextEnabled.focus();
            else runVerbMatrixCheck();
          });
        });

        container.querySelectorAll('[data-vm-skip]').forEach((btn) => {
          btn.addEventListener('click', () => {
            audio.sfx.tap();
            const key = btn.dataset.vmSkip;
            if (vmDraft.skipped.has(key)) vmDraft.skipped.delete(key);
            else vmDraft.skipped.add(key);
            ui.preserveScroll(() => draw());
          });
        });

        container.querySelector('#dw-vm-check')?.addEventListener('click', runVerbMatrixCheck);

        container.querySelector('#dw-vm-clear')?.addEventListener('click', () => {
          audio.sfx.tap();
          vmDraft.inputs = {};
          vmDraft.skipped.clear();
          ui.preserveScroll(() => draw());
        });

        container.querySelector('#dw-vm-retry')?.addEventListener('click', () => {
          audio.sfx.tap();
          const prev = vmDraft.grade;
          vmDraft.grade = null;
          if (prev) {
            // Keep already-exact rows filled; clear wrong/warn rows so learner focuses on fixing/completing!
            for (const rw of prev.rows) {
              if (rw.status === 'bad' || rw.status === 'warn') {
                vmDraft.inputs[rw.key] = '';
              }
            }
            if (prev.attemptedCount === 0) vmDraft.skipped.clear();
          }
          ui.preserveScroll(() => draw());
          const firstBlank = Array.from(container.querySelectorAll('[data-vm-in]')).find((x) => !x.disabled && !x.value.trim());
          firstBlank?.focus();
        });

        // Mode 3B: Single Verb-Form bindings
        const vfA = container.querySelector('#dw-vform-a');
        const vfB = container.querySelector('#dw-vform-b');

        vfA?.addEventListener('input', (e) => { typedVerbA = e.target.value; });
        vfB?.addEventListener('input', (e) => { typedVerbB = e.target.value; });
        const runVerbCheck = () => {
          if (!currentVerbPrompt) return;
          const chk = checkVerbDrillAnswer(currentVerbPrompt, typedVerbA, typedVerbB);
          revealed = true;
          resultOk = chk.ok;
          resultText = chk.feedbackBn;
          recommendedRating = chk.ok ? 3 : 1;
          activeRevealTense = currentVerbPrompt.tense;
          if (chk.ok) audio.sfx.ok();
          else audio.sfx.bad();
          audio.speak(currentVerbPrompt.speakAnswer);
          ui.preserveScroll(() => draw());
        };
        container.querySelector('#dw-vform-check')?.addEventListener('click', runVerbCheck);
        vfA?.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !revealed) runVerbCheck(); });
        vfB?.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !revealed) runVerbCheck(); });

        // Mode 4: Artikel drill bindings
        container.querySelectorAll('[data-art-pick]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (revealed) return;
            pickedArt = btn.dataset.artPick;
            const correctKey = curCard.gender === 'pl' ? 'pl' : curCard.article;
            const ok = pickedArt === correctKey;
            revealed = true;
            resultOk = ok;
            resultText = ok
              ? `সঠিক! ${curCard.article} ${curCard.word}`
              : `সঠিক আর্টিকেল: ${curCard.article} ${curCard.word}`;
            recommendedRating = ok ? 3 : 1;
            if (ok) audio.sfx.ok();
            else audio.sfx.bad();
            const fullSpeak = curCard.plural && !curCard.plural.startsWith('—')
              ? `${curCard.article} ${curCard.word}, ${curCard.plural}`
              : `${curCard.article} ${curCard.word}`;
            audio.speak(fullSpeak);
            ui.preserveScroll(() => draw());
          });
        });

        // Reveal button
        container.querySelector('#dw-fsrs-reveal')?.addEventListener('click', () => {
          audio.sfx.flip();
          revealed = true;
          audio.speak(currentVerbPrompt ? currentVerbPrompt.speakAnswer : speakText);
          ui.preserveScroll(() => draw());
        });

        // Revealed card 4-tense switcher & tap-to-speak
        container.querySelectorAll('[data-fsrs-tense]').forEach((b) => {
          b.addEventListener('click', () => {
            audio.sfx.tap();
            activeRevealTense = b.dataset.fsrsTense;
            ui.preserveScroll(() => draw());
          });
        });
        container.querySelectorAll('[data-fsrs-say]').forEach((b) => {
          b.addEventListener('click', () => audio.speak(b.dataset.fsrsSay));
        });

        // 4 FSRS-5 Rating Buttons (defense-in-depth lock: mandatory verb chain MUST be 100% complete first!)
        container.querySelectorAll('[data-rate]').forEach((btn) => {
          btn.addEventListener('click', async () => {
            const chainRequiredNow = isMandatoryVerbCard(curCard) && (
              studyMode === 'buchstabieren' || (studyMode === 'verb-form' && verbSubMode === 'chain')
            );
            if (chainRequiredNow && (!verbChainState || !verbChainState.isComplete)) {
              audio.sfx.bad();
              ui.toast('কার্ড সম্পূর্ণ করতে সব প্রয়োজনীয় ভার্ব ফর্ম আগে লিখুন!', 'warn', 2000);
              return;
            }
            const r = Number(btn.dataset.rate);
            const msSpent = Date.now() - cardShownAt;
            await fsrs.reviewCard(curCard.id, r, { mode: curCard.isSentence ? 'sentence' : studyMode, msSpent });
            if (r >= 3) {
              audio.sfx.ok();
              store.awardXP(5);
            } else {
              audio.sfx.tap();
            }
            currentCardId = null;
            resetCardInteraction();
            ui.preserveScroll(() => draw());
          });
        });
      }

      // Deck Tab bindings — Quick-Add kind switcher (Word | Sentence)
      container.querySelectorAll('[data-add-kind]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          addKind = b.dataset.addKind;
          ui.preserveScroll(() => draw());
        });
      });

      container.querySelectorAll('[data-sent-lv]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          sentAddLevel = b.dataset.sentLv;
          container.querySelectorAll('[data-sent-lv]').forEach((x) => {
            x.classList.toggle('is-active', x.dataset.sentLv === sentAddLevel);
          });
        });
      });

      const addDe = container.querySelector('#dw-fsrs-add-de');
      const addBn = container.querySelector('#dw-fsrs-add-bn');
      const addSug = container.querySelector('#dw-fsrs-add-suggest');

      const sentDeEl = container.querySelector('#dw-fsrs-sent-de');
      const sentBnEl = container.querySelector('#dw-fsrs-sent-bn');
      const sentPrevEl = container.querySelector('#dw-fsrs-sent-preview');

      let sentTimer = null;
      sentDeEl?.addEventListener('input', () => {
        clearTimeout(sentTimer);
        sentTimer = setTimeout(() => {
          if (!sentPrevEl) return;
          const val = (sentDeEl.value || '').replace(/\s+/g, ' ').trim();
          if (val.length < 4) { sentPrevEl.innerHTML = ''; return; }
          const dup = fsrs.hasSentence(val);
          const wc = (val.match(/[A-Za-zÄÖÜäöüßẞ0-9]+/g) || []).length;
          sentPrevEl.innerHTML = `
            <div style="padding:7px 10px;border-radius:var(--radius-xs);background:${dup ? 'var(--state-warning-bg)' : 'var(--bg-elevated)'};border:1px solid ${dup ? 'var(--state-warning)' : 'var(--border-subtle)'};font-size:0.78rem">
              ${dup ? `<div class="dw-bn" style="color:var(--state-warning);font-weight:800;margin-bottom:3px">এই বাক্যটি আগেই আপনার ডেকে আছে!</div>` : ''}
              <div class="dw-pron-bn" style="margin:0;font-size:0.8rem"><span class="dw-pron-tag">উচ্চারণ · ${toBnNum(wc)} শব্দ</span>${esc(toBanglaPron(val))}</div>
            </div>
          `;
        }, 120);
      });

      container.querySelector('#dw-fsrs-sent-add-btn')?.addEventListener('click', () => {
        const rawDe = (sentDeEl?.value || '').replace(/\s+/g, ' ').trim();
        const rawBn = (sentBnEl?.value || '').replace(/\s+/g, ' ').trim();
        const wc = (rawDe.match(/[A-Za-zÄÖÜäöüßẞ0-9]+/g) || []).length;
        if (!rawDe || wc < 2) {
          ui.toast('অন্তত ২টি জার্মান শব্দের একটি বাক্য লিখুন।', 'warn');
          return;
        }
        const res = fsrs.addSentenceCard({
          sentenceDe: rawDe,
          meaningBn: rawBn,
          level: sentAddLevel === 'দৈনন্দিন' ? 'A1' : sentAddLevel,
          tags: sentAddLevel === 'দৈনন্দিন' ? ['দৈনন্দিন'] : [sentAddLevel]
        });
        if (!res.added) {
          ui.toast('এই বাক্যটি আগেই আপনার ডেকে আছে!', 'info');
          return;
        }
        audio.sfx.ok();
        ui.toast('নতুন জার্মান বাক্য Anki FSRS ডেকে যোগ হয়েছে!', 'success');
        draw();
      });

      let sugTimer = null;
      addDe?.addEventListener('input', () => {
        clearTimeout(sugTimer);
        sugTimer = setTimeout(() => {
          const val = (addDe.value || '').trim().replace(/^(der|die|das)\s+/i, '');
          const hit = val.length >= 2 ? lexiconStore.resolve(val) : null;
          quickSuggest = hit?.primary || null;
          if (!addSug) return;
          if (!quickSuggest) { addSug.innerHTML = ''; return; }
          const already = fsrs.hasCardById(quickSuggest.id);
          addSug.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:var(--radius-xs);background:var(--brand-primary-soft);font-size:0.78rem">
              <span class="dw-bn"><strong>${esc(quickSuggest.a ? `${quickSuggest.a} ${quickSuggest.w}` : quickSuggest.w)}</strong> — ${esc(quickSuggest.m)}</span>
              <button type="button" class="dw-btn ${already ? 'dw-btn-secondary' : 'dw-btn-primary'}" id="dw-fsrs-sug-add" style="min-height:30px;padding:3px 10px;font-size:0.72rem" ${already ? 'disabled' : ''}>
                ${already ? 'আছে' : '+ যোগ'}
              </button>
            </div>
          `;
          addSug.querySelector('#dw-fsrs-sug-add')?.addEventListener('click', () => {
            const res = fsrs.addCardFromEntry(quickSuggest);
            if (res.added) {
              audio.sfx.ok();
              ui.toast(`„${quickSuggest.w}“ Anki ডেকে যোগ হয়েছে!`, 'success');
              draw();
            }
          });
        }, 160);
      });

      container.querySelectorAll('[data-add-art]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          addWordArt = b.dataset.addArt || '';
          container.querySelectorAll('[data-add-art]').forEach((x) => {
            x.classList.toggle('is-active', (x.dataset.addArt || '') === addWordArt);
          });
        });
      });

      container.querySelector('#dw-fsrs-add-btn')?.addEventListener('click', () => {
        const rawDe = (addDe?.value || '').trim();
        const rawBn = (addBn?.value || '').trim();
        if (!rawDe) {
          ui.toast('আগে জার্মান শব্দটি লিখুন।', 'warn');
          return;
        }
        let article = (addWordArt === 'der' || addWordArt === 'die' || addWordArt === 'das') ? addWordArt : '';
        let pos = addWordArt === 'verb' ? 'verb' : '';
        let gender = '';
        let word = rawDe;
        const m = rawDe.match(/^(der|die|das)\s+(.+)$/i);
        if (m) {
          article = m[1].toLowerCase();
          pos = 'noun';
          word = m[2].trim();
        }
        if (article) {
          gender = article === 'der' ? 'm' : article === 'die' ? 'f' : 'n';
        }
        const res = fsrs.addCard({ word, article, gender, pos, meaningBn: rawBn });
        if (!res.added) {
          ui.toast(`„${res.card?.article ? `${res.card.article} ${res.card.word}` : (res.card?.word || rawDe)}“ আগেই আপনার ডেকে আছে!`, 'info');
          return;
        }
        addWordArt = '';
        audio.sfx.ok();
        const disp = res.card?.article ? `${res.card.article} ${res.card.word}` : res.card.word;
        ui.toast(`„${disp}“ Anki FSRS ডেকে যোগ হয়েছে!`, 'success');
        draw();
      });

      const searchEl = container.querySelector('#dw-deck-search');
      searchEl?.addEventListener('input', (e) => {
        deckQuery = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const nextEl = container.querySelector('#dw-deck-search');
        if (nextEl) { nextEl.focus(); try { nextEl.setSelectionRange(pos, pos); } catch {} }
      });

      container.querySelectorAll('[data-dfilter]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          deckFilter = b.dataset.dfilter;
          ui.preserveScroll(() => draw());
        });
      });

      container.querySelectorAll('[data-dlv]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          deckLevelFilter = b.dataset.dlv;
          ui.preserveScroll(() => draw());
        });
      });

      container.querySelectorAll('[data-deck-inspect]').forEach((el) => {
        el.addEventListener('click', () => {
          audio.sfx.tap();
          const id = el.dataset.deckInspect;
          if (el.dataset.deckIsSent === '1') {
            const c = fsrs.getCardById(id);
            if (c) openEditModal(c);
          } else {
            openWordInspectorById(id);
          }
        });
      });

      container.querySelectorAll('[data-deck-say]').forEach((b) => {
        b.addEventListener('click', () => audio.speak(b.dataset.deckSay));
      });

      container.querySelectorAll('[data-deck-edit]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          const c = fsrs.getCardById(b.dataset.deckEdit);
          if (c) openEditModal(c);
        });
      });

      container.querySelectorAll('[data-deck-del]').forEach((b) => {
        b.addEventListener('click', async () => {
          const c = fsrs.getCardById(b.dataset.deckDel);
          if (!c) return;
          const ok = await ui.confirmSheet({
            title: 'কার্ডটি মুছে ফেলবেন?',
            message: `„${c.word}“ কার্ডটি এবং এর পুরো FSRS রিভিউ হিস্ট্রি স্থায়ীভাবে মুছে যাবে।`,
            confirmLabel: 'হ্যাঁ, মুছুন',
            cancelLabel: 'বাতিল',
            danger: true
          });
          if (ok) {
            audio.sfx.tap();
            fsrs.removeCardById(c.id);
            ui.toast(`„${c.word}“ মুছে ফেলা হয়েছে`, 'info', 1500);
            ui.preserveScroll(() => draw());
          }
        });
      });

      // Stats & Settings bindings
      container.querySelector('#dw-stats-drill-leeches')?.addEventListener('click', () => {
        audio.sfx.tap();
        tab = 'review';
        cardKindFilter = 'all';
        onlyLeeches = true;
        currentCardId = null;
        resetCardInteraction();
        draw();
      });
      container.querySelectorAll('[data-set-goal]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          fsrs.updateSettings({ dailyReviewGoal: Number(b.dataset.setGoal) });
          ui.preserveScroll(() => draw());
        });
      });
      container.querySelectorAll('[data-set-ret]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          fsrs.updateSettings({ desiredRetention: Number(b.dataset.setRet) });
          ui.preserveScroll(() => draw());
        });
      });
      container.querySelectorAll('[data-set-new]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          fsrs.updateSettings({ dailyNewLimit: Number(b.dataset.setNew) });
          ui.preserveScroll(() => draw());
        });
      });
      container.querySelectorAll('[data-set-ahead]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          fsrs.updateSettings({ learnAheadMin: Number(b.dataset.setAhead) });
          ui.preserveScroll(() => draw());
        });
      });
      // Custom 4-Button Interval Control bindings (with auto monotonic guard & non-destructive persistence!)
      container.querySelectorAll('[data-bi-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          const nextMode = b.dataset.biMode;
          fsrs.updateSettings({ buttonIntervals: { mode: nextMode } });
          const msg = nextMode === 'fsrs'
            ? 'অফিশিয়াল FSRS-5 সময় চালু হয়েছে'
            : nextMode === 'smart-custom'
              ? 'স্মার্ট কাস্টম ৪ বাটন চালু হয়েছে'
              : 'সবসময় ফিক্সড ৪ বাটন চালু হয়েছে';
          ui.toast(msg, 'success', 1600);
          ui.preserveScroll(() => draw());
        });
      });

      const applyCustomButtonInputs = () => {
        const curBi = fsrs.getSettings().buttonIntervals;
        const keys = ['againMin', 'hardMin', 'goodMin', 'easyMin'];
        const rawPatch = {
          mode: curBi.mode === 'fsrs' ? 'smart-custom' : curBi.mode
        };
        for (const k of keys) {
          const valEl = container.querySelector(`[data-bi-val="${k}"]`);
          const unitEl = container.querySelector(`[data-bi-unit="${k}"]`);
          if (valEl && unitEl) {
            rawPatch[k] = combineValueUnitToMinutes(valEl.value, unitEl.value);
          }
        }
        const hadOrderFix = rawPatch.hardMin < rawPatch.againMin
          || rawPatch.goodMin < rawPatch.hardMin
          || rawPatch.easyMin < rawPatch.goodMin;
        fsrs.updateSettings({ buttonIntervals: rawPatch });
        if (hadOrderFix) {
          ui.toast('ক্রম ঠিক রাখতে অটো সমন্বয় করা হয়েছে (আবার ≤ কঠিন ≤ ভালো ≤ সহজ)', 'info', 2200);
        } else {
          ui.toast('৪ বাটনের সময় সংরক্ষিত হয়েছে!', 'success', 1300);
        }
        ui.preserveScroll(() => draw());
      };

      container.querySelectorAll('[data-bi-val], [data-bi-unit]').forEach((el) => {
        el.addEventListener('change', () => {
          audio.sfx.tap();
          applyCustomButtonInputs();
        });
      });

      container.querySelectorAll('[data-bi-preset]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          const p = b.dataset.biPreset;
          const curMode = fsrs.getSettings().buttonIntervals.mode;
          const targetMode = curMode === 'fixed-custom' ? 'fixed-custom' : 'smart-custom';
          if (p === 'anki') {
            fsrs.updateSettings({
              buttonIntervals: { mode: targetMode, againMin: 1, hardMin: 10, goodMin: 24 * 60, easyMin: 4 * 24 * 60 }
            });
            ui.toast('Anki আদর্শ সময় (১মি · ১০মি · ১দি · ৪দি) সেট হয়েছে!', 'success', 1800);
          } else if (p === 'exam') {
            fsrs.updateSettings({
              buttonIntervals: { mode: targetMode, againMin: 1, hardMin: 5, goodMin: 12 * 60, easyMin: 2 * 24 * 60 }
            });
            ui.toast('পরীক্ষা স্প্রিন্ট সময় (১মি · ৫মি · ১২ঘ · ২দি) সেট হয়েছে!', 'success', 1800);
          }
          ui.preserveScroll(() => draw());
        });
      });

      container.querySelector('#dw-bi-reset')?.addEventListener('click', () => {
        audio.sfx.tap();
        fsrs.resetButtonIntervals();
        ui.toast('ডিফল্ট অফিশিয়াল FSRS-5-এ ফিরে এসেছে!', 'info', 1700);
        ui.preserveScroll(() => draw());
      });

      container.querySelector('#dw-fsrs-toggle-auto')?.addEventListener('click', () => {
        audio.sfx.tap();
        const cur = fsrs.getSettings().autoEnrollMistakes;
        fsrs.updateSettings({ autoEnrollMistakes: !cur });
        ui.preserveScroll(() => draw());
      });

      container.querySelector('#dw-fsrs-open-gh-sync')?.addEventListener('click', () => {
        audio.sfx.tap();
        githubSync.openSyncModal();
      });

      container.querySelector('#dw-fsrs-export-json')?.addEventListener('click', async () => {
        audio.sfx.tap();
        try {
          const json = await store.exportFullBackupJSON();
          const blob = new Blob([json], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `deutsch-anki-fsrs-backup-${new Date().toISOString().slice(0, 10)}.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          ui.toast('Anki FSRS ব্যাকআপ ডাউনলোড হয়েছে!', 'success', 2000);
        } catch {
          ui.toast('ব্যাকআপ ডাউনলোড করা যায়নি', 'error', 2000);
        }
      });

      const importFileEl = container.querySelector('#dw-fsrs-import-file');
      container.querySelector('#dw-fsrs-import-json')?.addEventListener('click', () => {
        audio.sfx.tap();
        importFileEl?.click();
      });
      importFileEl?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const text = await file.text();
          await store.importBackupJSON(text);
          await fsrs.reloadFromStorage();
          audio.sfx.ok();
          ui.toast('ব্যাকআপ সফলভাবে রিস্টোর হয়েছে!', 'success', 2200);
          draw();
        } catch {
          ui.toast('সঠিক Anki FSRS JSON ব্যাকআপ ফাইল দিন', 'error', 2400);
        } finally {
          e.target.value = '';
        }
      });
    };

    // Ensure FSRS-5 & Lexicon are initialized, then render
    fsrs.init().then(() => {
      draw();
      if (scrollToIntervalsAfterRender) {
        scrollToIntervalsAfterRender = false;
        setTimeout(() => {
          container.querySelector('#dw-fsrs-btn-intervals-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    });

    // Live countdown & due-card auto-refresh timer (fixes FS-04!)
    clearInterval(refreshTimer);
    refreshTimer = setInterval(() => {
      const now = Date.now();
      const cdEl = container.querySelector('#dw-fsrs-countdown');
      if (tab === 'review' && !currentCardId) {
        const { queue } = getActiveQueue(now);
        if (queue.length > 0) {
          draw();
          return;
        }
        if (cdEl) {
          const nxt = fsrs.getNextUpcomingDue(now);
          if (nxt) cdEl.textContent = formatRelativeDueBn(nxt, now);
        }
      }
    }, 5000);

    // Clean unmount teardown including Topbar ⚙ Control Sheet
    unsubFsrs?.();
    unsubFsrs = fsrs.subscribe(() => {
      if (tab === 'review' && !currentCardId) draw();
    });
  },

  unmount() {
    clearInterval(refreshTimer);
    refreshTimer = null;
    if (unsubFsrs) {
      unsubFsrs();
      unsubFsrs = null;
    }
  }
};
exports.fsrsView = fsrsView;
});

const iconsMod = __req('icons');
const storeMod = __req('store');
const audioMod = __req('audio');
const uiMod = __req('ui');
const lexMod = __req('lexicon-store');
const fsrsEngMod = __req('fsrs-engine');
const fsrsMod = __req('fsrs');
const syncMergeMod = __req('sync-merge');
const ghSyncMod = __req('github-sync');
const wiMod = __req('word-inspector');
const kbdMod = __req('german-keyboard-bar');
const fsrsViewMod = __req('fsrs-view');

global.ESA_WI_FSRS = {
  icon: iconsMod.icon,
  store: storeMod.store,
  audio: audioMod.audio,
  ui: uiMod.ui,
  esc: uiMod.esc,
  lexiconStore: lexMod.lexiconStore,
  fsrs: fsrsMod.fsrs,
  toBnNum: fsrsEngMod.toBnNum,
  syncMerge: syncMergeMod,
  githubSync: ghSyncMod.githubSync,
  fsrsView: fsrsViewMod.fsrsView,
  initGlobalWordInspector: wiMod.initGlobalWordInspector,
  openWordInspector: wiMod.openWordInspector,
  openWordInspectorById: wiMod.openWordInspectorById,
  hideWordInspector: wiMod.hideWordInspector,
  isWordInspectorOpen: wiMod.isWordInspectorOpen,
  initGermanKeyboardBar: kbdMod.initGermanKeyboardBar,
  hideGermanKeyboardBar: kbdMod.hideGermanKeyboardBar
};
})(typeof window !== 'undefined' ? window : globalThis);
