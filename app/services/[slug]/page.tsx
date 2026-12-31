import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import MorphCloud from "@/components/MorphCloud";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import { services } from "@/content/services";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const s = services.find((x) => x.slug === slug);
  return { title: s?.name, description: s?.short };
}
export default async function Page({ params }: Props) {
  const { slug } = await params; const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return <>
    <PageHero title={s.name} lead={s.intro} />
    <section className="section wrap detail">
      <div>
        <h2>What you receive</h2>
        <ul className="ticks">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
        <h2>Where we start</h2><p>{s.firstStep}</p>
        <h2>Typical tools</h2><ul className="tools">{s.stack.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <div className="stage"><MorphCloud shape={s.shape} /><p className="hint">Drag to rotate</p></div>
    </section>
    <section className="section wrap split"><header className="head"><h2>Common questions</h2></header><Faq items={s.faqs} /></section>
    <Cta />
  </>;
}
