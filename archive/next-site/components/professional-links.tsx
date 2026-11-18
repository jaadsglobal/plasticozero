'use client';
import { useI18n } from '@/components/i18n-provider';
import Image from 'next/image';
import { ArrowUpRight, Mail, CalendarDays } from 'lucide-react';
import { site } from '@/lib/site';
import { track } from '@/lib/analytics';
export function ProfessionalLinks() {
  const { t, path } = useI18n();
  return <div className="professional-links">
    {site.linkedin ? <a href={site.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => track('click_linkedin')}><Image src="/images/linkedin-original.png" alt="" width={26} height={22} unoptimized />{t("Ver perfil de LinkedIn")}<ArrowUpRight size={15} /></a> : <span className="pending-link"><Image src="/images/linkedin-original.png" alt="" width={26} height={22} unoptimized />{t("LinkedIn · enlace pendiente")}</span>}
    {site.email && <a href={`mailto:${site.email}`} onClick={() => track('click_email')}><Mail size={16} />{site.email}</a>}
    {site.calendar && <a href={site.calendar} target="_blank" rel="noopener noreferrer" onClick={() => track('click_calendar')}><CalendarDays size={16} />{t("Reserva 15 minutos")}</a>}
  </div>;
}
