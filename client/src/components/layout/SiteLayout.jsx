import React from "react";
import { Outlet } from "react-router-dom";
import Topbar from "@/components/layout/Topbar.jsx";
import SiteHeader from "@/components/layout/SiteHeader.jsx";
import SiteFooter from "@/components/layout/SiteFooter.jsx";
import FloatingContact from "@/components/layout/FloatingContact.jsx";

// Marco común de todas las páginas públicas.
export default function SiteLayout() {
  return (
    <div className="site-shell">
      <Topbar />
      <SiteHeader />
      <main><Outlet /></main>
      <SiteFooter />
      <FloatingContact />
    </div>
  );
}
