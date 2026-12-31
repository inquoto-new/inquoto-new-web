"use client";
import { useEffect, useRef, useState } from "react";

const steps = [
  ["Discover", "We talk to the people who will use it, check the existing systems and write down what success means.", "You get a scope, risks and an estimate"],
  ["Design", "Flows first, then screens. You click through a prototype before anyone writes production code.", "You get a prototype you can test"],
  ["Build", "Short cycles with a working version you can open at the end of each one.", "You get a demo and a changelog"],
  ["Launch", "Testing, data migration, monitoring and a rollback plan, then we release.", "You get a live product and runbooks"],
  ["Improve", "We watch how it is used and fix or extend what matters most.", "You get support and a ranked backlog"],
];

export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const b = ref.current!.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, (innerHeight * 0.65 - b.top) / b.height)));
    };
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <ol ref={ref} className="process" style={{ ["--p" as string]: p }}>
      {steps.map(([t, d, out], i) => (
        <li key={t} className={p > i / steps.length ? "lit" : ""}>
          <h3><span>{i + 1}</span>{t}</h3><p>{d}</p><p className="out">{out}</p>
        </li>
      ))}
    </ol>
  );
}
