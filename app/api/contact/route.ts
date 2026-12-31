import { NextResponse } from "next/server";

const hits = new Map<string, number[]>();
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const recent = (hits.get(ip) ?? []).filter((t) => Date.now() - t < 600_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many messages" }, { status: 429 });
  hits.set(ip, [...recent, Date.now()]);

  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  if (b.website) return NextResponse.json({ ok: true }); // honeypot: silently drop bots
  const data = {
    name: clean(b.name, 100), email: clean(b.email, 200), company: clean(b.company, 150), message: clean(b.message, 4000),
    need: Array.isArray(b.need) ? b.need.map((x: unknown) => clean(x, 60)).slice(0, 10) : [],
    stage: clean(b.stage, 60), time: clean(b.time, 60),
  };
  if (!data.name || !/^\S+@\S+\.\S+$/.test(data.email) || data.message.length < 10)
    return NextResponse.json({ error: "Check name, email and message" }, { status: 400 });

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return NextResponse.json({ error: "Form delivery is not configured" }, { status: 503 });
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).catch(() => null);
  return r?.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Delivery failed" }, { status: 502 });
}
