"use client";
import Link from "next/link";
import { useState } from "react";
import MorphCloud from "./MorphCloud";
import { services } from "@/content/services";

export default function ServiceExplorer() {
  const [i, setI] = useState(0);
  return (
    <div className="explorer">
      <ul>
        {services.map((s, n) => (
          <li key={s.slug} className={n === i ? "active" : ""} onMouseEnter={() => setI(n)}>
            <button aria-expanded={n === i} onClick={() => setI(n)} onFocus={() => setI(n)}>{s.name}</button>
            <div className="reveal-body"><div>
              <p>{s.short}</p>
              <Link className="link" href={`/services/${s.slug}`} tabIndex={n === i ? 0 : -1}>About {s.name.toLowerCase().replace("ai ", "AI ").replace("ui and ux", "UI and UX").replace("qa ", "QA ").replace("devops", "DevOps")}</Link>
            </div></div>
          </li>
        ))}
      </ul>
      <div className="stage"><MorphCloud shape={services[i].shape} /><p className="hint">Drag to rotate</p></div>
    </div>
  );
}
