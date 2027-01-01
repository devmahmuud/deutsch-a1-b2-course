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

export const MIN_MS = 60 * 1000;
export const HOUR_MS = 60 * MIN_MS;
export const DAY_MS = 24 * HOUR_MS;
export const MAX_CUSTOM_MINUTES = 365 * 24 * 60; // 365 days hard safety ceiling

export const DEFAULT_BUTTON_INTERVALS = Object.freeze({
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
export function sanitizeButtonIntervals(raw = {}) {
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
export function splitMinutesToDisplay(mins) {
  const m = clamp(Math.round(Number(mins) || 1), 1, MAX_CUSTOM_MINUTES);
  if (m % (24 * 60) === 0) return { value: m / (24 * 60), unit: 'd' };
  if (m % 60 === 0 && m >= 60) return { value: m / 60, unit: 'h' };
  return { value: m, unit: 'm' };
}

/** Converts { value, unit } from Settings UI into safe integer minutes [1m..365d] */
export function combineValueUnitToMinutes(value, unit = 'm') {
  const num = Math.max(1, Math.round(Number(value) || 1));
  const mult = unit === 'd' ? 24 * 60 : unit === 'h' ? 60 : 1;
  return clamp(num * mult, 1, MAX_CUSTOM_MINUTES);
}

export const FSRS5_WEIGHTS = [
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

export const FSRS_DECAY = -0.5;
export const FSRS_FACTOR = 19 / 81;
export const MAX_INTERVAL_DAYS = 3650;
export const MASTERY_STABILITY_DAYS = 21;
export const LEECH_LAPSES_THRESHOLD = 8;

const W = FSRS5_WEIGHTS;

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export function initDifficulty(g) {
  return clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
}

export function nextDifficulty(d, g) {
  const deltaD = -W[6] * (g - 3);
  const damped = d + deltaD * ((10 - d) / 9);
  return clamp(W[7] * initDifficulty(4) + (1 - W[7]) * damped, 1, 10);
}

export function retrievability(elapsedDays, stability) {
  return Math.pow(1 + FSRS_FACTOR * Math.max(0, elapsedDays) / Math.max(0.01, stability), FSRS_DECAY);
}

export function intervalDaysForRetention(stability, desiredRetention = 0.90) {
  const rd = clamp(Number(desiredRetention) || 0.90, 0.75, 0.97);
  const raw = (Math.max(0.01, stability) / FSRS_FACTOR) * (Math.pow(rd, 1 / FSRS_DECAY) - 1);
  return clamp(Math.round(raw), 1, MAX_INTERVAL_DAYS);
}

/** Inverse of intervalDaysForRetention: calibrates FSRS-5 stability S cleanly from a custom day interval */
export function stabilityForIntervalDays(days, desiredRetention = 0.90) {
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
export function computeNextFSRS5(card, rating, opts = {}) {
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

export function isCardMastered(card) {
  return (card?.st || card?.state) === 'review' && (Number(card?.s ?? card?.stability) || 0) >= MASTERY_STABILITY_DAYS;
}

export function isCardLeech(card) {
  return (Number(card?.lapses) || 0) >= LEECH_LAPSES_THRESHOLD;
}

/** Returns local midnight timestamp for tomorrow (used by Anki-style Bury / Skip Today) */
export function nextMidnightTs(now = Date.now()) {
  const d = new Date(now);
  d.setHours(24, 0, 0, 0);
  return d.getTime();
}

export function isCardBuried(card, now = Date.now()) {
  return !card?.suspended && Number(card?.buriedUntil || 0) > now;
}

/**
 * Builds the prioritized intra-session study queue with Anki Learn-Ahead & Bury/Skip support!
 */
export function buildSessionQueue(allCards, { now = Date.now(), learnAheadMin = 20, remainingNewBudget = 20 } = {}) {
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
export function toBnNum(n) {
  return String(n ?? 0).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

/**
 * Bug-free Bengali interval formatter (eliminates '২৪ ঘ.' bug & supports years!).
 */
export function formatIntervalBn(ms) {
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

export function formatRelativeDueBn(dueAt, now = Date.now()) {
  const diff = Number(dueAt || 0) - now;
  if (diff <= 0) return 'এখনই বাকি';
  if (diff < 60 * 1000) {
    const secs = Math.max(1, Math.ceil(diff / 1000));
    return `${toBnNum(secs)} সে. পর`;
  }
  return `${formatIntervalBn(diff)} পর`;
}
