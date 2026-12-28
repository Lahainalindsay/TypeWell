import {glossikaAffiliateUrl,glossikaArticlePath,glossikaDisclosure,glossikaAccessNote,glossikaCourses} from './glossika';
import styles from './GlossikaCard.module.css';
export default function GlossikaCard({id,name,context}:{id?:string;name?:string;context?:'guide'}) {
 const course=id?glossikaCourses[id]:undefined;
 if(context === 'guide' && !course)return null;
 if(id&&!course&&!name)return null;
 const label=course?.name??name;
 if (context === 'guide' && course) return <aside className={`${styles.card} ${styles.guideCard}`} lang="en" aria-label="Glossika affiliate learning resource">
  <div className={styles.brand}><img className={styles.logo} src="/images/partners/glossika-owl.png" width="64" height="64" alt="" loading="lazy"/><span className={styles.label}>Listening &amp; speaking · Glossika</span></div>
  <h3>Learn to Speak the Language</h3>
  <p>WPMTest focuses on writing and typing. Glossika offers structured listening and speaking practice with {label} sentence audio.</p>
  <p className={styles.availability}>{course.free ? `Free ${label} course content on Glossika Legacy` : `${label} is a subscription course on Glossika Legacy`}</p>
  <a className={styles.button} href={glossikaAffiliateUrl} rel="sponsored noopener noreferrer" target="_blank">Explore {name ?? label} on Glossika</a>
  <p className={styles.note}>Select {label} in the course list. {course.free ? 'Some premium features require payment. ' : ''}The newer mobile app has separate access terms. <a href="https://ai.glossika.com/">View the catalogue</a> · <a href="https://help.glossika.com/en/articles/3262970-how-do-i-start-add-a-new-course-in-the-glossika-legacy-app">Course access</a></p>
  <p className={styles.disclosure}>{glossikaDisclosure}</p>
 </aside>;
 return <aside className={styles.card} lang="en" aria-label="Glossika affiliate learning resource">
  <div className={styles.brand}><img className={styles.logo} src="/images/partners/glossika-owl.png" width="64" height="64" alt="" loading="lazy"/><span className={styles.label}>Our language-learning affiliate partner</span></div>
  <h2>{label?`Give your ${label} practice a voice`:'From written practice to spoken sentences'}</h2>
  <p>Continue learning with listening, speaking and pronunciation practice using Glossika’s sentence audio.</p>
  <p>{course?.focus??`Explore ${label?label+' listening and speaking':'sentence-based language training'} with Glossika, using audio and spaced review alongside your keyboard practice.`}</p>
  <p className={styles.disclosure}>{glossikaDisclosure}</p>
  <a className={styles.button} href={glossikaAffiliateUrl} rel="sponsored noopener noreferrer" target="_blank">Practice speaking with Glossika{label?` · choose ${label}`:''} →</a>
  <p className={styles.note}>{label&&(!course||!course.free)?`${label} is outside the nine-course free list. `:''}{glossikaAccessNote}</p>
  <p><a href={glossikaArticlePath}>How Glossika works, course guide, and our partnership →</a></p>
 </aside>;
}
