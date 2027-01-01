/**
 * Deutsch Workbook — Universal Floating German Keyboard Accessory Bar
 * (src/core/german-keyboard-bar.js)
 *
 * Automatically docks directly above the mobile soft keyboard (via window.visualViewport)
 * whenever ANY eligible <input>, <textarea>, or contenteditable field receives focus
 * anywhere across the entire platform (current A1 apps, #/fsrs, Settings, Word Inspector,
 * modals, and all future A2/B1/B2 modules — zero per-app wiring required!).
 *
 * Keys:
 *   - Default (lowercase):  ä  ö  ü  ß
 *   - Shift ON (uppercase): Ä  Ö  Ü  ẞ  (toggled via right-side upward Shift arrow)
 *
 * Blueprint: word-inspector-fsrs-blueprint/07-universal-german-keyboard-bar/01-universal-keyboard-bar-spec.md
 */
import { audio } from './audio.js';
import { icon } from './icons.js';

const LOWER_CHARS = ['ä', 'ö', 'ü', 'ß'];
const UPPER_CHARS = ['Ä', 'Ö', 'Ü', 'ẞ'];
const ELIGIBLE_INPUT_TYPES = new Set(['', 'text', 'search', 'email', 'url']);
const TAP_SLOP_PX = 10;

let barEl = null;
let charBtns = [];
let shiftBtn = null;
let dismissBtn = null;
let activeInput = null;
let isVisible = false;
let isUpper = false;
let hideTimer = null;
let scrollTimer = null;
let rafId = 0;
let initialized = false;

/**
 * Returns true if `el` should trigger the floating German keyboard accessory bar.
 * Excludes numeric/range/file/checkbox/radio/date/password/readonly/disabled fields
 * and any element opted out via [data-no-umlaut-bar="true"].
 * @param {EventTarget | null} el
 */
export function isEligibleGermanInput(el) {
  if (!el || !(el instanceof HTMLElement)) return false;
  if (el.closest('#dw-kbd-bar')) return false;
  if (el.closest('[data-no-umlaut-bar="true"]')) return false;
  if (el.disabled || el.readOnly) return false;
  if (el.tagName === 'TEXTAREA') return true;
  if (el.tagName === 'INPUT') {
    const type = (el.getAttribute('type') || 'text').toLowerCase().trim();
    return ELIGIBLE_INPUT_TYPES.has(type);
  }
  if (el.isContentEditable) return true;
  return false;
}

function renderKeyLabels() {
  const chars = isUpper ? UPPER_CHARS : LOWER_CHARS;
  for (let i = 0; i < charBtns.length; i++) {
    const btn = charBtns[i];
    const ch = chars[i];
    btn.textContent = ch;
    btn.dataset.char = ch;
    btn.setAttribute('aria-label', `জার্মান অক্ষর ${ch} লিখুন`);
  }
  if (shiftBtn) {
    shiftBtn.classList.toggle('is-active', isUpper);
    shiftBtn.setAttribute('aria-pressed', isUpper ? 'true' : 'false');
    shiftBtn.setAttribute(
      'aria-label',
      isUpper ? 'ছোট হাতের অক্ষর চালু করুন (ä ö ü ß)' : 'বড় হাতের অক্ষর চালু করুন (Ä Ö Ü ẞ)'
    );
  }
}

function setUpper(nextUpper) {
  isUpper = Boolean(nextUpper);
  renderKeyLabels();
}

function clearViewportCssVars() {
  const root = document.documentElement;
  root.style.removeProperty('--dw-vv-h');
  root.style.removeProperty('--dw-kb-offset');
  root.style.removeProperty('--dw-kbd-bar-h');
}

function applyViewportPosition() {
  if (!barEl || !isVisible) return;
  if (activeInput && !activeInput.isConnected) {
    hideGermanKeyboardBar();
    return;
  }
  const root = document.documentElement;
  const barH = barEl.offsetHeight || 56;
  const vv = window.visualViewport;
  if (vv) {
    const kbOffset = Math.max(0, Math.round(window.innerHeight - (vv.height + vv.offsetTop)));
    const visH = Math.max(220, Math.round(vv.height));
    barEl.style.bottom = `${kbOffset}px`;
    barEl.style.left = `${Math.max(0, Math.round(vv.offsetLeft))}px`;
    barEl.style.width = `${Math.round(vv.width)}px`;
    barEl.classList.toggle('has-soft-kb', kbOffset >= 20);
    root.style.setProperty('--dw-vv-h', `${visH}px`);
    root.style.setProperty('--dw-kb-offset', `${kbOffset}px`);
    root.style.setProperty('--dw-kbd-bar-h', `${barH}px`);
  } else {
    barEl.style.bottom = '0px';
    barEl.style.left = '0px';
    barEl.style.width = '100%';
    barEl.classList.remove('has-soft-kb');
    root.style.setProperty('--dw-kb-offset', '0px');
    root.style.setProperty('--dw-kbd-bar-h', `${barH}px`);
  }
}

function syncViewportPosition() {
  if (!barEl || !isVisible) return;
  if (rafId) return;
  rafId = requestAnimationFrame(() => {
    rafId = 0;
    applyViewportPosition();
  });
}

function ensureInputNotCovered() {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    if (!isVisible || !activeInput || !activeInput.isConnected || !barEl) return;
    const vv = window.visualViewport;
    const viewHeight = vv ? vv.height : window.innerHeight;
    const barHeight = barEl.offsetHeight || 56;
    // Leave ~74px breathing room below the input so Check/Hint/Skip buttons stay visible above #dw-kbd-bar!
    const safeBottom = viewHeight - barHeight - 74;
    const rect = activeInput.getBoundingClientRect();
    const main = document.getElementById('dw-main');
    if (main && main.contains(activeInput) && main.scrollHeight > main.clientHeight + 2) {
      if (rect.bottom > safeBottom) {
        main.scrollBy({ top: rect.bottom - safeBottom, behavior: 'smooth' });
      } else if (rect.top < 62) {
        main.scrollBy({ top: rect.top - 68, behavior: 'smooth' });
      }
      return;
    }
    if (rect.bottom > safeBottom) {
      try { window.scrollBy({ top: rect.bottom - safeBottom, behavior: 'smooth' }); } catch { /* ignore */ }
    } else if (rect.top < 62) {
      try { window.scrollBy({ top: rect.top - 68, behavior: 'smooth' }); } catch { /* ignore */ }
    }
  }, 190);
}

function insertCharIntoInput(el, ch) {
  if (!el || !el.isConnected || el.disabled || el.readOnly) {
    hideGermanKeyboardBar();
    return;
  }

  if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
    let start = null;
    let end = null;
    try {
      start = el.selectionStart;
      end = el.selectionEnd;
    } catch {
      start = null;
      end = null;
    }

    const val = el.value || '';
    const s = typeof start === 'number' ? start : val.length;
    const e = typeof end === 'number' ? end : s;

    if (typeof el.maxLength === 'number' && el.maxLength > 0) {
      if (val.length - (e - s) + ch.length > el.maxLength) return;
    }

    let inserted = false;
    if (typeof start === 'number' && typeof el.setRangeText === 'function') {
      try {
        el.setRangeText(ch, s, e, 'end');
        inserted = true;
      } catch {
        inserted = false;
      }
    }
    if (!inserted) {
      el.value = val.slice(0, s) + ch + val.slice(e);
      const nextPos = s + ch.length;
      try {
        el.setSelectionRange(nextPos, nextPos);
      } catch { /* ignore for input types without selection API */ }
    }

    if (document.activeElement !== el) {
      try { el.focus({ preventScroll: true }); } catch { el.focus(); }
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    audio.sfx.tap();
    return;
  }

  if (el.isContentEditable) {
    if (document.activeElement !== el) {
      try { el.focus({ preventScroll: true }); } catch { el.focus(); }
    }
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      if (el.contains(range.commonAncestorContainer)) {
        range.deleteContents();
        const node = document.createTextNode(ch);
        range.insertNode(node);
        range.setStartAfter(node);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      } else {
        el.appendChild(document.createTextNode(ch));
      }
    } else {
      el.appendChild(document.createTextNode(ch));
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    audio.sfx.tap();
  }
}

function bindFocusSafeTap(btn, onTrigger) {
  let downX = 0;
  let downY = 0;
  let pointerActive = false;
  let moved = false;
  let lastHandledAt = 0;

  // CRITICAL: preventDefault on pointerdown & mousedown prevents focus loss and soft-keyboard flicker!
  btn.addEventListener('mousedown', (e) => {
    e.preventDefault();
  });

  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    pointerActive = true;
    moved = false;
    downX = e.clientX;
    downY = e.clientY;
    btn.classList.add('is-pressed');
  });

  btn.addEventListener('pointermove', (e) => {
    if (!pointerActive) return;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > TAP_SLOP_PX) {
      moved = true;
      btn.classList.remove('is-pressed');
    }
  });

  const endPress = () => {
    pointerActive = false;
    btn.classList.remove('is-pressed');
  };

  btn.addEventListener('pointercancel', endPress);
  btn.addEventListener('pointerleave', () => {
    btn.classList.remove('is-pressed');
  });

  btn.addEventListener('pointerup', (e) => {
    const wasActive = pointerActive;
    const wasMoved = moved;
    endPress();
    if (!wasActive || wasMoved) return;
    e.preventDefault();
    lastHandledAt = Date.now();
    onTrigger();
  });

  // Accessibility fallback (keyboard Enter/Space or synthetic click() in tests)
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (Date.now() - lastHandledAt < 350) return;
    onTrigger();
  });
}

function ensureDom() {
  if (barEl) return;

  barEl = document.createElement('div');
  barEl.id = 'dw-kbd-bar';
  barEl.className = 'dw-kbd-bar';
  barEl.setAttribute('role', 'toolbar');
  barEl.setAttribute('aria-label', 'জার্মান বিশেষ অক্ষর কিবোর্ড বার');
  barEl.setAttribute('data-wi-no-inspect', 'true');
  barEl.hidden = true;

  // Prevent background drag/click inside the bar container from blurring the active input
  barEl.addEventListener('mousedown', (e) => e.preventDefault());
  barEl.addEventListener('pointerdown', (e) => e.preventDefault());

  const inner = document.createElement('div');
  inner.className = 'dw-kbd-inner';

  const keysGroup = document.createElement('div');
  keysGroup.className = 'dw-kbd-keys';

  charBtns = LOWER_CHARS.map((ch) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.tabIndex = -1;
    btn.className = 'dw-kbd-key';
    btn.textContent = ch;
    btn.dataset.char = ch;
    bindFocusSafeTap(btn, () => {
      const target = (activeInput && activeInput.isConnected)
        ? activeInput
        : (isEligibleGermanInput(document.activeElement) ? document.activeElement : null);
      if (!target) {
        hideGermanKeyboardBar();
        return;
      }
      activeInput = target;
      insertCharIntoInput(target, btn.dataset.char || ch);
    });
    keysGroup.appendChild(btn);
    return btn;
  });

  const divider = document.createElement('span');
  divider.className = 'dw-kbd-divider';
  divider.setAttribute('aria-hidden', 'true');

  shiftBtn = document.createElement('button');
  shiftBtn.type = 'button';
  shiftBtn.tabIndex = -1;
  shiftBtn.id = 'dw-kbd-shift';
  shiftBtn.className = 'dw-kbd-shift';
  shiftBtn.innerHTML = icon('shift', 19, 'dw-kbd-shift-ic');
  bindFocusSafeTap(shiftBtn, () => {
    setUpper(!isUpper);
    audio.sfx.tap();
  });

  dismissBtn = document.createElement('button');
  dismissBtn.type = 'button';
  dismissBtn.tabIndex = -1;
  dismissBtn.id = 'dw-kbd-dismiss';
  dismissBtn.className = 'dw-kbd-dismiss';
  dismissBtn.setAttribute('aria-label', 'কিবোর্ড নামান');
  dismissBtn.innerHTML = icon('chevron-down', 18);
  bindFocusSafeTap(dismissBtn, () => {
    audio.sfx.tap();
    const target = activeInput || document.activeElement;
    if (target && typeof target.blur === 'function') target.blur();
    hideGermanKeyboardBar();
  });

  inner.appendChild(keysGroup);
  inner.appendChild(divider);
  inner.appendChild(shiftBtn);
  inner.appendChild(dismissBtn);
  barEl.appendChild(inner);
  document.body.appendChild(barEl);

  renderKeyLabels();
}

function showFor(el) {
  ensureDom();
  clearTimeout(hideTimer);
  const switchedInput = activeInput !== el;
  activeInput = el;

  if (!isVisible) {
    isVisible = true;
    setUpper(false);
    barEl.hidden = false;
    barEl.classList.add('is-open');
    document.documentElement.classList.add('dw-kbd-open');
  }

  applyViewportPosition();
  if (switchedInput) ensureInputNotCovered();
}

/** Immediately hides the floating German keyboard accessory bar and resets Shift to lowercase. */
export function hideGermanKeyboardBar() {
  clearTimeout(hideTimer);
  clearTimeout(scrollTimer);
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  activeInput = null;
  clearViewportCssVars();
  if (!isVisible) return;
  isVisible = false;
  setUpper(false);
  document.documentElement.classList.remove('dw-kbd-open');
  if (barEl) {
    barEl.classList.remove('is-open', 'has-soft-kb');
    barEl.hidden = true;
  }
}

/** Installs global focus delegation & visualViewport docking once at app boot. */
export function initGermanKeyboardBar() {
  if (initialized) return;
  initialized = true;
  ensureDom();

  document.addEventListener('focusin', (e) => {
    const target = e.target;
    if (isEligibleGermanInput(target)) {
      showFor(target);
    } else if (isVisible && !(target instanceof HTMLElement && target.closest('#dw-kbd-bar'))) {
      hideGermanKeyboardBar();
    }
  }, true);

  document.addEventListener('focusout', () => {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      const ae = document.activeElement;
      if (isEligibleGermanInput(ae)) {
        showFor(ae);
      } else {
        hideGermanKeyboardBar();
      }
    }, 120);
  }, true);

  // Guard against Enter-triggered DOM re-renders that destroy the active input without focusout
  document.addEventListener('keydown', (e) => {
    if (!isVisible) return;
    if (e.key === 'Escape') {
      if (activeInput && typeof activeInput.blur === 'function') activeInput.blur();
      hideGermanKeyboardBar();
      return;
    }
    if (e.key === 'Enter') {
      setTimeout(() => {
        if (!isVisible) return;
        const ae = document.activeElement;
        if (!activeInput || !activeInput.isConnected || !isEligibleGermanInput(ae)) {
          hideGermanKeyboardBar();
        }
      }, 60);
    }
  }, true);

  // Sync smoothly with Android soft keyboard opening/closing/resizing
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncViewportPosition);
    window.visualViewport.addEventListener('scroll', syncViewportPosition);
  }
  window.addEventListener('resize', syncViewportPosition);
}
