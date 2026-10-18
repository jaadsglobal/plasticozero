import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowUpRight, Waves, Fingerprint, Building2, Factory, Users, ScanLine, Recycle, FileCheck2, FileText, Info, MessageCircle } from 'lucide-react';
import { Navigation } from '@/components/navigation';
import { ContactForm } from '@/components/contact-form';
import { Footer } from '@/components/footer';
import { ProfessionalLinks } from '@/components/professional-links';
import { Button, Eyebrow, SectionHead } from '@/components/ui';
import { Hero } from '@/components/hero';
import { faqs, site } from '@/lib/site';
import { structuredData } from '@/lib/structured-data';

export const metadata: Metadata = { alternates: { canonical: '/', types: { 'text/markdown': '/index.md' } } };

const pillars = [
  { icon: Waves, title: 'Medir', text: 'Saber cuántos kilos de plástico mueve tu organización al año.' },
  { icon: Recycle, title: 'Actuar', text: 'Financiar la retirada y el reciclaje de esa cantidad.' },
  { icon: Fingerprint, title: 'Demostrar', text: 'Un certificado auditado que puedes incluir en tu información de sostenibilidad.' },
];
const credits = [
  { icon: Waves, title: '100 g por crédito', text: 'Cada crédito corresponde a 100 g de plástico retirado y reciclado.' },
  { icon: FileCheck2, title: '10 créditos por kilo', text: 'Diez créditos corresponden a un kilo de plástico retirado y reciclado.' },
  { icon: Building2, title: 'Registro a tu nombre', text: 'Asignar los créditos a nombre de tu organización evita que otra organización contabilice esa misma cantidad.' },
];
const steps = [
  { icon: Recycle, title: 'Calculamos tu huella', text: 'En una llamada de 15 minutos estimamos cuántos kilos de plástico mueve tu organización al año.' },
  { icon: Factory, title: 'Te preparo la propuesta', text: 'Con los kilos, los créditos CSR26 y el precio. Cada crédito corresponde a 100 g de plástico retirado y reciclado.' },
  { icon: ScanLine, title: 'Se retira y se recicla', text: 'Corsair Group retira y recicla esa cantidad de plástico, y los créditos se asignan a tu organización.' },
  { icon: FileCheck2, title: 'Recibes tu certificado', text: 'Con los kilos retirados y reciclados y la verificación independiente, para tu información de sostenibilidad.' },
];
const audiences = [
  { icon: Building2, title: 'Empresas', text: 'Producto envasado, hostelería, comercio electrónico, servicios y despachos profesionales: un dato verificable para clientes y memoria de sostenibilidad.' },
  { icon: Factory, title: 'Fundaciones', text: 'Un indicador concreto para memorias anuales, financiadores y patronato.' },
  { icon: ScanLine, title: 'Responsables ESG', text: 'Kilos certificados y documentación auditada para tu informe.' },
  { icon: Users, title: 'Asociaciones', text: 'Para eventos, campañas y actividades que generan plástico.' },
];
const documents = [
  { icon: Building2, title: 'Reciclaje industrial', text: 'Operaciones de reciclaje en Tailandia desde 2020, con sede en Bangkok.', href: 'https://corsairgroup.com/', label: 'Web institucional de Corsair Group' },
  { icon: FileText, title: 'Acuerdo con Shell', text: 'Acuerdo de suministro con Shell Chemicals Europe, anunciado en septiembre de 2024.', href: 'https://www.accessnewswire.com/newsroom/en/clean-technology/corsair-to-supply-shell-with-plastic-pyrolysis-oil-from-finland-913812', label: 'Nota de prensa del acuerdo con Shell' },
  { icon: FileCheck2, title: 'Certificación y auditoría', text: 'Certificación ISCC de trazabilidad. Verificación del programa CSR por Control Union.', href: '', label: '' },
];

export default function Home() {
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
    <Navigation />
    <main id="contenido">
      <Hero />

      <section id="proyecto" className="section project project-overview" aria-labelledby="project-title">
        <div className="container">
          <div className="project-layout">
            <div className="project-copy">
              <Eyebrow>01 / Quién recicla el plástico</Eyebrow>
              <h2 id="project-title">Corsair Group.<br />Reciclaje industrial de plástico<span className="accent">.</span></h2>
              <p>Corsair Group convierte <strong>residuos plásticos</strong> en <strong>aceite de pirólisis</strong>, una materia prima que la industria petroquímica usa para fabricar plástico nuevo.</p>
              <p>Reciclaje en Tailandia desde 2020, con sede en Bangkok. · <a href="https://www.accessnewswire.com/newsroom/en/clean-technology/corsair-to-supply-shell-with-plastic-pyrolysis-oil-from-finland-913812" target="_blank" rel="noopener noreferrer">Acuerdo de suministro con Shell Chemicals Europe (septiembre de 2024)</a>.</p>
              <p>Certificación ISCC de trazabilidad. · Verificación de cantidades por Control Union dentro del programa CSR.</p>
              <a href="https://corsairgroup.com" className="text-link" target="_blank" rel="noopener noreferrer">Visitar la web oficial <ArrowUpRight size={18} /><span className="sr-only"> (web oficial, se abre en otra pestaña)</span></a>
              <span className="source-note">Fuentes: web de Corsair Group y nota de prensa del acuerdo con Shell · octubre de 2026.</span>
            </div>
            <figure className="challenge-image project-photo">
              <Image src="/images/plastic.webp" alt="Personas recogiendo residuos en una playa" fill sizes="(max-width: 1023px) calc(100vw - 40px), (max-width: 1312px) calc((100vw - 128px) / 2), 592px" />
              <div className="image-label"><span className="tiny-dot" /> RECUPERACIÓN DE RESIDUOS PLÁSTICOS</div>
              <figcaption>Fotografía ilustrativa · no corresponde a una actuación de Corsair.</figcaption>
            </figure>
          </div>
          <div className="project-pillars">{pillars.map((item, index) => <article key={item.title}><div><item.icon size={25} strokeWidth={1.3} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        </div>
      </section>

      <section id="nuria" className="section about about-optimized" aria-labelledby="nuria-title">
        <div className="container about-layout">
          <figure className="portrait-panel">
            <Image src="/images/ocean.webp" alt="" fill sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 540px, (max-width: 1312px) calc((100vw - 128px) / 2), 592px" />
            <div className="portrait-overlay" />
            <div className="portrait-person"><Image src="/images/nuria-cutout.webp" alt="Núria Gelabert sonriendo y aplaudiendo" fill sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 540px, (max-width: 1312px) calc((100vw - 128px) / 2), 592px" /></div>
            <figcaption className="portrait-identity"><strong>Núria Gelabert</strong><span>Senior Coordinator | Corsair Group</span></figcaption>
          </figure>
          <div className="about-copy">
            <Eyebrow>02 / Sobre Núria</Eyebrow>
            <h2 id="nuria-title">Conoce a Núria Gelabert.<br /><em>Tu contacto en Barcelona.</em></h2>
            <p className="about-role">Senior Coordinator <span>|</span> Corsair Group</p>
            <p>Soy Núria Gelabert, Senior Coordinator en Corsair Group.</p>
            <p>Llevo 28 años conectando empresarios en Barcelona y Girona.</p>
            <p>Hoy acompaño a empresas, fundaciones, asociaciones y despachos profesionales a financiar el reciclaje de su plástico con los créditos CSR26.</p>
            <p>Mi trabajo es darte la información clara y documentada para que decidas con criterio, sin presión.</p>
            <div className="about-actions"><Button>Reserva 15 minutos</Button><ProfessionalLinks /></div>
          </div>
        </div>
      </section>

      <section id="csr26" className="section credits-section" aria-labelledby="credits-title">
        <div className="container">
          <SectionHead number="03" label="Comprender CSR26" description="Cada crédito corresponde a 100 g de plástico retirado y reciclado (10 créditos por kilo)."><span id="credits-title">¿Qué son los créditos de plástico CSR26?</span></SectionHead>
          <p className="credits-intro">Al asignar los créditos <strong>a nombre de tu organización</strong>, esa cantidad queda registrada y se evita que otra organización la contabilice de nuevo.</p>
          <div className="credit-grid">{credits.map((item, index) => <article className="credit-card" key={item.title}><div className="credit-card-top"><item.icon size={27} strokeWidth={1.3} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
          <div className="credit-bottom"><Button>Reserva 15 minutos</Button><p><Info size={19} aria-hidden="true" /><span>La adquisición de créditos no implica automáticamente neutralidad plástica ni cumplimiento de obligaciones ambientales.</span></p></div>
        </div>
      </section>

      <section id="como-funciona" className="section process process-optimized" aria-labelledby="process-title">
        <div className="container">
          <SectionHead number="04" label="Cómo funciona" description="Sin compromiso hasta que tengas todos los datos."><span id="process-title">Cuatro pasos,<br />de la llamada al certificado.</span></SectionHead>
          <ol className="steps">{steps.map((step, index) => <li className="step" key={step.title}><div className="step-top"><span>0{index + 1}</span><step.icon size={25} strokeWidth={1.3} aria-hidden="true" /></div><div className="step-line" aria-hidden="true"><span /></div><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
          <div className="process-bottom"><p><FileCheck2 size={20} aria-hidden="true" /><span>Cada afirmación ambiental necesita documentación que la respalde.</span></p><a href={site.bookingUrl} className="text-link" data-cta="Reserva 15 minutos">Reserva 15 minutos <ArrowUpRight size={18} /></a></div>
          <p className="fine-print">El certificado indica los kilos retirados y reciclados a nombre de tu organización.</p>
        </div>
      </section>

      <section id="organizaciones" className="section audiences audiences-optimized" aria-labelledby="audience-title">
        <div className="container">
          <SectionHead number="05" label="A quién nos dirigimos"><span id="audience-title">Un dato verificable<br />para tu organización.</span></SectionHead>
          <div className="audience-grid">{audiences.map((audience, index) => <a href="#contacto" className="audience-card" data-cta={`Escribir a Núria: ${audience.title}`} key={audience.title}><div className="audience-card-top"><audience.icon size={28} strokeWidth={1.2} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{audience.title}</h3><p>{audience.text}</p><span className="card-arrow" aria-hidden="true"><ArrowUpRight size={21} /></span></a>)}</div>
          <div className="section-action"><Button secondary>Reserva 15 minutos</Button></div>
        </div>
      </section>

      <section id="transparencia" className="section documentation" aria-labelledby="documentation-title">
        <div className="container">
          <div className="section-head"><div><Eyebrow light>06 / Información y transparencia</Eyebrow><h2 id="documentation-title">Información clara para tomar<br />decisiones con criterio.</h2></div><p className="section-description">Corsair Group realiza el reciclaje industrial. Estos documentos permiten contrastar su actividad, el acuerdo de suministro y la trazabilidad.</p></div>
          <p className="documentation-intro">Reciclaje industrial, trazabilidad y <strong>verificación independiente</strong>: las pruebas que respaldan el servicio.</p>
          <div className="document-grid">{documents.map((doc, index) => <article className="document-card" key={doc.title}><div className="document-card-top"><doc.icon size={26} strokeWidth={1.3} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{doc.title}</h3><p>{doc.text}</p>{doc.href ? <><span className="document-source">{doc.label}</span><a className="document-link" href={doc.href} target="_blank" rel="noopener noreferrer">Consultar documentación <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">: {doc.title} (se abre en otra pestaña)</span></a></> : null}</article>)}</div>
          <p className="documentation-note">La certificación ISCC y la verificación por Control Union se describen en la <a href="https://corsairgroup.com/csr-plastic-credit/" target="_blank" rel="noopener noreferrer">web oficial <ArrowUpRight size={13} className="inline" aria-hidden="true" /><span className="sr-only"> (se abre en otra pestaña)</span></a>. El acuerdo con Shell Chemicals Europe se anunció en septiembre de 2024.</p>
        </div>
      </section>

      <section id="preguntas" className="section faq" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div><Eyebrow>07 / Preguntas frecuentes</Eyebrow><h2 id="faq-title">Preguntas importantes.<br />Respuestas claras.</h2><p>Consulta cómo se retira y recicla el plástico, qué acredita el certificado y cómo hablar con Núria.</p><a href="#contacto" className="text-link" data-cta="Escribir a Núria">Escribir a Núria <ArrowUpRight size={18} /></a></div>
          <div className="faq-list">{faqs.map((faq, index) => <details key={faq.q}><summary><span className="faq-number">0{index + 1}</span><span>{faq.q}</span><span className="faq-toggle" aria-hidden="true">+</span></summary><p>{faq.a}</p></details>)}</div>
        </div>
      </section>

      <section id="contacto" className="section contact contact-optimized" aria-labelledby="contact-title">
        <div className="container contact-layout">
          <div className="contact-copy"><Eyebrow>08 / Contacto</Eyebrow><h2 id="contact-title">El siguiente paso:<br />saber cuánto plástico mueves.</h2><p>Reserva 15 minutos y lo calculamos juntos.</p><p>En la llamada calculamos tu huella plástica y te explico, con documentación, qué recibirías. Sin presión.</p><div className="contact-detail"><MessageCircle size={23} strokeWidth={1.3} aria-hidden="true" /><div><strong>15 minutos. Una cifra clara.</strong><p>Mi trabajo es que tengas un dato claro, con sus pruebas, antes de decidir.</p></div></div><p className="contact-signature">Núria Gelabert<span>Senior Coordinator | Corsair Group</span></p>{site.calendar && <p className="calendar-hint">Reserva 15 minutos en el calendario de Núria.</p>}</div>
          <ContactForm />
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
