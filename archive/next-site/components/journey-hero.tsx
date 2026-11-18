'use client';
import { useI18n } from '@/components/i18n-provider';
import Image from 'next/image';
import { ArrowDown, Waves, Fingerprint, Users } from 'lucide-react';
import { Button, Eyebrow } from './ui';
import { HERO_STYLE, type HeroStyle } from '@/lib/hero';

export function JourneyHero({ variant = HERO_STYLE }: { variant?: HeroStyle }) {
  const { t, path } = useI18n();
  const trial = variant === 'csr26';
  return (
      <section className={`hero hero-optimized ${trial ? 'hero-csr26' : ''}`} id="inicio" aria-labelledby="hero-title">
        <div className="hero-photo"><Image src={trial ? '/images/hero-csr26-trial.webp' : '/images/waves.webp'} alt={trial ? t("Escena conceptual de un barco en el mar y residuos plásticos en una costa") : t("Olas del océano y espuma sobre el agua azul")} fill preload unoptimized={trial} sizes="100vw" quality={85} /></div>
        <div className="hero-shade" />
        <div className="container hero-content">
          <Eyebrow light>{t("EL CAMINO PARA LAS PERSONAS")}</Eyebrow>
          <h1 id="hero-title">{t("Del carbono al plástico.")} <span className="hero-value-accent">{t("Empezamos aquí.")}</span></h1>
          <div className="hero-heading-rule" aria-hidden="true"><span /></div>
          <p className="hero-lead">{t("Antes de tomar una decisión, hay una historia que merece la pena conocer.")}</p>
          <p className="hero-description">{t("¿Cómo nace un crédito ambiental? ¿Por qué puede tener valor? ¿Y qué significa participar en el programa CSR?")}</p>
          <div className="hero-actions"><Button className="cta-pulse" href="#proyecto">{t("Descubramos la historia ↓")}</Button></div>
        </div>
        {trial && <><div className="hero-roadmap"><p>{t("DE LA INTENCIÓN A LA ACCIÓN AMBIENTAL")}</p><div className="hero-roadmap-items">{[{icon: Waves, label: t("Retirada de plástico")}, {icon: Fingerprint, label: t("Reciclaje industrial")}, {icon: Users, label: t("Certificado auditado")}].map(item => <div className="hero-roadmap-item" key={item.label}><span className="hero-roadmap-symbol"><item.icon size={27} strokeWidth={1.3} aria-hidden="true" /></span><span>{item.label}</span></div>)}</div></div><span className="hero-image-caption">{t("Imagen conceptual")}</span></>}
        <div className="hero-note"><span className="hero-note-symbol"><Waves size={25} strokeWidth={1.2} /></span><div>{t("Núria Gelabert")}<br /><strong>{t("Senior Coordinator | Corsair Group")}</strong></div></div>
        <div className="hero-bottom container"><span>Núria Gelabert</span><a href="#proyecto" aria-label={t("Descubramos la historia ↓")}>{t("Descubramos la historia ↓")} <ArrowDown size={16} /></a></div>
      </section>
  );
}
