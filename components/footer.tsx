import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProfessionalLinks } from './professional-links';
export function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer-main"><div><Link className="footer-brand" href="/">NÚRIA GELABERT<span>.</span></Link><p>Senior Coordinator | Corsair Group</p><p className="footer-tagline">Calcula. Financia.<br />Certifica.</p></div><div className="footer-links"><a href="https://corsairgroup.com" target="_blank" rel="noopener noreferrer">Web oficial de Corsair Group <ArrowUpRight size={15} /></a><a href="/#nuria">Sobre Núria</a><a href="/#contacto">Contacto</a></div><div className="footer-links"><Link href="/aviso-legal/">Aviso legal</Link><Link href="/privacidad/">Política de privacidad</Link><Link href="/cookies/">Política de cookies</Link></div></div>
    <ProfessionalLinks />
    <p className="footer-disclaimer">Este sitio ofrece información general sobre actividades y soluciones ambientales. No constituye asesoramiento financiero ni una recomendación de inversión. Este sitio no es una web oficial de Corsair Group. La información ambiental debe contrastarse con la documentación oficial vigente.</p>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Núria Gelabert</span><span>Calcula. Financia. Certifica.</span><a href="/#inicio">Volver arriba ↑</a></div>
  </div></footer>;
}
