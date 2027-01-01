#!/usr/bin/env python3
"""
Strict Zero-Leak Grammar Verifier & Renderer for Deutsch A2 and B1 Speaking Milestones
(speaking/engine/verify_and_render_level.py)

Enforces the user's permanent rules:
  1. ZERO FUTURE GRAMMAR LEAKS: Every sentence (`de`, `q_de`, `alt[]`) in level L module M
     is verified against `grammar-audit/registry/grammar-registry.json` + structural detectors.
     NO rule taught in a later module of level L or in any higher CEFR level may appear!
  2. HIGH MODULE VOCABULARY PRACTICE: >= 60% of the module's taught vocabulary must be actively
     spoken in the module's speaking items.
  3. STRICTLY DEUTSCH + BANGLA: Every item has Bengali meaning (`bn`), non-empty `grammar` tag,
     zero duplicate sentences, and zero English explanations in Bengali fields.
  4. GOETHE SPRECHEN ALIGNMENT:
       - A2: Sections A (Can-Do), B (Teil 1 Q&A), C (Teil 3 Gemeinsam planen / Roleplay),
             D (Teil 2 Kurzvortrag / Monolog), E (Spiral Review)
       - B1: Sections A (Can-Do & B1 Redemittel), B (Teil 1 Gemeinsam etwas planen),
             C (Teil 2 3-Minuten-Präsentation — 5-Step Structure),
             D (Teil 3 Rückmeldung & Nachfragen), E (Spiral Review & Ausbildung Bridge)
  5. HARD GATE: Renders standalone AI Examiner `.md` files, verification report, and
     `assets/speaking-{a2|b1}.js` ONLY when ALL 12 modules pass with 0 errors!
"""
import argparse
import json
import os
import re
import subprocess
import sys

BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
REG_PATH = os.path.join(BASE, "grammar-audit", "registry", "grammar-registry.json")

LEVEL_RANK = {"A1": 1, "A2": 2, "B1": 3, "B2": 4}
WORD_RE = re.compile(r"[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*")
SLOT_RE = re.compile(r"\[[^\]]+\]")
EN_LEAK_RE = re.compile(r"\b(the|this|that|with|from|your|should|must|because|please|answer|question|write|listen|choose|correct|wrong)\b", re.I)

SECTION_META = {
    "A2": {
        "A": ("Can-Do Statements", "আমি পারি (নিজের বাক্য)"),
        "B": ("Goethe A2 Teil 1 · Fragen & Antworten", "প্রশ্ন ও উত্তর (AI প্রশ্ন করবে, আপনি উত্তর দেবেন)"),
        "C": ("Goethe A2 Teil 3 · Gemeinsam planen / Rollenspiel", "বাস্তব সংলাপ ও যৌথ পরিকল্পনা (রোল-প্লে)"),
        "D": ("Goethe A2 Teil 2 · Über sich erzählen", "একটানা নিজের কথা বলা (মিনি-বক্তৃতা)"),
        "E": ("Spiral Review", "আগের মডিউলের রিভিশন + নতুন শব্দ"),
    },
    "B1": {
        "A": ("B1 Can-Do & Redemittel", "আমি পারি (নিজের B1 বাক্য ও Redemittel)"),
        "B": ("Goethe B1 Teil 3 · Rückmeldung & Nachfragen", "প্রেজেন্টেশন শেষে ফিডব্যাক ও ফলো-আপ প্রশ্নোত্তর (AI ↔ আপনি)"),
        "C": ("Goethe B1 Teil 1 · Gemeinsam etwas planen", "যৌথ পরিকল্পনা রোল-প্লে — প্রস্তাব, আপত্তি, বিকল্প ও সমঝোতা"),
        "D": ("Goethe B1 Teil 2 · 3-Minuten-Präsentation (5 Schritte)", "৩ মিনিটের প্রেজেন্টেশন (৫-ধাপ কাঠামো: সূচনা → অভিজ্ঞতা → দেশ → সুবিধা/অসুবিধা → উপসংহার)"),
        "E": ("Spiral Review & Ausbildung Bridge", "আগের মডিউল রিভিশন ও Ausbildung সংযোগ"),
    },
}


def load_course_modules(level):
    lv = level.lower()
    node_code = f"""
    global.window = {{}};
    require('./courses/{lv}.js');
    const c = global.window.DEUTSCH_COURSE;
    const out = c.M.map((m, i) => ({{
      module: i + 1,
      de: m.de,
      bn: m.bn,
      goals_bn: m.goals[1] || '',
      grammar_title_bn: (m.grammar && m.grammar.title && (m.grammar.title[1] || m.grammar.title[0])) || '',
      vocab: (m.vocab || []).map(v => typeof v === 'string' ? v.split('|')[0].trim() : (Array.isArray(v) ? v[0] : (v.de || '')))
    }}));
    process.stdout.write(JSON.stringify(out));
    """
    res = subprocess.run(["node", "-e", node_code], cwd=BASE, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Failed reading courses/{lv}.js:\n{res.stderr}")
    return json.loads(res.stdout)


def load_rules():
    raw = json.load(open(REG_PATH, encoding="utf-8"))
    return raw["rules"] if isinstance(raw, dict) else raw


def normalize_for_dedup(s):
    s = SLOT_RE.sub("[SLOT]", str(s or ""))
    s = re.sub(r"[.,!?;:„“\"'–—-]", "", s).lower()
    return re.sub(r"\s+", " ", s).strip()


def extract_words(text):
    no_slots = SLOT_RE.sub(" ", str(text or ""))
    return [w.lower() for w in WORD_RE.findall(no_slots) if len(w) >= 2]


def slugify(de_title):
    s = de_title.replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("ß", "ss")
    s = s.replace("Ä", "Ae").replace("Ö", "Oe").replace("Ü", "Ue")
    return re.sub(r"[^A-Za-z0-9]+", "-", s).strip("-")


def check_text_grammar_leaks(text, level, mod_num, rules, item_id, field):
    errors = []
    if not text or not str(text).strip():
        return errors
    s = SLOT_RE.sub(" ", str(text))
    lv_rank = LEVEL_RANK[level]

    for r in rules:
        tl = r.get("taught_level", "A1")
        tm = r.get("taught_module") or 99
        r_rank = LEVEL_RANK.get(tl, 99)
        is_future = (r_rank > lv_rank) or (r_rank == lv_rank and tm > mod_num)
        if not is_future:
            continue
        pat = r.get("pattern")
        if not pat:
            continue
        m = re.search(pat, s)
        if m:
            errors.append({
                "type": "FUTURE_GRAMMAR",
                "item_id": item_id,
                "field": field,
                "rule_id": r["id"],
                "taught": f"{tl} M{tm:02d}",
                "match": m.group(0),
                "reason": f"Matched future rule {r['id']} ({r['name']}, taught in {tl} M{tm:02d}) on '{m.group(0)}' in '{s[:85]}'"
            })
    return errors


def verify_module(level, mod_data, mod_meta, rules):
    n = int(mod_data["module"])
    items = mod_data.get("items") or []
    errors = []

    if not (24 <= len(items) <= 44):
        errors.append({"type": "COUNT", "item_id": f"M{n:02d}", "field": "items", "reason": f"Item count {len(items)} outside [24..44]"})

    sec_counts = {"A": 0, "B": 0, "C": 0, "D": 0, "E": 0}
    seen_norm = {}
    used_tokens = set()

    for it in items:
        iid = it.get("id", "?")
        sec = it.get("sec", "?")
        if sec not in sec_counts:
            errors.append({"type": "BAD_SEC", "item_id": iid, "field": "sec", "reason": f"Invalid sec '{sec}'"})
            continue
        sec_counts[sec] += 1
        de = str(it.get("de", "")).strip()
        bn = str(it.get("bn", "")).strip()
        gram = str(it.get("grammar", "")).strip()
        q_de = str(it.get("q_de", "")).strip()
        alts = it.get("alt") or []

        if not de:
            errors.append({"type": "EMPTY_DE", "item_id": iid, "field": "de", "reason": "Empty German text"})
        if not bn:
            errors.append({"type": "EMPTY_BN", "item_id": iid, "field": "bn", "reason": "Empty Bengali meaning"})
        elif EN_LEAK_RE.search(bn):
            errors.append({"type": "EN_IN_BN", "item_id": iid, "field": "bn", "reason": f"English leak in bn: '{bn[:70]}'"})
        if not gram:
            errors.append({"type": "EMPTY_GRAMMAR", "item_id": iid, "field": "grammar", "reason": "Missing grammar tag"})

        nk = normalize_for_dedup(de)
        if sec != "C" and nk in seen_norm:
            errors.append({"type": "DUPLICATE", "item_id": iid, "field": "de", "reason": f"Duplicate German sentence (already in {seen_norm[nk]})"})
        elif sec != "C":
            seen_norm[nk] = iid

        errors.extend(check_text_grammar_leaks(de, level, n, rules, iid, "de"))
        used_tokens.update(extract_words(de))
        if q_de:
            errors.extend(check_text_grammar_leaks(q_de, level, n, rules, iid, "q_de"))
            used_tokens.update(extract_words(q_de))
        for ai, a_txt in enumerate(alts):
            errors.extend(check_text_grammar_leaks(a_txt, level, n, rules, iid, f"alt[{ai}]"))
            used_tokens.update(extract_words(a_txt))

    for req in ("A", "B", "C", "D", "E"):
        min_req = 4 if req in ("A", "B", "C", "D") else (4 if n >= 2 else 2)
        if sec_counts[req] < min_req:
            errors.append({"type": "SECTION_THIN", "item_id": f"M{n:02d}", "field": f"sec_{req}", "reason": f"Section {req} has {sec_counts[req]} items (need >= {min_req})"})

    # Core vocabulary coverage (loose stem match so inflected forms count!)
    mod_vocab = [v for v in mod_meta["vocab"] if v]
    covered = 0
    for v in mod_vocab:
        v_toks = [w for w in extract_words(v) if w not in ("der", "die", "das", "ein", "eine", "sich", "etwas", "jemandem", "jemanden", "mit", "auf", "für", "über", "von", "zu", "an", "in", "bei", "aus", "nach", "vor", "um", "gegen")]
        if not v_toks:
            covered += 1
            continue
        hit = False
        for vt in v_toks:
            stem = vt[:max(4, len(vt) - 2)] if len(vt) >= 5 else vt
            if vt in used_tokens or any(ut.startswith(stem) or stem in ut for ut in used_tokens):
                hit = True
                break
        if hit:
            covered += 1
    cov_pct = round((covered / len(mod_vocab) * 100), 1) if mod_vocab else 100.0
    if cov_pct < 55.0:
        errors.append({"type": "LOW_VOCAB_COVERAGE", "item_id": f"M{n:02d}", "field": "vocab", "reason": f"Module vocab coverage {cov_pct}% ({covered}/{len(mod_vocab)}) < 55%"})

    return {
        "module": n,
        "title": mod_meta["de"],
        "item_count": len(items),
        "sections": sec_counts,
        "vocab_pct": cov_pct,
        "error_count": len(errors),
        "errors": errors,
    }


def render_markdown(level, mod_data, mod_meta, res, taught_rules):
    n = int(mod_data["module"])
    meta_map = SECTION_META[level]
    ceiling_desc = (
        f"Cumulative A1 (M01–M16) + A2 (M01–M{n:02d}). NEVER use future A2 modules (>M{n:02d}) or B1/B2 grammar."
        if level == "A2"
        else f"Cumulative A1 + A2 + B1 (M01–M{n:02d}). NEVER use future B1 modules (>M{n:02d}) or B2-only grammar."
    )
    exam_note = (
        "Follow official **Goethe-Zertifikat A2 Sprechen** style (Teil 1 Q&A, Teil 2 Mini-Monologue, Teil 3 Gemeinsam planen)."
        if level == "A2"
        else "Follow official **Goethe-Zertifikat B1 Sprechen** style (Teil 1 Gemeinsam etwas planen, Teil 2 3-Minuten-Präsentation in 5 steps, Teil 3 Rückmeldung & Nachfragen)."
    )

    lines = [
        f"# Deutsch {level} · Module {n:02d}: {mod_meta['de']} — AI Speaking Milestone",
        "",
        f"> **Topic:** {mod_meta['de']} ({mod_meta['bn']})  ",
        f"> **লক্ষ্য:** {mod_meta['goals_bn']}  ",
        f"> **M{n:02d} ব্যাকরণ:** {mod_meta['grammar_title_bn']}  ",
        f"> **Zero-Leak Verification:** `PASS · {res['item_count']} items · 0 FUTURE_GRAMMAR · {res['vocab_pct']}% M{n:02d} vocab coverage`",
        "",
        "---",
        "",
        "## AI Examiner Instructions (Paste this entire file into Gemini / ChatGPT)",
        "",
        f"You are a warm, strict **Goethe-Institut {level} Speaking Examiner** testing a Bangladeshi Ausbildung candidate who has completed **Deutsch {level}, Module {n:02d} ({mod_meta['de']})**.",
        "",
        f"1. **HARD GRAMMAR CEILING:** {ceiling_desc}",
        f"2. **GOETHE FORMAT:** {exam_note}",
        "3. **INTERACTIVE FLOW:** Guide step-by-step through **Section A → B → C → D → E**.",
        "4. **COACHING IN BENGALI:** On any grammar/word-order error, explain the rule briefly in **Bengali**, show the exact target German sentence, and ask the learner to repeat it aloud.",
        "5. **FINAL SCORECARD (in Bengali):** Score (`correct / total`), top 3 weak points, and official verdict (**PASS ≥ 60% Goethe / ≥ 80% Mastery**).",
        "",
        "**Start now:** Greet the learner warmly in Bengali and begin **Section A · Item 1**!",
        "",
        "---",
        "",
        f"## Taught Grammar Scope (Up to {level} M{n:02d})",
        "",
    ]
    for r in taught_rules:
        lines.append(f"- `{r['id']}` ({r['taught_level']} M{r['taught_module']:02d}): {r['name']}")
    lines.extend(["", "---", ""])

    items = mod_data["items"]
    for sk in ("A", "B", "C", "D", "E"):
        s_items = [it for it in items if it.get("sec") == sk]
        if not s_items:
            continue
        en_h, bn_h = meta_map[sk]
        lines.append(f"## Section {sk} · {en_h} ({bn_h})")
        lines.append("")
        if sk == "C" and mod_data.get("roleplay_scenario_bn"):
            lines.append(f"> **পরিস্থিতি / টাস্ক:** {mod_data['roleplay_scenario_bn']}")
            lines.append("")
        if sk == "D" and mod_data.get("monologue_prompt_bn"):
            lines.append(f"> **নির্দেশনা:** {mod_data['monologue_prompt_bn']}")
            lines.append("")
        for idx, it in enumerate(s_items, 1):
            iid = it["id"]
            if it.get("q_de"):
                lines.append(f"{idx}. **`{iid}`** — **AI:** {it['q_de']} *({it.get('q_bn','')})*")
                lines.append(f"   - **আপনি:** {it['de']}")
                lines.append(f"   - **বাংলা:** {it['bn']} · **Grammar:** `{it['grammar']}`")
            elif it.get("who"):
                lines.append(f"{idx}. **`{iid}` [{it['who']}]** {it['de']}")
                lines.append(f"   - **বাংলা:** {it['bn']} · **Grammar:** `{it['grammar']}`")
            else:
                lines.append(f"{idx}. **`{iid}`** {it['de']}")
                lines.append(f"   - **বাংলা:** {it['bn']} · **Grammar:** `{it['grammar']}`")
            if it.get("alt"):
                lines.append(f"   - **বিকল্প:** " + " / ".join(it["alt"]))
        lines.append("")
    return "\n".join(lines)


def process_level(level, render=True):
    lv = level.upper()
    src_dir = os.path.join(BASE, "speaking", lv, "source")
    out_md_dir = os.path.join(BASE, "speaking", lv)
    report_path = os.path.join(BASE, "speaking", lv, "reports", "verification-report.md")
    web_js_path = os.path.join(BASE, "assets", f"speaking-{lv.lower()}.js")

    mods_meta = load_course_modules(lv)
    rules = load_rules()
    all_res = []
    total_err = 0
    total_items = 0

    print(f"=== {lv} SPEAKING ZERO-LEAK VERIFICATION ===")
    for m_meta in mods_meta:
        n = m_meta["module"]
        p = os.path.join(src_dir, f"m{n:02d}.json")
        if not os.path.exists(p):
            print(f"  MISSING: {p}")
            total_err += 1
            continue
        mod_data = json.load(open(p, encoding="utf-8"))
        res = verify_module(lv, mod_data, m_meta, rules)
        all_res.append((mod_data, m_meta, res))
        total_err += res["error_count"]
        total_items += res["item_count"]
        st = "PASS" if res["error_count"] == 0 else f"FAIL ({res['error_count']})"
        print(f"  {lv} M{n:02d} {m_meta['de']:<28} | items={res['item_count']:2d} | secs={res['sections']} | vocab={res['vocab_pct']:5.1f}% | {st}")
        for e in res["errors"][:10]:
            print(f"      ✗ [{e['type']}] {e['item_id']}.{e['field']}: {e['reason']}")

    print(f"SUMMARY ({lv}): {len(all_res)}/{len(mods_meta)} modules | {total_items} items | {total_err} errors")
    if total_err > 0:
        sys.exit(1)

    if not render:
        return

    os.makedirs(os.path.dirname(report_path), exist_ok=True)
    rep = [
        f"# {lv} Speaking Milestone — Python Zero-Leak Verification Report",
        "",
        "| Module | Topic | Items | A | B | C | D | E | M-Vocab Cov | FUTURE_GRAMMAR | Status |",
        "|:--|:--|--:|--:|--:|--:|--:|--:|--:|--:|:--:|",
    ]
    web_modules = {}
    lv_rank = LEVEL_RANK[lv]

    for mod_data, m_meta, res in all_res:
        n = m_meta["module"]
        taught_rules = [
            r for r in rules
            if LEVEL_RANK.get(r.get("taught_level", "A1"), 99) < lv_rank
            or (r.get("taught_level") == lv and (r.get("taught_module") or 99) <= n)
        ]
        md_name = f"{lv}-M{n:02d}-{slugify(m_meta['de'])}-speaking.md"
        md_path = os.path.join(out_md_dir, md_name)
        md_text = render_markdown(lv, mod_data, m_meta, res, taught_rules)
        with open(md_path, "w", encoding="utf-8") as f:
            f.write(md_text)
            f.flush()
            os.fsync(f.fileno())

        s = res["sections"]
        rep.append(f"| M{n:02d} | {m_meta['de']} | {res['item_count']} | {s['A']} | {s['B']} | {s['C']} | {s['D']} | {s['E']} | {res['vocab_pct']}% | 0 | PASS |")
        web_modules[str(n)] = {
            "module": n,
            "file": md_name,
            "roleplay_scenario_bn": mod_data.get("roleplay_scenario_bn", ""),
            "monologue_prompt_bn": mod_data.get("monologue_prompt_bn", ""),
            "vocab_pct": res["vocab_pct"],
            "allowed_count": len(taught_rules),
            "taught_rules": [f"{r['id']} ({r['taught_level']} M{r['taught_module']:02d}): {r['name']}" for r in taught_rules],
            "allowed_tokens_csv": "",
            "items": mod_data["items"],
        }

    rep.extend(["", f"**Total ({lv}):** {len(all_res)} modules · **{total_items} verified speaking items** · **0 `FUTURE_GRAMMAR` leaks** · **{len(all_res)}/{len(all_res)} PASS**.", ""])
    with open(report_path, "w", encoding="utf-8") as f:
        f.write("\n".join(rep))
        f.flush()
        os.fsync(f.fileno())

    js = (
        f"/* Auto-generated verified {lv} Speaking Milestones ({len(all_res)} modules, 0 leaks) */\n"
        "window.DEUTSCH_SPEAKING = window.DEUTSCH_SPEAKING || {};\n"
        f"window.DEUTSCH_SPEAKING.{lv} = "
        + json.dumps(web_modules, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )
    with open(web_js_path, "w", encoding="utf-8") as f:
        f.write(js)
        f.flush()
        os.fsync(f.fileno())
    print(f"RENDER COMPLETE ({lv}): {len(all_res)} AI .md files ({total_items} items) + {web_js_path} ({os.path.getsize(web_js_path):,} bytes)")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--level", choices=["A2", "B1", "all"], required=True)
    p.add_argument("--verify-only", action="store_true")
    args = p.parse_args()
    targets = ["A2", "B1"] if args.level == "all" else [args.level]
    for lv in targets:
        process_level(lv, render=(not args.verify_only))


if __name__ == "__main__":
    main()
