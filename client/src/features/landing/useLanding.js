import { useSite } from "@/context/SiteContext.jsx";
import { useAuth } from "@/context/AuthContext.jsx";

// Datos que casi todas las secciones de la página de inicio necesitan.
export function useLanding() {
  const { content: c, services } = useSite();
  const { user } = useAuth();
  const g = c.general;
  return {
    c, g, services, user,
    tel: g.phone.replace(/\s/g, ""),
    isAdmin: user?.role === "admin",
    ctaTo: user ? "/portal" : "/cita",
    ctaLabel: user ? "Mi portal" : "Reservar cita",
    waLink: g.whatsapp ? `https://wa.me/${g.whatsapp}?text=${encodeURIComponent(`Hola, quisiera información sobre una cita en ${g.name}.`)}` : "",
    mapQ: encodeURIComponent(g.address ? `${g.address}, ${g.city}` : g.mapQuery)
  };
}
