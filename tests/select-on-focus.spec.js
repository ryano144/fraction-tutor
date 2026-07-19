const { test, expect } = require('@playwright/test');
const { helperUrl } = require('./helpers');

/* Regression test for a real bug: clicking a numeric box that already held a
   value didn't select it, so typing a replacement digit concatenated onto
   the old one instead of replacing it — "12" instead of "2". Every helper
   shares this input pattern (see helpers/DESIGN.md, "Canonical input
   behavior"), so every helper needs this checked, not just ribbons.html. */
async function assertTypeReplaces(page, selector) {
  const el = page.locator(selector);
  const before = await el.inputValue();
  // Pick a digit guaranteed to differ from whatever's already there —
  // some of these fields start with a randomized value — so concatenation
  // would be visible as a two-character result instead of a false pass.
  const digit = before === '7' ? '3' : '7';
  await el.click();
  await page.keyboard.type(digit);
  await expect(el).toHaveValue(digit);
}

test('ribbons.html: second numerator selects on focus', async ({ page }) => {
  await page.goto(helperUrl('ribbons.html'));
  await assertTypeReplaces(page, '#nb');
});

test('equivalence-machine.html: setter numerator selects on focus', async ({ page }) => {
  await page.goto(helperUrl('equivalence-machine.html'));
  await assertTypeReplaces(page, '#set-n');
});

test('benchmark-line.html: setter first numerator selects on focus', async ({ page }) => {
  await page.goto(helperUrl('benchmark-line.html'));
  await assertTypeReplaces(page, '#set-na');
});

test('regroup-blocks.html: setter first numerator selects on focus', async ({ page }) => {
  await page.goto(helperUrl('regroup-blocks.html'));
  await assertTypeReplaces(page, '#set-na');
});
