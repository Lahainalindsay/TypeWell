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
  const description = item[3] + ". Build keyboard accuracy with free practice and fictional workplace simulations.";
  const url = careerUrl(career);
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

export default async function CareerPage({ params }: Props) {
  const { career } = await params;
  const item = careerPaths.find(([slug]) => slug === career);
  if (!item) notFound();
  const [, title, mode, skills, tip, test] = item;
  return <main id="main-content" tabIndex={-1} className="tw-standalone professional-center"><Breadcrumbs items={[{name:"Professional Typing Tests",url:"/professionals/"},{name:title,url:careerUrl(career)}]} /><header className="professional-hero"><div><p className="pc-eyebrow">Career training pathway</p><h1>{title} typing practice</h1><p>{skills}. Free practice, no account required.</p><a href={test}>Start baseline assessment →</a></div><img src="/images/journal/career-development.webp" alt="" width="600" height="338"/></header><section><h2>Your training plan</h2><ol><li>Take the baseline assessment to understand your current skills.</li><li>Complete a fictional workplace record below.</li><li>Review missed fields and retry them before moving to the next record.</li><li>Repeat a comparable full record and review your saved performance.</li></ol><p><strong>Accuracy focus:</strong> {tip}</p></section><CareerCopyPractice mode={mode}/><section className="pc-lab"><h2>Practice {title.toLowerCase()} tasks</h2><WorkplaceLab initialMode={mode}/></section><p>Self-administered keyboard practice, not professional certification or a hiring qualification.</p><nav aria-label="Next training steps"><a href="/professionals/#personalized-training">Train weak characters</a> · <a href="/professionals/#my-performance">View saved performance</a> · <a href="/professionals/#career-pathways">Explore other careers</a></nav></main>;
}
