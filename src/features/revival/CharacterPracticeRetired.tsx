import type { Metadata } from 'next';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { absoluteUrl } from '../../lib/seo/site';
import localizedStyles from '../localized/LocalizedTypingPage.module.css';
import GlossikaCard from '../partners/GlossikaCard';
import { practicePath } from './content';
import { revivalStoryUrl } from './pathways';

type Language = { id: string; name: string };

export function retiredPracticeMetadata(language: Language): Metadata {
  const url = absoluteUrl(practicePath(language.id));
  return {
    title: `${language.name} Practice Has Ended | WPMTest`,
    description: `The ${language.name} character drill has been retired. Read the language history or browse the ten typing tests with keyboard guides.`,
    robots: { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: { url },
  };
}

export default function CharacterPracticeRetired({ language }: { language: Language }) {
  const title = `${language.name} character practice has ended`;
  return <main id="main-content" tabIndex={-1} className={localizedStyles.page}>
    <Breadcrumbs items={[
      { name: 'Language Revival', url: '/language-revival/' },
      { name: title, url: practicePath(language.id) },
    ]} />
    <h1>{title}</h1>
    <p>The original copying drill has been retired. You can still read about the language and its history on our companion site.</p>
    <p><a href={revivalStoryUrl(language.id)}>Read the {language.name} history</a></p>
    <p><a href="/language-revival/#language-heading">Explore the ten typing tests and keyboard guides</a></p>
    <GlossikaCard id={language.id} context="guide" name={language.name} />
  </main>;
}
