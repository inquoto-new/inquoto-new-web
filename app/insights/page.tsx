import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import { posts } from "@/content/posts";
export const metadata: Metadata = { title: "Insights" };
export default function Page() {
  return <>
    <PageHero title="Insights" lead="Short, practical notes on planning and building software." />
    <section className="section wrap"><ul className="rows">{posts.map((p) => <li key={p.slug}><Link href={`/insights/${p.slug}`}><b>{p.title}</b><span>{p.summary} {p.minutes} min read.</span></Link></li>)}</ul></section>
    <Cta />
  </>;
}
