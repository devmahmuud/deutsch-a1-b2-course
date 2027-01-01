/**
 * Deutsch Workbook — Lazy JSON Lexicon Store & Case-Aware Dual-Index (src/core/lexicon-store.js)
 *
 * Powers O(1) instant German→Bengali word resolution from A1 through B2 (~4,500 canonical lemmas):
 *   - Lazy-loads level shards: public/lexicon/{core,a1,a2,b1,b2}.json via native fetch().json()
 *   - Maintains 4 O(1) maps: byId, exactMap, lowerMap, surfaceMap (never overwriting canonical lemmas!)
 *   - Integrates german-morphology.js: 4-tense verb indexing, Contextual Split-Verb Detector,
 *     reverse inflection resolver, and German Compound Noun Decomposer.
 */
import {
  synthesizeVerb,
  cleanFormForSpeech,
  detectSeparableVerbInClause,
  resolveRegularInflection,
  decomposeCompoundNoun,
  resolveGermanNumber
} from './german-morphology.js';

export const POS_BN_MAP = {
  verb: 'ক্রিয়া (Verb)',
  modal: 'মোডাল ক্রিয়া (Modalverb)',
  noun: 'বিশেষ্য (Nomen)',
  adj: 'বিশেষণ (Adjektiv)',
  adv: 'ক্রিয়া-বিশেষণ (Adverb)',
  pron: 'সর্বনাম (Pronomen)',
  art: 'আর্টিকেল (Artikel)',
  prep: 'অব্যয় (Präposition)',
  conj: 'সংযোজক অব্যয় (Konjunktion)',
  num: 'সংখ্যা (Zahl)',
  expr: 'অভিব্যক্তি (Ausdruck)',
  part: 'অব্যয় / পার্টিকেল'
};

const byId = new Map();       // id ("v:heißen", "n:Morgen") -> Entry
const exactMap = new Map();   // exact case ("Morgen", "morgen", "Sie", "sie") -> Entry[]
const lowerMap = new Map();   // lowercase -> Entry[]
const surfaceMap = new Map(); // lowercase inflected form -> Array<{ id, tagBn, tense? }>
const loadedShards = new Set();
const inflightShards = new Map();

function pushUnique(map, key, val, matchFn) {
  if (!key) return;
  let arr = map.get(key);
  if (!arr) {
    arr = [];
    map.set(key, arr);
  }
  if (!arr.some(matchFn)) arr.push(val);
}

function registerSurface(token, id, tagBn, tense = '') {
  const lk = String(token || '').trim().toLowerCase();
  if (!lk || lk.length < 2) return;
  pushUnique(
    surfaceMap,
    lk,
    { id, tagBn, tense },
    (x) => x.id === id && x.tense === tense
  );
}

export function getPosBnLabel(entry) {
  if (!entry) return 'জার্মান শব্দ';
  if (entry.posBn) return entry.posBn;
  if (entry.pos === 'verb' && entry.vf?.sep) return 'বিচ্ছিন্ন ক্রিয়া (Trennbares Verb)';
  return POS_BN_MAP[entry.pos] || 'জার্মান শব্দ';
}

function indexEntry(entry, shardName) {
  if (!entry || !entry.id || !entry.w) return;
  const enriched = {
    ...entry,
    lv: entry.lv || shardName.toUpperCase(),
    posBn: getPosBnLabel(entry)
  };

  // Canonical ID map (higher-priority core shard wins if same id re-encountered)
  if (!byId.has(enriched.id) || shardName === 'core') {
    byId.set(enriched.id, enriched);
  } else {
    return;
  }

  pushUnique(exactMap, enriched.w, enriched, (e) => e.id === enriched.id);
  pushUnique(lowerMap, enriched.w.toLowerCase(), enriched, (e) => e.id === enriched.id);

  // 1. Index Noun Plural into surfaceMap (e.g. Bücher -> n:Buch)
  if (enriched.pos === 'noun' && enriched.pl && !enriched.pl.startsWith('—')) {
    const plClean = String(enriched.pl)
      .replace(/^(die|der|das)\s+/i, '')
      .replace(/\s*\(.*\)$/, '')
      .trim();
    if (plClean && plClean.toLowerCase() !== enriched.w.toLowerCase()) {
      registerSurface(plClean, enriched.id, 'বহুবচন (Plural)', 'plural');
    }
  }

  // 2. Index Pronoun / Article / Determiner Case Forms into surfaceMap
  if (enriched.forms && typeof enriched.forms === 'object') {
    const caseLabels = {
      nom: 'Nominativ (কর্তা)',
      akk: 'Akkusativ (কর্মকারক)',
      dat: 'Dativ (সম্প্রদানকারক)',
      gen: 'Genitiv (সম্বন্ধকারক)',
      f: 'স্ত্রীলিঙ্গ রূপ',
      m: 'পুংলিঙ্গ রূপ',
      n: 'ক্লীবলিঙ্গ রূপ',
      pl: 'বহুবচন রূপ'
    };
    for (const [k, formVal] of Object.entries(enriched.forms)) {
      const vals = Array.isArray(formVal) ? formVal : [formVal];
      for (const fv of vals) {
        if (fv && fv.toLowerCase() !== enriched.w.toLowerCase()) {
          registerSurface(fv, enriched.id, caseLabels[k] || `${k} রূপ`, k);
        }
      }
    }
  }

  // 3. Index Verb & Modal Conjugated Forms (Präsens, Partizip II, Präteritum, Imperativ)
  if (enriched.pos === 'verb' || enriched.pos === 'modal') {
    const synth = synthesizeVerb(enriched);
    if (!synth) return;

    // Only register single-word finite forms into surfaceMap; separable finite stems are resolved via Split-Verb Detector!
    if (!synth.separable) {
      // Group pronouns sharing the same surface form (e.g., du + er/sie/es -> heißt)
      const praesGroups = new Map();
      for (const [pron, form] of Object.entries(synth.praesens)) {
        const clean = cleanFormForSpeech(form).toLowerCase();
        if (!clean || clean === enriched.w.toLowerCase()) continue;
        if (!praesGroups.has(clean)) praesGroups.set(clean, []);
        praesGroups.get(clean).push(pron);
      }
      for (const [formTok, prons] of praesGroups.entries()) {
        registerSurface(formTok, enriched.id, `${prons.join(' / ')} · Präsens`, 'praesens');
      }

      const pratGroups = new Map();
      for (const [pron, form] of Object.entries(synth.praeteritum)) {
        const clean = cleanFormForSpeech(form).toLowerCase();
        if (!clean || clean === enriched.w.toLowerCase()) continue;
        if (!pratGroups.has(clean)) pratGroups.set(clean, []);
        pratGroups.get(clean).push(pron);
      }
      for (const [formTok, prons] of pratGroups.entries()) {
        registerSurface(formTok, enriched.id, `${prons.join(' / ')} · Präteritum`, 'praeteritum');
      }

      if (synth.imperativ?.du) {
        const impTok = synth.imperativ.du.replace(/!$/, '').trim().toLowerCase();
        if (impTok && impTok !== enriched.w.toLowerCase()) {
          registerSurface(impTok, enriched.id, 'Imperativ (du)', 'imperativ');
        }
      }
    }

    // ALWAYS register Partizip II (works for BOTH regular, irregular, AND separable like aufgestanden!)
    if (synth.partizip2 && synth.partizip2.toLowerCase() !== enriched.w.toLowerCase()) {
      registerSurface(synth.partizip2, enriched.id, 'Partizip II (Perfekt)', 'perfekt');
    }
  }
}

const morphStoreApi = {
  getById(id) {
    return byId.get(id) || null;
  },
  findByLowerPos(lowerWord, pos) {
    const arr = lowerMap.get(lowerWord);
    if (!arr) return null;
    return arr.find((e) => e.pos === pos) || null;
  },
  findNounBySurface(lowerWord) {
    const hits = surfaceMap.get(lowerWord);
    if (!hits) return null;
    for (const h of hits) {
      const ent = byId.get(h.id);
      if (ent && ent.pos === 'noun') return ent;
    }
    return null;
  },
  findPartizip2(lowerWord) {
    const hits = surfaceMap.get(lowerWord);
    if (!hits) return null;
    for (const h of hits) {
      if (h.tense === 'perfekt') {
        const ent = byId.get(h.id);
        if (ent && (ent.pos === 'verb' || ent.pos === 'modal')) return ent;
      }
    }
    return null;
  },
  getBaseVerbCandidates(rawToken) {
    const lk = String(rawToken || '').trim().toLowerCase();
    if (!lk || lk.length < 2) return [];
    const cands = new Set();
    // 1. Direct infinitive verb
    const direct = byId.get('v:' + lk);
    if (direct && !direct.vf?.sep) cands.add(direct.w.toLowerCase());
    // 2. Pre-indexed conjugated verb form (stehe -> stehen, fährt -> fahren, fängt -> fangen)
    const surf = surfaceMap.get(lk);
    if (surf) {
      for (const hit of surf) {
        const ent = byId.get(hit.id);
        if (ent && ent.pos === 'verb' && !ent.vf?.sep) cands.add(ent.w.toLowerCase());
      }
    }
    // 3. Regular finite-verb suffix stripping (handles stems whose bare verb isn't standalone: wache->wachen, stelle->stellen, hole->holen, bereite->bereiten, räume->räumen)
    if (lk.endsWith('en') && lk.length >= 4) cands.add(lk);
    for (const suf of ['est', 'et', 'st', 'te', 't', 'e']) {
      if (lk.length > suf.length + 2 && lk.endsWith(suf)) {
        const stem = lk.slice(0, -suf.length);
        cands.add(stem + 'en');
        cands.add(stem + 'n');
      }
    }
    return Array.from(cands);
  }
};

function dedupEntries(list) {
  const seen = new Set();
  const out = [];
  for (const e of list) {
    if (!e || seen.has(e.id)) continue;
    seen.add(e.id);
    out.push(e);
  }
  return out;
}

export const lexiconStore = {
  /** Direct ingestion helper (used by fetch loader AND Node unit tests!) */
  ingestShard(shardJson) {
    const name = String(shardJson?.shard || 'custom').toLowerCase();
    if (loadedShards.has(name)) return;
    const entries = Array.isArray(shardJson?.entries) ? shardJson.entries : [];
    for (const entry of entries) {
      indexEntry(entry, name);
    }
    loadedShards.add(name);
  },

  /** Resets in-memory indexes (useful for isolated tests) */
  reset() {
    byId.clear();
    exactMap.clear();
    lowerMap.clear();
    surfaceMap.clear();
    loadedShards.clear();
    inflightShards.clear();
  },

  /** Lazy-loads requested JSON shards (checks inline bundle first for content:// & file:// safety) */
  async ensureLoaded(shards = ['core', 'a1', 'esati']) {
    const list = Array.isArray(shards) ? shards : [shards];
    const tasks = list.map((rawName) => {
      const name = String(rawName || '').toLowerCase();
      if (!name || loadedShards.has(name)) return Promise.resolve();
      if (inflightShards.has(name)) return inflightShards.get(name);

      // Zero-CORS fast path for bundled single-file index.html (Android Chrome content:// & file://)
      if (typeof window !== 'undefined' && window.__ESA_LEXICON_SHARDS && window.__ESA_LEXICON_SHARDS[name]) {
        this.ingestShard(window.__ESA_LEXICON_SHARDS[name]);
        return Promise.resolve();
      }

      if (typeof fetch !== 'function') return Promise.resolve();
      const fileSlug = name === 'esati' ? 'esati-a1-b2' : name;
      const url = `./assets/lexicon/${fileSlug}.json`;
      const p = fetch(url)
        .then((res) => {
          if (!res.ok) return null; // Optional future shard not authored yet
          return res.json();
        })
        .then((json) => {
          if (json) this.ingestShard(json);
        })
        .catch(() => {
          // Offline / content:// missing shard — fail gracefully without breaking loaded shards!
        })
        .finally(() => {
          inflightShards.delete(name);
        });

      inflightShards.set(name, p);
      return p;
    });
    await Promise.all(tasks);
  },

  isReady() {
    return loadedShards.has('core') || loadedShards.has('a1');
  },

  getById(id) {
    return byId.get(id) || null;
  },

  getAllEntries() {
    return Array.from(byId.values());
  },

  getStats() {
    return {
      loadedShards: Array.from(loadedShards),
      lemmaCount: byId.size,
      surfaceCount: surfaceMap.size
    };
  },

  /**
   * 6-Tier Contextual German Word Resolution Engine.
   * Returns null if not recognized, or:
   * {
   *   primary: Entry,
   *   matchedForm: { surface, tagBn, tense?, splitPair? } | null,
   *   alternates: Entry[],
   *   verbForms: Object | null
   * }
   */
  resolve(rawToken, { clause = '', isSentenceStart = false } = {}) {
    const clean = String(rawToken || '')
      .replace(/^[„“«»"'(\[]+|[.,!?;:„“«»"')\]—–]+$/g, '')
      .trim();
    if (!clean || clean.length < 2) return null;
    const lk = clean.toLowerCase();

    // Helper to package final result with synthesized verb forms
    const pack = (primary, matchedForm = null, alternates = []) => {
      if (!primary) return null;
      const alts = dedupEntries(alternates).filter((e) => e.id !== primary.id);
      const verbForms = (primary.pos === 'verb' || primary.pos === 'modal')
        ? synthesizeVerb(primary)
        : null;
      return { primary, matchedForm, alternates: alts, verbForms };
    };

    // Tier 0: Contextual Split-Verb Detector ("Ich stehe um 7 Uhr auf." -> v:aufstehen)
    if (clause) {
      const splitHit = detectSeparableVerbInClause(clean, clause, morphStoreApi);
      if (splitHit) {
        const extraAlts = [
          splitHit.baseEntry,
          ...(exactMap.get(clean) || []),
          ...(lowerMap.get(lk) || [])
        ];
        return pack(
          splitHit.entry,
          {
            surface: splitHit.matchedForm.surface,
            tappedRaw: clean,
            tagBn: splitHit.matchedForm.tagBn,
            tense: 'praesens',
            isSplitVerb: true,
            verbToken: splitHit.matchedForm.verbToken,
            prefixToken: splitHit.matchedForm.prefixToken
          },
          extraAlts
        );
      }
    }

    const exactHits = exactMap.get(clean) || [];
    const lowerHits = lowerMap.get(lk) || [];
    const surfHits = surfaceMap.get(lk) || [];
    const surfEntries = surfHits.map((h) => byId.get(h.id)).filter(Boolean);

    // Tier 1: Exact-Case Canonical Match (preserves Sie vs sie, Morgen vs morgen, Essen vs essen!)
    if (exactHits.length > 0) {
      if (!isSentenceStart) {
        return pack(exactHits[0], null, [...exactHits.slice(1), ...lowerHits, ...surfEntries]);
      }
      // At sentence start, a capitalized token like "Morgen" or "Kommst" could be lowercase adverb/verb!
      const nonNounLower = lowerHits.find((e) => e.pos !== 'noun');
      if (nonNounLower && exactHits[0].pos === 'noun' && clause) {
        // Heuristic: "Morgen gehe ich..." (followed by lowercase verb) -> favor adverb as primary, noun as alt
        const tokens = clause.match(/[A-Za-zÄÖÜäöüß]+/g) || [];
        if (tokens.length >= 2 && tokens[0].toLowerCase() === lk && /^[a-zäöüß]/.test(tokens[1])) {
          return pack(nonNounLower, null, [...exactHits, ...lowerHits, ...surfEntries]);
        }
      }
      return pack(exactHits[0], null, [...exactHits.slice(1), ...lowerHits, ...surfEntries]);
    }

    // Tier 2: Pre-Indexed Surface-Form Map (heißt -> heißen, bin -> sein, Bücher -> Buch, mich -> ich!)
    if (surfHits.length > 0) {
      // If capitalized mid-sentence, prefer noun plural over lowercase verb form when both match
      const isCapMid = !isSentenceStart && /^[A-ZÄÖÜ]/.test(clean);
      const chosenHit = isCapMid
        ? (surfHits.find((h) => byId.get(h.id)?.pos === 'noun') || surfHits[0])
        : surfHits[0];
      const primary = byId.get(chosenHit.id);
      if (primary) {
        return pack(
          primary,
          { surface: clean, tagBn: chosenHit.tagBn, tense: chosenHit.tense || '' },
          [...lowerHits, ...surfEntries]
        );
      }
    }

    // Tier 3: Case-Insensitive Canonical Match (sentence-start "Kommst", "Heute", "Wie", etc.)
    if (lowerHits.length > 0) {
      return pack(lowerHits[0], null, [...lowerHits.slice(1), ...surfEntries]);
    }

    // Tier 4: Rule-Based Morphological Suffix Resolver
    const morphHit = resolveRegularInflection(clean, morphStoreApi);
    if (morphHit) {
      return pack(morphHit.entry, { surface: clean, tagBn: morphHit.tagBn });
    }

    // Tier 4b: Compound German numbers (zweiundzwanzig -> 22, dreihundert -> 300)
    const numHit = resolveGermanNumber(clean);
    if (numHit) {
      return pack({ ...numHit, posBn: POS_BN_MAP.num }, null);
    }

    // Tier 4c: Elision cleanup (geht's -> geht -> gehen)
    if (/[’']s$/i.test(clean)) {
      const stripped = clean.replace(/[’']s$/i, '');
      const elided = this.resolve(stripped, { clause, isSentenceStart });
      if (elided) return elided;
    }

    // Tier 5: German Compound Noun Decomposer (Krankenhauszimmer -> Krankenhaus + das Zimmer)
    const compEntry = decomposeCompoundNoun(clean, morphStoreApi);
    if (compEntry) {
      return pack(
        { ...compEntry, posBn: 'যৌগিক বিশেষ্য (Kompositum)' },
        { surface: clean, tagBn: 'যৌগিক শব্দ বিশ্লেষণ' }
      );
    }

    return null;
  }
};
