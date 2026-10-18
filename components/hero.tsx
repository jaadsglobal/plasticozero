import Image from 'next/image';
import { ArrowDown, Waves, Fingerprint, Users } from 'lucide-react';
import { Button, Eyebrow } from './ui';
import { HERO_STYLE, type HeroStyle } from '@/lib/hero';

export function Hero({ variant = HERO_STYLE }: { variant?: HeroStyle }) {
  const trial = variant === 'csr26';
  return (
      <section className={`hero ${trial ? 'hero-csr26' : ''}`} id="inicio" aria-labelledby="hero-title">
        <div className="hero-photo"><Image src={trial ? '/images/hero-csr26-trial.webp' : '/images/waves.webp'} alt={trial ? 'Escena conceptual de un barco en el mar y residuos plásticos en una costa' : 'Olas del océano y espuma sobre el agua azul'} fill priority sizes="100vw" quality={85} /></div>
        <div className="hero-shade" />
        <div className="container hero-content">
          <Eyebrow light>Sostenibilidad · Innovación · Recuperación de plástico</Eyebrow>
          <h1 id="hero-title"><span className="hero-title-present">El plástico que<br />recuperamos.</span><span className="hero-title-future">El futuro que<br />construimos.</span></h1>
          <div className="hero-heading-rule" aria-hidden="true"><span /></div>
          <p className="hero-lead">Una nueva mirada al plástico.<br />Una oportunidad para actuar con criterio.</p>
          <p className="hero-description">Conoce las soluciones de recuperación de plástico y los créditos ambientales CSR26 del ecosistema de Corsair Group. Evalúa su posible aplicación en tu organización junto a Núria Gelabert.</p>
          <div className="hero-actions"><Button>Solicitar asesoramiento</Button><a className="hero-secondary" href="#proyecto" data-cta="Conocer el proyecto">Conocer el proyecto <ArrowDown size={17} /></a></div>
          <p className="hero-small"><span className="tiny-dot" /> Atención personalizada para empresas, fundaciones y organizaciones.</p>
        </div>
        {trial && <><div className="hero-roadmap"><p>DE LA INTENCIÓN A LA ACCIÓN AMBIENTAL</p><div className="hero-roadmap-items">{[{icon: Waves, label: 'Recuperación de plástico'}, {icon: Fingerprint, label: 'Trazabilidad ambiental'}, {icon: Users, label: 'Visión empresarial'}].map(item => <div className="hero-roadmap-item" key={item.label}><span className="hero-roadmap-symbol"><item.icon size={27} strokeWidth={1.3} aria-hidden="true" /></span><span>{item.label}</span></div>)}</div></div><span className="hero-image-caption">Imagen conceptual</span></>}
        <div className="hero-note"><span className="hero-note-symbol"><Waves size={25} strokeWidth={1.2} /></span><div>Un cambio de perspectiva.<br /><strong>Un futuro con menos plástico.</strong></div></div>
        <div className="hero-bottom container"><span>RECUPERAR. COMPRENDER. AVANZAR.</span><a href="#desafio" aria-label="Descubre el desafío del plástico">DESLIZA PARA DESCUBRIR <ArrowDown size={16} /></a></div>
      </section>
  );
}
