"use client";
import Link from "next/link";
import { useRef } from "react";
import NeuralBrain from "./NeuralBrain";

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>We turn <span className="grad">ideas</span> into working software</h1>
        <p>Your software partner from the first sketch through launch and the years after it.</p>
        <div className="actions">
          <Link href="/contact" className="btn">Start your project</Link>
          <Link href="/work" className="btn btn-outline">See our work</Link>
        </div>
      </div>
      <div className="hero-stage" ref={stage}>
        <NeuralBrain interactive />
        <button className="fire" onClick={() => stage.current?.querySelector(".brain")?.dispatchEvent(new Event("fire"))}>Send a signal</button>
        <p className="hint">Click a point to fire it. Drag to rotate.</p>
      </div>
      <a href="#services" className="scroll">Scroll to explore</a>
    </section>
  );
}
