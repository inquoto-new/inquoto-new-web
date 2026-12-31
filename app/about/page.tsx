import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import { team } from "@/content/site";
export const metadata: Metadata = { title: "About" };

const values = [
  ["Plain answers", "If a feature is a poor use of your money, we say so and suggest something else."],
  ["Working software early", "You see something you can click within the first cycles, not a slide about it."],
  ["Yours to keep", "Code, accounts and documentation belong to you, set up so another team could take over."],
  ["Built for everyone", "Keyboard access, readable contrast and fast pages on modest phones are part of done."],
];
const crew = [["Product lead", "Keeps the goal clear and priorities honest."], ["Designer", "Works out how it should behave and look."], ["Engineers", "Build the front end, back end and infrastructure."], ["Quality engineer", "Breaks it before your users can."]];

export default function Page() {
  return <>
    <PageHero title="About Inquato" lead="We are a software company that would rather ship something useful than something impressive on paper." />
    <section className="section wrap split">
      <header className="head sticky"><h2>What we hold to</h2></header>
      <dl className="values">{values.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
    </section>
    <section className="section wrap">
      <header className="head"><h2>{team.length ? "Our team" : "Who is on your project"}</h2></header>
      <ul className="rows static">{(team.length ? team.map((m) => [m.name, `${m.role}. ${m.bio}`]) : crew).map(([a, b]) => <li key={a}><div><b>{a}</b><span>{b}</span></div></li>)}</ul>
      <Link className="link" href="/careers">Work with us</Link>
    </section>
    <Cta />
  </>;
}
