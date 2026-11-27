import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, UserPlus, MousePointerClick, BadgeCheck } from "lucide-react";
import { useLanding } from "@/features/landing/useLanding.js";

export default function Booking() {
  const { c, user, ctaTo } = useLanding();
  if (!c.appointment.visible) return null;
  return (
    <section className="appointment section" id="cita">
      <div className="container appointment-grid">
        <div className="appointment-copy">
          <div className="eyebrow light"><span></span> {c.appointment.eyebrow}</div>
          <h2>{c.appointment.title}</h2>
          <p>{c.appointment.text}</p>
          <Link className="btn btn-lime" to={user ? "/portal" : "/acceso"}>{user ? "Ir a mi portal" : "Registrarme"} <ArrowUpRight size={18} /></Link>
          {!user && <p className="have-account">¿Ya tienes cuenta? <Link to="/acceso?modo=ingreso">Ingresa aquí</Link></p>}
        </div>
        <ol className="how-steps">
          <li><span><UserPlus size={20} /></span><div><strong>{c.appointment.s1Title}</strong><small>{c.appointment.s1Text}</small></div></li>
          <li><span><MousePointerClick size={20} /></span><div><strong>{c.appointment.s2Title}</strong><small>{c.appointment.s2Text}</small></div></li>
          <li><span><BadgeCheck size={20} /></span><div><strong>{c.appointment.s3Title}</strong><small>{c.appointment.s3Text}</small></div></li>
        </ol>
      </div>
    </section>
  );
}
