import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { existsSync } from 'node:fs';
import { passageCollections } from '../src/features/revival/passageCollection';
import { revivalTestContent } from '../src/features/revival/testContent';
import { hawaiianTypingContent } from '../src/features/localized/pacificContent';
import RevivalPractice from '../src/features/revival/RevivalPractice';
import LocalizedTypingTest from '../src/features/localized/LocalizedTypingTest';
import ResourcesPage from '../app/resources/page';
import BlogPage from '../app/blog/page';
import productImages from '../src/features/partners/resourceProductImages.json';

let host: HTMLDivElement, root: Root;
beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false, addEventListener() {}, removeEventListener() {} })));
  vi.useFakeTimers(); host = document.createElement('div'); document.body.append(host); root = createRoot(host);
});
afterEach(() => { act(() => root.unmount()); host.remove(); vi.useRealTimers(); vi.unstubAllGlobals(); });
function selectPassage(index: number) {
  const select = host.querySelector<HTMLSelectElement>('select[aria-label="Passage"]') ?? [...host.querySelectorAll('select')].find(select => select.parentElement?.textContent?.startsWith('Passage'))!;
  act(() => { select.value = String(index); select.dispatchEvent(new Event('change', { bubbles: true })); });
  return select;
}
function type(text: string) {
  const input = host.querySelector('textarea')!;
  act(() => { Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(input, text); input.dispatchEvent(new Event('input', { bubbles: true })); });
}
it('keeps every original passage and three distinct choices for all ten pathways', () => {
  expect(Object.keys(passageCollections)).toHaveLength(10);
  for (const [id, passages] of Object.entries(passageCollections)) {
    expect(passages).toHaveLength(3); expect(new Set(passages.map(p => p.text)).size).toBe(3);
    expect(passages[0].text).toBe(id === 'hawaiian' ? hawaiianTypingContent.passages.join(' ') : revivalTestContent[id].passage);
    for (const passage of passages) { expect(passage.english.trim().length).toBeGreaterThan(15); expect(passage.sourceUrl).toMatch(/^(https:\/\/|\/)/); }
  }
});
it('switches the scored prompt and matching English aid together, then cycles after completion', () => {
  act(() => root.render(<RevivalPractice id="maori" name="Māori" />));
  const select = selectPassage(1); const current = passageCollections.maori[1];
  expect(host.querySelector('[data-typing-prompt]')?.textContent).toBe(current.text.slice(0, 100));
  expect(host.querySelector('details')?.textContent).toContain(current.english);
  type(current.text[0]); expect(select.disabled).toBe(true);
  act(() => vi.advanceTimersByTime(60000));
  expect(host.textContent).toContain('Test complete');
  act(() => [...host.querySelectorAll('button')].find(b => b.textContent === 'Next test · next passage')!.click());
  expect(select.value).toBe('2'); expect(host.querySelector('details')?.textContent).toContain(passageCollections.maori[2].english);
  type(passageCollections.maori[2].text[0]); act(() => vi.advanceTimersByTime(60000));
  act(() => [...host.querySelectorAll('button')].find(b => b.textContent === 'Next test · next passage')!.click());
  expect(select.value).toBe('0');
});
it('preserves a passage on early restart and removes the reading aid in custom mode', () => {
  act(() => root.render(<RevivalPractice id="sorani-kurdish" name="Sorani Kurdish" />));
  selectPassage(2); type('ن');
  act(() => [...host.querySelectorAll('button')].find(b => b.textContent === 'Restart test')!.click());
  expect(host.querySelector('[data-typing-prompt]')?.getAttribute('dir')).toBe('rtl');
  expect(host.querySelector('details')?.textContent).toContain(passageCollections['sorani-kurdish'][2].english);
  const mode = host.querySelectorAll('select')[1];
  act(() => { mode.value = 'custom'; mode.dispatchEvent(new Event('change', { bubbles: true })); });
  expect(host.querySelector('details')?.textContent).not.toContain(passageCollections['sorani-kurdish'][2].english);
});
it('offers Hawaiian community and akua options with a paired reading aid', () => {
  act(() => root.render(<LocalizedTypingTest content={hawaiianTypingContent} />));
  selectPassage(2);
  expect(host.textContent).toContain('Nui nā akua');
  expect(host.querySelector('details')?.textContent).toContain('among the major akua');
  type('N'); expect(host.querySelector<HTMLSelectElement>('select[aria-label="Passage"]')!.disabled).toBe(true);
});
it('places the featured language destination above existing article filters', () => {
  const markup = renderToStaticMarkup(<BlogPage />);
  expect(markup).toContain("<h1>WPMTest Journal</h1>");
  expect(markup.indexOf('id="featured-articles-heading"')).toBeLessThan(markup.indexOf('id="all-articles"'));
  expect(markup).toContain('href="https://wpmtest-language-revival.lahainalindsay9111.chatgpt.site/"');
  expect(markup).toContain('/images/journal/living-languages-1200.webp');
  expect(markup).toContain('href="/language-revival/"'); expect(markup).toContain('aria-label="Article topics"');
});
it('renders six locally served product images without losing affiliate links', () => {
  const markup = renderToStaticMarkup(<ResourcesPage />);
  expect(productImages).toHaveLength(6);
  for (const item of productImages) { expect(existsSync('public'+item.image)).toBe(true); expect(markup).toContain(item.image); }
  expect((markup.match(/rel="sponsored"/g) ?? []).length).toBe(6);
  expect(markup).toContain('loading="lazy"');
});
