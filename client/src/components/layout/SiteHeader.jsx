import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, LayoutDashboard, Menu, X } from "lucide-react";
import Brand from "@/components/layout/Brand.jsx";
import { useLanding } from "@/features/landing/useLanding.js";

const LINKS = [
  { to: "/", label: "Inicio", end: true },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/tratamientos", label: "Tratamientos" },
  { to: "/equipo", label: "Equipo" },
  { to: "/blog", label: "Blog" },
  { to: "/contacto", label: "Contacto" }
];

export default function SiteHeader() {
  const { isAdmin, ctaTo, ctaLabel } = useLanding();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setMenuOpen(false), [pathname]);
  return (
    <header className="header">
      <div className="container nav-wrap">
        <Brand />
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {LINKS.map((l) => <NavLink key={l.to} to={l.to} end={l.end}>{l.label}</NavLink>)}
          {isAdmin && <Link to="/admin"><LayoutDashboard size={14} style={{ verticalAlign: "-2px" }} /> Panel</Link>}
          <Link className="nav-cta" to={ctaTo}>{ctaLabel} <ArrowUpRight size={17} /></Link>
        </nav>
      </div>
    </header>
  );
}
