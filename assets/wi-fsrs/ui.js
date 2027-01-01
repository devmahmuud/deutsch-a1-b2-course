/**
 * Deutsch Workbook — Reusable Native-Feel UI Kit v2.0 (src/core/ui.js)
 * Zero browser alert(), confirm(), or prompt()! Zero raw OS emojis in system chrome!
 * Provides bottom-sheet modals, Focus Drill Feedback Drawer, shimmer skeletons,
 * dual-encoded der/die/das badges (● ◆ ■ ▲), animated audio pills,
 * universal [ä][ö][ü][ß] caret-preserving bar, and scoped CSS loader.
 */
import { audio } from './audio.js';
import { icon } from './icons.js';

const loadedCSS = new Set();
let activeModalClose = null;

const GENDER_SYMBOLS = {
  m:  { sym: '●', label: 'Maskulin' },
  f:  { sym: '◆', label: 'Feminin' },
  n:  { sym: '■', label: 'Neutrum' },
  pl: { sym: '▲', label: 'Plural' }
};

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBnDigits(n) {
  return String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

let autoIdSeq = 0;
function nextUid(prefix) {
  autoIdSeq += 1;
  return `${prefix}-${autoIdSeq}`;
}

export function esc(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function inferGender(article, gender) {
  if (gender) return gender;
  const a = String(article || '').trim().toLowerCase();
  if (a === 'der') return 'm';
  if (a === 'das') return 'n';
  if (a === 'die') return 'f';
  return '';
}

export const ui = {
  esc,

  /**
   * Locks #dw-main scrollTop across synchronous DOM redraws so clicking Reveal,
   * toggles, or local buttons NEVER jolts the page or loses the user's eye position!
   */
  preserveScroll(fn) {
    const main = document.getElementById('dw-main');
    if (main && main.scrollHeight > main.clientHeight + 2) {
      const y = main.scrollTop;
      const result = fn();
      main.scrollTop = y;
      requestAnimationFrame(() => { main.scrollTop = y; });
      return result;
    }
    const wy = typeof window !== 'undefined' ? (window.scrollY || document.documentElement.scrollTop || 0) : 0;
    const result = fn();
    if (typeof window !== 'undefined') {
      window.scrollTo(0, wy);
      requestAnimationFrame(() => { window.scrollTo(0, wy); });
    }
    return result;
  },

  /** Lazy-loads a module's scoped stylesheet once */
  loadScopedCSS(id, href) {
    if (loadedCSS.has(id)) return Promise.resolve();
    return new Promise((resolve) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.dataset.dwCss = id;
      link.onload = () => { loadedCSS.add(id); resolve(); };
      link.onerror = () => resolve();
      document.head.appendChild(link);
    });
  },

  /** Non-blocking modern top-right Sonner-style toast notification */
  toast(message, kind = 'info', duration = 2600) {
    let root = document.getElementById('dw-toast-root');
    if (!root && typeof document !== 'undefined' && document.body) {
      root = document.createElement('div');
      root.id = 'dw-toast-root';
      root.className = 'dw-toast-root';
      root.setAttribute('aria-live', 'polite');
      root.setAttribute('aria-atomic', 'true');
      document.body.appendChild(root);
    }
    if (!root) return;
    const icName = kind === 'success' ? 'check-circle' : (kind === 'error' || kind === 'warn') ? 'alert' : 'sparkles';
    const el = document.createElement('div');
    el.className = `dw-toast ${kind !== 'info' ? 'is-' + kind : ''}`;
    el.setAttribute('role', 'status');
    el.innerHTML = `<span class="dw-toast-ic" aria-hidden="true">${icon(icName, 16)}</span><span>${esc(String(message || ''))}</span>`;
    root.appendChild(el);

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      el.style.transition = 'opacity 180ms ease, transform 180ms ease';
      el.style.opacity = '0';
      el.style.transform = 'translateX(22px)';
      setTimeout(() => el.remove(), 190);
    };

    el.addEventListener('click', dismiss);
    setTimeout(dismiss, duration);
  },

  hasOpenModal() {
    return typeof activeModalClose === 'function';
  },

  closeModal() {
    if (activeModalClose) {
      const fn = activeModalClose;
      activeModalClose = null;
      fn();
    }
  },

  /**
   * Opens a native slide-up bottom sheet modal.
   * @param {object} opts
   * @param {string} opts.title
   * @param {string} opts.bodyHtml
   * @param {Array<{label:string, variant?:string, onClick?:function, close?:boolean}>} [opts.actions]
   * @param {boolean} [opts.dismissible=true]
   * @param {function} [opts.onDismiss]
   */
  modal({ title = '', bodyHtml = '', content = null, actions = [], dismissible = true, onDismiss = null, onClose = null } = {}) {
    this.closeModal();
    let root = document.getElementById('dw-modal-root');
    if (!root && typeof document !== 'undefined' && document.body) {
      root = document.createElement('div');
      root.id = 'dw-modal-root';
      root.className = 'dw-modal-root';
      root.hidden = true;
      document.body.appendChild(root);
    }
    if (!root) return () => {};

    root.hidden = false;
    root.innerHTML = `
      <div class="dw-modal-sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <div class="dw-modal-head">
          <h3 class="dw-modal-title">${esc(title)}</h3>
          ${dismissible ? `<button type="button" class="dw-modal-close" data-dw-close aria-label="Close">${icon('close', 18)}</button>` : ''}
        </div>
        <div class="dw-modal-body">${bodyHtml}</div>
        ${actions.length ? `<div class="dw-modal-actions">${actions.map((a, i) => `
          <button type="button" class="dw-btn dw-btn-${a.variant || 'secondary'}" data-dw-act="${i}">${esc(a.label)}</button>
        `).join('')}</div>` : ''}
      </div>
    `;

    if (content instanceof Node) {
      const bodyEl = root.querySelector('.dw-modal-body');
      if (bodyEl) bodyEl.appendChild(content);
    }

    let closed = false;
    const onRootClick = (e) => {
      if (dismissible && (e.target === root || e.target.closest('[data-dw-close]'))) {
        close(true);
      }
    };

    const close = (byDismiss = false) => {
      if (closed) return;
      closed = true;
      root.removeEventListener('click', onRootClick);
      root.hidden = true;
      root.innerHTML = '';
      if (activeModalClose === close) activeModalClose = null;
      window.dispatchEvent(new Event('dw:overlay-close'));
      if (byDismiss && typeof onDismiss === 'function') onDismiss();
      if (typeof onClose === 'function') onClose(byDismiss);
    };
    activeModalClose = close;
    window.dispatchEvent(new Event('dw:overlay-open'));

    if (dismissible) {
      root.addEventListener('click', onRootClick);
    }

    root.querySelectorAll('[data-dw-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.sfx.tap();
        const act = actions[Number(btn.dataset.dwAct)];
        if (act?.onClick) act.onClick(close);
        if (act?.close !== false) close(false);
      });
    });

    return close;
  },

  /** Backwards-compatible alias for ui.modal() */
  openModal(opts) {
    return this.modal(opts);
  },

  /** Promise-based native confirmation bottom sheet (replaces browser confirm()) */
  confirmSheet({
    title = 'Confirm',
    message = '',
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    danger = false
  } = {}) {
    return new Promise((resolve) => {
      let settled = false;
      const done = (val) => {
        if (settled) return;
        settled = true;
        resolve(val);
      };
      this.modal({
        title,
        bodyHtml: `<p class="dw-bn" style="margin:0;color:var(--text-secondary);font-size:0.94rem;line-height:1.65">${esc(message)}</p>`,
        dismissible: true,
        onDismiss: () => done(false),
        actions: [
          { label: cancelLabel, variant: 'secondary', onClick: () => done(false) },
          { label: confirmLabel, variant: danger ? 'danger' : 'primary', onClick: () => done(true) }
        ]
      });
    });
  },

  /**
   * Unified Focus-Drill Slide-Up Feedback Drawer (docs/05-ui-ux-patterns-and-motion.md)
   * Provides consistent marimba SFX, German answer audio replay, Bangla/English tip & Continue CTA.
   */
  showFeedbackDrawer({
    ok = true,
    title = '',
    correctDe = '',
    tipBn = '',
    tipEn = '',
    xpDelta = 0,
    continueLabel = 'Weiter · Continue',
    onContinue = null,
    playSfx = true
  } = {}) {
    this.closeModal();
    const root = document.getElementById('dw-modal-root');
    if (!root) return () => {};

    if (playSfx) {
      if (ok) audio.sfx.ok();
      else audio.sfx.bad();
    }

    const heading = title || (ok ? 'Richtig! Great job!' : 'Nicht ganz — Schau mal:');
    const statusCls = ok ? 'is-success' : 'is-error';
    const icName = ok ? 'check-circle' : 'alert';

    root.hidden = false;
    root.innerHTML = `
      <div class="dw-modal-sheet dw-feedback-sheet ${statusCls}" role="dialog" aria-modal="true" aria-label="${esc(heading)}">
        <div class="dw-fb-head">
          ${icon(icName, 22)}
          <span style="flex:1">${esc(heading)}</span>
          ${xpDelta > 0 ? `<span class="dw-badge dw-badge-live dw-num">+${Number(xpDelta)} XP</span>` : ''}
        </div>
        ${correctDe ? `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:var(--radius-sm);padding:10px 12px;margin-bottom:10px">
            <div style="font-size:1.02rem;font-weight:800;color:var(--text-primary)">${esc(correctDe)}</div>
            <div id="dw-fb-audio-slot"></div>
          </div>
        ` : ''}
        ${tipBn ? `<div class="dw-bn" style="font-size:0.9rem;color:var(--text-primary);margin-bottom:4px">${esc(tipBn)}</div>` : ''}
        ${tipEn ? `<div style="font-size:0.84rem;color:var(--text-secondary);line-height:1.5;margin-bottom:6px">${esc(tipEn)}</div>` : ''}
        <div style="margin-top:14px">
          <button type="button" class="dw-btn ${ok ? 'dw-btn-success' : 'dw-btn-primary'} dw-btn-full" id="dw-fb-next">
            <span>${esc(continueLabel)}</span>
            ${icon('arrow-right', 18)}
          </button>
        </div>
      </div>
    `;

    if (correctDe) {
      const slot = root.querySelector('#dw-fb-audio-slot');
      if (slot) slot.appendChild(this.createAudioPill(correctDe, { ariaLabel: `Listen: ${correctDe}` }));
    }

    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      root.hidden = true;
      root.innerHTML = '';
      if (activeModalClose === close) activeModalClose = null;
      window.dispatchEvent(new Event('dw:overlay-close'));
    };
    activeModalClose = close;
    window.dispatchEvent(new Event('dw:overlay-open'));

    root.querySelector('#dw-fb-next')?.addEventListener('click', () => {
      audio.sfx.tap();
      close();
      if (typeof onContinue === 'function') onContinue();
    });

    return close;
  },

  /**
   * Renders a German noun obeying the Mandatory Dual-Encoded Gender Color & Plural Rule:
   *  der ● (#1D4ED8) · die ◆ (#BE123C) · das ■ (#15803D) · Plural ▲ (#B45309)
   * Pass { masked: true } in article-recall tests so color never leaks the answer!
   */
  renderNounBadge({ article = '', gender = '', noun = '', plural = '', showPlural = true, masked = false } = {}) {
    const g = inferGender(article, gender);
    const meta = GENDER_SYMBOLS[g] || GENDER_SYMBOLS.m;

    let artHtml = '';
    if (masked) {
      artHtml = `<span class="dw-art dw-gender-masked" aria-label="Hidden article">?</span>`;
    } else if (article) {
      artHtml = `<span class="dw-art dw-g-${esc(g || 'm')}" title="${esc(meta.label)}"><span class="dw-art-sym" aria-hidden="true">${meta.sym}</span><span>${esc(article)}</span></span>`;
    }

    const plHtml = !masked && showPlural && plural
      ? `<span class="dw-plural">(Pl: ${esc(plural)})</span>`
      : '';

    return `<span class="dw-noun">${artHtml}${noun ? `<span>${esc(noun)}</span>` : ''}${plHtml}</span>`;
  },

  /** Renders an inline prose German noun with subtle semantic gender underline */
  renderInlineNoun({ text = '', gender = 'm', masked = false } = {}) {
    if (masked) return `<span style="font-weight:700">${esc(text)}</span>`;
    return `<span class="dw-inline-noun dw-ul-${esc(gender || 'm')}">${esc(text)}</span>`;
  },

  /**
   * Global Scroll-Safe Input Guard for Android Chrome:
   * Prevents accidental soft-keyboard popups when scrolling over <input>/<textarea>.
   */
  initScrollSafeInputs() {
    if (window.__dwScrollGuardReady) return;
    window.__dwScrollGuardReady = true;

    let startX = 0;
    let startY = 0;
    let dragged = false;

    document.addEventListener('touchstart', (e) => {
      const t = e.touches && e.touches[0];
      if (!t) return;
      startX = t.clientX;
      startY = t.clientY;
      dragged = false;
    }, { passive: true, capture: true });

    document.addEventListener('touchmove', (e) => {
      const t = e.touches && e.touches[0];
      if (!t) return;
      if (Math.abs(t.clientX - startX) > 8 || Math.abs(t.clientY - startY) > 8) {
        dragged = true;
      }
    }, { passive: true, capture: true });

    document.addEventListener('touchend', (e) => {
      if (!dragged) return;
      const el = e.target;
      // Only block accidental focus on UNFOCUSED inputs during scroll; never blur an active typing input!
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && document.activeElement !== el) {
        e.preventDefault();
      }
    }, { passive: false, capture: true });
  },

  /**
   * Legacy inline umlaut bar hook — superseded by the universal floating
   * German Keyboard Accessory Bar (#dw-kbd-bar in src/core/german-keyboard-bar.js)
   * which auto-docks above the soft keyboard for ALL text inputs across A1→B2.
   * Kept as a zero-height backwards-compatible no-op so legacy/future callers never crash.
   * @param {HTMLInputElement|HTMLTextAreaElement} [_inputEl]
   */
  createUmlautBar(_inputEl) {
    const noop = document.createElement('span');
    noop.className = 'dw-umlaut-legacy-noop';
    noop.hidden = true;
    noop.setAttribute('aria-hidden', 'true');
    return noop;
  },

  /** Creates a reactive German TTS audio button with animated 3-bar soundwave */
  createAudioPill(text, opts = {}) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dw-audio-pill';
    btn.setAttribute('aria-label', opts.ariaLabel || `Play German audio: ${text}`);
    btn.innerHTML = `<span class="dw-audio-ic">${icon('volume', 16)}</span><span class="dw-wave" aria-hidden="true"><i></i><i></i><i></i></span>${opts.label ? `<span>${esc(opts.label)}</span>` : ''}`;
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      btn.classList.add('is-speaking');
      await audio.speak(text, opts);
      btn.classList.remove('is-speaking');
    });
    return btn;
  },

  /** Shimmer skeleton layout for zero-spinner native transitions */
  renderSkeleton(count = 3) {
    const cards = Array.from({ length: Math.max(1, count) }, () => '<div class="dw-skel dw-skel-card"></div>').join('');
    return `
      <div class="dw-page" aria-busy="true" aria-label="Loading module">
        <div class="dw-skel" style="height:108px"></div>
        ${cards}
      </div>
    `;
  },

  /** Clean reusable editorial empty state card */
  renderEmptyState({ iconName = 'book-open', title = 'Nothing here yet', message = '', ctaLabel = '', ctaId = 'dw-empty-cta' } = {}) {
    return `
      <div class="dw-card" style="text-align:center;padding:28px 18px">
        <div class="dw-app-ic" style="margin:0 auto 12px;width:54px;height:54px">${icon(iconName, 26)}</div>
        <h3 style="margin:0 0 6px;font-size:1.04rem;font-weight:800">${esc(title)}</h3>
        ${message ? `<p class="dw-bn" style="margin:0 0 16px;font-size:0.88rem;color:var(--text-secondary)">${esc(message)}</p>` : ''}
        ${ctaLabel ? `<button type="button" class="dw-btn dw-btn-primary" id="${esc(ctaId)}">${esc(ctaLabel)}</button>` : ''}
      </div>
    `;
  },

  /* =========================================================================
   * Universal Mobile 3-Tier UI Primitives (universal-mobile-ui-architecture/)
   * ========================================================================= */

  /**
   * Inline Tier-2 Control Sheet trigger button (HTML string) — opens shell.openControlSheet()
   * via delegated [data-dw-open-ctrl] listener with zero circular imports.
   */
  renderControlTrigger({
    badgeCount = 0,
    label = '',
    ariaLabel = 'অপশন ও ফিল্টার',
    feat = '',
    compact = false
  } = {}) {
    const count = Math.max(0, Number(badgeCount) || 0);
    return `
      <button type="button" class="dw-inline-ctrl-btn ${compact ? 'is-compact' : ''} ${count > 0 ? 'has-badge' : ''}" data-dw-open-ctrl="1" aria-label="${esc(ariaLabel)}"${feat ? ` data-feat="${esc(feat)}"` : ''}>
        ${icon('sliders', compact ? 15 : 16)}
        ${label ? `<span class="dw-bn">${esc(label)}</span>` : ''}
        ${count > 0 ? `<span class="dw-ctrl-badge dw-num">${toBnDigits(count)}</span>` : ''}
      </button>
    `;
  },

  /** Live DOM button version of renderControlTrigger() */
  createControlTrigger(opts = {}) {
    const wrap = document.createElement('div');
    wrap.innerHTML = this.renderControlTrigger(opts).trim();
    return wrap.firstElementChild;
  },

  /**
   * Primitive #2 — Ultra-slim 44px Context Strip + optional 3px Progress Rail.
   * Replaces oversized 238px heroes & duplicate-back 92px chapter cards.
   */
  renderContextStrip({
    id = '',
    eyebrow = '',
    title = '',
    badge = '',
    progressPct = null,
    showNav = false,
    prevDisabled = false,
    nextDisabled = false,
    prevLabel = 'আগের অধ্যায়',
    nextLabel = 'পরের অধ্যায়',
    picker = false,
    pickerFeat = '',
    tip = null,
    showGear = false,
    gearBadge = 0,
    gearFeat = '',
    cta = null,
    sticky = false,
    feat = '',
    className = ''
  } = {}) {
    const stripId = id || nextUid('dw-ctx');
    const tipObj = typeof tip === 'string' ? { text: tip } : (tip && typeof tip === 'object' ? tip : null);
    const hasProgress = progressPct !== null && progressPct !== undefined && !Number.isNaN(Number(progressPct));
    const pct = hasProgress ? Math.max(0, Math.min(100, Number(progressPct))) : 0;

    const titleCore = `
      <span class="dw-ctx-text">
        ${eyebrow ? `<span class="dw-ctx-eyebrow dw-bn">${esc(eyebrow)}</span>` : ''}
        <span class="dw-ctx-title dw-bn">${esc(title)}</span>
      </span>
      ${badge ? `<span class="dw-ctx-badge dw-num">${esc(badge)}</span>` : ''}
      ${picker ? `<span class="dw-ctx-chev" aria-hidden="true">${icon('chevron-down', 15)}</span>` : ''}
    `;

    return `
      <div class="dw-ctx-wrap ${sticky ? 'is-sticky' : ''} ${esc(className)}" id="${esc(stripId)}" data-dw-ctx-strip="1"${feat ? ` data-feat="${esc(feat)}"` : ''}>
        <div class="dw-ctx-strip">
          <div class="dw-ctx-row">
            ${showNav ? `<button type="button" class="dw-ctx-icbtn" data-ctx-prev="1" aria-label="${esc(prevLabel)}"${prevDisabled ? ' disabled' : ''}>${icon('chevron-left', 16)}</button>` : ''}
            ${picker
              ? `<button type="button" class="dw-ctx-main is-picker" data-ctx-picker="1"${pickerFeat ? ` data-feat="${esc(pickerFeat)}"` : ''}>${titleCore}</button>`
              : `<div class="dw-ctx-main">${titleCore}</div>`
            }
            <div class="dw-ctx-acts">
              ${showNav ? `<button type="button" class="dw-ctx-icbtn" data-ctx-next="1" aria-label="${esc(nextLabel)}"${nextDisabled ? ' disabled' : ''}>${icon('chevron-right', 16)}</button>` : ''}
              ${tipObj ? `<button type="button" class="dw-ctx-icbtn dw-ctx-tipbtn" data-ctx-tip="1" aria-expanded="false" aria-controls="${esc(stripId)}-tip" aria-label="${esc(tipObj.label || 'টিপস দেখুন')}"${tipObj.feat ? ` data-feat="${esc(tipObj.feat)}"` : ''}>${icon('lightbulb', 16)}</button>` : ''}
              ${showGear ? this.renderControlTrigger({ badgeCount: gearBadge, compact: true, feat: gearFeat }) : ''}
              ${cta ? `<button type="button" class="dw-ctx-cta dw-bn" data-ctx-cta="1"${cta.feat ? ` data-feat="${esc(cta.feat)}"` : ''}>${cta.ic ? icon(cta.ic, 14) : ''}<span>${esc(cta.label || '')}</span></button>` : ''}
            </div>
          </div>
          ${hasProgress ? `<div class="dw-ctx-rail" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><div class="dw-ctx-rail-fill" style="width:${pct}%"></div></div>` : ''}
        </div>
        ${tipObj ? `
          <div class="dw-ctx-tip-panel dw-bn" id="${esc(stripId)}-tip" hidden>
            ${tipObj.bodyHtml ? tipObj.bodyHtml : `<p style="margin:0">${esc(tipObj.text || '')}</p>`}
          </div>
        ` : ''}
      </div>
    `;
  },

  /** Binds interactive callbacks on a rendered Context Strip (idempotent, 0px scroll jump) */
  bindContextStrip(root, { id = '', onPrev = null, onNext = null, onTitleClick = null, onCta = null, onTip = null } = {}) {
    if (!root) return;
    const el = id ? root.querySelector(`#${CSS.escape(id)}`) : root.querySelector('[data-dw-ctx-strip="1"]');
    if (!el || el.dataset.dwCtxBound === '1') return;
    el.dataset.dwCtxBound = '1';

    el.querySelector('[data-ctx-prev]')?.addEventListener('click', () => {
      audio.sfx.tap();
      onPrev?.();
    });
    el.querySelector('[data-ctx-next]')?.addEventListener('click', () => {
      audio.sfx.tap();
      onNext?.();
    });
    el.querySelector('[data-ctx-picker]')?.addEventListener('click', () => {
      audio.sfx.tap();
      onTitleClick?.();
    });
    el.querySelector('[data-ctx-cta]')?.addEventListener('click', () => {
      audio.sfx.tap();
      onCta?.();
    });

    const tipBtn = el.querySelector('[data-ctx-tip]');
    const tipPanel = el.querySelector('.dw-ctx-tip-panel');
    if (tipBtn) {
      tipBtn.addEventListener('click', () => {
        audio.sfx.tap();
        if (typeof onTip === 'function') {
          onTip();
          return;
        }
        if (!tipPanel) return;
        const willOpen = tipPanel.hidden;
        tipPanel.hidden = !willOpen;
        tipBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        tipBtn.classList.toggle('is-active', willOpen);
        if (willOpen) {
          tipPanel.classList.remove('dw-reveal-smooth');
          void tipPanel.offsetWidth;
          tipPanel.classList.add('dw-reveal-smooth');
        }
      });
    }
  },

  /**
   * Primitive #3 — Collapsible 32px Tip / Disclaimer / Info Chip.
   * Replaces permanent 91px–131px banners; expands smoothly in-place with 0px scroll jump.
   */
  renderTipChip({
    id = '',
    label = '',
    text = '',
    bodyHtml = '',
    tone = 'info',
    iconName = '',
    open = false,
    feat = '',
    className = ''
  } = {}) {
    const chipId = id || nextUid('dw-tip');
    const ic = iconName || (tone === 'warn' ? 'alert' : tone === 'accent' ? 'info' : 'lightbulb');
    const body = bodyHtml || (text ? `<p style="margin:0">${esc(text)}</p>` : '');
    return `
      <div class="dw-tip-wrap is-${esc(tone)} ${open ? 'is-open' : ''} ${esc(className)}" data-dw-tip-chip="1"${feat ? ` data-feat="${esc(feat)}"` : ''}>
        <button type="button" class="dw-tip-chip" aria-expanded="${open ? 'true' : 'false'}" aria-controls="${esc(chipId)}-panel">
          <span class="dw-tip-ic" aria-hidden="true">${icon(ic, 15)}</span>
          <span class="dw-tip-lbl dw-bn">${esc(label)}</span>
          <span class="dw-tip-chev" aria-hidden="true">${icon('chevron-down', 15)}</span>
        </button>
        <div class="dw-tip-panel dw-bn" id="${esc(chipId)}-panel"${open ? '' : ' hidden'}>
          ${body}
        </div>
      </div>
    `;
  },

  /** Binds all collapsible Tip Chips inside root (idempotent, 0px scroll jump) */
  bindTipChips(root) {
    if (!root) return;
    root.querySelectorAll('[data-dw-tip-chip="1"]').forEach((wrap) => {
      if (wrap.dataset.dwTipBound === '1') return;
      wrap.dataset.dwTipBound = '1';
      const btn = wrap.querySelector('.dw-tip-chip');
      const panel = wrap.querySelector('.dw-tip-panel');
      if (!btn || !panel) return;
      btn.addEventListener('click', () => {
        audio.sfx.tap();
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        wrap.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        if (willOpen) {
          panel.classList.remove('dw-reveal-smooth');
          void panel.offsetWidth;
          panel.classList.add('dw-reveal-smooth');
        }
      });
    });
  },

  /**
   * Primitive #4 — Universal Smooth Accordion List.
   * Default item 0 open (or custom defaultOpen[]), optional Open/Close All mini-toggle,
   * in-place aria-expanded toggle with 0px scroll jump.
   */
  renderAccordionList({
    id = '',
    items = [],
    defaultOpen = [0],
    allowMultiple = true,
    showToggleAll = null,
    feat = '',
    className = ''
  } = {}) {
    const groupId = id || nextUid('dw-acc');
    const openSet = new Set(Array.isArray(defaultOpen) ? defaultOpen : []);
    const showAllBar = showToggleAll === null ? items.length >= 3 : !!showToggleAll;
    const allOpenInitially = items.length > 0 && items.every((it, idx) => (it.open !== undefined ? !!it.open : openSet.has(idx)));

    return `
      <div class="dw-acc-group ${esc(className)}" id="${esc(groupId)}" data-dw-acc-group="1" data-allow-multi="${allowMultiple ? '1' : '0'}"${feat ? ` data-feat="${esc(feat)}"` : ''}>
        ${showAllBar ? `
          <div class="dw-acc-bar">
            <span class="dw-acc-count dw-bn">${toBnDigits(items.length)}টি বিষয়</span>
            <button type="button" class="dw-acc-toggle-all dw-bn" data-acc-all="1" data-state="${allOpenInitially ? 'open' : 'closed'}">
              ${allOpenInitially ? 'সব বন্ধ করুন' : 'সব খুলুন'}
            </button>
          </div>
        ` : ''}
        <div class="dw-acc-list">
          ${items.map((it, idx) => {
            const isOpen = it.open !== undefined ? !!it.open : openSet.has(idx);
            const itemId = `${groupId}-i${idx}`;
            return `
              <div class="dw-acc-item ${isOpen ? 'is-open' : ''}" data-acc-item="${idx}"${it.feat ? ` data-feat="${esc(it.feat)}"` : ''}>
                <button type="button" class="dw-acc-head" aria-expanded="${isOpen ? 'true' : 'false'}" aria-controls="${esc(itemId)}">
                  ${it.iconName ? `<span class="dw-acc-ic" aria-hidden="true">${icon(it.iconName, 17)}</span>` : ''}
                  <span class="dw-acc-titles">
                    <span class="dw-acc-title dw-bn">${esc(it.title || '')}</span>
                    ${it.subtitle ? `<span class="dw-acc-sub dw-bn">${esc(it.subtitle)}</span>` : ''}
                  </span>
                  ${it.badge ? `<span class="dw-acc-badge ${it.badgeTone ? 'is-' + esc(it.badgeTone) : ''} dw-num">${esc(it.badge)}</span>` : ''}
                  <span class="dw-acc-chev" aria-hidden="true">${icon('chevron-down', 17)}</span>
                </button>
                <div class="dw-acc-body" id="${esc(itemId)}"${isOpen ? '' : ' hidden'}>
                  ${it.bodyHtml || ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  /** Binds all Smooth Accordion groups inside root (idempotent, 0px scroll jump) */
  bindAccordions(root) {
    if (!root) return;
    root.querySelectorAll('[data-dw-acc-group="1"]').forEach((group) => {
      if (group.dataset.dwAccBound === '1') return;
      group.dataset.dwAccBound = '1';
      const allowMulti = group.dataset.allowMulti !== '0';
      const items = Array.from(group.querySelectorAll(':scope > .dw-acc-list > .dw-acc-item'));
      const toggleAllBtn = group.querySelector(':scope > .dw-acc-bar > [data-acc-all]');

      const syncAllLabel = () => {
        if (!toggleAllBtn || !items.length) return;
        const allOpen = items.every((it) => it.classList.contains('is-open'));
        toggleAllBtn.dataset.state = allOpen ? 'open' : 'closed';
        toggleAllBtn.textContent = allOpen ? 'সব বন্ধ করুন' : 'সব খুলুন';
      };

      const setItemState = (item, open, animate = true) => {
        const head = item.querySelector(':scope > .dw-acc-head');
        const body = item.querySelector(':scope > .dw-acc-body');
        if (!head || !body) return;
        item.classList.toggle('is-open', open);
        head.setAttribute('aria-expanded', open ? 'true' : 'false');
        body.hidden = !open;
        if (open && animate) {
          body.classList.remove('dw-reveal-smooth');
          void body.offsetWidth;
          body.classList.add('dw-reveal-smooth');
        }
      };

      items.forEach((item) => {
        const head = item.querySelector(':scope > .dw-acc-head');
        head?.addEventListener('click', () => {
          audio.sfx.tap();
          const willOpen = !item.classList.contains('is-open');
          if (willOpen && !allowMulti) {
            items.forEach((other) => {
              if (other !== item && other.classList.contains('is-open')) {
                setItemState(other, false, false);
              }
            });
          }
          setItemState(item, willOpen, true);
          syncAllLabel();
        });
      });

      toggleAllBtn?.addEventListener('click', () => {
        audio.sfx.tap();
        const shouldOpenAll = toggleAllBtn.dataset.state !== 'open';
        items.forEach((item) => setItemState(item, shouldOpenAll, shouldOpenAll));
        syncAllLabel();
      });
    });
  },

  /** Convenience helper: binds all declarative primitives (Tip Chips + Accordions) inside root */
  bindPrimitives(root) {
    this.bindTipChips(root);
    this.bindAccordions(root);
  }
};
