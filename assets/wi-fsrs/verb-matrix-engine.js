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
import { cleanFormForSpeech } from './german-morphology.js';
import { diffWordChars, tokenizeSentence } from './sentence-diff.js';
import { toBnNum } from './fsrs-engine.js';

export const VERB_TENSES = [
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
export function buildVerbMatrixRows(cardOrVf, tense = 'praesens') {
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
export function normalizeVerbRowInput(raw, row, tense = 'praesens') {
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
export function gradeVerbRow(row, rawInput, { isSkipped = false, tense = 'praesens', verbForms = null } = {}) {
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
export function gradeVerbMatrix(cardOrVf, tense = 'praesens', inputsMap = {}, skippedSet = new Set()) {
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
