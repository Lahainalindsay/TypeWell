import { languages } from './content';
import { collectionArt } from '../../../app/language-revival/exhibitArt';
import { Photo } from './Photo';
import styles from '../../../app/language-revival/[language]/guide.module.css';

export default function CharacterPracticeFeature({ id }: { id: string }) {
 const item = languages.find(language => language.id === id);
 if (!item) return null;
 return <section className={styles.story} aria-label={item.name + ' cultural introduction'}>
  <Photo photo={collectionArt[id]} />
  <div className={styles.storyCopy}><p className={styles.eyebrow}>Living Languages · {item.region}</p>
   <h2>{item.native}</h2><p>{item.desc}</p>
   <p>This page offers introductory character copying and custom text. Its score measures copying accuracy.</p>
   <a href={'https://wpmtest-language-revival.lahainalindsay9111.chatgpt.site/languages/'+id}>Explore the full history →</a>
  </div>
 </section>;
}
