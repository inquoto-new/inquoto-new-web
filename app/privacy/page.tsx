import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/content/site";
export const metadata: Metadata = { title: "Privacy" };
export default function Page() {
  return <>
    <PageHero title="Privacy policy" lead="Starter wording. Have it checked against your local law before you publish." />
    <article className="section wrap prose">
      <h2>What we collect</h2><p>The details you type into the contact form or send us by email: your name, email address, company and message.</p>
      <h2>Why we use it</h2><p>To reply to you and to prepare any work you ask about. We do not sell it.</p>
      <h2>Cookies and tracking</h2><p>This website does not set advertising or analytics cookies. Update this section if you add them.</p>
      <h2>Your choices</h2><p>Ask us to show, correct or delete your information by writing to {site.email}.</p>
    </article>
  </>;
}
