import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLanding } from "@/features/landing/useLanding.js";

export default function Feature() {
  const { c, ctaTo } = useLanding();
  if (!c.feature.visible) return null;
  return (
    <section className="feature-band">
      <div className="container feature-grid">
        <div className="feature-copy">
          <div className="eyebrow light"><span></span> {c.feature.eyebrow}</div>
          <h2>{c.feature.title}</h2>
          <p>{c.feature.text}</p>
          <Link className="btn btn-lime" to={ctaTo}>{c.feature.buttonText} <ArrowUpRight size={18} /></Link>
        </div>
        <div className="feature-photo"><img src={c.feature.image} alt="Paciente recibiendo atención dental" /></div>
      </div>
    </section>
  );
}
