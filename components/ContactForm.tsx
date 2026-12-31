"use client";
import { FormEvent, useState } from "react";
import { services } from "@/content/services";
import { site } from "@/content/site";

const stages = ["Just an idea", "Designs ready", "Existing product", "Urgent fix"];
const times = ["Within a month", "1 to 3 months", "3 to 6 months", "Flexible"];

export default function ContactForm() {
  const [need, setNeed] = useState<string[]>([]);
  const [stage, setStage] = useState(""); const [time, setTime] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [mail, setMail] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const body = { ...f, need, stage, time };
    setMail(`mailto:${site.email}?subject=${encodeURIComponent("Project enquiry from " + f.name)}&body=${encodeURIComponent(
      `${f.message}\n\nNeeds: ${need.join(", ") || "-"}\nStage: ${stage || "-"}\nTimeline: ${time || "-"}\nCompany: ${f.company || "-"}\nReply to: ${f.email}`)}`);
    setState("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      setState(r.ok ? "sent" : "error");
    } catch { setState("error"); }
  }

  if (state === "sent") return <div className="form" role="status"><h2>Message sent</h2><p>Thank you. We will reply to the email address you gave.</p><button className="btn" onClick={() => setState("idle")}>Send another</button></div>;

  const Pick = ({ label, options, value, on }: { label: string; options: string[]; value: string[]; on: (v: string) => void }) => (
    <fieldset><legend>{label}</legend><div className="chips">
      {options.map((o) => <button type="button" key={o} aria-pressed={value.includes(o)} onClick={() => on(o)}>{o}</button>)}
    </div></fieldset>
  );
  return (
    <form className="form" onSubmit={submit}>
      {Pick({ label: "What do you need?", options: services.map((s) => s.name), value: need, on: (v) => setNeed(need.includes(v) ? need.filter((x) => x !== v) : [...need, v]) })}
      {Pick({ label: "Where are you now?", options: stages, value: [stage], on: setStage })}
      {Pick({ label: "When do you want it?", options: times, value: [time], on: setTime })}
      <div className="two">
        <label>Name<input name="name" required maxLength={100} autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      </div>
      <label>Company (optional)<input name="company" maxLength={150} autoComplete="organization" /></label>
      <label>About the project<textarea name="message" required minLength={10} maxLength={4000} rows={5} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="trap" aria-hidden="true" />
      <button className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send message"}</button>
      {state === "error" && <p role="alert" className="warn">The message was not sent. <a className="link" href={mail}>Send it from your email app</a> instead.</p>}
    </form>
  );
}
