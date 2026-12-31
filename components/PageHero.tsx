import NeuralBrain from "./NeuralBrain";
export default function PageHero({ title, lead }: { title: string; lead: string }) {
  return <section className="page-hero"><div className="side-brain"><NeuralBrain /></div><div className="wrap"><h1>{title}</h1><p>{lead}</p></div></section>;
}
