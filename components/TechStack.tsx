"use client";
import { useState } from "react";

const tools: Record<string, string[]> = {
  Front: ["React", "Next.js", "TypeScript", "Three.js", "Tailwind CSS"],
  Back: ["Node.js", "Python", "Java", ".NET", "PostgreSQL", "MongoDB", "Redis"],
  Mobile: ["React Native", "Swift", "Kotlin", "Flutter"],
  Cloud: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform"],
  Quality: ["Playwright", "Jest", "k6", "GitHub Actions"],
};
const labels: Record<string, string> = { Front: "Front end", Back: "Back end", Mobile: "Mobile", Cloud: "Cloud", Quality: "Quality" };

export default function TechStack() {
  const [f, setF] = useState<string>("All");
  return (
    <div>
      <div className="chips" role="group" aria-label="Filter tools">
        {["All", ...Object.keys(tools)].map((k) => <button key={k} aria-pressed={f === k} onClick={() => setF(k)}>{labels[k] ?? k}</button>)}
      </div>
      <ul className="tools">
        {Object.entries(tools).flatMap(([k, v]) => v.map((t) => <li key={t} className={f !== "All" && f !== k ? "dim" : ""}>{t}</li>))}
      </ul>
    </div>
  );
}
