import { expect, test } from '@playwright/test';
import { languagePathways } from '../src/features/revival/pathways';
import { discovery } from '../app/language-revival/discovery';

test('all languages support copy practice and link to the full test', async ({ page }) => {
  await page.goto('/language-revival/');
  const activity = page.getByRole('region', { name: 'Your First Words in Another Language' });
  const selector = activity.getByLabel('Choose a language');
  const input = activity.getByRole('textbox', { name: 'Copy the word or phrase' });
  for (const [index, language] of languagePathways.entries()) {
    const entry = discovery[language.id];
    await selector.selectOption(String(index));
    await expect(input).toHaveValue('');
    await expect(input).toHaveAttribute('dir', entry.rtl ? 'rtl' : 'ltr');
    await input.fill(entry.word.normalize('NFD'));
    await input.press('Enter');
    await expect(activity.getByRole('status')).toHaveText('Exact match. Nicely done!');
    await expect(activity.getByRole('link', { name: `Full ${language.name} typing test` })).toHaveAttribute('href', language.test);
  }
  await input.fill('س');
  await input.press('Enter');
  await expect(activity.getByRole('status')).toContainText('1 of 4');
  const secondLetter = discovery['sorani-kurdish'].word[1];
  await activity.getByRole('button', { name: secondLetter, exact: true }).click();
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('س' + secondLetter);
});

test('collection and images fit mobile, tablet and desktop widths', async ({ page }) => {
  await page.goto('/language-revival/');
  const main = page.getByRole('main');
  const collection = main.getByRole('region', { name: 'Living Languages. Extraordinary Stories.' });
  await expect(collection.getByRole('article')).toHaveCount(14);
  for (const width of [375, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const images = await main.getByRole('img').all();
    for (const image of images) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    }
  }
});

test('word feedback waits for committed IME text and supports restart', async ({ page }) => {
  await page.goto('/language-revival/hawaiian/');
  const input = page.getByLabel('Copy the word or phrase', { exact: true });
  const word = await page.locator('#first-words-example').innerText();
  await input.dispatchEvent('compositionstart');
  await input.fill(word.normalize('NFD'));
  await expect(page.getByRole('status').filter({ hasText: 'Exact match' })).toHaveCount(0);
  await input.dispatchEvent('compositionend', { data: word });
  await expect(page.getByRole('status').filter({ hasText: 'Exact match' })).toHaveCount(1);
  await input.fill('incorrect');
  await page.getByRole('button', { name: 'Check my spelling' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Compare the spelling' })).toHaveCount(1);
  while (await page.getByRole('button', { name: 'Next word', exact: true }).count()) {
    await page.getByRole('button', { name: 'Next word', exact: true }).click();
  }
  await expect(page.getByRole('heading', { name: 'Practice complete' })).toBeVisible();
  await page.getByRole('button', { name: 'Start again', exact: true }).click();
  await expect(input).toHaveValue('');
});

test('every full guide retains character, device, reference and vocabulary tools', async ({ page }) => {
  test.setTimeout(90_000);
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (text: string) => { (window as unknown as { copied: string }).copied = text; } } }));
  for (const language of languagePathways) {
    await page.goto(`/language-revival/${language.id}/`);
    const explorer = page.getByRole('group', { name: 'Explore characters' });
    const letters = explorer.getByRole('button');
    await letters.last().click();
    await expect(letters.last()).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Copy character', exact: true }).click();
    await expect(page.getByRole('status').filter({ hasText: /^Copied / })).toHaveCount(1);
    const picker = page.getByRole('group', { name: 'Choose your device' });
    for (const device of ['iPhone & iPad', 'Android', 'macOS', 'Windows']) {
      const button = picker.getByRole('button', { name: device, exact: true });
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(page.getByRole('region', { name: device + ' instructions', exact: true })).toBeVisible();
    }
    const testField = page.getByLabel('Try your keyboard', { exact: true });
    await testField.fill(discovery[language.id].word.normalize('NFD'));
    await expect(testField).toHaveValue(discovery[language.id].word.normalize('NFD'));
    await page.getByText('Advanced keyboard help and character reference', { exact: true }).click();
    await expect(page.getByText('Look for', { exact: true })).toBeVisible();
    const input = page.getByLabel('Copy the word or phrase', { exact: true });
    await input.fill(discovery[language.id].word.normalize('NFD'));
    await input.press('Enter');
    await expect(page.getByRole('status').filter({ hasText: 'Exact match' })).toHaveCount(1);
    await expect(page.getByRole('link', { name: 'Read the complete history', exact: false })).toHaveAttribute('href', `https://wpmtest-language-revival.lahainalindsay9111.chatgpt.site/languages/${language.id}`);
  }
});

test('duration links, device detection and private report preparation work', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'userAgent', { value: 'Windows NT 10.0' }));
  await page.goto('/language-revival/hawaiian/');
  await expect(page.getByRole('group', { name: 'Choose your device' }).getByRole('button', { name: 'Windows', exact: true })).toHaveAttribute('aria-pressed', 'true');
  const durations = page.locator('a[href*="duration="]');
  await expect(durations).toHaveCount(3);
  for (const duration of [1, 3, 5]) await expect(page.locator(`a[href$="duration=${duration}"]`)).toHaveCount(1);
  await page.goto('/contact/?topic=language-correction&language=Hawaiian&page=/language-revival/hawaiian/');
  await expect(page.getByLabel('What can we help with?')).toHaveValue('Language correction or proofreading');
  await expect(page.getByLabel('Language or writing convention, if relevant')).toHaveValue('Hawaiian');
  await page.getByLabel('Your message').fill('Release verification example — do not send.');
  await expect(page.getByRole('link', { name: 'Open email draft', exact: true })).toHaveAttribute('href', /^mailto:typewell88@gmail.com\?subject=/);
  await page.getByText('Preview prepared report', { exact: true }).click();
  await expect(page.locator('.support-draft')).toContainText('Release verification example');
});

test('Chinese-character prompts remain keyboard scrollable on narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 850 });
  for (const id of ['hakka-sixian', 'hakka-hailu', 'wenzhounese']) {
    await page.goto(`/language-revival/${id}/typing-test/`);
    const prompt = page.locator('.revival-prompt');
    await prompt.focus();
    await expect(prompt).toBeFocused();
    await expect(prompt).toHaveAttribute('role', 'region');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('textbox', { name: 'Type the displayed text', exact: true })).toBeFocused();
  }
});
