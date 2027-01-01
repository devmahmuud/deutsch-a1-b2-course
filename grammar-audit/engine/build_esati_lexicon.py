#!/usr/bin/env python3
"""
Builds assets/lexicon/esati-a1-b2.json from ESATI BD courses/{a1,a2,b1,b2}.js
so EVERY German word taught across A1, A2, B1, and B2 resolves instantaneously
in the Word Inspector Bottom Sheet & Anki FSRS-5 Studio, without overriding any
rich curated entry already present in core.json or a1.json.
"""
import json
import os
import re

BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
LEX_DIR = os.path.join(BASE, "assets", "lexicon")

SEPARABLE_PREFIXES = [
    "spazieren", "zusammen", "auseinander", "zurück", "vorbei", "weiter", "wieder",
    "kennen", "heraus", "herein", "hinaus", "hinein", "herunter", "hinunter",
    "hinauf", "herauf", "fern", "nach", "über", "unter", "durch", "statt", "teil",
    "fest", "frei", "hoch", "klar", "lieb", "raus", "rein", "rück", "wach", "wohl",
    "auf", "aus", "bei", "ein", "her", "hin", "los", "mit", "vor", "weg", "ab", "an", "um", "zu"
]
INSEPARABLE_PREFIXES = ("be", "emp", "ent", "er", "ge", "miss", "ver", "zer")
NON_SEPARABLE_EXCEPTIONS = {
    "antworten", "arbeiten", "atmen", "ändern", "ärgern", "beginnen", "bekommen",
    "besuchen", "bestellen", "bestehen", "bezahlen", "benutzen", "bewerben",
    "beantworten", "bestätigen", "bedeuten", "beenden", "berichten", "beschreiben",
    "begrüßen", "befinden", "besichtigen", "beeilen", "empfehlen", "empfinden",
    "entdecken", "entschuldigen", "entscheiden", "entfernen", "erklären", "erzählen",
    "eröffnen", "ergänzen", "erlauben", "erinnern", "erreichen", "erwarten", "erhalten",
    "gefallen", "gehören", "gewinnen", "glauben", "geschehen", "verstehen", "vergessen",
    "verlieren", "verkaufen", "vermieten", "verbringen", "versuchen", "vereinbaren",
    "verlängern", "verraten", "umarmen", "unterrichten", "unterschreiben", "unternehmen",
    "unterstützen", "überzeugen", "überraschen", "übernehmen", "überlegen", "überprüfen",
    "überweisen", "übersetzen", "wiederholen", "widersprechen"
}
SEIN_VERBS = {
    "aufwachsen", "auswandern", "einwandern", "umziehen", "verreisen", "entstehen",
    "gelingen", "passieren", "geschehen", "wachsen", "steigen", "sinken", "fallen",
    "fliehen", "wandern", "reisen", "scheitern", "zurückkehren", "fortfahren",
    "einziehen", "ausziehen", "aufsteigen", "absteigen", "eintreten", "auftreten",
    "zurückkommen", "mitkommen", "ankommen", "abfahren", "losfahren", "weiterfahren"
}
POS_PREFIX = {
    "verb": "v", "modal": "m", "noun": "n", "adj": "adj", "adv": "adv",
    "pron": "pron", "art": "art", "prep": "prep", "conj": "conj",
    "num": "num", "expr": "expr", "part": "part"
}
ART_TO_GENDER = {"der": "m", "die": "f", "das": "n"}


def infer_verb_vf(inf, is_refl=False, gov_prep=""):
    lw = inf.lower()
    vf = {"aux": "s" if lw in SEIN_VERBS else "h"}
    if is_refl:
        vf["case"] = f"Refl + {gov_prep}" if gov_prep else "Refl"
    elif gov_prep:
        vf["case"] = f"+ {gov_prep}"

    if lw in NON_SEPARABLE_EXCEPTIONS:
        if any(lw.startswith(p) for p in INSEPARABLE_PREFIXES):
            vf["insep"] = True
        return vf

    for p in INSEPARABLE_PREFIXES:
        if lw.startswith(p) and len(lw) >= len(p) + 4:
            vf["insep"] = True
            return vf

    for p in SEPARABLE_PREFIXES:
        if lw.startswith(p) and len(lw) >= len(p) + 4:
            # Make sure remainder looks like a German verb infinitive
            rem = lw[len(p):]
            if re.search(r"(en|ern|eln|tun|sein)$", rem):
                vf["sep"] = p
                return vf
    return vf


def load_existing():
    existing_ids = set()
    existing_exact = set()
    for fn in ("core.json", "a1.json"):
        p = os.path.join(LEX_DIR, fn)
        if not os.path.exists(p):
            continue
        with open(p, encoding="utf-8") as f:
            data = json.load(f)
        for e in data.get("entries", []):
            existing_ids.add(e["id"])
            existing_exact.add(e["w"])
    return existing_ids, existing_exact


def parse_vocab_piece(raw_de, en, bn, level):
    """Parse one clean vocabulary phrase into zero, one, or two canonical lexicon entries."""
    raw_de = raw_de.strip()
    en = en.strip()
    bn = bn.strip()
    if not raw_de:
        return []

    # Skip full sentences / ellipsis phrases / question prompts
    if any(ch in raw_de for ch in ("?", "!", "…", "...")):
        return []
    if raw_de.endswith(".") and not raw_de.endswith("(Pl.)"):
        return []

    meaning = f"{bn} ({en})" if (bn and en) else (bn or en)
    if not meaning:
        return []

    # Split dual-gender / dual-item entries like "der Chef / die Chefin" or "brutto / netto"
    if " / " in raw_de:
        parts_de = [p.strip() for p in raw_de.split(" / ") if p.strip()]
        parts_en = [p.strip() for p in en.split(" / ")] if " / " in en else [en] * len(parts_de)
        parts_bn = [p.strip() for p in bn.split(" / ")] if " / " in bn else [bn] * len(parts_de)
        out = []
        for idx, pd in enumerate(parts_de):
            pe = parts_en[idx] if idx < len(parts_en) else en
            pb = parts_bn[idx] if idx < len(parts_bn) else bn
            out.extend(parse_vocab_piece(pd, pe, pb, level))
        return out

    # 1. Noun with article: "der Bahnhof", "die Eltern (Pl.)", "das Homeoffice"
    m_noun = re.match(r"^(der|die|das)\s+([A-ZÄÖÜ][A-Za-zÄÖÜäöüß-]+)(?:\s*(\(Pl\.\)))?$", raw_de)
    if m_noun:
        art, word, is_pl = m_noun.group(1).lower(), m_noun.group(2), bool(m_noun.group(3))
        entry = {
            "id": f"n:{word}",
            "w": word,
            "pos": "noun",
            "a": art,
            "g": "pl" if is_pl else ART_TO_GENDER[art],
            "m": meaning,
            "lv": level,
        }
        if is_pl:
            entry["pl"] = f"die {word}"
            entry["tip"] = "এই শব্দটি সাধারণত বহুবচনে (Plural) ব্যবহৃত হয়।"
        return [entry]

    # 2. Reflexive verb: "sich entscheiden", "sich gewöhnen an", "sich bewerben um"
    m_refl = re.match(r"^sich\s+([a-zäöüß]+(?:en|ern|eln))(?:\s+([a-zäöüß]+))?$", raw_de)
    if m_refl:
        inf, gov = m_refl.group(1), m_refl.group(2) or ""
        tip = f"Reflexives Verb: {raw_de}" + (f" (প্রিপজিশন: {gov})" if gov else "")
        return [{
            "id": f"v:{inf}",
            "w": inf,
            "pos": "verb",
            "m": meaning,
            "vf": infer_verb_vf(inf, is_refl=True, gov_prep=gov),
            "tip": tip,
            "lv": level,
        }]

    # 3. Verb + preposition: "warten auf", "teilnehmen an", "achten auf"
    m_vprep = re.match(r"^([a-zäöüß]{4,}(?:en|ern|eln))\s+(an|auf|aus|bei|für|gegen|in|mit|nach|über|um|von|vor|zu)$", raw_de)
    if m_vprep and en.lower().startswith("to "):
        inf, gov = m_vprep.group(1), m_vprep.group(2)
        return [{
            "id": f"v:{inf}",
            "w": inf,
            "pos": "verb",
            "m": meaning,
            "vf": infer_verb_vf(inf, is_refl=False, gov_prep=gov),
            "tip": f"স্থায়ী প্রিপজিশনসহ ক্রিয়া: {raw_de}",
            "lv": level,
        }]

    # 4. Single word entry
    if re.match(r"^[A-Za-zÄÖÜäöüß-]+$", raw_de) and len(raw_de) >= 2:
        # Capitalized single word (noun without article in vocab or proper noun/greeting)
        if raw_de[0].isupper():
            # Keep greetings/expressions lowercase-classified or expr
            if raw_de.lower() in {"hallo", "tschüss", "danke", "bitte", "prosit"}:
                return [{
                    "id": f"expr:{raw_de.lower()}",
                    "w": raw_de,
                    "pos": "expr",
                    "m": meaning,
                    "lv": level,
                }]
            return [{
                "id": f"n:{raw_de}",
                "w": raw_de,
                "pos": "noun",
                "m": meaning,
                "lv": level,
            }]

        # Lowercase single word: verb vs conj/prep/adv/adj
        if re.search(r"(en|ern|eln)$", raw_de) and len(raw_de) >= 4 and (en.lower().startswith("to ") or " / to " in en.lower()):
            return [{
                "id": f"v:{raw_de}",
                "w": raw_de,
                "pos": "verb",
                "m": meaning,
                "vf": infer_verb_vf(raw_de),
                "lv": level,
            }]

        # Conjunctions / prepositions / adverbs / adjectives heuristic
        en_low = en.lower()
        if any(k in en_low for k in ("because", "although", "whereas", "while", "after", "before", "unless", "so that", "neither", "either", "both", "however", "therefore", "nevertheless", "moreover", "consequently")):
            pos = "conj"
        elif any(k in en_low for k in ("despite", "during", "because of", "instead of", "within", "outside", "due to", "according to")):
            pos = "prep"
        elif raw_de.endswith(("weise", "mals", "wärts", "her", "hin")) or en_low.endswith("ly"):
            pos = "adv"
        else:
            pos = "adj"

        return [{
            "id": f"{POS_PREFIX[pos]}:{raw_de}",
            "w": raw_de,
            "pos": pos,
            "m": meaning,
            "lv": level,
        }]

    return []


def main():
    existing_ids, existing_exact = load_existing()
    seen_ids = set(existing_ids)
    seen_exact = set(existing_exact)
    entries = []

    for lvl in ("A1", "A2", "B1", "B2"):
        path = os.path.join(BASE, "courses", f"{lvl.lower()}.js")
        txt = open(path, encoding="utf-8").read()
        m = re.search(r"=\s*(\{.*\})\s*;?\s*$", txt, re.S)
        data = json.loads(m.group(1))
        for mod in data["M"]:
            for row in mod.get("vocab", []):
                parts = row.split("|")
                if len(parts) < 3:
                    continue
                for e in parse_vocab_piece(parts[0], parts[1], parts[2], lvl):
                    # Preserve curated core.json / a1.json entries as highest authority!
                    if e["id"] in seen_ids or e["w"] in seen_exact:
                        continue
                    seen_ids.add(e["id"])
                    seen_exact.add(e["w"])
                    entries.append(e)

    entries.sort(key=lambda x: (x["lv"], x["id"]))
    out = {
        "shard": "esati",
        "schemaVersion": 2,
        "entries": entries,
    }
    os.makedirs(LEX_DIR, exist_ok=True)
    out_path = os.path.join(LEX_DIR, "esati-a1-b2.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    counts = {}
    for e in entries:
        counts[e["lv"]] = counts.get(e["lv"], 0) + 1
    print(f"Generated {out_path}: {len(entries)} new A1–B2 entries ({os.path.getsize(out_path):,} bytes) | breakdown={counts}")


if __name__ == "__main__":
    main()
