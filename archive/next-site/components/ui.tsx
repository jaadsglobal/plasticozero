'use client';
import { useI18n } from '@/components/i18n-provider';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { site } from '@/lib/site';

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span aria-hidden="true" />{children}</p>;
}
export function Button({ children, href = site.bookingUrl, secondary = false, className = '' }: { children: ReactNode; href?: string; secondary?: boolean; className?: string }) {
  return <a href={href} className={`button ${secondary ? 'button-secondary' : 'button-primary'} ${className}`} data-cta={String(children)}>{children}<ArrowUpRight size={18} aria-hidden="true" /></a>;
}
export function SectionHead({ number, label, children, description }: { number: string; label: string; children: ReactNode; description?: string }) {
  return <div className="section-head"><div><Eyebrow>{number} / {label}</Eyebrow><h2>{children}</h2></div>{description && <p className="section-description">{description}</p>}</div>;
}
