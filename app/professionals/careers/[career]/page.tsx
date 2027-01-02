import CareerPhoto from "../../../../src/features/careers/CareerPhoto";
import { defaultWebsiteOpenGraph } from "../../../../src/lib/seo/site";
import { careerPresentation } from "../../../../src/features/careers/careerPresentation";
import CareerCopyPractice from "../../../../src/features/careers/CareerCopyPractice";
import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {careerPaths} from "../../../../src/features/careers/careerPaths";
import WorkplaceLab from "../../../../src/features/careers/WorkplaceLab";
import "../../professional-center.css";
import { Breadcrumbs } from "../../../../src/components/Breadcrumbs";

export const dynamicParams = false;

export function generateStaticParams() {
  return careerPaths.map(([career]) => ({ career }));
}

type Props = { params: Promise<{ career: string }> };
const careerUrl = (career: string) => "/professionals/careers/" + career + "/";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { career } = await params;
  const item = careerPaths.find(([slug]) => slug === career);
  if (!item) return {};
  const title = item[1] + " Typing Practice | WPMTest";
  const description = item[3] + ". Practice with free, fictional workplace exercises.";
  const url = careerUrl(career);
  return { title, description, alternates: { canonical: url }, openGraph: { ...defaultWebsiteOpenGraph, title, description, url } };
}

export default async function CareerPage({ params }: Props) {
  const { career } = await params;
  const item = careerPaths.find(([slug]) => slug === career);
  if (!item) notFound();
  const [slug, title, mode, skills, tip, test, drill] = item;
  const recommendations = careerPresentation.find(([slug]) => slug === career)?.[3] ?? [];
  return (
    <main id="main-content" tabIndex={-1} className="tw-standalone professional-center">
      <Breadcrumbs items={[{ name: "Professional Typing Tests", url: "/professionals/" }, { name: title, url: careerUrl(career) }]} />
      <header className="professional-hero pc-career-hero">
        <div>
          <p className="pc-eyebrow">Career training pathway</p>
          <h1>{title} typing practice</h1>
          <p className="lead">{skills}.</p>
          <a className="pc-button pc-primary" href={test}>Start baseline assessment <span aria-hidden="true">→</span></a>
        </div>
        <CareerPhoto career={slug} hero />
      </header>
      <nav className="professional-jump" aria-label="Career training options">
        <a href="#career-baseline">Baseline</a>
        <a href="#career-practice">Skill practice</a>
        <a href="#career-simulation">Workplace tasks</a>
        <a href="/professionals/#my-performance">My Performance</a>
      </nav>
      <section id="career-baseline" className="pc-career-step">
        <h2>Establish your baseline</h2>
        <p>Start with the baseline assessment above, then use these exercises to target the skills this role calls for.</p>
        <ul className="pc-recommendations">
          {recommendations.map(([href, label]) => <li key={href}><a className="pc-button pc-secondary" href={href}>{label}</a></li>)}
        </ul>
      </section>
      <section id="career-practice" className="pc-career-step">
        <h2>Practice the details that matter</h2>
        <p>{drill}</p>
        <p className="pc-callout"><strong>Accuracy focus.</strong> {tip}</p>
        <CareerCopyPractice mode={mode} />
      </section>
      <section id="career-simulation" className="pc-lab pc-career-step">
        <h2>Complete realistic workplace tasks</h2>
        <p>Practice {title.toLowerCase()} tasks with fictional records and exact field entry.</p>
        <WorkplaceLab initialMode={mode} />
      </section>
      <section className="pc-career-step">
        <h2>Review results and improve</h2>
        <p>Compare saved attempts or target the characters that gave you trouble. These exercises are for self-administered practice.</p>
        <nav className="professional-hero-actions" aria-label="Next training steps">
          <a className="pc-button pc-primary" href="/professionals/#my-performance">View saved performance</a>
          <a className="pc-button pc-secondary" href="/professionals/#personalized-training">Train weak characters</a>
          <a href="/professionals/#career-pathways">Explore other careers</a>
        </nav>
      </section>
    </main>
  );
}
