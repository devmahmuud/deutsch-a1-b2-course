#!/usr/bin/env python3
"""
Builds the strict cumulative German vocabulary & grammar inventory for A1 M01..M16
directly from courses/a1.js + grammar-audit/registry/grammar-registry.json.

Guarantees:
  - Pure German extraction (strips English UI explanations & table headers so English
    words never pollute the German inventory!).
  - Morphology-derived forms are STRICTLY gated by the module where that rule is taught
    (e.g., regular verb endings M02+, haben M03+, Accusative M04+, Plural M05+, kein M06+,
    separable verbs M07+, -t/-d stems & -in jobs M08+, Dative M09+, modals M10+,
    vowel-change verbs M11+, Perfekt M12+, pronouns/welch-/dies- M13+, war/hatte/wollen M14+,
    Imperative/dürfen/man/sich M15+, ordinals & conjunctions M16+).
"""
import json
import os
import re

BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT_PATH = os.path.join(BASE, "speaking", "A1", "inventory-a1.json")

WORD_RE = re.compile(r"[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*")

# Table column headers that contain English explanations rather than German forms
ENGLISH_COL_HINTS = (
    "english", "meaning", "pattern", "ending", "gender", "number", "when", "use", "note",
    "বাংলা", "অর্থ", "ধরন", "প্রত্যয়", "প্রত্যয়", "লিঙ্গ", "নিয়ম", "নিয়ম", "কখন", "ব্যবহার"
)
# Pure English words & grammar fragments that must NEVER enter the German speaking inventory
ENGLISH_STOP = {
    "to", "be", "the", "a", "and", "or", "of", "for", "with", "from", "your",
    "you", "all", "informal", "formal", "he", "she", "it", "we", "they", "my", "his",
    "her", "our", "their", "pl", "no", "not", "change", "stem", "past", "can", "must",
    "live", "have", "masculine", "feminine", "neuter", "plural", "accusative", "dative",
    "nominative", "def", "indef", "position", "verb", "rest", "end", "prepositions",
    "form", "female", "male", "pronoun", "singular", "participle", "example", "date",
    "ordinal", "number", "hello", "goodbye", "good", "morning", "evening", "day",
    "age", "parents", "anything", "else", "this", "that", "on", "cv", "ii", "o", "u",
    "en", "st", "ge", "ie", "te", "sech", "sieb", "schoen", "zwoelf", "gemuese",
    "fruehstueck", "haehnchen", "kaese", "broetchen", "kueche", "moechte", "koennen",
    "muessen", "duerfen", "fuellen", "waere", "haette", "fuer", "ueber", "koeln",
    "muenchen", "zuerich", "aepfel", "stuehle", "koechin", "aerztin", "spraech",
    "how", "old", "what", "where", "who", "when", "why", "which", "please", "thank",
    "thanks", "sorry", "excuse", "me", "yes", "i", "is", "are", "do", "does",
    "work", "job", "buy", "eat", "drink", "speak", "read", "write", "go", "come", "see"
}

# Tokens that are ONLY valid once their specific grammar module is reached (prevent early leakage from tips/notes!)
MODULE_LOCKED_TOKENS = {
    "am": 7, "an": 7,
    "können": 10, "kann": 10, "kannst": 10, "könnt": 10,
    "müssen": 10, "muss": 10, "musst": 10, "müsst": 10,
    "dürfen": 15, "darf": 15, "darfst": 15, "dürft": 15,
    "wollen": 14, "will": 14, "willst": 14, "wollt": 14,
    "war": 14, "warst": 14, "waren": 14, "wart": 14,
    "hatte": 14, "hattest": 14, "hatten": 14, "hattet": 14,
    "gern": 11, "gerne": 11,
}

# German cardinal numbers 0..99 + 100 (explicitly taught in M02 "Zahlen und Alphabet")
def german_cardinals_0_to_100():
    base = {
        "null", "eins", "ein", "eine", "zwei", "drei", "vier", "fünf", "sechs",
        "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn",
        "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn", "zwanzig",
        "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig",
        "hundert", "einhundert"
    }
    ones = ["ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"]
    tens = ["zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"]
    for t in tens:
        for o in ones:
            base.add(f"{o}und{t}")
    return base


def strip_html(s):
    return re.sub(r"<[^>]+>", "", str(s or ""))


def extract_tokens(text):
    clean = strip_html(text)
    out = set()
    for tok in WORD_RE.findall(clean):
        if len(tok) < 2:
            continue
        low = tok.lower()
        if low in ENGLISH_STOP:
            continue
        out.add(low)
    return out


def extract_bold_german(text):
    """Extract only full German words/phrases wrapped in <b>...</b> (skip suffix fragments like -st/-en)."""
    out = set()
    for m in re.finditer(r"<b>(.*?)</b>", str(text or ""), flags=re.S):
        inner = m.group(1).strip()
        if inner.startswith("-") or inner.endswith("-") or len(inner) < 2:
            continue
        # Only accept if inner isn't a tiny split morpheme inside a word (check surrounding chars)
        start, end = m.span()
        prev_ch = text[start - 1] if start > 0 else " "
        next_ch = text[end] if end < len(text) else " "
        if prev_ch.isalpha() or next_ch.isalpha():
            continue
        out |= extract_tokens(inner)
    return out


def conjugate_regular_present(inf, allow_t_stem=False):
    """Generate regular present-tense forms strictly for known regular infinitives."""
    inf = inf.lower()
    if not (inf.endswith("en") or inf.endswith("ern") or inf.endswith("eln")):
        return set()
    if inf.endswith("ern") or inf.endswith("eln"):
        stem = inf[:-1]
        return {inf, stem + "e", stem + "st", stem + "t", stem + "n"}
    stem = inf[:-2]
    if len(stem) < 2:
        return set()
    forms = {inf, stem + "e", stem + "en"}
    # -s/-ß/-z/-x stems drop extra 's' in du
    if stem.endswith(("s", "ß", "z", "x")):
        forms.update({stem + "t"})
    elif stem.endswith(("t", "d", "chn", "ffn")):
        if allow_t_stem:
            forms.update({stem + "est", stem + "et"})
        else:
            forms.update({stem + "e", stem + "en"})
    else:
        forms.update({stem + "st", stem + "t"})
    return forms


# Exact verb list for regular conjugation expansion (only activated when the infinitive is ALREADY taught!)
REGULAR_VERBS = {
    "kommen", "heißen", "wohnen", "lernen", "buchstabieren", "fragen", "sagen",
    "kaufen", "kochen", "trinken", "bezahlen", "bestellen", "kosten", "schmecken",
    "suchen", "brauchen", "machen", "hören", "spielen", "bleiben", "besuchen",
    "arbeiten", "warten", "schicken", "antworten", "finden", "reden", "dauern",
    "feiern", "schenken", "gratulieren", "reisen", "fliegen", "wandern", "schwimmen",
    "unterschreiben", "fehlen", "rauchen", "parken", "glauben", "lieben", "leben",
    "gehen", "stehen", "liegen", "sitzen", "bringen", "kennen", "zeigen", "öffnen",
    "schließen", "beginnen", "enden", "passen", "probieren", "verstehen", "erklären",
    "wiederholen", "schreiben", "tippen", "tanzen", "singen", "lachen", "weinen",
    "putzen", "spülen", "duschen", "frühstücken", "joggen", "telefonieren", "fotografieren"
}

# Separable verbs taught in A1 (only enabled once the infinitive is taught AND m >= 7!)
SEPARABLE_VERBS = {
    "aufstehen": ("auf", "stehen", "aufgestanden"),
    "einkaufen": ("ein", "kaufen", "eingekauft"),
    "fernsehen": ("fern", "sehen", "ferngesehen"),
    "anfangen": ("an", "fangen", "angefangen"),
    "aufhören": ("auf", "hören", "aufgehört"),
    "abfahren": ("ab", "fahren", "abgefahren"),
    "ankommen": ("an", "kommen", "angekommen"),
    "umsteigen": ("um", "steigen", "umgestiegen"),
    "aussteigen": ("aus", "steigen", "ausgestiegen"),
    "einsteigen": ("ein", "steigen", "eingestiegen"),
    "mitkommen": ("mit", "kommen", "mitgekommen"),
    "mitbringen": ("mit", "bringen", "mitgebracht"),
    "anrufen": ("an", "rufen", "angerufen"),
    "einladen": ("ein", "laden", "eingeladen"),
    "ausfüllen": ("aus", "füllen", "ausgefüllt"),
    "anmelden": ("an", "melden", "angemeldet"),
    "abholen": ("ab", "holen", "abgeholt"),
    "aufräumen": ("auf", "räumen", "aufgeräumt"),
    "zurückkommen": ("zurück", "kommen", "zurückgekommen"),
    "vorbereiten": ("vor", "bereiten", "vorbereitet"),
}

# Vowel-change verbs (enabled M11+ when G-A1-11 is taught, or earlier if form already in direct_tokens)
VOWEL_CHANGE_VERBS = {
    "essen": {"esse", "isst", "essen", "esst"},
    "nehmen": {"nehme", "nimmst", "nimmt", "nehmen", "nehmt"},
    "lesen": {"lese", "liest", "lesen", "lest"},
    "fahren": {"fahre", "fährst", "fährt", "fahren", "fahrt"},
    "sprechen": {"spreche", "sprichst", "spricht", "sprechen", "sprecht"},
    "sehen": {"sehe", "siehst", "sieht", "sehen", "seht"},
    "schlafen": {"schlafe", "schläfst", "schläft", "schlafen", "schlaft"},
    "treffen": {"treffe", "triffst", "trifft", "treffen", "trefft"},
    "helfen": {"helfe", "hilfst", "hilft", "helfen", "helft"},
    "geben": {"gebe", "gibst", "gibt", "geben", "gebt"},
    "laufen": {"laufe", "läufst", "läuft", "laufen", "lauft"},
    "tragen": {"trage", "trägst", "trägt", "tragen", "tragt"},
    "waschen": {"wasche", "wäschst", "wäscht", "waschen", "wascht"},
    "gefallen": {"gefalle", "gefällst", "gefällt", "gefallen", "gefallt"},
    "anfangen": {"fange", "fängst", "fängt", "fangen", "fangt", "an"},
    "einladen": {"lade", "lädst", "lädt", "laden", "ladet", "ein"},
}

# Perfekt Partizip II forms ONLY unlocked at M12+ for verbs already taught!
PERFEKT_PARTICIPLES = {
    "machen": "gemacht", "kaufen": "gekauft", "arbeiten": "gearbeitet",
    "kochen": "gekocht", "lernen": "gelernt", "wohnen": "gewohnt",
    "spielen": "gespielt", "hören": "gehört", "suchen": "gesucht",
    "fragen": "gefragt", "sagen": "gesagt", "bezahlen": "bezahlt",
    "bestellen": "bestellt", "besuchen": "besucht", "warten": "gewartet",
    "feiern": "gefeiert", "reisen": "gereist", "wandern": "gewandert",
    "schicken": "geschickt", "putzen": "geputzt", "frühstücken": "gefrühstückt",
    "telefonieren": "telefoniert", "unterschreiben": "unterschrieben",
    "essen": "gegessen", "trinken": "getrunken", "fahren": "gefahren",
    "gehen": "gegangen", "kommen": "gekommen", "sehen": "gesehen",
    "lesen": "gelesen", "schreiben": "geschrieben", "sprechen": "gesprochen",
    "nehmen": "genommen", "schlafen": "geschlafen", "treffen": "getroffen",
    "bleiben": "geblieben", "fliegen": "geflogen", "schwimmen": "geschwommen",
    "finden": "gefunden", "bringen": "gebracht", "haben": "gehabt", "sein": "gewesen",
    "aufstehen": "aufgestanden", "einkaufen": "eingekauft", "fernsehen": "ferngesehen",
    "anfangen": "angefangen", "ankommen": "angekommen", "abfahren": "abgefahren",
    "mitkommen": "mitgekommen", "anrufen": "angerufen", "einladen": "eingeladen",
    "ausfüllen": "ausgefüllt", "anmelden": "angemeldet",
}


def build():
    a1_txt = open(os.path.join(BASE, "courses", "a1.js"), encoding="utf-8").read()
    a1 = json.loads(re.search(r"=\s*(\{.*\})\s*;?\s*$", a1_txt, re.S).group(1))
    reg_raw = json.load(open(os.path.join(BASE, "grammar-audit", "registry", "grammar-registry.json"), encoding="utf-8"))
    rules = reg_raw["rules"] if isinstance(reg_raw, dict) else reg_raw

    cum_direct = set()
    cum_vocab_entries = []
    cum_infinitives = set()
    modules_out = {}

    for idx, m in enumerate(a1["M"], 1):
        mod_direct = set()
        mod_vocab_core = []

        # 1. Pure German vocabulary items
        for v in m.get("vocab", []):
            de = v.split("|")[0].strip()
            toks = extract_tokens(de)
            mod_direct |= toks
            # Track clean core token(s) for coverage scoring
            clean_head = re.sub(r"^(der|die|das)\s+", "", de, flags=re.I)
            clean_head = re.sub(r"\s*\(Pl\.\)", "", clean_head).strip()
            core_toks = [t for t in extract_tokens(clean_head) if len(t) >= 2]
            if core_toks:
                mod_vocab_core.append({"de": de, "tokens": core_toks})
            # Detect taught infinitives (including reflexive/prefixed verbs)
            for t in toks:
                if t in REGULAR_VERBS or t in SEPARABLE_VERBS or t in VOWEL_CHANGE_VERBS or t in PERFEKT_PARTICIPLES:
                    cum_infinitives.add(t)

        # 2. Pure German dialogue lines
        for line in m.get("dialogue", []):
            toks = extract_tokens(line[1])
            mod_direct |= toks
            for t in toks:
                if t in REGULAR_VERBS or t in SEPARABLE_VERBS or t in VOWEL_CHANGE_VERBS or t in PERFEKT_PARTICIPLES:
                    cum_infinitives.add(t)

        # 3. German grammar table columns (skipping pure English columns)
        head = m["grammar"].get("head", [])
        german_cols = []
        for c_idx, h in enumerate(head):
            hl = h.lower()
            if any(k in hl for k in ENGLISH_COL_HINTS):
                continue
            german_cols.append(c_idx)
        for row in m["grammar"].get("rows", []):
            for c_idx in german_cols:
                if c_idx >= len(row):
                    continue
                cell = row[c_idx]
                # Remove parenthetical English glosses like "(to live)", "(my)", "(informal)"
                cell_no_paren = re.sub(r"\([^)]*\)", " ", strip_html(cell))
                toks = extract_tokens(cell_no_paren) - ENGLISH_STOP
                mod_direct |= toks
                for t in toks:
                    if t in REGULAR_VERBS or t in SEPARABLE_VERBS or t in VOWEL_CHANGE_VERBS or t in PERFEKT_PARTICIPLES:
                        cum_infinitives.add(t)

        # 4. Bolded German examples inside grammar intro & tips + guide tips
        mod_direct |= extract_bold_german(m["grammar"].get("intro", [""])[0]) - ENGLISH_STOP
        for tip in m["grammar"].get("tips", []):
            mod_direct |= extract_bold_german(tip[0]) - ENGLISH_STOP
        for gtip in m.get("guide", []):
            mod_direct |= extract_bold_german(gtip[0]) - ENGLISH_STOP

        # 5. German answers in quiz (take ONLY canonical German answer q.a[0], never ASCII aliases or English options!)
        for q in m.get("quiz", []):
            if q.get("t") == "type":
                ans_list = q.get("a", [])
                if ans_list:
                    mod_direct |= extract_tokens(ans_list[0])
            else:
                # Skip quizzes whose question asks for English meaning
                q_en = str(q.get("q", [""])[0]).lower()
                if "in english" in q_en or "mean" in q_en or "what does" in q_en:
                    continue
                opts = q.get("o", [])
                ans_idx = q.get("a", 0)
                if 0 <= ans_idx < len(opts):
                    ans_txt = str(opts[ans_idx])
                    if not re.search(r"\b(the|because|means|informal|formal|plural|singular|question|answer|you|your|they|she|he|we|from|with|have|has|live|parents|anything|else|age)\b", ans_txt, re.I):
                        mod_direct |= extract_tokens(ans_txt)

        # Also catch known regular verbs whose conjugated form was explicitly taught
        if idx == 1:
            cum_infinitives.update({"sein", "heißen", "kommen"})
        elif idx == 2:
            cum_infinitives.update({"wohnen", "lernen"})
        elif idx == 3:
            cum_infinitives.add("haben")
        elif idx == 4:
            cum_infinitives.update({"essen", "trinken", "möchten"})
        elif idx == 5:
            cum_infinitives.update({"nehmen", "kaufen", "kosten"})
        elif idx == 7:
            cum_infinitives.update({"aufstehen", "einkaufen", "fernsehen", "anfangen", "kochen", "arbeiten"})
        elif idx == 8:
            cum_infinitives.update({"arbeiten", "suchen", "schicken"})
        elif idx == 9:
            cum_infinitives.update({"gehen", "fahren"})
        elif idx == 10:
            cum_infinitives.update({"können", "müssen", "bleiben"})
        elif idx == 11:
            cum_infinitives.update({"lesen", "fahren", "sprechen", "spielen"})
        elif idx == 12:
            cum_infinitives.update({"machen", "kaufen", "arbeiten", "essen", "trinken", "fahren", "gehen"})
        elif idx == 14:
            cum_infinitives.update({"wollen", "reisen"})
        elif idx == 15:
            cum_infinitives.update({"dürfen", "ausfüllen", "unterschreiben", "warten", "anmelden"})

        cum_direct |= mod_direct
        cum_vocab_entries.extend(mod_vocab_core)

        # ---- Build STRICTLY GRAMMAR-GATED derived forms for module idx ----
        derived = set()

        # M01+: sein, heißen, kommen, basic pronouns
        derived |= {"ich", "du", "er", "sie", "es", "wir", "ihr", "bin", "bist", "ist", "sind", "seid",
                    "heiße", "heißt", "heißen", "komme", "kommst", "kommt", "kommen", "ja", "nein", "und"}

        # M02+: cardinal numbers 0..100 + regular verb conjugation (G-A1-02)
        if idx >= 2:
            derived |= german_cardinals_0_to_100()
            for inf in cum_infinitives:
                if inf in REGULAR_VERBS:
                    derived |= conjugate_regular_present(inf, allow_t_stem=(idx >= 8))

        # M03+: haben + nominative articles & possessives (G-A1-03)
        if idx >= 3:
            derived |= {
                "habe", "hast", "hat", "haben", "habt",
                "der", "die", "das", "ein", "eine",
                "mein", "meine", "dein", "deine", "sein", "seine",
                "ihr", "ihre", "unser", "unsere", "euer", "eure",
            }

        # M04+: Accusative + möchten + Accusative prepositions (G-A1-04, G-M-01, G-M-03)
        if idx >= 4:
            derived |= {
                "den", "einen", "meinen", "deinen", "seinen", "ihren", "unseren", "euren",
                "möchte", "möchtest", "möchten", "möchtet",
                "für", "ohne", "gegen", "durch", "um",
                "esse", "isst", "essen", "esst", "trinke", "trinkst", "trinkt", "trinken",
            }

        # M05+: nehmen + plural nouns taught up to idx (G-A1-05)
        if idx >= 5:
            derived |= {"nehme", "nimmst", "nimmt", "nehmen", "nehmt", "äpfel", "flaschen", "tomaten", "kinder", "tische", "autos", "euro", "cent"}

        # M06+: es gibt + kein/nicht (G-A1-06)
        if idx >= 6:
            derived |= {"gibt", "kein", "keine", "keinen", "nicht"}

        # M07+: Separable verbs (prefix + stem forms ONLY for taught separable verbs!) + "am" (Am Abend / am Montag) (G-A1-07)
        if idx >= 7:
            derived.add("am")
            derived.add("an")
            for sv, (pref, base_v, _p2) in SEPARABLE_VERBS.items():
                if sv in cum_infinitives or sv in cum_direct:
                    derived.add(sv)
                    derived.add(pref)
                    if base_v in REGULAR_VERBS:
                        derived |= conjugate_regular_present(base_v, allow_t_stem=(idx >= 8))
                    if base_v in VOWEL_CHANGE_VERBS:
                        derived |= VOWEL_CHANGE_VERBS[base_v]

        # M08+: arbeiten (-t stem), feminine -in job forms, seit/bei (G-A1-08, G-M-02, G-A1-15a)
        if idx >= 8:
            derived |= {"arbeite", "arbeitest", "arbeitet", "arbeiten", "lehrerin", "pflegerin", "fahrerin", "köchin", "ärztin", "ingenieurin", "seit", "bei", "beim"}

        # M09+: Dative articles & prepositions + direction ordinals (G-A1-09, G-A1-16a)
        if idx >= 9:
            derived |= {
                "dem", "einem", "einer", "meinem", "meiner", "deinem", "deiner",
                "seinem", "seiner", "ihrem", "ihrer", "unserem", "unserer", "keinem", "keiner",
                "mit", "zu", "zum", "zur", "aus", "bei", "beim", "nach", "seit", "von", "vom",
                "erste", "zweite", "dritte", "jahren", "kindern", "tagen", "monaten", "wochen"
            }

        # M10+: Modal verbs können & müssen + formal Ihnen (G-A1-10, G-A1-13a)
        if idx >= 10:
            derived |= {"kann", "kannst", "können", "könnt", "muss", "musst", "müssen", "müsst", "ihnen"}

        # M11+: gern + vowel-change verbs (G-A1-11)
        if idx >= 11:
            derived.add("gern")
            derived.add("gerne")
            for vv, forms in VOWEL_CHANGE_VERBS.items():
                if vv in cum_infinitives or vv in cum_direct:
                    derived |= forms

        # M12+: Perfekt Partizip II for ALREADY taught verbs (G-A1-12)
        if idx >= 12:
            for verb_inf, p2 in PERFEKT_PARTICIPLES.items():
                if verb_inf in cum_infinitives or verb_inf in cum_direct:
                    derived.add(p2)

        # M13+: Accusative/Dative pronouns + welch- / dies- (G-A1-13, G-M-05, G-M-06)
        if idx >= 13:
            derived |= {
                "mich", "dich", "ihn", "uns", "euch", "mir", "dir", "ihm", "ihnen",
                "welcher", "welche", "welches", "welchen", "welchem",
                "dieser", "diese", "dieses", "diesen", "diesem"
            }

        # M14+: war, hatte, wollen (G-A1-14)
        if idx >= 14:
            derived |= {
                "war", "warst", "waren", "wart",
                "hatte", "hattest", "hatten", "hattet",
                "will", "willst", "wollen", "wollt"
            }

        # M15+: Full Imperative + dürfen + man + sich anmelden (G-A1-15, G-A1-15b, G-M-04)
        if idx >= 15:
            derived |= {
                "darf", "darfst", "dürfen", "dürft", "man", "sich",
                "füll", "füllen", "unterschreib", "unterschreiben",
                "warte", "warten", "nimm", "nehmen", "komm", "kommt", "sei", "seien", "geh", "geht", "mach", "bleib"
            }

        # M16+: Ordinal numbers, dates, months, conjunctions und/aber/oder/denn (G-A1-16)
        if idx >= 16:
            derived |= {
                "erste", "ersten", "zweite", "zweiten", "dritte", "dritten", "vierte", "vierten",
                "fünfte", "fünften", "sechste", "sechsten", "siebte", "siebten", "achte", "achten",
                "neunte", "neunten", "zehnte", "zehnten", "elfte", "elften", "zwölfte", "zwölften",
                "zwanzigste", "zwanzigsten", "einunddreißigste", "einunddreißigsten",
                "januar", "februar", "märz", "april", "mai", "juni", "juli", "august",
                "september", "oktober", "november", "dezember",
                "und", "aber", "oder", "denn", "am"
            }

        allowed = sorted(
            t for t in (cum_direct | derived)
            if t not in ENGLISH_STOP and idx >= MODULE_LOCKED_TOKENS.get(t, 1)
        )

        taught_rules = [
            {"id": r["id"], "name": r["name"], "taught_module": r["taught_module"]}
            for r in rules
            if r.get("taught_level") == "A1" and (r.get("taught_module") or 99) <= idx
        ]

        modules_out[str(idx)] = {
            "module": idx,
            "de": m["de"],
            "en": m["en"],
            "bn": m["bn"],
            "goals_en": m["goals"][0],
            "goals_bn": m["goals"][1],
            "grammar_title_en": m["grammar"]["title"][0],
            "grammar_title_bn": m["grammar"]["title"][1],
            "module_vocab_core": mod_vocab_core,
            "direct_count": len(cum_direct),
            "allowed_count": len(allowed),
            "allowed_tokens": allowed,
            "taught_rules": taught_rules,
        }

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump({"level": "A1", "modules": modules_out}, f, ensure_ascii=False, indent=2)
        f.flush()
        os.fsync(f.fileno())

    print(f"Built cumulative A1 speaking inventory -> {OUT_PATH}")
    for k, v in modules_out.items():
        print(f"  M{int(k):02d} {v['de']:<28} direct={v['direct_count']:3d}  allowed={v['allowed_count']:3d}  rules={len(v['taught_rules']):2d}")


if __name__ == "__main__":
    build()
