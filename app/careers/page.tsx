import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import { openings, site } from "@/content/site";
export const metadata: Metadata = { title: "Careers" };
export default function Page() {
  return <>
    <PageHero title="Careers" lead="We like people who ask why before how, write things down and help each other finish." />
    <section className="section wrap">
      <header className="head"><h2>Open roles</h2></header>
      {openings.length ? (
        <ul className="rows">{openings.map((o) => <li key={o.title}><a href={`mailto:${site.careersEmail}?subject=${encodeURIComponent("Application: " + o.title)}`}><b>{o.title}</b><span>{o.type}, {o.location}. {o.summary}</span></a></li>)}</ul>
      ) : (
        <div className="empty"><p>There are no open roles right now. You can still send your CV and a short note about something you built.</p>
          <a className="btn" href={`mailto:${site.careersEmail}?subject=Open%20application`}>Email your CV</a></div>
      )}
    </section>
    <section className="section wrap split"><header className="head"><h2>How hiring works</h2></header>
      <Faq items={[["What are the stages?", "A short call, a practical exercise close to real work, then a conversation with the people you would work with."], ["Will I hear back?", "Every applicant should get a reply, whatever the outcome."], ["Do you take interns?", "Send a note with what you have built and when you are available."]]} />
    </section>
  </>;
}
