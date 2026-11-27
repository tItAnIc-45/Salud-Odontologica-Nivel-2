import { Link } from "react-router-dom";
import React from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useLanding } from "@/features/landing/useLanding.js";

export default function Team() {
  const { c } = useLanding();
  if (!c.team.visible) return null;
  return (
    <section className="team section" id="equipo">
      <div className="container team-grid">
        <div className="team-copy">
          <div className="eyebrow dark"><span></span> {c.team.eyebrow}</div>
          <h2>{c.team.title}</h2>
          <p>{c.team.text}</p>
          <ul className="check-list">
            {[c.team.check1, c.team.check2, c.team.check3].filter(Boolean).map((t) => <li key={t}><CheckCircle2 /> {t}</li>)}
          </ul>
          {c.contact.visible && <Link className="under-link" to="/contacto">{c.team.linkText} <ArrowUpRight size={17} /></Link>}
        </div>
        <div className="team-photo"><img src={c.team.image} alt="Profesionales de la clínica" /><div className="team-stamp"><span>TP</span><small>SONRÍE CON<br />CONFIANZA</small></div></div>
      </div>
    </section>
  );
}
