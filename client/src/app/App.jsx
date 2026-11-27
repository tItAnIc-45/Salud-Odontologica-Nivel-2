import DemoBanner from "@/app/DemoBanner.jsx";
import SiteLayout from "@/components/layout/SiteLayout.jsx";
import BlogPost from "@/features/blog/BlogPost.jsx";
import BlogAdmin from "@/features/admin/Blog.jsx";
import { Home, Nosotros, Tratamientos, Equipo, Blog, Preguntas, Contacto, Cita } from "@/pages/pages.jsx";
import React, { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Auth from "@/features/auth/AuthPage.jsx";
import Portal from "@/features/portal/PortalPage.jsx";
import AdminLayout from "@/features/admin/AdminLayout.jsx";
import Dashboard from "@/features/admin/Dashboard.jsx";
import ContentEditor from "@/features/admin/ContentEditor.jsx";
import Services from "@/features/admin/Services.jsx";
import Appointments from "@/features/admin/Appointments.jsx";
import Patients from "@/features/admin/Patients.jsx";
import Schedule from "@/features/admin/Schedule.jsx";
import Account from "@/features/admin/Account.jsx";
import { RequireAuth, RequireAdmin } from "@/context/AuthContext.jsx";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <DemoBanner />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/tratamientos" element={<Tratamientos />} />
          <Route path="/equipo" element={<Equipo />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/preguntas" element={<Preguntas />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/cita" element={<Cita />} />
        </Route>
        <Route path="/acceso" element={<Auth />} />
        <Route path="/portal" element={<RequireAuth><Portal /></RequireAuth>} />
        <Route path="/admin" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
          <Route index element={<Dashboard />} />
          <Route path="contenido" element={<ContentEditor />} />
          <Route path="tratamientos" element={<Services />} />
          <Route path="blog" element={<BlogAdmin />} />
          <Route path="citas" element={<Appointments />} />
          <Route path="pacientes" element={<Patients />} />
          <Route path="horarios" element={<Schedule />} />
          <Route path="cuenta" element={<Account />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
