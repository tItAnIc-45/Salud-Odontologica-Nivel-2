import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useLanding } from "@/features/landing/useLanding.js";

export default function Hero() {
  const { c, g, ctaTo } = useLanding();
  return (
    <section className="hero" id="inicio">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span></span> {c.hero.eyebrow}</div>
          <h1>{c.hero.title} <em>{c.hero.titleEm}</em></h1>
          <p>{c.hero.text}</p>
          <div className="hero-actions">
            <Link className="btn btn-lime" to={ctaTo}>{c.hero.buttonText} <ArrowUpRight size={18} /></Link>
            {c.servicesHead.visible && <Link className="text-link" to="/tratamientos">{c.hero.linkText} <ArrowUpRight size={16} /></Link>}
          </div>
          <div className="hero-proof">
            <div className="proof-avatars"><span>TP</span><span>+</span><span>☺</span></div>
            <div><strong>{c.hero.proofTitle}</strong><small>{c.hero.proofText}</small></div>
          </div>
        </div>
        <div className="hero-visual">
          <img src={c.hero.image} alt="Atención odontológica profesional" />
          <div className="hero-note"><span className="note-icon"><Sparkles size={18} /></span><div><strong>{c.hero.noteTitle}</strong><small>{c.hero.noteText}</small></div></div>
          <span className="vertical-label">{g.name.toUpperCase()}</span>
        </div>
      </div>
      <div className="hero-bottom container">
        <span>{c.hero.bandLeft}</span><span className="line"></span><span>{c.hero.bandRight}</span>
      </div>
    </section>
  );
}
