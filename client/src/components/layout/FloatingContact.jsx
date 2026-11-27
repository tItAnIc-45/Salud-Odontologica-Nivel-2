import React from "react";
import { Link } from "react-router-dom";
import { CalendarDays, MessageCircle } from "lucide-react";
import { useLanding } from "@/features/landing/useLanding.js";

// Botón flotante: WhatsApp si está configurado; si no, lleva a reservar.
export default function FloatingContact() {
  const { waLink, ctaTo } = useLanding();
  return waLink
    ? <a className="floating-contact" href={waLink} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp"><MessageCircle size={22} /></a>
    : <Link className="floating-contact" to={ctaTo} aria-label="Reservar una cita"><CalendarDays size={21} /></Link>;
}
