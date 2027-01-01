#!/usr/bin/env python3
"""
Strict Zero-Leak Python Verification Engine for A1–B2 Speaking Milestone Files.

Verifies EVERY single speaking sentence, AI examiner question (q_de), and acceptable
alternative (alt) in speaking/A1/source/m01.json..m16.json against:
  1. NEW_WORD: every German token must exist in the module's cumulative allowed inventory.
  2. FUTURE_GRAMMAR: zero matches against any rule with taught_module > N or level != A1,
     PLUS 7 structural syntax detectors (early modals, early Perfekt, early Präteritum,
     early Dative prepositions, A2+ subordinating clauses weil/dass/wenn/obwohl,
     Konjunktiv II / Passive / um..zu, early dürfen/man/sich).
  3. COVERAGE & QUALITY: target sentence bounds (25..40), sections A/B/C/D (+ E for M02+),
     zero duplicate German sentences, non-empty Bengali meaning & grammar tag,
     max sentence word length, module core vocabulary coverage (>=60%), and spiral review ratio.

Run `--self-test` to prove that planted leaks are caught with 100% precision.
"""
import argparse
import json
import os
import re
import sys

BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
INV_PATH = os.path.join(BASE, "speaking", "A1", "inventory-a1.json")
REG_PATH = os.path.join(BASE, "grammar-audit", "registry", "grammar-registry.json")
SRC_DIR = os.path.join(BASE, "speaking", "A1", "source")

SLOT_RE = re.compile(r"\[[^\]]+\]")
WORD_RE = re.compile(r"[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*")
DIGIT_RE = re.compile(r"^\d+(?:[.,:]\d+)?$")

# Target sentence counts per module (25..40, total ~520)
TARGET_COUNTS = {
    1: (25, 25), 2: (26, 28), 3: (28, 30), 4: (28, 32),
    5: (28, 32), 6: (30, 34), 7: (30, 34), 8: (30, 34),
    9: (32, 36), 10: (32, 36), 11: (32, 36), 12: (34, 38),
    13: (34, 38), 14: (34, 38), 15: (36, 40), 16: (38, 42),
}

# Structural syntax leak detectors beyond regex word lists
STRUCTURAL_DETECTORS = [
    ("STRUCT-SUBORD", 99, "A2+ Subordinating clause (weil/dass/wenn/obwohl/während/bevor/nachdem/damit/falls)",
     re.compile(r"\b(weil|dass|wenn|obwohl|während|bevor|nachdem|damit|falls|sofern|seitdem|solange|sobald|obgleich)\b", re.I)),
    ("STRUCT-KONJ2", 99, "A2+ Konjunktiv II (würde/hätte/wäre/könnte/sollte)",
     re.compile(r"\b(würde|würdest|würden|hätte|hättest|hätten|wäre|wärest|wären|könnte|könntest|könnten|sollte|solltest|sollten)\b", re.I)),
    ("STRUCT-PASSIVE", 99, "A2+ Passive / Future werden",
     re.compile(r"\b(werde|wirst|wird|werden|wurde|wurdest|wurden)\b", re.I)),
    ("STRUCT-UMZU", 99, "A2+ um … zu infinitive clause",
     re.compile(r"\bum\b[^.?!]*\bzu\s+[a-zäöüß]+en\b", re.I)),
    ("STRUCT-MODAL", 10, "Modal verb können/müssen before M10",
     re.compile(r"\b(kann|kannst|können|könnt|muss|musst|müssen|müsst)\b", re.I)),
    ("STRUCT-PERFEKT", 12, "Perfekt (haben/sein + Partizip II) before M12",
     re.compile(r"\b(habe|hast|hat|haben|bin|bist|ist|sind)\b[^.?!]*\bge[a-zäöüß]{2,}(t|en)\b", re.I)),
    ("STRUCT-PRAT", 14, "Präteritum war/hatte or modal wollen before M14",
     re.compile(r"\b(war|warst|waren|wart|hatte|hattest|hatten|will|willst|wollen|wollt)\b", re.I)),
    ("STRUCT-DATIV", 9, "Dative article/contraction (mit dem/der, zum/zur, vom) before M09",
     re.compile(r"\b(mit dem|mit der|mit einem|mit einer|zum|zur|vom|aus dem|nach dem|von dem)\b", re.I)),
    ("STRUCT-M15", 15, "dürfen / man / sich anmelden before M15",
     re.compile(r"\b(darf|darfst|dürfen|dürft|sich)\b|\bman\s+[a-zäöüß]+", re.I)),
    ("STRUCT-SOLLEN", 99, "A2 modal verb sollen",
     re.compile(r"\b(soll|sollst|sollen|sollt)\b", re.I)),
]


def load_resources():
    if not os.path.exists(INV_PATH):
        raise FileNotFoundError(f"Missing inventory: {INV_PATH}. Run build_inventory.py first.")
    inv = json.load(open(INV_PATH, encoding="utf-8"))
    reg_raw = json.load(open(REG_PATH, encoding="utf-8"))
    rules = reg_raw["rules"] if isinstance(reg_raw, dict) else reg_raw
    return inv, rules


def normalize_for_dedup(s):
    s = SLOT_RE.sub("[SLOT]", str(s or ""))
    s = re.sub(r"[.,!?;:„“\"'–—-]", "", s).lower()
    return re.sub(r"\s+", " ", s).strip()


def tokenize_german(sentence):
    # Remove personal slots like [Name], [Stadt] before tokenizing
    no_slots = SLOT_RE.sub(" ", str(sentence or ""))
    toks = []
    for tok in WORD_RE.findall(no_slots):
        if DIGIT_RE.match(tok):
            continue
        toks.append(tok)
    return toks


def check_text_leaks(text, mod_num, allowed_set, rules, item_id, field_name):
    errors = []
    if not text or not str(text).strip():
        return errors

    no_slots = SLOT_RE.sub(" ", str(text))

    # 1. Token check (NEW_WORD)
    for tok in tokenize_german(no_slots):
        low = tok.lower()
        if low not in allowed_set:
            errors.append({
                "type": "NEW_WORD",
                "item_id": item_id,
                "field": field_name,
                "token": tok,
                "text": text,
                "reason": f"Token '{tok}' is not in A1 M01..M{mod_num:02d} taught inventory."
            })

    # 2. Grammar Registry check (FUTURE_GRAMMAR)
    for r in rules:
        lvl = r.get("taught_level", "A1")
        tm = r.get("taught_module") or 99
        is_future = (lvl != "A1") or (tm > mod_num)
        if not is_future:
            continue
        pat = r.get("pattern")
        if not pat:
            continue
        m = re.search(pat, no_slots)
        if m:
            # Known safe non-violation exclusions:
            # - "Morgen" as greeting in Guten Morgen is NOT future
            # - "ich bin / ist" etc. are M01
            # - G-M-03 (possessive Acc/Dat) false match on M03 Nominative? No, seinen/meinen is M04+.
            errors.append({
                "type": "FUTURE_GRAMMAR",
                "item_id": item_id,
                "field": field_name,
                "rule_id": r["id"],
                "rule_name": r["name"],
                "taught": f"{lvl} M{tm:02d}",
                "match": m.group(0),
                "text": text,
                "reason": f"Matched future rule {r['id']} ({r['name']}, taught in {lvl} M{tm:02d}) on '{m.group(0)}'."
            })

    # 3. Structural syntax detectors
    for sid, min_mod, desc, rx in STRUCTURAL_DETECTORS:
        if mod_num < min_mod:
            m = rx.search(no_slots)
            if m:
                errors.append({
                    "type": "FUTURE_GRAMMAR",
                    "item_id": item_id,
                    "field": field_name,
                    "rule_id": sid,
                    "rule_name": desc,
                    "taught": f"A1 M{min_mod:02d}" if min_mod <= 16 else "A2+",
                    "match": m.group(0),
                    "text": text,
                    "reason": f"Structural leak {sid} ({desc}) on '{m.group(0)}'."
                })

    return errors


def verify_module_data(mod_data, inv, rules):
    mod_num = int(mod_data["module"])
    inv_m = inv["modules"][str(mod_num)]
    allowed_set = set(inv_m["allowed_tokens"])
    items = mod_data.get("items", [])

    errors = []
    warnings = []
    seen_norm = {}
    sec_counts = {"A": 0, "B": 0, "C": 0, "D": 0, "E": 0}
    used_tokens_all = set()

    max_words = 9 if mod_num <= 4 else (12 if mod_num <= 10 else 15)
    min_c, max_c = TARGET_COUNTS.get(mod_num, (25, 40))

    if not (min_c <= len(items) <= max_c):
        errors.append({
            "type": "COUNT_RANGE",
            "item_id": f"M{mod_num:02d}",
            "field": "items",
            "reason": f"Expected {min_c}..{max_c} items, got {len(items)}."
        })

    for item in items:
        iid = item.get("id", "?")
        sec = item.get("sec", "")
        de = str(item.get("de", "")).strip()
        bn = str(item.get("bn", "")).strip()
        gram = str(item.get("grammar", "")).strip()
        q_de = str(item.get("q_de", "")).strip()
        alts = item.get("alt", []) or []

        if sec not in sec_counts:
            errors.append({"type": "BAD_SECTION", "item_id": iid, "field": "sec", "reason": f"Invalid section '{sec}'."})
        else:
            sec_counts[sec] += 1

        if not de:
            errors.append({"type": "EMPTY_DE", "item_id": iid, "field": "de", "reason": "Empty German sentence."})
        if not bn or not re.search(r"[\u0980-\u09FF]", bn):
            errors.append({"type": "MISSING_BN", "item_id": iid, "field": "bn", "reason": "Missing Bengali translation."})
        if not gram:
            errors.append({"type": "MISSING_GRAMMAR_TAG", "item_id": iid, "field": "grammar", "reason": "Missing grammar tag."})

        # Dedup check (only across learner responses; allow AI greeting reuse if distinct line)
        norm_key = normalize_for_dedup(de)
        if sec != "C" and norm_key in seen_norm:
            errors.append({
                "type": "DUPLICATE",
                "item_id": iid,
                "field": "de",
                "text": de,
                "reason": f"Duplicate German sentence (already in {seen_norm[norm_key]})."
            })
        elif sec != "C":
            seen_norm[norm_key] = iid

        # Word length check
        wlen = len(tokenize_german(de))
        if wlen > max_words:
            errors.append({
                "type": "TOO_LONG",
                "item_id": iid,
                "field": "de",
                "text": de,
                "reason": f"Sentence has {wlen} words (max {max_words} for M{mod_num:02d})."
            })

        # Zero-leak check on `de`, `q_de`, and every `alt`
        errors.extend(check_text_leaks(de, mod_num, allowed_set, rules, iid, "de"))
        used_tokens_all |= {t.lower() for t in tokenize_german(de)}

        if q_de:
            errors.extend(check_text_leaks(q_de, mod_num, allowed_set, rules, iid, "q_de"))
            used_tokens_all |= {t.lower() for t in tokenize_german(q_de)}
        elif sec == "B":
            errors.append({"type": "MISSING_Q_DE", "item_id": iid, "field": "q_de", "reason": "Section B Q&A item missing q_de."})

        for a_idx, alt_s in enumerate(alts):
            errors.extend(check_text_leaks(alt_s, mod_num, allowed_set, rules, iid, f"alt[{a_idx}]"))
            used_tokens_all |= {t.lower() for t in tokenize_german(alt_s)}

    # Required sections check
    for req_s in ("A", "B", "C", "D"):
        if sec_counts[req_s] < 2:
            errors.append({"type": "SECTION_THIN", "item_id": f"M{mod_num:02d}", "field": f"sec_{req_s}", "reason": f"Section {req_s} has only {sec_counts[req_s]} items (need >= 2)."})
    if mod_num >= 2 and sec_counts["E"] < 5:
        errors.append({"type": "SPIRAL_LOW", "item_id": f"M{mod_num:02d}", "field": "sec_E", "reason": f"Section E (Spiral Review) has {sec_counts['E']} items (need >= 5 for M02+)."})

    # Module vocab coverage check
    mod_vocab = inv_m["module_vocab_core"]
    covered = 0
    missed_vocab = []
    for entry in mod_vocab:
        if any(t in used_tokens_all for t in entry["tokens"]):
            covered += 1
        else:
            missed_vocab.append(entry["de"])
    cov_pct = round((covered / len(mod_vocab) * 100), 1) if mod_vocab else 100.0
    if cov_pct < 60.0:
        errors.append({
            "type": "LOW_VOCAB_COVERAGE",
            "item_id": f"M{mod_num:02d}",
            "field": "vocab_coverage",
            "reason": f"Only {cov_pct}% of M{mod_num:02d} vocab used ({covered}/{len(mod_vocab)}); need >= 60%. Missed: {missed_vocab[:8]}"
        })
    elif cov_pct < 75.0:
        warnings.append(f"M{mod_num:02d} vocab coverage is {cov_pct}% ({covered}/{len(mod_vocab)}); missed={missed_vocab[:6]}")

    return {
        "module": mod_num,
        "title": inv_m["de"],
        "item_count": len(items),
        "sections": sec_counts,
        "vocab_covered": covered,
        "vocab_total": len(mod_vocab),
        "vocab_pct": cov_pct,
        "missed_vocab": missed_vocab,
        "error_count": len(errors),
        "errors": errors,
        "warnings": warnings,
    }


def run_self_test():
    inv, rules = load_resources()
    cases = [
        (9, "Ich kann mit dem Bus fahren.", "FUTURE_GRAMMAR", "G-A1-10"),
        (9, "Ich bin zum Bahnhof gefahren.", "FUTURE_GRAMMAR", "G-A1-12"),
        (5, "Ich kaufe einen Pullover.", "NEW_WORD", "Pullover"),
        (16, "Ich lerne Deutsch, weil ich in Deutschland arbeite.", "FUTURE_GRAMMAR", "G-A2-01"),
        (3, "Ich möchte einen Kaffee.", "FUTURE_GRAMMAR", "G-A1-04"),
        (6, "Ich fahre mit dem Bus.", "FUTURE_GRAMMAR", "G-A1-09"),
        (13, "Ich war gestern in Berlin.", "FUTURE_GRAMMAR", "G-A1-14"),
        (14, "Hier darf man nicht rauchen.", "FUTURE_GRAMMAR", "G-A1-15"),
    ]
    print("=== VERIFIER SELF-TEST (PLANTED LEAKS) ===")
    for mod_n, sent, exp_type, exp_hint in cases:
        allowed = set(inv["modules"][str(mod_n)]["allowed_tokens"])
        errs = check_text_leaks(sent, mod_n, allowed, rules, f"TEST-M{mod_n:02d}", "de")
        hit = any(e["type"] == exp_type and (exp_hint in str(e)) for e in errs)
        assert hit, f"SELF-TEST FAILED for M{mod_n:02d}: '{sent}' expected {exp_type} ({exp_hint}), got {errs}"
        print(f"  ✓ Caught {exp_type:14s} ({exp_hint:8s}) in M{mod_n:02d}: {sent}")
    # Also verify a 100% clean M01 sentence passes with 0 errors
    clean_errs = check_text_leaks("Guten Tag! Ich heiße [Name]. Ich komme aus Bangladesch.", 1, set(inv["modules"]["1"]["allowed_tokens"]), rules, "TEST-CLEAN", "de")
    assert len(clean_errs) == 0, f"Clean M01 sentence falsely flagged: {clean_errs}"
    print("  ✓ Clean M01 sentence passed with 0 errors.")
    print("SELF-TEST PASSED (9/9)!")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--module", type=int, default=0, help="Verify single module 1..16 (0 = all present)")
    args = parser.parse_args()

    if args.self_test:
        run_self_test()
        return

    inv, rules = load_resources()
    targets = [args.module] if args.module else list(range(1, 17))
    total_err = 0
    total_items = 0
    results = []

    for n in targets:
        p = os.path.join(SRC_DIR, f"m{n:02d}.json")
        if not os.path.exists(p):
            if args.module:
                print(f"ERROR: Missing {p}")
                sys.exit(1)
            continue
        data = json.load(open(p, encoding="utf-8"))
        res = verify_module_data(data, inv, rules)
        results.append(res)
        total_err += res["error_count"]
        total_items += res["item_count"]
        status = "PASS" if res["error_count"] == 0 else f"FAIL ({res['error_count']} errors)"
        print(f"  M{n:02d} {res['title']:<28} | items={res['item_count']:2d} | secs={res['sections']} | vocab={res['vocab_pct']:5.1f}% | {status}")
        for e in res["errors"][:15]:
            print(f"      ✗ [{e['type']}] {e['item_id']}.{e['field']}: {e['reason']}")

    print(f"\nSUMMARY: {len(results)} modules checked | {total_items} total speaking items | {total_err} total errors")
    if total_err > 0:
        sys.exit(1)


if __name__ == "__main__":
    main()
