import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Demo from "@/components/Demo";
import Cta from "@/components/Cta";
import { projects } from "@/content/work";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const p = projects.find((x) => x.slug === slug);
  return { title: p?.title, description: p?.summary };
}
export default async function Page({ params }: Props) {
  const { slug } = await params; const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i], next = projects[(i + 1) % projects.length];
  return <>
    <PageHero title={p.title} lead={`${p.summary} This is a concept project.`} />
    <section className="section wrap detail">
      <div>
        <h2>The problem</h2><p>{p.problem}</p>
        <h2>Our approach</h2><ul className="ticks">{p.approach.map((a) => <li key={a}>{a}</li>)}</ul>
        <h2>What success would look like</h2><ul className="ticks">{p.goals.map((a) => <li key={a}>{a}</li>)}</ul>
        <h2>Suggested tools</h2><ul className="tools">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <div className="sticky"><Demo kind={p.kind} /></div>
    </section>
    <p className="wrap"><Link className="link" href={`/work/${next.slug}`}>Next project: {next.title}</Link></p>
    <Cta />
  </>;
}
