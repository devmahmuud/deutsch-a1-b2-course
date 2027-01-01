/**
 * Deutsch Workbook — Offline Anki FSRS-5 & 4-Mode Mastery Studio (src/views/fsrs-view.js)
 * Route: #/fsrs
 * Features:
 *   - Official 19-weight FSRS-5 + Learn-Ahead intra-session queue + live countdown refresh
 *   - 4 Study Modes: Buchstabieren · Flashcard · Verb-Form (Trennbare Verben!) · Artikel (der/die/das)
 *   - 1-Tap Undo, Smart Lexicon Quick-Add, Search & 7 Filter Chips, Edit/Suspend, Confirm-Delete
 *   - 30-Day True Retention %, 7-Day Workload Forecast Bar Chart & FSRS-5 Settings
 */
import {
  fsrs,
  formatRelativeDueBn,
  toBnNum,
  splitMinutesToDisplay,
  combineValueUnitToMinutes
} from './fsrs.js';
import { lexiconStore } from './lexicon-store.js';
import { openWordInspectorById } from './word-inspector.js';
import { toBanglaPron } from './pronunciation-bn.js';
import { esc } from './ui.js';
import { githubSync } from './github-sync.js';
import {
  requiresArticleForCard,
  getBuchstabierenTarget,
  normalizeBuchInput,
  gradeBuchstabierenAnswer,
  renderLetterSlots,
  renderBuchstabierenFront,
  renderFlashcardFront,
  buildVerbDrillPrompt,
  checkVerbDrillAnswer,
  renderVerbFormFront,
  renderArtikelFront,
  renderRichRevealedBack,
  renderSentenceLiveSlots,
  renderSentenceFront,
  renderSentenceRevealedBack,
  renderVerbMatrixCard,
  renderVerbChainStepSlots,
  renderVerbChainCard
} from './fsrs-modes.js';
import { gradeSentenceAttempt, computeSentenceHint } from './sentence-diff.js';
import { gradeVerbMatrix, buildVerbMatrixRows } from './verb-matrix-engine.js';
import {
  isMandatoryVerbCard,
  createVerbChainState,
  evaluateVerbChainStep,
  computeChainStepHint
} from './verb-practice-chain.js';

let refreshTimer = null;
let unsubFsrs = null;

export const fsrsView = {
  mount(container, ctx) {
    const { audio, ui, icon, store, shell } = ctx;

    let tab = 'review';                 // 'review' | 'deck' | 'stats'
    let scrollToIntervalsAfterRender = false;
    try {
      if (sessionStorage.getItem('dw_fsrs_jump') === 'intervals') {
        sessionStorage.removeItem('dw_fsrs_jump');
        tab = 'stats';
        scrollToIntervalsAfterRender = true;
      }
    } catch { /* ignore */ }
    let cardKindFilter = 'all';         // 'all' | 'word' | 'sentence'
    let onlyLeeches = false;            // Focus solely on repeatedly missed cards
    let studyMode = 'buchstabieren';    // 'buchstabieren' | 'flashcard' | 'verb-form' | 'artikel'
    let verbSubMode = 'chain';          // 'chain' (mandatory essential forms) | 'matrix' (6-form) | 'single' (quick 1-form)
    let verbMatrixTense = 'praesens';   // 'praesens' | 'perfekt' | 'praeteritum' | 'imperativ'
    let verbMatrixDrafts = {};          // { [tense]: { inputs: {}, skipped: Set, grade: null } }
    let verbChainState = null;          // Mandatory sequential verb forms chain state
    let verbChainTyped = '';            // Current step input value
    let revealed = false;
    let cardShownAt = Date.now();
    let typedVal = '';
    let typedVerbA = '';
    let typedVerbB = '';
    let hintCount = 0;
    let hideArticle = true;
    let pickedArt = null;
    let resultOk = null;
    let resultText = '';
    let capCoachText = '';
    let sentenceGrade = null;
    let recommendedRating = null;
    let activeRevealTense = 'praesens';
    let currentCardId = null;
    let currentVerbPrompt = null;

    // Deck Manager state
    let deckQuery = '';
    let deckFilter = 'all';
    let deckLevelFilter = 'all';        // 'all' | 'A1' | 'A2' | 'B1' | 'B2'
    let quickSuggest = null;
    let addKind = 'word';               // 'word' | 'sentence'
    let addWordArt = '';                // '' | 'der' | 'die' | 'das'
    let sentAddLevel = 'A1';            // 'A1' | 'A2' | 'B1' | 'B2' | 'দৈনন্দিন'

    const resetCardInteraction = () => {
      revealed = false;
      cardShownAt = Date.now();
      typedVal = '';
      typedVerbA = '';
      typedVerbB = '';
      hintCount = 0;
      pickedArt = null;
      resultOk = null;
      resultText = '';
      capCoachText = '';
      sentenceGrade = null;
      recommendedRating = null;
      activeRevealTense = 'praesens';
      currentVerbPrompt = null;
      verbMatrixTense = 'praesens';
      verbMatrixDrafts = {};
      verbChainState = null;
      verbChainTyped = '';
    };

    const getTenseDraft = (tense) => {
      if (!verbMatrixDrafts[tense]) {
        verbMatrixDrafts[tense] = { inputs: {}, skipped: new Set(), grade: null };
      }
      return verbMatrixDrafts[tense];
    };

    const getActiveQueue = (now = Date.now()) => {
      const filterPos = cardKindFilter === 'sentence'
        ? null
        : (studyMode === 'verb-form' ? 'verb' : studyMode === 'artikel' ? 'noun' : null);
      return fsrs.getSessionQueue(now, { filterPos, cardKind: cardKindFilter, onlyLeeches });
    };

    const draw = () => {
      const now = Date.now();
      const stats = fsrs.getStats(now);
      const { queue, counts } = getActiveQueue(now);
      const curCard = queue[0] || null;

      if (curCard && curCard.id !== currentCardId) {
        currentCardId = curCard.id;
        resetCardInteraction();
        if (studyMode === 'verb-form' && curCard.verbForms) {
          currentVerbPrompt = buildVerbDrillPrompt(curCard);
          activeRevealTense = currentVerbPrompt?.tense || 'praesens';
        }
      } else if (!curCard) {
        currentCardId = null;
      } else if (studyMode === 'verb-form' && curCard.verbForms && !currentVerbPrompt) {
        currentVerbPrompt = buildVerbDrillPrompt(curCard);
        activeRevealTense = currentVerbPrompt?.tense || 'praesens';
      }

      const qc = stats.queueCounts || { newCount: 0, learning: 0, review: 0 };
      const dailyGoal = stats.dailyReviewGoal || 20;
      const todayRev = stats.today?.reviewed || 0;
      const goalPct = Math.min(100, Math.round((todayRev / Math.max(1, dailyGoal)) * 100));
      const goalMet = todayRev >= dailyGoal;
      const buriedCount = stats.buried || 0;

      // Tier-2 Topbar ⚙ Control Sheet for Anki FSRS Studio (zero screen clutter!)
      if (shell?.setControlSheet) {
        const ctrlSections = [
          {
            id: 'fsrs-kind',
            title: 'কার্ডের ধরন ফিল্টার',
            type: 'pills',
            items: [
              { label: `সব ডিউ (${toBnNum(stats.due)})`, value: 'all', active: cardKindFilter === 'all', onSelect: () => { cardKindFilter = 'all'; currentCardId = null; resetCardInteraction(); draw(); } },
              { label: `শব্দ (${toBnNum(stats.wordDue ?? stats.due)})`, value: 'word', active: cardKindFilter === 'word', onSelect: () => { cardKindFilter = 'word'; currentCardId = null; resetCardInteraction(); draw(); } },
              { label: `বাক্য (${toBnNum(stats.sentenceDue ?? 0)})`, value: 'sentence', active: cardKindFilter === 'sentence', onSelect: () => { cardKindFilter = 'sentence'; if (studyMode === 'verb-form' || studyMode === 'artikel') studyMode = 'buchstabieren'; currentCardId = null; resetCardInteraction(); draw(); } }
            ]
          },
          {
            id: 'fsrs-focus',
            title: 'ফোকাস অপশন',
            type: 'toggles',
            items: [
              {
                label: `শুধু কঠিন কার্ড (Leech · ${toBnNum(stats.leeches || 0)})`,
                active: onlyLeeches,
                onToggle: (v) => { onlyLeeches = v; currentCardId = null; resetCardInteraction(); draw(); }
              }
            ]
          }
        ];
        if (buriedCount > 0) {
          ctrlSections.push({
            id: 'fsrs-unbury',
            title: 'আজ এড়িয়ে যাওয়া কার্ড',
            type: 'actions',
            items: [
              {
                ic: 'repeat',
                label: `আজ এড়ানো ${toBnNum(buriedCount)}টি কার্ড আবার আনুন`,
                variant: 'primary',
                closeOnClick: true,
                onClick: () => {
                  const n = fsrs.unburyAllToday();
                  ui.toast(`${toBnNum(n)}টি এড়ানো কার্ড আবার রিভিউতে আনা হয়েছে`, 'success', 1700);
                  currentCardId = null;
                  resetCardInteraction();
                  draw();
                }
              }
            ]
          });
        }
        ctrlSections.push({
          id: 'fsrs-interval-jump',
          title: '৪টি বাটনের সময়',
          type: 'actions',
          items: [
            {
              ic: 'clock',
              label: '৪টি বাটনের সময় সেটিংস →',
              variant: 'secondary',
              closeOnClick: true,
              onClick: () => {
                tab = 'stats';
                draw();
                setTimeout(() => {
                  container.querySelector('#dw-fsrs-btn-intervals-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 80);
              }
            }
          ]
        });
        const activeFilterBadge = (cardKindFilter !== 'all' ? 1 : 0) + (onlyLeeches ? 1 : 0) + (buriedCount > 0 ? 1 : 0);
        shell.setControlSheet({
          title: 'Anki FSRS অপশন',
          subtitle: `মোট ${toBnNum(stats.total)} কার্ড · বাকি ${toBnNum(stats.due)}`,
          badgeCount: activeFilterBadge,
          sections: ctrlSections
        });
      }

      const topHeaderHtml = tab === 'stats'
        ? `
          <!-- Full FSRS-5 Hero on Stats Tab -->
          <section class="dw-hero-card" style="padding:14px 16px">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
              <div>
                <div style="font-size:1.06rem;font-weight:800">Anki FSRS-5 স্পেস রিপিটেশন</div>
                <div class="dw-bn" style="font-size:0.78rem;opacity:0.9;margin-top:2px">
                  শব্দ (আর্টিকেলসহ) · বাক্য · ৬-ফর্ম ভার্ব ম্যাট্রিক্স
                </div>
              </div>
              <span class="dw-badge dw-num" style="background:rgba(255,255,255,0.22);color:#FFFFFF;padding:5px 10px;font-size:0.78rem">
                বাকি: ${toBnNum(stats.due)}
              </span>
            </div>
            <div class="dw-goal-wrap" id="dw-fsrs-goal-bar">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:0.74rem;font-weight:800">
                <span class="dw-bn">আজকের লক্ষ্য: ${toBnNum(todayRev)} / ${toBnNum(dailyGoal)} রিভিউ</span>
                <span class="dw-bn">${goalMet ? '✓ লক্ষ্য পূরণ!' : `${toBnNum(goalPct)}%`}</span>
              </div>
              <div class="dw-goal-track">
                <div class="dw-goal-fill ${goalMet ? 'is-done' : ''}" style="width:${goalPct}%"></div>
              </div>
            </div>
            <div class="dw-fsrs-buckets">
              <span class="dw-fsrs-b is-new">নতুন: ${toBnNum(qc.newCount)}</span>
              <span class="dw-fsrs-b is-lrn">শেখা চলছে: ${toBnNum(qc.learning)}</span>
              <span class="dw-fsrs-b is-rev">রিভিউ: ${toBnNum(qc.review)}</span>
            </div>
            <div class="dw-stat-grid" style="margin-top:10px">
              <div class="dw-stat-box"><strong class="dw-num">${toBnNum(stats.due)}</strong><span>এখনই বাকি</span></div>
              <div class="dw-stat-box"><strong class="dw-num">${toBnNum(stats.total)}</strong><span>মোট কার্ড</span></div>
              <div class="dw-stat-box"><strong class="dw-num">${toBnNum(stats.mastered)}</strong><span>আয়ত্ত (২১+ দি.)</span></div>
            </div>
          </section>
        `
        : `
          <!-- Ultra-Slim 46px Live Goal & Queue Bar (Frees ~165px for mobile typing & keyboard scrolling!) -->
          <section class="dw-fsrs-slim-bar" id="dw-fsrs-goal-bar">
            <div class="dw-fsrs-slim-row">
              <div class="dw-fsrs-slim-meta">
                <span class="dw-bn dw-num">লক্ষ্য ${toBnNum(todayRev)}/${toBnNum(dailyGoal)}</span>
                <span class="dw-fsrs-dot-pill is-new dw-num">নতুন ${toBnNum(qc.newCount)}</span>
                <span class="dw-fsrs-dot-pill is-lrn dw-num">শেখা ${toBnNum(qc.learning)}</span>
                <span class="dw-fsrs-dot-pill is-rev dw-num">রিভিউ ${toBnNum(qc.review)}</span>
              </div>
              <span class="dw-badge dw-badge-spec dw-num">বাকি ${toBnNum(stats.due)}</span>
            </div>
            <div class="dw-ctx-rail" role="progressbar" aria-valuenow="${goalPct}" aria-valuemin="0" aria-valuemax="100">
              <div class="dw-ctx-rail-fill" style="width:${goalPct}%"></div>
            </div>
          </section>
        `;

      container.innerHTML = `
        <div class="dw-page" style="gap:9px;padding-top:10px">
          ${topHeaderHtml}

          <!-- 3 Studio Tabs -->
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">
            <button type="button" class="dw-btn ${tab === 'review' ? 'dw-btn-primary' : 'dw-btn-secondary'}" data-ftab="review" style="min-height:38px;font-size:0.78rem;padding:5px 4px">
              ${icon('zap', 14)}<span>রিভিউ (${toBnNum(stats.due)})</span>
            </button>
            <button type="button" class="dw-btn ${tab === 'deck' ? 'dw-btn-primary' : 'dw-btn-secondary'}" data-ftab="deck" style="min-height:38px;font-size:0.78rem;padding:5px 4px">
              ${icon('layers', 14)}<span>ডেক (${toBnNum(stats.total)})</span>
            </button>
            <button type="button" class="dw-btn ${tab === 'stats' ? 'dw-btn-primary' : 'dw-btn-secondary'}" data-ftab="stats" style="min-height:38px;font-size:0.78rem;padding:5px 4px">
              ${icon('award', 14)}<span>পরিসংখ্যান</span>
            </button>
          </div>

          ${tab === 'review'
            ? renderReviewTab(curCard, counts, stats, now)
            : tab === 'deck'
              ? renderDeckTab(now)
              : renderStatsTab(stats, now)}
        </div>
      `;

      bindEvents(curCard);
    };

    const renderReviewTab = (card, counts, stats, now) => {
      const kindFilters = [
        ['all', `সব ডিউ (${toBnNum(stats.due)})`],
        ['word', `শব্দ (${toBnNum(stats.wordDue ?? stats.due)})`],
        ['sentence', `বাক্য (${toBnNum(stats.sentenceDue ?? 0)})`]
      ];

      const kindBarHtml = `
        <div class="dw-kind-bar" role="tablist" aria-label="কার্ডের ধরন ফিল্টার">
          ${kindFilters.map(([kf, lbl]) => `
            <button type="button" role="tab" aria-selected="${cardKindFilter === kf}" class="dw-kind-btn ${cardKindFilter === kf ? 'is-active' : ''}" data-ckind="${kf}">
              ${lbl}
            </button>
          `).join('')}
        </div>
      `;

      const modes = cardKindFilter === 'sentence'
        ? [
            ['buchstabieren', 'keyboard', 'বাক্য লিখন'],
            ['flashcard', 'book-open', 'ফ্ল্যাশকার্ড']
          ]
        : [
            ['buchstabieren', 'keyboard', 'বানান'],
            ['flashcard', 'book-open', 'ফ্ল্যাশকার্ড'],
            ['verb-form', 'zap', 'ভার্ব ফর্ম'],
            ['artikel', 'layers', 'আর্টিকেল']
          ];

      const modeBarHtml = `
        ${kindBarHtml}
        <div class="dw-chip-row" role="tablist" aria-label="স্টাডি মোড">
          ${modes.map(([mk, ic, lbl]) => `
            <button type="button" class="dw-chip ${studyMode === mk ? 'is-active' : ''}" data-smode="${mk}" style="min-height:36px">
              ${icon(ic, 14)}<span>${lbl}</span>
            </button>
          `).join('')}
          ${(stats.leeches > 0 || onlyLeeches) ? `
            <button type="button" class="dw-chip ${onlyLeeches ? 'is-active' : ''}" id="dw-fsrs-leech-toggle" style="min-height:36px;border-color:var(--state-warning)">
              ${icon('alert', 14)}<span>কঠিন (${toBnNum(stats.leeches || 0)})</span>
            </button>
          ` : ''}
        </div>
      `;

      if (!card) {
        const nextDue = fsrs.getNextUpcomingDue(now);
        const filteredEmpty = (studyMode === 'verb-form' || studyMode === 'artikel' || cardKindFilter !== 'all' || onlyLeeches) && stats.due > 0;
        const emptyTitle = stats.total === 0
          ? 'এখনো কোনো শব্দ বা বাক্য Anki ডেকে যোগ করা হয়নি!'
          : filteredEmpty
            ? (cardKindFilter === 'sentence'
              ? 'এই মুহূর্তে কোনো বাক্য (Sentence) কার্ড বাকি নেই!'
              : cardKindFilter === 'word'
                ? 'এই মুহূর্তে কোনো একক শব্দ বাকি নেই!'
                : studyMode === 'verb-form'
                  ? 'এই মুহূর্তে কোনো ক্রিয়া (Verb) কার্ড বাকি নেই!'
                  : 'এই মুহূর্তে কোনো বিশেষ্য (Noun) কার্ড বাকি নেই!')
            : 'দারুণ! এখনকার সব রিভিউ শেষ!';
        return `
          ${modeBarHtml}
          <section class="dw-card" style="text-align:center;padding:22px 16px;display:flex;flex-direction:column;gap:10px;align-items:center">
            <div class="dw-app-ic" style="width:54px;height:54px;color:var(--state-success)">${icon('check-circle', 28)}</div>
            <h3 class="dw-bn" style="margin:0;font-size:1.02rem;font-weight:800">
              ${emptyTitle}
            </h3>
            <p class="dw-bn" style="margin:0;font-size:0.84rem;color:var(--text-secondary)">
              ${stats.total === 0
                ? 'যেকোনো অধ্যায়ের জার্মান শব্দে ট্যাপ করে শব্দ বা পুরো বাক্য "+ Anki FSRS" চাপলেই এখানে চলে আসবে।'
                : filteredEmpty
                  ? `অন্যান্য ক্যাটেগরির ${toBnNum(stats.due)}টি কার্ড এখন বাকি আছে।`
                  : nextDue
                    ? `পরবর্তী কার্ড বাকি হবে: <strong id="dw-fsrs-countdown">${esc(formatRelativeDueBn(nextDue, now))}</strong> (সময় হলেই অটো লোড হবে)।`
                    : 'নতুন জার্মান শব্দ বা বাক্য যোগ করতে যেকোনো অধ্যায়ে ট্যাপ করুন অথবা ডেক ট্যাব ব্যবহার করুন।'}
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:4px">
              ${filteredEmpty ? `<button type="button" class="dw-btn dw-btn-primary" id="dw-fsrs-switch-all">সব কার্ডে ফিরে যান</button>` : ''}
              ${(stats.buried || 0) > 0 ? `<button type="button" class="dw-btn dw-btn-accent" id="dw-fsrs-unbury-all">${icon('repeat', 15)}<span>আজ এড়ানো কার্ড (${toBnNum(stats.buried)}) আবার আনুন</span></button>` : ''}
              ${fsrs.canUndo() ? `<button type="button" class="dw-btn dw-btn-secondary" id="dw-fsrs-undo">${icon('repeat', 15)}<span>পূর্বেরটি ফেরান</span></button>` : ''}
              <button type="button" class="dw-btn ${filteredEmpty ? 'dw-btn-secondary' : 'dw-btn-primary'}" id="dw-fsrs-open-deck">
                ${icon('layers', 15)}<span>আমার ডেক / যোগ করুন</span>
              </button>
            </div>
          </section>
        `;
      }

      const ratings = fsrs.previewRatings(card, now);
      const isMandatoryVerb = isMandatoryVerbCard(card);
      const isVerbChainActive = isMandatoryVerb && (
        studyMode === 'buchstabieren' || (studyMode === 'verb-form' && verbSubMode === 'chain')
      );
      if (isVerbChainActive && !verbChainState) {
        verbChainState = createVerbChainState(card);
      }
      const isVerbMatrixActive = !card.isSentence && studyMode === 'verb-form' && verbSubMode === 'matrix' && Boolean(card.verbForms);

      let frontHtml = '';
      if (card.isSentence) {
        frontHtml = studyMode === 'flashcard'
          ? renderFlashcardFront(card, hideArticle, revealed, esc, ui, icon)
          : renderSentenceFront(card, typedVal, revealed, esc, icon, toBnNum);
      } else if (isVerbChainActive) {
        frontHtml = renderVerbChainCard(card, {
          chainState: verbChainState,
          typedVal: verbChainTyped,
          activeTense: activeRevealTense,
          ratings,
          showVerbSubTabs: studyMode === 'verb-form',
          esc,
          ui,
          icon,
          toBnNum
        });
      } else if (isVerbMatrixActive) {
        frontHtml = renderVerbMatrixCard(card, {
          activeTense: verbMatrixTense,
          tenseDrafts: verbMatrixDrafts,
          ratings,
          esc,
          icon,
          toBnNum
        });
      } else if (studyMode === 'buchstabieren') {
        frontHtml = renderBuchstabierenFront(card, typedVal, revealed, esc, icon);
      } else if (studyMode === 'flashcard') {
        frontHtml = renderFlashcardFront(card, hideArticle, revealed, esc, ui, icon);
      } else if (studyMode === 'verb-form' && currentVerbPrompt) {
        frontHtml = renderVerbFormFront(card, currentVerbPrompt, typedVerbA, typedVerbB, revealed, esc, icon);
      } else if (studyMode === 'artikel') {
        frontHtml = renderArtikelFront(card, pickedArt, revealed, esc, icon);
      }

      const backHtml = (!isVerbMatrixActive && !isVerbChainActive && revealed)
        ? (card.isSentence
          ? renderSentenceRevealedBack(card, { grade: sentenceGrade, ratings, esc, icon, toBnNum })
          : renderRichRevealedBack(card, {
              resultOk,
              resultText,
              capCoachText,
              activeTense: activeRevealTense,
              ratings,
              recommendedRating,
              esc,
              ui,
              icon
            }))
        : '';

      return `
        ${modeBarHtml}
        <section class="dw-card" style="display:flex;flex-direction:column;gap:10px;padding:12px 13px">
          <div class="dw-section-head" style="gap:6px">
            <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;min-width:0">
              <span class="dw-badge dw-badge-spec">${esc(card.posBn || 'জার্মান শব্দ')}</span>
              ${counts.learnAheadOnly ? `<span class="dw-badge dw-badge-warn">পুনরাবৃত্তি</span>` : ''}
            </div>
            <div style="display:flex;align-items:center;gap:5px;flex-shrink:0">
              ${fsrs.canUndo() ? `<button type="button" class="dw-chip" id="dw-fsrs-undo" style="min-height:30px;padding:3px 8px;font-size:0.72rem">${icon('repeat', 12)}<span>Undo</span></button>` : ''}
              <button type="button" class="dw-fsrs-skip-btn dw-bn" id="dw-fsrs-skip" title="উত্তর না দিয়ে আজকের জন্য এড়িয়ে যান">${icon('arrow-right', 13)}<span>এড়িয়ে যান</span></button>
              <button type="button" class="dw-fsrs-skip-btn dw-bn" id="dw-fsrs-card-menu" aria-label="কার্ড বাদ দিন বা স্থগিত করুন" title="বাদ দিন / স্থগিত / মুছুন">${icon('trash', 13)}<span>বাদ দিন</span></button>
            </div>
          </div>

          ${frontHtml}
          ${backHtml}
        </section>
      `;
    };

    const renderDeckTab = (now) => {
      const allCards = fsrs.getAllCards();
      const sentenceTotal = allCards.filter((c) => c.isSentence).length;
      const q = deckQuery.trim().toLowerCase();
      const filtered = allCards.filter((c) => {
        if (deckFilter === 'due' && ((c.due || 0) > now || c.suspended)) return false;
        if (deckFilter === 'sentence' && !c.isSentence) return false;
        if (deckFilter === 'verb' && (c.isSentence || (c.pos !== 'verb' && c.pos !== 'modal'))) return false;
        if (deckFilter === 'noun' && (c.isSentence || c.pos !== 'noun')) return false;
        if (deckFilter === 'mastered' && !c.isMastered) return false;
        if (deckFilter === 'leech' && !c.isLeech) return false;
        if (deckFilter === 'suspended' && !c.suspended) return false;
        if (deckLevelFilter !== 'all') {
          const lv = String(c.level || '').toUpperCase();
          const hasTag = Array.isArray(c.tags) && c.tags.some((t) => String(t).toUpperCase() === deckLevelFilter);
          if (lv !== deckLevelFilter && !hasTag) return false;
        }
        if (q) {
          const hay = `${c.article} ${c.word} ${c.meaningBn} ${(c.tags || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const filters = [
        ['all', `সব (${toBnNum(allCards.length)})`],
        ['due', 'এখনই বাকি'],
        ['sentence', `বাক্য (${toBnNum(sentenceTotal)})`],
        ['verb', 'ক্রিয়া'],
        ['noun', 'বিশেষ্য'],
        ['mastered', 'আয়ত্ত'],
        ['leech', 'কঠিন'],
        ['suspended', 'স্থগিত']
      ];

      const sentLevels = ['A1', 'A2', 'B1', 'B2', 'দৈনন্দিন'];

      return `
        <!-- Dual Quick Add: Word OR Complete Sentence -->
        <section class="dw-card" style="display:flex;flex-direction:column;gap:9px">
          <div class="dw-add-kind-row" role="tablist" aria-label="কার্ডের ধরন">
            <button type="button" role="tab" aria-selected="${addKind === 'word'}" class="dw-add-kind-btn ${addKind === 'word' ? 'is-active' : ''}" data-add-kind="word">
              ${icon('sparkles', 14)}<span>শব্দ যোগ করুন</span>
            </button>
            <button type="button" role="tab" aria-selected="${addKind === 'sentence'}" class="dw-add-kind-btn ${addKind === 'sentence' ? 'is-active' : ''}" data-add-kind="sentence">
              ${icon('book-open', 14)}<span>বাক্য যোগ করুন</span>
            </button>
          </div>

          ${addKind === 'word' ? `
            <input type="text" id="dw-fsrs-add-de" class="dw-input allow-select" placeholder="জার্মান শব্দ লিখুন (যেমন: der Bahnhof, die Wohnung বা lernen)" />
            <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap" role="group" aria-label="শব্দের ধরন বা আর্টিকেল">
              <span class="dw-bn" style="font-size:0.72rem;font-weight:800;color:var(--text-muted)">ধরন / আর্টিকেল:</span>
              ${[['', 'অটো'], ['verb', '⚡ ক্রিয়া'], ['der', '● der'], ['die', '◆ die'], ['das', '■ das']].map(([val, lbl]) => `
                <button type="button" class="dw-chip ${addWordArt === val ? 'is-active' : ''}" data-add-art="${val}" style="min-height:28px;padding:2px 9px;font-size:0.72rem">${lbl}</button>
              `).join('')}
            </div>
            <div id="dw-fsrs-add-suggest"></div>
            <input type="text" id="dw-fsrs-add-bn" class="dw-input allow-select" placeholder="বাংলা অর্থ (ডিকশনারিতে থাকলে অটো পূরণ হবে)" />
            <button type="button" class="dw-btn dw-btn-primary dw-btn-full" id="dw-fsrs-add-btn" style="min-height:44px">
              ${icon('check-circle', 16)}<span>শব্দটি ডেকে যোগ করুন</span>
            </button>
          ` : `
            <textarea id="dw-fsrs-sent-de" class="dw-textarea allow-select" rows="2" placeholder="যেকোনো জার্মান বাক্য লিখুন (যেমন: Ich möchte bitte einen Kaffee trinken.)"></textarea>
            <div id="dw-fsrs-sent-preview"></div>
            <input type="text" id="dw-fsrs-sent-bn" class="dw-input allow-select" placeholder="বাক্যের বাংলা অর্থ (যেমন: আমি দয়া করে এক কাপ কফি পান করতে চাই।)" />
            <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">
              <span class="dw-bn" style="font-size:0.74rem;font-weight:800;color:var(--text-muted)">লেভেল:</span>
              ${sentLevels.map((lv) => `
                <button type="button" class="dw-chip ${sentAddLevel === lv ? 'is-active' : ''}" data-sent-lv="${esc(lv)}" style="min-height:30px;padding:3px 9px;font-size:0.72rem">${esc(lv)}</button>
              `).join('')}
            </div>
            <button type="button" class="dw-btn dw-btn-primary dw-btn-full" id="dw-fsrs-sent-add-btn" style="min-height:44px">
              ${icon('check-circle', 16)}<span>বাক্যটি FSRS ডেকে যোগ করুন</span>
            </button>
          `}
        </section>

        <!-- Search & Filter Bar -->
        <input type="search" id="dw-deck-search" class="dw-input allow-select" value="${esc(deckQuery)}" placeholder="ডেক থেকে শব্দ, বাক্য বা বাংলা অর্থ খুঁজুন…" />
        <div class="dw-chip-row">
          ${filters.map(([fk, lbl]) => `
            <button type="button" class="dw-chip ${deckFilter === fk ? 'is-active' : ''}" data-dfilter="${fk}" style="min-height:34px;font-size:0.75rem">${lbl}</button>
          `).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">
          <span class="dw-bn" style="font-size:0.72rem;font-weight:800;color:var(--text-muted)">লেভেল:</span>
          ${[['all', 'সব'], ['A1', 'A1'], ['A2', 'A2'], ['B1', 'B1'], ['B2', 'B2']].map(([lv, lbl]) => `
            <button type="button" class="dw-chip ${deckLevelFilter === lv ? 'is-active' : ''}" data-dlv="${lv}" style="min-height:28px;padding:2px 9px;font-size:0.72rem">${lbl}</button>
          `).join('')}
        </div>

        <div class="dw-section-head">
          <h3 class="dw-section-title" style="font-size:0.92rem">সংরক্ষিত কার্ডসমূহ (${toBnNum(filtered.length)})</h3>
        </div>

        ${filtered.length === 0 ? ui.renderEmptyState({
          iconName: 'layers',
          title: allCards.length === 0 ? 'ডেকটি এখনো খালি' : 'কোনো কার্ড পাওয়া যায়নি',
          message: allCards.length === 0
            ? 'ওপরের ফর্ম থেকে অথবা যেকোনো অধ্যায়ের জার্মান শব্দে ট্যাপ করে শব্দ বা পুরো বাক্য Anki FSRS-এ যোগ করুন।'
            : 'অন্য ফিল্টার বা সার্চ শব্দ চেষ্টা করুন।'
        }) : `
          <div style="display:flex;flex-direction:column;gap:8px">
            ${filtered.map((c) => {
              const isDue = !c.suspended && (c.due || 0) <= now;
              return `
                <div class="dw-card" style="padding:11px 13px;display:flex;align-items:center;gap:8px;opacity:${c.suspended ? '0.62' : '1'}">
                  <div style="flex:1;min-width:0;cursor:pointer" data-deck-inspect="${esc(c.id)}" data-deck-is-sent="${c.isSentence ? '1' : '0'}">
                    ${c.isSentence ? `
                      <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:3px">
                        <span class="dw-badge dw-badge-spec" style="font-size:0.66rem;padding:2px 7px">বাক্য · ${toBnNum(c.wordCount || 0)} শব্দ</span>
                        ${c.level ? `<span class="dw-badge dw-badge-plan" style="font-size:0.66rem;padding:2px 7px">${esc(c.level)}</span>` : ''}
                      </div>
                      <div style="font-size:0.93rem;font-weight:800;line-height:1.38;color:var(--text-primary);word-break:break-word">${esc(c.word)}</div>
                    ` : `
                      <div style="font-size:0.96rem;font-weight:800">
                        ${c.article ? ui.renderNounBadge({ article: c.article, gender: c.gender, noun: c.word, plural: '' }) : esc(c.verbForms?.displayInf || c.word)}
                      </div>
                    `}
                    ${c.meaningBn ? `<div class="dw-bn" style="font-size:0.83rem;color:var(--text-secondary);margin-top:2px">${esc(c.meaningBn)}</div>` : ''}
                    <div style="margin-top:5px;display:flex;gap:5px;flex-wrap:wrap">
                      <span class="dw-badge ${c.suspended ? 'dw-badge-plan' : isDue ? 'dw-badge-live' : 'dw-badge-plan'}">${esc(c.suspended ? 'স্থগিত' : formatRelativeDueBn(c.due, now))}</span>
                      <span class="dw-badge dw-badge-spec dw-num">রিভিউ: ${toBnNum(c.reps || 0)}</span>
                      ${c.s >= 1 ? `<span class="dw-badge dw-badge-plan dw-num">S: ${toBnNum(Math.round(c.s))} দি.</span>` : ''}
                      ${c.isLeech ? `<span class="dw-badge dw-badge-warn">কঠিন</span>` : ''}
                    </div>
                  </div>
                  <button type="button" class="dw-audio-pill" data-deck-say="${esc(c.article ? `${c.article} ${c.word}` : c.word)}" style="min-height:36px;min-width:36px;padding:6px" aria-label="শুনুন">${icon('volume', 15)}</button>
                  <button type="button" class="dw-icon-pill" data-deck-edit="${esc(c.id)}" aria-label="এডিট বা স্থগিত" style="min-height:36px;min-width:36px">${icon('settings', 15)}</button>
                  <button type="button" class="dw-icon-pill" data-deck-del="${esc(c.id)}" aria-label="মুছুন" style="min-height:36px;min-width:36px;color:var(--state-error)">${icon('trash', 15)}</button>
                </div>
              `;
            }).join('')}
          </div>
        `}
      `;
    };

    const renderStatsTab = (stats, now) => {
      const analytics = fsrs.getAnalytics(now);
      const cat = fsrs.getCategoryBreakdown();
      const cfg = fsrs.getSettings();
      const maxBar = Math.max(1, ...analytics.forecast.map((f) => f.count));

      return `
        <!-- 30-Day True Retention KPI -->
        <section class="dw-card" style="display:flex;flex-direction:column;gap:10px">
          <h3 class="dw-section-title" style="font-size:0.94rem">${icon('award', 16)}<span>৩০ দিনের রিটেনশন ও পারফরম্যান্স</span></h3>
          <div class="dw-stat-grid">
            <div class="dw-stat-box" style="background:var(--bg-elevated);color:var(--text-primary)">
              <strong class="dw-num" style="color:var(--brand-primary)">${analytics.retentionPct != null ? `${toBnNum(analytics.retentionPct)}%` : '—'}</strong>
              <span style="color:var(--text-secondary)">রিটেনশন (৩০ দি.)</span>
            </div>
            <div class="dw-stat-box" style="background:var(--bg-elevated);color:var(--text-primary)">
              <strong class="dw-num" style="color:var(--state-success)">${toBnNum(stats.today?.reviewed || 0)}</strong>
              <span style="color:var(--text-secondary)">আজকের রিভিউ</span>
            </div>
            <div class="dw-stat-box" style="background:var(--bg-elevated);color:var(--text-primary)">
              <strong class="dw-num" style="color:var(--brand-accent)">${toBnNum(stats.totalReviewed || 0)}</strong>
              <span style="color:var(--text-secondary)">সর্বমোট রিভিউ</span>
            </div>
          </div>
        </section>

        <!-- Per-Category Mastery Breakdown (Words / Sentences / Verbs / Leeches) -->
        <section class="dw-card" style="display:flex;flex-direction:column;gap:10px" id="dw-fsrs-cat-card">
          <h3 class="dw-section-title" style="font-size:0.94rem">${icon('layers', 16)}<span>ক্যাটাগরি-ভিত্তিক ডেক বিশ্লেষণ (A1–B2)</span></h3>
          <div class="dw-cat-grid">
            <div class="dw-cat-box">
              <span class="dw-bn dw-cat-lbl">একক শব্দ</span>
              <strong class="dw-num">${toBnNum(cat.words.total)}</strong>
              <span class="dw-bn dw-cat-sub">আয়ত্ত: ${toBnNum(cat.words.mastered)}</span>
            </div>
            <div class="dw-cat-box">
              <span class="dw-bn dw-cat-lbl">বাক্য (Sentence)</span>
              <strong class="dw-num">${toBnNum(cat.sentences.total)}</strong>
              <span class="dw-bn dw-cat-sub">আয়ত্ত: ${toBnNum(cat.sentences.mastered)}</span>
            </div>
            <div class="dw-cat-box">
              <span class="dw-bn dw-cat-lbl">ক্রিয়া (Verb)</span>
              <strong class="dw-num">${toBnNum(cat.verbs.total)}</strong>
              <span class="dw-bn dw-cat-sub">আয়ত্ত: ${toBnNum(cat.verbs.mastered)}</span>
            </div>
            <div class="dw-cat-box ${cat.leeches > 0 ? 'is-warn' : ''}">
              <span class="dw-bn dw-cat-lbl">কঠিন (Leech)</span>
              <strong class="dw-num">${toBnNum(cat.leeches)}</strong>
              <span class="dw-bn dw-cat-sub">${cat.leeches > 0 ? 'বেশি মনোযোগ দিন' : 'কোনোটি নেই'}</span>
            </div>
          </div>
          ${cat.leeches > 0 ? `
            <button type="button" class="dw-btn dw-btn-accent dw-btn-full" id="dw-stats-drill-leeches" style="min-height:40px;font-size:0.8rem">
              ${icon('alert', 15)}<span>কঠিন কার্ডগুলো এখনই প্র্যাকটিস করুন (${toBnNum(cat.leeches)})</span>
            </button>
          ` : ''}
        </section>

        <!-- 7-Day Upcoming Workload Forecast -->
        <section class="dw-card" style="display:flex;flex-direction:column;gap:10px">
          <h3 class="dw-section-title" style="font-size:0.94rem">${icon('clock', 16)}<span>আগামী ৭ দিনের রিভিউ পূর্বাভাস</span></h3>
          <div class="dw-forecast-chart">
            ${analytics.forecast.map((f) => {
              const hPct = f.count > 0 ? Math.max(14, Math.round((f.count / maxBar) * 100)) : 4;
              return `
                <div class="dw-fc-col">
                  <span class="dw-fc-val dw-num">${toBnNum(f.count)}</span>
                  <div class="dw-fc-track">
                    <div class="dw-fc-bar ${f.dayOffset === 0 ? 'is-today' : ''}" style="height:${hPct}%"></div>
                  </div>
                  <span class="dw-fc-lbl dw-bn">${esc(f.label)}</span>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Custom 4-Button Interval Control (Flexible 3-Mode + 4 Future-Proof Safety Guards!) -->
        ${(() => {
          const bi = cfg.buttonIntervals;
          const previewRatings = fsrs.previewRatings({ st: 'new', s: 0, d: 5.28, reps: 0, lapses: 0 }, now);
          const rows = [
            { key: 'againMin', rCls: 'is-r1', name: 'আবার', sub: 'ভুলে গেলে',   mins: bi.againMin },
            { key: 'hardMin',  rCls: 'is-r2', name: 'কঠিন', sub: 'কষ্টে মনে পড়লে', mins: bi.hardMin },
            { key: 'goodMin',  rCls: 'is-r3', name: 'ভালো', sub: 'সঠিক মনে পড়লে', mins: bi.goodMin },
            { key: 'easyMin',  rCls: 'is-r4', name: 'সহজ',  sub: 'একদম সহজ হলে',  mins: bi.easyMin }
          ];
          const modeNote = bi.mode === 'smart-custom'
            ? 'নতুন ও শেখা কার্ডে আপনার ৪টি সময় কাজ করবে; ২য় রিভিউ থেকে আসল FSRS-5 অটো সময় বাড়াবে — ভবিষ্যতে কখনোই রিভিউয়ের চাপ জমবে না!'
            : bi.mode === 'fixed-custom'
              ? 'প্রতিটি কার্ডেই সবসময় ঠিক আপনার সেট করা ৪টি সময় দেখাবে (পরীক্ষার আগে দ্রুত রিভিশনের জন্য দারুণ; পরে ১ ট্যাপে FSRS-5-এ ফেরা যাবে)।'
              : 'অফিশিয়াল ১৯-ওয়েট FSRS-5 অ্যালগরিদম স্বয়ংক্রিয়ভাবে সেরা সময় হিসাব করছে। নিচের যেকোনো সময় বদলালেই স্মার্ট কাস্টম চালু হবে!';
          return `
            <section class="dw-card" id="dw-fsrs-btn-intervals-card" style="display:flex;flex-direction:column;gap:11px">
              <div class="dw-section-head">
                <h3 class="dw-section-title" style="font-size:0.94rem">${icon('clock', 16)}<span>৪টি বাটনের সময় নিয়ন্ত্রণ</span></h3>
                <span class="dw-badge ${bi.mode === 'fsrs' ? 'dw-badge-plan' : 'dw-badge-spec'} dw-bn">
                  ${bi.mode === 'fsrs' ? 'ডিফল্ট' : bi.mode === 'smart-custom' ? 'স্মার্ট কাস্টম' : 'ফিক্সড কাস্টম'}
                </span>
              </div>

              <!-- 3-Mode Selector -->
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px" role="tablist" aria-label="রিভিউ বাটন সময় মোড">
                ${[
                  ['fsrs', 'অফিশিয়াল FSRS-5'],
                  ['smart-custom', 'স্মার্ট কাস্টম ★'],
                  ['fixed-custom', 'সবসময় ফিক্সড']
                ].map(([mId, mLbl]) => `
                  <button type="button" role="tab" aria-selected="${bi.mode === mId}" class="dw-chip dw-bn ${bi.mode === mId ? 'is-active' : ''}" data-bi-mode="${mId}" style="justify-content:center;min-height:38px;font-size:0.72rem;padding:4px 6px">${mLbl}</button>
                `).join('')}
              </div>

              <div class="dw-bi-note dw-bn ${bi.mode === 'smart-custom' ? 'is-smart' : bi.mode === 'fixed-custom' ? 'is-fixed' : ''}">
                ${esc(modeNote)}
              </div>

              <!-- 4 Editable Button Rows (Number + Unit: মিনিট / ঘণ্টা / দিন) -->
              <div class="dw-bi-list">
                ${rows.map((rw) => {
                  const parts = splitMinutesToDisplay(rw.mins);
                  return `
                    <div class="dw-bi-row ${rw.rCls}">
                      <div class="dw-bi-lbl dw-bn">
                        <strong>${rw.name}</strong>
                        <span>${rw.sub}</span>
                      </div>
                      <input type="number" class="dw-input dw-bi-num dw-num" data-bi-val="${rw.key}" data-no-umlaut-bar="true" inputmode="numeric" min="1" max="365" value="${parts.value}" aria-label="${rw.name} সময় সংখ্যা" />
                      <select class="dw-select dw-bi-unit dw-bn" data-bi-unit="${rw.key}" aria-label="${rw.name} সময় একক">
                        <option value="m" ${parts.unit === 'm' ? 'selected' : ''}>মিনিট</option>
                        <option value="h" ${parts.unit === 'h' ? 'selected' : ''}>ঘণ্টা</option>
                        <option value="d" ${parts.unit === 'd' ? 'selected' : ''}>দিন</option>
                      </select>
                    </div>
                  `;
                }).join('')}
              </div>

              <!-- Live 4-Button Preview -->
              <div>
                <div class="dw-bn" style="font-size:0.74rem;font-weight:800;color:var(--text-muted);margin-bottom:5px">লাইভ প্রিভিউ (নতুন কার্ডে যেমন দেখাবে):</div>
                <div class="dw-fsrs-rate-grid" aria-label="৪ বাটন লাইভ প্রিভিউ">
                  ${previewRatings.map((r) => `
                    <div class="dw-fsrs-rate-btn is-r${r.rating}" style="pointer-events:none;min-height:46px">
                      <strong>${esc(r.label)}</strong>
                      <span class="dw-num">${esc(r.intervalText)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- 1-Tap Quick Presets & Guaranteed Safe Reset -->
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button type="button" class="dw-chip dw-bn" data-bi-preset="anki" style="min-height:34px;font-size:0.74rem">Anki আদর্শ (১মি·১০মি·১দি·৪দি)</button>
                <button type="button" class="dw-chip dw-bn" data-bi-preset="exam" style="min-height:34px;font-size:0.74rem">পরীক্ষা স্প্রিন্ট (১মি·৫মি·১২ঘ·২দি)</button>
                <button type="button" class="dw-chip dw-bn" id="dw-bi-reset" style="min-height:34px;font-size:0.74rem;border-color:var(--brand-primary);color:var(--brand-primary)">${icon('repeat', 13)}<span>ডিফল্ট FSRS-5 রিসেট</span></button>
              </div>
            </section>
          `;
        })()}

        <!-- FSRS-5 Tuning Settings -->
        <section class="dw-card" style="display:flex;flex-direction:column;gap:12px">
          <h3 class="dw-section-title" style="font-size:0.94rem">${icon('settings', 16)}<span>FSRS-5 অ্যালগরিদম সেটিংস</span></h3>

          <div>
            <div class="dw-bn" style="font-size:0.8rem;font-weight:800;color:var(--text-secondary);margin-bottom:6px">টার্গেট রিটেনশন (Desired Retention)</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
              ${[[0.85, '৮৫% হালকা'], [0.90, '৯০% আদর্শ'], [0.95, '৯৫% পরীক্ষা']].map(([val, lbl]) => `
                <button type="button" class="dw-chip ${Math.abs(cfg.desiredRetention - val) < 0.01 ? 'is-active' : ''}" data-set-ret="${val}" style="justify-content:center;min-height:38px;font-size:0.76rem">${lbl}</button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="dw-bn" style="font-size:0.8rem;font-weight:800;color:var(--text-secondary);margin-bottom:6px">দৈনিক রিভিউ লক্ষ্য (Daily Goal)</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
              ${[[10, '১০'], [20, '২০'], [30, '৩০'], [50, '৫০']].map(([val, lbl]) => `
                <button type="button" class="dw-chip ${cfg.dailyReviewGoal === val ? 'is-active' : ''}" data-set-goal="${val}" style="justify-content:center;min-height:36px;font-size:0.78rem">${lbl}</button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="dw-bn" style="font-size:0.8rem;font-weight:800;color:var(--text-secondary);margin-bottom:6px">দৈনিক নতুন কার্ডের সীমা</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
              ${[[10, '১০'], [20, '২০'], [30, '৩০'], [-1, 'সব']].map(([val, lbl]) => `
                <button type="button" class="dw-chip ${cfg.dailyNewLimit === val ? 'is-active' : ''}" data-set-new="${val}" style="justify-content:center;min-height:36px;font-size:0.78rem">${lbl}</button>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="dw-bn" style="font-size:0.8rem;font-weight:800;color:var(--text-secondary);margin-bottom:6px">Learn-Ahead সময়সীমা (সেশনে ভুল কার্ড ফেরা)</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
              ${[[10, '১০ মি.'], [20, '২০ মি.'], [30, '৩০ মি.']].map(([val, lbl]) => `
                <button type="button" class="dw-chip ${cfg.learnAheadMin === val ? 'is-active' : ''}" data-set-ahead="${val}" style="justify-content:center;min-height:36px;font-size:0.78rem">${lbl}</button>
              `).join('')}
            </div>
          </div>

          <button type="button" class="dw-btn ${cfg.autoEnrollMistakes ? 'dw-btn-primary' : 'dw-btn-secondary'} dw-btn-full" id="dw-fsrs-toggle-auto" style="min-height:42px;font-size:0.8rem">
            <span>কুইজে ভুল শব্দ অটো Anki-তে যোগ: ${cfg.autoEnrollMistakes ? 'চালু (ON)' : 'বন্ধ (OFF)'}</span>
          </button>
        </section>

        <section class="dw-card" style="display:flex;flex-direction:column;gap:10px">
          <div class="dw-section-head" style="margin:0">
            <h2 class="dw-section-title dw-bn" style="font-size:0.95rem">${icon('cloud', 17)} GitHub ক্লাউড সিঙ্ক (Private Gist)</h2>
            <span class="dw-badge ${githubSync.getState().connected ? 'dw-badge-live' : 'dw-badge-plan'}">${githubSync.getState().connected ? '@' + esc(githubSync.getState().user?.login || 'GitHub') : 'সংযুক্ত নয়'}</span>
          </div>
          <p class="dw-bn" style="margin:0;font-size:0.78rem;color:var(--text-secondary)">আপনার GitHub আইডির প্রাইভেট Gist-এ সব Anki কার্ড, কাস্টম সময় ও A1–B2 প্রোগ্রেস অটো-সিঙ্ক ও স্থায়ীভাবে সংরক্ষণ করুন।</p>
          <button type="button" class="dw-btn ${githubSync.getState().connected ? 'dw-btn-secondary' : 'dw-btn-primary'} dw-btn-full" id="dw-fsrs-open-gh-sync" style="min-height:42px;font-size:0.82rem">
            ${icon('cloud', 15)}<span>${githubSync.getState().connected ? 'সিঙ্ক স্ট্যাটাস দেখুন ও সিঙ্ক করুন' : 'GitHub দিয়ে কানেক্ট ও সিঙ্ক চালু করুন'}</span>
          </button>
        </section>

        <section class="dw-card" style="display:flex;flex-direction:column;gap:10px">
          <div class="dw-section-head" style="margin:0">
            <h2 class="dw-section-title dw-bn" style="font-size:0.95rem">${icon('download', 17)} অফলাইন ব্যাকআপ (JSON Export / Import)</h2>
          </div>
          <p class="dw-bn" style="margin:0;font-size:0.78rem;color:var(--text-secondary)">আপনার সব Anki কার্ড, কাস্টম সময় ও রিভিউ হিস্ট্রি একটি JSON ফাইলে সেভ করে রাখুন অথবা অন্য ডিভাইস থেকে রিস্টোর করুন।</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="dw-btn dw-btn-secondary" id="dw-fsrs-export-json" style="flex:1;min-height:40px;font-size:0.8rem">
              ${icon('download', 15)}<span>ব্যাকআপ ডাউনলোড</span>
            </button>
            <button type="button" class="dw-btn dw-btn-secondary" id="dw-fsrs-import-json" style="flex:1;min-height:40px;font-size:0.8rem">
              ${icon('upload', 15)}<span>ব্যাকআপ রিস্টোর</span>
            </button>
            <input type="file" id="dw-fsrs-import-file" accept=".json,application/json" hidden />
          </div>
        </section>
      `;
    };

    const openEditModal = (card) => {
      const content = document.createElement('div');
      content.style.display = 'flex';
      content.style.flexDirection = 'column';
      content.style.gap = '10px';
      content.innerHTML = card.isSentence ? `
        <span class="dw-badge dw-badge-spec" style="align-self:flex-start">বাক্য (Sentence)</span>
        <label class="dw-bn" style="font-size:0.8rem;font-weight:700">জার্মান বাক্য:</label>
        <textarea id="dw-edit-sent-de" class="dw-textarea allow-select" rows="2">${esc(card.sentenceDe || card.word)}</textarea>
        <label class="dw-bn" style="font-size:0.8rem;font-weight:700">বাংলা অর্থ:</label>
        <input type="text" id="dw-edit-bn" class="dw-input allow-select" value="${esc(card.meaningBn)}" />
        <div style="display:flex;gap:8px;margin-top:4px">
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-edit-suspend" style="flex:1;min-height:42px;font-size:0.8rem">
            ${card.suspended ? 'পুনরায় চালু করুন' : 'স্থগিত (Suspend)'}
          </button>
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-edit-reset" style="flex:1;min-height:42px;font-size:0.8rem;color:var(--state-warning)">
            প্রোগ্রেস রিসেট
          </button>
        </div>
        <button type="button" class="dw-btn dw-btn-primary dw-btn-full" id="dw-edit-save" style="min-height:44px">সংরক্ষণ করুন</button>
      ` : `
        <div style="font-size:1.05rem;font-weight:800">${esc(card.article ? `${card.article} ${card.word}` : card.word)}</div>
        ${card.isCustom ? `
          <label class="dw-bn" style="font-size:0.8rem;font-weight:700">আর্টিকেল (বিশেষ্য হলে):</label>
          <div style="display:flex;gap:6px;flex-wrap:wrap" role="group" aria-label="আর্টিকেল এডিট">
            ${[['', 'নেই'], ['der', '● der'], ['die', '◆ die'], ['das', '■ das']].map(([val, lbl]) => `
              <button type="button" class="dw-chip ${(card.article || '') === val ? 'is-active' : ''}" data-edit-art="${val}" style="min-height:34px;padding:4px 10px;font-size:0.78rem">${lbl}</button>
            `).join('')}
          </div>
          <label class="dw-bn" style="font-size:0.8rem;font-weight:700">বাংলা অর্থ:</label>
          <input type="text" id="dw-edit-bn" class="dw-input allow-select" value="${esc(card.meaningBn)}" />
        ` : `<div class="dw-bn" style="font-size:0.86rem;color:var(--text-secondary)">${esc(card.meaningBn)}</div>`}
        <label class="dw-bn" style="font-size:0.8rem;font-weight:700">কনটেক্সট বাক্য (ঐচ্ছিক):</label>
        <input type="text" id="dw-edit-ctx" class="dw-input allow-select" value="${esc(card.ctxDe || '')}" placeholder="যেমন: Wie heißt du?" />
        <div style="display:flex;gap:8px;margin-top:4px">
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-edit-suspend" style="flex:1;min-height:42px;font-size:0.8rem">
            ${card.suspended ? 'পুনরায় চালু করুন' : 'স্থগিত (Suspend)'}
          </button>
          <button type="button" class="dw-btn dw-btn-secondary" id="dw-edit-reset" style="flex:1;min-height:42px;font-size:0.8rem;color:var(--state-warning)">
            প্রোগ্রেস রিসেট
          </button>
        </div>
        <button type="button" class="dw-btn dw-btn-primary dw-btn-full" id="dw-edit-save" style="min-height:44px">সংরক্ষণ করুন</button>
      `;

      ui.modal({ title: card.isSentence ? 'বাক্য এডিট করুন' : 'কার্ড ম্যানেজ করুন', content });

      content.querySelector('#dw-edit-suspend')?.addEventListener('click', () => {
        fsrs.updateCard(card.id, { suspended: !card.suspended });
        ui.closeModal();
        ui.toast(card.suspended ? 'কার্ড পুনরায় চালু হয়েছে' : 'কার্ড স্থগিত করা হয়েছে', 'info');
        draw();
      });
      content.querySelector('#dw-edit-reset')?.addEventListener('click', () => {
        fsrs.updateCard(card.id, { resetProgress: true });
        ui.closeModal();
        ui.toast('FSRS প্রোগ্রেস নতুন করে শুরু হয়েছে', 'info');
        draw();
      });
      let editArtVal = card.article || '';
      content.querySelectorAll('[data-edit-art]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          editArtVal = b.dataset.editArt || '';
          content.querySelectorAll('[data-edit-art]').forEach((x) => {
            x.classList.toggle('is-active', (x.dataset.editArt || '') === editArtVal);
          });
        });
      });

      content.querySelector('#dw-edit-save')?.addEventListener('click', () => {
        if (card.isSentence) {
          const nextDe = (content.querySelector('#dw-edit-sent-de')?.value || '').trim();
          const nextBn = (content.querySelector('#dw-edit-bn')?.value || '').trim();
          if (!nextDe) {
            ui.toast('জার্মান বাক্য খালি রাখা যাবে না।', 'warn');
            return;
          }
          fsrs.updateCard(card.id, { sentenceDe: nextDe, meaningBn: nextBn });
        } else {
          const patch = { ctxDe: content.querySelector('#dw-edit-ctx')?.value || '' };
          if (card.isCustom) {
            patch.meaningBn = content.querySelector('#dw-edit-bn')?.value || '';
            patch.article = editArtVal;
          }
          fsrs.updateCard(card.id, patch);
        }
        ui.closeModal();
        ui.toast('পরিবর্তন সংরক্ষিত হয়েছে!', 'success');
        draw();
      });
    };

    const bindEvents = (curCard) => {
      container.querySelectorAll('[data-ftab]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          tab = b.dataset.ftab;
          draw();
        });
      });

      container.querySelector('#dw-fsrs-open-deck')?.addEventListener('click', () => {
        audio.sfx.tap();
        tab = 'deck';
        draw();
      });

      container.querySelector('#dw-fsrs-switch-all')?.addEventListener('click', () => {
        audio.sfx.tap();
        cardKindFilter = 'all';
        onlyLeeches = false;
        studyMode = 'buchstabieren';
        currentCardId = null;
        resetCardInteraction();
        draw();
      });

      container.querySelector('#dw-fsrs-leech-toggle')?.addEventListener('click', () => {
        audio.sfx.tap();
        onlyLeeches = !onlyLeeches;
        currentCardId = null;
        resetCardInteraction();
        ui.preserveScroll(() => draw());
      });

      container.querySelectorAll('[data-ckind]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          cardKindFilter = b.dataset.ckind;
          if (cardKindFilter === 'sentence' && (studyMode === 'verb-form' || studyMode === 'artikel')) {
            studyMode = 'buchstabieren';
          }
          currentCardId = null;
          resetCardInteraction();
          ui.preserveScroll(() => draw());
        });
      });

      container.querySelectorAll('[data-smode]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          studyMode = b.dataset.smode;
          currentCardId = null;
          resetCardInteraction();
          ui.preserveScroll(() => draw());
        });
      });

      container.querySelector('#dw-fsrs-undo')?.addEventListener('click', async () => {
        audio.sfx.tap();
        const res = await fsrs.undoLastReview();
        if (res) {
          currentCardId = res.restoredId;
          resetCardInteraction();
          ui.toast(res.type === 'bury' ? 'এড়ানো কার্ডটি আবার ফেরানো হয়েছে' : 'আগের রেটিং বাতিল করা হয়েছে', 'info', 1600);
          draw();
        }
      });

      container.querySelector('#dw-fsrs-unbury-all')?.addEventListener('click', () => {
        audio.sfx.tap();
        const n = fsrs.unburyAllToday();
        if (n > 0) {
          ui.toast(`${toBnNum(n)}টি এড়ানো কার্ড আবার আনা হয়েছে`, 'success', 1700);
          currentCardId = null;
          resetCardInteraction();
          draw();
        }
      });

      if (curCard) {
        const speakText = curCard.article ? `${curCard.article} ${curCard.word}` : curCard.word;
        container.querySelector('#dw-fsrs-hear')?.addEventListener('click', () => audio.speak(speakText, { rate: 0.92 }));
        container.querySelector('#dw-fsrs-hear-slow')?.addEventListener('click', () => audio.speak(speakText, { rate: 0.72 }));
        container.querySelector('#dw-fsrs-hear-noun-only')?.addEventListener('click', () => audio.speak(curCard.word, { rate: 0.9 }));

        // 1-Tap Skip / উত্তর দেব না (Bury for today — zero FSRS penalty + Undoable!)
        container.querySelector('#dw-fsrs-skip')?.addEventListener('click', () => {
          audio.sfx.tap();
          const label = curCard.article ? `${curCard.article} ${curCard.word}` : curCard.word;
          fsrs.buryCard(curCard.id);
          currentCardId = null;
          resetCardInteraction();
          ui.toast(`„${label.slice(0, 28)}“ আজকের জন্য এড়ানো হয়েছে (Undo করা যাবে)`, 'info', 1800);
          draw();
        });

        // Card Dismiss / Suspend / Delete Sheet ("বাদ দিন")
        container.querySelector('#dw-fsrs-card-menu')?.addEventListener('click', () => {
          audio.sfx.tap();
          const label = curCard.article ? `${curCard.article} ${curCard.word}` : curCard.word;
          const body = document.createElement('div');
          body.style.display = 'flex';
          body.style.flexDirection = 'column';
          body.style.gap = '8px';
          body.innerHTML = `
            <div class="dw-bn" style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:2px">
              <strong>„${esc(label)}“</strong> — এই কার্ডটি নিয়ে কী করতে চান?
            </div>
            <button type="button" class="dw-btn dw-btn-secondary dw-btn-full dw-bn" id="dw-cm-bury" style="min-height:46px;justify-content:flex-start;text-align:left">
              ${icon('arrow-right', 16)}
              <span>আজকের জন্য এড়িয়ে যান (কাল আবার আসবে · কোনো পেনাল্টি নেই)</span>
            </button>
            <button type="button" class="dw-btn dw-btn-secondary dw-btn-full dw-bn" id="dw-cm-suspend" style="min-height:46px;justify-content:flex-start;text-align:left">
              ${icon('alert', 16)}
              <span>স্থগিত করুন / Suspend (রিভিউতে আর আসবে না, ডেকে থাকবে)</span>
            </button>
            <button type="button" class="dw-btn dw-btn-danger dw-btn-full dw-bn" id="dw-cm-delete" style="min-height:46px;justify-content:flex-start;text-align:left">
              ${icon('trash', 16)}
              <span>ডেক থেকে স্থায়ীভাবে বাদ দিন (মুছুন)</span>
            </button>
          `;
          ui.modal({ title: 'কার্ড এড়ান বা বাদ দিন', content: body, actions: [{ label: 'বাতিল', variant: 'secondary' }] });

          body.querySelector('#dw-cm-bury')?.addEventListener('click', () => {
            audio.sfx.tap();
            fsrs.buryCard(curCard.id);
            ui.closeModal();
            currentCardId = null;
            resetCardInteraction();
            ui.toast('কার্ডটি আজকের জন্য এড়িয়ে যাওয়া হয়েছে', 'info', 1600);
            draw();
          });
          body.querySelector('#dw-cm-suspend')?.addEventListener('click', () => {
            audio.sfx.tap();
            fsrs.updateCard(curCard.id, { suspended: true });
            ui.closeModal();
            currentCardId = null;
            resetCardInteraction();
            ui.toast('কার্ডটি স্থগিত (Suspend) করা হয়েছে — ডেক থেকে যেকোনো সময় চালু করতে পারবেন', 'info', 2200);
            draw();
          });
          body.querySelector('#dw-cm-delete')?.addEventListener('click', async () => {
            ui.closeModal();
            const ok = await ui.confirmSheet({
              title: 'কার্ডটি ডেক থেকে মুছে ফেলবেন?',
              message: `„${label}“ কার্ডটি এবং এর পুরো FSRS রিভিউ হিস্ট্রি স্থায়ীভাবে মুছে যাবে।`,
              confirmLabel: 'হ্যাঁ, বাদ দিন',
              cancelLabel: 'বাতিল',
              danger: true
            });
            if (ok) {
              audio.sfx.tap();
              fsrs.removeCardById(curCard.id);
              currentCardId = null;
              resetCardInteraction();
              ui.toast(`„${label.slice(0, 28)}“ ডেক থেকে বাদ দেওয়া হয়েছে`, 'info', 1700);
              draw();
            }
          });
        });

        container.querySelector('#dw-fsrs-hide-art')?.addEventListener('click', () => {
          audio.sfx.tap();
          hideArticle = !hideArticle;
          ui.preserveScroll(() => draw());
        });

        // Mandatory Everyday Verb Forms Typing Chain bindings (Verbs / Modals ONLY)
        const vchainInp = container.querySelector('#dw-vchain-input');
        const activeChainStep = (verbChainState && !verbChainState.isComplete)
          ? verbChainState.steps[verbChainState.stepIdx]
          : null;

        if (activeChainStep) {
          container.querySelector('#dw-vchain-hear')?.addEventListener('click', () => {
            audio.speak(activeChainStep.speakText, { rate: 0.9 });
          });
          container.querySelector('#dw-vchain-hear-slow')?.addEventListener('click', () => {
            audio.speak(activeChainStep.speakText, { rate: 0.72 });
          });
        }

        const handleVerbChainAdvance = (res) => {
          if (res.finishedStep?.speakText) {
            audio.speak(res.finishedStep.speakText, { rate: 0.92 });
          }
          audio.sfx.ok();
          verbChainTyped = '';
          if (res.completedCard) {
            revealed = true;
            recommendedRating = res.recommendedRating ?? 3;
            ui.toast('দারুণ! সব প্রয়োজনীয় ভার্ব ফর্ম সম্পন্ন হয়েছে!', 'success', 1600);
          }
          ui.preserveScroll(() => draw());
          if (!res.completedCard) {
            const nextIn = container.querySelector('#dw-vchain-input');
            nextIn?.focus();
          }
        };

        const runVerbChainCheck = () => {
          if (!verbChainState || verbChainState.isComplete) return;
          const res = evaluateVerbChainStep(verbChainState, verbChainTyped, { autoCheck: false });
          if (res.ok) {
            handleVerbChainAdvance(res);
          } else {
            audio.sfx.bad();
            ui.preserveScroll(() => draw());
            const retryIn = container.querySelector('#dw-vchain-input');
            if (retryIn) {
              retryIn.focus();
              try { retryIn.setSelectionRange(retryIn.value.length, retryIn.value.length); } catch { /* ignore */ }
            }
          }
        };

        vchainInp?.addEventListener('input', (e) => {
          if (!verbChainState || verbChainState.isComplete) return;
          verbChainTyped = e.target.value;
          const curStep = verbChainState.steps[verbChainState.stepIdx];
          const wrap = container.querySelector('#dw-vchain-slots-wrap');
          if (wrap && curStep) {
            wrap.innerHTML = renderVerbChainStepSlots(curStep, verbChainTyped, esc);
          }
          const liveRes = evaluateVerbChainStep(verbChainState, verbChainTyped, { autoCheck: true });
          if (liveRes.ok) {
            handleVerbChainAdvance(liveRes);
          }
        });

        vchainInp?.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && verbChainState && !verbChainState.isComplete) {
            e.preventDefault();
            runVerbChainCheck();
          }
        });

        container.querySelector('#dw-vchain-check')?.addEventListener('click', runVerbChainCheck);

        container.querySelector('#dw-vchain-hint')?.addEventListener('click', () => {
          if (!verbChainState || verbChainState.isComplete) return;
          audio.sfx.tap();
          const h = computeChainStepHint(verbChainState, verbChainTyped);
          verbChainTyped = h.nextTyped;
          if (vchainInp) {
            vchainInp.value = verbChainTyped;
            vchainInp.focus();
            try { vchainInp.setSelectionRange(verbChainTyped.length, verbChainTyped.length); } catch { /* ignore */ }
          }
          const curStep = verbChainState.steps[verbChainState.stepIdx];
          const wrap = container.querySelector('#dw-vchain-slots-wrap');
          if (wrap && curStep) {
            wrap.innerHTML = renderVerbChainStepSlots(curStep, verbChainTyped, esc);
          }
          if (h.autoMatched) {
            const res = evaluateVerbChainStep(verbChainState, verbChainTyped, { autoCheck: true });
            if (res.ok) handleVerbChainAdvance(res);
          }
        });

        // Mode 1: Buchstabieren bindings
        const buchInp = container.querySelector('#dw-buch-input');

        // Sentence Character-by-Character Study bindings
        const sentInp = container.querySelector('#dw-sent-input');
        const targetSent = curCard.sentenceDe || curCard.word;

        sentInp?.addEventListener('input', (e) => {
          typedVal = e.target.value;
          const wrap = container.querySelector('#dw-sent-slots-wrap');
          if (wrap) wrap.innerHTML = renderSentenceLiveSlots(targetSent, typedVal, esc);
        });

        const runSentenceCheck = () => {
          if (!curCard.isSentence) return;
          const g = gradeSentenceAttempt(targetSent, typedVal, { hintsUsed: hintCount });
          sentenceGrade = g;
          revealed = true;
          resultOk = g.exactMatch;
          recommendedRating = g.suggestedRating;
          if (g.exactMatch || g.charAccuracyPct >= 90) audio.sfx.ok();
          else audio.sfx.bad();
          audio.speak(targetSent, { rate: 0.9 });
          ui.preserveScroll(() => draw());
        };

        sentInp?.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !e.shiftKey && !revealed) {
            e.preventDefault();
            runSentenceCheck();
          }
        });

        container.querySelector('#dw-sent-check')?.addEventListener('click', runSentenceCheck);

        container.querySelector('#dw-sent-hint-ch')?.addEventListener('click', () => {
          audio.sfx.tap();
          hintCount += 1;
          typedVal = computeSentenceHint(targetSent, typedVal, 'char');
          if (sentInp) {
            sentInp.value = typedVal;
            sentInp.focus();
            try { sentInp.setSelectionRange(typedVal.length, typedVal.length); } catch { /* ignore */ }
          }
          const wrap = container.querySelector('#dw-sent-slots-wrap');
          if (wrap) wrap.innerHTML = renderSentenceLiveSlots(targetSent, typedVal, esc);
        });

        container.querySelector('#dw-sent-hint-w')?.addEventListener('click', () => {
          audio.sfx.tap();
          hintCount += 2;
          typedVal = computeSentenceHint(targetSent, typedVal, 'word');
          if (sentInp) {
            sentInp.value = typedVal;
            sentInp.focus();
            try { sentInp.setSelectionRange(typedVal.length, typedVal.length); } catch { /* ignore */ }
          }
          const wrap = container.querySelector('#dw-sent-slots-wrap');
          if (wrap) wrap.innerHTML = renderSentenceLiveSlots(targetSent, typedVal, esc);
        });

        container.querySelector('#dw-sent-retry')?.addEventListener('click', () => {
          audio.sfx.tap();
          revealed = false;
          sentenceGrade = null;
          ui.preserveScroll(() => draw());
          const nextTa = container.querySelector('#dw-sent-input');
          if (nextTa) {
            nextTa.focus();
            try { nextTa.setSelectionRange(nextTa.value.length, nextTa.value.length); } catch { /* ignore */ }
          }
        });

        const needsArt = requiresArticleForCard(curCard);
        const buchTarget = getBuchstabierenTarget(curCard);

        const runBuchCheck = () => {
          if (revealed) return;
          const res = gradeBuchstabierenAnswer(typedVal, curCard, { hintsUsed: hintCount });
          revealed = true;
          resultOk = res.ok;
          resultText = res.resultText;
          capCoachText = res.capCoachText;
          recommendedRating = res.recommendedRating;
          if (res.ok) audio.sfx.ok();
          else audio.sfx.bad();
          audio.speak(speakText, { rate: 0.92 });
          ui.preserveScroll(() => draw());
        };

        buchInp?.addEventListener('input', (e) => {
          typedVal = e.target.value;
          const normTyped = normalizeBuchInput(typedVal);
          const wrap = container.querySelector('#dw-buch-slots-wrap');
          if (wrap) wrap.innerHTML = renderLetterSlots(buchTarget, normTyped, esc, { requireArticle: needsArt });

          // Strict auto-pass: for nouns with article, passes ONLY when BOTH article AND noun match!
          const liveCheck = gradeBuchstabierenAnswer(typedVal, curCard, { hintsUsed: hintCount });
          if (liveCheck.ok && !revealed) {
            audio.sfx.ok();
            audio.speak(speakText, { rate: 0.92 });
            revealed = true;
            resultOk = true;
            resultText = liveCheck.resultText;
            capCoachText = liveCheck.capCoachText;
            recommendedRating = liveCheck.recommendedRating;
            ui.preserveScroll(() => draw());
          }
        });

        buchInp?.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !revealed) {
            e.preventDefault();
            runBuchCheck();
          }
        });

        container.querySelector('#dw-buch-check')?.addEventListener('click', runBuchCheck);

        container.querySelector('#dw-buch-retry')?.addEventListener('click', () => {
          audio.sfx.tap();
          revealed = false;
          resultOk = null;
          resultText = '';
          capCoachText = '';
          typedVal = '';
          ui.preserveScroll(() => draw());
          const nextInp = container.querySelector('#dw-buch-input');
          nextInp?.focus();
        });

        container.querySelector('#dw-buch-hint')?.addEventListener('click', () => {
          audio.sfx.tap();
          const normTyped = normalizeBuchInput(typedVal);
          let nextLen = Math.min(buchTarget.length, Math.max(normTyped.length + 1, hintCount + 1));
          // Advance cleanly across the space right after der/die/das so 1 hint never wastes on a space!
          if (buchTarget[nextLen - 1] === ' ' && nextLen < buchTarget.length) nextLen += 1;
          hintCount = nextLen;
          typedVal = buchTarget.slice(0, hintCount);
          if (buchInp) {
            buchInp.value = typedVal;
            buchInp.focus();
            try { buchInp.setSelectionRange(typedVal.length, typedVal.length); } catch { /* ignore */ }
          }
          const wrap = container.querySelector('#dw-buch-slots-wrap');
          if (wrap) wrap.innerHTML = renderLetterSlots(buchTarget, typedVal, esc, { requireArticle: needsArt });
          if (typedVal.toLowerCase() === buchTarget.toLowerCase()) {
            revealed = true;
            resultOk = true;
            resultText = 'ইঙ্গিতসহ সম্পূর্ণ হয়েছে!';
            recommendedRating = 2;
            audio.speak(speakText, { rate: 0.92 });
            ui.preserveScroll(() => draw());
          }
        });

        // Mode 3: Verb-Form Sub-Mode Switcher (Full 6-Form Matrix vs Quick 1-Form)
        container.querySelectorAll('[data-vsub]').forEach((b) => {
          b.addEventListener('click', () => {
            audio.sfx.tap();
            verbSubMode = b.dataset.vsub;
            if (verbSubMode === 'single' && curCard.verbForms && !currentVerbPrompt) {
              currentVerbPrompt = buildVerbDrillPrompt(curCard);
              activeRevealTense = currentVerbPrompt?.tense || 'praesens';
            }
            ui.preserveScroll(() => draw());
          });
        });

        // Mode 3A: Free-Choice 6-Form × 4-Tense Verb Matrix bindings
        container.querySelectorAll('[data-vm-tense]').forEach((b) => {
          b.addEventListener('click', () => {
            if (b.disabled) return;
            audio.sfx.tap();
            verbMatrixTense = b.dataset.vmTense;
            ui.preserveScroll(() => draw());
          });
        });

        const vmDraft = getTenseDraft(verbMatrixTense);
        const vmRowsBuilt = curCard.verbForms ? buildVerbMatrixRows(curCard, verbMatrixTense) : null;

        const updateVmCheckLabel = () => {
          const lbl = container.querySelector('#dw-vm-check-lbl');
          if (!lbl || !vmRowsBuilt) return;
          const filled = vmRowsBuilt.rows.filter(
            (rw) => !vmDraft.skipped.has(rw.key) && String(vmDraft.inputs[rw.key] || '').trim().length > 0
          ).length;
          lbl.textContent = filled > 0
            ? `যাচাই করুন (${toBnNum(filled)}/${toBnNum(vmRowsBuilt.rows.length)}টি লেখা)`
            : 'সব উত্তর দেখুন';
        };

        const runVerbMatrixCheck = () => {
          if (!curCard.verbForms) return;
          const g = gradeVerbMatrix(curCard, verbMatrixTense, vmDraft.inputs, vmDraft.skipped);
          vmDraft.grade = g;
          if (g.attemptedCount === 0 || g.allAttemptedOk) audio.sfx.ok();
          else audio.sfx.bad();
          const firstRow = g.rows.find((rw) => rw.status !== 'skipped') || g.rows[0];
          if (firstRow?.speakText) audio.speak(firstRow.speakText, { rate: 0.9 });
          ui.preserveScroll(() => draw());
        };

        const vmInputs = Array.from(container.querySelectorAll('[data-vm-in]'));
        vmInputs.forEach((inp, idx) => {
          const key = inp.dataset.vmIn;
          inp.addEventListener('input', (e) => {
            vmDraft.inputs[key] = e.target.value;
            updateVmCheckLabel();
          });
          inp.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter') return;
            e.preventDefault();
            const nextEnabled = vmInputs.slice(idx + 1).find((x) => !x.disabled);
            if (nextEnabled) nextEnabled.focus();
            else runVerbMatrixCheck();
          });
        });

        container.querySelectorAll('[data-vm-skip]').forEach((btn) => {
          btn.addEventListener('click', () => {
            audio.sfx.tap();
            const key = btn.dataset.vmSkip;
            if (vmDraft.skipped.has(key)) vmDraft.skipped.delete(key);
            else vmDraft.skipped.add(key);
            ui.preserveScroll(() => draw());
          });
        });

        container.querySelector('#dw-vm-check')?.addEventListener('click', runVerbMatrixCheck);

        container.querySelector('#dw-vm-clear')?.addEventListener('click', () => {
          audio.sfx.tap();
          vmDraft.inputs = {};
          vmDraft.skipped.clear();
          ui.preserveScroll(() => draw());
        });

        container.querySelector('#dw-vm-retry')?.addEventListener('click', () => {
          audio.sfx.tap();
          const prev = vmDraft.grade;
          vmDraft.grade = null;
          if (prev) {
            // Keep already-exact rows filled; clear wrong/warn rows so learner focuses on fixing/completing!
            for (const rw of prev.rows) {
              if (rw.status === 'bad' || rw.status === 'warn') {
                vmDraft.inputs[rw.key] = '';
              }
            }
            if (prev.attemptedCount === 0) vmDraft.skipped.clear();
          }
          ui.preserveScroll(() => draw());
          const firstBlank = Array.from(container.querySelectorAll('[data-vm-in]')).find((x) => !x.disabled && !x.value.trim());
          firstBlank?.focus();
        });

        // Mode 3B: Single Verb-Form bindings
        const vfA = container.querySelector('#dw-vform-a');
        const vfB = container.querySelector('#dw-vform-b');

        vfA?.addEventListener('input', (e) => { typedVerbA = e.target.value; });
        vfB?.addEventListener('input', (e) => { typedVerbB = e.target.value; });
        const runVerbCheck = () => {
          if (!currentVerbPrompt) return;
          const chk = checkVerbDrillAnswer(currentVerbPrompt, typedVerbA, typedVerbB);
          revealed = true;
          resultOk = chk.ok;
          resultText = chk.feedbackBn;
          recommendedRating = chk.ok ? 3 : 1;
          activeRevealTense = currentVerbPrompt.tense;
          if (chk.ok) audio.sfx.ok();
          else audio.sfx.bad();
          audio.speak(currentVerbPrompt.speakAnswer, { rate: 0.9 });
          ui.preserveScroll(() => draw());
        };
        container.querySelector('#dw-vform-check')?.addEventListener('click', runVerbCheck);
        vfA?.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !revealed) runVerbCheck(); });
        vfB?.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !revealed) runVerbCheck(); });

        // Mode 4: Artikel drill bindings
        container.querySelectorAll('[data-art-pick]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (revealed) return;
            pickedArt = btn.dataset.artPick;
            const correctKey = curCard.gender === 'pl' ? 'pl' : curCard.article;
            const ok = pickedArt === correctKey;
            revealed = true;
            resultOk = ok;
            resultText = ok
              ? `সঠিক! ${curCard.article} ${curCard.word}`
              : `সঠিক আর্টিকেল: ${curCard.article} ${curCard.word}`;
            recommendedRating = ok ? 3 : 1;
            if (ok) audio.sfx.ok();
            else audio.sfx.bad();
            const fullSpeak = curCard.plural && !curCard.plural.startsWith('—')
              ? `${curCard.article} ${curCard.word}, ${curCard.plural}`
              : `${curCard.article} ${curCard.word}`;
            audio.speak(fullSpeak, { rate: 0.9 });
            ui.preserveScroll(() => draw());
          });
        });

        // Reveal button
        container.querySelector('#dw-fsrs-reveal')?.addEventListener('click', () => {
          audio.sfx.flip();
          revealed = true;
          audio.speak(currentVerbPrompt ? currentVerbPrompt.speakAnswer : speakText, { rate: 0.92 });
          ui.preserveScroll(() => draw());
        });

        // Revealed card 4-tense switcher & tap-to-speak
        container.querySelectorAll('[data-fsrs-tense]').forEach((b) => {
          b.addEventListener('click', () => {
            audio.sfx.tap();
            activeRevealTense = b.dataset.fsrsTense;
            ui.preserveScroll(() => draw());
          });
        });
        container.querySelectorAll('[data-fsrs-say]').forEach((b) => {
          b.addEventListener('click', () => audio.speak(b.dataset.fsrsSay, { rate: 0.88 }));
        });

        // 4 FSRS-5 Rating Buttons (defense-in-depth lock: mandatory verb chain MUST be 100% complete first!)
        container.querySelectorAll('[data-rate]').forEach((btn) => {
          btn.addEventListener('click', async () => {
            const chainRequiredNow = isMandatoryVerbCard(curCard) && (
              studyMode === 'buchstabieren' || (studyMode === 'verb-form' && verbSubMode === 'chain')
            );
            if (chainRequiredNow && (!verbChainState || !verbChainState.isComplete)) {
              audio.sfx.bad();
              ui.toast('কার্ড সম্পূর্ণ করতে সব প্রয়োজনীয় ভার্ব ফর্ম আগে লিখুন!', 'warn', 2000);
              return;
            }
            const r = Number(btn.dataset.rate);
            const msSpent = Date.now() - cardShownAt;
            await fsrs.reviewCard(curCard.id, r, { mode: curCard.isSentence ? 'sentence' : studyMode, msSpent });
            if (r >= 3) {
              audio.sfx.ok();
              store.awardXP(5);
            } else {
              audio.sfx.tap();
            }
            currentCardId = null;
            resetCardInteraction();
            ui.preserveScroll(() => draw());
          });
        });
      }

      // Deck Tab bindings — Quick-Add kind switcher (Word | Sentence)
      container.querySelectorAll('[data-add-kind]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          addKind = b.dataset.addKind;
          ui.preserveScroll(() => draw());
        });
      });

      container.querySelectorAll('[data-sent-lv]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          sentAddLevel = b.dataset.sentLv;
          container.querySelectorAll('[data-sent-lv]').forEach((x) => {
            x.classList.toggle('is-active', x.dataset.sentLv === sentAddLevel);
          });
        });
      });

      const addDe = container.querySelector('#dw-fsrs-add-de');
      const addBn = container.querySelector('#dw-fsrs-add-bn');
      const addSug = container.querySelector('#dw-fsrs-add-suggest');

      const sentDeEl = container.querySelector('#dw-fsrs-sent-de');
      const sentBnEl = container.querySelector('#dw-fsrs-sent-bn');
      const sentPrevEl = container.querySelector('#dw-fsrs-sent-preview');

      let sentTimer = null;
      sentDeEl?.addEventListener('input', () => {
        clearTimeout(sentTimer);
        sentTimer = setTimeout(() => {
          if (!sentPrevEl) return;
          const val = (sentDeEl.value || '').replace(/\s+/g, ' ').trim();
          if (val.length < 4) { sentPrevEl.innerHTML = ''; return; }
          const dup = fsrs.hasSentence(val);
          const wc = (val.match(/[A-Za-zÄÖÜäöüßẞ0-9]+/g) || []).length;
          sentPrevEl.innerHTML = `
            <div style="padding:7px 10px;border-radius:var(--radius-xs);background:${dup ? 'var(--state-warning-bg)' : 'var(--bg-elevated)'};border:1px solid ${dup ? 'var(--state-warning)' : 'var(--border-subtle)'};font-size:0.78rem">
              ${dup ? `<div class="dw-bn" style="color:var(--state-warning);font-weight:800;margin-bottom:3px">এই বাক্যটি আগেই আপনার ডেকে আছে!</div>` : ''}
              <div class="dw-pron-bn" style="margin:0;font-size:0.8rem"><span class="dw-pron-tag">উচ্চারণ · ${toBnNum(wc)} শব্দ</span>${esc(toBanglaPron(val))}</div>
            </div>
          `;
        }, 120);
      });

      container.querySelector('#dw-fsrs-sent-add-btn')?.addEventListener('click', () => {
        const rawDe = (sentDeEl?.value || '').replace(/\s+/g, ' ').trim();
        const rawBn = (sentBnEl?.value || '').replace(/\s+/g, ' ').trim();
        const wc = (rawDe.match(/[A-Za-zÄÖÜäöüßẞ0-9]+/g) || []).length;
        if (!rawDe || wc < 2) {
          ui.toast('অন্তত ২টি জার্মান শব্দের একটি বাক্য লিখুন।', 'warn');
          return;
        }
        const res = fsrs.addSentenceCard({
          sentenceDe: rawDe,
          meaningBn: rawBn,
          level: sentAddLevel === 'দৈনন্দিন' ? 'A1' : sentAddLevel,
          tags: sentAddLevel === 'দৈনন্দিন' ? ['দৈনন্দিন'] : [sentAddLevel]
        });
        if (!res.added) {
          ui.toast('এই বাক্যটি আগেই আপনার ডেকে আছে!', 'info');
          return;
        }
        audio.sfx.ok();
        ui.toast('নতুন জার্মান বাক্য Anki FSRS ডেকে যোগ হয়েছে!', 'success');
        draw();
      });

      let sugTimer = null;
      addDe?.addEventListener('input', () => {
        clearTimeout(sugTimer);
        sugTimer = setTimeout(() => {
          const val = (addDe.value || '').trim().replace(/^(der|die|das)\s+/i, '');
          const hit = val.length >= 2 ? lexiconStore.resolve(val) : null;
          quickSuggest = hit?.primary || null;
          if (!addSug) return;
          if (!quickSuggest) { addSug.innerHTML = ''; return; }
          const already = fsrs.hasCardById(quickSuggest.id);
          addSug.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:var(--radius-xs);background:var(--brand-primary-soft);font-size:0.78rem">
              <span class="dw-bn"><strong>${esc(quickSuggest.a ? `${quickSuggest.a} ${quickSuggest.w}` : quickSuggest.w)}</strong> — ${esc(quickSuggest.m)}</span>
              <button type="button" class="dw-btn ${already ? 'dw-btn-secondary' : 'dw-btn-primary'}" id="dw-fsrs-sug-add" style="min-height:30px;padding:3px 10px;font-size:0.72rem" ${already ? 'disabled' : ''}>
                ${already ? 'আছে' : '+ যোগ'}
              </button>
            </div>
          `;
          addSug.querySelector('#dw-fsrs-sug-add')?.addEventListener('click', () => {
            const res = fsrs.addCardFromEntry(quickSuggest);
            if (res.added) {
              audio.sfx.ok();
              ui.toast(`„${quickSuggest.w}“ Anki ডেকে যোগ হয়েছে!`, 'success');
              draw();
            }
          });
        }, 160);
      });

      container.querySelectorAll('[data-add-art]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          addWordArt = b.dataset.addArt || '';
          container.querySelectorAll('[data-add-art]').forEach((x) => {
            x.classList.toggle('is-active', (x.dataset.addArt || '') === addWordArt);
          });
        });
      });

      container.querySelector('#dw-fsrs-add-btn')?.addEventListener('click', () => {
        const rawDe = (addDe?.value || '').trim();
        const rawBn = (addBn?.value || '').trim();
        if (!rawDe) {
          ui.toast('আগে জার্মান শব্দটি লিখুন।', 'warn');
          return;
        }
        let article = (addWordArt === 'der' || addWordArt === 'die' || addWordArt === 'das') ? addWordArt : '';
        let pos = addWordArt === 'verb' ? 'verb' : '';
        let gender = '';
        let word = rawDe;
        const m = rawDe.match(/^(der|die|das)\s+(.+)$/i);
        if (m) {
          article = m[1].toLowerCase();
          pos = 'noun';
          word = m[2].trim();
        }
        if (article) {
          gender = article === 'der' ? 'm' : article === 'die' ? 'f' : 'n';
        }
        const res = fsrs.addCard({ word, article, gender, pos, meaningBn: rawBn });
        if (!res.added) {
          ui.toast(`„${res.card?.article ? `${res.card.article} ${res.card.word}` : (res.card?.word || rawDe)}“ আগেই আপনার ডেকে আছে!`, 'info');
          return;
        }
        addWordArt = '';
        audio.sfx.ok();
        const disp = res.card?.article ? `${res.card.article} ${res.card.word}` : res.card.word;
        ui.toast(`„${disp}“ Anki FSRS ডেকে যোগ হয়েছে!`, 'success');
        draw();
      });

      const searchEl = container.querySelector('#dw-deck-search');
      searchEl?.addEventListener('input', (e) => {
        deckQuery = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const nextEl = container.querySelector('#dw-deck-search');
        if (nextEl) { nextEl.focus(); try { nextEl.setSelectionRange(pos, pos); } catch {} }
      });

      container.querySelectorAll('[data-dfilter]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          deckFilter = b.dataset.dfilter;
          ui.preserveScroll(() => draw());
        });
      });

      container.querySelectorAll('[data-dlv]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          deckLevelFilter = b.dataset.dlv;
          ui.preserveScroll(() => draw());
        });
      });

      container.querySelectorAll('[data-deck-inspect]').forEach((el) => {
        el.addEventListener('click', () => {
          audio.sfx.tap();
          const id = el.dataset.deckInspect;
          if (el.dataset.deckIsSent === '1') {
            const c = fsrs.getCardById(id);
            if (c) openEditModal(c);
          } else {
            openWordInspectorById(id);
          }
        });
      });

      container.querySelectorAll('[data-deck-say]').forEach((b) => {
        b.addEventListener('click', () => audio.speak(b.dataset.deckSay, { rate: 0.9 }));
      });

      container.querySelectorAll('[data-deck-edit]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          const c = fsrs.getCardById(b.dataset.deckEdit);
          if (c) openEditModal(c);
        });
      });

      container.querySelectorAll('[data-deck-del]').forEach((b) => {
        b.addEventListener('click', async () => {
          const c = fsrs.getCardById(b.dataset.deckDel);
          if (!c) return;
          const ok = await ui.confirmSheet({
            title: 'কার্ডটি মুছে ফেলবেন?',
            message: `„${c.word}“ কার্ডটি এবং এর পুরো FSRS রিভিউ হিস্ট্রি স্থায়ীভাবে মুছে যাবে।`,
            confirmLabel: 'হ্যাঁ, মুছুন',
            cancelLabel: 'বাতিল',
            danger: true
          });
          if (ok) {
            audio.sfx.tap();
            fsrs.removeCardById(c.id);
            ui.toast(`„${c.word}“ মুছে ফেলা হয়েছে`, 'info', 1500);
            ui.preserveScroll(() => draw());
          }
        });
      });

      // Stats & Settings bindings
      container.querySelector('#dw-stats-drill-leeches')?.addEventListener('click', () => {
        audio.sfx.tap();
        tab = 'review';
        cardKindFilter = 'all';
        onlyLeeches = true;
        currentCardId = null;
        resetCardInteraction();
        draw();
      });
      container.querySelectorAll('[data-set-goal]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          fsrs.updateSettings({ dailyReviewGoal: Number(b.dataset.setGoal) });
          ui.preserveScroll(() => draw());
        });
      });
      container.querySelectorAll('[data-set-ret]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          fsrs.updateSettings({ desiredRetention: Number(b.dataset.setRet) });
          ui.preserveScroll(() => draw());
        });
      });
      container.querySelectorAll('[data-set-new]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          fsrs.updateSettings({ dailyNewLimit: Number(b.dataset.setNew) });
          ui.preserveScroll(() => draw());
        });
      });
      container.querySelectorAll('[data-set-ahead]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          fsrs.updateSettings({ learnAheadMin: Number(b.dataset.setAhead) });
          ui.preserveScroll(() => draw());
        });
      });
      // Custom 4-Button Interval Control bindings (with auto monotonic guard & non-destructive persistence!)
      container.querySelectorAll('[data-bi-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          const nextMode = b.dataset.biMode;
          fsrs.updateSettings({ buttonIntervals: { mode: nextMode } });
          const msg = nextMode === 'fsrs'
            ? 'অফিশিয়াল FSRS-5 সময় চালু হয়েছে'
            : nextMode === 'smart-custom'
              ? 'স্মার্ট কাস্টম ৪ বাটন চালু হয়েছে'
              : 'সবসময় ফিক্সড ৪ বাটন চালু হয়েছে';
          ui.toast(msg, 'success', 1600);
          ui.preserveScroll(() => draw());
        });
      });

      const applyCustomButtonInputs = () => {
        const curBi = fsrs.getSettings().buttonIntervals;
        const keys = ['againMin', 'hardMin', 'goodMin', 'easyMin'];
        const rawPatch = {
          mode: curBi.mode === 'fsrs' ? 'smart-custom' : curBi.mode
        };
        for (const k of keys) {
          const valEl = container.querySelector(`[data-bi-val="${k}"]`);
          const unitEl = container.querySelector(`[data-bi-unit="${k}"]`);
          if (valEl && unitEl) {
            rawPatch[k] = combineValueUnitToMinutes(valEl.value, unitEl.value);
          }
        }
        const hadOrderFix = rawPatch.hardMin < rawPatch.againMin
          || rawPatch.goodMin < rawPatch.hardMin
          || rawPatch.easyMin < rawPatch.goodMin;
        fsrs.updateSettings({ buttonIntervals: rawPatch });
        if (hadOrderFix) {
          ui.toast('ক্রম ঠিক রাখতে অটো সমন্বয় করা হয়েছে (আবার ≤ কঠিন ≤ ভালো ≤ সহজ)', 'info', 2200);
        } else {
          ui.toast('৪ বাটনের সময় সংরক্ষিত হয়েছে!', 'success', 1300);
        }
        ui.preserveScroll(() => draw());
      };

      container.querySelectorAll('[data-bi-val], [data-bi-unit]').forEach((el) => {
        el.addEventListener('change', () => {
          audio.sfx.tap();
          applyCustomButtonInputs();
        });
      });

      container.querySelectorAll('[data-bi-preset]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.sfx.tap();
          const p = b.dataset.biPreset;
          const curMode = fsrs.getSettings().buttonIntervals.mode;
          const targetMode = curMode === 'fixed-custom' ? 'fixed-custom' : 'smart-custom';
          if (p === 'anki') {
            fsrs.updateSettings({
              buttonIntervals: { mode: targetMode, againMin: 1, hardMin: 10, goodMin: 24 * 60, easyMin: 4 * 24 * 60 }
            });
            ui.toast('Anki আদর্শ সময় (১মি · ১০মি · ১দি · ৪দি) সেট হয়েছে!', 'success', 1800);
          } else if (p === 'exam') {
            fsrs.updateSettings({
              buttonIntervals: { mode: targetMode, againMin: 1, hardMin: 5, goodMin: 12 * 60, easyMin: 2 * 24 * 60 }
            });
            ui.toast('পরীক্ষা স্প্রিন্ট সময় (১মি · ৫মি · ১২ঘ · ২দি) সেট হয়েছে!', 'success', 1800);
          }
          ui.preserveScroll(() => draw());
        });
      });

      container.querySelector('#dw-bi-reset')?.addEventListener('click', () => {
        audio.sfx.tap();
        fsrs.resetButtonIntervals();
        ui.toast('ডিফল্ট অফিশিয়াল FSRS-5-এ ফিরে এসেছে!', 'info', 1700);
        ui.preserveScroll(() => draw());
      });

      container.querySelector('#dw-fsrs-toggle-auto')?.addEventListener('click', () => {
        audio.sfx.tap();
        const cur = fsrs.getSettings().autoEnrollMistakes;
        fsrs.updateSettings({ autoEnrollMistakes: !cur });
        ui.preserveScroll(() => draw());
      });

      container.querySelector('#dw-fsrs-open-gh-sync')?.addEventListener('click', () => {
        audio.sfx.tap();
        githubSync.openSyncModal();
      });

      container.querySelector('#dw-fsrs-export-json')?.addEventListener('click', async () => {
        audio.sfx.tap();
        try {
          const json = await store.exportFullBackupJSON();
          const blob = new Blob([json], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `deutsch-anki-fsrs-backup-${new Date().toISOString().slice(0, 10)}.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          ui.toast('Anki FSRS ব্যাকআপ ডাউনলোড হয়েছে!', 'success', 2000);
        } catch {
          ui.toast('ব্যাকআপ ডাউনলোড করা যায়নি', 'error', 2000);
        }
      });

      const importFileEl = container.querySelector('#dw-fsrs-import-file');
      container.querySelector('#dw-fsrs-import-json')?.addEventListener('click', () => {
        audio.sfx.tap();
        importFileEl?.click();
      });
      importFileEl?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const text = await file.text();
          await store.importBackupJSON(text);
          await fsrs.reloadFromStorage();
          audio.sfx.ok();
          ui.toast('ব্যাকআপ সফলভাবে রিস্টোর হয়েছে!', 'success', 2200);
          draw();
        } catch {
          ui.toast('সঠিক Anki FSRS JSON ব্যাকআপ ফাইল দিন', 'error', 2400);
        } finally {
          e.target.value = '';
        }
      });
    };

    // Ensure FSRS-5 & Lexicon are initialized, then render
    fsrs.init().then(() => {
      draw();
      if (scrollToIntervalsAfterRender) {
        scrollToIntervalsAfterRender = false;
        setTimeout(() => {
          container.querySelector('#dw-fsrs-btn-intervals-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    });

    // Live countdown & due-card auto-refresh timer (fixes FS-04!)
    clearInterval(refreshTimer);
    refreshTimer = setInterval(() => {
      const now = Date.now();
      const cdEl = container.querySelector('#dw-fsrs-countdown');
      if (tab === 'review' && !currentCardId) {
        const { queue } = getActiveQueue(now);
        if (queue.length > 0) {
          draw();
          return;
        }
        if (cdEl) {
          const nxt = fsrs.getNextUpcomingDue(now);
          if (nxt) cdEl.textContent = formatRelativeDueBn(nxt, now);
        }
      }
    }, 5000);

    // Clean unmount teardown including Topbar ⚙ Control Sheet
    unsubFsrs?.();
    unsubFsrs = fsrs.subscribe(() => {
      if (tab === 'review' && !currentCardId) draw();
    });
  },

  unmount() {
    clearInterval(refreshTimer);
    refreshTimer = null;
    if (unsubFsrs) {
      unsubFsrs();
      unsubFsrs = null;
    }
  }
};
