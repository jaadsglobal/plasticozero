import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Footer } from './footer';
import type { ReactNode } from 'react';
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return <><header className="legal-header"><div className="container"><Link href="/" className="brand"><span>NÚRIA GELABERT<span className="brand-dot">.</span></span><small>SENIOR COORDINATOR · CORSAIR GROUP</small></Link><Link href="/" className="legal-back"><ArrowLeft size={14} className="inline" /> Volver a la web</Link></div></header><main className="container legal-main"><p className="eyebrow">Información y transparencia</p><h1>{title}</h1><p className="legal-draft"><strong>Documento provisional para revisión.</strong> Pendiente de completar con los datos reales del responsable y de revisar antes de activar la captación de contactos o abrir el sitio al público.</p>{children}</main><Footer /></>;
}
