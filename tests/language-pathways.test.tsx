import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { livingLanguages } from '../app/language-revival/collectionEditorial';
import Collection from '../app/language-revival/page';
import LanguagePage, { generateMetadata } from '../app/language-revival/[language]/page';
import PracticePage from '../app/language-revival/[language]/typing-test/page';
import { languagePathways, revivalStoryUrl } from '../src/features/revival/pathways';
import { drillCharacters } from '../src/features/revival/RevivalPractice';
function dom(markup: string) { const host = document.createElement('div'); host.innerHTML = markup; return host; }
describe('ten featured language pathways', () => {
 it('gives all fourteen stories distinct, labeled destinations', () => {
  const page = dom(renderToStaticMarkup(<Collection />));
  expect(livingLanguages).toHaveLength(14);
  expect(page.querySelectorAll('h1')).toHaveLength(1);
  for (const item of livingLanguages) {
   const nav = page.querySelector(`nav[aria-label="${item.name} resources"]`)!;
   const links = [...nav.querySelectorAll('a')];
   const guide = item.charactersOnly ? [] : [`/language-revival/${item.id}/`];
   expect(links.map(link => link.getAttribute('href'))).toEqual([revivalStoryUrl(item.id), ...guide, item.test, item.keyboard]);
   if (item.charactersOnly) expect(nav.textContent).toContain('Character practice');
  }
 });
 it('provides a real setup anchor, practice action, and matching external history on each page', async () => {
  for (const item of languagePathways) {
   const page = dom(renderToStaticMarkup(await LanguagePage({params: Promise.resolve({language:item.id})})));
   const stages = ['discover','characters','keyboard-setup','practice','story'];
   const guideNav = page.querySelector(`nav[aria-label="${item.name} pathway"]`)!;
   expect([...guideNav.querySelectorAll('a')].map(a => a.getAttribute('href'))).toEqual(stages.map(id => `#${id}`));
   for (const id of stages) expect(page.querySelector(`#${id}`)).not.toBeNull();
   expect(page.querySelectorAll('#characters button').length).toBeGreaterThanOrEqual(2);
   expect(page.querySelector('#keyboard-setup textarea')).not.toBeNull();
   expect(page.querySelectorAll('#keyboard-setup button[aria-pressed]')).toHaveLength(4);
   const metadata = await generateMetadata({params: Promise.resolve({language:item.id})});
   expect(String(metadata.title).length).toBeLessThanOrEqual(60);
   expect(String(metadata.description).length).toBeLessThanOrEqual(160);
   expect(page.querySelector('#keyboard-setup')).not.toBeNull();
   expect(page.querySelector(`a[href="${item.test}"]`)).not.toBeNull();
   expect(page.querySelector(`a[href="${revivalStoryUrl(item.id)}"]`)).not.toBeNull();
   if (item.id !== 'hawaiian') {
    expect(drillCharacters[item.id]).toBeTruthy();
    const practice = dom(renderToStaticMarkup(await PracticePage({params: Promise.resolve({language:item.id})})));
    expect(practice.querySelector(`a[href="${revivalStoryUrl(item.id)}"]`)).not.toBeNull();
   }
  }
 });
});
