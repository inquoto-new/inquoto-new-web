"use client";
import Link from "next/link";
import { useState } from "react";
import Demo from "./Demo";
import { projects } from "@/content/work";

export default function WorkList() {
  const [f, setF] = useState("All");
  return (
    <>
      <div className="chips" role="group" aria-label="Filter by platform">
        {["All", "Web", "Mobile"].map((k) => <button key={k} aria-pressed={f === k} onClick={() => setF(k)}>{k}</button>)}
      </div>
      {projects.filter((p) => f === "All" || p.platform === f).map((p) => (
        <article key={p.slug} className="case">
          <div>
            <h2><Link href={`/work/${p.slug}`}>{p.title}</Link></h2>
            <p>{p.summary}</p>
            <p className="muted">Concept project for {p.sector.toLowerCase()}, {p.platform.toLowerCase()}</p>
            <Link className="link" href={`/work/${p.slug}`}>Read the approach</Link>
          </div>
          <Demo kind={p.kind} />
        </article>
      ))}
    </>
  );
}
