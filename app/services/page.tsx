import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ServiceExplorer from "@/components/ServiceExplorer";
import Process from "@/components/Process";
import Cta from "@/components/Cta";
import { services } from "@/content/services";
export const metadata: Metadata = { title: "Services" };
export default function Page() {
  return <>
    <PageHero title="Services" lead="Hire one skill or a whole product team. The people who plan the work are the people who build it." />
    <section className="section wrap"><ServiceExplorer /></section>
    <section className="section wrap">
      <ul className="rows">{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}><b>{s.name}</b><span>{s.short}</span></Link></li>)}</ul>
    </section>
    <section className="section wrap split"><header className="head sticky"><h2>How we deliver</h2></header><Process /></section>
    <Cta />
  </>;
}
