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

## Commands

There is no build and no lint — the product is plain HTML/CSS/JS files, opened
directly in a browser. The only commands you'll run:

```
python3.11 helpers/check_helpers.py       # after any edit to helpers/
```

Verifies every `helpers/*.html` still contains the canonical blocks from
`helpers/DESIGN.md` verbatim, has no external dependencies (`@import`,
`http(s)://`), and keeps its accessibility guarantees (viewport meta,
`:focus-visible`, `aria-live`, `prefers-reduced-motion`, etc). Exits non-zero
on drift. Should print `ok` for all four helpers.

```
cd tests && npm install && npx playwright install chromium   # one-time setup
cd tests && npx playwright test                              # full suite
cd tests && npx playwright test ribbons.spec.js               # one file
cd tests && npx playwright test -g "common denominator"       # by name
cd tests && npx playwright test --headed                      # watch it run
```

Run this whenever a change affects *behavior* — a button now requires
something first, a message's wording changed, what counts as correct changed —
not just appearance. `check_helpers.py` only catches drift from the design
system; it has no idea whether the common-denominator gate still rejects bad
input. This is dev-only tooling with its own `package.json` in `tests/`; see
`tests/README.md`. Nothing in `helpers/` depends on it.

## Architecture

**Two audiences, two trust levels.** `helpers/`, `skills/`, and the root
markdown files are the product — everything that reaches Madison, held to the
"self-contained, offline-safe" bar below. `tests/` is dev tooling for whoever
maintains this repo and is exempt from that bar (it's an npm project).

**The design system is duplicated by design, and the duplication is verified,
not just hoped for.** `helpers/DESIGN.md` holds canonical `<style>`/`<script>`
blocks (the `:root` palette, base CSS, the `selectOnFocus` input-handling
pattern, the mascot SVG) wrapped in `<!-- CANONICAL: ... --> ... <!-- END
CANONICAL -->` markers. Each of the four helpers copies those blocks in
verbatim at edit time — there's no shared stylesheet, because a helper must
survive being emailed as a single file or opened from a USB stick.
`check_helpers.py` extracts the canonical blocks from `DESIGN.md` by regex and
asserts (whitespace-normalized) that each helper still contains them
unmodified. If you change something in `DESIGN.md`'s canonical blocks, you
must propagate that change into all four helpers by hand, then run the
validator to confirm you got it everywhere.

**The four helpers cover six teaching stages** (see the table in
`skills/fraction-tutor/SKILL.md`): `equivalence-machine.html` (renaming and
simplifying), `benchmark-line.html` (estimating), `ribbons.html` (adding and
subtracting, like or unlike denominators — the main one), and
`regroup-blocks.html` (mixed numbers and borrowing). `ribbons.html`'s
common-denominator gate and answer-checking lockout are unique to that helper,
not part of any DESIGN.md canonical block.

**Every helper takes an optional URL hash fragment** as its interface to a
tutor — e.g. `ribbons.html#a=2/5&b=1/3&op=-`, or `#story=<sentence>` for a word
problem with the boxes left blank (see "Hash convention" in `DESIGN.md`). A
hash present means tutor mode: self-scoring, the random-problem generator, and
any button that would reveal worked steps all hide themselves. No hash means
standalone mode, for opening the file directly with no tutor around. Hash
(not query string) because `location.hash` is reliable on `file://` URLs and
`location.search` isn't. Every helper also has a manual setter that does the
same job as the hash, since there's no guarantee a fragment survives however
Cowork hands the file over.

**How a Cowork session actually assembles**, spanning several files that don't
reference each other directly: `instructions.md` (standing rules, pasted into
Cowork's Instructions panel) points at `skills/fraction-tutor/SKILL.md` (the
teaching method and the helper map — which file to open for which moment, and
the exact button labels to say out loud) and at `progress-log.md` (YAML
frontmatter holding stage/rung/streak/misconceptions, read at the start of
every session and appended to at the end). `progress-log.md` itself is
gitignored — see `progress-log.example.md` for the template — because a live
one accumulates a real kid's name and session history. `SKILL.md` in turn
references `skills/fraction-tutor/references/problem-bank.md` (vetted
problems per difficulty rung) and `dialogue-examples.md` (worked transcripts).
None of this is enforced by code; it's a contract between markdown files that
`check_helpers.py` cannot see, which is why "Documentation Synchronization" is
called out as a rule that still applies here.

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
- **Run the validator after touching any helper, and the Playwright suite if
  the change affects behavior, not just appearance.** See Commands above.
- **Nothing on screen may give away an answer the tutor is about to ask for.**
  This has bitten once already: the original seed's hint button printed the
  fully worked steps, leaving a single addition. Check for it.
- `helpers/archive/` holds the original prototype byte-for-byte. Don't edit it,
  don't lint it, don't "fix" it — it's a historical record.
