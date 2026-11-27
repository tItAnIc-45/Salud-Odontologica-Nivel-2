import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { iconFor } from "@/lib/icons.js";
import { useLanding } from "@/features/landing/useLanding.js";

export default function Services({ limit }) {
  const { c, services, ctaTo } = useLanding();
  if (!c.servicesHead.visible) return null;
  const list = limit ? services.slice(0, limit) : services;
  return (
    <section className="services section" id="servicios">
      <div className="container">
        <div className="section-heading">
          <div><div className="eyebrow dark"><span></span> {c.servicesHead.eyebrow}</div><h2>{c.servicesHead.title}</h2></div>
          <p>{c.servicesHead.text}</p>
        </div>
        <div className="service-grid">
          {list.map((s, i) => { const Icon = iconFor(s.icon); return (
            <article className="service-card" key={s.id}>
              <img className="service-art" src={`/img/art/${String(s.icon).toLowerCase()}.svg`} alt="" loading="lazy" />
              <div className="service-top"><span>{String(i + 1).padStart(2, "0")}</span><Icon size={25} /></div>
              <h3>{s.title}</h3><p>{s.text}</p>
              <Link to={ctaTo} aria-label={`Consultar por ${s.title}`}>Consultar tratamiento <ArrowUpRight size={16} /></Link>
            </article>
          ); })}
        </div>
      </div>
    </section>
  );
}
