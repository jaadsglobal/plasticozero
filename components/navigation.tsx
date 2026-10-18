'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { nav, site } from '@/lib/site';
import { track } from '@/lib/analytics';

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const hero = document.getElementById('inicio');
    const contact = document.getElementById('contacto');
    const heroObserver = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { threshold: 0 });
    const contactObserver = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting), { threshold: 0 });
    if (hero) heroObserver.observe(hero);
    if (contact) contactObserver.observe(contact);
    const clicks = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLElement>('[data-cta]');
      if (link) track('cta_click', { label: link.dataset.cta || '', location: link.closest('section')?.id || 'navigation' });
    };
    document.addEventListener('click', clicks);
    return () => { heroObserver.disconnect(); contactObserver.disconnect(); document.removeEventListener('click', clicks); };
  }, []);
  return <>
    <a href="#contenido" className="skip-link">Saltar al contenido</a>
    <header className={`header ${pastHero ? 'header-scrolled' : ''}`}>
      <div className="header-inner">
        <Link href="/#inicio" className="brand" aria-label="Núria Gelabert, inicio"><span>NÚRIA GELABERT<span className="brand-dot">.</span></span><small>SENIOR COORDINATOR · CORSAIR GROUP</small></Link>
        <nav className="desktop-nav" aria-label="Navegación principal">{nav.map(([title, href]) => <a key={href} href={href}>{title}</a>)}</nav>
        <a className="header-cta" href={site.bookingUrl} data-cta="Reserva 15 minutos" aria-label="Reserva 15 minutos">Reserva 15 min <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" ref={toggle} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav id="mobile-menu" className="mobile-menu" aria-label="Navegación móvil" onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); } }}>{nav.map(([title, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{title}<ArrowUpRight size={18} /></a>)}</nav>}
    </header>
    {pastHero && !atContact && <a href={site.bookingUrl} data-cta="Reserva 15 minutos" className="mobile-bottom-cta">Reserva 15 minutos <ArrowUpRight size={18} /></a>}
  </>;
}
