import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import { posts } from "@/content/posts";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const p = posts.find((x) => x.slug === slug);
  return { title: p?.title, description: p?.summary };
}
export default async function Page({ params }: Props) {
  const { slug } = await params; const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  return <>
    <div className="progress" aria-hidden="true" />
    <PageHero title={p.title} lead={p.summary} />
    <article className="section wrap prose">
      {p.body.map((b, i) => <div key={i}>{b.h && <h2>{b.h}</h2>}<p>{b.p}</p></div>)}
      <Link className="link" href="/insights">All articles</Link>
    </article>
    <Cta />
  </>;
}
