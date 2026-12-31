import Link from "next/link";
import Hero from "@/components/Hero";
import ServiceExplorer from "@/components/ServiceExplorer";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import Demo from "@/components/Demo";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import { projects } from "@/content/work";
import { posts } from "@/content/posts";
import { testimonials } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />

      <section id="services" className="section wrap">
        <header className="head"><h2>What we build</h2><p>Pick a service and watch the dots take its shape.</p></header>
        <ServiceExplorer />
      </section>

      <section className="section wrap">
        <header className="head"><h2>Try a slice of our thinking</h2><p>These are concept projects with sample data, not client work. Click around.</p></header>
        <div className="featured">
          {projects.slice(0, 2).map((p) => (
            <article key={p.slug}>
              <Demo kind={p.kind} />
              <h3><Link href={`/work/${p.slug}`}>{p.title}</Link></h3><p className="muted">{p.summary}</p>
            </article>
          ))}
        </div>
        <Link href="/work" className="link">See all concept projects</Link>
      </section>

      <section className="section wrap split">
        <header className="head sticky"><h2>How a project runs</h2><p>Five stages, each ending with something you can hold us to.</p></header>
        <Process />
      </section>

      <section className="section wrap">
        <header className="head"><h2>Tools we work with</h2><p>Chosen to suit your team, so you can maintain what we hand over.</p></header>
        <TechStack />
      </section>

      {testimonials.length > 0 && (
        <section className="section wrap quotes">
          {testimonials.map((t) => <figure key={t.name}><blockquote>{t.quote}</blockquote><figcaption>{t.name}, {t.role}</figcaption></figure>)}
        </section>
      )}

      <section className="section wrap split">
        <header className="head"><h2>Questions people ask first</h2></header>
        <Faq items={[
          ["How much will it cost?", "It depends on scope. After a discovery conversation we give a written estimate with the assumptions behind it, so you can see what moves the price."],
          ["Do you work fixed price or monthly?", "Both. Fixed price suits a well defined release. A monthly team suits a product that keeps changing."],
          ["Can you sign an NDA?", "Yes, before you share anything sensitive."],
          ["What happens after launch?", "We can stay on for support and new features, or hand over to your team with documentation."],
        ]} />
      </section>

      <section className="section wrap">
        <header className="head"><h2>From our notebook</h2></header>
        <ul className="rows">{posts.map((p) => <li key={p.slug}><Link href={`/insights/${p.slug}`}><b>{p.title}</b><span>{p.minutes} min read</span></Link></li>)}</ul>
      </section>
      <Cta />
    </>
  );
}
