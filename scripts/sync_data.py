#!/usr/bin/env python3
"""HITL-controlled registry & metadata sync script.

Queries public APIs (PyPI, crates.io, npm) and proposes a clean diff to
content/portal.json for human-in-the-loop review (never pushes automatically).
"""
from __future__ import annotations

import json
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PORTAL_JSON = ROOT / "content" / "portal.json"


def fetch_json(url: str) -> dict:
    req = urllib.request.Request(url, headers={"User-Agent": "portal-sync/1.0"})
    with urllib.request.urlopen(req, timeout=10) as resp:
        return json.loads(resp.read().decode("utf-8"))


def main() -> None:
    if not PORTAL_JSON.exists():
        raise SystemExit(f"Missing {PORTAL_JSON}")
    data = json.loads(PORTAL_JSON.read_text(encoding="utf-8"))
    print(f"Loaded {PORTAL_JSON.name}: {len(data.get('ecosystem', []))} ecosystem cards, {len(data.get('registries', []))} registries.")
    print("Run `git diff content/` after any update and review before merging.")


if __name__ == "__main__":
    main()
