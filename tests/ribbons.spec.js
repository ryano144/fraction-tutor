const { test, expect } = require('@playwright/test');
const { helperUrl } = require('./helpers');

test.describe('ribbons.html — default problem', () => {
  test('loads the 1/3 + 1/4 demo with checking locked until matched', async ({ page }) => {
    await page.goto(helperUrl('ribbons.html'));
    await expect(page.locator('#na')).toHaveValue('1');
    await expect(page.locator('#da')).toHaveValue('3');
    await expect(page.locator('#nb')).toHaveValue('1');
    await expect(page.locator('#db')).toHaveValue('4');
    await expect(page.locator('#lbl-a')).toHaveText('1/3');
    await expect(page.locator('#lbl-b')).toHaveText('1/4');
    await expect(page.locator('#cd-form')).toBeVisible();
    await expect(page.locator('#btn-check')).toBeDisabled();
  });
});

test.describe('ribbons.html — typing over an existing value', () => {
  test('clicking a filled box and typing replaces it instead of concatenating', async ({ page }) => {
    // Regression test for the bug where clicking a box that already held a
    // digit didn't select it, so typing a replacement appended instead —
    // "12" instead of "2" — silently going out of range and making the
    // ribbons look like they'd stopped updating.
    await page.goto(helperUrl('ribbons.html'));
    const nb = page.locator('#nb');
    await nb.click();
    await page.keyboard.type('2');
    await expect(nb).toHaveValue('2');
    await expect(page.locator('#lbl-b')).toHaveText('2/4');
  });
});

test.describe('ribbons.html — common denominator gate', () => {
  test('rejects a number that is not a common denominator', async ({ page }) => {
    await page.goto(helperUrl('ribbons.html'));
    await page.fill('#cd', '5');
    await page.click('#btn-match');

    await expect(page.locator('#note')).toHaveText('Neither 3 nor 4 divides evenly into 5.');
    await expect(page.locator('#note')).toHaveClass(/\bbad\b/);
    await expect(page.locator('#btn-check')).toBeDisabled();
    // the ribbons must not have been cut
    await expect(page.locator('#lbl-a')).toHaveText('1/3');
    await expect(page.locator('#lbl-b')).toHaveText('1/4');
  });

  test('rejects a number that works for only one denominator', async ({ page }) => {
    await page.goto(helperUrl('ribbons.html'));
    await page.fill('#cd', '9'); // divides 3, not 4
    await page.click('#btn-match');
    await expect(page.locator('#note')).toHaveText('4 doesn’t divide evenly into 9.');
    await expect(page.locator('#btn-check')).toBeDisabled();
  });

  test('rejects zero', async ({ page }) => {
    await page.goto(helperUrl('ribbons.html'));
    await page.fill('#cd', '0');
    await page.click('#btn-match');
    await expect(page.locator('#note')).toHaveText('Type a whole number greater than zero.');
    await expect(page.locator('#btn-check')).toBeDisabled();
  });

  test('accepts a working but non-minimal common denominator, and flags a smaller one without naming it', async ({ page }) => {
    await page.goto(helperUrl('ribbons.html'));
    await page.fill('#cd', '24'); // works for 3 and 4, but the LCD is 12
    await page.click('#btn-match');

    await expect(page.locator('#note')).toHaveText(
      '24 works — both ribbons cut evenly. There’s a smaller common denominator, though, if you want to try finding it.'
    );
    await expect(page.locator('#note')).toHaveClass(/\bok\b/);
    await expect(page.locator('#lbl-a')).toHaveText('8/24');
    await expect(page.locator('#lbl-b')).toHaveText('6/24');
    await expect(page.locator('#btn-check')).toBeEnabled();
    await expect(page.locator('#cd')).toBeDisabled();
    // the actual LCD must never be handed over here — that's what the hint button is for
    await expect(page.locator('#note')).not.toContainText('12');
  });

  test('accepts the exact LCD and says it is the smallest', async ({ page }) => {
    await page.goto(helperUrl('ribbons.html'));
    await page.fill('#cd', '12');
    await page.click('#btn-match');

    await expect(page.locator('#note')).toHaveText('Nice — 12 works, and it’s the smallest number that does.');
    await expect(page.locator('#btn-check')).toBeEnabled();
  });

  test('like denominators skip the common-denominator step entirely', async ({ page }) => {
    await page.goto(helperUrl('ribbons.html', 'a=1/6&b=5/6'));
    await expect(page.locator('#cd-form')).toBeHidden();
    await expect(page.locator('#btn-check')).toBeEnabled();
    await expect(page.locator('#note')).toHaveText('These ribbons are already cut into matching pieces.');
  });
});

test.describe('ribbons.html — answer checking cannot be brute-forced', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(helperUrl('ribbons.html'));
    await page.fill('#cd', '12');
    await page.click('#btn-match');
  });

  test('a wrong answer locks Check until she changes her guess', async ({ page }) => {
    await page.fill('#ans-n', '5');
    await page.fill('#ans-d', '6');
    await page.click('#btn-check');

    await expect(page.locator('#feedback')).toContainText('Not quite');
    await expect(page.locator('#btn-check')).toBeDisabled();
    await expect(page.locator('#score-total')).toHaveText('Attempted: 1');

    // even a direct resubmit is blocked by the handler's own guard, not just
    // by the disabled button
    await page.locator('#answer-form').evaluate((form) =>
      form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }))
    );
    await expect(page.locator('#score-total')).toHaveText('Attempted: 1');

    // changing the guess re-opens it
    await page.fill('#ans-d', '12');
    await expect(page.locator('#btn-check')).toBeEnabled();

    await page.fill('#ans-n', '7');
    await page.click('#btn-check');
    await expect(page.locator('#feedback')).toContainText('Correct!');
    await expect(page.locator('#score-total')).toHaveText('Attempted: 2');
  });

  test('a correct answer locks the problem permanently and cannot be resubmitted for extra score', async ({ page }) => {
    await page.fill('#ans-n', '7');
    await page.fill('#ans-d', '12');
    await page.click('#btn-check');

    await expect(page.locator('#feedback')).toContainText('Correct!');
    await expect(page.locator('#btn-check')).toBeDisabled();
    await expect(page.locator('#ans-n')).toBeDisabled();
    await expect(page.locator('#ans-d')).toBeDisabled();
    await expect(page.locator('#score-correct')).toHaveText('Correct: 1');
    await expect(page.locator('#score-total')).toHaveText('Attempted: 1');

    await page.locator('#answer-form').evaluate((form) =>
      form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }))
    );
    await expect(page.locator('#score-correct')).toHaveText('Correct: 1');
    await expect(page.locator('#score-total')).toHaveText('Attempted: 1');
  });

  test('an equivalent-but-unsimplified answer does not count as correct or lock the problem', async ({ page }) => {
    await page.fill('#ans-n', '14');
    await page.fill('#ans-d', '24');
    await page.click('#btn-check');

    await expect(page.locator('#feedback')).toContainText('now simplify it');
    await expect(page.locator('#btn-check')).toBeDisabled(); // still locked until she edits
    await expect(page.locator('#ans-n')).toBeEnabled();       // but not permanently — no solve yet
    await expect(page.locator('#score-correct')).toHaveText('Correct: 0');
  });
});

test.describe('ribbons.html — New problem resets everything', () => {
  test('clears the answer, re-hides the cut, and re-locks checking', async ({ page }) => {
    await page.goto(helperUrl('ribbons.html'));
    await page.fill('#cd', '12');
    await page.click('#btn-match');
    await page.fill('#ans-n', '7');
    await page.fill('#ans-d', '12');
    await page.click('#btn-check');
    await expect(page.locator('#btn-check')).toBeDisabled();

    await page.click('#btn-new');

    await expect(page.locator('#ans-n')).toHaveValue('');
    await expect(page.locator('#ans-n')).toBeEnabled();
    await expect(page.locator('#cd')).toHaveValue('');
    await expect(page.locator('#cd')).toBeEnabled();
    // New Problem always picks two different denominators, so a fresh
    // common denominator is always required again.
    await expect(page.locator('#cd-form')).toBeVisible();
    await expect(page.locator('#btn-check')).toBeDisabled();
  });
});
