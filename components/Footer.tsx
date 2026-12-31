import Link from "next/link";
import Logo from "./Logo";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo width={140} />
          <p className="muted">{site.description}</p>
        </div>
        <div>
          <h2>Services</h2>
          {services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}
        </div>
        <div>
          <h2>Company</h2>
          {nav.slice(1).map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h2>Get in touch</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {site.phone && <a href={`tel:${site.phone}`}>{site.phone}</a>}
          {site.address && <p className="muted">{site.address}</p>}
          {site.socials.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></span>
      </div>
    </footer>
  );
}
