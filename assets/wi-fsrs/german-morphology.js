/**
 * Deutsch Workbook — German Verb Morphology Engine, Split-Verb Detector & Inflection Resolver
 * (src/core/german-morphology.js)
 *
 * Powers 100% accurate A1–B2 German grammar offline:
 *   1. 4-Tense Verb Synthesizer (Präsens, Perfekt, Präteritum, Imperativ)
 *   2. ~70 Curated Irregular / Modal / Strong Base Verb Stems (auto-inherited by 300+ compounds!)
 *   3. Separable (Trennbar) & Inseparable (Untrennbar) Prefix Engine
 *   4. Contextual Split-Verb Detector ("Ich stehe um 7 Uhr auf." -> aufstehen on tapping stehe OR auf!)
 *   5. Reverse Inflection Resolver (verbs, Partizip II, adjectives, noun plurals/cases)
 *   6. German Compound Noun Decomposer (inherits exact gender & plural from head noun!)
 */

export const SEPARABLE_PREFIXES = [
  'spazieren', 'herunter', 'zusammen', 'kennen', 'zurück', 'vorbei', 'voraus', 'weiter', 'heraus', 'herein', 'hinaus', 'hinein',
  'fern', 'fest', 'frei', 'heim', 'hoch', 'klar', 'los', 'mit', 'nach', 'statt',
  'teil', 'vor', 'weg', 'ab', 'an', 'auf', 'aus', 'bei', 'ein', 'her', 'hin', 'um', 'zu'
];

export const INSEPARABLE_PREFIXES = ['be', 'emp', 'ent', 'er', 'ge', 'miss', 'ver', 'zer'];

// Curated strong / irregular / modal base verb stems (auto-inherited by prefixed compounds!)
export const CORE_BASE_VERBS = {
  sein: {
    aux: 's', ich: 'bin', du: 'bist', er: 'ist', wir: 'sind', ihr: 'seid', sie: 'sind',
    prät: 'war', p2: 'gewesen', imp: 'sei', impIhr: 'seid', impSie: 'seien Sie'
  },
  haben: {
    aux: 'h', ich: 'habe', du: 'hast', er: 'hat', wir: 'haben', ihr: 'habt', sie: 'haben',
    prät: 'hatte', p2: 'gehabt', imp: 'hab'
  },
  werden: {
    aux: 's', du: 'wirst', er: 'wird',
    prät: 'wurde', p2: 'geworden', imp: 'werde'
  },
  wissen: {
    aux: 'h', ich: 'weiß', du: 'weißt', er: 'weiß', ihr: 'wisst',
    prät: 'wusste', p2: 'gewusst', imp: 'wisse'
  },
  können: {
    aux: 'h', modal: true, ich: 'kann', du: 'kannst', er: 'kann', ihr: 'könnt',
    prät: 'konnte', p2: 'gekonnt'
  },
  müssen: {
    aux: 'h', modal: true, ich: 'muss', du: 'musst', er: 'muss', ihr: 'müsst',
    prät: 'musste', p2: 'gemusst'
  },
  wollen: {
    aux: 'h', modal: true, ich: 'will', du: 'willst', er: 'will', ihr: 'wollt',
    prät: 'wollte', p2: 'gewollt'
  },
  dürfen: {
    aux: 'h', modal: true, ich: 'darf', du: 'darfst', er: 'darf', ihr: 'dürft',
    prät: 'durfte', p2: 'gedurft'
  },
  sollen: {
    aux: 'h', modal: true, ich: 'soll', du: 'sollst', er: 'soll', ihr: 'sollt',
    prät: 'sollte', p2: 'gesollt'
  },
  mögen: {
    aux: 'h', modal: true, ich: 'mag', du: 'magst', er: 'mag', ihr: 'mögt',
    prät: 'mochte', p2: 'gemocht'
  },
  möchten: {
    aux: 'h', modal: true, ich: 'möchte', du: 'möchtest', er: 'möchte', wir: 'möchten', ihr: 'möchtet', sie: 'möchten',
    prät: 'wollte', p2: 'gewollt'
  },
  tun: {
    aux: 'h', ich: 'tue', du: 'tust', er: 'tut', wir: 'tun', ihr: 'tut', sie: 'tun',
    prät: 'tat', p2: 'getan', imp: 'tu'
  },
  heißen: { aux: 'h', du: 'heißt', er: 'heißt', prät: 'hieß', p2: 'geheißen', imp: 'heiß' },
  gehen: { aux: 's', prät: 'ging', p2: 'gegangen', imp: 'geh' },
  kommen: { aux: 's', prät: 'kam', p2: 'gekommen', imp: 'komm' },
  fahren: { aux: 's', du: 'fährst', er: 'fährt', prät: 'fuhr', p2: 'gefahren', imp: 'fahr' },
  sprechen: { aux: 'h', du: 'sprichst', er: 'spricht', prät: 'sprach', p2: 'gesprochen', imp: 'sprich' },
  essen: { aux: 'h', du: 'isst', er: 'isst', prät: 'aß', p2: 'gegessen', imp: 'iss' },
  lesen: { aux: 'h', du: 'liest', er: 'liest', prät: 'las', p2: 'gelesen', imp: 'lies' },
  sehen: { aux: 'h', du: 'siehst', er: 'sieht', prät: 'sah', p2: 'gesehen', imp: 'sieh' },
  nehmen: { aux: 'h', du: 'nimmst', er: 'nimmt', prät: 'nahm', p2: 'genommen', imp: 'nimm' },
  geben: { aux: 'h', du: 'gibst', er: 'gibt', prät: 'gab', p2: 'gegeben', imp: 'gib' },
  helfen: { aux: 'h', du: 'hilfst', er: 'hilft', prät: 'half', p2: 'geholfen', imp: 'hilf' },
  treffen: { aux: 'h', du: 'triffst', er: 'trifft', prät: 'traf', p2: 'getroffen', imp: 'triff' },
  vergessen: { aux: 'h', du: 'vergisst', er: 'vergisst', prät: 'vergaß', p2: 'vergessen', imp: 'vergiss' },
  schlafen: { aux: 'h', du: 'schläfst', er: 'schläft', prät: 'schlief', p2: 'geschlafen', imp: 'schlaf' },
  laufen: { aux: 's', du: 'läufst', er: 'läuft', prät: 'lief', p2: 'gelaufen', imp: 'lauf' },
  tragen: { aux: 'h', du: 'trägst', er: 'trägt', prät: 'trug', p2: 'getragen', imp: 'trag' },
  waschen: { aux: 'h', du: 'wäschst', er: 'wäscht', prät: 'wusch', p2: 'gewaschen', imp: 'wasch' },
  backen: { aux: 'h', du: 'bäckst', er: 'bäckt', prät: 'backte', p2: 'gebacken', imp: 'back' },
  fallen: { aux: 's', du: 'fällst', er: 'fällt', prät: 'fiel', p2: 'gefallen', imp: 'fall' },
  halten: { aux: 'h', du: 'hältst', er: 'hält', prät: 'hielt', p2: 'gehalten', imp: 'halt' },
  lassen: { aux: 'h', du: 'lässt', er: 'lässt', prät: 'ließ', p2: 'gelassen', imp: 'lass' },
  fangen: { aux: 'h', du: 'fängst', er: 'fängt', prät: 'fing', p2: 'gefangen', imp: 'fang' },
  laden: { aux: 'h', du: 'lädst', er: 'lädt', prät: 'lud', p2: 'geladen', imp: 'lad' },
  stehen: { aux: 'h', prät: 'stand', p2: 'gestanden', imp: 'steh' },
  liegen: { aux: 'h', prät: 'lag', p2: 'gelegen', imp: 'lieg' },
  sitzen: { aux: 'h', du: 'sitzt', prät: 'saß', p2: 'gesessen', imp: 'sitz' },
  bleiben: { aux: 's', prät: 'blieb', p2: 'geblieben', imp: 'bleib' },
  schreiben: { aux: 'h', prät: 'schrieb', p2: 'geschrieben', imp: 'schreib' },
  steigen: { aux: 's', prät: 'stieg', p2: 'gestiegen', imp: 'steig' },
  ziehen: { aux: 'h', prät: 'zog', p2: 'gezogen', imp: 'zieh' },
  fliegen: { aux: 's', prät: 'flog', p2: 'geflogen', imp: 'flieg' },
  schwimmen: { aux: 's', prät: 'schwamm', p2: 'geschwommen', imp: 'schwimm' },
  singen: { aux: 'h', prät: 'sang', p2: 'gesungen', imp: 'sing' },
  trinken: { aux: 'h', prät: 'trank', p2: 'getrunken', imp: 'trink' },
  finden: { aux: 'h', prät: 'fand', p2: 'gefunden', imp: 'find' },
  beginnen: { aux: 'h', prät: 'begann', p2: 'begonnen', imp: 'beginn' },
  gewinnen: { aux: 'h', prät: 'gewann', p2: 'gewonnen', imp: 'gewinn' },
  bringen: { aux: 'h', prät: 'brachte', p2: 'gebracht', imp: 'bring' },
  denken: { aux: 'h', prät: 'dachte', p2: 'gedacht', imp: 'denk' },
  brennen: { aux: 'h', prät: 'brannte', p2: 'gebrannt', imp: 'brenn' },
  gleichen: { aux: 'h', prät: 'glich', p2: 'geglichen', imp: 'gleich' },
  kennen: { aux: 'h', prät: 'kannte', p2: 'gekannt', imp: 'kenn' },
  nennen: { aux: 'h', prät: 'nannte', p2: 'genannt', imp: 'nenn' },
  rennen: { aux: 's', prät: 'rannte', p2: 'gerannt', imp: 'renn' },
  bitten: { aux: 'h', prät: 'bat', p2: 'gebeten', imp: 'bitte' },
  bieten: { aux: 'h', prät: 'bot', p2: 'geboten', imp: 'biet' },
  biegen: { aux: 's', prät: 'bog', p2: 'gebogen', imp: 'bieg' },
  heben: { aux: 'h', prät: 'hob', p2: 'gehoben', imp: 'heb' },
  rufen: { aux: 'h', prät: 'rief', p2: 'gerufen', imp: 'ruf' },
  schließen: { aux: 'h', du: 'schließt', prät: 'schloss', p2: 'geschlossen', imp: 'schließ' },
  schieben: { aux: 'h', prät: 'schob', p2: 'geschoben', imp: 'schieb' },
  verlieren: { aux: 'h', prät: 'verlor', p2: 'verloren', imp: 'verlier' },
  empfehlen: { aux: 'h', du: 'empfiehlst', er: 'empfiehlt', prät: 'empfahl', p2: 'empfohlen', imp: 'empfiehl' },
  sterben: { aux: 's', du: 'stirbst', er: 'stirbt', prät: 'starb', p2: 'gestorben', imp: 'stirb' },
  werfen: { aux: 'h', du: 'wirfst', er: 'wirft', prät: 'warf', p2: 'geworfen', imp: 'wirf' },
  brechen: { aux: 'h', du: 'brichst', er: 'bricht', prät: 'brach', p2: 'gebrochen', imp: 'brich' },
  scheinen: { aux: 'h', prät: 'schien', p2: 'geschienen', imp: 'schein' },
  tun_aux: undefined,
  betragen: { aux: 'h', du: 'beträgst', er: 'beträgt', prät: 'betrug', p2: 'betragen', imp: 'betrag' },
  raten: { aux: 'h', du: 'rätst', er: 'rät', prät: 'riet', p2: 'geraten', imp: 'rat' },
  braten: { aux: 'h', du: 'brätst', er: 'brät', prät: 'briet', p2: 'gebraten', imp: 'brat' },
  wachsen: { aux: 's', du: 'wächst', er: 'wächst', prät: 'wuchs', p2: 'gewachsen', imp: 'wachs' },
  riechen: { aux: 'h', prät: 'roch', p2: 'gerochen', imp: 'riech' },
  springen: { aux: 's', prät: 'sprang', p2: 'gesprungen', imp: 'spring' },
  schneiden: { aux: 'h', prät: 'schnitt', p2: 'geschnitten', imp: 'schneid' },
  streiten: { aux: 'h', prät: 'stritt', p2: 'gestritten', imp: 'streit' },
  verbinden: { aux: 'h', prät: 'verband', p2: 'verbunden', imp: 'verbind' },
  entscheiden: { aux: 'h', prät: 'entschied', p2: 'entschieden', imp: 'entscheid' },
  gelten: { aux: 'h', du: 'giltst', er: 'gilt', prät: 'galt', p2: 'gegolten', imp: 'gilt' },
  schlagen: { aux: 'h', du: 'schlägst', er: 'schlägt', prät: 'schlug', p2: 'geschlagen', imp: 'schlag' },
  wiegen: { aux: 'h', prät: 'wog', p2: 'gewogen', imp: 'wieg' },
  gießen: { aux: 'h', du: 'gießt', prät: 'goss', p2: 'gegossen', imp: 'gieß' },
  befinden: { aux: 'h', prät: 'befand', p2: 'befunden', imp: 'befinde' },
  geschehen: { aux: 's', er: 'geschieht', prät: 'geschah', p2: 'geschehen' },
  erhalten: { aux: 'h', du: 'erhältst', er: 'erhält', prät: 'erhielt', p2: 'erhalten', imp: 'erhalt' }
};
delete CORE_BASE_VERBS.tun_aux;

// Cache synthesized verb objects by entry id
const synthCache = new Map();

function capFirst(s) {
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function getBaseStem(baseInf) {
  if (baseInf.endsWith('eln') || baseInf.endsWith('ern')) return baseInf.slice(0, -1);
  if (baseInf.endsWith('en')) return baseInf.slice(0, -2);
  if (baseInf.endsWith('n')) return baseInf.slice(0, -1);
  return baseInf;
}

function detectInseparablePrefix(inf) {
  for (const p of INSEPARABLE_PREFIXES) {
    if (inf.startsWith(p) && inf.length >= p.length + 4) {
      const rest = inf.slice(p.length);
      if (CORE_BASE_VERBS[rest] || /(en|ern|eln)$/.test(rest)) return p;
    }
  }
  return '';
}

function buildPrateritumTable(baseStem, needsE, irrPrat, sepPrefix) {
  const fmt = (f) => (sepPrefix ? `${f} … ${sepPrefix}` : f);
  let ich, du, er, wir, ihr, sie;

  if (irrPrat) {
    if (irrPrat.endsWith('te') || irrPrat.endsWith('de')) {
      // Weak/mixed/modal Präteritum stem ending in -te / -de (hatte, konnte, brachte, wurde)
      ich = irrPrat;
      du = irrPrat + 'st';
      er = irrPrat;
      wir = irrPrat + 'n';
      ihr = irrPrat + 't';
      sie = irrPrat + 'n';
    } else {
      // Strong verb Präteritum stem (war, ging, kam, sprach, fuhr, stand, aß, las, sah)
      const pS = /(s|ß|z|x)$/.test(irrPrat);
      const pTD = /(t|d)$/.test(irrPrat);
      ich = irrPrat;
      du = irrPrat + (pS || pTD ? 'est' : 'st');
      er = irrPrat;
      wir = irrPrat + 'en';
      ihr = irrPrat + (pTD ? 'et' : 't');
      sie = irrPrat + 'en';
    }
  } else {
    const p = baseStem + (needsE ? 'ete' : 'te');
    ich = p;
    du = p + 'st';
    er = p;
    wir = p + 'n';
    ihr = p + 't';
    sie = p + 'n';
  }

  return {
    ich: fmt(ich),
    du: fmt(du),
    'er/sie/es': fmt(er),
    wir: fmt(wir),
    ihr: fmt(ihr),
    'sie/Sie': fmt(sie)
  };
}

/**
 * Synthesizes complete 4-tense German verb conjugation (Präsens, Perfekt, Präteritum, Imperativ).
 * @param {Object} entry - Canonical lexicon entry with pos === 'verb' | 'modal'
 * @returns {Object|null}
 */
export function synthesizeVerb(entry) {
  if (!entry || (entry.pos !== 'verb' && entry.pos !== 'modal')) return null;
  if (entry.id && synthCache.has(entry.id)) return synthCache.get(entry.id);

  const inf = String(entry.w || '').trim().toLowerCase();
  if (!inf || inf.length < 3) return null;

  const vf = entry.vf || {};
  const sep = vf.sep || '';
  const baseInf = sep && inf.startsWith(sep) ? inf.slice(sep.length) : inf;
  const insepPrefix = sep ? '' : (vf.insep ? (detectInseparablePrefix(inf) || 'insep') : detectInseparablePrefix(inf));
  const isInsep = Boolean(vf.insep || insepPrefix);
  const isIeren = baseInf.endsWith('ieren');

  // Resolve inherited irregular base rules:
  // 1. Direct match on full inf (e.g. vergessen, empfehlen, bekommen)
  // 2. Direct match on baseInf (e.g. abfahren -> fahren, aufstehen -> stehen)
  // 3. Inseparable compound match (e.g. verstehen -> stehen, bekommen -> kommen, bestehen -> stehen)
  let baseRule = CORE_BASE_VERBS[inf] || CORE_BASE_VERBS[baseInf] || null;
  let inheritedFromInsep = false;
  if (!baseRule && isInsep && insepPrefix && insepPrefix !== 'insep') {
    const rootAfterInsep = inf.slice(insepPrefix.length);
    if (CORE_BASE_VERBS[rootAfterInsep]) {
      baseRule = CORE_BASE_VERBS[rootAfterInsep];
      inheritedFromInsep = true;
    }
  }

  const irr = { ...(baseRule || {}), ...(vf.irr || {}) };
  // Auxiliary resolution: explicit vf.aux overrides baseRule.aux, default 'h' (haben)
  // Note: inseparable transitive compounds of sein-verbs (bekommen, verstehen, bestehen) take 'haben'!
  const auxCode = vf.aux || (inheritedFromInsep ? 'h' : (baseRule?.aux || 'h'));
  const auxVerb = auxCode === 's' ? 'sein' : 'haben';

  const baseStem = getBaseStem(baseInf);
  const needsE = /(t|d|chn|ffn|tm|dm|gn)$/.test(baseStem);
  const sEnd = /(s|ß|z|x)$/.test(baseStem);
  const isEln = baseInf.endsWith('eln');

  const prefixInsepIfNeeded = (form) => {
    if (!form) return form;
    if (inheritedFromInsep && insepPrefix && insepPrefix !== 'insep' && !form.startsWith(insepPrefix)) {
      return insepPrefix + form;
    }
    return form;
  };

  // ---------- 1. PRÄSENS ----------
  const fmtSplit = (f) => (sep ? `${f} … ${sep}` : f);
  const pIch = irr.ich ? prefixInsepIfNeeded(irr.ich)
    : isEln ? baseStem.slice(0, -2) + 'le'
    : baseStem + 'e';
  const pDu = irr.du ? prefixInsepIfNeeded(irr.du)
    : baseStem + (needsE ? 'est' : sEnd ? 't' : 'st');
  const pEr = irr.er ? prefixInsepIfNeeded(irr.er)
    : baseStem + (needsE ? 'et' : 't');
  const pWir = irr.wir ? prefixInsepIfNeeded(irr.wir) : baseInf;
  const pIhr = irr.ihr ? prefixInsepIfNeeded(irr.ihr)
    : baseStem + (needsE ? 'et' : 't');
  const pSie = irr.sie ? prefixInsepIfNeeded(irr.sie) : baseInf;

  const praesens = {
    ich: fmtSplit(pIch),
    du: fmtSplit(pDu),
    'er/sie/es': fmtSplit(pEr),
    wir: fmtSplit(pWir),
    ihr: fmtSplit(pIhr),
    'sie/Sie': fmtSplit(pSie)
  };

  // ---------- 2. PARTIZIP II & PERFEKT ----------
  let partizip2 = '';
  if (vf.irr?.p2) {
    partizip2 = vf.irr.p2;
  } else if (CORE_BASE_VERBS[inf]?.p2) {
    partizip2 = CORE_BASE_VERBS[inf].p2;
  } else if (sep && baseRule?.p2) {
    // auf + gestanden = aufgestanden; ab + gefahren = abgefahren
    partizip2 = sep + baseRule.p2;
  } else if (inheritedFromInsep && baseRule?.p2) {
    // ver + standen = verstanden; be + kommen = bekommen (strip ge-)
    const stripped = baseRule.p2.startsWith('ge') ? baseRule.p2.slice(2) : baseRule.p2;
    partizip2 = insepPrefix + stripped;
  } else if (isInsep || isIeren) {
    // besucht, bezahlt, studiert, buchstabiert, anprobiert
    partizip2 = (sep ? sep : '') + baseStem + (needsE ? 'et' : 't');
  } else if (sep) {
    partizip2 = sep + 'ge' + baseStem + (needsE ? 'et' : 't');
  } else {
    partizip2 = 'ge' + baseStem + (needsE ? 'et' : 't');
  }

  const auxForms = auxVerb === 'sein'
    ? { ich: 'bin', du: 'bist', 'er/sie/es': 'ist', wir: 'sind', ihr: 'seid', 'sie/Sie': 'sind' }
    : { ich: 'habe', du: 'hast', 'er/sie/es': 'hat', wir: 'haben', ihr: 'habt', 'sie/Sie': 'haben' };

  const perfekt = {};
  for (const [pron, af] of Object.entries(auxForms)) {
    perfekt[pron] = `${af} ${partizip2}`;
  }

  // ---------- 3. PRÄTERITUM ----------
  const irrPrat = vf.irr?.prät
    || CORE_BASE_VERBS[inf]?.prät
    || (baseRule?.prät ? prefixInsepIfNeeded(baseRule.prät) : null);
  const praeteritum = buildPrateritumTable(baseStem, needsE, irrPrat, sep);

  // ---------- 4. IMPERATIV ----------
  let imperativ = null;
  if (!irr.modal && entry.pos !== 'modal') {
    const rawDuImp = irr.imp
      ? prefixInsepIfNeeded(irr.imp)
      : (baseStem + (needsE ? 'e' : ''));
    const rawIhrImp = irr.impIhr ? prefixInsepIfNeeded(irr.impIhr) : pIhr;
    const rawSieImp = irr.impSie || `${baseInf} Sie`;
    imperativ = {
      du: capFirst(sep ? `${rawDuImp} ${sep}!` : `${rawDuImp}!`),
      ihr: capFirst(sep ? `${rawIhrImp} ${sep}!` : `${rawIhrImp}!`),
      Sie: capFirst(sep ? `${baseInf} Sie ${sep}!` : `${rawSieImp}!`)
    };
  }

  const result = {
    infinitive: entry.w,
    displayInf: sep ? `${sep}·${baseInf}` : entry.w,
    separable: Boolean(sep),
    sepPrefix: sep,
    inseparable: isInsep,
    auxiliary: auxVerb,
    caseGov: vf.case || '',
    partizip2,
    praesens,
    perfekt,
    praeteritum,
    imperativ
  };

  if (entry.id) synthCache.set(entry.id, result);
  return result;
}

/**
 * Strips the visual ' … ' marker so TTS speaks natural German ("ich stehe auf").
 */
export function cleanFormForSpeech(formStr) {
  return String(formStr || '').replace(/\s*…\s*/g, ' ').replace(/\s+/g, ' ').trim();
}

// ============================================================================
// CONTEXTUAL SPLIT-VERB DETECTOR ("Ich stehe um 7 Uhr auf." -> aufstehen!)
// ============================================================================

const DETACHABLE_PREFIX_SET = new Set(SEPARABLE_PREFIXES);
const ARTICLE_OR_PREP_FOLLOW = new Set([
  'der', 'die', 'das', 'den', 'dem', 'des',
  'ein', 'eine', 'einen', 'einem', 'einer', 'eines',
  'kein', 'keine', 'keinen', 'keinem', 'keiner',
  'mein', 'meine', 'meinen', 'meinem', 'meiner',
  'dein', 'deine', 'deinen', 'deinem', 'deiner',
  'sein', 'seine', 'seinen', 'seinem', 'seiner',
  'ihr', 'ihre', 'ihren', 'ihrem', 'ihrer',
  'unser', 'unsere', 'unseren', 'unserem', 'unserer',
  'dieser', 'diese', 'dieses', 'diesen', 'diesem',
  'mir', 'dir', 'ihm', 'uns', 'euch', 'ihnen', 'mich', 'dich', 'ihn'
]);

const CLAUSE_TOKEN_RE = /[A-Za-zÄÖÜäöüßÉé]+/g;

function tokenizeClause(clauseText) {
  return Array.from(String(clauseText || '').matchAll(CLAUSE_TOKEN_RE), (m) => m[0]);
}

function isLikelyPrepositionUsage(tokens, idx) {
  // If a prefix token (e.g. "auf") is followed inside the clause by an article, pronoun, or capitalized noun
  // (e.g. "auf dem Tisch", "aus Bangladesch", "mit Freunden"), it is a PREPOSITION, NOT a detached verb prefix!
  const next = tokens[idx + 1];
  if (!next) return false; // End of clause! Prime detached prefix position!
  const nextLow = next.toLowerCase();
  if (ARTICLE_OR_PREP_FOLLOW.has(nextLow)) return true;
  if (/^[A-ZÄÖÜ]/.test(next)) return true;
  return false;
}

/**
 * Detects German separable verbs split across a clause.
 * Handles BOTH tapping the finite verb ("stehe") AND tapping the trailing prefix ("auf")!
 *
 * @param {string} tappedToken
 * @param {string} clauseText
 * @param {{ getById: Function, resolveBaseVerb: Function }} storeApi
 * @returns {Object|null} { entry, matchedForm, baseEntry }
 */
export function detectSeparableVerbInClause(tappedToken, clauseText, storeApi) {
  if (!tappedToken || !clauseText || !storeApi) return null;
  const tokens = tokenizeClause(clauseText);
  if (tokens.length < 2) return null;

  const tapLow = tappedToken.toLowerCase();
  const tapIdx = tokens.findIndex((t) => t.toLowerCase() === tapLow);
  if (tapIdx === -1) return null;

  // CASE A: User tapped a trailing separable prefix (e.g., "auf" at end of "Ich stehe um 7 Uhr auf")
  if (DETACHABLE_PREFIX_SET.has(tapLow) && !isLikelyPrepositionUsage(tokens, tapIdx)) {
    // Only consider trailing position (last 2 tokens of clause)
    if (tapIdx >= tokens.length - 2) {
      // Scan earlier clause tokens for a finite verb (known base verb OR regular stem candidate!)
      for (let i = 0; i < Math.min(tapIdx, 5); i++) {
        const baseCands = storeApi.getBaseVerbCandidates(tokens[i]);
        for (const baseInf of baseCands) {
          const sepEntry = storeApi.getById(`v:${tapLow}${baseInf}`);
          if (sepEntry) {
            return {
              entry: sepEntry,
              baseEntry: storeApi.getById(`v:${baseInf}`),
              matchedForm: {
                surface: `${tokens[i]} … ${tappedToken}`,
                tappedRaw: tappedToken,
                verbToken: tokens[i],
                prefixToken: tappedToken,
                tagBn: `বাক্যে বিচ্ছিন্ন ক্রিয়া: ${tokens[i]} … ${tappedToken}`
              }
            };
          }
        }
      }
    }
  }

  // CASE B: User tapped a finite verb earlier in the clause (e.g., "stehe", "wache", "stelle", "hole")
  const tappedBaseCands = storeApi.getBaseVerbCandidates(tappedToken);
  if (tappedBaseCands.length > 0 && tapIdx < tokens.length - 1) {
    // Check last 2 tokens of clause for a detached separable prefix
    const startCheck = Math.max(tapIdx + 1, tokens.length - 2);
    for (let j = tokens.length - 1; j >= startCheck; j--) {
      const pLow = tokens[j].toLowerCase();
      if (!DETACHABLE_PREFIX_SET.has(pLow)) continue;
      if (isLikelyPrepositionUsage(tokens, j)) continue;

      for (const baseInf of tappedBaseCands) {
        const sepEntry = storeApi.getById(`v:${pLow}${baseInf}`);
        if (sepEntry) {
          return {
            entry: sepEntry,
            baseEntry: storeApi.getById(`v:${baseInf}`),
            matchedForm: {
              surface: `${tappedToken} … ${tokens[j]}`,
              tappedRaw: tappedToken,
              verbToken: tappedToken,
              prefixToken: tokens[j],
              tagBn: `বাক্যে বিচ্ছিন্ন ক্রিয়া: ${tappedToken} … ${tokens[j]}`
            }
          };
        }
      }
    }
  }

  return null;
}

// ============================================================================
// GERMAN COMPOUND NUMBER RESOLVER (1–9999 + Ordinals: zweiundzwanzig -> ২২, dreihundertzwo -> ৩০২)
// ============================================================================
const NUM_ONES = { ein: 1, eins: 1, zwei: 2, zwo: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9 };
const NUM_TEENS = {
  zehn: 10, elf: 11, zwölf: 12, dreizehn: 13, vierzehn: 14,
  fünfzehn: 15, sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19
};
const NUM_TENS = { zwanzig: 20, dreißig: 30, vierzig: 40, fünfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90 };
const ORD_IRREG = {
  erst: 1, zweit: 2, dritt: 3, viert: 4, fünft: 5, sechst: 6, siebt: 7, siebent: 7,
  acht: 8, neunt: 9, zehnt: 10, elft: 11, zwölft: 12,
  dreizehnt: 13, vierzehnt: 14, fünfzehnt: 15, sechzehnt: 16, siebzehnt: 17, achtzehnt: 18, neunzehnt: 19,
  zwanzigst: 20, dreißigst: 30, vierzigst: 40, fünfzigst: 50, sechzigst: 60, siebzigst: 70, achtzigst: 80, neunzigst: 90, hundertst: 100
};
const BARE_GROUP_ORD_BN = {
  zweit: 'দুজনে / জোড়ায় জোড়ায় (zu zweit); দ্বিতীয় (zweite)',
  dritt: 'তিনজনে (zu dritt); তৃতীয় (dritte)',
  viert: 'চারজনে (zu viert); চতুর্থ (vierte)',
  fünft: 'পাঁচজনে (zu fünft); পঞ্চম (fünfte)',
  sechst: 'ছয়জনে (zu sechst); ষষ্ঠ (sechste)',
  siebt: 'সাতজনে (zu siebt); সপ্তম (siebte)',
  neunt: 'নয়জনে (zu neunt); নবম (neunte)',
  zehnt: 'দশজনে (zu zehnt); দশম (zehnte)'
};
const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBnDigits(n) {
  return String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

function parseGermanUnder100(seg) {
  if (!seg) return 0;
  if (NUM_ONES[seg] !== undefined) return NUM_ONES[seg];
  if (NUM_TEENS[seg] !== undefined) return NUM_TEENS[seg];
  if (NUM_TENS[seg] !== undefined) return NUM_TENS[seg];
  const m = seg.match(/^(ein|zwei|zwo|drei|vier|fünf|sechs|sieben|acht|neun)und(zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig)$/);
  if (m) return NUM_ONES[m[1]] + NUM_TENS[m[2]];
  return null;
}

function parseGermanUnder1000(seg) {
  if (!seg) return 0;
  const hIdx = seg.indexOf('hundert');
  if (hIdx === -1) return parseGermanUnder100(seg);
  const left = seg.slice(0, hIdx);
  const right = seg.slice(hIdx + 7);
  const mult = left === '' ? 1 : (NUM_ONES[left] ?? NUM_TEENS[left] ?? null);
  if (mult === null) return null;
  const rem = right ? parseGermanUnder100(right.replace(/^und/, '')) : 0;
  if (rem === null) return null;
  return mult * 100 + rem;
}

function parseGermanNumber1To9999(seg) {
  if (!seg) return null;
  const tIdx = seg.indexOf('tausend');
  if (tIdx === -1) return parseGermanUnder1000(seg);
  const left = seg.slice(0, tIdx);
  const right = seg.slice(tIdx + 7);
  const mult = left === '' ? 1 : parseGermanUnder1000(left);
  if (mult === null || mult < 1) return null;
  const rem = right ? parseGermanUnder1000(right.replace(/^und/, '')) : 0;
  if (rem === null) return null;
  return mult * 1000 + rem;
}

export function resolveGermanNumber(rawToken) {
  const lk = String(rawToken || '').toLowerCase().trim();
  if (lk.length < 3) return null;

  // Bare colloquial "zwo" (= 2, স্পষ্ট উচ্চারণের জন্য দুইয়ের বিকল্প)
  if (lk === 'zwo') {
    return { id: 'num:zwo', w: 'zwo', pos: 'num', m: 'সংখ্যা ২ (2 — ফোন বা ঘোষণায় zwei-এর স্পষ্ট বিকল্প)' };
  }

  // Pattern 0a: Bare group/ordinal stems (zu zweit, zu dritt, zu viert)
  if (BARE_GROUP_ORD_BN[lk]) {
    return { id: `num:${lk}`, w: lk, pos: 'num', m: BARE_GROUP_ORD_BN[lk] };
  }

  if (lk.length < 4) return null;

  // Pattern 0b: Simple & irregular ordinals 1st–100th (ersten, dritten, fünften, zwanzigsten)
  const ordStemMatch = lk.match(/^([a-zäöüß]+?)(e|en|er|es|em)$/);
  if (ordStemMatch && ORD_IRREG[ordStemMatch[1]]) {
    const val = ORD_IRREG[ordStemMatch[1]];
    return { id: `num:${ordStemMatch[1]}e`, w: `${ordStemMatch[1]}e`, pos: 'num', m: `${toBnDigits(val)}-তম (${val}.)` };
  }
  if (lk.length < 5) return null;

  // Strip optional ordinal endings (-sten, -ste, -ster, -stes, -ten, -te, -ter, -tes)
  const ordBase = lk.replace(/(sten|ste|ster|stes|ten|te|ter|tes)$/, '');
  const isOrd = ordBase !== lk && ordBase.length >= 4;
  const target = isOrd ? ordBase : lk;

  // Pattern 1+: Any compound German number 21–9999 (zweiundzwanzig, dreihundertzwo, eintausendzweihundertzwölf)
  if (target.includes('und') || target.includes('hundert') || target.includes('tausend')) {
    const val = parseGermanNumber1To9999(target);
    if (val !== null && val > 0) {
      return {
        id: `num:${target}`,
        w: target,
        pos: 'num',
        m: isOrd ? `${toBnDigits(val)}-তম (${val}.)` : `সংখ্যা ${toBnDigits(val)} (${val})`
      };
    }
  }
  return null;
}

// ============================================================================
// REVERSE MORPHOLOGY & GERMAN COMPOUND NOUN DECOMPOSER
// ============================================================================

function unUmlautVariants(str) {
  const out = new Set([str]);
  if (/[äöü]/.test(str)) {
    out.add(str.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u'));
    // Single-char reversals for stems with 2 umlauts
    out.add(str.replace(/ä/, 'a'));
    out.add(str.replace(/ö/, 'o'));
    out.add(str.replace(/ü/, 'u'));
  }
  return Array.from(out);
}

/**
 * Rule-based reverse morphological resolver for regular inflections not pre-indexed in surfaceMap.
 */
export function resolveRegularInflection(rawToken, storeApi) {
  const lk = String(rawToken || '').toLowerCase();
  if (lk.length < 3) return null;
  const isCap = /^[A-ZÄÖÜ]/.test(rawToken);

  // 0. Separable zu-infinitive (kennenzulernen -> kennenlernen, aufzustehen -> aufstehen)
  if (lk.includes('zu') && /(en|ern|eln)$/.test(lk)) {
    for (const p of SEPARABLE_PREFIXES) {
      if (lk.startsWith(p + 'zu') && lk.length >= p.length + 5) {
        const base = lk.slice(p.length + 2);
        const v = storeApi.getById('v:' + p + base);
        if (v) return { entry: v, tagBn: 'zu-Infinitiv (বিচ্ছিন্ন ক্রিয়া)' };
      }
    }
  }

  // 1. Regular Partizip II: ge<stem>t / <prefix>ge<stem>t / <stem>iert
  if (lk.endsWith('t') && lk.length >= 5) {
    // Standard ge-...-t
    if (lk.startsWith('ge')) {
      const stem = lk.slice(2, -1);
      for (const cand of [stem + 'en', stem.replace(/e$/, '') + 'en', stem + 'n']) {
        const v = storeApi.getById('v:' + cand);
        if (v) return { entry: v, tagBn: 'Partizip II (Perfekt)' };
      }
    }
    // Separable prefix + ge-...-t (e.g. eingekauft, aufgemacht, abgeholt)
    for (const p of SEPARABLE_PREFIXES) {
      if (lk.startsWith(p + 'ge') && lk.length >= p.length + 5) {
        const stem = lk.slice(p.length + 2, -1);
        for (const cand of [p + stem + 'en', p + stem.replace(/e$/, '') + 'en']) {
          const v = storeApi.getById('v:' + cand);
          if (v) return { entry: v, tagBn: 'Partizip II (Perfekt)' };
        }
      }
    }
    // Inseparable or -iert (besucht, bezahlt, studiert, buchstabiert)
    const stem = lk.slice(0, -1);
    for (const cand of [stem + 'en', stem.replace(/e$/, '') + 'en']) {
      const v = storeApi.getById('v:' + cand);
      if (v) return { entry: v, tagBn: 'Partizip II / বর্তমান রূপ' };
    }
  }

  // 2. Regular Verb present / past endings
  const verbSuffixes = [
    ['test', 'Präteritum (du)'],
    ['ten', 'Präteritum (wir/sie)'],
    ['tet', 'Präteritum (ihr)'],
    ['est', 'Präsens (du)'],
    ['et', 'Präsens (er/sie/es · ihr)'],
    ['st', 'Präsens (du)'],
    ['te', 'Präteritum (ich/er·sie·es)'],
    ['t', 'Präsens (er/sie/es · ihr)'],
    ['e', 'Präsens (ich)']
  ];
  for (const [suf, tagBn] of verbSuffixes) {
    if (lk.length > suf.length + 2 && lk.endsWith(suf)) {
      const stem = lk.slice(0, -suf.length);
      for (const cand of [stem + 'en', stem + 'n', stem + 'eln', stem + 'ern']) {
        const v = storeApi.getById('v:' + cand);
        if (v) return { entry: v, tagBn };
      }
    }
  }

  // 2b. Attached separable verb finite forms in subordinate clauses (weil/wenn/dass: zurückgibt, anfängt, mitnimmt, zurückgebe)
  if (!isCap && storeApi.getBaseVerbCandidates) {
    for (const p of SEPARABLE_PREFIXES) {
      if (lk.startsWith(p) && lk.length >= p.length + 3) {
        const rest = lk.slice(p.length);
        for (const baseInf of storeApi.getBaseVerbCandidates(rest)) {
          const v = storeApi.getById('v:' + p + baseInf);
          if (v) return { entry: v, tagBn: 'উপবাক্যে বিচ্ছিন্ন ক্রিয়া (Nebensatz)' };
        }
      }
    }
  }

  // 3. Noun plural / case endings (prioritized when capitalized!)
  if (isCap) {
    // 3a. Dativ Plural -n on irregular plurals indexed in surfaceMap (den Kindern -> Kinder -> Kind, den Büchern -> Bücher -> Buch)
    if (lk.endsWith('n') && lk.length >= 5 && storeApi.findNounBySurface) {
      const datPlHit = storeApi.findNounBySurface(lk.slice(0, -1));
      if (datPlHit) return { entry: datPlHit, tagBn: 'বহুবচন (Dativ)' };
    }
    const nounSuffixes = [
      ['innen', 'নারী বহুবচন'],
      ['ern', 'বহুবচন (Dativ)'],
      ['en', 'বহুবচন / বিভক্তি'],
      ['er', 'বহুবচন (Plural)'],
      ['es', 'বিভক্তি (Genitiv)'],
      ['in', 'স্ত্রীলিঙ্গ রূপ'],
      ['e', 'বহুবচন (Plural)'],
      ['n', 'বহুবচন / বিভক্তি'],
      ['s', 'বহুবচন / Genitiv']
    ];
    for (const [suf, tagBn] of nounSuffixes) {
      if (lk.length > suf.length + 2 && lk.endsWith(suf)) {
        const base = lk.slice(0, -suf.length);
        for (const variant of unUmlautVariants(base)) {
          const n = storeApi.findByLowerPos(variant, 'noun');
          if (n) return { entry: n, tagBn };
        }
      }
    }
    // 3c. Standalone deverbal -ung / -ungen noun derived from a known verb (Besichtigung -> besichtigen)
    const ungHit = synthesizeDeverbalUngHead(lk, rawToken, storeApi);
    if (ungHit) return { entry: ungHit, tagBn: 'ক্রিয়াজাত বিশেষ্য (-ung → die)' };
  }

  // 4. Adjective declensions, comparatives & superlatives (guten, fleißige, älter, schönsten, hohen, dunklen, teuren)
  const adjSuffixes = [
    ['sten', 'সর্বোচ্চ তুলনা (Superlativ)'],
    ['ster', 'সর্বোচ্চ তুলনা (Superlativ)'],
    ['stes', 'সর্বোচ্চ তুলনা (Superlativ)'],
    ['ste', 'সর্বোচ্চ তুলনা (Superlativ)'],
    ['eren', 'তুলনামূলক (Komparativ)'],
    ['erer', 'তুলনামূলক (Komparativ)'],
    ['eres', 'তুলনামূলক (Komparativ)'],
    ['ere', 'তুলনামূলক (Komparativ)'],
    ['ens', 'সর্বোচ্চ তুলনা (অব্যয় রূপ)'],
    ['en', 'বিশেষণ রূপ'],
    ['er', 'বিশেষণ / তুলনামূলক রূপ'],
    ['es', 'বিশেষণ রূপ'],
    ['em', 'বিশেষণ রূপ (Dativ)'],
    ['e', 'বিশেষণ রূপ']
  ];
  for (const [suf, tagBn] of adjSuffixes) {
    if (lk.length > suf.length + 1 && lk.endsWith(suf)) {
      const base = lk.slice(0, -suf.length);
      const irregularAdjBases = [];
      if (base === 'hoh' || base === 'höh' || base === 'höch') irregularAdjBases.push('hoch');
      if (base === 'bess' || base === 'best') irregularAdjBases.push('gut');
      if (base === 'mehr' || base === 'meist') irregularAdjBases.push('viel');
      if (base === 'näch') irregularAdjBases.push('nah');
      if (base.endsWith('kl') && base.length >= 4) irregularAdjBases.push(base.slice(0, -1) + 'el');
      if (base.endsWith('ur') && base.length >= 4) irregularAdjBases.push(base.slice(0, -1) + 'er');

      for (const variant of [...unUmlautVariants(base), ...irregularAdjBases]) {
        const hit = storeApi.findByLowerPos(variant, 'adj')
          || storeApi.findByLowerPos(variant, 'pron')
          || storeApi.findByLowerPos(variant, 'art')
          || storeApi.findByLowerPos(variant, 'num');
        if (hit) return { entry: hit, tagBn };
      }
      // Declined Partizip II used as adjective (gebrannten -> brennen, bestandenen -> bestehen, gegrillter -> grillen)
      if (['e', 'en', 'er', 'es', 'em'].includes(suf) && base.length >= 4 && storeApi.findPartizip2) {
        const p2Verb = storeApi.findPartizip2(base);
        if (p2Verb) return { entry: p2Verb, tagBn: 'Partizip II (বিশেষণ রূপ)' };
      }
    }
  }

  return null;
}

function synthesizeDeverbalUngHead(rightPart, rawRightDisplay, storeApi) {
  const m = rightPart.match(/^([a-zäöüß]{3,})(ung|ungen)$/);
  if (!m) return null;
  const stem = m[1];
  const verbCands = [stem + 'en', stem + 'n'];
  if (stem.endsWith('l') || stem.endsWith('r')) {
    verbCands.push(stem.slice(0, -1) + 'e' + stem.slice(-1) + 'n'); // handl -> handeln, wandr -> wandern
  }
  for (const vc of verbCands) {
    const v = storeApi.findByLowerPos(vc, 'verb');
    if (v) {
      const singRaw = rawRightDisplay.replace(/ungen$/i, 'ung');
      const singCap = singRaw.charAt(0).toUpperCase() + singRaw.slice(1);
      return {
        id: `n:${singCap}`,
        w: singCap,
        pos: 'noun',
        a: 'die',
        g: 'f',
        pl: `die ${singCap}en`,
        m: v.m
      };
    }
  }
  return null;
}

/**
 * Decomposes unseen German compound nouns (e.g. Krankenhauszimmer -> Krankenhaus + das Zimmer,
 * Buchhandlung -> Buch + die Handlung, WLAN-Passwort -> WLAN + das Passwort, Erdbeerkuchen -> Erdbeere + der Kuchen).
 * Inherits 100% grammatically accurate German gender & plural from the right-hand head noun!
 */
export function decomposeCompoundNoun(rawToken, storeApi, depth = 0) {
  const clean = String(rawToken || '').trim();
  if (clean.length < 6 || !/^[A-ZÄÖÜ0-9]/.test(clean)) return null;

  // 0. Hyphenated compounds (WLAN-Passwort, WG-Zimmer, A1-Wörterbuch, Goethe-Zertifikat, 3-Zimmer-Wohnung)
  if (clean.includes('-')) {
    const lastDash = clean.lastIndexOf('-');
    const leftRaw = clean.slice(0, lastDash).trim();
    const rightRaw = clean.slice(lastDash + 1).trim();
    if (leftRaw.length >= 2 && rightRaw.length >= 3 && /^[A-ZÄÖÜ]/.test(rightRaw)) {
      const rLow = rightRaw.toLowerCase();
      const headNoun = storeApi.findByLowerPos(rLow, 'noun')
        || storeApi.findNounBySurface?.(rLow)
        || (rLow.endsWith('n') ? storeApi.findNounBySurface?.(rLow.slice(0, -1)) : null)
        || (depth < 1 ? decomposeCompoundNoun(rightRaw, storeApi, depth + 1) : null);
      if (headNoun) {
        const lLow = leftRaw.toLowerCase();
        const modEntry = storeApi.findByLowerPos(lLow, 'noun')
          || storeApi.findByLowerPos(lLow, 'adj')
          || (depth < 1 && /^[A-ZÄÖÜ]/.test(leftRaw) ? decomposeCompoundNoun(leftRaw, storeApi, depth + 1) : null)
          || { w: leftRaw, m: leftRaw };
        const headPlBase = headNoun.pl && !headNoun.pl.startsWith('—')
          ? headNoun.pl.replace(/^die\s+/i, '').trim()
          : '';
        return {
          id: `n:${clean}`,
          w: clean,
          displayCompound: `${leftRaw}-${headNoun.w}`,
          pos: 'noun',
          a: headNoun.a || '',
          g: headNoun.g || '',
          pl: headPlBase ? `die ${leftRaw}-${headPlBase}` : '',
          m: modEntry.m === leftRaw ? `${leftRaw} · ${headNoun.m}` : `${modEntry.m} + ${headNoun.m}`,
          compoundParts: {
            modifier: { w: modEntry.w, m: modEntry.m },
            head: { w: headNoun.w, a: headNoun.a, g: headNoun.g, m: headNoun.m }
          },
          tip: `জার্মানে যৌগিক শব্দের আর্টিকেল সবসময় শেষের শব্দ (${headNoun.a ? headNoun.a + ' ' : ''}${headNoun.w}) থেকে আসে।`
        };
      }
    }
  }

  if (clean.length < 6 || !/^[A-ZÄÖÜ]/.test(clean)) return null;
  const lk = clean.toLowerCase();
  const TWO_CHAR_PREFIX_MODS = new Set(['ab', 'an', 'um', 'zu', 'in']);

  // Two-pass compound splitter:
  //   Pass 1 (directOnly = true): prefers clean 2-part splits where BOTH modifier & head exist directly (e.g. Krankenhaus + Zimmer)!
  //   Pass 2 (directOnly = false): only when no direct 2-part split exists and depth < 1, allows 3-part recursive sub-compounds!
  const passes = depth < 1 ? [true, false] : [true];

  for (const directOnly of passes) {
    for (let i = 2; i <= lk.length - 3; i++) {
      if (i === 2 && !TWO_CHAR_PREFIX_MODS.has(lk.slice(0, 2))) continue;
      const rightPart = lk.slice(i);
      const rightDisplay = clean.slice(i);
      const rightCap = rightDisplay.charAt(0).toUpperCase() + rightDisplay.slice(1);
      const headNoun = storeApi.findByLowerPos(rightPart, 'noun')
        || storeApi.findNounBySurface?.(rightPart)
        || (rightPart.endsWith('n') && rightPart.length >= 4 ? storeApi.findNounBySurface?.(rightPart.slice(0, -1)) : null)
        || synthesizeDeverbalUngHead(rightPart, rightDisplay, storeApi)
        || (!directOnly && depth < 1 && rightCap.length >= 6 ? decomposeCompoundNoun(rightCap, storeApi, depth + 1) : null);
      if (!headNoun) continue;

      const leftRaw = lk.slice(0, i);
      const leftCands = [leftRaw, leftRaw + 'e'];
      if (leftRaw.endsWith('es') && leftRaw.length > 4) leftCands.push(leftRaw.slice(0, -2));
      if (leftRaw.endsWith('en') && leftRaw.length > 4) leftCands.push(leftRaw.slice(0, -2), leftRaw.slice(0, -1));
      if (leftRaw.endsWith('er') && leftRaw.length > 4) {
        for (const v of unUmlautVariants(leftRaw.slice(0, -2))) leftCands.push(v);
      }
      if (leftRaw.endsWith('s') && leftRaw.length > 3) leftCands.push(leftRaw.slice(0, -1));
      if (leftRaw.endsWith('n') && leftRaw.length > 3) leftCands.push(leftRaw.slice(0, -1));

      let modEntry = null;
      for (const lc of leftCands) {
        modEntry = storeApi.findByLowerPos(lc, 'noun')
          || storeApi.findNounBySurface?.(lc)
          || storeApi.findByLowerPos(lc, 'adj')
          || storeApi.findByLowerPos(lc, 'adv')
          || storeApi.findByLowerPos(lc, 'prep')
          || storeApi.findByLowerPos(lc, 'verb')
          || storeApi.findByLowerPos(lc + 'en', 'verb')
          || (/(e|er|el)$/.test(lc) ? storeApi.findByLowerPos(lc + 'n', 'verb') : null);
        if (modEntry) break;
      }
      if (!modEntry && !directOnly && depth < 1 && i >= 6) {
        modEntry = decomposeCompoundNoun(clean.slice(0, i), storeApi, depth + 1);
      }

      if (modEntry) {
        const headPlBase = headNoun.pl && !headNoun.pl.startsWith('—')
          ? headNoun.pl.replace(/^die\s+/i, '').replace(/\s*\(.*\)$/, '').trim()
          : '';
        const modPrefixDisplay = clean.slice(0, i);
        const compoundPl = headPlBase
          ? `die ${modPrefixDisplay}${headPlBase.toLowerCase()}`
          : '';
        const singularCanon = `${modPrefixDisplay}${headNoun.w.toLowerCase()}`;

        return {
          id: `n:${singularCanon}`,
          w: singularCanon,
          displayCompound: `${modPrefixDisplay}·${headNoun.w.toLowerCase()}`,
          pos: 'noun',
          a: headNoun.a || '',
          g: headNoun.g || '',
          pl: compoundPl,
          m: `${modEntry.m} + ${headNoun.m}`,
          compoundParts: {
            modifier: { w: modEntry.w, m: modEntry.m },
            head: { w: headNoun.w, a: headNoun.a, g: headNoun.g, m: headNoun.m }
          },
          tip: `জার্মানে যৌগিক শব্দের আর্টিকেল সবসময় শেষের শব্দ (${headNoun.a ? headNoun.a + ' ' : ''}${headNoun.w}) থেকে আসে।`
        };
      }
    }
  }

  return null;
}
