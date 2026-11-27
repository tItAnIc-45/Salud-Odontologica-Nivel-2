import { Link } from "react-router-dom";
import React from "react";
import { Facebook, Instagram } from "lucide-react";
import Brand from "@/components/layout/Brand.jsx";
import { useLanding } from "@/features/landing/useLanding.js";

export default function SiteFooter() {
  const { g } = useLanding();
  return (
    <footer className="footer">
      <div className="container footer-main">
        <Brand light />
        <p>{g.footerText}</p>
        {(g.instagram || g.facebook) && (
          <div className="socials">
            {g.instagram && <a href={g.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>}
            {g.facebook && <a href={g.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>}
          </div>
        )}
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {g.name}.</span><Link to="/">Volver arriba ↑</Link></div>
    </footer>
  );
}
