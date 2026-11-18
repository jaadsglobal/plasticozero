'use client';
import { LanguageSelector } from './language-selector';
import { useI18n } from '@/components/i18n-provider';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { nav, narrativeNav, site } from '@/lib/site';
import { track } from '@/lib/analytics';

export function Navigation({ narrative = false }: { narrative?: boolean }) {
  const items = narrative ? narrativeNav : nav;
  const { t, path } = useI18n();
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const hero = document.getElementById('inicio');
    const heroObserver = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { threshold: 0 });
    if (hero) heroObserver.observe(hero);
    const clicks = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLElement>('[data-cta]');
      if (link) track('cta_click', { label: link.dataset.cta || '', location: link.closest('section')?.id || 'navigation' });
    };
    document.addEventListener('click', clicks);
    return () => { heroObserver.disconnect(); document.removeEventListener('click', clicks); };
  }, []);
  return <>
    <a href="#contenido" className="skip-link">{t("Ir al contenido")}</a>
    <header className={`header ${pastHero ? 'header-scrolled' : ''}`}>
      <div className="header-inner">
        <Link href={path("/#inicio")} className="brand" aria-label={t("Núria Gelabert, inicio")}><span>{t("NÚRIA GELABERT")}<span className="brand-dot">.</span></span><small>{t("SENIOR COORDINATOR · CORSAIR GROUP")}</small></Link>
        <nav className="desktop-nav" aria-label={t("Navegación principal")}>{items.map(([title, href]) => <a key={href} href={href}>{t(title)}</a>)}</nav>
        <a className="header-cta" href={site.bookingUrl} data-cta={t(narrative ? "Contacto" : "Reserva 15 minutos")} aria-label={t(narrative ? "Contacto" : "Reserva 15 minutos")}>{t(narrative ? "Contacto" : "Reserva 15 min")} <ArrowUpRight size={16} /></a>
        <LanguageSelector /><button className="menu-toggle" ref={toggle} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t("Cerrar menú") : t("Abrir menú")} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav id="mobile-menu" className="mobile-menu" aria-label={t("Navegación móvil")} onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); } }}>{items.map(([title, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{t(title)}<ArrowUpRight size={18} /></a>)}</nav>}
    </header>
  </>;
}
