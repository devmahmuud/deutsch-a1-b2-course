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
export const DE_ABBREV_RE = /(?:^|[\s„"(])(z\.B|d\.h|u\.a|o\.ä|v\.a|s\.o|bzw|usw|ca|etc|Nr|Tel|Str|Dr|Prof|Hr|Fr|Mio|Mrd|Std|Min|Sek|Jan|Feb|Mär|Apr|Jun|Jul|Aug|Sep|Okt|Nov|Dez|\d{1,2})\.$/i;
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
export function cleanCapturedSentence(raw) {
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
export function isCapturableSentence(sentenceDe) {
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
export function extractSentenceFromBlock(blockText, tappedWord, nodeText = '', wordStart = 0) {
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
export function isLikelyEnglishChrome(word, clause) {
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
export function extractWordAtPoint(x, y) {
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
export function highlightWordRange(range, rect) {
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

export function clearWordHighlight() {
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
export function initTapEngine({ onInspect }) {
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
