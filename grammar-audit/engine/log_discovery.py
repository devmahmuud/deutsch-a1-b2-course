#!/usr/bin/env python3
"""
Living Feedback Logger — records any student-spotted micro-grammar point
into grammar-audit/registry/student-discoveries.jsonl with auto-increment ID.
"""
import argparse
import json
import os
from datetime import datetime

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DISC_PATH = os.path.join(ROOT, "grammar-audit", "registry", "student-discoveries.jsonl")


def next_id():
    max_n = 0
    if os.path.exists(DISC_PATH):
        with open(DISC_PATH, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line:
                    continue
                obj = json.loads(line)
                cid = str(obj.get("id", ""))
                if cid.startswith("SD-") and cid[3:].isdigit():
                    max_n = max(max_n, int(cid[3:]))
    return f"SD-{max_n + 1:03d}"


def main():
    p = argparse.ArgumentParser(description="Log a newly spotted untaught grammar point.")
    p.add_argument("--level", required=True, choices=["A1", "A2", "B1", "B2"])
    p.add_argument("--module", required=True, type=int)
    p.add_argument("--location", required=True, help="e.g. dialogue[4], quiz[2], grammar.tip[1]")
    p.add_argument("--snippet", required=True, help="Exact German sentence/phrase where spotted")
    p.add_argument("--topic", required=True, help="Short name of the untaught grammar point")
    p.add_argument("--tier", type=int, default=1, choices=[1, 2, 3, 4],
                   help="1=Micro-Note, 2=Table Expansion, 3=Bridge Mini-Grammar, 4=Rewrite/Defer")
    p.add_argument("--note", default="", help="Optional explanation or learner question")
    args = p.parse_args()

    entry = {
        "id": next_id(),
        "date": datetime.now().strftime("%Y-%m-%d"),
        "level": args.level,
        "module": args.module,
        "location": args.location,
        "snippet": args.snippet,
        "topic": args.topic,
        "tier": args.tier,
        "status": "open",
        "note": args.note,
        "resolution": ""
    }
    os.makedirs(os.path.dirname(DISC_PATH), exist_ok=True)
    with open(DISC_PATH, "a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")
    print(f"Logged {entry['id']} -> {DISC_PATH}")
    print(json.dumps(entry, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
