#!/usr/bin/env python3
"""
Verified-Only Speaking Milestone Renderer (speaking/engine/render_speaking.py)

HARD GATE: Runs verify_speaking.verify_module_data() on EVERY module first.
If ANY module has >0 errors, rendering aborts immediately!

Outputs (only when ALL modules pass with 0 errors):
  1. speaking/A1/A1-M01-Hallo-speaking.md ... A1-M16-Feste-und-Kalender-speaking.md
     (16 standalone AI-Examiner files ready to paste directly into Gemini / ChatGPT)
  2. speaking/A1/reports/verification-report.md (complete zero-leak math report)
  3. assets/speaking-a1.js (compact offline dataset for the Web App's 7th Speaking tab)
"""
import json
import os
import re
import sys

BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
sys.path.insert(0, os.path.dirname(__file__))

import verify_speaking as vs

SRC_DIR = os.path.join(BASE, "speaking", "A1", "source")
OUT_MD_DIR = os.path.join(BASE, "speaking", "A1")
REPORT_PATH = os.path.join(BASE, "speaking", "A1", "reports", "verification-report.md")
WEB_JS_PATH = os.path.join(BASE, "assets", "speaking-a1.js")

SECTION_META = {
    "A": ("Can-Do Statements", "আমি পারি (নিজের বাক্য)"),
    "B": ("Q&A Pairs", "প্রশ্ন ও উত্তর (AI প্রশ্ন করবে, আপনি উত্তর দেবেন)"),
    "C": ("Real-Life Roleplay", "বাস্তব সংলাপ অনুশীলন (রোল-প্লে)"),
    "D": ("Mini-Monologue", "একটানা নিজের কথা বলা (মিনি-বক্তৃতা)"),
    "E": ("Spiral Review", "আগের মডিউলের রিভিশন + নতুন শব্দ"),
}


def slugify_title(de_title):
    s = de_title.replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss")
    s = s.replace("Ä", "Ae").replace("Ö", "Oe").replace("Ü", "Ue")
    s = re.sub(r"[^A-Za-z0-9]+", "-", s).strip("-")
    return s


def render_module_markdown(mod_data, inv_m, res):
    n = int(mod_data["module"])
    title_de = inv_m["de"]
    title_en = inv_m["en"]
    title_bn = inv_m["bn"]
    items = mod_data["items"]
    taught_rules = inv_m["taught_rules"]
    allowed_tokens = inv_m["allowed_tokens"]

    lines = [
        f"# Deutsch A1 · Module {n:02d}: {title_de} — AI Speaking Milestone",
        "",
        f"> **Topic:** {title_de} ({title_en} · {title_bn})  ",
        f"> **Module Goal:** {inv_m['goals_en']}  ",
        f"> **লক্ষ্য:** {inv_m['goals_bn']}  ",
        f"> **New Grammar in M{n:02d}:** {inv_m['grammar_title_en']} ({inv_m['grammar_title_bn']})  ",
        f"> **Zero-Leak Verification:** `PASS · {res['item_count']} sentences · 0 NEW_WORD · 0 FUTURE_GRAMMAR · {res['vocab_pct']}% M{n:02d} vocab coverage`",
        "",
        "---",
        "",
        "## AI Examiner Instructions (Paste this entire file into Gemini / ChatGPT)",
        "",
        "You are a warm, strict **German A1 Speaking Examiner** conducting a live speaking check for a Bengali-speaking learner who has just completed **Deutsch A1, Module "
        + f"{n:02d} ({title_de})**.",
        "",
        "1. **HARD VOCABULARY & GRAMMAR CEILING:** Speak and ask questions using **ONLY** the vocabulary in the *Allowed Cumulative Vocabulary Ceiling* at the bottom of this file and the grammar in *Taught Grammar Scope (M01–M"
        + f"{n:02d})*. NEVER introduce untaught grammar (no future A1 modules, no A2 `weil/dass/wenn`, no `Konjunktiv II`).",
        "2. **EXAM FLOW (5 Stages):** Guide the learner step by step through **Stage A (Can-Do) → Stage B (Q&A) → Stage C (Roleplay) → Stage D (Mini-Monologue)"
        + (" → Stage E (Spiral Review)**." if n >= 2 else "**."),
        "   - For **Stage A / D / E**, prompt the learner in **Bengali** (using the Bangla meaning) and ask them to speak the German sentence.",
        "   - For **Stage B**, speak the German `AI:` question aloud/in chat and wait for the learner's German answer.",
        "   - For **Stage C**, play the `AI` role line-by-line while the learner responds with the `You` lines.",
        "3. **STRICT CHECKING:** Verify exact words, articles (`der/die/das/den/dem`), verb endings, and German word order (V2, separable prefix at end). Accept any listed `Alt:` alternatives and personal substitutions for `[Name]`, `[Stadt]`, etc.",
        "4. **GENTLE COACHING:** On any error, briefly explain the rule in **Bengali**, show the exact target German sentence from this file, and have the learner repeat it once.",
        "5. **FINAL SCORECARD (in Bengali):** Give total score (`correct / total`), top 1–3 weak points to review, and verdict (**PASS ≥ 80%** or **REVIEW < 80%**).",
        "",
        "**Start now:** Greet the learner warmly in Bengali (1–2 lines) and begin **Stage A · Item 1**!",
        "",
        "---",
        "",
        f"## Taught Grammar Scope (Cumulative M01–M{n:02d})",
        "",
    ]

    for r in taught_rules:
        lines.append(f"- `{r['id']}` (M{r['taught_module']:02d}): {r['name']}")
    lines.append("")
    lines.append("---")
    lines.append("")

    for sec_key in ("A", "B", "C", "D", "E"):
        sec_items = [it for it in items if it.get("sec") == sec_key]
        if not sec_items:
            continue
        en_h, bn_h = SECTION_META[sec_key]
        lines.append(f"## Section {sec_key} · {en_h} ({bn_h})")
        lines.append("")
        if sec_key == "C" and mod_data.get("roleplay_scenario_bn"):
            lines.append(f"> **পরিস্থিতি:** {mod_data['roleplay_scenario_bn']}")
            lines.append("")
        if sec_key == "D" and mod_data.get("monologue_prompt_bn"):
            lines.append(f"> **নির্দেশনা:** {mod_data['monologue_prompt_bn']}")
            lines.append("")

        for idx, it in enumerate(sec_items, 1):
            iid = it["id"]
            de = it["de"]
            bn = it["bn"]
            gram = it["grammar"]
            alts = it.get("alt") or []
            if sec_key == "B":
                q_de = it.get("q_de", "")
                q_bn = it.get("q_bn", "")
                lines.append(f"{idx}. **`{iid}`** — **AI:** {q_de} *({q_bn})*")
                lines.append(f"   - **You:** {de}")
                lines.append(f"   - **বাংলা:** {bn} · **Grammar:** `{gram}`")
            elif sec_key == "C":
                who = it.get("who", "You")
                lines.append(f"{idx}. **`{iid}` [{who}]** {de}")
                lines.append(f"   - **বাংলা:** {bn} · **Grammar:** `{gram}`")
            else:
                from_tag = f" · **Spiral:** M{it['from_m']}" if it.get("from_m") else ""
                lines.append(f"{idx}. **`{iid}`** {de}")
                lines.append(f"   - **বাংলা:** {bn} · **Grammar:** `{gram}`{from_tag}")
            if alts:
                lines.append(f"   - **Acceptable Alt:** " + " / ".join(alts))
        lines.append("")

    lines.append("---")
    lines.append("")
    lines.append(f"## Allowed Cumulative Vocabulary Ceiling (M01–M{n:02d} · {len(allowed_tokens)} verified forms)")
    lines.append("")
    lines.append("`" + ", ".join(allowed_tokens) + "`")
    lines.append("")
    return "\n".join(lines)


def main():
    inv, rules = vs.load_resources()
    all_results = []
    web_modules = {}

    for n in range(1, 17):
        src_path = os.path.join(SRC_DIR, f"m{n:02d}.json")
        if not os.path.exists(src_path):
            print(f"ERROR: Missing source file {src_path}")
            sys.exit(1)
        mod_data = json.load(open(src_path, encoding="utf-8"))
        res = vs.verify_module_data(mod_data, inv, rules)
        if res["error_count"] > 0:
            print(f"GATE BLOCKED on M{n:02d}: {res['error_count']} errors!")
            for e in res["errors"][:15]:
                print(f"  ✗ [{e['type']}] {e['item_id']}.{e['field']}: {e['reason']}")
            sys.exit(1)
        all_results.append((mod_data, res))

    # All 16 modules passed with ZERO errors -> render!
    os.makedirs(os.path.dirname(REPORT_PATH), exist_ok=True)
    report_lines = [
        "# A1 Speaking Milestone — Python Zero-Leak Verification Report",
        "",
        "| Module | Topic | Sentences | A | B | C | D | E (Spiral) | M-Vocab Cov | NEW_WORD | FUTURE_GRAMMAR | Status |",
        "|:--|:--|--:|--:|--:|--:|--:|--:|--:|--:|--:|:--:|",
    ]

    total_sent = 0
    for mod_data, res in all_results:
        n = int(mod_data["module"])
        inv_m = inv["modules"][str(n)]
        slug = slugify_title(inv_m["de"])
        md_name = f"A1-M{n:02d}-{slug}-speaking.md"
        md_path = os.path.join(OUT_MD_DIR, md_name)
        md_text = render_module_markdown(mod_data, inv_m, res)
        with open(md_path, "w", encoding="utf-8") as f:
            f.write(md_text)
            f.flush()
            os.fsync(f.fileno())

        s = res["sections"]
        total_sent += res["item_count"]
        report_lines.append(
            f"| M{n:02d} | {inv_m['de']} | {res['item_count']} | {s['A']} | {s['B']} | {s['C']} | {s['D']} | {s['E']} | {res['vocab_pct']}% | 0 | 0 | PASS |"
        )

        # Compact payload for Web App 7th Speaking Tab (includes filename + markdown prompt builder data!)
        web_modules[str(n)] = {
            "module": n,
            "file": md_name,
            "roleplay_scenario_bn": mod_data.get("roleplay_scenario_bn", ""),
            "monologue_prompt_bn": mod_data.get("monologue_prompt_bn", ""),
            "vocab_pct": res["vocab_pct"],
            "allowed_count": inv_m["allowed_count"],
            "taught_rules": [f"{r['id']} (M{r['taught_module']:02d}): {r['name']}" for r in inv_m["taught_rules"]],
            "allowed_tokens_csv": ", ".join(inv_m["allowed_tokens"]),
            "items": mod_data["items"],
        }

    report_lines.extend([
        "",
        f"**Total:** 16 modules · **{total_sent} speaking items** · **0 `NEW_WORD` leaks** · **0 `FUTURE_GRAMMAR` leaks** · **16/16 PASS**.",
        "",
    ])
    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(report_lines))
        f.flush()
        os.fsync(f.fileno())

    js_payload = (
        "/* Auto-generated verified A1 Speaking Milestones (16 modules, 0 leaks) */\n"
        "window.DEUTSCH_SPEAKING = window.DEUTSCH_SPEAKING || {};\n"
        "window.DEUTSCH_SPEAKING.A1 = "
        + json.dumps(web_modules, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )
    with open(WEB_JS_PATH, "w", encoding="utf-8") as f:
        f.write(js_payload)
        f.flush()
        os.fsync(f.fileno())

    print(f"RENDER COMPLETE: 16 AI .md files ({total_sent} verified items, 0 leaks) + {WEB_JS_PATH} ({os.path.getsize(WEB_JS_PATH):,} bytes)")


if __name__ == "__main__":
    main()
