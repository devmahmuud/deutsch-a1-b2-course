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
import { lexiconStore, getPosBnLabel } from './lexicon-store.js';
import { synthesizeVerb, cleanFormForSpeech } from './german-morphology.js';
import { initTapEngine, clearWordHighlight, isCapturableSentence } from './tap-engine.js';
import { toBanglaPron } from './pronunciation-bn.js';
import { audio } from './audio.js';
import { icon } from './icons.js';
import { esc, ui } from './ui.js';
import { fsrs } from './fsrs.js';

let sheetOpen = false;
let sheetOpenedAt = 0;
let currentContext = null; // { entry, matchedForm, alternates, verbForms, clause, tappedRaw, activeTense }
let swipeBound = false;

export function isWordInspectorOpen() {
  return sheetOpen;
}

/** Backwards-compatible lookup export */
export function lookupGermanWord(raw, opts = {}) {
  const res = lexiconStore.resolve(raw, opts);
  return res ? res.primary : null;
}

/** No-op legacy export kept so external callers never break */
export function attachWordInspector() {}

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

export function hideWordInspector() {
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
      <button type="button" class="dw-btn dw-btn-secondary" id="dw-wi-say-slow" style="min-height:44px;font-size:0.82rem;padding:8px 10px"><span>0.72x</span></button>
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

  sheet.querySelector('#dw-wi-say-1x')?.addEventListener('click', () => audio.speak(speakText, { rate: 0.94 }));
  sheet.querySelector('#dw-wi-say-slow')?.addEventListener('click', () => audio.speak(speakText, { rate: 0.72 }));
  sheet.querySelector('#dw-wi-ex-say')?.addEventListener('click', () => audio.speak(entry.ex, { rate: 0.9 }));
  sheet.querySelector('#dw-wi-sent-say')?.addEventListener('click', () => audio.speak(capSentDe, { rate: 0.9 }));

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
      btn.addEventListener('click', () => audio.speak(btn.dataset.wiSay, { rate: 0.88 }));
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
export function openWordInspector(clickedWord, opts = {}) {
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
export function openWordInspectorById(id) {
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

export function initGlobalWordInspector() {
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
