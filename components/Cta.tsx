import Link from "next/link";
export default function Cta() {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>Tell us what you want to build</h2>
        <p>A few lines is enough. We will come back with questions and a sensible next step.</p>
        <Link href="/contact" className="btn">Start your project</Link>
      </div>
    </section>
  );
}
