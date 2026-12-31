"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { nav } from "@/content/site";
import { services } from "@/content/services";
import { projects } from "@/content/work";
import { posts } from "@/content/posts";

const all = [
  ...nav, { label: "Careers", href: "/careers" }, { label: "Contact", href: "/contact" },
  ...services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  ...projects.map((p) => ({ label: p.title, href: `/work/${p.slug}` })),
  ...posts.map((p) => ({ label: p.title, href: `/insights/${p.slug}` })),
];

/** Ctrl/Cmd + K quick search across the site. */
export default function CommandMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const list = useMemo(() => all.filter((a) => a.label.toLowerCase().includes(q.toLowerCase())).slice(0, 8), [q]);
  const open = () => { setQ(""); setI(0); dialog.current?.showModal(); };
  const go = (href: string) => { dialog.current?.close(); router.push(href); };
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); } };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, []);
  return (
    <>
      <button className="cmd-trigger" onClick={open}>Search <kbd>Ctrl K</kbd></button>
      <dialog ref={dialog} className="cmd" aria-label="Search the site" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <input autoFocus placeholder="Search pages, services, articles" aria-label="Search" value={q}
          onChange={(e) => { setQ(e.target.value); setI(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setI(Math.min(i + 1, list.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setI(Math.max(i - 1, 0)); }
            if (e.key === "Enter" && list[i]) go(list[i].href);
          }} />
        <ul>
          {list.map((a, n) => <li key={a.href}><button className={n === i ? "sel" : ""} onMouseEnter={() => setI(n)} onClick={() => go(a.href)}>{a.label}</button></li>)}
          {!list.length && <li className="muted">No matches. Try a shorter word.</li>}
        </ul>
      </dialog>
    </>
  );
}
