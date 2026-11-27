import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Users, CalendarCheck, FileText, Clock, Stethoscope } from "lucide-react";
import { api } from "@/lib/api.js";
import { fmtHour } from "@/lib/dates.js";
import { PageHead } from "@/features/admin/ui.jsx";

export default function Dashboard() {
  const [s, setS] = useState(null);
  useEffect(() => { api.admin.stats().then(setS).catch(() => setS({ patients: 0, today: 0, upcoming: 0, todayList: [] })); }, []);

  return (
    <div className="admin-page">
      <PageHead title="Resumen">Lo más importante de tu clínica de un vistazo.</PageHead>
      <div className="stat-grid">
        <div className="stat"><CalendarCheck /><strong>{s?.today ?? "–"}</strong><span>Citas hoy</span></div>
        <div className="stat"><CalendarDays /><strong>{s?.upcoming ?? "–"}</strong><span>Citas pendientes</span></div>
        <div className="stat"><Users /><strong>{s?.patients ?? "–"}</strong><span>Pacientes registrados</span></div>
      </div>

      <div className="admin-cols">
        <section className="panel">
          <h2>Citas de hoy</h2>
          {s?.todayList?.length ? (
            <ul className="list">{s.todayList.map((a) => (
              <li key={a.id}><div><strong>{fmtHour(a.slot)} · {a.full_name}</strong><small>{a.service} · {a.phone}</small></div></li>
            ))}</ul>
          ) : <p className="empty">No hay citas para hoy.</p>}
        </section>
        <section className="panel">
          <h2>¿Qué quieres hacer?</h2>
          <div className="quick">
            <Link to="/admin/contenido"><FileText size={18} /> Cambiar textos e imágenes de la página</Link>
            <Link to="/admin/tratamientos"><Stethoscope size={18} /> Editar los tratamientos</Link>
            <Link to="/admin/horarios"><Clock size={18} /> Cambiar horarios o bloquear un día</Link>
            <Link to="/admin/pacientes"><Users size={18} /> Registrar un tratamiento en un historial</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
