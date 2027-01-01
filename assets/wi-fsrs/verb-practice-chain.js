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
import { cleanFormForSpeech } from './german-morphology.js';
import { diffWordChars, tokenizeSentence } from './sentence-diff.js';
import { toBnNum } from './fsrs-engine.js';

function unwrapVerbForms(cardOrVf) {
  if (!cardOrVf) return null;
  if (cardOrVf.praesens) return cardOrVf;
  return cardOrVf.verbForms || null;
}

/**
 * Strictly returns true ONLY for non-sentence Verb / Modal cards that have synthesized verbForms.
 * Nouns, sentences, adjectives, and phrases always return false!
 */
export function isMandatoryVerbCard(card) {
  if (!card || card.isSentence || card.kind === 'sentence') return false;
  if (card.pos !== 'verb' && card.pos !== 'modal') return false;
  return Boolean(card.verbForms && card.verbForms.praesens);
}

/**
 * Builds the ordered list of essential everyday-life German forms to type for a verb.
 */
export function buildEssentialVerbSteps(cardOrVf) {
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
export function createVerbChainState(cardOrVf) {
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
export function normalizeChainStepInput(raw, step) {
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
export function evaluateVerbChainStep(state, rawInput, { autoCheck = false } = {}) {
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
export function computeChainStepHint(state, currentRaw = '') {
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
export function computeChainRecommendedRating(state) {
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
export function formatChainLockMessageBn(state) {
  if (!state || state.isComplete) return '';
  const total = state.steps.length;
  const done = state.completedIds.length;
  const remaining = Math.max(0, total - done);
  return `কার্ড সম্পূর্ণ করতে আরও ${toBnNum(remaining)}টি প্রয়োজনীয় ফর্ম লিখুন (${toBnNum(done)}/${toBnNum(total)} সম্পন্ন)`;
}
