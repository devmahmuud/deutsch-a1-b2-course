#!/usr/bin/env python3
"""
Cumulative Zero-Unexplained-Grammar Audit Engine (A1 -> A2 -> B1 -> B2).
Reads grammar-audit/registry/grammar-registry.json and courses/{a1,a2,b1,b2}.js,
checks every registered grammar rule cumulatively across all 52 modules,
and writes structured Markdown findings into grammar-audit/levels/{LVL}/audit-findings.md
plus grammar-audit/levels/audit-summary.json.
"""
import json
import os
import re
from datetime import datetime

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
AUDIT_DIR = os.path.join(ROOT, "grammar-audit")
REG_PATH = os.path.join(AUDIT_DIR, "registry", "grammar-registry.json")
DISC_PATH = os.path.join(AUDIT_DIR, "registry", "student-discoveries.jsonl")
LEVELS_DIR = os.path.join(AUDIT_DIR, "levels")

LEVEL_RANK = {"A1": 1, "A2": 2, "B1": 3, "B2": 4}


def clean_html(text):
    return re.sub(r"<[^>]+>", "", str(text or ""))


def load_course(lvl):
    path = os.path.join(ROOT, "courses", f"{lvl.lower()}.js")
    raw = open(path, "r", encoding="utf-8").read().strip()
    prefix = "window.DEUTSCH_COURSE="
    if not raw.startswith(prefix):
        raise ValueError(f"Unexpected format in {path}")
    payload = raw[len(prefix):].rstrip(";\n ")
    return json.loads(payload)


def abs_pos(lvl, mod_num):
    if lvl is None or mod_num is None:
        return None
    return LEVEL_RANK[lvl] * 100 + mod_num


def collect_module_text(m):
    """Returns list of (section, text) tuples for German-bearing fields."""
    items = []
    for i, g in enumerate(m.get("guide") or [], 1):
        items.append((f"guide[{i}]", clean_html(g[0])))
    for i, v in enumerate(m.get("vocab") or [], 1):
        items.append((f"vocab[{i}]", v.split("|")[0]))
    gr = m.get("grammar") or {}
    if gr.get("intro"):
        items.append(("grammar.intro", clean_html(gr["intro"][0])))
    for i, r in enumerate(gr.get("rows") or [], 1):
        items.append((f"grammar.row[{i}]", " | ".join(clean_html(c) for c in r)))
    for i, t in enumerate(gr.get("tips") or [], 1):
        items.append((f"grammar.tip[{i}]", clean_html(t[0])))
    for ei, ex in enumerate(gr.get("extra") or [], 1):
        if ex.get("intro"):
            items.append((f"grammar.extra[{ei}].intro", clean_html(ex["intro"][0])))
        for ri, r in enumerate(ex.get("rows") or [], 1):
            items.append((f"grammar.extra[{ei}].row[{ri}]", " | ".join(clean_html(c) for c in r)))
        for ti, t in enumerate(ex.get("tips") or [], 1):
            items.append((f"grammar.extra[{ei}].tip[{ti}]", clean_html(t[0])))
    for i, d in enumerate(m.get("dialogue") or [], 1):
        items.append((f"dialogue[{i}]", d[1]))
    for i, q in enumerate(m.get("quiz") or [], 1):
        items.append((f"quiz[{i}].q", q["q"][0]))
        if q.get("o"):
            items.append((f"quiz[{i}].ans", q["o"][q.get("a", 0)]))
        elif q.get("a") and isinstance(q["a"], list):
            items.append((f"quiz[{i}].ans", q["a"][0]))
    return items


def check_quiz_coverage(course, mod_num, quiz_pat):
    if not mod_num or mod_num < 1 or mod_num > len(course["M"]):
        return 0
    m = course["M"][mod_num - 1]
    rx = re.compile(quiz_pat)
    hits = 0
    for q in m.get("quiz") or []:
        blob = q["q"][0] + " " + " ".join(q.get("o") or []) + " " + (
            " ".join(q["a"]) if isinstance(q.get("a"), list) else ""
        )
        if rx.search(blob):
            hits += 1
    return hits


def check_structural_hygiene(lvl, course):
    """Extra deterministic checks: empty Bangla titles, incomplete tables, etc."""
    issues = []
    for idx, m in enumerate(course["M"], 1):
        gr = m.get("grammar") or {}
        gtitle = gr.get("title") or ["", ""]
        if len(gtitle) < 2 or not str(gtitle[1]).strip():
            issues.append({
                "module": idx,
                "kind": "MISSING_BN_GRAMMAR_TITLE",
                "detail": f"M{idx:02d} ({m['de']}): grammar.title[1] (বাংলা ব্যাকরণ শিরোনাম) ফাঁকা।"
            })
        for ei, ex in enumerate(gr.get("extra") or [], 1):
            et = ex.get("title") or ["", ""]
            if len(et) < 2 or not str(et[1]).strip():
                issues.append({
                    "module": idx,
                    "kind": "MISSING_BN_EXTRA_TITLE",
                    "detail": f"M{idx:02d} ({m['de']}): grammar.extra[{ei}].title[1] ফাঁকা।"
                })
        if not m.get("guide"):
            issues.append({
                "module": idx,
                "kind": "MISSING_MODULE_GUIDE",
                "detail": f"M{idx:02d} ({m['de']}): মডিউল-নির্দিষ্ট guide[] টিপস নেই।"
            })
    return issues


def load_open_discoveries():
    out = []
    if not os.path.exists(DISC_PATH):
        return out
    with open(DISC_PATH, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            obj = json.loads(line)
            if obj.get("status") == "open":
                out.append(obj)
    return out


def main():
    registry = json.load(open(REG_PATH, "r", encoding="utf-8"))
    levels = registry["level_order"]
    courses = {lvl: load_course(lvl) for lvl in levels}
    open_disc = load_open_discoveries()

    summary = {
        "generated_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "rules_total": len(registry["rules"]),
        "open_student_discoveries": len(open_disc),
        "levels": {}
    }

    # Pre-scan all hits of every rule across all levels and modules
    rule_hits = {}
    for rule in registry["rules"]:
        rx = re.compile(rule["pattern"])
        hits = []
        for lvl in levels:
            for mod_idx, m in enumerate(courses[lvl]["M"], 1):
                for loc, txt in collect_module_text(m):
                    if rx.search(txt):
                        hits.append({
                            "level": lvl,
                            "module": mod_idx,
                            "pos": abs_pos(lvl, mod_idx),
                            "loc": loc,
                            "snippet": txt[:110]
                        })
        rule_hits[rule["id"]] = hits

    # Build per-level reports
    for lvl in levels:
        lvl_dir = os.path.join(LEVELS_DIR, lvl)
        os.makedirs(lvl_dir, exist_ok=True)
        hygiene = check_structural_hygiene(lvl, courses[lvl])
        never_explained = []
        early_leaks = []
        no_quiz = []
        passed = []

        for rule in registry["rules"]:
            lvl_hits = [h for h in rule_hits[rule["id"]] if h["level"] == lvl]
            if not lvl_hits:
                continue
            t_lvl = rule["taught_level"]
            t_mod = rule["taught_module"]
            t_pos = abs_pos(t_lvl, t_mod)

            if t_pos is None:
                never_explained.append((rule, lvl_hits))
                continue

            early = [h for h in lvl_hits if h["pos"] < t_pos]
            if early:
                early_leaks.append((rule, early, lvl_hits))
                continue

            # If this rule is taught in THIS level, verify quiz coverage
            if t_lvl == lvl:
                q_cnt = check_quiz_coverage(courses[lvl], t_mod, rule["quiz_pattern"])
                if q_cnt == 0:
                    no_quiz.append((rule, lvl_hits))
                    continue

            passed.append((rule, lvl_hits))

        lvl_disc = [d for d in open_disc if d.get("level") == lvl]
        summary["levels"][lvl] = {
            "modules": len(courses[lvl]["M"]),
            "pass": len(passed),
            "never_explained": len(never_explained),
            "early_leaks": len(early_leaks),
            "no_quiz": len(no_quiz),
            "structural_hygiene_notes": len(hygiene),
            "open_discoveries": len(lvl_disc)
        }

        # Render Markdown report for this level
        lines = [
            f"# {lvl} — Automated Zero-Unexplained-Grammar Audit Findings",
            "",
            f"> **Generated:** `{summary['generated_at']}` · **Engine:** `grammar-audit/engine/audit_grammar.py`  ",
            f"> **Summary:** ✅ `{len(passed)}` PASS · ❌ `{len(never_explained)}` NEVER EXPLAINED · ⚠️ `{len(early_leaks)}` EARLY LEAKS · 🟡 `{len(no_quiz)}` NO QUIZ · 🧹 `{len(hygiene)}` Structural Notes · 📌 `{len(lvl_disc)}` Open Student Discoveries",
            "",
            "---",
            "",
            "## 1. ❌ কখনোই ব্যাখ্যা করা হয়নি (`NEVER_EXPLAINED`)",
            ""
        ]
        if not never_explained:
            lines.append("- কোনো `NEVER_EXPLAINED` ভায়োলেশন নেই।")
        else:
            lines.append("| Rule ID | ব্যাকরণ পয়েন্ট | মোট হিট | প্রথম উপস্থিতি | প্রস্তাবিত টিয়ার | উদাহরণ |")
            lines.append("|:---:|:---|:---:|:---|:---:|:---|")
            for r, hs in never_explained:
                h0 = hs[0]
                snip = h0["snippet"].replace("|", "\\|")
                lines.append(f"| `{r['id']}` | {r['name']} | {len(hs)} | `M{h0['module']:02d}.{h0['loc']}` | Tier {r['default_tier']} | `{snip}` |")

        lines += [
            "",
            "## 2. ⚠️ শেখানোর আগেই ব্যবহৃত হয়েছে (`EARLY_LEAK`)",
            ""
        ]
        if not early_leaks:
            lines.append("- কোনো `EARLY_LEAK` ভায়োলেশন নেই।")
        else:
            lines.append("| Rule ID | ব্যাকরণ পয়েন্ট | শেখানো হয় | প্রথম লিক | মোট লিক হিট | প্রস্তাবিত টিয়ার | উদাহরণ |")
            lines.append("|:---:|:---|:---:|:---|:---:|:---:|:---|")
            for r, early, _ in early_leaks:
                h0 = early[0]
                snip = h0["snippet"].replace("|", "\\|")
                lines.append(f"| `{r['id']}` | {r['name']} | `{r['taught_level']} M{r['taught_module']:02d}` | `M{h0['module']:02d}.{h0['loc']}` | {len(early)} | Tier {r['default_tier']} | `{snip}` |")

        lines += [
            "",
            "## 3. 🟡 ব্যাখ্যা আছে কিন্তু কুইজ নেই (`NO_QUIZ`)",
            ""
        ]
        if not no_quiz:
            lines.append("- কোনো `NO_QUIZ` ভায়োলেশন নেই।")
        else:
            for r, hs in no_quiz:
                lines.append(f"- `{r['id']}` **{r['name']}** (`{r['taught_level']} M{r['taught_module']:02d}`): ০টি কুইজ ম্যাচ।")

        lines += [
            "",
            "## 4. ✅ নিয়ম মেনে পাস করেছে (`PASS`)",
            ""
        ]
        for r, hs in passed:
            lines.append(f"- `{r['id']}` **{r['name']}** — শেখানো হয়েছে `{r['taught_level']} M{r['taught_module']:02d}` ({len(hs)} হিট)")

        lines += [
            "",
            "## 5. 🧹 স্ট্রাকচারাল হাইজিন নোট (UI/UX ও বাংলা প্যারিটি)",
            ""
        ]
        if not hygiene:
            lines.append("- কোনো স্ট্রাকচারাল ঘাটতি নেই।")
        else:
            for h in hygiene:
                lines.append(f"- `[{h['kind']}]` {h['detail']}")

        lines += [
            "",
            "## 6. 📌 শিক্ষার্থীর ওপেন ডিসকভারি (`student-discoveries.jsonl`)",
            ""
        ]
        if not lvl_disc:
            lines.append("- বর্তমানে কোনো ওপেন ডিসকভারি নেই।")
        else:
            for d in lvl_disc:
                lines.append(f"- `{d['id']}` (`M{d['module']:02d}.{d['location']}`, Tier {d['tier']}): **{d['topic']}** — `{d['snippet']}`")

        out_md = os.path.join(lvl_dir, "audit-findings.md")
        with open(out_md, "w", encoding="utf-8") as f:
            f.write("\n".join(lines) + "\n")

    sum_path = os.path.join(LEVELS_DIR, "audit-summary.json")
    with open(sum_path, "w", encoding="utf-8") as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)

    print("=== GRAMMAR AUDIT ENGINE COMPLETE ===")
    for lvl in levels:
        s = summary["levels"][lvl]
        print(
            f"  {lvl}: PASS={s['pass']} | NEVER_EXPLAINED={s['never_explained']} | "
            f"EARLY_LEAKS={s['early_leaks']} | NO_QUIZ={s['no_quiz']} | "
            f"HYGIENE={s['structural_hygiene_notes']} | OPEN_DISC={s['open_discoveries']}"
        )


if __name__ == "__main__":
    main()
