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

export const store = {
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
