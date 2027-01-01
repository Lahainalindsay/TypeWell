import { expect, test } from '@playwright/test';
import { languagePathways } from '../src/features/revival/pathways';
import { discovery } from '../app/language-revival/discovery';
import { glossikaAffiliateUrl, glossikaCourses } from '../src/features/partners/glossika';

const livingLanguages = languagePathways;
const introduction = [
  'Throughout history, many languages have been suppressed, forbidden or nearly lost. Yet through the resilience and dedication of their communities, these languages continue to survive, evolve and inspire new generations.',
  'The Language Revival Series honors these histories, celebrates the people keeping these languages alive and contributes to their ongoing revival in our own small way — by creating a digital space where they can be explored, written and practiced.',
];

test('homepage uses the exact approved copy and keeps its founder story and ten destinations', async ({ page }) => {
  await page.goto('/language-revival/');
  const main = page.getByRole('main');
  const hero = main.locator('header');
  await expect(hero.getByRole('heading', { level: 1 })).toHaveText('Living Languages');
  await expect(hero.getByText('Honoring the past and creating space for the future.', { exact: true })).toBeVisible();
  for (const text of introduction) await expect(hero.getByText(text, { exact: true })).toBeVisible();
  await expect(hero.getByRole('link', { name: 'Explore the Languages', exact: true })).toHaveAttribute('href', '#language-heading');
  await expect(hero.getByRole('link', { name: 'Discover Why We Started', exact: true })).toHaveAttribute('href', '#began-heading');
  await expect(main.getByRole('textbox')).toHaveCount(0);
  await expect(main.getByText('Your First Words in Another Language', { exact: true })).toHaveCount(0);
  await page.getByText('Read Lindsay’s full story', { exact: true }).click();
  const story = main.locator('details').filter({ has: page.getByText('Read Lindsay’s full story', { exact: true }) });
  await expect(story).toContainText("They're six, four, and almost two.");
  await expect(story).toContainText("I'm learning alongside the youngest. We watch Nanea, a Hawaiian-language children's channel on YouTube.");
  await expect(story.getByRole('heading', { name: 'How a simple typing test became something bigger', exact: true })).toBeVisible();
  await expect(story.getByRole('heading', { name: 'A place for languages worth carrying forward', exact: true })).toBeVisible();
  await expect(story).toContainText("Through WPMTest.app, I'm building typing practice tools for these languages");
  await expect(main).toContainText('“I’m the one who needs the English translation. She might never need it.”');
  for (const language of livingLanguages) {
    const links = main.getByRole('navigation', { name: language.name + ' resources', exact: true });
    await expect(links.getByRole('link', { name: `Read the history of ${language.name}`, exact: true })).toHaveAttribute('href', `https://wpmtest-language-revival.lahainalindsay9111.chatgpt.site/languages/${language.id}`);
    await expect(links.getByRole('link')).toHaveCount(2);
    await expect(links.getByRole('link', { name: `Take a typing test in ${language.name}`, exact: true })).toHaveAttribute('href', language.test);
  }
});

test('collection and images fit mobile, tablet and desktop widths', async ({ page }) => {
  await page.goto('/language-revival/');
  const main = page.getByRole('main');
  const collection = main.getByRole('region', { name: 'Living Languages. Extraordinary Stories.' });
  await expect(collection.getByRole('article')).toHaveCount(10);
  await expect(collection.getByText('Where It All Began', { exact: true })).toBeVisible();
  await expect(collection.locator('article[data-layout="feature"] nav')).toHaveAttribute('aria-label', 'Hawaiian resources');
  await expect(collection.locator('article[data-layout="brief"]')).toHaveCount(9);
  for (const width of [375, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const actions = await collection.locator('article nav').evaluateAll(groups => groups.map(group =>
      Array.from(group.querySelectorAll('a'), link => {
        const { y, width, height } = link.getBoundingClientRect();
        return { y, width, height };
      })
    ));
    expect(actions).toHaveLength(10);
    for (const [history, typing] of actions) {
      expect(history.height).toBeGreaterThanOrEqual(44);
      expect(Math.abs(typing.height - history.height)).toBeLessThan(1);
      expect(Math.abs(typing.width - history.width)).toBeLessThan(1);
      if (width >= 1024) expect(Math.abs(typing.y - history.y)).toBeLessThan(1);
    }
    if (width === 1440) {
      const dimensions = await collection.locator('article[data-layout="brief"]').evaluateAll(cards =>
        cards.map(card => [card.clientWidth, card.clientHeight].join('×'))
      );
      expect(new Set(dimensions).size).toBe(1);
    }
    for (const image of await main.getByRole('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    }
  }
});

test('all ten guides keep five focused chapters, native writing, device selection and a copy utility', async ({ page }) => {
  test.setTimeout(90_000);
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (text: string) => { (window as unknown as { copied: string }).copied = text; } } }));
  for (const language of languagePathways) {
    await page.goto(`/language-revival/${language.id}/`);
    const main = page.getByRole('main');
    await expect(main.locator(':scope > section')).toHaveCount(5);
    await expect(main.locator('h1 bdi')).toHaveText(language.native);
    await expect(main.locator('h1 bdi')).toHaveAttribute('lang', discovery[language.id].lang);
    await expect(main.locator('#characters button')).toHaveCount(0);
    await expect(main.getByRole('textbox')).toHaveCount(0);
    await expect(main.getByRole('progressbar')).toHaveCount(0);
    const picker = page.getByRole('group', { name: 'Choose your device' });
    for (const device of ['iPhone & iPad', 'Android', 'macOS', 'Windows']) {
      const button = picker.getByRole('button', { name: device, exact: true });
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('[aria-label$=" instructions"]')).toHaveCount(1);
      await expect(page.getByRole('region', { name: device + ' instructions', exact: true })).toBeVisible();
    }
    const copy = main.getByRole('button', { name: /^Copy / }).first();
    await copy.click();
    await expect(main.getByRole('status')).toContainText('Copied ');
    expect(await page.evaluate(() => (window as unknown as { copied: string }).copied.length)).toBeGreaterThan(0);
    const advanced = main.locator('#keyboard-setup details');
    await expect(advanced).not.toHaveAttribute('open', '');
    await advanced.getByText('Advanced keyboard reference', { exact: true }).click();
    await expect(advanced.getByText('Look for', { exact: true })).toBeVisible();
    await expect(main.getByRole('link', { name: 'Start Typing in ' + language.name, exact: true })).toHaveAttribute('href', language.test);
    await expect(main.getByRole('link', { name: 'Explore the History', exact: true })).toHaveAttribute('href', `https://wpmtest-language-revival.lahainalindsay9111.chatgpt.site/languages/${language.id}`);
    const affiliate = main.getByRole('complementary', { name: 'Glossika affiliate learning resource' });
    await expect(affiliate).toHaveCount(glossikaCourses[language.id] ? 1 : 0);
    if (glossikaCourses[language.id]) {
      await expect(affiliate.getByRole('link', { name: `Explore ${language.name} on Glossika`, exact: true })).toHaveAttribute('href', glossikaAffiliateUrl);
      await expect(affiliate).toContainText(glossikaCourses[language.id].free ? 'Free ' : 'subscription course');
    }
  }
});

test('device detection, actual test duration preselection and private report preparation work', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'userAgent', { value: 'Windows NT 10.0' }));
  await page.goto('/language-revival/hawaiian/');
  await expect(page.getByRole('group', { name: 'Choose your device' }).getByRole('button', { name: 'Windows', exact: true })).toHaveAttribute('aria-pressed', 'true');
  for (const duration of [1, 3, 5]) {
    await page.goto('/haw/hawaiian-typing-test/?duration=' + duration);
    await expect(page.locator('fieldset button[aria-pressed=true]')).toHaveText(`${duration} minute${duration > 1 ? 's' : ''}`);
    await page.goto('/language-revival/maori/typing-test/?duration=' + duration);
    await expect(page.getByRole('combobox', { name: 'Duration', exact: true })).toHaveValue(String(duration * 60));
  }
  await page.goto('/contact/?topic=language-correction&language=Hawaiian&page=/language-revival/hawaiian/');
  await expect(page.getByLabel('What can we help with?')).toHaveValue('Language correction or proofreading');
  await expect(page.getByLabel('Language or writing convention, if relevant')).toHaveValue('Hawaiian');
  await page.getByLabel('Your message').fill('Release verification example — do not send.');
  await expect(page.getByRole('link', { name: 'Open email draft', exact: true })).toHaveAttribute('href', /^mailto:typewell88@gmail.com\?subject=/);
  await page.getByText('Preview prepared report', { exact: true }).click();
  await expect(page.locator('.support-draft')).toContainText('Release verification example');
});

test('retained typing tests commit combining characters through IME and preserve RTL input', async ({ page }) => {
  await page.goto('/language-revival/maori/typing-test/');
  await page.clock.install();
  await page.getByText('Character drills or your own text', { exact: true }).click();
  await page.getByRole('combobox', { name: 'Test material', exact: true }).selectOption('custom');
  await page.getByRole('textbox', { name: /^Your passage/ }).fill('ā');
  const input = page.getByRole('textbox', { name: 'Type the displayed text', exact: true });
  await input.dispatchEvent('compositionstart');
  await input.fill('a\u0304');
  await expect(page.locator('.revival-prompt .correct')).toHaveCount(0);
  await input.dispatchEvent('compositionend', { data: 'a\u0304' });
  await expect(page.locator('.revival-prompt .correct')).toHaveCount(1);
  await page.clock.fastForward(61_000);
  await expect(page.getByRole('region', { name: 'Your copying result' })).toContainText('100%');
  await page.goto('/language-revival/sorani-kurdish/typing-test/');
  await expect(page.getByRole('textbox', { name: 'Type the displayed text', exact: true })).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('.revival-prompt')).toHaveAttribute('dir', 'rtl');
});

test('retired drills offer history and Glossika without returning to the index', async ({ page }) => {
  for (const id of ['catalan', 'hakka-sixian', 'hakka-hailu', 'wenzhounese']) {
    const route = `/language-revival/${id}/typing-test/`;
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('character practice has ended');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex.*follow/);
    await expect(page.getByRole('textbox', { name: 'Type the displayed text', exact: true })).toHaveCount(0);
    await expect(page.getByRole('link', { name: /^Read the .* history$/ })).toHaveAttribute('href', `https://wpmtest-language-revival.lahainalindsay9111.chatgpt.site/languages/${id}`);
    const affiliate = page.getByRole('complementary', { name: 'Glossika affiliate learning resource' });
    await expect(affiliate.getByRole('link', { name: /on Glossika$/ })).toHaveAttribute('href', glossikaAffiliateUrl);
    const sitemap = await (await page.request.get('/sitemap.xml')).text();
    expect(sitemap).not.toContain(route);
    expect(sitemap).not.toContain(`/blog/${id}-language-revival/`);
  }
});

for (const language of livingLanguages) {
  test(`${language.name} keeps the active line visible as the passage scrolls`, async ({ page }) => {
    await page.goto(language.test);
    const guide = page.getByRole('link', { name: 'Keyboard Setup Guide →', exact: true });
    await expect(guide).toHaveAttribute('href', `/language-revival/${language.id}/`);
    await guide.click();
    await expect(page.getByText('Keyboard & Writing Guide', { exact: true })).toBeVisible();
    await page.getByRole('main').getByRole('link', { name: 'Take a Typing Test', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(language.test + '$'));

    const prompt = page.locator('[data-typing-prompt]');
    const input = page.locator('.typing-capture-input');
    await input.click();

    const original = await prompt.textContent() ?? '';
    const characters = Array.from(new Intl.Segmenter().segment(original), ({ segment }) => segment);
    const midpoint = Math.floor(characters.length / 2);
    const prefix = characters.slice(0, midpoint).join('');
    expect(midpoint).toBeGreaterThan(120);
    if (language.id === 'hawaiian') {
      await page.keyboard.insertText(prefix);
    } else {
      await input.fill(prefix);
    }

    await expect(prompt.locator('[data-typing-current="true"]')).toHaveText(characters[midpoint]);
    await expect.poll(() => prompt.evaluate(element => element.scrollTop)).toBeGreaterThan(0);
    const before = await prompt.evaluate(element => element.scrollTop);
    if (language.id === 'hawaiian') {
      await page.keyboard.insertText(characters[midpoint]);
    } else {
      await input.fill(prefix + characters[midpoint]);
    }

    expect(await prompt.textContent()).toBe(original);
    await expect.poll(() => prompt.evaluate((element, before) => {
      const current = element.querySelector('[data-typing-current="true"]');
      if (!current) return false;
      const box = element.getBoundingClientRect();
      const caret = current.getBoundingClientRect();
      return element.scrollTop >= before && caret.top >= box.top && caret.bottom <= box.bottom;
    }, before)).toBe(true);
  });
}
