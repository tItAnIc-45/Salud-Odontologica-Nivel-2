import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useSite } from "@/context/SiteContext.jsx";
import PageHero from "@/components/PageHero.jsx";
import CtaBand from "@/components/CtaBand.jsx";
import PromoModal from "@/features/landing/PromoModal.jsx";
import Hero from "@/features/landing/sections/Hero.jsx";
import About from "@/features/landing/sections/About.jsx";
import Services from "@/features/landing/sections/Services.jsx";
import Feature from "@/features/landing/sections/Feature.jsx";
import Team from "@/features/landing/sections/Team.jsx";
import Booking from "@/features/landing/sections/Booking.jsx";
import Contact from "@/features/landing/sections/Contact.jsx";
import Process from "@/features/landing/sections/Process.jsx";
import Faq from "@/features/landing/sections/Faq.jsx";
import BlogList from "@/features/blog/BlogList.jsx";

// Página 1: Inicio
export function Home() {
  const { content } = useSite();
  useEffect(() => { document.title = `${content.general.name} | ${content.hero.title} ${content.hero.titleEm}`; }, [content]);
  return (
    <>
      <PromoModal />
      <Hero />
      <About />
      <Services limit={3} />
      <div className="container more-link"><Link className="under-link" to="/tratamientos">Ver todos los tratamientos <ArrowUpRight size={17} /></Link></div>
      <Feature />
      <section className="section home-blog"><div className="container">
        <div className="section-heading"><div><div className="eyebrow dark"><span></span> BLOG</div><h2>Consejos para tu sonrisa.</h2></div><Link className="under-link" to="/blog">Ver todos los artículos <ArrowUpRight size={17} /></Link></div>
        <BlogList limit={3} filters={false} />
      </div></section>
      <CtaBand />
    </>
  );
}
// Página 2: Nosotros
export const Nosotros = () => (<><PageHero page="nosotros" /><About /><Process /><Feature /><CtaBand /></>);
// Página 3: Tratamientos
export const Tratamientos = () => (<><PageHero page="tratamientos" /><Services /><CtaBand /></>);
// Página 4: Equipo
export const Equipo = () => (<><PageHero page="equipo" /><Team /><CtaBand /></>);
// Página 5: Blog (el artículo individual está en features/blog/BlogPost.jsx)
export const Blog = () => (<><PageHero page="blog" /><section className="section blog-page"><div className="container"><BlogList /></div></section><CtaBand /></>);
// Página 6: Preguntas frecuentes
export const Preguntas = () => (<><PageHero page="preguntas" /><Faq /><CtaBand /></>);
// Página 7: Contacto
export const Contacto = () => (<><PageHero page="contacto" /><Contact /></>);
// Página 8: Reservar
export const Cita = () => (<><PageHero page="cita" /><Booking /></>);
