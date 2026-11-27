import { Link } from "react-router-dom";
import React from "react";
import { ArrowUpRight, ShieldCheck, HeartPulse, Sparkles } from "lucide-react";
import { useLanding } from "@/features/landing/useLanding.js";

export default function About() {
  const { c } = useLanding();
  if (!c.intro.visible) return null;
  return (
    <section className="intro section" id="nosotros">
      <div className="container intro-grid">
        <div className="intro-image"><img src={c.intro.image} alt="Nuestra clínica" /><div className="image-caption">{c.intro.caption}</div></div>
        <div className="intro-copy">
          <div className="eyebrow dark"><span></span> {c.intro.eyebrow}</div>
          <h2>{c.intro.title}</h2>
          <p className="lead">{c.intro.lead}</p>
          <p>{c.intro.text}</p>
          {c.team.visible && <Link className="under-link" to="/equipo">{c.intro.linkText} <ArrowUpRight size={17} /></Link>}
          <div className="values">
            <div><ShieldCheck /><strong>{c.intro.v1Title}</strong><small>{c.intro.v1Text}</small></div>
            <div><HeartPulse /><strong>{c.intro.v2Title}</strong><small>{c.intro.v2Text}</small></div>
            <div><Sparkles /><strong>{c.intro.v3Title}</strong><small>{c.intro.v3Text}</small></div>
          </div>
        </div>
      </div>
    </section>
  );
}
