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
import { store } from './store.js';
import { lexiconStore, getPosBnLabel } from './lexicon-store.js';
import { synthesizeVerb } from './german-morphology.js';
import { toBanglaPron } from './pronunciation-bn.js';
import {
  computeNextFSRS5,
  buildSessionQueue,
  isCardMastered,
  isCardLeech,
  isCardBuried,
  nextMidnightTs,
  DEFAULT_BUTTON_INTERVALS,
  sanitizeButtonIntervals,
  splitMinutesToDisplay,
  combineValueUnitToMinutes,
  formatIntervalBn,
  formatRelativeDueBn,
  toBnNum,
  DAY_MS
} from './fsrs-engine.js';
import { makeSentenceId, normalizeSentenceKey } from './sentence-diff.js';

export {
  computeNextFSRS5,
  DEFAULT_BUTTON_INTERVALS,
  sanitizeButtonIntervals,
  splitMinutesToDisplay,
  combineValueUnitToMinutes,
  formatIntervalBn,
  formatRelativeDueBn,
  toBnNum,
  isCardMastered,
  isCardLeech,
  isCardBuried,
  nextMidnightTs,
  makeSentenceId,
  normalizeSentenceKey
};

// Backwards-compatible alias
export function computeNextFSRS(card, rating, now = Date.now()) {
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
export function migrateLegacyCardsMap(legacyCardsObj, resolver = lexiconStore) {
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

export const fsrs = {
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
