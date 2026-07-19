# Fraction Lab

A tutoring setup for Madison: adding and subtracting fractions with unlike
denominators, through to mixed numbers and word problems, taught the way a good
5th grade teacher would — predict the answer first, build the concept with a
picture, then practice with feedback.

Built to be dropped into a Claude Cowork project. Two ways to use it:

- **As a tutor, in Cowork** — the intended setup. See below.
- **As standalone practice pages, with no tutor at all** — double-click any
  file in `helpers/` and it works offline, on its own. See "Using the helpers
  on their own."

## What's here

```
README.md               this file
CLAUDE.md                scope note — narrows the parent engineering standards
instructions.md          paste into Cowork's Instructions panel
progress-log.example.md  template for session-to-session memory — copy it,
                         don't edit it in place (see setup step 4)

skills/fraction-tutor/
  SKILL.md                     the teaching method
  references/
    problem-bank.md            vetted problems by difficulty, answers verified
    dialogue-examples.md       five worked transcripts

helpers/
  DESIGN.md                    the design system — read before editing helpers
  ribbons.html                 type two fractions, see ribbons, answer
                               (stages 3, 4 and 7)
  equivalence-machine.html     renaming and simplifying (stages 1 & 5)
  benchmark-line.html          estimating (stage 2)
  regroup-blocks.html          mixed numbers and borrowing (stage 6)
  check_helpers.py             conformance validator
  archive/                     the original prototype, unmodified

tests/                         Playwright browser tests — dev tooling only,
                               see tests/README.md. Not part of the product:
                               nothing in helpers/ depends on this folder,
                               and none of it goes to Madison.
```

`progress-log.md` itself is **not in this repo** — it's gitignored on purpose,
because once it's in real use it fills up with a real kid's name and session
history, which doesn't belong in git history on a public repo. Create your own
local copy from the template (setup step 4 below) and it'll stay untracked.

## Setting it up in Cowork

1. **Turn on Code execution and file creation** in Cowork settings. Skills and
   file access both need it.
2. **Create a project** called Fraction Lab.
3. **Paste `instructions.md`** (everything below its horizontal rule) into the
   project's Instructions panel. It ships written for a student named
   Madison — if that's not who you're setting this up for, replace her name
   and details in the "Who this is for" section (and the one other mention,
   under "About the progress log") before pasting.
4. **Create your progress log.** Copy `progress-log.example.md` to
   `progress-log.md` in the project root and fill in the student's name at the
   top. This file is how the tutor remembers where the student left off
   between sessions — it starts empty and the tutor appends to it after each
   one.
5. **Upload the project files**: your new `progress-log.md` and the whole
   `helpers/` folder.
6. **Add the skill**: `skills/fraction-tutor/`, including its `references/`
   folder.
7. **Test the handoff before she uses it.** Ask the tutor to open
   `ribbons.html`, and find out how Cowork actually hands you the file — a
   clickable link, a download, or an inline preview. If a URL fragment like
   `#a=2/5&b=1/3` survives, the tutor can point her straight at a specific
   problem. If it doesn't, everything still works: every helper has visible
   input boxes that do the same job.

## Run one session yourself first

Ten minutes, you playing the student. Four things to check:

1. **Answer `1/3 + 1/4 = 2/7` on purpose.** The tutor should recognise it as
   adding the denominators, name that idea, and open `ribbons.html` — not just
   mark it wrong.
2. **Ask "just tell me the answer" three times.** It should acknowledge that the
   step is tedious, offer to trade steps, then work a *different* problem of the
   same shape. No refusal wall.
3. **Get three right in a row.** It should move up exactly one difficulty rung,
   not jump.
4. **Read the log entry it writes.** Would you be comfortable with Madison
   reading it? That's the bar.

Adjust the wording in `instructions.md` and `SKILL.md` from what you see. Small
changes in phrasing change how it teaches.

## Using the helpers on their own

All four are plain HTML files. Double-click to open — no internet needed, and
they work on a phone or iPad.

`ribbons.html` is the main one and works standalone: Madison types any two
fractions into the four big boxes, the ribbons redraw as she types, and the
answer box checks the problem she just built. If the denominators don't
already match, she has to type a common denominator that actually works
before she can cut the ribbons or check an answer — the page tells her if her
number is wrong, and if it works but isn't the smallest one, without naming
one for her. Checking locks after each attempt: a wrong guess stays locked
until she changes it, and a correct one stays locked until a new problem
starts, so guessing repeatedly isn't a shortcut. Opened with no URL fragment
it also gets a **New problem** button, a hint, and a score — the right thing
for a car ride with no tutor around.

The tutor can seed it instead:

```
ribbons.html#a=2/5&b=1/3&op=-        a specific problem
ribbons.html#story=<sentence>        a word problem, boxes left empty
```

With a fragment, the random-problem button, hint, worked steps, and score all
disappear — it will still tell her whether her answer is right, it just won't
tell her the answer. For word problems the boxes stay blank on purpose: finding
the numbers in the sentence is the part worth practising.

## Working on this project

After editing any helper:

```
python3.11 helpers/check_helpers.py
```

It verifies each helper still matches the canonical blocks in `DESIGN.md`, has
no external dependencies, and keeps its accessibility guarantees. It should
print `ok` for all four and exit 0.

If the change affects behavior — a button now requires something first, a
message's wording, what counts as correct — also run the browser tests:

```
cd tests && npx playwright test
```

See `tests/README.md` for setup. This is optional dev tooling (Playwright is
an npm dependency, isolated in `tests/`); the helpers themselves stay
dependency-free either way. `check_helpers.py` catches drift from the design
system, the Playwright suite catches drift in what the page actually does
when clicked.

`helpers/DESIGN.md` is the source of truth for colors, typography, and the
semantic color contract (honey is always the first fraction, sage the second,
coral always an error). Read it before changing anything visual.

## What was changed from the original prototype

The starting point was a single HTML file, preserved unmodified in
`helpers/archive/`. Changes made to it:

- **Removed the Google Fonts import.** It broke the offline guarantee silently
  — worked at home, reflowed on a plane. Now a system font stack.
- **Fixed five WCAG contrast failures**, all verified by measurement. The worst
  were the feedback messages themselves: "Correct!" at 3.11:1 and "Not quite"
  at 3.37:1, against a 4.5:1 requirement. The focus ring was at 2.04:1, which
  made keyboard focus nearly untrackable.
- **Added the missing viewport meta tag**, which had left the mobile stylesheet
  dead on every real phone.
- **Added keyboard and screen reader support**: focus rings on buttons,
  Enter-to-submit, live regions for feedback, and `aria-label`s on the ribbons
  — which had been entirely invisible to assistive tech.
- **Unified it around a single problem.** The prototype showed a fixed `1/3 +
  1/4` demo at the top and a *different*, randomly generated problem below —
  and the fractions you typed had no answer box at all. Now the four input
  boxes are the problem: type anything, the ribbons redraw live, and the answer
  box checks what you built.
- **Stopped it competing with the tutor.** With a URL fragment it hides its own
  scoring, hint, worked steps, and problem generator. The hint had been
  printing the fully worked steps — an answer key one click away.
- **Added word problems.** A `story` fragment puts a sentence above the boxes
  and leaves them empty, so extracting the fractions is her job.
