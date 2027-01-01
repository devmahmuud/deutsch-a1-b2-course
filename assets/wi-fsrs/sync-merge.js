/**
 * ESATI BD Deutsch A1–B2 — Pure Zero-Data-Loss Cloud Sync Merge Engine
 * (Ported & extended from ShieldPlatform Advance src/core/sync-merge.js)
 *
 * Deterministic, stateless multi-device conflict resolver for offline-first PWA sync:
 *   - Guarantees Anki FSRS-5 cards, delete tombstones, revlog, controllable 4-button intervals,
 *     and A1–B2 course progress (seen, best scores, completed steps, exam scores)
 *     from multiple devices NEVER overwrite or erase each other!
 */

export function computeLevelFromXP(xp) {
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

export function mergeAppObjects(localObj, remoteObj) {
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

export function mergeAppsMap(localApps = {}, remoteApps = {}) {
  const keys = new Set([...Object.keys(localApps || {}), ...Object.keys(remoteApps || {})]);
  const out = {};
  for (const appId of keys) {
    out[appId] = mergeAppObjects(localApps?.[appId], remoteApps?.[appId]);
  }
  return out;
}

/** Monotonically merges ESATI BD A1–B2 per-level progress ({ seen, best, steps, exam }) */
export function mergeCourseLevelProgress(localProg, remoteProg) {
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

export function mergeEsatiCourses(localCourses = {}, remoteCourses = {}) {
  const keys = new Set([...Object.keys(localCourses || {}), ...Object.keys(remoteCourses || {})]);
  const out = {};
  for (const k of keys) {
    out[k] = mergeCourseLevelProgress(localCourses?.[k], remoteCourses?.[k]);
  }
  return out;
}

export function mergeGamification(localG = {}, remoteG = {}) {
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

export function cardFreshnessTs(card) {
  if (!card || typeof card !== 'object') return 0;
  return Math.max(
    Number(card.updatedAt) || 0,
    Number(card.last) || 0,
    Number(card.added) || 0
  );
}

export function mergeFsrsCards(localCards = [], remoteCards = [], localTombstones = {}, remoteTombstones = {}) {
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

export function mergeFsrsRevlog(localLog = [], remoteLog = []) {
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

export function mergeFsrsMeta(localMeta = {}, remoteMeta = {}, mergedCards = [], preferRemote = false) {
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
export function mergeSyncPayloads(local, remote, user = null) {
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
