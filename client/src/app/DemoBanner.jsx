import React from "react";
import { RotateCcw } from "lucide-react";
import { USE_BACKEND } from "@/lib/config.js";
import { resetDemo } from "@/lib/mockApi.js";

// Aviso discreto: en modo demostración los datos viven solo en el navegador de quien prueba la plantilla.
export default function DemoBanner() {
  if (USE_BACKEND) return null;
  const reset = () => { if (window.confirm("¿Borrar los datos de prueba y volver a empezar?")) { resetDemo(); window.location.assign("/"); } };
  return (
    <div className="demo-banner" role="note">
      <span>Modo demostración: lo que hagas se guarda solo en este navegador.</span>
      <button type="button" onClick={reset}><RotateCcw size={13} /> Reiniciar</button>
    </div>
  );
}
