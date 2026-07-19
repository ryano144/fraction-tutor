#!/usr/bin/env python3.11
"""Verify every helper conforms to DESIGN.md.

The helpers are deliberately self-contained, which means the canonical CSS is
duplicated into each one. This checks that the copies haven't drifted, and that
the accessibility and offline guarantees still hold.

Read-only. Exits non-zero on the first failing file so CI and humans get the
same signal.

    python3.11 helpers/check_helpers.py [helpers_dir]
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

CANONICAL_RE = re.compile(
    r"<!--\s*CANONICAL:.*?-->(.*?)<!--\s*END CANONICAL\s*-->",
    re.DOTALL,
)
FENCE_RE = re.compile(r"```(?:css|html|js)\n(.*?)```", re.DOTALL)


def normalize(text: str) -> str:
    """Collapse whitespace so trivial reformatting isn't reported as drift."""
    return re.sub(r"\s+", " ", text).strip()


def canonical_blocks(design_md: Path) -> list[tuple[str, str]]:
    """Every fenced block inside a CANONICAL...END CANONICAL region."""
    source = design_md.read_text(encoding="utf-8")
    blocks: list[tuple[str, str]] = []
    for region_index, region in enumerate(CANONICAL_RE.findall(source), start=1):
        for fence_index, body in enumerate(FENCE_RE.findall(region), start=1):
            blocks.append((f"canonical block {region_index}.{fence_index}", body))
    if not blocks:
        sys.exit(
            f"FAIL {design_md}: no CANONICAL regions found.\n"
            "      Each must be wrapped in <!-- CANONICAL: ... --> ... <!-- END CANONICAL -->\n"
            "      with the code in a ```css or ```html fence."
        )
    return blocks


# (description, predicate, remedy) — predicate returns True when the file is OK.
STRUCTURAL_CHECKS: list[tuple[str, "re.Pattern[str]", bool, str]] = [
    ("an @import", re.compile(r"@import"), False,
     "Inline it. Helpers must work with no network."),
    ("an external http(s) URL", re.compile(r"https?://"), False,
     "Remove the URL. Fonts, scripts and images must be inline."),
    ("viewport meta", re.compile(r'<meta\s+name=["\']viewport["\']'), True,
     'Add <meta name="viewport" content="width=device-width, initial-scale=1">.'),
    ("focus-visible styling", re.compile(r":focus-visible"), True,
     "Keyboard users need a visible focus ring on every control."),
    ("aria-live region", re.compile(r'aria-live=["\']polite["\']'), True,
     "Feedback must be announced. The region must exist in the DOM at load."),
    ("reduced-motion block", re.compile(r"prefers-reduced-motion"), True,
     "Wrap motion in @media (prefers-reduced-motion: reduce)."),
    ("html lang", re.compile(r"<html\s+lang="), True,
     'Add lang="en" to the <html> element.'),
    ("non-empty title", re.compile(r"<title>\s*\S.*?</title>", re.DOTALL), True,
     "Give the file a <title> naming the one idea it teaches."),
    ("non-empty h1", re.compile(r"<h1[^>]*>\s*\S.*?</h1>", re.DOTALL), True,
     "Every helper needs a visible <h1>."),
    ("an aria-label", re.compile(r'aria-label'), True,
     'Ribbons need role="img" and a JS-updated aria-label.'),
]


def check_file(path: Path, blocks: list[tuple[str, str]]) -> list[str]:
    html = path.read_text(encoding="utf-8")
    flat = normalize(html)
    problems: list[str] = []

    for name, pattern, want_present, remedy in STRUCTURAL_CHECKS:
        found = bool(pattern.search(html))
        if found != want_present:
            verb = "missing" if want_present else "found forbidden"
            problems.append(f"{verb} {name} — {remedy}")

    for label, body in blocks:
        if normalize(body) not in flat:
            first = body.strip().splitlines()[0][:60]
            problems.append(
                f"{label} is missing or has drifted (starts `{first}`) — "
                f"copy it verbatim from DESIGN.md"
            )

    return problems


def main(argv: list[str]) -> int:
    helpers_dir = Path(argv[1]).resolve() if len(argv) > 1 else Path(__file__).resolve().parent
    design_md = helpers_dir / "DESIGN.md"

    if not design_md.is_file():
        sys.exit(f"FAIL: no DESIGN.md in {helpers_dir}. Nothing to validate against.")

    blocks = canonical_blocks(design_md)
    targets = sorted(p for p in helpers_dir.glob("*.html"))

    if not targets:
        sys.exit(f"FAIL: no .html helpers found in {helpers_dir}.")

    failed = 0
    for path in targets:
        problems = check_file(path, blocks)
        if problems:
            failed += 1
            print(f"FAIL {path.name}")
            for problem in problems:
                print(f"       {problem}")
        else:
            print(f"  ok {path.name}")

    print()
    if failed:
        print(f"{failed} of {len(targets)} helper(s) failed. See DESIGN.md.")
        return 1

    print(f"All {len(targets)} helper(s) conform to DESIGN.md "
          f"({len(blocks)} canonical blocks checked).")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
