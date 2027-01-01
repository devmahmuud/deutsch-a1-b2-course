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
export function normalizeSentenceKey(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/ẞ/g, 'ß')
    .replace(/[„“"«»'’.,!?;:()[\]{}—–…]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Synchronous FNV-1a 32-bit hex hash (zero crypto dependency, Node + browser identical). */
export function fnv1a32(str) {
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
export function makeSentenceId(sentenceDe) {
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
export function tokenizeSentence(sentence) {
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
export function diffWordChars(targetWord, typedWord) {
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
export function gradeSentenceAttempt(targetDe, typedRaw, { hintsUsed = 0 } = {}) {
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
export function computeLiveSentenceSlots(targetDe, typedRaw) {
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
export function computeSentenceHint(targetDe, typedRaw, mode = 'char') {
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
