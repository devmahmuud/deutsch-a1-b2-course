/**
 * ESATI BD Deutsch A1–B2 — Private GitHub Gist Zero-Data-Loss Cloud Sync Engine
 * (assets/wi-fsrs/github-sync.js)
 *
 * Syncs ALL Anki FSRS-5 cards, delete tombstones, review history, controllable 4-button
 * time settings, and A1–B2 course progress privately to a Secret GitHub Gist (`public: false`)
 * owned by the user's GitHub ID — ZERO Cloudflare, ZERO Supabase, ZERO hardcoded secrets!
 */
import { store } from './store.js';
import { fsrs } from './fsrs.js';
import { ui, esc } from './ui.js';
import { icon } from './icons.js';
import { audio } from './audio.js';
import { mergeSyncPayloads } from './sync-merge.js';

const AUTH_STORAGE_KEY = 'esa_gh_sync_auth_v1';
const GIST_FILENAME = 'deutsch-a1-b2-sync.json';
const GIST_DESCRIPTION = 'ESATI BD Deutsch A1-B2 — Anki FSRS & Progress Cloud Sync (Private)';
const TOKEN_CREATE_URL = 'https://github.com/settings/tokens/new?scopes=gist&description=Deutsch-A1-B2-Anki-FSRS-Sync';
const COURSE_STORAGE_KEYS = [
  'esa-deutsch-a1-bn-v1',
  'esa-deutsch-a2-v1',
  'esa-deutsch-b1-v1',
  'esa-deutsch-b2-v1'
];

const listeners = new Set();
let initialized = false;
let applyingRemote = false;
let syncInFlight = null;
let debounceTimer = null;
let lastPullAt = 0;

let auth = loadAuth();
let syncState = {
  connected: Boolean(auth?.token && auth?.user?.login),
  user: auth?.user || null,
  gistId: auth?.gistId || '',
  gistUrl: auth?.gistUrl || '',
  status: Boolean(auth?.token) ? 'idle' : 'disconnected', // 'disconnected' | 'idle' | 'syncing' | 'synced' | 'offline' | 'error'
  lastSyncedAt: Number(store.getState()?.cloudMeta?.lastSyncedAt) || 0,
  revision: Number(store.getState()?.cloudMeta?.revision) || 0,
  pendingChanges: Boolean(store.getState()?.cloudMeta?.pendingChanges),
  errorMsg: ''
};

function loadAuth() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (p && typeof p.token === 'string' && p.token.trim().length >= 10) return p;
    return null;
  } catch {
    return null;
  }
}

function saveAuth(next) {
  auth = next || null;
  try {
    if (auth) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
    else localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch { /* ignore content:// storage restriction */ }
}

function emit() {
  const snap = githubSync.getState();
  for (const fn of listeners) {
    try { fn(snap); } catch { /* ignore */ }
  }
}

function isOnline() {
  return typeof navigator === 'undefined' ? true : navigator.onLine !== false;
}

function getDeviceLabel() {
  try {
    const ua = navigator.userAgent || '';
    if (/Android/i.test(ua)) return 'Android Phone';
    if (/iPhone|iPad/i.test(ua)) return 'iOS Device';
    return 'Desktop Browser';
  } catch {
    return 'Web Device';
  }
}

function readAllCourseProgress() {
  const out = {};
  for (const k of COURSE_STORAGE_KEYS) {
    try {
      const raw = localStorage.getItem(k);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          out[k] = {
            seen: parsed.seen || {},
            best: parsed.best || {},
            steps: parsed.steps || {},
            exam: typeof parsed.exam === 'number' ? parsed.exam : null
          };
        }
      }
    } catch { /* ignore */ }
  }
  return out;
}

function writeAllCourseProgress(mergedMap) {
  if (!mergedMap || typeof mergedMap !== 'object') return;
  for (const k of COURSE_STORAGE_KEYS) {
    if (!mergedMap[k]) continue;
    try {
      const existingRaw = localStorage.getItem(k);
      const existing = existingRaw ? JSON.parse(existingRaw) : {};
      const next = { ...existing, ...mergedMap[k] };
      localStorage.setItem(k, JSON.stringify(next));
    } catch { /* ignore */ }
  }
  try {
    window.dispatchEvent(new CustomEvent('esa:course-progress-synced', { detail: mergedMap }));
  } catch { /* ignore */ }
}

async function ghFetch(url, token, opts = {}) {
  const headers = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': '2022-11-28',
    ...(opts.headers || {})
  };
  if (opts.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  const resp = await fetch(url, {
    ...opts,
    headers,
    cache: 'no-store'
  });
  let data = null;
  const ct = resp.headers.get('content-type') || '';
  if (ct.includes('application/json')) {
    data = await resp.json().catch(() => null);
  }
  return { ok: resp.ok, status: resp.status, data };
}

async function findExistingSyncGist(token) {
  // Check cached gistId first if we have one
  if (auth?.gistId) {
    const check = await ghFetch(`https://api.github.com/gists/${encodeURIComponent(auth.gistId)}`, token);
    if (check.ok && check.data?.id && check.data?.files?.[GIST_FILENAME]) {
      return check.data;
    }
  }

  // Otherwise scan the user's gists (newest 100) to auto-discover existing private sync gist on any new phone!
  const list = await ghFetch('https://api.github.com/gists?per_page=100', token);
  if (!list.ok || !Array.isArray(list.data)) return null;
  const match = list.data.find((g) => g?.files && Boolean(g.files[GIST_FILENAME]));
  if (!match) return null;

  // Fetch full gist object so we get `content`
  const full = await ghFetch(`https://api.github.com/gists/${encodeURIComponent(match.id)}`, token);
  return full.ok ? full.data : null;
}

async function parseRemotePayloadFromGist(gistObj, token) {
  const file = gistObj?.files?.[GIST_FILENAME];
  if (!file) return null;
  let text = file.content || '';
  if (file.truncated && file.raw_url) {
    const r = await fetch(file.raw_url, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store'
    });
    if (r.ok) text = await r.text();
  }
  if (!text || !text.trim()) return null;
  try {
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

async function collectLocalSnapshot() {
  const st = store.getState();
  let cards = await store.idbGetAllFsrsCards();
  let revlog = await store.idbGetAllFsrsRevlog();
  // Fallback to live in-memory FSRS cards if IDB is unavailable (e.g., restricted origin)
  if (!cards.length && fsrs.getAllCards().length > 0) {
    try {
      const fbRaw = localStorage.getItem('esa_v2_fsrs_fallback');
      if (fbRaw) {
        const fb = JSON.parse(fbRaw);
        if (Array.isArray(fb) && fb.length) cards = fb;
      }
    } catch { /* ignore */ }
  }
  if (!revlog.length) {
    try {
      const rfb = localStorage.getItem('esa_v2_fsrs_revlog_fallback');
      if (rfb) {
        const arr = JSON.parse(rfb);
        if (Array.isArray(arr) && arr.length) revlog = arr;
      }
    } catch { /* ignore */ }
  }
  return {
    schemaVersion: 2,
    platform: 'ESATI BD Deutsch A1-B2',
    state: st,
    cards,
    tombstones: st.cloudMeta?.deletedCards || {},
    revlog,
    courseProgress: readAllCourseProgress(),
    updatedAt: Number(st.cloudMeta?.localUpdatedAt) || Date.now(),
    deviceLabel: getDeviceLabel()
  };
}

function markLocalDirty() {
  if (applyingRemote) return;
  const st = store.getState();
  if (!st.cloudMeta || typeof st.cloudMeta !== 'object') {
    st.cloudMeta = { deletedCards: {}, lastSyncedAt: 0, revision: 0, localUpdatedAt: Date.now(), pendingChanges: true };
  } else {
    st.cloudMeta.localUpdatedAt = Date.now();
    st.cloudMeta.pendingChanges = true;
  }
  syncState.pendingChanges = true;

  if (!syncState.connected) return;
  emit();

  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    if (isOnline() && syncState.connected) {
      githubSync.syncNow({ silent: true }).catch(() => {});
    }
  }, 4200);
}

function formatSyncTimeBn(ts) {
  if (!ts) return 'এখনো সিঙ্ক হয়নি';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'এইমাত্র সিঙ্ক হয়েছে';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} মি. আগে`;
  try {
    return new Date(ts).toLocaleString('bn-BD', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' });
  } catch {
    return new Date(ts).toLocaleTimeString();
  }
}

export const githubSync = {
  getState() {
    return { ...syncState };
  },

  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  init() {
    if (initialized) return;
    initialized = true;

    store.subscribe(() => markLocalDirty());
    fsrs.subscribe(() => markLocalDirty());

    if (typeof window !== 'undefined') {
      window.addEventListener('esa:course-progress-saved', () => markLocalDirty());
      window.addEventListener('online', () => {
        if (syncState.connected) {
          this.syncNow({ silent: true }).catch(() => {});
        }
      });
      window.addEventListener('offline', () => {
        if (syncState.connected) {
          syncState.status = 'offline';
          emit();
        }
      });
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && syncState.connected && isOnline() && Date.now() - lastPullAt > 90000) {
          this.syncNow({ silent: true }).catch(() => {});
        }
      });
    }

    if (syncState.connected && isOnline()) {
      setTimeout(() => {
        this.syncNow({ silent: true }).catch(() => {});
      }, 1200);
    } else if (syncState.connected && !isOnline()) {
      syncState.status = 'offline';
      emit();
    }
  },

  /** Connects using a GitHub Personal Access Token (gist scope), verifies user ID, and runs first zero-data-loss merge! */
  async connectWithToken(rawToken) {
    const token = String(rawToken || '').trim();
    if (!token || token.length < 10) {
      throw new Error('সঠিক GitHub Token দিন (কমপক্ষে ১০ অক্ষর)।');
    }
    if (!isOnline()) {
      throw new Error('কানেক্ট করতে ইন্টারনেট সংযোগ চালু থাকতে হবে।');
    }

    syncState.status = 'syncing';
    syncState.errorMsg = '';
    emit();

    const userRes = await ghFetch('https://api.github.com/user', token);
    if (!userRes.ok || !userRes.data?.login) {
      syncState.status = 'error';
      syncState.errorMsg = userRes.status === 401
        ? 'টোকেনটি সঠিক নয় বা মেয়াদ শেষ হয়েছে।'
        : 'GitHub অ্যাকাউন্ট যাচাই করা যায়নি।';
      emit();
      throw new Error(syncState.errorMsg);
    }

    const user = {
      id: userRes.data.id,
      login: userRes.data.login,
      name: userRes.data.name || userRes.data.login,
      avatar: userRes.data.avatar_url || ''
    };

    saveAuth({
      token,
      user,
      gistId: auth?.user?.login === user.login ? (auth.gistId || '') : '',
      gistUrl: auth?.user?.login === user.login ? (auth.gistUrl || '') : ''
    });

    syncState.connected = true;
    syncState.user = user;
    syncState.gistId = auth.gistId;
    syncState.gistUrl = auth.gistUrl;
    emit();

    const result = await this.syncNow({ silent: true, forcePush: true });
    if (!result.ok) {
      throw new Error(result.error || 'Private Gist তৈরি বা সিঙ্ক করতে সমস্যা হয়েছে। টোকেনে `gist` পারমিশন আছে কি না দেখুন।');
    }
    return { user, gistId: syncState.gistId, cardsCount: result.cardsCount };
  },

  /** Full pull -> Zero-Data-Loss Smart Merge -> local apply -> Private Gist push */
  async syncNow({ silent = false, forcePush = false } = {}) {
    if (!auth?.token || !syncState.connected) {
      return { ok: false, error: 'GitHub কানেক্ট করা নেই।' };
    }
    if (!isOnline()) {
      syncState.status = 'offline';
      emit();
      return { ok: false, error: 'আপনি এখন অফলাইনে আছেন। অনলাইনে এলে অটো সিঙ্ক হবে।' };
    }
    if (syncInFlight) return syncInFlight;

    syncInFlight = (async () => {
      syncState.status = 'syncing';
      syncState.errorMsg = '';
      emit();

      try {
        await fsrs.init();
        const local = await collectLocalSnapshot();
        const remoteGist = await findExistingSyncGist(auth.token);
        const remotePayload = remoteGist ? await parseRemotePayloadFromGist(remoteGist, auth.token) : null;

        const merged = mergeSyncPayloads(local, remotePayload, auth.user);
        const now = Date.now();
        const nextRev = Math.max(Number(local.state?.cloudMeta?.revision) || 0, Number(remotePayload?.revision) || 0) + 1;

        merged.state.cloudMeta = {
          ...(merged.state.cloudMeta || {}),
          deletedCards: merged.tombstones,
          lastSyncedAt: now,
          revision: nextRev,
          localUpdatedAt: Math.max(Number(merged.state.cloudMeta?.localUpdatedAt) || 0, now),
          pendingChanges: false
        };

        // Apply merged data locally without re-triggering dirty debounce
        applyingRemote = true;
        try {
          await store.applyMergedSnapshot({
            state: merged.state,
            cards: merged.cards,
            revlog: merged.revlog
          });
          // Also keep localStorage fallbacks updated for content:// / restricted browsers
          try {
            localStorage.setItem('esa_v2_fsrs_fallback', JSON.stringify(merged.cards));
            const recentLog = merged.revlog.length > 500 ? merged.revlog.slice(-500) : merged.revlog;
            localStorage.setItem('esa_v2_fsrs_revlog_fallback', JSON.stringify(recentLog));
          } catch { /* ignore */ }

          writeAllCourseProgress(merged.courseProgress);
          await fsrs.reloadFromStorage();
        } finally {
          applyingRemote = false;
        }

        // Push merged payload to Private GitHub Gist (`public: false`)
        const payloadToPush = {
          schemaVersion: 2,
          platform: 'ESATI BD Deutsch A1-B2',
          revision: nextRev,
          updatedAt: now,
          deviceLabel: getDeviceLabel(),
          githubUser: auth.user.login,
          state: merged.state,
          cards: merged.cards,
          tombstones: merged.tombstones,
          revlog: merged.revlog.slice(-2500),
          courseProgress: merged.courseProgress
        };

        const body = JSON.stringify({
          description: GIST_DESCRIPTION,
          public: false,
          files: {
            [GIST_FILENAME]: {
              content: JSON.stringify(payloadToPush)
            }
          }
        });

        let savedGist = null;
        if (remoteGist?.id) {
          const patchRes = await ghFetch(`https://api.github.com/gists/${encodeURIComponent(remoteGist.id)}`, auth.token, {
            method: 'PATCH',
            body
          });
          if (!patchRes.ok) {
            throw new Error(patchRes.status === 401 || patchRes.status === 403
              ? 'GitHub টোকেনে `gist` পারমিশন নেই অথবা মেয়াদ শেষ হয়েছে।'
              : `GitHub Gist আপডেট ব্যর্থ (HTTP ${patchRes.status})`);
          }
          savedGist = patchRes.data;
        } else if (forcePush || merged.cards.length > 0 || Object.keys(merged.courseProgress).length > 0 || !remoteGist) {
          const createRes = await ghFetch('https://api.github.com/gists', auth.token, {
            method: 'POST',
            body
          });
          if (!createRes.ok) {
            throw new Error(createRes.status === 401 || createRes.status === 403
              ? 'GitHub টোকেনে `gist` পারমিশন নেই! নতুন টোকেন বানানোর সময় `gist` টিক দিন।'
              : `Private Gist তৈরি ব্যর্থ (HTTP ${createRes.status})`);
          }
          savedGist = createRes.data;
        }

        if (savedGist?.id) {
          saveAuth({
            ...auth,
            gistId: savedGist.id,
            gistUrl: savedGist.html_url || `https://gist.github.com/${auth.user.login}/${savedGist.id}`
          });
          syncState.gistId = auth.gistId;
          syncState.gistUrl = auth.gistUrl;
        }

        lastPullAt = now;
        syncState.status = 'synced';
        syncState.lastSyncedAt = now;
        syncState.revision = nextRev;
        syncState.pendingChanges = false;
        syncState.errorMsg = '';
        emit();

        if (!silent) {
          ui.toast(`GitHub ক্লাউড সিঙ্ক সম্পন্ন! (${merged.cards.length}টি Anki কার্ড সুরক্ষিত)`, 'success', 2400);
        }
        return { ok: true, cardsCount: merged.cards.length, revision: nextRev };
      } catch (err) {
        syncState.status = isOnline() ? 'error' : 'offline';
        syncState.errorMsg = err?.message || 'সিঙ্ক করা যায়নি।';
        emit();
        if (!silent) {
          ui.toast(syncState.errorMsg, 'error', 3200);
        }
        return { ok: false, error: syncState.errorMsg };
      } finally {
        syncInFlight = null;
      }
    })();

    return syncInFlight;
  },

  disconnect() {
    clearTimeout(debounceTimer);
    saveAuth(null);
    syncState = {
      connected: false,
      user: null,
      gistId: '',
      gistUrl: '',
      status: 'disconnected',
      lastSyncedAt: 0,
      revision: 0,
      pendingChanges: false,
      errorMsg: ''
    };
    emit();
    ui.toast('এই ডিভাইস থেকে GitHub সিঙ্ক বিচ্ছিন্ন করা হয়েছে (আপনার Gist ডেটা সুরক্ষিত আছে)', 'info', 2600);
  },

  /** Opens the native bottom-sheet modal to connect, view status, sync now, or disconnect */
  openSyncModal() {
    const renderBody = () => {
      const st = this.getState();
      const wrap = document.createElement('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.gap = '12px';

      if (st.connected && st.user) {
        const cardCount = fsrs.getAllCards().length;
        const statusLabel = st.status === 'syncing'
          ? 'সিঙ্ক হচ্ছে…'
          : st.status === 'offline'
            ? 'অফলাইন (অনলাইনে এলে অটো সিঙ্ক)'
            : st.status === 'error'
              ? `ত্রুটি: ${st.errorMsg}`
              : st.pendingChanges
                ? 'অটো-সিঙ্ক অপেক্ষমাণ…'
                : 'সব ডেটা সুরক্ষিত ও সিঙ্কড ✓';

        wrap.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;background:var(--bg-elevated);border:1px solid var(--border-subtle)">
            ${st.user.avatar ? `<img src="${esc(st.user.avatar)}" alt="" width="44" height="44" style="border-radius:50%;border:2px solid var(--brand-primary);flex:none" />` : `<div class="dw-app-ic">${icon('cloud', 22)}</div>`}
            <div style="min-width:0;flex:1">
              <div style="font-weight:800;font-size:1rem;color:var(--text-primary)">${esc(st.user.name)}</div>
              <div style="font-size:0.82rem;color:var(--text-secondary)">@${esc(st.user.login)} · Private GitHub Gist</div>
              <div class="dw-bn" style="font-size:0.78rem;margin-top:2px;color:${st.status === 'error' ? 'var(--state-error)' : 'var(--state-success)'};font-weight:700">${esc(statusLabel)}</div>
            </div>
          </div>

          <div class="dw-stat-grid" style="grid-template-columns:repeat(2,1fr)">
            <div class="dw-stat-box">
              <strong class="dw-num">${cardCount}</strong>
              <span class="dw-bn">মোট Anki কার্ড</span>
            </div>
            <div class="dw-stat-box">
              <strong class="dw-bn" style="font-size:0.88rem">${esc(formatSyncTimeBn(st.lastSyncedAt))}</strong>
              <span class="dw-bn">সর্বশেষ সিঙ্ক</span>
            </div>
          </div>

          <p class="dw-bn" style="margin:0;font-size:0.78rem;color:var(--text-secondary)">
            আপনার সব Anki FSRS-5 কার্ড, কাস্টম ৪-বাটন সময়, রিভিউ হিস্ট্রি ও A1–B2 কোর্স প্রোগ্রেস আপনার GitHub আইডির প্রাইভেট Gist-এ অটোমেটিক জিরো-ডেটা-লস মার্জ হয়ে সংরক্ষিত থাকে।
          </p>

          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="dw-btn dw-btn-primary" id="dw-gh-sync-now" style="flex:1;min-height:42px" ${st.status === 'syncing' ? 'disabled' : ''}>
              ${icon('repeat', 15)}<span>${st.status === 'syncing' ? 'সিঙ্ক হচ্ছে…' : 'এখনই সিঙ্ক করুন'}</span>
            </button>
            ${st.gistUrl ? `<a class="dw-btn dw-btn-secondary" href="${esc(st.gistUrl)}" target="_blank" rel="noopener" style="min-height:42px;text-decoration:none">${icon('external-link', 15)}<span>Gist দেখুন</span></a>` : ''}
          </div>
          <button type="button" class="dw-btn dw-btn-ghost dw-btn-full" id="dw-gh-disconnect" style="min-height:38px;color:var(--state-error);font-size:0.8rem">
            ${icon('unlock', 14)}<span>এই ডিভাইস থেকে বিচ্ছিন্ন করুন</span>
          </button>
        `;

        wrap.querySelector('#dw-gh-sync-now')?.addEventListener('click', async () => {
          audio.sfx.tap();
          await this.syncNow({ silent: false, forcePush: true });
          this.openSyncModal();
        });
        wrap.querySelector('#dw-gh-disconnect')?.addEventListener('click', async () => {
          const ok = await ui.confirmSheet({
            title: 'GitHub সিঙ্ক বিচ্ছিন্ন করবেন?',
            message: 'শুধু এই ব্রাউজার থেকে লগআউট হবে। আপনার Private GitHub Gist-এ থাকা সব Anki কার্ড ও প্রোগ্রেস সম্পূর্ণ সুরক্ষিত থাকবে।',
            confirmLabel: 'বিচ্ছিন্ন করুন',
            cancelLabel: 'বাতিল',
            danger: true
          });
          if (ok) {
            this.disconnect();
            this.openSyncModal();
          }
        });
      } else {
        wrap.innerHTML = `
          <div style="padding:12px;border-radius:14px;background:var(--bg-elevated);border:1px solid var(--border-subtle)">
            <div class="dw-bn" style="font-weight:800;font-size:0.9rem;color:var(--text-primary);margin-bottom:4px">আপনার GitHub আইডি দিয়ে চিরস্থায়ী অফলাইন+ক্লাউড সিঙ্ক</div>
            <p class="dw-bn" style="margin:0;font-size:0.8rem;color:var(--text-secondary)">
              কোনো Cloudflare বা Supabase ছাড়াই আপনার সব <b>Anki FSRS কার্ড</b>, কাস্টম সময় ও <b>A1–B2 প্রোগ্রেস</b> আপনার নিজস্ব <b>Private GitHub Gist</b>-এ অটো সেভ ও যেকোনো ফোনে সিঙ্ক থাকবে।
            </p>
          </div>

          <ol class="dw-bn" style="margin:0;padding-left:20px;font-size:0.8rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:6px">
            <li>নিচের <b>GitHub Token তৈরি করুন</b> বাটনে চাপুন (শুধু <code>gist</code> টিক দেওয়া থাকবে — একদম নিরাপদ)।</li>
            <li><b>Generate token</b> চেপে কোডটি কপি করে নিচের বক্সে পেস্ট করুন।</li>
            <li>অন্য ফোন/ব্রাউজারে একই টোকেন দিলেই আপনার সব কার্ড ও প্রোগ্রেস অটোমেটিক চলে আসবে!</li>
          </ol>

          <a class="dw-btn dw-btn-secondary dw-btn-full" href="${TOKEN_CREATE_URL}" target="_blank" rel="noopener" style="min-height:42px;text-decoration:none">
            ${icon('external-link', 15)}<span>১. GitHub Token তৈরি করুন (gist-only)</span>
          </a>

          <div class="dw-field" style="margin:0">
            <label for="dw-gh-token-inp" class="dw-bn" style="font-size:0.8rem;font-weight:700;color:var(--text-secondary)">২. আপনার GitHub Personal Access Token পেস্ট করুন</label>
            <input type="password" id="dw-gh-token-inp" class="dw-input" data-no-umlaut-bar="true" autocomplete="off" spellcheck="false" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" />
          </div>

          <div id="dw-gh-err" class="dw-bn" style="font-size:0.78rem;color:var(--state-error);font-weight:700;display:none"></div>

          <button type="button" class="dw-btn dw-btn-primary dw-btn-full" id="dw-gh-connect-btn" style="min-height:44px">
            ${icon('cloud', 16)}<span>কানেক্ট ও সিঙ্ক করুন</span>
          </button>
        `;

        const inp = wrap.querySelector('#dw-gh-token-inp');
        const btn = wrap.querySelector('#dw-gh-connect-btn');
        const errEl = wrap.querySelector('#dw-gh-err');

        const doConnect = async () => {
          const val = (inp?.value || '').trim();
          if (!val) {
            errEl.textContent = 'অনুগ্রহ করে GitHub Token পেস্ট করুন।';
            errEl.style.display = 'block';
            return;
          }
          errEl.style.display = 'none';
          btn.disabled = true;
          btn.innerHTML = `${icon('repeat', 15)}<span>যাচাই ও সিঙ্ক হচ্ছে…</span>`;
          try {
            const res = await this.connectWithToken(val);
            audio.sfx.ok();
            ui.toast(`@${res.user.login} কানেক্টেড! (${res.cardsCount}টি Anki কার্ড সিঙ্কড)`, 'success', 2800);
            this.openSyncModal();
          } catch (e) {
            btn.disabled = false;
            btn.innerHTML = `${icon('cloud', 16)}<span>কানেক্ট ও সিঙ্ক করুন</span>`;
            errEl.textContent = e?.message || 'কানেক্ট করা যায়নি।';
            errEl.style.display = 'block';
          }
        };

        btn?.addEventListener('click', () => { audio.sfx.tap(); doConnect(); });
        inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doConnect(); } });
      }
      return wrap;
    };

    ui.modal({
      title: 'GitHub ক্লাউড সিঙ্ক (Private Gist)',
      content: renderBody(),
      dismissible: true
    });
  }
};
