# Helper design system

Every HTML helper in this folder is **individually self-contained**. No shared
stylesheet, no `<script src>`, no fonts or images fetched over the network.
Madison must be able to double-click any one of these files — on a plane, on a
borrowed laptop, from a USB stick — and have it work.

That means the CSS below is **duplicated into every helper on purpose**. This
file is the single source of truth; the copy happens at authoring time instead
of load time. `check_helpers.py` verifies the copies haven't drifted.

## Before you create or edit any helper

1. Read this file.
2. Copy the canonical `:root` and base CSS blocks **verbatim**. Do not retype
   them, do not "improve" them, do not hand-author a color value anywhere.
3. Build the one idea the helper is for. One idea per file.
4. Run `python3.11 helpers/check_helpers.py`. It must exit 0.

## Non-negotiables

- No `@import`, no `http://`, no `https://` anywhere in the file.
- `<meta name="viewport">` present.
- Every interactive control reachable by Tab, with a visible focus ring.
- Feedback text lives in an `aria-live="polite"` region that exists in the DOM
  at load (toggle a class to show it; never create it on demand, or screen
  readers won't announce it).
- Every ribbon carries `role="img"` and a JS-updated `aria-label`.
- Motion respects `prefers-reduced-motion`.
- Touch targets ≥ 44px.

---

## Canonical `:root`

<!-- CANONICAL: copy verbatim into every helper. Do not edit in helper files. -->

```css
:root{
  /* surfaces */
  --cream:#FAF3E9;
  --paper:#FFFDF8;
  --line:#E4D8C4;

  /* structure + text */
  --plum:#3D2242;
  --ink:#2A1D2E;

  /* semantic fills — blocks only, never text (see contrast ledger) */
  --honey:#E7A93F;        /* fraction A */
  --honey-dim:#F3D9A3;    /* fraction A, muted / hint panels */
  --sage:#6E9B7A;         /* fraction B */
  --sage-dim:#CFE3D6;     /* fraction B, muted / secondary buttons */
  --coral:#E2634F;        /* mismatch / error — never a fraction */
  --total:#B9A7C4;        /* a combined sum bar (see color contract) */

  /* text-safe variants — use these whenever the color carries words */
  --sage-text:#47705A;
  --coral-text:#B23A28;

  /* mascot — deliberately outside the semantic set */
  --octo:#9B6A93;
  --octo-dim:#E3CFE0;

  /* type */
  --font-display: ui-rounded, 'SF Pro Rounded', 'Hiragino Maru Gothic ProN',
                  'Segoe UI Variable Display', system-ui, sans-serif;
  --font-body:    system-ui, -apple-system, 'Segoe UI', Roboto,
                  'Helvetica Neue', sans-serif;
  --font-mono:    ui-monospace, 'SF Mono', Menlo, 'Cascadia Mono',
                  'Segoe UI Mono', Consolas, monospace;
}
```

<!-- END CANONICAL -->

### Why system fonts

The original seed pulled Fredoka, Atkinson Hyperlegible, and JetBrains Mono
from Google Fonts. That silently reflows the layout offline — works at home,
breaks on a plane — and fails the self-containment rule above.

`ui-rounded` resolves to SF Pro Rounded on macOS and iPadOS, which is close to
Fredoka's friendly register. Losing Atkinson Hyperlegible is the real cost, but
its advantage is concentrated in disambiguating `I/l/1` and `0/O`, and here
every character that matters is a digit already set in the mono stack. Recover
the rest cheaply: body text ≥ 17px, line-height 1.5, and `tabular-nums` on the
mono stack (which also stops fraction labels from jittering as digit widths
change — a latent bug in the original).

---

## Semantic color contract

This is the part that matters most, because it's the part a generating model
gets wrong. Madison learns these associations across four tools; drift costs
her a re-orientation every time.

| Token | Means | Never means |
|---|---|---|
| `--honey` | The **first** fraction, always | anything else |
| `--sage` | The **second** fraction, always | correctness |
| `--coral` | A mismatch, an error, pieces that don't line up | a fraction |
| `--total` | A **combined** bar, after A and B are added | either input |
| `--plum` | Structure: borders, headings, focus rings, ink | a value |

**Rule: `--honey` and `--sage` never appear in the same bar.** Fraction A gets
its own labeled row, fraction B gets its own. When a helper needs to show the
*sum* as one bar, that bar uses `--total`.

This is not a style preference — it's what keeps the palette color-blind safe.
Honey and sage differ almost entirely in hue, not luminance (measured contrast
between them: 1.53, dropping to **1.31 under simulated protanopia**, where they
both collapse to nearly the same olive). Kept in separate labeled rows they
work fine as a mnemonic. Placed adjacent in one bar they would be genuinely
indistinguishable for a red-green color-blind viewer. Keep them apart.

---

## Contrast ledger

Measured, not estimated. Ratios against `--paper #FFFDF8`. Note that 15px bold
is **not** WCAG "large text" — that threshold is 18.66px bold — so 4.5:1
applies to essentially all body copy here.

**Text — all pass:**

| Use | Color | Ratio |
|---|---|---|
| Body copy | `--ink` | 15.73 |
| Headings, labels | `--plum` | 13.72 |
| "Correct!" feedback | `--sage-text` | 5.53 |
| "Not quite" feedback | `--coral-text` | 5.85 |
| Hint panel text on `--honey-dim` | `--ink` | 11.62 |
| Step numerals on `--honey-dim` | `--plum` | 10.14 |
| Primary button label on `--plum` | `--cream` | 12.66 |
| Secondary button label on `--sage-dim` | `--plum` | 10.37 |

**Banned combinations:**

- `--sage-text` on `--honey-dim` → **4.09**, fails. Hint panels use `--ink`.
- `--sage`, `--honey`, or `--coral` as *text* at any size. Use the `-text`
  variants. This is the failure the original seed shipped with: sage feedback
  at 3.11 and coral feedback at 3.37, on the most important text in the app.
- `--honey` as a focus ring → 2.04, fails SC 1.4.11. Focus rings are `--plum`
  at 13.72.

**Known and accepted:**

`--honey` against `--paper` is **2.04**, below the 3:1 in SC 1.4.11. Kept
deliberately. That threshold is calibrated for thin UI strokes; here the fill
is a ~50×38px solid block whose boundaries are drawn by 2px `--plum` borders at
13.72, and whose value is independently stated in an adjacent text label and
the ribbon's `aria-label`. No information is carried by color alone.

If that ever proves wrong for a real viewer, the one-line fix is pre-computed:
swap `--honey:#E7A93F` for `#C5871B`, which measures 3.01 against paper and
keeps the same hue. Nothing else needs to change.

---

## Canonical base CSS

<!-- CANONICAL: copy verbatim into every helper. Do not edit in helper files. -->

```css
*{box-sizing:border-box;}

body{
  margin:0;
  background:var(--cream);
  color:var(--ink);
  font-family:var(--font-body);
  font-size:17px;
  line-height:1.5;
  -webkit-font-smoothing:antialiased;
}

.app{ max-width:760px; margin:0 auto; padding:32px 20px 80px; }

h1{
  font-family:var(--font-display);
  font-weight:700;
  font-size:clamp(28px,5vw,40px);
  color:var(--plum);
  margin:6px 0 8px;
}

.card{
  background:var(--paper);
  border:1px solid var(--line);
  border-radius:18px;
  padding:26px 24px;
  margin-bottom:22px;
  box-shadow:0 2px 0 var(--line);
}

.card h2{
  font-family:var(--font-display);
  font-size:20px;
  color:var(--plum);
  margin:0 0 6px;
}

.card .sub{ font-size:15px; opacity:0.75; margin:0 0 18px; }

/* ---- ribbon model ---- */
.ribbon-row{ display:flex; align-items:center; gap:14px; margin:14px 0; }

.ribbon-label{
  font-family:var(--font-mono);
  font-variant-numeric:tabular-nums lining-nums;
  font-weight:700;
  font-size:15px;
  width:56px;
  text-align:right;
  flex-shrink:0;
}

.ribbon{
  flex:1;
  display:flex;
  height:38px;
  border-radius:8px;
  overflow:hidden;
  border:2px solid var(--plum);
  background:var(--paper);
}

.segment{
  flex:1 1 0;
  border-right:2px solid var(--plum);
  transition:background-color 0.4s ease;
}
.segment:last-child{ border-right:none; }
.segment.fill-a{ background:var(--honey); }
.segment.fill-b{ background:var(--sage); }
.segment.fill-total{ background:var(--total); }
.segment.empty{ background:var(--paper); }
.segment.mismatch{ background:var(--coral); }

/* ---- buttons ---- */
button{
  font-family:var(--font-display);
  font-weight:600;
  font-size:16px;
  border:none;
  border-radius:10px;
  padding:13px 20px;
  min-height:44px;
  cursor:pointer;
  transition:transform 0.15s ease, box-shadow 0.15s ease;
}
button:active{ transform:translateY(1px); }
button:focus-visible{ outline:3px solid var(--plum); outline-offset:2px; }

.btn-primary{ background:var(--plum); color:var(--cream); }
.btn-primary:hover{ box-shadow:0 3px 0 var(--ink); transform:translateY(-1px); }
.btn-secondary{ background:var(--sage-dim); color:var(--plum); }
.btn-secondary:hover{ box-shadow:0 3px 0 var(--sage); transform:translateY(-1px); }
.btn-ghost{ background:transparent; color:var(--plum); text-decoration:underline; padding:13px 6px; }

button[disabled]{ opacity:0.45; cursor:default; }
button[disabled]:hover{ box-shadow:none; transform:none; }

/* ---- inputs ---- */
input[type="text"]{
  font-family:var(--font-mono);
  font-variant-numeric:tabular-nums lining-nums;
  border:2px solid var(--plum);
  border-radius:10px;
  background:var(--paper);
  color:var(--ink);
  text-align:center;
}
input[type="text"]:focus-visible{ outline:3px solid var(--plum); outline-offset:2px; }

/* ---- feedback ---- */
.feedback{ min-height:28px; text-align:center; font-weight:700; font-size:16px; }
.feedback.correct{ color:var(--sage-text); }
.feedback.wrong{   color:var(--coral-text); }
.feedback.partial{ color:var(--plum); }

footer{ text-align:center; font-size:13px; opacity:0.7; margin-top:10px; }

@media (prefers-reduced-motion: reduce){
  *, *::before, *::after{
    transition-duration:0.01ms !important;
    animation-duration:0.01ms !important;
    animation-iteration-count:1 !important;
  }
  button:hover, button:active{ transform:none; }
}

@media (max-width:480px){
  .ribbon-label{ width:44px; font-size:14px; }
}
```

<!-- END CANONICAL -->

---

## Canonical input behavior

Every fraction box is `type="text"`, not `type="number"` — no spinner arrows,
full control over what counts as a valid keystroke. The cost: nothing selects
the old digit when you click in, so the most natural gesture for "change this
number" — click the box, type the new digit — **appends** instead of
replacing. Click a box holding `3`, type `6`, and it silently becomes `36`.

Every setter in every helper validates its range, so `36` doesn't crash
anything — it just gets rejected. The picture reverts to its empty or
placeholder state, and from the other side of the screen that reads as "I
changed the number and nothing happened." That is a real bug that shipped in
`ribbons.html`, found by testing the actual click-and-type gesture rather than
only a select-all-first one.

Fix at the source: select the existing value on focus, so typing immediately
replaces it instead of joining it.

<!-- CANONICAL: copy verbatim into every helper. Do not edit in helper files. -->

```js
/* Selecting the old value on focus means typing a replacement digit replaces
   it, instead of silently concatenating into an out-of-range number — the
   natural way to "change a number" in a box that already has one. */
function selectOnFocus(el){
  el.addEventListener('mouseup', (e) => { e.preventDefault(); });
  el.addEventListener('focus', () => { el.select(); });
}
```

<!-- END CANONICAL -->

Call it once, right after querying every `type="text"` numeric input on the
page — problem boxes, answer boxes, and every manual setter alike:

```js
[naEl, daEl, nbEl, dbEl, ansN, ansD].forEach(selectOnFocus);
```

Both listeners matter. Calling `.select()` directly inside `focus` works fine
from the keyboard (Tab) — nothing else touches the selection afterward. But a
mouse click both focuses the input *and*, on its `mouseup`, places the caret
at the click point — which fires *after* `focus` and silently collapses the
selection you just made. `mouseup`'s `preventDefault()` stops that caret
placement, so the selection from `focus` survives.

An earlier version deferred `.select()` by one tick (`setTimeout(fn, 0)`)
instead, reasoning that a real click always finishes before a human can start
typing. True for humans — false for a test suite. Playwright's synthetic
click-then-type can fire faster than a 0ms timeout resolves, which caught the
race and is why this is written as a firm event order instead of a timing
bet. If you're touching this function, keep it tick-independent.

---

## The mascot

Madison loves octopi, and an octopus has **eight arms** — which makes it a real
model for eighths, not just decoration. `3/8` is three arms holding something.

The mascot is deliberately `--octo` mauve, outside the semantic set, so it can
never be mistaken for a fraction or an error. Arms can be individually filled
with `--honey` via `.octo-arm.is-held` when a helper wants to use it as an
eighths model.

Keep it small (~90px) and in the header. It is a friendly presence, not a
teaching surface — except for eighths.

<!-- CANONICAL: copy verbatim into every helper. -->

```html
<svg class="mascot" id="mascot" viewBox="0 0 120 110" width="90" height="83"
     role="img" aria-label="A friendly octopus">
  <g class="octo-arms" fill="none" stroke="var(--octo)" stroke-width="8" stroke-linecap="round">
    <path class="octo-arm" data-arm="1" d="M34,62 C28,74 21,82 14,88"/>
    <path class="octo-arm" data-arm="2" d="M41,64 C36,77 31,85 26,93"/>
    <path class="octo-arm" data-arm="3" d="M49,66 C46,79 43,88 40,96"/>
    <path class="octo-arm" data-arm="4" d="M56,66 C55,79 54,89 53,98"/>
    <path class="octo-arm" data-arm="5" d="M64,66 C65,79 66,89 67,98"/>
    <path class="octo-arm" data-arm="6" d="M71,66 C74,79 77,88 80,96"/>
    <path class="octo-arm" data-arm="7" d="M79,64 C84,77 89,85 94,93"/>
    <path class="octo-arm" data-arm="8" d="M86,62 C92,74 99,82 106,88"/>
  </g>
  <ellipse cx="60" cy="40" rx="32" ry="29" fill="var(--octo)"/>
  <g class="octo-eyes-open">
    <circle cx="48" cy="36" r="9" fill="var(--paper)"/>
    <circle cx="72" cy="36" r="9" fill="var(--paper)"/>
    <circle class="octo-pupil" cx="48" cy="37" r="4" fill="var(--ink)"/>
    <circle class="octo-pupil" cx="72" cy="37" r="4" fill="var(--ink)"/>
  </g>
  <g class="octo-eyes-happy" fill="none" stroke="var(--paper)" stroke-width="4" stroke-linecap="round">
    <path d="M41,38 Q48,29 55,38"/>
    <path d="M65,38 Q72,29 79,38"/>
  </g>
</svg>
```

```css
.mascot{ display:block; margin:0 auto 4px; }
.mascot .octo-eyes-happy{ display:none; }
.mascot .octo-pupil{ transition:transform 0.3s ease; }

.mascot.is-thinking .octo-pupil{ transform:translate(2px,-3px); }

.mascot.is-celebrating .octo-eyes-open{ display:none; }
.mascot.is-celebrating .octo-eyes-happy{ display:block; }

.octo-arm{ transition:stroke 0.3s ease; }
.octo-arm.is-held{ stroke:var(--honey); }

@media (prefers-reduced-motion: no-preference){
  .mascot.is-celebrating .octo-arms{
    animation:octo-wiggle 0.5s ease-in-out 2;
    transform-origin:60px 50px;
  }
  @keyframes octo-wiggle{
    0%,100%{ transform:rotate(0deg); }
    25%{ transform:rotate(-4deg); }
    75%{ transform:rotate(4deg); }
  }
}
```

<!-- END CANONICAL -->

Set state from JS with `mascot.className = 'mascot is-celebrating'`. Reset to
`'mascot'` when a new problem starts.

---

## Hash convention

Helpers accept an optional URL fragment so the tutor can point Madison at the
exact problem under discussion:

```
ribbons.html#a=2/5&b=1/3&op=-
ribbons.html#story=<url-encoded sentence>          word problem, boxes left empty
ribbons.html#story=<sentence>&a=3/4&b=1/8&op=-     word problem, boxes prefilled
equivalence-machine.html#a=2/3&k=5
regroup-blocks.html#a=4+1/6&b=1+5/6&op=-
benchmark-line.html#a=5/8&b=1/3&op=-
```

`story` on its own is the useful form: it shows the prose and deliberately
leaves the fraction boxes blank, because pulling the numbers out of a sentence
is the skill being practised. Supplying `a` and `b` alongside it skips that
step.

**Hash parsing is progressive enhancement, never the only way in.** Every
helper must also have a manual setter — visible inputs that do the same thing —
because there's no guarantee a fragment survives however Cowork hands the file
to Madison. The manual setter also has a small teaching bonus: typing `2` over
`5` makes her transcribe the problem, which is an act of attention.

Hash rather than query string because `location.hash` works reliably on
`file://` URLs everywhere, while `location.search` on `file://` is inconsistent
across browsers.

**When a hash is present, the helper is in tutor mode:** hide any self-scoring,
any random-problem generator, and any button that reveals worked steps. The
tutor is doing the teaching; the helper is a picture, not a competing app.

---

## New-helper skeleton

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>[One idea, plainly named]</title>
<style>
/* [canonical :root block, verbatim] */
/* [canonical base CSS, verbatim] */
/* [canonical mascot CSS, verbatim] */
/* [only what is unique to this helper below this line] */
</style>
</head>
<body>
<div class="app">
  <header>
    <!-- [canonical mascot SVG, verbatim] -->
    <h1>[Title]</h1>
    <p class="sub">[One sentence a 10-year-old can read.]</p>
  </header>

  <div class="card">
    <!-- the one idea -->
  </div>

  <div class="feedback" id="feedback" aria-live="polite"></div>
</div>
<script>
/* shared math helpers — copy verbatim */
function gcd(a,b){ return b===0 ? a : gcd(b,a%b); }
function lcm(a,b){ return (a*b)/gcd(a,b); }
function simplify(n,d){ const g = gcd(Math.abs(n),Math.abs(d)) || 1; return [n/g, d/g]; }

/* canonical input behavior — copy verbatim, see "Canonical input behavior" above */
function selectOnFocus(el){
  el.addEventListener('mouseup', (e) => { e.preventDefault(); });
  el.addEventListener('focus', () => { el.select(); });
}
/* then, once this helper's own inputs are queried:
   [el1, el2, ...].forEach(selectOnFocus); */

/* build a ribbon and keep it readable to a screen reader */
function buildRibbon(container, denom, fillCount, fillClass){
  container.innerHTML = '';
  container.setAttribute('role','img');
  container.setAttribute('aria-label',
    fillCount + ' of ' + denom + ' equal parts shaded');
  for(let i=0;i<denom;i++){
    const seg = document.createElement('div');
    seg.className = 'segment ' + (i < fillCount ? fillClass : 'empty');
    seg.setAttribute('aria-hidden','true');
    container.appendChild(seg);
  }
}
</script>
</body>
</html>
```

---

## Checklist before calling a helper done

- [ ] `python3.11 helpers/check_helpers.py` exits 0
- [ ] Renders correctly with wifi off
- [ ] Tab reaches every control; focus ring is visible plum on all of them
- [ ] Enter submits from any text input
- [ ] Click a box with a value already in it and type over it — the old value
      is replaced, not concatenated onto (`selectOnFocus` is wired up)
- [ ] Feedback announces (region present at load, `aria-live="polite"`)
- [ ] Every ribbon has a correct `aria-label`
- [ ] Boundary math is right: `1/2 + 1/2 = 1`, `5/6 − 5/6 = 0`, `3/4 + 5/6 = 19/12`
- [ ] Reduced-motion honored with system animation disabled
- [ ] Nothing on screen gives away an answer the tutor is about to ask for
