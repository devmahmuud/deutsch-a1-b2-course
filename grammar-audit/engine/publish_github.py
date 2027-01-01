#!/usr/bin/env python3
"""
1-Command Auto-Publish Pipeline for GitHub Pages (https://devmahmuud.github.io/deutsch-a1-b2-course/):
  1. Rebuilds assets/lexicon/esati-a1-b2.json
  2. Rebuilds index.html + assets/wi-fsrs.bundle.js + stamps fresh BUILD_ID in sw.js
  3. Runs grammar audit (verifying A1 stays at 0 violations)
  4. Commits & pushes to origin/main -> GitHub Pages auto-deploys & Network-First SW auto-updates browser!
"""
import os
import subprocess
import sys

BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))


def run(cmd, check=True):
    print("$", " ".join(cmd))
    res = subprocess.run(cmd, cwd=BASE)
    if check and res.returncode != 0:
        sys.exit(res.returncode)
    return res.returncode


def main():
    msg = " ".join(sys.argv[1:]).strip() or "Update Deutsch A1–B2 offline course & Anki FSRS-5"
    run(["python3", "grammar-audit/engine/build_esati_lexicon.py"])
    run(["python3", "speaking/engine/build_inventory.py"])
    run(["python3", "speaking/engine/verify_speaking.py"])
    run(["python3", "speaking/engine/render_speaking.py"])
    run(["python3", "speaking/engine/verify_and_render_level.py", "--level", "all"])
    run(["python3", "goethe-institut-level/audit/verify_phase2.py"])
    run(["python3", "goethe-institut-level/audit/check_goethe_coverage.py"])
    run(["python3", "grammar-audit/engine/build_bundle.py"])
    run(["python3", "grammar-audit/engine/audit_grammar.py"])
    run(["git", "add", "-A"])
    # Check if there is anything staged to commit
    diff_rc = subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=BASE).returncode
    if diff_rc == 0:
        print("No changes to commit; pushing existing commits...")
    else:
        run(["git", "commit", "-m", msg])
    run(["git", "push", "origin", "main"])
    print("\nPublished to GitHub! Live site updates automatically within ~30–60 seconds:")
    print("  https://devmahmuud.github.io/deutsch-a1-b2-course/")


if __name__ == "__main__":
    main()
