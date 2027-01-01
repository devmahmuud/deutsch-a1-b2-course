/**
 * Deutsch Workbook — 4 Smart Anki FSRS Study Mode Renderers & Validators (src/views/fsrs-modes.js)
 *
 * Modes:
 *   1. Buchstabieren (Disambiguated Lemma-First Active Spelling w/ capitalization coach)
 *   2. Flashcard     (Spoiler-Free Active Recall + Full 4-Tense / Example / Context Reveal)
 *   3. Verb-Form     (Explicit Pronoun + Tense Drill w/ Dual-Box for Trennbare Verben!)
 *   4. Artikel       (Color-Masked der / die / das + Plural Mastery Drill)
 */
import { cleanFormForSpeech } from './german-morphology.js';
import { computeLiveSentenceSlots } from './sentence-diff.js';
import { VERB_TENSES, buildVerbMatrixRows } from './verb-matrix-engine.js';
import {
  normalizeChainStepInput,
  formatChainLockMessageBn,
  computeChainRecommendedRating
} from './verb-practice-chain.js';

export function requiresArticleForCard(card) {
  if (!card || card.isSentence) return false;
  const art = String(card.article || '').trim().toLowerCase();
  return card.pos === 'noun' && (art === 'der' || art === 'die' || art === 'das');
}

export function getBuchstabierenTarget(card) {
  if (!card) return '';
  if (requiresArticleForCard(card)) {
    return `${String(card.article).trim().toLowerCase()} ${String(card.word || '').trim()}`;
  }
  return String(card.word || '').trim();
}

export function getNounSuffixCoachBn(word, article) {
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

export function getBuchstabierenInstruction(card) {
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
export function normalizeBuchInput(raw) {
  return String(raw || '').replace(/\s+/g, ' ').trim();
}

/**
 * Strict, pedagogical Buchstabieren validator:
 *  - For nouns with der/die/das: typing the noun WITHOUT its article NEVER passes!
 *  - Gives targeted Bengali coaching for missing-article, wrong-article, wrong-spelling, and capitalization.
 */
export function gradeBuchstabierenAnswer(rawInput, card, { hintsUsed = 0 } = {}) {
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

export function renderLetterSlots(target, typed, esc, opts = {}) {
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

export function renderBuchstabierenFront(card, typedVal, revealed, esc, icon) {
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
          <button type="button" class="dw-audio-pill" id="dw-fsrs-hear-slow"><span>0.72x</span></button>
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

export function renderFlashcardFront(card, hideArticle, revealed, esc, ui, icon) {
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
        <button type="button" class="dw-audio-pill" id="dw-fsrs-hear-slow"><span>0.72x</span></button>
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
export function buildVerbDrillPrompt(card, seedOffset = 0) {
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

export function checkVerbDrillAnswer(prompt, rawA, rawB = '') {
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

export function renderVerbFormFront(card, prompt, typedA, typedB, revealed, esc, icon) {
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

export function renderArtikelFront(card, pickedArt, revealed, esc, icon) {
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

export function renderRichRevealedBack(card, {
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
export function renderSentenceLiveSlots(targetDe, typedRaw, esc) {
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

export function renderSentenceFront(card, typedVal, revealed, esc, icon, toBnNum) {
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
          <button type="button" class="dw-audio-pill" id="dw-fsrs-hear-slow"><span>0.72x</span></button>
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

export function renderSentenceRevealedBack(card, { grade = null, ratings = [], esc, icon, toBnNum }) {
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
export function renderVerbMatrixCard(card, {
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
export function renderVerbChainStepSlots(step, rawTyped, esc) {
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
export function renderVerbChainCard(card, {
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
            <button type="button" class="dw-audio-pill" id="dw-vchain-hear-slow"><span>0.72x</span></button>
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
