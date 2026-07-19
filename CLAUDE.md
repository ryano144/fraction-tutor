# Fraction Lab — project scope

This project is four static HTML files, a skill definition, and some markdown.
There is no server, no build step, no dependencies, no database, no deployment,
and no user accounts. Nothing here is ever exposed to a network.

That's the product — `helpers/`, `skills/`, and the root markdown files, the
things that eventually reach Madison. `tests/` is separate: an optional,
git-ignorable Playwright suite for whoever maintains this repo, with its own
`package.json` and `node_modules`. It exists to click the buttons faster than
a human can, not to be shipped. If you're touching `tests/`, the "no
dependencies" rule above doesn't apply there — see `tests/README.md`. If
you're touching anything else, it still does.

## Scope note for the parent standards

`/Users/ryangross/code/CLAUDE.md` applies to this directory as a parent file.
Most of it is written for production financial services and does not apply
here. From that document, these **do** apply:

- **Never Assume Success — Always Verify.** Read files back, run the validator,
  actually open the helpers and click the buttons. This one matters more than
  usual, because the person checking the output is a 10-year-old who will not
  know a bug from a hard problem.
- **Evidence-Based Communication.** No claims about what helps her learn
  without something to back it. The contrast numbers in `helpers/DESIGN.md`
  were computed, not estimated; keep it that way.
- **DRY**, as interpreted in `helpers/DESIGN.md` — see the note there on why the
  canonical CSS is deliberately duplicated into each helper.
- **Documentation Synchronization.** If a button label changes in a helper, the
  helper map in `skills/fraction-tutor/SKILL.md` changes in the same edit. That
  map is how the tutor speaks to her out loud; a stale label makes it point at
  something that isn't there.
- **Real Tests Only.** `helpers/check_helpers.py` must be able to fail. If it
  ever passes vacuously — matching zero files, or checking zero blocks — that's
  a bug in the checker, not a clean bill of health.

These do **not** apply: 12-factor config, environment-agnostic artifacts,
immutable deployments, container and Kubernetes security, SQL injection and
XSS prevention, authentication and session management, cryptography, secrets
management, dependency scanning, and the SOC 2 / PCI DSS / FINRA / SEC / GDPR
compliance controls. There is no server, no input from strangers, and no data
worth protecting.

## Rules that do apply, from the global config

- Use `python3.11`.
- Prefer YAML over JSON. `progress-log.md` uses YAML frontmatter accordingly.
- One-off debugging scripts go in `debug/`.

## Local rules

- **Helpers must stay self-contained.** No `@import`, no `http://`, no
  `https://`, no external anything. She may open these offline, from a USB
  stick, or emailed to a grandparent.
- **Read `helpers/DESIGN.md` before creating or editing any helper**, and copy
  the canonical blocks verbatim. Never hand-author a color.
- **Run `python3.11 helpers/check_helpers.py` after touching any helper.** It
  must exit 0.
- **If you changed what a helper *does*, not just how it looks, also run the
  Playwright suite in `tests/`** (`npx playwright test`). `check_helpers.py`
  only checks the design system hasn't drifted; it can't tell you the common
  denominator gate stopped rejecting bad input.
- **Nothing on screen may give away an answer the tutor is about to ask for.**
  This has bitten once already: the original seed's hint button printed the
  fully worked steps, leaving a single addition. Check for it.
- `helpers/archive/` holds the original prototype byte-for-byte. Don't edit it,
  don't lint it, don't "fix" it — it's a historical record.
