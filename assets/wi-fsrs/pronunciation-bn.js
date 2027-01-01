/**
 * Deutsch Workbook — Standard Hochdeutsch German → Pure Bengali Pronunciation Engine (src/core/pronunciation-bn.js)
 * Converts any German word or sentence into clear, standard Hochdeutsch (Standarddeutsch)
 * Bengali phonetic pronunciation (বাংলা উচ্চারণ), combining a curated Goethe A1 exact-override
 * dictionary with IPA-accurate Hochdeutsch phonological rules:
 *   - ch (front /ç/ -> শ/হ্, back /x/ -> খ), sch (/ʃ/ -> শ), sp-/st- initial (/ʃp/ʃt/ -> শ্প/শ্ট)
 *   - v (/f/ -> ফ, loanwords -> ভ), w (/v/ -> ভ), z/tz (/ts/ -> ৎস), ß (/s/ -> স), j (/j/ -> ইয়)
 *   - s+vowel (/z/ -> য), ei/ai (/aɪ/ -> আই), ie (/iː/ -> ঈ), eu/äu (/ɔʏ/ -> অয়), au (/aʊ/ -> আউ)
 *   - ä/ö/ü rounded vowels, -tion -> ৎসিওন, -ig -> ইশ, final -er -> আ, final devoicing -b/-d/-g -> প/ট/ক
 */

const EXACT_WORDS = {
  // Core Greetings & Politeness
  hallo: 'হালো',
  guten: 'গুটেন',
  gute: 'গুটে',
  morgen: 'মর্গেন',
  tag: 'টাক',
  abend: 'আবেন্ড',
  nacht: 'নাখ্ট',
  tschüss: 'চ্যুস',
  auf: 'আউফ',
  wiedersehen: 'ভিডাযেহেন',
  bis: 'বিস',
  bald: 'বাল্ট',
  willkommen: 'ভিলকমেন',
  danke: 'ডাঙ্কে',
  vielen: 'ফিলেন',
  dank: 'ডাঙ্ক',
  bitte: 'বিটে',
  schön: 'শ্যোন',
  entschuldigung: 'এন্টশুল্ডিগুং',
  leid: 'লাইট',
  kein: 'কাইন',
  keine: 'কাইনে',
  keinen: 'কাইনেন',
  problem: 'প্রব্লেম',
  freut: 'ফ্রয়ট',
  mich: 'মিশ',
  sehr: 'যেয়া',
  gut: 'গুট',
  ja: 'ইয়া',
  nein: 'নাইন',
  doch: 'ডখ',
  natürlich: 'নাট্যুয়ালিশ',
  gern: 'গেয়ার্ন',
  gerne: 'গেয়ার্নে',

  // Pronouns & W-Words
  ich: 'ইশ',
  du: 'ডু',
  er: 'এয়া',
  sie: 'যি',
  es: 'এস',
  wir: 'ভিয়া',
  ihr: 'ইয়া',
  mir: 'মিয়া',
  dir: 'ডিয়া',
  ihnen: 'ইনেন',
  uns: 'উন্স',
  euch: 'অয়শ',
  mein: 'মাইন',
  meine: 'মাইনে',
  meinen: 'মাইনেন',
  meiner: 'মাইনা',
  dein: 'ডাইন',
  deine: 'ডাইনে',
  deinen: 'ডাইনেন',
  sein: 'যাইন',
  seine: 'যাইনে',
  unser: 'উনযা',
  unsere: 'উনযারে',
  wer: 'ভেয়া',
  was: 'ভাস',
  wie: 'ভি',
  wo: 'ভো',
  woher: 'ভোহেয়া',
  wohin: 'ভোহিন',
  wann: 'ভান',
  warum: 'ভারুম',
  welche: 'ভেলশে',
  welcher: 'ভেলশা',
  welches: 'ভেলশেস',
  welchen: 'ভেলশেন',
  viel: 'ফিল',
  viele: 'ফিলে',

  // Articles & Prepositions
  der: 'ডেয়া',
  die: 'ডি',
  das: 'ডাস',
  den: 'ডেন',
  dem: 'ডেম',
  des: 'ডেস',
  ein: 'আইন',
  eine: 'আইনে',
  einen: 'আইনেন',
  einem: 'আইনেম',
  einer: 'আইনা',
  aus: 'আউস',
  in: 'ইন',
  im: 'ইম',
  ins: 'ইন্স',
  an: 'আন',
  am: 'আম',
  um: 'উম',
  zu: 'ৎসু',
  zum: 'ৎসুম',
  zur: 'ৎসুয়া',
  mit: 'মিট',
  von: 'ফন',
  vom: 'ফম',
  bei: 'বাই',
  beim: 'বাইম',
  nach: 'নাখ',
  vor: 'ফোয়া',
  für: 'ফ্যুয়া',
  ohne: 'ওনে',
  gegen: 'গেগেন',
  über: 'উ্যবা',
  unter: 'উন্টা',
  neben: 'নেবেন',
  hinter: 'হিন্টা',
  zwischen: 'ৎসভিশেন',
  seit: 'যাইট',
  und: 'উন্ড',
  oder: 'ওডা',
  aber: 'আবা',
  denn: 'ডেন',
  weil: 'ভাইল',
  dass: 'ডাস',
  nicht: 'নিশ্ট',
  nichts: 'নিশ্টস',
  nie: 'নি',
  immer: 'ইমা',
  oft: 'অফ্ট',
  jetzt: 'ইয়েৎস্ট',
  heute: 'হয়টে',
  gestern: 'গেস্টার্ন',
  später: 'শ্প্যাটা',
  schon: 'শোন',
  noch: 'নখ',
  auch: 'আউখ',
  nur: 'নুয়া',
  hier: 'হিয়া',
  dort: 'ডর্ট',

  // Core A1 Verbs
  bin: 'বিন',
  bist: 'বিস্ট',
  ist: 'ইস্ট',
  sind: 'যিন্ড',
  seid: 'যাইট',
  war: 'ভা',
  habe: 'হাবে',
  hast: 'হাস্ট',
  hat: 'হাট',
  haben: 'হাবেন',
  habt: 'হাপ্ট',
  heiße: 'হাইসে',
  heißt: 'হাইস্ট',
  heißen: 'হাইসেন',
  komme: 'কমে',
  kommst: 'কমস্ট',
  kommt: 'কম্ট',
  kommen: 'কমেন',
  wohne: 'ভোনে',
  wohnst: 'ভোনস্ট',
  wohnt: 'ভোন্ট',
  wohnen: 'ভোনেন',
  lerne: 'লেয়ার্নে',
  lernst: 'লেয়ার্নস্ট',
  lernt: 'লেয়ার্ন্ট',
  lernen: 'লেয়ার্নেন',
  spreche: 'শ্প্রেহে',
  sprichst: 'শ্প্রিহস্ট',
  spricht: 'শ্প্রিহ্ট',
  sprechen: 'শ্প্রেহেন',
  gehe: 'গেহে',
  gehst: 'গেহস্ট',
  geht: 'গেহ্ট',
  gehen: 'গেহেন',
  mache: 'মাখে',
  machst: 'মাখস্ট',
  macht: 'মাখ্ট',
  machen: 'মাখেন',
  fahre: 'ফারে',
  fährst: 'ফেয়ার্স্ট',
  fährt: 'ফেয়ার্ট',
  fahren: 'ফারেন',
  esse: 'এসে',
  isst: 'ইস্ট',
  essen: 'এসেন',
  trinke: 'ট্রিঙ্কে',
  trinkst: 'ট্রিঙ্কস্ট',
  trinkt: 'ট্রিঙ্কট',
  trinken: 'ট্রিঙ্কেন',
  kaufe: 'কাউফে',
  kaufst: 'কাউফস্ট',
  kauft: 'কাউফ্ট',
  kaufen: 'কাউফেন',
  arbeite: 'আর্বাইটে',
  arbeitest: 'আর্বাইটেস্ট',
  arbeitet: 'আর্বাইটেট',
  arbeiten: 'আর্বাইটেন',
  möchte: 'ম্যোখ্টে',
  möchtest: 'ম্যোখ্টেস্ট',
  möchten: 'ম্যোখ্টেন',
  kann: 'কান',
  kannst: 'কানস্ট',
  können: 'ক্যোনেন',
  muss: 'মুস',
  musst: 'মুস্ট',
  müssen: 'ম্যুসেন',
  will: 'ভিল',
  willst: 'ভিলস্ট',
  wollen: 'ভলেন',
  soll: 'যল',
  sollen: 'যলেন',
  darf: 'ডার্ফ',
  darfst: 'ডার্ফস্ট',
  dürfen: 'ড্যুর্ফেন',
  stehe: 'শ্টেহে',
  stehst: 'শ্টেহস্ট',
  steht: 'শ্টেহ্ট',
  stehen: 'শ্টেহেন',
  lese: 'লেযে',
  liest: 'লিস্ট',
  lesen: 'লেযেন',
  schreibe: 'শ্রাইবে',
  schreibst: 'শ্রাইবস্ট',
  schreibt: 'শ্রাইব্ট',
  schreiben: 'শ্রাইবেন',
  verstehe: 'ফেয়ারশ্টেহে',
  verstehst: 'ফেয়ারশ্টেহস্ট',
  versteht: 'ফেয়ারশ্টেহ্ট',
  verstehen: 'ফেয়ারশ্টেহেন',
  helfe: 'হেল্ফে',
  hilfst: 'হিল্ফস্ট',
  hilft: 'হিল্ফ্ট',
  helfen: 'হেল্ফেন',
  nehme: 'নেমে',
  nimmst: 'নিমস্ট',
  nimmt: 'নিম্ট',
  nehmen: 'নেমেন',
  sehe: 'যেহে',
  siehst: 'যিস্ট',
  sieht: 'যিট',
  sehen: 'যেহেন',
  gebe: 'গেবে',
  gibst: 'গিবস্ট',
  gibt: 'গিব্ট',
  geben: 'গেবেন',
  schlafe: 'শ্লাফে',
  schläfst: 'শ্ল্যাফস্ট',
  schläft: 'শ্ল্যাফ্ট',
  schlafen: 'শ্লাফেন',
  werde: 'ভেয়ার্ডে',
  wirst: 'ভিয়ার্স্ট',
  wird: 'ভিয়ার্ট',
  werden: 'ভেয়ার্ডেন',

  // High-Frequency A1 Nouns, Countries, Numbers & Loanwords
  deutsch: 'ডয়চ',
  deutschland: 'ডয়চল্যান্ড',
  bangladesch: 'বাংলাদেশ',
  bengalisch: 'বেঙ্গালিশ',
  englisch: 'এংলিশ',
  dhaka: 'ঢাকা',
  berlin: 'বেয়ার্লিন',
  münchen: 'ম্যুন্শেন',
  hamburg: 'হাম্বুর্ক',
  köln: 'ক্যোল্ন',
  österreich: 'ও্যস্টারাইশ',
  name: 'নামে',
  vorname: 'ফোয়া-নামে',
  nachname: 'নাখ-নামে',
  familienname: 'ফামিলিয়েন-নামে',
  student: 'শ্টুডেন্ট',
  studentin: 'শ্টুডেন্টিন',
  lehrer: 'লেয়ারা',
  lehrerin: 'লেয়ারারিন',
  arzt: 'আর্টস্ট',
  ärztin: 'অ্যার্ৎস্টিন',
  vater: 'ফাটা',
  mutter: 'মুটা',
  eltern: 'এল্টার্ন',
  bruder: 'ব্রুডা',
  schwester: 'শ্ভেস্টা',
  familie: 'ফামিলিয়ে',
  freund: 'ফ্রয়ন্ড',
  freunde: 'ফ্রয়ন্ডে',
  kind: 'কিন্ড',
  kinder: 'কিন্ডা',
  buch: 'বুখ',
  bücher: 'ব্যুহা',
  schule: 'শুলে',
  kurs: 'কুর্স',
  deutschkurs: 'ডয়চ-কুর্স',
  unterricht: 'উন্টারিশ্ট',
  prüfung: 'প্র্যুফুং',
  ausbildung: 'আউসবিল্ডুং',
  arbeit: 'আর্বাইট',
  beruf: 'বেরুফ',
  wohnung: 'ভোনুং',
  haus: 'হাউস',
  zimmer: 'ৎসিমা',
  küche: 'ক্যুহে',
  stadt: 'শ্টাট',
  straße: 'শ্ট্রাসে',
  bahnhof: 'বানহোফ',
  zug: 'ৎসুক',
  bus: 'বুস',
  auto: 'আউটো',
  fahrrad: 'ফার্রাট',
  flughafen: 'ফ্লুকহাফেন',
  krankenhaus: 'ক্রাঙ্কেনহাউস',
  apotheke: 'আপোটেকের',
  supermarkt: 'যুপার্মার্ক্ট',
  wasser: 'ভাসা',
  kaffee: 'কাফে',
  tee: 'টে',
  brot: 'ব্রোট',
  brötchen: 'ব্র্যোটশেন',
  suppe: 'যুপে',
  käse: 'কেযে',
  obst: 'ওব্স্ট',
  gemüse: 'গেম্যুযে',
  reis: 'রাইস',
  fisch: 'ফিশ',
  fleisch: 'ফ্লাইশ',
  zeit: 'ৎসাইট',
  uhr: 'উয়া',
  jahr: 'ইয়া',
  jahre: 'ইয়ারে',
  monat: 'মোনাট',
  woche: 'ভখে',
  wochenende: 'ভখেন-এন্ডে',
  termin: 'টেয়ার্মিন',
  wetter: 'ভেটা',
  sonne: 'যনে',
  regen: 'রেগেন',
  winter: 'ভিন্টা',
  sommer: 'যমা',
  frühling: 'ফ্র্যুলিং',
  herbst: 'হেয়ার্বস্ট',
  video: 'ভিডিও',
  euro: 'অয়রো',
  herr: 'হেয়ার',
  frau: 'ফ্রাউ',
  mädchen: 'ম্যাডশেন',
  tür: 'ত্যুয়া',
  eins: 'আইন্স',
  zwei: 'ৎসভাই',
  drei: 'ড্রাই',
  vier: 'ফিয়া',
  fünf: 'ফ্যুন্ফ',
  sechs: 'যেক্স',
  sieben: 'যিবেন',
  acht: 'আখ্ট',
  neun: 'নয়ন',
  zehn: 'ৎসেন',
  elf: 'এল্ফ',
  zwölf: 'ৎসভ্যোল্ফ',
  zwanzig: 'ৎসভানৎসিশ',
  dreißig: 'ড্রাইসিশ',
  hundert: 'হুন্ডার্ট',
  bisschen: 'বিসশেন',
  niveau: 'নিভো',
  niveaus: 'নিভোস',
  leer: 'লেয়া',
  meer: 'মেয়া',
  grün: 'গ্র্যুন',
  grüne: 'গ্র্যুনে',
  grünen: 'গ্র্যুনেন',
  blau: 'ব্লাউ',
  blaue: 'ব্লাউয়ে',
  früh: 'ফ্র্যু',
  früher: 'ফ্র্যুয়া',
  frühstück: 'ফ্র্যুশট্যুক',
  frühstücken: 'ফ্র্যুশট্যুকেন',
  brüder: 'ব্র্যুডা',
  größe: 'গ্র্যোসে',
  fröhlich: 'ফ্র্যোলিশ',
  drücken: 'ড্র্যুকেন',
  budget: 'ব্যুজে',
  zwo: 'ৎসভো',
  neue: 'নয়ে',
  neues: 'নয়েস',
  neuen: 'নয়েন',
  neuer: 'নয়া',
  'w-frage': 'ভে-ফ্রাগে',
  'w-fragen': 'ভে-ফ্রাগেন',
  'e-mail': 'ই-মেইল',
  's-bahn': 'এস-বান',
  'u-bahn': 'উ-বান',
  't-shirt': 'টি-শার্ট'
};

/** Rule-based Hochdeutsch phonological transliterator for any word not in EXACT_WORDS */
function transliterateGermanWord(raw) {
  const clean = String(raw || '').trim();
  if (!clean) return '';
  if (/^\d+([.,:]\d+)?$/.test(clean)) return clean;

  const lower = clean.toLocaleLowerCase('de-DE');
  if (EXACT_WORDS[lower]) return EXACT_WORDS[lower];

  // Compound hyphenated words (e.g., E-Mail-Adresse, U-Bahn)
  if (lower.includes('-')) {
    return lower.split('-').map((p) => transliterateGermanWord(p)).join('-');
  }

  let s = lower;
  let out = '';
  let i = 0;

  while (i < s.length) {
    const rest = s.slice(i);
    const ch = s[i];
    const next = s[i + 1] || '';
    const prev = i > 0 ? s[i - 1] : '';

    const isVowel = (c) => Boolean(c) && 'aeiouäöü'.includes(c);
    const lastOut = out.slice(-1);
    const nonBaseEnd = !lastOut || /[ংঃৎঁািীুূৃেৈোৌ্]/.test(lastOut);
    const startOfSyl = i === 0 || isVowel(prev) || nonBaseEnd;

    // Multi-char Hochdeutsch clusters (longest first!)
    if (rest.startsWith('tsch')) { out += 'চ'; i += 4; continue; }
    if (rest.startsWith('tion')) { out += 'ৎসিওন'; i += 4; continue; }
    if (rest.startsWith('schr') && isVowel(rest[4] || '')) { out += 'শ্র'; i += 4; continue; }
    if (rest.startsWith('schl') && isVowel(rest[4] || '')) { out += 'শ্ল'; i += 4; continue; }
    if (rest.startsWith('sch'))  { out += 'শ'; i += 3; continue; }
    if (rest.startsWith('chs'))  { out += 'ক্স'; i += 3; continue; }
    if (rest.startsWith('pf'))   { out += 'প্ফ'; i += 2; continue; }
    if (rest.startsWith('qu'))   { out += 'ক্ভ'; i += 2; continue; }
    if (rest.startsWith('tz'))   { out += 'ৎস'; i += 2; continue; }
    if (rest.startsWith('ck'))   { out += 'ক'; i += 2; continue; }
    // ng before vowel (Buchhandlungen, Wohnungen, singen) -> consonant ঙ so following matra attaches cleanly (zero ◌!); coda ng -> ং
    if (rest.startsWith('ng'))   { out += isVowel(rest[2] || '') ? 'ঙ' : 'ং'; i += 2; continue; }
    if (rest.startsWith('nk'))   { out += 'ঙ্ক'; i += 2; continue; }
    if (rest.startsWith('ph'))   { out += 'ফ'; i += 2; continue; }
    if (rest.startsWith('th'))   { out += 'ট'; i += 2; continue; }

    // Initial sp- / st- = /ʃp/ /ʃt/
    if (i === 0 && rest.startsWith('sp')) { out += 'শ্প'; i += 2; continue; }
    if (i === 0 && rest.startsWith('st')) { out += 'শ্ট'; i += 2; continue; }

    // Onset Cr / Cl liquid clusters before a vowel (gr -> গ্র, bl -> ব্ল, etc.)
    // Guard against separable prefix boundaries (ab-rufen, auf-räumen)
    const isSepBoundary = (i === 1 && s.startsWith('ab')) || (i === 2 && s.startsWith('auf'));
    if (!isSepBoundary && rest.length >= 3 && isVowel(rest[2])) {
      const CR_MAP = { br: 'ব্র', dr: 'ড্র', fr: 'ফ্র', gr: 'গ্র', kr: 'ক্র', pr: 'প্র', tr: 'ট্র' };
      const CL_MAP = { bl: 'ব্ল', fl: 'ফ্ল', gl: 'গ্ল', kl: 'ক্ল', pl: 'প্ল' };
      const pair = rest.slice(0, 2);
      if (CR_MAP[pair]) { out += CR_MAP[pair]; i += 2; continue; }
      if (CL_MAP[pair]) { out += CL_MAP[pair]; i += 2; continue; }
    }

    // ch: back vowel (a, o, u, au) -> খ (/x/), else front -> শ/হ (/ç/)
    if (rest.startsWith('ch')) {
      const prev2 = i > 1 ? s.slice(i - 2, i) : '';
      if (prev === 'a' || prev === 'o' || prev === 'u' || prev2 === 'au') out += 'খ';
      else out += 'শ';
      i += 2;
      continue;
    }

    // Diphthongs (always use independent vowel form after another vowel/matra/non-base -> ZERO ◌!)
    if (rest.startsWith('ei') || rest.startsWith('ai')) { out += startOfSyl ? 'আই' : 'াই'; i += 2; continue; }
    if (rest.startsWith('eu') || rest.startsWith('äu')) { out += startOfSyl ? 'অয়' : 'য়'; i += 2; continue; }
    if (rest.startsWith('au')) { out += startOfSyl ? 'আউ' : 'াউ'; i += 2; continue; }
    if (rest.startsWith('ie')) { out += startOfSyl ? 'ঈ' : 'ি'; i += 2; continue; }

    // Word-final -er -> আ/য়া, -ig -> ইশ
    if (rest === 'er' && i > 1) { out += startOfSyl ? 'য়া' : 'া'; i += 2; continue; }
    if (rest === 'ig' && i > 1) { out += startOfSyl ? 'ইশ' : 'িশ'; i += 2; continue; }

    // Silent lengthening h after vowel
    if (ch === 'h' && i > 0 && isVowel(prev) && !isVowel(next)) {
      i++;
      continue;
    }

    // Doubled consonants (tt, mm, nn, ll, ss, rr, pp, ff)
    if (ch === next && !isVowel(ch)) {
      i++;
      continue;
    }

    // Vowels (initial/post-vowel/post-diacritic independent vs medial matra -> guarantees ZERO broken ◌ glyphs!)
    // Also guard standalone 'র' (not Ra-phala '্র') before Ya-phala '্য' with ZWJ (\u200D) so 'র' NEVER turns into Reph ('র্')!
    const needZwjBeforeYo = out.endsWith('র') && !out.endsWith('্র');
    if (ch === 'a') { out += startOfSyl ? 'আ' : 'া'; i++; continue; }
    if (ch === 'e') { out += startOfSyl ? 'এ' : 'ে'; i++; continue; }
    if (ch === 'i') { out += startOfSyl ? 'ই' : 'ি'; i++; continue; }
    if (ch === 'o') { out += startOfSyl ? 'ও' : 'ো'; i++; continue; }
    if (ch === 'u') { out += startOfSyl ? 'উ' : 'ু'; i++; continue; }
    if (ch === 'ä') { out += startOfSyl ? 'অ্যা' : (needZwjBeforeYo ? '\u200D্যা' : '্যা'); i++; continue; }
    if (ch === 'ö') { out += startOfSyl ? 'ও্য' : (needZwjBeforeYo ? '\u200D্যো' : '্যো'); i++; continue; }
    if (ch === 'ü') { out += startOfSyl ? 'উ্য' : (needZwjBeforeYo ? '\u200D্যু' : '্যু'); i++; continue; }
    if (ch === 'y') { out += startOfSyl ? 'ই' : 'ি'; i++; continue; }

    // Consonants with Hochdeutsch rules + final devoicing
    const atEnd = i === s.length - 1;
    switch (ch) {
      case 'b': out += atEnd ? 'প' : 'ব'; break;
      case 'd': out += atEnd ? 'ট' : 'ড'; break;
      case 'g': out += atEnd ? 'ক' : 'গ'; break;
      case 'c': out += (next === 'e' || next === 'i' || next === 'ä') ? 'ৎস' : 'ক'; break;
      case 'f': out += 'ফ'; break;
      case 'h': out += 'হ'; break;
      case 'j': out += 'ইয়'; break;
      case 'k': out += 'ক'; break;
      case 'l': out += 'ল'; break;
      case 'm': out += 'ম'; break;
      case 'n': out += 'ন'; break;
      case 'p': out += 'প'; break;
      case 'q': out += 'ক'; break;
      case 'r': out += 'র'; break;
      case 's': out += (isVowel(next) && (i === 0 || isVowel(prev))) ? 'য' : 'স'; break;
      case 'ß': out += 'স'; break;
      case 't': out += 'ট'; break;
      case 'v': out += 'ফ'; break;
      case 'w': out += 'ভ'; break;
      case 'x': out += 'ক্স'; break;
      case 'z': out += 'ৎস'; break;
      default: out += ch; break;
    }
    i++;
  }

  return out;
}

/**
 * Converts a full German word, phrase, or sentence into clean, readable standard Bengali pronunciation.
 * Preserves punctuation (., !, ?, :, ,) cleanly.
 */
export function toBanglaPron(germanText) {
  const input = String(germanText || '').trim();
  if (!input) return '';

  return input
    .split(/(\s+)/)
    .map((part) => {
      if (/^\s+$/.test(part)) return ' ';
      const m = part.match(/^([„“«»"'(\[]*)([A-Za-zÄÖÜäöüß0-9-]+)([.,!?;:„“«»"')\]—–-]*)$/);
      if (!m) return part;
      const [, lead, core, trail] = m;
      return `${lead}${transliterateGermanWord(core)}${trail}`;
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Renders the standardized, always-visible, larger-font Bengali pronunciation line
 * used consistently across ALL Deutsch Workbook modules.
 */
export function renderPronLine(germanText, esc) {
  const pron = toBanglaPron(germanText);
  if (!pron) return '';
  return `<div class="dw-pron-bn" aria-label="বাংলা উচ্চারণ"><span class="dw-pron-tag">উচ্চারণ:</span> ${esc(pron)}</div>`;
}
