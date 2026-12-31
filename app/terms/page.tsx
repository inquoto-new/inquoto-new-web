import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
export const metadata: Metadata = { title: "Terms" };
export default function Page() {
  return <>
    <PageHero title="Terms of use" lead="Starter wording. Have it reviewed by a lawyer before you publish." />
    <article className="section wrap prose">
      <h2>Using this site</h2><p>The content is general information about our services. It is not an offer or a contract.</p>
      <h2>Project work</h2><p>Services are provided under a separate written agreement.</p>
      <h2>Ownership</h2><p>Text, design and logos on this site belong to Inquato unless stated otherwise.</p>
    </article>
  </>;
}
