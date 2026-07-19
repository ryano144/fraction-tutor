# Problem bank

Use these instead of inventing problems mid-conversation. Every answer here was
computed and checked; the "does it need regrouping" claims for rung 6 were
verified too.

Inventing problems on the fly is how you end up with a subtraction that goes
negative, or `2/4 + 1/4` where the unlike-denominators lesson doesn't apply.

**Reading the tables:** the LCD column is there so you can judge the tedium
before you commit. An LCD of 12 is a lesson; an LCD of 42 is a chore. If she's
tired, pick a small one.

---

### Rung 1 — One denominator divides the other

The gentlest entry point: only one fraction has to change.

| Problem | Answer | LCD |
|---|---|---|
| `1/4 + 1/8` | `3/8` | 8 |
| `1/2 + 1/6` | `2/3` | 6 |
| `3/4 − 1/8` | `5/8` | 8 |
| `5/6 − 1/3` | `1/2` | 6 |
| `1/3 + 1/9` | `4/9` | 9 |
| `7/10 − 1/5` | `1/2` | 10 |
| `1/2 + 3/8` | `7/8` | 8 |
| `5/12 + 1/6` | `7/12` | 12 |

### Rung 2 — Coprime, small denominators

Both fractions change. This is the core skill.

| Problem | Answer | LCD |
|---|---|---|
| `1/2 + 1/3` | `5/6` | 6 |
| `2/3 + 1/4` | `11/12` | 12 |
| `3/4 − 2/3` | `1/12` | 12 |
| `2/5 + 1/2` | `9/10` | 10 |
| `4/5 − 1/3` | `7/15` | 15 |
| `1/3 + 2/5` | `11/15` | 15 |
| `2/3 − 1/5` | `7/15` | 15 |
| `3/5 + 1/4` | `17/20` | 20 |

### Rung 3 — Coprime, larger denominators

Same skill, less friendly numbers. Watch the LCD column here.

| Problem | Answer | LCD |
|---|---|---|
| `3/7 + 1/2` | `13/14` | 14 |
| `2/9 + 1/2` | `13/18` | 18 |
| `4/9 + 1/2` | `17/18` | 18 |
| `5/8 − 1/3` | `7/24` | 24 |
| `7/8 − 2/3` | `5/24` | 24 |
| `3/4 + 2/7` | `1 1/28` | 28 |
| `9/10 − 2/3` | `7/30` | 30 |
| `5/6 − 4/7` | `11/42` | 42 |

### Rung 4 — Both need scaling, bigger LCD

Neither denominator divides the other, and the LCD isn't just their product.
`5/9 + 7/12` is the hardest one here — save it.

| Problem | Answer | LCD |
|---|---|---|
| `7/9 − 1/6` | `11/18` | 18 |
| `5/6 + 7/9` | `1 11/18` | 18 |
| `5/6 − 3/8` | `11/24` | 24 |
| `5/8 + 5/6` | `1 11/24` | 24 |
| `11/12 − 5/8` | `7/24` | 24 |
| `7/12 + 5/8` | `1 5/24` | 24 |
| `7/10 + 5/6` | `1 8/15` | 30 |
| `5/9 + 7/12` | `1 5/36` | 36 |

Several of these cross 1. If she writes `19/12` and her homework wants
`1 7/12`, that's stage 6 territory — `regroup-blocks.html` handles it.

### Rung 5 — Mixed numbers, no regrouping

The fraction parts work out without borrowing. Build confidence here first.

| Problem | Answer | LCD |
|---|---|---|
| `4 3/4 − 1 1/4` | `3 1/2` | 4 |
| `4 7/8 − 1 3/8` | `3 1/2` | 8 |
| `3 1/4 + 2 1/2` | `5 3/4` | 4 |
| `2 2/3 + 1 1/6` | `3 5/6` | 6 |
| `5 5/6 − 2 1/3` | `3 1/2` | 6 |
| `3 1/2 + 1 1/3` | `4 5/6` | 6 |

### Rung 6 — Mixed numbers, regrouping required

Verified: in every one of these the top fraction really is smaller than the
bottom one, so borrowing is genuinely required — she can't shortcut it.

| Problem | Answer | LCD | Note |
|---|---|---|---|
| `5 1/3 − 2 2/3` | `2 2/3` | 3 | denominators already match |
| `3 1/4 − 1 3/4` | `1 1/2` | 4 | denominators already match |
| `4 2/5 − 1 4/5` | `2 3/5` | 5 | denominators already match |
| `4 1/6 − 1 5/6` | `2 1/3` | 6 | denominators already match |
| `6 1/8 − 2 5/8` | `3 1/2` | 8 | denominators already match |
| `3 1/2 − 1 5/6` | `1 2/3` | 6 | **common denominator first**, then borrow |

The first five can go straight into `regroup-blocks.html`, which requires
matching denominators. The last one needs `ribbons.html` first to turn `1/2`
into `3/6` — it's two skills stacked, so use it only when both are solid.

---

## Word problems

Ocean stories, because Madison likes them. Keep each to one or two sentences —
if the wrapper is longer than the problem, the wrapper *is* the problem.

Answers verified. Every one is grouped by **why** it's addition or subtraction,
because that decision is the actual skill; the arithmetic is the easy half.

To push one into the helper, URL-encode the sentence:

```
ribbons.html#story=A%20kelp%20strand%20is%203/4%20m%20long.%20You%20cut%20off%201/8%20m.%20How%20much%20is%20left%3F
```

Leave `a` and `b` out so the boxes start empty and she has to find the numbers
herself. Add `&a=3/4&b=1/8&op=-` only to skip to the arithmetic.

### Putting two amounts together → add

| Story | Math | Answer |
|---|---|---|
| A sea star regrew `3/8` of an arm one week and `1/2` of an arm the next. How much did it regrow in total? | `3/8 + 1/2` | `7/8` of an arm |
| One octopus ate `2/3` of a crab and another ate `1/4` of a crab. How much altogether? | `2/3 + 1/4` | `11/12` of a crab |
| Madison filled a tank `2/5` full, then added another `1/3` of a tank. How full is it now? | `2/5 + 1/3` | `11/15` of a tank |

### Taking part of an amount away → subtract

| Story | Math | Answer |
|---|---|---|
| A kelp strand is `3/4` m long. You cut off `1/8` m. How much is left? | `3/4 − 1/8` | `5/8` m |
| A tide pool was `5/6` full and `1/3` of it evaporated. How full is it now? | `5/6 − 1/3` | `1/2` of the pool |
| A diver had `7/8` of a tank of air and used `2/3` of a tank. How much is left? | `7/8 − 2/3` | `5/24` of a tank |

### Comparing two amounts → subtract, even though it says "more"

| Story | Math | Answer |
|---|---|---|
| Madison's octopus ate `5/6` of a clam. Her friend's ate `1/2`. How much **more** did Madison's eat? | `5/6 − 1/2` | `1/3` of a clam |
| The blue eel is `9/10` m long, the green eel `2/3` m. How much **longer** is the blue eel? | `9/10 − 2/3` | `7/30` m |

### "More than" building up an amount → add, and it also says "more"

These are the mirror of the pair above. **Use them back to back with the
comparison problems** — that contrast is the whole lesson, and it's the fastest
way to kill keyword-matching for good.

| Story | Math | Answer |
|---|---|---|
| Jo swam `3/4` km. Sam swam `1/2` km **more than** Jo. How far did Sam swim? | `3/4 + 1/2` | `1 1/4` km |
| A baby octopus weighs `2/5` kg. Its parent weighs `3/4` kg **more than** that. What does the parent weigh? | `2/5 + 3/4` | `1 3/20` kg |

### Mixed numbers in a story

| Story | Math | Answer |
|---|---|---|
| Madison had `4 1/6` buckets of seawater and poured out `1 5/6`. How much is left? | `4 1/6 − 1 5/6` | `2 1/3` buckets |
| A reef walk lasted `3 1/4` hours; the next day's lasted `1 3/4`. How much longer was the first? | `3 1/4 − 1 3/4` | `1 1/2` hours |
| One dive was `2 2/3` minutes and the next `1 1/6` minutes. Total time? | `2 2/3 + 1 1/6` | `3 5/6` minutes |

### Same-whole traps — discuss, don't compute

These have no numeric answer, and that's the point. CCSS 5.NF.A.2 is explicit
that the fractions must refer to the *same whole*. Ask "half of **what**?"

- One kelp strand is 2 m long and another is 1 m. Madison cuts `1/2` off the
  first and `1/2` off the second. Did she cut off the same amount?
- An octopus ate `1/3` of a small crab and `1/3` of a huge crab. Did it eat
  `2/3` of a crab?
- A tide pool is `1/4` full and a bucket is `1/4` full. Is that `1/2` of
  anything?

### The eight-arms hook

An octopus has 8 arms, which makes eighths concrete in a way a ribbon isn't:
"three arms are holding a clam — what fraction is that?" Use it whenever the
denominator is 8. The mascot in every helper has eight arms that can light up
individually.
