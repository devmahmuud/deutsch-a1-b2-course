#!/usr/bin/env python3
"""
Phase 2 Deterministic Auditor (goethe-institut-level/audit/verify_phase2.py)

Verifies EVERY Phase 2 dataset (exam-data-{a1,a2,b1}.js + ausbildung-interview.js):
  1. Node syntax check (`node --check`) on exam-studio.js and all data shards.
  2. Exact official Goethe-Institut item counts & Hören playback rules:
       - A1: Lesen 3 Teile = 15 Q, Hören 3 Teile = 15 Q (maxPlays = [2, 1, 2]), Schreiben >= 3
       - A2: Lesen 4 Teile = 20 Q, Hören 4 Teile = 20 Q (maxPlays = [2, 1, 1, 2]), Schreiben >= 4
       - B1: Lesen 5 Teile = 30 Q ([6, 6, 7, 7, 4]), Hören 4 Teile = 30 Q ([10, 5, 7, 8], maxPlays = [2, 1, 1, 2]), Schreiben >= 6
       - Ausbildung Interview: 30 items (allgemein: 10, pflege: 5, it: 5, mechatronik: 5, hotelfach: 5)
  3. Structural integrity: valid answer indices, non-empty options/explanations, valid grammarMod range.
  4. Grammar Ceiling Audit against grammar-audit/registry/grammar-registry.json:
       - A1 exam texts: 0 A2/B1/B2 grammar leaks
       - A2 exam texts: 0 B1/B2 grammar leaks
       - B1 exam texts & Ausbildung Interview: 0 B2-only grammar leaks
  5. Strictly Deutsch + বাংলা hygiene check (no English explanation leak in *Bn fields).
"""
import json
import os
import re
import subprocess
import sys

BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
REG_PATH = os.path.join(BASE, "grammar-audit", "registry", "grammar-registry.json")

LEVEL_RANK = {"A1": 1, "A2": 2, "B1": 3, "B2": 4}
EN_LEAK_RE = re.compile(r"\b(the|this|that|with|from|your|should|must|because|please|answer|question|write|listen|choose|correct|wrong)\b", re.I)

EXPECTED_EXAM = {
    "A1": {"lesen_teile": 3, "lesen_total": 15, "hoeren_teile": 3, "hoeren_total": 15, "hoeren_plays": [2, 1, 2], "schreiben_min": 3, "max_mod": 16},
    "A2": {"lesen_teile": 4, "lesen_total": 20, "hoeren_teile": 4, "hoeren_total": 20, "hoeren_plays": [2, 1, 1, 2], "schreiben_min": 4, "max_mod": 12},
    "B1": {"lesen_teile": 5, "lesen_total": 30, "lesen_counts": [6, 6, 7, 7, 4], "hoeren_teile": 4, "hoeren_total": 30, "hoeren_counts": [10, 5, 7, 8], "hoeren_plays": [2, 1, 1, 2], "schreiben_min": 6, "max_mod": 12},
}


def load_js_globals():
    node_code = r"""
    global.window = {};
    for (const f of ['assets/exam-data-a1.js','assets/exam-data-a2.js','assets/exam-data-b1.js','assets/ausbildung-interview.js']) {
      require('./' + f);
    }
    process.stdout.write(JSON.stringify({
      exams: global.window.ESA_EXAM_DATA || {},
      interview: global.window.ESA_AUSBILDUNG_INTERVIEW || null
    }));
    """
    res = subprocess.run(["node", "-e", node_code], cwd=BASE, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Failed loading Phase 2 JS files:\n{res.stderr}")
    return json.loads(res.stdout)


def check_bn_field(errors, loc, text):
    if not text or not str(text).strip():
        errors.append(f"[EMPTY_BN] {loc}")
        return
    m = EN_LEAK_RE.search(str(text))
    if m:
        errors.append(f"[EN_IN_BN] {loc}: matched '{m.group(0)}' in '{str(text)[:80]}'")


def check_grammar_ceiling(errors, loc, text, max_level, rules):
    if not text:
        return
    max_rank = LEVEL_RANK[max_level]
    s = str(text)
    for r in rules:
        tl = r.get("taught_level", "A1")
        if LEVEL_RANK.get(tl, 99) <= max_rank:
            continue
        pat = r.get("pattern")
        if not pat:
            continue
        m = re.search(pat, s)
        if m:
            errors.append(f"[GRAMMAR_LEAK] {loc} (max {max_level}): matched {r['id']} ({tl} M{r.get('taught_module')}, {r['name']}) on '{m.group(0)}' in '{s[:90]}'")


def audit_exam(lv, data, rules):
    errors = []
    spec = EXPECTED_EXAM[lv]
    if not data:
        return [f"[MISSING] ESA_EXAM_DATA.{lv}"]

    # Lesen
    lesen = data.get("lesen") or []
    if len(lesen) != spec["lesen_teile"]:
        errors.append(f"[COUNT] {lv} Lesen Teile={len(lesen)}, expected {spec['lesen_teile']}")
    l_counts = []
    for t in lesen:
        check_bn_field(errors, f"{lv} Lesen T{t.get('teil')} titleBn", t.get("titleBn"))
        check_bn_field(errors, f"{lv} Lesen T{t.get('teil')} instructionBn", t.get("instructionBn"))
        q_in_teil = 0
        for ad in (t.get("sharedOptions") or []):
            check_grammar_ceiling(errors, f"{lv} Lesen T{t['teil']} ad {ad.get('code')}", ad.get("bodyDe"), lv, rules)
        for p in (t.get("passages") or []):
            check_grammar_ceiling(errors, f"{lv} Lesen T{t['teil']} {p.get('id')} bodyDe", p.get("bodyDe"), lv, rules)
            if p.get("bodyBn"):
                check_bn_field(errors, f"{lv} Lesen T{t['teil']} {p.get('id')} bodyBn", p.get("bodyBn"))
            for q in (p.get("questions") or []):
                q_in_teil += 1
                opts = q.get("options") or []
                ans = q.get("answer")
                if not isinstance(ans, int) or not (0 <= ans < len(opts)):
                    errors.append(f"[BAD_ANSWER] {lv} {q.get('id')}: answer={ans}, opts={len(opts)}")
                gm = q.get("grammarMod")
                if not isinstance(gm, int) or not (1 <= gm <= spec["max_mod"]):
                    errors.append(f"[BAD_MOD] {lv} {q.get('id')}: grammarMod={gm}")
                check_grammar_ceiling(errors, f"{lv} Lesen {q.get('id')} promptDe", q.get("promptDe"), lv, rules)
                for oi, o in enumerate(opts):
                    check_grammar_ceiling(errors, f"{lv} Lesen {q.get('id')} opt[{oi}]", o, lv, rules)
                check_bn_field(errors, f"{lv} Lesen {q.get('id')} explainBn", q.get("explainBn"))
        l_counts.append(q_in_teil)
    if sum(l_counts) != spec["lesen_total"]:
        errors.append(f"[COUNT] {lv} Lesen total Q={sum(l_counts)}, expected {spec['lesen_total']} (per Teil={l_counts})")
    if "lesen_counts" in spec and l_counts != spec["lesen_counts"]:
        errors.append(f"[COUNT] {lv} Lesen per-Teil={l_counts}, expected {spec['lesen_counts']}")

    # Hören
    hoeren = data.get("hoeren") or []
    if len(hoeren) != spec["hoeren_teile"]:
        errors.append(f"[COUNT] {lv} Hören Teile={len(hoeren)}, expected {spec['hoeren_teile']}")
    h_counts = []
    h_plays = []
    for t in hoeren:
        h_plays.append(t.get("maxPlays"))
        check_bn_field(errors, f"{lv} Hören T{t.get('teil')} instructionBn", t.get("instructionBn"))
        q_in_teil = 0
        for tk in (t.get("tracks") or []):
            for li, ln in enumerate(tk.get("lines") or []):
                check_grammar_ceiling(errors, f"{lv} Hören {tk.get('id')} line[{li}]", ln.get("de"), lv, rules)
                check_bn_field(errors, f"{lv} Hören {tk.get('id')} line[{li}] bn", ln.get("bn"))
            for q in (tk.get("questions") or []):
                q_in_teil += 1
                opts = q.get("options") or []
                ans = q.get("answer")
                if not isinstance(ans, int) or not (0 <= ans < len(opts)):
                    errors.append(f"[BAD_ANSWER] {lv} {q.get('id')}: answer={ans}, opts={len(opts)}")
                gm = q.get("grammarMod")
                if not isinstance(gm, int) or not (1 <= gm <= spec["max_mod"]):
                    errors.append(f"[BAD_MOD] {lv} {q.get('id')}: grammarMod={gm}")
                check_grammar_ceiling(errors, f"{lv} Hören {q.get('id')} promptDe", q.get("promptDe"), lv, rules)
                for oi, o in enumerate(opts):
                    check_grammar_ceiling(errors, f"{lv} Hören {q.get('id')} opt[{oi}]", o, lv, rules)
                check_bn_field(errors, f"{lv} Hören {q.get('id')} explainBn", q.get("explainBn"))
        h_counts.append(q_in_teil)
    if sum(h_counts) != spec["hoeren_total"]:
        errors.append(f"[COUNT] {lv} Hören total Q={sum(h_counts)}, expected {spec['hoeren_total']} (per Teil={h_counts})")
    if "hoeren_counts" in spec and h_counts != spec["hoeren_counts"]:
        errors.append(f"[COUNT] {lv} Hören per-Teil={h_counts}, expected {spec['hoeren_counts']}")
    if h_plays != spec["hoeren_plays"]:
        errors.append(f"[PLAYBACK] {lv} Hören maxPlays={h_plays}, official expected {spec['hoeren_plays']}")

    # Schreiben
    schreiben = data.get("schreiben") or []
    if len(schreiben) < spec["schreiben_min"]:
        errors.append(f"[COUNT] {lv} Schreiben tasks={len(schreiben)}, expected >={spec['schreiben_min']}")
    for s in schreiben:
        check_grammar_ceiling(errors, f"{lv} Schreiben {s.get('id')} scenarioDe", s.get("scenarioDe"), lv, rules)
        check_bn_field(errors, f"{lv} Schreiben {s.get('id')} scenarioBn", s.get("scenarioBn"))
        if s.get("modelDe"):
            check_grammar_ceiling(errors, f"{lv} Schreiben {s.get('id')} modelDe", s.get("modelDe"), lv, rules)
        if s.get("modelBn"):
            check_bn_field(errors, f"{lv} Schreiben {s.get('id')} modelBn", s.get("modelBn"))

    return errors, l_counts, h_counts, h_plays, len(schreiben)


def audit_interview(iv, rules):
    errors = []
    if not iv:
        return ["[MISSING] ESA_AUSBILDUNG_INTERVIEW"], {}
    items = iv.get("items") or []
    by_track = {}
    for it in items:
        tk = it.get("track", "?")
        by_track[tk] = by_track.get(tk, 0) + 1
        check_grammar_ceiling(errors, f"Interview {it.get('id')} qDe", it.get("qDe"), "B1", rules)
        check_grammar_ceiling(errors, f"Interview {it.get('id')} aDe", it.get("aDe"), "B1", rules)
        check_bn_field(errors, f"Interview {it.get('id')} qBn", it.get("qBn"))
        check_bn_field(errors, f"Interview {it.get('id')} aBn", it.get("aBn"))
        check_bn_field(errors, f"Interview {it.get('id')} tipBn", it.get("tipBn"))
        gm = it.get("grammarMod")
        if not isinstance(gm, int) or not (1 <= gm <= 12):
            errors.append(f"[BAD_MOD] Interview {it.get('id')}: grammarMod={gm}")
    expected_tracks = {"allgemein": 10, "pflege": 5, "it": 5, "mechatronik": 5, "hotelfach": 5}
    if len(items) != 30 or by_track != expected_tracks:
        errors.append(f"[COUNT] Interview total={len(items)} tracks={by_track}, expected 30 {expected_tracks}")
    return errors, by_track


def main():
    # 1. Node syntax check
    for rel in ("assets/exam-studio.js", "assets/exam-data-a1.js", "assets/exam-data-a2.js", "assets/exam-data-b1.js", "assets/ausbildung-interview.js"):
        res = subprocess.run(["node", "--check", os.path.join(BASE, rel)], capture_output=True, text=True)
        if res.returncode != 0:
            print(f"SYNTAX ERROR in {rel}:\n{res.stderr}")
            sys.exit(1)

    reg_raw = json.load(open(REG_PATH, encoding="utf-8"))
    rules = reg_raw["rules"] if isinstance(reg_raw, dict) else reg_raw
    payload = load_js_globals()

    all_errors = []
    print("=== PHASE 2 GOETHE 4-SKILL & INTERVIEW AUDIT ===")
    for lv in ("A1", "A2", "B1"):
        errs, lc, hc, hp, sc = audit_exam(lv, payload["exams"].get(lv), rules)
        status = "PASS" if not errs else f"FAIL ({len(errs)})"
        print(f"  {lv}: Lesen={sum(lc)} {lc} | Hören={sum(hc)} {hc} plays={hp} | Schreiben={sc} | {status}")
        all_errors.extend(errs)

    iv_errs, by_track = audit_interview(payload["interview"], rules)
    iv_status = "PASS" if not iv_errs else f"FAIL ({len(iv_errs)})"
    print(f"  Ausbildung Interview: {sum(by_track.values())} Q&A {by_track} | {iv_status}")
    all_errors.extend(iv_errs)

    if all_errors:
        print(f"\nFOUND {len(all_errors)} ISSUES:")
        for e in all_errors[:60]:
            print("  -", e)
        if len(all_errors) > 60:
            print(f"  ... and {len(all_errors) - 60} more.")
        sys.exit(1)
    print("\nALL PHASE 2 CHECKS PASSED WITH 0 ERRORS!")


if __name__ == "__main__":
    main()
