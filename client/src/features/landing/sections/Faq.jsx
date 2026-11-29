import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLanding } from "@/features/landing/useLanding.js";

export default function Faq() {
  const { c } = useLanding(); const f = c.faq;
  if (!f.visible) return null;
  const items = [1, 2, 3, 4, 5, 6].filter((n) => f[`q${n}`]);
  return (
    <section className="faq section">
      <div className="container faq-list">
        {items.map((n) => <details key={n}><summary>{f[`q${n}`]}</summary><p>{f[`a${n}`]}</p></details>)}
        <div className="faq-close">
          <p>¿No encuentras tu duda?</p>
          <Link className="under-link" to="/contacto">Escríbenos y te respondemos <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
