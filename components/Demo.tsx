"use client";
import { useState } from "react";
import type { Project } from "@/content/work";

/** Small working interface for each concept project. All data is sample data. */
export default function Demo({ kind }: { kind: Project["kind"] }) {
  return <div className="demo"><div className="demo-bar"><i /><i /><i /><span>Interactive sample</span></div>
    <div className="demo-body">{kind === "booking" ? <Booking /> : kind === "tracking" ? <Tracking /> : kind === "field" ? <Field /> : <Store />}</div></div>;
}

function Booking() {
  const [day, setDay] = useState(0); const [slot, setSlot] = useState(""); const [done, setDone] = useState(false);
  const pick = (fn: () => void) => () => { fn(); setDone(false); };
  return <>
    <div className="seg">{["Mon", "Tue", "Wed", "Thu"].map((d, i) => <button key={d} aria-pressed={day === i} onClick={pick(() => { setDay(i); setSlot(""); })}>{d}</button>)}</div>
    <div className="slots">{["09:00", "09:30", "10:15", "11:00", "14:30", "15:45"].map((t, i) => <button key={t} disabled={(i + day) % 4 === 1} aria-pressed={slot === t} onClick={pick(() => setSlot(t))}>{t}</button>)}</div>
    <button className="btn btn-small" disabled={!slot} onClick={() => setDone(true)}>{done ? "Booked" : "Book visit"}</button>
    <p className="muted" role="status">{done ? `Booked for ${["Mon", "Tue", "Wed", "Thu"][day]} at ${slot}.` : "Choose a free time."}</p>
  </>;
}
function Tracking() {
  const jobs = [["VAN-12", "Late by 25 min", 0.35], ["VAN-04", "On time", 0.7], ["VAN-09", "Delivered", 1]] as const;
  const [s, setS] = useState(0);
  return <>
    <svg viewBox="0 0 320 130" role="img" aria-label="Route progress">
      <path d="M15 105 C70 110 75 25 140 40 S220 120 305 25" className="route" />
      <path d="M15 105 C70 110 75 25 140 40 S220 120 305 25" className="route done" pathLength={1} style={{ strokeDashoffset: 1 - jobs[s][2] }} />
      <circle cx="15" cy="105" r="5" /><circle cx="305" cy="25" r="5" />
    </svg>
    {jobs.map(([id, st], i) => <button key={id} className="row" aria-pressed={s === i} onClick={() => setS(i)}><b>{id}</b><span className={i === 0 ? "warn" : ""}>{st}</span></button>)}
  </>;
}
function Field() {
  const tasks = ["Isolate power", "Replace filter", "Photo of unit", "Customer signature"];
  const [c, setC] = useState<boolean[]>([true, false, false, false]);
  const n = c.filter(Boolean).length;
  return <>
    <progress value={n} max={tasks.length} aria-label="Job progress" />
    {tasks.map((t, i) => <label key={t} className="row"><span>{t}</span><input type="checkbox" checked={c[i]} onChange={() => setC(c.map((v, j) => j === i ? !v : v))} /></label>)}
    <p className="muted" role="status">{n === 4 ? "Report ready to sync." : `${4 - n} steps left. Saved on device.`}</p>
  </>;
}
function Store() {
  const items = [["Desk lamp", 48], ["Notebook", 12], ["Backpack", 79], ["Mug", 14]] as const;
  const [cart, setCart] = useState<number[]>([]);
  return <>
    <div className="products">{items.map(([n, p], i) => <button key={n} onClick={() => setCart([...cart, i])}><i data-k={i} /><b>{n}</b><span>${p}</span></button>)}</div>
    <div className="row"><span role="status">{cart.length} in basket</span><b>${cart.reduce((a, i) => a + items[i][1], 0)}</b></div>
    <button className="link" onClick={() => setCart([])}>Empty basket</button>
  </>;
}
