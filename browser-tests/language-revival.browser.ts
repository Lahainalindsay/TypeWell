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
