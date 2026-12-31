import Link from "next/link";
import NeuralBrain from "@/components/NeuralBrain";
export default function NotFound() {
  return <section className="page-hero lost"><div className="side-brain"><NeuralBrain /></div><div className="wrap"><h1>Page not found</h1><p>The address may be wrong or the page has moved.</p><Link href="/" className="btn">Go to home</Link></div></section>;
}
