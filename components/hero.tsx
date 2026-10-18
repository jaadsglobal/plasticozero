import Image from 'next/image';
import { ArrowDown, Waves, Fingerprint, Users } from 'lucide-react';
import { Button, Eyebrow } from './ui';
import { HERO_STYLE, type HeroStyle } from '@/lib/hero';

export function Hero({ variant = HERO_STYLE }: { variant?: HeroStyle }) {
  const trial = variant === 'csr26';
  return (
      <section className={`hero hero-optimized ${trial ? 'hero-csr26' : ''}`} id="inicio" aria-labelledby="hero-title">
        <div className="hero-photo"><Image src={trial ? '/images/hero-csr26-trial.webp' : '/images/waves.webp'} alt={trial ? 'Escena conceptual de un barco en el mar y residuos plásticos en una costa' : 'Olas del océano y espuma sobre el agua azul'} fill priority sizes="100vw" quality={85} /></div>
        <div className="hero-shade" />
        <div className="container hero-content">
          <Eyebrow light>Corsair Group · Recuperación de plástico · CSR26</Eyebrow>
          <h1 id="hero-title">Descubre cómo tu empresa puede participar en <span className="hero-value-accent">iniciativas de recuperación de plástico.</span></h1>
          <div className="hero-heading-rule" aria-hidden="true"><span /></div>
          <p className="hero-lead">Conoce cómo Corsair Group aborda la recuperación y transformación de residuos plásticos y descubre qué son los créditos CSR26.</p>
          <p className="hero-description">Núria Gelabert te ayuda a comprender el proyecto, resolver tus dudas y evaluar su posible aplicación en tu organización.</p>
          <div className="hero-actions"><Button>Hablar con Núria</Button><a className="hero-secondary" href="#proyecto" data-cta="Conocer el proyecto">Conocer el proyecto <ArrowDown size={17} /></a></div>
          <p className="hero-small"><span className="tiny-dot" /> Información personalizada para empresas, organizaciones y profesionales.</p>
        </div>
        {trial && <><div className="hero-roadmap"><p>DE LA INTENCIÓN A LA ACCIÓN AMBIENTAL</p><div className="hero-roadmap-items">{[{icon: Waves, label: 'Recuperación de plástico'}, {icon: Fingerprint, label: 'Trazabilidad ambiental'}, {icon: Users, label: 'Visión empresarial'}].map(item => <div className="hero-roadmap-item" key={item.label}><span className="hero-roadmap-symbol"><item.icon size={27} strokeWidth={1.3} aria-hidden="true" /></span><span>{item.label}</span></div>)}</div></div><span className="hero-image-caption">Imagen conceptual</span></>}
        <div className="hero-note"><span className="hero-note-symbol"><Waves size={25} strokeWidth={1.2} /></span><div>Núria Gelabert<br /><strong>Senior Coordinator | Corsair Group</strong></div></div>
        <div className="hero-bottom container"><span>RECUPERACIÓN DE PLÁSTICO · INFORMACIÓN PARA EMPRESAS</span><a href="#proyecto" aria-label="Conoce qué es Corsair Group">CONOCE CORSAIR GROUP <ArrowDown size={16} /></a></div>
      </section>
  );
}
