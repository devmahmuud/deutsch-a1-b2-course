#!/usr/bin/env python3
"""
Goethe-Institut A1–B1 Grammar Completeness Auditor & Catalog Renderer.

Reads `goethe-institut-level/catalog/goethe-a1-b1-master-matrix.json`,
validates schema integrity and cross-checks referenced course modules
against `courses/a1.js`, `courses/a2.js`, `courses/b1.js`, `courses/b2.js`
and `grammar-audit/registry/grammar-registry.json`, then regenerates:
  - goethe-institut-level/catalog/goethe-a1-grammar.md
  - goethe-institut-level/catalog/goethe-a2-grammar.md
  - goethe-institut-level/catalog/goethe-b1-grammar.md
  - goethe-institut-level/audit/coverage-gap-report.md
"""
import json
import os
import pathlib
import re
import subprocess
import sys
from collections import Counter, defaultdict

ROOT = pathlib.Path(__file__).resolve().parents[2]
GOETHE_DIR = ROOT / "goethe-institut-level"
MATRIX_PATH = GOETHE_DIR / "catalog" / "goethe-a1-b1-master-matrix.json"
REGISTRY_PATH = ROOT / "grammar-audit" / "registry" / "grammar-registry.json"

VALID_LEVELS = {"A1", "A2", "B1"}
VALID_STATUSES = {"COVERED_A1_B1", "PARTIAL_A1_B1", "IN_B2_ONLY", "MISSING"}
VALID_PRIORITIES = {"kritisch", "hoch", "mittel"}
VALID_SCOPE_TIERS = {"core_active", "rezeptiv_b1_plus"}

SCOPE_BN = {
    "core_active": "সক্রিয় A1–B1 (Core Active)",
    "rezeptiv_b1_plus": "রিসেপ্টিভ B1+ (Rezeptiv / B1+ সীমারেখা)",
}

STATUS_BADGE = {
    "COVERED_A1_B1": "✅ কভার আছে (A1–B1)",
    "PARTIAL_A1_B1": "⚠️ আংশিক (A1–B1)",
    "IN_B2_ONLY": "🟠 শুধু B2-তে আছে",
    "MISSING": "❌ অনুপস্থিত (MISSING)",
}

PRIO_BN = {
    "kritisch": "অত্যন্ত জরুরি (Kritisch)",
    "hoch": "উচ্চ (Hoch)",
    "mittel": "মধ্যম (Mittel)",
}


def fsync_write(path: pathlib.Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
        f.flush()
        os.fsync(f.fileno())


def load_course_module_counts() -> dict:
    script = r"""
const fs = require('fs');
const vm = require('vm');
const out = {};
for (const lv of ['a1','a2','b1','b2']) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(`courses/${lv}.js`, 'utf8'), ctx);
  const c = ctx.window.DEUTSCH_COURSE;
  out[lv.toUpperCase()] = c.M.map((m, i) => ({
    code: `${lv.toUpperCase()} M${String(i+1).padStart(2,'0')}`,
    de: m.de,
    bn: m.bn,
    grammarTitleDe: m.grammar?.title?.[0] || '',
    grammarTitleBn: m.grammar?.title?.[1] || '',
  }));
}
console.log(JSON.stringify(out));
"""
    res = subprocess.run(
        ["node", "-e", script],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(res.stdout)


def validate_matrix(data: dict, course_mods: dict) -> list[str]:
    errors = []
    valid_mod_codes = {m["code"] for mods in course_mods.values() for m in mods}
    valid_mod_codes.add("A1 Guide/Sounds")

    units = data.get("units", [])
    seen_ids = set()
    for u in units:
        uid = u.get("id", "<no-id>")
        if uid in seen_ids:
            errors.append(f"Duplicate ID: {uid}")
        seen_ids.add(uid)

        for req in [
            "id", "goethe_level", "domain", "name_de", "name_bn",
            "official_source", "key_structures", "situations_bn",
            "ausbildung_priority", "scope_tier", "project_status", "current_modules",
            "recommended_target_module", "gap_notes_bn",
        ]:
            if req not in u:
                errors.append(f"{uid}: missing key '{req}'")

        if u.get("goethe_level") not in VALID_LEVELS:
            errors.append(f"{uid}: invalid goethe_level '{u.get('goethe_level')}'")
        if u.get("project_status") not in VALID_STATUSES:
            errors.append(f"{uid}: invalid project_status '{u.get('project_status')}'")
        if u.get("ausbildung_priority") not in VALID_PRIORITIES:
            errors.append(f"{uid}: invalid priority '{u.get('ausbildung_priority')}'")
        if u.get("scope_tier") not in VALID_SCOPE_TIERS:
            errors.append(f"{uid}: invalid scope_tier '{u.get('scope_tier')}'")
        if not u.get("key_structures"):
            errors.append(f"{uid}: empty key_structures")

        mods = u.get("current_modules", [])
        for mc in mods:
            if mc not in valid_mod_codes:
                errors.append(f"{uid}: unknown current_module '{mc}'")

        st = u.get("project_status")
        if st == "MISSING" and mods:
            errors.append(f"{uid}: status is MISSING but current_modules={mods}")
        if st == "IN_B2_ONLY" and not (mods and all(m.startswith("B2 ") for m in mods)):
            errors.append(f"{uid}: status is IN_B2_ONLY but current_modules={mods}")
        if st == "COVERED_A1_B1" and not any(
            m.startswith(("A1 ", "A2 ", "B1 ")) for m in mods
        ):
            errors.append(f"{uid}: status is COVERED_A1_B1 but no A1–B1 module in {mods}")

        tgt = u.get("recommended_target_module", "")
        if tgt not in valid_mod_codes or tgt.startswith("B2 "):
            errors.append(f"{uid}: recommended_target_module '{tgt}' must be a valid A1–B1 module")

    return errors


def render_level_catalog(level: str, units: list[dict], mod_lookup: dict) -> str:
    titles = {
        "A1": ("Goethe-Zertifikat A1 (*Start Deutsch 1*)", "প্রথম স্তর — মৌলিক দৈনন্দিন যোগাযোগ"),
        "A2": ("Goethe-Zertifikat A2", "দ্বিতীয় স্তর — দৈনন্দিন জীবন, কাজ ও প্রাথমিক অধীন বাক্য"),
        "B1": ("Goethe-Zertifikat B1 (*Ausbildung প্রধান মানদণ্ড*)", "তৃতীয় স্তর — স্বাধীন ভাষা ব্যবহার, জটিল ব্যাকরণ ও পেশাগত প্রস্তুতি"),
    }
    heading, subtitle = titles[level]
    counts = Counter(u["project_status"] for u in units)
    total = len(units)
    cov = counts["COVERED_A1_B1"]
    part = counts["PARTIAL_A1_B1"]
    b2o = counts["IN_B2_ONLY"]
    miss = counts["MISSING"]

    lines = [
        f"# {heading} — সম্পূর্ণ ব্যাকরণ ক্যাটালগ ({total}টি ইউনিট)",
        "",
        f"> **স্তরের সারসংক্ষেপ:** {subtitle}  ",
        f"> **বর্তমান প্রজেক্ট কভারেজ:** ✅ পূর্ণ কভার `{cov}/{total}` · ⚠️ আংশিক `{part}` · 🟠 শুধু B2-তে `{b2o}` · ❌ অনুপস্থিত `{miss}`  ",
        "> **উৎস:** `catalog/goethe-a1-b1-master-matrix.json` থেকে স্বয়ংক্রিয়ভাবে জেনারেটেড (`check_goethe_coverage.py`)",
        "",
        "---",
        "",
        "## দ্রুত সূচিপত্র (Quick Index)",
        "",
        "| ID | ডোমেইন | জার্মান ব্যাকরণ বিষয় | বাংলা নাম | বর্তমান মডিউল | অবস্থা | টার্গেট মডিউল |",
        "|---|---|---|---|---|---|---|",
    ]
    for u in units:
        cur = ", ".join(f"`{m}`" for m in u["current_modules"]) if u["current_modules"] else "—"
        lines.append(
            f"| `{u['id']}` | {u['domain']} | **{u['name_de']}** | {u['name_bn']} | {cur} | {STATUS_BADGE[u['project_status']]} | `{u['recommended_target_module']}` |"
        )

    lines.extend(["", "---", "", "## বিস্তারিত ব্যাকরণ বিবরণী (উৎস, কাঠামো ও ব্যবহারিক পরিস্থিতি)", ""])

    by_domain = defaultdict(list)
    for u in units:
        by_domain[u["domain"]].append(u)

    for domain, d_units in by_domain.items():
        lines.append(f"### ডোমেইন: {domain}")
        lines.append("")
        for u in d_units:
            cur_desc = []
            for mc in u["current_modules"]:
                if mc in mod_lookup:
                    cur_desc.append(f"`{mc}` ({mod_lookup[mc]['de']})")
                else:
                    cur_desc.append(f"`{mc}`")
            cur_str = ", ".join(cur_desc) if cur_desc else "কোনো মডিউলে নেই"

            lines.append(f"#### `{u['id']}` — {u['name_de']}")
            lines.append(f"- **বাংলা নাম:** {u['name_bn']}")
            lines.append(f"- **অফিসিয়াল উৎস:** {u['official_source']}")
            lines.append(f"- **Ausbildung গুরুত্ব:** {PRIO_BN[u['ausbildung_priority']]} · **স্কোপ:** {SCOPE_BN[u['scope_tier']]}")
            lines.append(f"- **প্রজেক্টে বর্তমান অবস্থা:** {STATUS_BADGE[u['project_status']]} — {cur_str}")
            lines.append(f"- **টার্গেট মডিউল (A1–B1):** `{u['recommended_target_module']}`")
            lines.append("- **মূল কাঠামো ও উদাহরণ:**")
            for ks in u["key_structures"]:
                lines.append(f"  - `{ks}`")
            lines.append(f"- **বাস্তব ব্যবহার ও পরিস্থিতি (Situations):** {u['situations_bn']}")
            lines.append(f"- **অডিট / অ্যাকশন নোট:** {u['gap_notes_bn']}")
            lines.append("")

    return "\n".join(lines).rstrip() + "\n"


def render_gap_report(data: dict, reg_count: int) -> str:
    units = data["units"]
    total = len(units)
    c_all = Counter(u["project_status"] for u in units)

    full_pct = (c_all["COVERED_A1_B1"] / total * 100) if total else 0
    partial_plus_full = ((c_all["COVERED_A1_B1"] + c_all["PARTIAL_A1_B1"]) / total * 100) if total else 0

    a1_n = sum(1 for u in units if u["goethe_level"] == "A1")
    a2_n = sum(1 for u in units if u["goethe_level"] == "A2")
    b1_n = sum(1 for u in units if u["goethe_level"] == "B1")
    rez_n = sum(1 for u in units if u.get("scope_tier") == "rezeptiv_b1_plus")

    lines = [
        "# Goethe-Institut A1–B1 ব্যাকরণ কভারেজ ও গ্যাপ অডিট রিপোর্ট",
        "",
        f"- **তারিখ:** `{data.get('updated')}` · **স্কিমা:** `v{data.get('schema_version')}`",
        f"- **মানদণ্ড:** {data.get('target_standard')}",
        f"- **মোট ক্যানোনিকাল Goethe A1–B1 ব্যাকরণ ইউনিট:** **{total}** (`A1: {a1_n}`, `A2: {a2_n}`, `B1: {b1_n}`; এর মধ্যে সক্রিয় কোর `{total - rez_n}` + রিসেপ্টিভ B1+ সীমারেখা `{rez_n}`)",
        f"- **বর্তমান `grammar-registry.json` নিয়ম সংখ্যা:** `{reg_count}` *(Phase 1-এ এটি {total} ইউনিটের সাথে সিঙ্ক করা হবে)*",
        "",
        "---",
        "",
        "## ১. সামগ্রিক স্কোরবোর্ড (A1–B1 বনাম Goethe-Institut মানদণ্ড)",
        "",
        "| স্তর | মোট ইউনিট | ✅ পূর্ণ কভার (A1–B1) | ⚠️ আংশিক (A1–B1) | 🟠 শুধু B2-তে | ❌ অনুপস্থিত (MISSING) | পূর্ণ কভারেজ % |",
        "|---|---:|---:|---:|---:|---:|---:|",
    ]
    for lv in ["A1", "A2", "B1"]:
        sub = [u for u in units if u["goethe_level"] == lv]
        c = Counter(u["project_status"] for u in sub)
        pct = c["COVERED_A1_B1"] / len(sub) * 100
        lines.append(
            f"| **Goethe {lv}** | {len(sub)} | {c['COVERED_A1_B1']} | {c['PARTIAL_A1_B1']} | {c['IN_B2_ONLY']} | {c['MISSING']} | **{pct:.1f}%** |"
        )
    lines.append(
        f"| **মোট (A1–B1)** | **{total}** | **{c_all['COVERED_A1_B1']}** | **{c_all['PARTIAL_A1_B1']}** | **{c_all['IN_B2_ONLY']}** | **{c_all['MISSING']}** | **{full_pct:.1f}%** |"
    )
    lines.extend([
        "",
        f"> **ব্যাখ্যা:** বর্তমানে আমাদের A1–B1-এ **{c_all['COVERED_A1_B1']}/{total} ({full_pct:.1f}%)** পূর্ণ কভার আছে এবং আরও **{c_all['PARTIAL_A1_B1']}টি** আংশিক কভার আছে (মোট **{partial_plus_full:.1f}%** স্পর্শকৃত)। বাকি **{c_all['IN_B2_ONLY']}টি** বর্তমানে কেবল B2-তে পড়ে আছে এবং **{c_all['MISSING']}টি** সম্পূর্ণ অনুপস্থিত।",
        "",
        "---",
        "",
    ])

    def section(title: str, status_key: str, desc: str) -> None:
        sub = [u for u in units if u["project_status"] == status_key]
        lines.append(f"## {title} ({len(sub)}টি)")
        lines.append("")
        lines.append(desc)
        lines.append("")
        if not sub:
            lines.append("_কোনো আইটেম বাকি নেই!_")
            lines.append("")
            return
        lines.append("| ID | Goethe স্তর | গুরুত্ব | জার্মান ব্যাকরণ বিষয় | বর্তমান | টার্গেট (A1–B1) | করণীয় নোট |")
        lines.append("|---|---|---|---|---|---|---|")
        for u in sub:
            cur = ", ".join(u["current_modules"]) if u["current_modules"] else "—"
            lines.append(
                f"| `{u['id']}` | {u['goethe_level']} | {u['ausbildung_priority']} | **{u['name_de']}** ({u['name_bn']}) | `{cur}` | `{u['recommended_target_module']}` | {u['gap_notes_bn']} |"
            )
        lines.append("")

    section(
        "২. সম্পূর্ণ অনুপস্থিত ব্যাকরণ (MISSING — অগ্রাধিকার ১)",
        "MISSING",
        "এই ব্যাকরণগুলো বর্তমানে A1–B2 কোথাও ব্যাকরণ হিসেবে শেখানো হয়নি। Phase 1-এ এগুলোকে নির্ধারিত A1–B1 টার্গেট মডিউলে ব্যাখ্যা, টেবিল ও কুইজসহ যুক্ত করতে হবে।",
    )
    section(
        "৩. শুধু B2-তে থাকা Goethe A2/B1 ব্যাকরণ (IN_B2_ONLY — অগ্রাধিকার ২)",
        "IN_B2_ONLY",
        "এই ব্যাকরণগুলো Goethe-Institut অনুযায়ী A2 বা B1 স্তরের, কিন্তু আমাদের প্রজেক্টে প্রথম আসে B2-তে। শুধু A1–B1 পড়া Ausbildung শিক্ষার্থীদের জন্য এগুলোকে A2/B1-এ নিয়ে আসতে হবে।",
    )
    section(
        "৪. আংশিকভাবে কভার করা ব্যাকরণ (PARTIAL_A1_B1 — অগ্রাধিকার ৩)",
        "PARTIAL_A1_B1",
        "এই টপিকগুলোর মূল অংশ A1–B1-এ আছে, তবে কিছু জরুরি উপ-নিয়ম (যেমন `Wenn ich Zeit hätte, würde ich…`, `bis/seitdem/da`, `sondern`, `nicht`-এর অবস্থান) যুক্ত করলে শতভাগ সম্পূর্ণ হবে।",
    )

    # Target module workload breakdown for future autonomous agents
    by_target = defaultdict(list)
    for u in units:
        if u["project_status"] != "COVERED_A1_B1":
            by_target[u["recommended_target_module"]].append(u)

    lines.extend([
        "---",
        "",
        "## ৫. পরবর্তী এজেন্টের জন্য মডিউল-ভিত্তিক কাজের তালিকা (Actionable Target Map)",
        "",
        "Phase 1 শুরু করলে প্রতিটি A1–B1 মডিউলে ঠিক কোন কোন আইটেম যোগ/সম্পূর্ণ করতে হবে:",
        "",
    ])
    for mod in sorted(by_target.keys()):
        items = ", ".join(f"`{u['id']}` ({u['project_status']})" for u in by_target[mod])
        lines.append(f"- **`{mod}`** ({len(by_target[mod])}টি): {items}")
    lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def main() -> int:
    data = json.loads(MATRIX_PATH.read_text(encoding="utf-8"))
    course_mods = load_course_module_counts()
    mod_lookup = {m["code"]: m for mods in course_mods.values() for m in mods}

    errors = validate_matrix(data, course_mods)
    if errors:
        print("VALIDATION ERRORS:", file=sys.stderr)
        for e in errors:
            print("  -", e, file=sys.stderr)
        return 1

    reg = json.loads(REGISTRY_PATH.read_text(encoding="utf-8"))
    reg_count = len(reg.get("rules", reg) if isinstance(reg, dict) else reg)

    units = data["units"]
    for lv in ["A1", "A2", "B1"]:
        lv_units = [u for u in units if u["goethe_level"] == lv]
        md = render_level_catalog(lv, lv_units, mod_lookup)
        fsync_write(GOETHE_DIR / "catalog" / f"goethe-{lv.lower()}-grammar.md", md)

    gap_md = render_gap_report(data, reg_count)
    fsync_write(GOETHE_DIR / "audit" / "coverage-gap-report.md", gap_md)

    c = Counter(u["project_status"] for u in units)
    print("=== GOETHE A1–B1 COVERAGE AUDIT COMPLETE ===")
    print(f"  Total canonical units : {len(units)}")
    for lv in ["A1", "A2", "B1"]:
        sub = [u for u in units if u["goethe_level"] == lv]
        sc = Counter(u["project_status"] for u in sub)
        print(
            f"  Goethe {lv}: total={len(sub):2d} | COVERED={sc['COVERED_A1_B1']:2d} | PARTIAL={sc['PARTIAL_A1_B1']:2d} | B2_ONLY={sc['IN_B2_ONLY']:2d} | MISSING={sc['MISSING']:2d}"
        )
    print(
        f"  TOTAL   : total={len(units):2d} | COVERED={c['COVERED_A1_B1']:2d} ({c['COVERED_A1_B1']/len(units)*100:.1f}%) | PARTIAL={c['PARTIAL_A1_B1']:2d} | B2_ONLY={c['IN_B2_ONLY']:2d} | MISSING={c['MISSING']:2d}"
    )
    print("  Generated: catalog/goethe-{a1,a2,b1}-grammar.md + audit/coverage-gap-report.md")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
