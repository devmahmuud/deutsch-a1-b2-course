#!/usr/bin/env python3
"""
Rebuilds the self-contained offline index.html from assets/, courses/{a1..b2}.js,
assets/lexicon/{core,a1,esati-a1-b2}.json, and assets/wi-fsrs/*.js.

Also emits:
  - assets/wi-fsrs.bundle.js (classic IIFE non-module bundle exposing window.ESA_WI_FSRS)
  - assets/lexicon/lexicon-bundle.js (exposing window.__ESA_LEXICON_SHARDS)

Run this after any course, lexicon, or UI update so Chrome (content://), file://,
AntiGem preview, localhost, and HTTPS PWA all stay 100% synchronized.
"""
import datetime
import json
import os
import re
import subprocess
import urllib.parse

BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))

# Exact topological dependency order (zero circular deps!)
WI_FSRS_MODULES = [
    "icons",
    "store",
    "audio",
    "ui",
    "pronunciation-bn",
    "german-morphology",
    "sentence-diff",
    "fsrs-engine",
    "verb-matrix-engine",
    "verb-practice-chain",
    "lexicon-store",
    "tap-engine",
    "fsrs",
    "sync-merge",
    "github-sync",
    "word-inspector",
    "german-keyboard-bar",
    "fsrs-modes",
    "fsrs-view",
]


def read_text(rel):
    with open(os.path.join(BASE, rel), "r", encoding="utf-8") as f:
        return f.read().strip()


def safe_script(js):
    return js.replace("</script>", "<\\/script>").replace("</SCRIPT>", "<\\/SCRIPT>")


def transform_esm_to_cjs(mod_name, src):
    """
    Deterministic ES Module -> Classic JS closure transformer for our clean named-export
    modules in assets/wi-fsrs/*.js (verified syntax via `node --check`).
    """
    exported_names = []

    # 1. Transform `import { a, b as c } from './mod.js';` (multiline safe)
    def repl_import(m):
        spec = m.group(1)
        target = os.path.splitext(os.path.basename(m.group(2)))[0]
        # Convert `foo as bar` -> `foo: bar` for JS object destructuring
        parts = []
        for item in spec.split(","):
            item = item.strip()
            if not item:
                continue
            as_m = re.match(r"^(\w+)\s+as\s+(\w+)$", item)
            if as_m:
                parts.append(f"{as_m.group(1)}: {as_m.group(2)}")
            else:
                parts.append(item)
        return f"const {{ {', '.join(parts)} }} = __req({json.dumps(target)});"

    code = re.sub(
        r"^import\s*\{([\s\S]*?)\}\s*from\s*['\"]([^'\"]+)['\"];?",
        repl_import,
        src,
        flags=re.M,
    )

    # 2. Transform bare re-export block `export { a, b, ... };`
    def repl_export_list(m):
        spec = m.group(1)
        assigns = []
        for item in spec.split(","):
            item = item.strip()
            if not item:
                continue
            as_m = re.match(r"^(\w+)\s+as\s+(\w+)$", item)
            if as_m:
                assigns.append(f"exports.{as_m.group(2)} = {as_m.group(1)};")
            else:
                assigns.append(f"exports.{item} = {item};")
        return "\n".join(assigns)

    code = re.sub(
        r"^export\s*\{([\s\S]*?)\}\s*;?",
        repl_export_list,
        code,
        flags=re.M,
    )

    # 3. Transform `export const|let|var NAME =`
    def repl_export_var(m):
        kind, name = m.group(1), m.group(2)
        exported_names.append(name)
        return f"{kind} {name} ="

    code = re.sub(r"^export\s+(const|let|var)\s+(\w+)\s*=", repl_export_var, code, flags=re.M)

    # 4. Transform `export [async] function NAME(`
    def repl_export_fn(m):
        async_kw = m.group(1) or ""
        name = m.group(2)
        exported_names.append(name)
        return f"{async_kw}function {name}("

    code = re.sub(r"^export\s+(async\s+)?function\s+(\w+)\s*\(", repl_export_fn, code, flags=re.M)

    # Ensure zero leftover top-level `import ` or `export ` lines
    leftover = re.findall(r"^(?:import|export)\s+.*$", code, flags=re.M)
    assert not leftover, f"Untransformed ESM syntax in {mod_name}: {leftover}"

    trailer = "\n".join(f"exports.{n} = {n};" for n in exported_names)
    return f"__def({json.dumps(mod_name)}, function(exports, __req) {{\n{code}\n{trailer}\n}});"


def build_wi_fsrs_bundle():
    parts = [
        "/* Auto-generated classic JS bundle of assets/wi-fsrs/*.js (zero CORS on content:// & file://) */",
        "(function(global){",
        '"use strict";',
        "const __factories = Object.create(null);",
        "const __cache = Object.create(null);",
        "function __def(id, fn) { __factories[id] = fn; }",
        "function __req(id) {",
        "  if (__cache[id]) return __cache[id];",
        "  if (!__factories[id]) throw new Error('Missing bundled module: ' + id);",
        "  const exp = {};",
        "  __cache[id] = exp;",
        "  __factories[id](exp, __req);",
        "  return exp;",
        "}",
    ]

    for mod in WI_FSRS_MODULES:
        src = read_text(f"assets/wi-fsrs/{mod}.js")
        parts.append(transform_esm_to_cjs(mod, src))

    parts.append("""
const iconsMod = __req('icons');
const storeMod = __req('store');
const audioMod = __req('audio');
const uiMod = __req('ui');
const lexMod = __req('lexicon-store');
const fsrsEngMod = __req('fsrs-engine');
const fsrsMod = __req('fsrs');
const syncMergeMod = __req('sync-merge');
const ghSyncMod = __req('github-sync');
const wiMod = __req('word-inspector');
const kbdMod = __req('german-keyboard-bar');
const fsrsViewMod = __req('fsrs-view');

global.ESA_WI_FSRS = {
  icon: iconsMod.icon,
  store: storeMod.store,
  audio: audioMod.audio,
  ui: uiMod.ui,
  esc: uiMod.esc,
  lexiconStore: lexMod.lexiconStore,
  fsrs: fsrsMod.fsrs,
  toBnNum: fsrsEngMod.toBnNum,
  syncMerge: syncMergeMod,
  githubSync: ghSyncMod.githubSync,
  fsrsView: fsrsViewMod.fsrsView,
  initGlobalWordInspector: wiMod.initGlobalWordInspector,
  openWordInspector: wiMod.openWordInspector,
  openWordInspectorById: wiMod.openWordInspectorById,
  hideWordInspector: wiMod.hideWordInspector,
  isWordInspectorOpen: wiMod.isWordInspectorOpen,
  initGermanKeyboardBar: kbdMod.initGermanKeyboardBar,
  hideGermanKeyboardBar: kbdMod.hideGermanKeyboardBar
};
})(typeof window !== 'undefined' ? window : globalThis);
""")
    bundle = "\n".join(parts)
    out_path = os.path.join(BASE, "assets", "wi-fsrs.bundle.js")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(bundle)
        f.flush()
        os.fsync(f.fileno())

    # Validate generated JS syntax via Node!
    res = subprocess.run(["node", "--check", out_path], capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Syntax error in wi-fsrs.bundle.js:\n{res.stderr}")
    return bundle


def build_lexicon_bundle():
    shards = {}
    for key, fn in (("core", "core.json"), ("a1", "a1.json"), ("esati", "esati-a1-b2.json")):
        p = os.path.join(BASE, "assets", "lexicon", fn)
        with open(p, "r", encoding="utf-8") as f:
            shards[key] = json.load(f)
    js = "window.__ESA_LEXICON_SHARDS=" + json.dumps(shards, ensure_ascii=False, separators=(",", ":")) + ";"
    out_path = os.path.join(BASE, "assets", "lexicon", "lexicon-bundle.js")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(js)
        f.flush()
        os.fsync(f.fileno())
    return js


def stamp_service_worker(build_id):
    sw_path = os.path.join(BASE, "sw.js")
    if not os.path.exists(sw_path):
        return
    txt = open(sw_path, "r", encoding="utf-8").read()
    updated = re.sub(r'const BUILD_ID = "[^"]+";', f'const BUILD_ID = "{build_id}";', txt, count=1)
    with open(sw_path, "w", encoding="utf-8") as f:
        f.write(updated)
        f.flush()
        os.fsync(f.fileno())


def main():
    build_id = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d-%H%M%S")
    stamp_service_worker(build_id)
    course_css = read_text("assets/course.css")
    exam_css = read_text("assets/exam-studio.css") if os.path.exists(os.path.join(BASE, "assets/exam-studio.css")) else ""
    wi_fsrs_css = read_text("assets/wi-fsrs.css")
    config_js = safe_script(read_text("assets/config.js"))
    lexicon_js = safe_script(build_lexicon_bundle())
    wi_fsrs_js = safe_script(build_wi_fsrs_bundle())
    speaking_blocks = []
    for lvl in ("a1", "a2", "b1", "b2"):
        sp_rel = f"assets/speaking-{lvl}.js"
        if os.path.exists(os.path.join(BASE, sp_rel)):
            speaking_blocks.append(safe_script(read_text(sp_rel)))
    speaking_js = "\n".join(speaking_blocks)
    exam_blocks = []
    for ex_rel in (
        "assets/exam-data-a1.js",
        "assets/exam-data-a2.js",
        "assets/exam-data-b1.js",
        "assets/ausbildung-interview.js",
        "assets/exam-studio.js",
    ):
        if os.path.exists(os.path.join(BASE, ex_rel)):
            exam_blocks.append(safe_script(read_text(ex_rel)))
    exam_js = "\n".join(exam_blocks)
    course_js = safe_script(read_text("assets/course.js"))
    icon_svg = read_text("assets/icon.svg")
    icon_data_uri = "data:image/svg+xml," + urllib.parse.quote(icon_svg, safe="")

    course_blocks = []
    for lvl in ("A1", "A2", "B1", "B2"):
        src = safe_script(read_text(f"courses/{lvl.lower()}.js"))
        course_blocks.append(
            f"(function(){{\n{src}\nwindow.DEUTSCH_COURSES.{lvl}=window.DEUTSCH_COURSE;\n}})();"
        )

    bundled_courses = (
        "window.DEUTSCH_COURSES={};\n"
        + "\n".join(course_blocks)
        + "\ndelete window.DEUTSCH_COURSE;"
    )

    html = f"""<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<meta name="theme-color" content="#1F2A37">
<meta name="esa-build-id" content="{build_id}">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Deutsch A1–B2">
<title>Deutsch A1: জার্মান A1 কোর্স (বাংলা)</title>
<meta name="description" content="সম্পূর্ণ অফলাইন জার্মান A1–B2 কোর্স (বাংলা): ৫২টি মডিউল, অডিও, ব্যাকরণ, সংলাপ, অনুশীলন, স্পিকিং মাইলস্টোন, Word Inspector ও Anki FSRS-5 স্টুডিও।">
<link rel="icon" href="{icon_data_uri}" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/icon-192.png">
<link rel="manifest" href="manifest.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600&family=Hind+Siliguri:wght@400;500;600&display=swap" rel="stylesheet">
<style>
{course_css}

{exam_css}

{wi_fsrs_css}
</style>
</head>
<body>
<header class="bar">
  <a class="brand" href="#A1" aria-label="হোম">
    <span class="hsign">A1</span>
    <span class="t" id="brandTitle">Deutsch A1<small>অফলাইন কোর্স · বাংলা</small></span>
  </a>
  <span class="sp"></span>
  <button class="dw-icon-pill dw-fsrs-pill" id="dw-btn-fsrs" type="button" hidden aria-label="Anki FSRS স্টুডিও" title="Anki FSRS স্পেসড রিপিটেশন"></button>
  <button class="dw-icon-pill dw-sync-pill" id="dw-btn-sync" type="button" hidden aria-label="GitHub ক্লাউড সিঙ্ক" title="GitHub ক্লাউড সিঙ্ক"></button>
  <button class="themebtn installbtn" id="installBtn" type="button" aria-label="মোবাইলে ইনস্টল করুন" title="মোবাইলে ইনস্টল করুন">⬇ <span>ইনস্টল</span></button>
  <button class="themebtn" id="settingsBtn" type="button" aria-label="সেটিংস" title="সেটিংস ও অডিও স্পিড">⚙</button>
  <button class="themebtn" id="themeBtn" type="button" aria-label="থিম পরিবর্তন করুন" title="থিম পরিবর্তন করুন">◐</button>
</header>

<main id="app">
  <section class="hero">
    <p class="inst">E-SA Training Institute · অফলাইন সেল্ফ-স্টাডি</p>
    <h1>Deutsch A1</h1>
    <p class="bn" lang="bn">কোর্স লোড হচ্ছে…</p>
  </section>
</main>

<footer class="app-footer">
  <p id="footerLevels">লেভেল: <a href="#A1">Deutsch A1</a> · <a href="#A2">Deutsch A2</a> · <a href="#B1">Deutsch B1</a> · <a href="#B2">Deutsch B2</a></p>
  <p class="bn" lang="bn">অফলাইন ব্যক্তিগত অনুশীলন বিল্ড (A1–B2) · Word Inspector ও Anki FSRS-5 · অগ্রগতি ব্রাউজারে সেভ থাকে</p>
</footer>

<div id="settingsBackdrop" class="drawer-backdrop" hidden></div>
<aside id="settingsDrawer" class="drawer-panel" hidden role="dialog" aria-modal="true" aria-label="সেটিংস"></aside>

<div id="dw-toast-root" class="dw-toast-root" aria-live="polite" aria-atomic="true"></div>
<div id="dw-modal-root" class="dw-modal-root" hidden></div>

<script>
window.__deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", function(e){{
  e.preventDefault();
  window.__deferredInstallPrompt = e;
  window.dispatchEvent(new Event("deutsch:installready"));
}});
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {{
  window.addEventListener("load", function(){{
    navigator.serviceWorker.register("./sw.js").catch(function(){{}});
  }});
}}
</script>
<script>
{config_js}
</script>
<script>
{lexicon_js}
</script>
<script>
{wi_fsrs_js}
</script>
<script>
{bundled_courses}
</script>
<script>
{speaking_js}
</script>
<script>
{exam_js}
</script>
<script>
{course_js}
</script>
</body>
</html>
"""

    out_path = os.path.join(BASE, "index.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html)
        f.flush()
        os.fsync(f.fileno())
    print(f"Rebuilt {out_path} ({os.path.getsize(out_path):,} bytes) [BUILD_ID={build_id}]")
    print(f"  - wi-fsrs.bundle.js: {os.path.getsize(os.path.join(BASE, 'assets/wi-fsrs.bundle.js')):,} bytes (node --check OK)")
    print(f"  - lexicon-bundle.js: {os.path.getsize(os.path.join(BASE, 'assets/lexicon/lexicon-bundle.js')):,} bytes")


if __name__ == "__main__":
    main()
