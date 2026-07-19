# Browser tests

Playwright tests for the `helpers/` folder. This is dev-only tooling for
whoever is maintaining Fraction Lab — nothing here ships to Madison, and
nothing in `helpers/` depends on it. The helpers stay plain, dependency-free
HTML files; this is just a faster, repeatable way to click the buttons than
doing it by hand every time something changes.

## Setup (once)

```
cd tests
npm install
npx playwright install chromium
```

## Running

```
npx playwright test              # headless
npx playwright test --headed     # watch it click
npx playwright test -g "common denominator"   # just matching tests
```

No dev server is involved — the tests navigate straight to `file://` paths
under `../helpers`, the same way Madison opens them by double-clicking.

## What's covered

- `ribbons.spec.js` — the common-denominator gate (rejects non-working
  numbers, accepts a working-but-not-smallest one without naming the smaller
  one, accepts the true LCD, skips the step entirely for already-matching
  denominators) and the answer-checking lockout (a wrong guess locks Check
  until she changes it, a correct answer locks it permanently, neither can be
  resubmitted to inflate the score).
- `select-on-focus.spec.js` — clicking a box that already has a value and
  typing replaces it instead of concatenating onto it, across all four
  helpers. This is a regression test for a real bug (see
  `helpers/DESIGN.md`, "Canonical input behavior").

## A note on why `select-on-focus.spec.js` exists

The first version of `selectOnFocus` deferred the fix by one tick
(`setTimeout(fn, 0)`), reasoning that a real click always finishes before a
human can start typing. That's true for humans and false for this test
suite — Playwright's synthetic click-then-type outran the timeout and the
tests failed on a helper that had genuinely been fixed. The fix in
`helpers/DESIGN.md` now uses a firm event order (`preventDefault` on
`mouseup`) instead of a timing bet, which is both more correct and no longer
racy under fast automated input. Worth remembering next time a fix here
"works when I click it" but isn't provably deterministic.

## When editing a helper

If you change what a button does, its label, or add a new one, check whether
`skills/fraction-tutor/SKILL.md`'s helper map or
`skills/fraction-tutor/references/dialogue-examples.md` reference the old
behavior — the tutor's script has to match what the page actually does.
