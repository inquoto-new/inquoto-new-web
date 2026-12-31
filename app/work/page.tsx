import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WorkList from "@/components/WorkList";
import Cta from "@/components/Cta";
export const metadata: Metadata = { title: "Work" };
export default function Page() {
  return <>
    <PageHero title="Work you can click" lead="Concept projects that show how we approach common business problems. They use sample data and are not client case studies." />
    <section className="section wrap"><WorkList /></section>
    <Cta />
  </>;
}
