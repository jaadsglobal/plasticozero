'use client';
import Image from 'next/image';
import { ArrowUpRight, Mail, CalendarDays } from 'lucide-react';
import { site } from '@/lib/site';
import { track } from '@/lib/analytics';
export function ProfessionalLinks() {
  return <div className="professional-links">
    {site.linkedin ? <a href={site.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => track('click_linkedin')}><Image src="/images/linkedin-original.png" alt="" width={26} height={22} unoptimized />Ver perfil de LinkedIn<ArrowUpRight size={15} /></a> : <span className="pending-link"><Image src="/images/linkedin-original.png" alt="" width={26} height={22} unoptimized />LinkedIn · enlace pendiente</span>}
    {site.email && <a href={`mailto:${site.email}`} onClick={() => track('click_email')}><Mail size={16} />{site.email}</a>}
    {site.calendar && <a href={site.calendar} target="_blank" rel="noopener noreferrer" onClick={() => track('click_calendar')}><CalendarDays size={16} />Reserva 15 minutos</a>}
  </div>;
}
