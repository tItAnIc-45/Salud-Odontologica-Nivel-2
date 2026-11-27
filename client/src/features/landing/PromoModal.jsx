import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";
import { useLanding } from "@/features/landing/useLanding.js";

// Ventana de promoción que se abre al entrar. Se edita en el panel, Contenido, Ventana de promoción.
export default function PromoModal() {
  const { c, g, ctaTo } = useLanding();
  // Se muestra una vez por visita, no en cada página.
  const seen = (() => { try { return sessionStorage.getItem("promo-visto") === "1"; } catch { return false; } })();
  const [open, setOpen] = useState(c.promo.visible && !seen);
  if (!open) return null;
  const setShowPromo = (v) => { setOpen(v); if (!v) { try { sessionStorage.setItem("promo-visto", "1"); } catch { /* sin almacenamiento */ } } };
  return (
      <div className="promo-overlay" onClick={() => setShowPromo(false)}>
        <div className="promo-modal" role="dialog" aria-modal="true" aria-label={`Promoción de ${g.name}`} onClick={(e) => e.stopPropagation()}>
          <button className="promo-close" onClick={() => setShowPromo(false)} aria-label="Cerrar promoción"><X size={22} /></button>
          <div className="promo-content">
            <img src={g.logo} alt={g.name} className="promo-logo" />
            <span className="promo-label">{c.promo.label}</span>
            <h2>{c.promo.title} <em>{c.promo.titleEm}</em></h2>
            <p>{c.promo.text}</p>
            <Link to={ctaTo} className="promo-button" onClick={() => setShowPromo(false)}>{c.promo.buttonText} <ArrowUpRight size={19} /></Link>
            <small>{c.promo.note}</small>
          </div>
          <div className="promo-visual">
            <img src={c.promo.image} alt="Paciente sonriendo" className="promo-patient" />
            {c.promo.bird && <img src={c.promo.bird} alt="" className="promo-bird" />}
          </div>
        </div>
      </div>
  );
}
