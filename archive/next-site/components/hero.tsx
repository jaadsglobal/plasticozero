'use client';
import { useI18n } from '@/components/i18n-provider';
import Image from 'next/image';
import { ArrowDown, Waves, Fingerprint, Users } from 'lucide-react';
import { Button, Eyebrow } from './ui';
import { HERO_STYLE, type HeroStyle } from '@/lib/hero';

export function Hero({ variant = HERO_STYLE }: { variant?: HeroStyle }) {
  const { t } = useI18n();
  const trial = variant === 'csr26';
  return (
      <section className={`hero hero-optimized ${trial ? 'hero-csr26' : ''}`} id="inicio" aria-labelledby="hero-title">
        <div className="hero-photo"><Image src={trial ? '/images/hero-csr26-trial.webp' : '/images/waves.webp'} alt={trial ? t("Escena conceptual de un barco en el mar y residuos plásticos en una costa") : t("Olas del océano y espuma sobre el agua azul")} fill preload unoptimized={trial} sizes="100vw" quality={85} /></div>
        <div className="hero-shade" />
        <div className="container hero-content">
          <Eyebrow light>{t("Empresas · Fundaciones · Asociaciones · Despachos")}</Eyebrow>
          <h1 id="hero-title">{t("Financia el reciclaje del plástico de tu organización.")} <span className="hero-value-accent">{t("Con certificado auditado.")}</span></h1>
          <div className="hero-heading-rule" aria-hidden="true"><span /></div>
          <p className="hero-lead">{t("Un dato concreto y verificable para tu información de sostenibilidad.")}</p>
          <p className="hero-description">{t("Calculamos cuántos kilos de plástico mueve tu organización y te explico cómo financiar su retirada y reciclaje con los créditos CSR26 de Corsair Group, con certificado auditado por un tercero independiente.")}</p>
          <div className="hero-actions"><Button className="cta-pulse">{t("Reserva 15 minutos")}</Button><a className="hero-secondary" href="#como-funciona" data-cta={t("Cómo funciona")}>{t("Cómo funciona")} <ArrowDown size={17} /></a></div>
          <p className="hero-small"><span className="tiny-dot" /> {t("Llamada sin compromiso para empresas, entidades y despachos profesionales.")}</p>
        </div>
        {trial && <><div className="hero-roadmap"><p>{t("DE LA INTENCIÓN A LA ACCIÓN AMBIENTAL")}</p><div className="hero-roadmap-items">{[{icon: Waves, label: t("Retirada de plástico")}, {icon: Fingerprint, label: t("Reciclaje industrial")}, {icon: Users, label: t("Certificado auditado")}].map(item => <div className="hero-roadmap-item" key={item.label}><span className="hero-roadmap-symbol"><item.icon size={27} strokeWidth={1.3} aria-hidden="true" /></span><span>{item.label}</span></div>)}</div></div><span className="hero-image-caption">{t("Imagen conceptual")}</span></>}
        <div className="hero-note"><span className="hero-note-symbol"><Waves size={25} strokeWidth={1.2} /></span><div>{t("Núria Gelabert")}<br /><strong>{t("Senior Coordinator | Corsair Group")}</strong></div></div>
        <div className="hero-bottom container"><span>{t("Calcula. Financia. Certifica.")}</span><a href="#proyecto" aria-label={t("Quién recicla")}>{t("QUIÉN RECICLA")} <ArrowDown size={16} /></a></div>
      </section>
  );
}
