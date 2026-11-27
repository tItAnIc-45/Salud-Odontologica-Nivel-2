import { Link } from "react-router-dom";
import React from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { useLanding } from "@/features/landing/useLanding.js";

export default function Topbar() {
  const { g, tel } = useLanding();
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <span><MapPin size={14} /> {g.city}</span>
        <span><Clock size={14} /> {g.topbarText}</span>
        {g.phone ? <a href={`tel:${tel}`}><Phone size={14} /> {g.phone}</a> : <Link to="/contacto"><Phone size={14} /> Contáctanos</Link>}
      </div>
    </div>
  );
}
