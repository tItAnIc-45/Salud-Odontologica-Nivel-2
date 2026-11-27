import React from "react";
import { useLanding } from "@/features/landing/useLanding.js";

export default function Process() {
  const { c } = useLanding(); const p = c.process;
  return (
    <section className="process section">
      <div className="container">
        <div className="section-heading"><div><div className="eyebrow dark"><span></span> {p.eyebrow}</div><h2>{p.title}</h2></div><p>{p.intro}</p></div>
        <ol className="steps-grid">
          {[1, 2, 3, 4].map((n) => <li key={n}><span>{n}</span><h3>{p[`s${n}Title`]}</h3><p>{p[`s${n}Text`]}</p></li>)}
        </ol>
      </div>
    </section>
  );
}
