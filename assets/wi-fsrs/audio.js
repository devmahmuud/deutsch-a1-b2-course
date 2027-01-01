/**
 * Deutsch Workbook — German Audio, TTS & Warm Acoustic SFX Engine (src/core/audio.js)
 * Built specifically for Android Chrome stability & Tactile Warm Editorial sound craft:
 *  - Computed onend safety timeout so Android TTS loops NEVER freeze.
 *  - Warm Wooden Marimba & Soft Bell 0-KB Web Audio synthesis (zero harsh raw beeps!).
 */
import { store } from './store.js';
import { icon } from './icons.js';

const VOICE_BANNER_KEY = 'dw_tts_voice_banner_v1';
let voices = [];
let voicesSettled = false;
let voiceBannerShown = false;
let runToken = 0;
let speaking = false;
let seqPaused = false;
let activeDone = null;
let audioCtx = null;
const stateListeners = new Set();

function notify(isSpeaking) {
  speaking = isSpeaking;
  for (const fn of stateListeners) {
    try { fn(speaking); } catch { /* ignore */ }
  }
}

function hasTTS() {
  return typeof window !== 'undefined' && !!window.speechSynthesis;
}

function refreshVoices() {
  if (!hasTTS()) {
    voicesSettled = true;
    return [];
  }
  voices = window.speechSynthesis.getVoices() || [];
  if (voices.length > 0) voicesSettled = true;
  return voices;
}

if (hasTTS()) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
  setTimeout(() => {
    refreshVoices();
    voicesSettled = true;
  }, 450);
} else {
  voicesSettled = true;
}

function isVoiceBannerDismissed() {
  try {
    return localStorage.getItem(VOICE_BANNER_KEY) === '1';
  } catch {
    return false;
  }
}

function mountMissingVoiceBanner({ force = false } = {}) {
  if (typeof document === 'undefined') return false;
  if (!force && (voiceBannerShown || isVoiceBannerDismissed())) return false;
  if (document.getElementById('dw-tts-voice-banner')) return true;

  voiceBannerShown = true;
  const el = document.createElement('aside');
  el.id = 'dw-tts-voice-banner';
  el.className = 'dw-tts-banner dw-reveal-smooth';
  el.setAttribute('role', 'status');
  el.setAttribute('data-feat', 'F08');
  el.setAttribute('data-wi-no-inspect', 'true');
  el.innerHTML = `
    <span class="dw-tts-banner-ic" aria-hidden="true">${icon('volume-x', 17)}</span>
    <div class="dw-tts-banner-txt dw-bn">
      <strong>জার্মান ভয়েস প্যাক পাওয়া যায়নি</strong>
      <span>— ফোনের <code>Android Settings → Text-to-Speech → German (Germany)</code> ইনস্টল করুন।</span>
    </div>
    <button type="button" class="dw-tts-banner-close" aria-label="বার্তাটি বন্ধ করুন">${icon('close', 16)}</button>
  `;
  el.querySelector('.dw-tts-banner-close')?.addEventListener('click', () => {
    try { localStorage.setItem(VOICE_BANNER_KEY, '1'); } catch { /* ignore */ }
    el.remove();
  });

  const host = document.getElementById('dw-main') || document.getElementById('app') || document.body;
  if (host === document.body) document.body.appendChild(el);
  else host.prepend(el);
  return true;
}

function getAC() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/** Synthesizes a warm marimba/bell note (fundamental sine + soft 2nd harmonic) */
function marimbaNote(freq, dur = 0.18, vol = 0.13, delay = 0, freqEnd = null) {
  if (!store.getProfile().sfxEnabled) return;
  const ac = getAC();
  if (!ac) return;
  const now = ac.currentTime + delay;

  const osc1 = ac.createOscillator();
  const osc2 = ac.createOscillator();
  const gain1 = ac.createGain();
  const gain2 = ac.createGain();

  osc1.type = 'sine';
  osc2.type = 'triangle';
  osc1.frequency.setValueAtTime(freq, now);
  osc2.frequency.setValueAtTime(freq * 2, now);
  if (freqEnd) {
    osc1.frequency.exponentialRampToValueAtTime(freqEnd, now + dur);
    osc2.frequency.exponentialRampToValueAtTime(freqEnd * 2, now + dur);
  }

  gain1.gain.setValueAtTime(0.0001, now);
  gain1.gain.linearRampToValueAtTime(vol, now + 0.008);
  gain1.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  gain2.gain.setValueAtTime(0.0001, now);
  gain2.gain.linearRampToValueAtTime(vol * 0.22, now + 0.006);
  gain2.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.55);

  osc1.connect(gain1); gain1.connect(ac.destination);
  osc2.connect(gain2); gain2.connect(ac.destination);

  osc1.start(now); osc2.start(now);
  osc1.stop(now + dur + 0.02); osc2.stop(now + dur + 0.02);
}

/** Synthesizes a soft filtered air/paper sweep (for card flips) */
function paperBrush(dur = 0.065, vol = 0.05) {
  if (!store.getProfile().sfxEnabled) return;
  const ac = getAC();
  if (!ac) return;
  const len = Math.max(1, Math.floor(ac.sampleRate * dur));
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);

  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1100;
  filter.Q.value = 1.4;
  const gain = ac.createGain();
  gain.gain.value = vol;

  src.connect(filter); filter.connect(gain); gain.connect(ac.destination);
  src.start();
}

function pickGermanVoice(preferredURI, preferRegion = 'de-DE') {
  const list = voices.length ? voices : refreshVoices();
  if (preferredURI) {
    const exact = list.find((v) => v.voiceURI === preferredURI);
    if (exact) return exact;
  }
  const regionMatch = list.find((v) => v.lang && v.lang.toLowerCase() === preferRegion.toLowerCase());
  if (regionMatch) return regionMatch;
  return list.find((v) => /^de(?:-|_|$)/i.test(v.lang || '')) || null;
}

export const audio = {
  isSupported() {
    return hasTTS();
  },

  isSpeaking() {
    return speaking;
  },

  getGermanVoices() {
    const list = voices.length ? voices : refreshVoices();
    return list.filter((v) => /^de(?:-|_|$)/i.test(v.lang || ''));
  },

  hasGermanVoice() {
    return this.getGermanVoices().length > 0;
  },

  showMissingVoiceBanner(opts = {}) {
    return mountMissingVoiceBanner(opts);
  },

  dismissMissingVoiceBanner() {
    try { localStorage.setItem(VOICE_BANNER_KEY, '1'); } catch { /* ignore */ }
    document.getElementById('dw-tts-voice-banner')?.remove();
  },

  onStateChange(fn) {
    stateListeners.add(fn);
    return () => stateListeners.delete(fn);
  },

  stopAll() {
    runToken++;
    seqPaused = false;
    if (activeDone) {
      const prev = activeDone;
      activeDone = null;
      prev(false);
    }
    if (hasTTS()) {
      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.resume();
      } catch { /* ignore */ }
    }
    notify(false);
  },

  pause() {
    seqPaused = true;
    if (hasTTS()) {
      try { window.speechSynthesis.pause(); } catch { /* ignore */ }
    }
  },

  resume() {
    seqPaused = false;
    if (hasTTS()) {
      try { window.speechSynthesis.resume(); } catch { /* ignore */ }
    }
  },

  speak(text, opts = {}) {
    const clean = String(text || '').trim();
    if (!clean) return Promise.resolve(false);

    const lang = opts.lang || 'de-DE';
    const isGerman = /^de/i.test(lang);

    if (!opts.keepQueue) {
      runToken++;
      if (activeDone) {
        const prev = activeDone;
        activeDone = null;
        prev(false);
      }
      if (hasTTS()) {
        try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
      }
    }
    const myToken = opts._token ?? runToken;

    // F08: If TTS is unsupported on device, show non-blocking one-time banner & preserve brief visual highlight
    if (!hasTTS()) {
      if (isGerman) mountMissingVoiceBanner();
      notify(true);
      return new Promise((resolve) => {
        let finished = false;
        const done = (ok) => {
          if (finished) return;
          finished = true;
          if (activeDone === done) activeDone = null;
          if (myToken === runToken) notify(false);
          resolve(ok && myToken === runToken);
        };
        activeDone = done;
        setTimeout(() => done(true), 420);
      });
    }

    const prof = store.getProfile();
    let esaRate = null;
    try {
      const rRaw = Number(localStorage.getItem('esa-deutsch-rate'));
      if (rRaw === 0.7 || rRaw === 1 || rRaw === 1.3) esaRate = rRaw;
      else if (localStorage.getItem('esa-deutsch-slow') === '1') esaRate = 0.7;
    } catch { /* ignore */ }
    const defaultRate = esaRate ?? (prof.ttsRate ?? 1.0);
    const rate = Math.max(0.7, Math.min(1.3, Number(opts.rate ?? defaultRate)));
    const pitch = Math.max(0.6, Math.min(1.4, Number(opts.pitch ?? prof.ttsPitch ?? 1.0)));

    return new Promise((resolve) => {
      if (myToken !== runToken) return resolve(false);

      const u = new SpeechSynthesisUtterance(clean);
      u.lang = lang;
      u.rate = rate;
      u.pitch = pitch;

      if (isGerman) {
        const v = pickGermanVoice(opts.voiceURI ?? prof.ttsVoiceURI, lang);
        if (v) {
          u.voice = v;
        } else if (voicesSettled) {
          mountMissingVoiceBanner();
        }
      }

      let finished = false;
      const timeoutMs = Math.max(2400, Math.round((clean.length * 165) / rate));
      let guardId = null;

      const done = (ok) => {
        if (finished) return;
        finished = true;
        clearTimeout(guardId);
        if (activeDone === done) activeDone = null;
        if (myToken === runToken) notify(false);
        resolve(ok && myToken === runToken);
      };
      activeDone = done;

      u.onstart = () => { if (myToken === runToken) notify(true); };
      u.onend = () => done(true);
      u.onerror = () => {
        if (isGerman && !this.hasGermanVoice()) mountMissingVoiceBanner();
        done(false);
      };

      guardId = setTimeout(() => done(true), timeoutMs);
      notify(true);

      // Tiny 35ms settle prevents Android Chrome speechSynthesis.cancel() from interrupting the new utterance!
      setTimeout(() => {
        if (finished || myToken !== runToken) return;
        try {
          window.speechSynthesis.speak(u);
        } catch {
          if (isGerman) mountMissingVoiceBanner();
          done(false);
        }
      }, opts.keepQueue ? 0 : 35);
    });
  },

  async speakSequence(items, opts = {}) {
    this.stopAll();
    const myToken = runToken;

    for (let i = 0; i < items.length; i++) {
      if (myToken !== runToken) return false;
      const item = typeof items[i] === 'string' ? { text: items[i] } : items[i];
      opts.onStep?.(i, item);
      item.onItem?.(i);

      if (item.text) {
        const ok = await this.speak(item.text, {
          ...opts,
          ...item,
          keepQueue: true,
          _token: myToken
        });
        if (!ok || myToken !== runToken) return false;
      }

      const gap = item.pauseMs ?? opts.pauseMs ?? 0;
      if (gap > 0) {
        let rem = gap;
        while (rem > 0 && myToken === runToken) {
          await new Promise((r) => setTimeout(r, 80));
          if (!seqPaused && !document.hidden) rem -= 80;
        }
      }
    }
    return myToken === runToken;
  },

  /* ---------- Warm Wooden Marimba & Soft Bell 0-KB Acoustic SFX ---------- */
  sfx: {
    tap()   { marimbaNote(640, 0.032, 0.06, 0, 420); },
    flip()  { paperBrush(0.065, 0.05); },
    ok()    { marimbaNote(523.25, 0.14, 0.12, 0); marimbaNote(659.25, 0.22, 0.13, 0.085); },
    bad()   { marimbaNote(240, 0.10, 0.08, 0, 210); marimbaNote(195, 0.14, 0.08, 0.09, 175); },
    level() { [523.25, 659.25, 783.99, 1174.66].forEach((f, i) => marimbaNote(f, 0.24, 0.11, i * 0.075)); },
    gong()  { marimbaNote(523.25, 0.78, 0.15, 0); marimbaNote(783.99, 0.68, 0.08, 0.02); }
  }
};

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  });
}
