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
  for (const id of Object.keys(passageCollections)) localStorage.setItem(`wpmtest:passage:${id}:v1`, '-1');
  vi.useFakeTimers(); host = document.createElement('div'); document.body.append(host); root = createRoot(host);
});
afterEach(() => { act(() => root.unmount()); host.remove(); vi.useRealTimers(); vi.unstubAllGlobals(); });
function type(text: string) {
  const input = host.querySelector('textarea')!;
  act(() => { Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(input, text); input.dispatchEvent(new Event('input', { bubbles: true })); });
}
it('keeps all originals, distinct IDs and longer editorial paragraphs', () => {
  expect(Object.keys(passageCollections)).toHaveLength(10);
  for (const [id, passages] of Object.entries(passageCollections)) {
    expect(passages.length).toBeGreaterThanOrEqual(3);
    expect(new Set(passages.map(p => p.id)).size).toBe(passages.length);
    if (id === 'hawaiian') for (const text of hawaiianTypingContent.passages) expect(passages.some(p => p.text.startsWith(text))).toBe(true);
    else expect(passages[0].text).toBe(revivalTestContent[id].passage);
    for (const passage of passages) { expect(passage.english.trim().length).toBeGreaterThan(15); expect(passage.sourceUrl).toMatch(/^(https:\/\/|\/)/); }
    if (id !== 'cherokee') for (const passage of passages.filter(p => ['community','culture'].includes(p.id))) expect(passage.text.length).toBeGreaterThan(300);
  }
});
it('automatically changes the paragraph on new tests and refresh, keeping English paired', () => {
  act(() => root.render(<RevivalPractice key="first" id="maori" name="Māori" />));
  expect(host.querySelector('[data-typing-prompt]')?.textContent?.startsWith(passageCollections.maori[0].text)).toBe(true);
  expect(host.querySelector('[aria-label="Passage"]')).toBeNull();
  act(() => [...host.querySelectorAll('button')].find(b => b.textContent === 'New test')!.click());
  expect(host.querySelector('details.passageTranslation')?.textContent ?? host.textContent).toContain(passageCollections.maori[1].english);
  type(passageCollections.maori[1].text[0]); act(() => vi.advanceTimersByTime(60000));
  expect(host.textContent).toContain('Test complete');
  act(() => [...host.querySelectorAll('button')].find(b => b.textContent === 'New test')!.click());
  expect(host.textContent).toContain(passageCollections.maori[2].english);
  act(() => root.render(<RevivalPractice key="refreshed" id="maori" name="Māori" />));
  expect(host.textContent).toContain(passageCollections.maori[0].english);
});
it('changes early restarts, preserves RTL, and omits the previous translation in custom mode', () => {
  act(() => root.render(<RevivalPractice id="sorani-kurdish" name="Sorani Kurdish" />));
  type('ت');
  act(() => [...host.querySelectorAll('button')].find(b => b.textContent === 'New test')!.click());
  expect(host.querySelector('[data-typing-prompt]')?.getAttribute('dir')).toBe('rtl');
  expect(host.textContent).toContain(passageCollections['sorani-kurdish'][1].english);
  const mode=host.querySelectorAll('select')[1];
  act(() => {mode.value='custom';mode.dispatchEvent(new Event('change',{bubbles:true}));});
  expect(host.textContent).not.toContain(passageCollections['sorani-kurdish'][1].english);
});
it('keeps Hawaiian time controls before the prompt, rotates without a selector and pairs the akua aid', () => {
  localStorage.setItem('wpmtest:passage:hawaiian:v1','8');
  act(() => root.render(<LocalizedTypingTest content={hawaiianTypingContent} />));
  expect(host.textContent).toContain('Nui nā akua'); expect(host.textContent).toContain('among the major akua');
  expect(host.querySelector('select')).toBeNull();
  expect(host.querySelector('fieldset')!.compareDocumentPosition(host.querySelector('[data-typing-prompt]')!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  act(() => [...host.querySelectorAll('button')].find(b=>b.textContent==='New test')!.click());
  expect(host.textContent).not.toContain('Nui nā akua');
});
it('does not advance twice during StrictMode effect replay', () => {
  act(() => root.render(<React.StrictMode><RevivalPractice id="welsh" name="Welsh" /></React.StrictMode>));
  expect(localStorage.getItem('wpmtest:passage:welsh:v1')).toBe('0');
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
