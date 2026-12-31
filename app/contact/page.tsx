import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { site } from "@/content/site";
export const metadata: Metadata = { title: "Contact" };
export default function Page() {
  return <>
    <PageHero title="Let's talk" lead="Tap what applies, tell us a little, and we will take it from there." />
    <section className="section wrap split">
      <aside className="head sticky">
        <h2>Prefer email?</h2><p><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
        {site.phone && <p><a className="link" href={`tel:${site.phone}`}>{site.phone}</a></p>}
        {site.address && <p>{site.address}</p>}
      </aside>
      <ContactForm />
    </section>
  </>;
}
