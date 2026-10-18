import Image from 'next/image';
import { ArrowUpRight, Waves, Fingerprint, Building2, Factory, Users, ScanLine, Recycle, FileCheck2, FileText, Info, MessageCircle } from 'lucide-react';
import { Navigation } from '@/components/navigation';
import { ContactForm } from '@/components/contact-form';
import { Footer } from '@/components/footer';
import { ProfessionalLinks } from '@/components/professional-links';
import { Button, Eyebrow, SectionHead } from '@/components/ui';
import { Hero } from '@/components/hero';
import { faqs, site } from '@/lib/site';

const pillars = [
  { icon: Waves, title: 'Recuperación', text: 'Actividades relacionadas con la recuperación de residuos plásticos.' },
  { icon: Recycle, title: 'Transformación', text: 'Procesos tecnológicos para el tratamiento y aprovechamiento de determinados materiales.' },
  { icon: Fingerprint, title: 'Trazabilidad', text: 'Documentación que permite conocer las actuaciones ambientales del proyecto.' },
];
const credits = [
  { icon: Waves, title: 'Su relación con el plástico', text: 'Conoce qué actividades ambientales están vinculadas al programa y cómo se documentan.' },
  { icon: FileCheck2, title: 'Su funcionamiento', text: 'Comprende las condiciones de emisión, adquisición y utilización de los créditos CSR26.' },
  { icon: Building2, title: 'Su posible aplicación', text: 'Evalúa qué utilidad pueden tener dentro de las iniciativas ambientales de tu organización.' },
];
const steps = [
  { icon: Recycle, title: 'Recuperación', text: 'Actividades destinadas a recoger y recuperar residuos plásticos.' },
  { icon: Factory, title: 'Tratamiento', text: 'Procesos tecnológicos aplicados a determinados materiales recuperados.' },
  { icon: ScanLine, title: 'Documentación', text: 'Información disponible sobre las actuaciones ambientales y su trazabilidad.' },
  { icon: FileCheck2, title: 'Créditos CSR26', text: 'Comprensión de su relación con el programa ambiental y sus condiciones específicas.' },
];
const audiences = [
  { icon: Building2, title: 'Empresas con compromisos ambientales', text: 'Organizaciones interesadas en conocer iniciativas de recuperación de plástico y evaluar su posible participación.' },
  { icon: Factory, title: 'Fabricantes y empresas de consumo', text: 'Compañías interesadas en comprender soluciones relacionadas con la gestión y recuperación de residuos.' },
  { icon: ScanLine, title: 'Responsables ESG', text: 'Profesionales que necesitan información verificable para analizar iniciativas ambientales.' },
  { icon: Users, title: 'Fundaciones y organizaciones', text: 'Entidades interesadas en conocer proyectos ambientales y explorar posibles colaboraciones.' },
];
const documents = [
  { icon: Building2, title: 'Información corporativa', text: 'Documentación oficial sobre Corsair Group y sus actividades.', href: 'https://corsairgroup.com/', label: 'Web institucional de Corsair Group' },
  { icon: FileText, title: 'Documentación ambiental', text: 'Información técnica disponible sobre recuperación de plástico y trazabilidad.', href: 'https://corsairgroup.com/pyrolysis/', label: 'Información oficial sobre pirólisis' },
  { icon: FileCheck2, title: 'Información sobre CSR26', text: 'Documentación vigente sobre características, condiciones, derechos y riesgos.', href: '', label: '' },
];

export default function Home() {
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: site.name, jobTitle: 'Senior Coordinator', description: 'Senior Coordinator de Corsair Group. Información para empresas sobre recuperación de plástico y CSR26.', url: site.url, ...(site.linkedin ? { sameAs: [site.linkedin] } : {}) };
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
    <Navigation />
    <main id="contenido">
      <Hero />

      <section id="proyecto" className="section project project-overview" aria-labelledby="project-title">
        <div className="container">
          <div className="project-layout">
            <div className="project-copy">
              <Eyebrow>01 / El proyecto</Eyebrow>
              <h2 id="project-title">Corsair Group:<br />innovación aplicada a los residuos plásticos<span className="accent">.</span></h2>
              <p>Corsair Group desarrolla soluciones relacionadas con la recuperación y transformación de residuos plásticos, explorando nuevas formas de aprovechar materiales que representan un desafío ambiental.</p>
              <p>Entre las tecnologías descritas por el grupo se encuentra la pirólisis, un proceso de tratamiento térmico que permite transformar determinados residuos plásticos en productos derivados.</p>
              <p>Dentro de su ecosistema se encuentran los créditos de plástico CSR, cuya finalidad y funcionamiento deben comprenderse a partir de la documentación oficial vigente.</p>
              <a href="https://corsairgroup.com/" className="text-link" target="_blank" rel="noopener noreferrer">Conocer Corsair Group <ArrowUpRight size={18} /><span className="sr-only"> (web oficial, se abre en otra pestaña)</span></a>
              <span className="source-note">Fuente: web oficial de Corsair Group. Descripción institucional, no verificación independiente.</span>
            </div>
            <figure className="challenge-image project-photo">
              <Image src="/images/plastic.webp" alt="Personas recogiendo residuos en una playa" fill sizes="(max-width: 650px) 100vw, 45vw" />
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
            <Image src="/images/ocean.webp" alt="" fill sizes="(max-width: 650px) 100vw, 45vw" />
            <div className="portrait-overlay" />
            <div className="portrait-person"><Image src="/images/nuria-cutout.webp" alt="Núria Gelabert sonriendo y aplaudiendo" fill sizes="(max-width: 650px) 100vw, 45vw" /></div>
            <figcaption className="portrait-identity"><strong>Núria Gelabert</strong><span>Senior Coordinator | Corsair Group</span></figcaption>
          </figure>
          <div className="about-copy">
            <Eyebrow>02 / Tu contacto</Eyebrow>
            <h2 id="nuria-title">Conoce a Núria Gelabert.<br /><em>Tu conexión con Corsair Group.</em></h2>
            <p className="about-role">Senior Coordinator <span>|</span> Corsair Group</p>
            <p>Soy Núria Gelabert, Senior Coordinator de Corsair Group.</p>
            <p>Mi trabajo consiste en acercar el proyecto a empresas, organizaciones y profesionales interesados en conocer iniciativas relacionadas con la recuperación de plástico y los créditos CSR26.</p>
            <p>Creo que para participar en cualquier proyecto es fundamental comprender primero cómo funciona, qué objetivos persigue y qué información respalda sus resultados.</p>
            <p>Por eso, mi propósito es ofrecerte una atención cercana, resolver tus preguntas y ayudarte a conocer las posibilidades del proyecto.</p>
            <div className="about-actions"><Button>Hablar con Núria</Button><ProfessionalLinks /></div>
            <p className="editorial-note">Texto de presentación pendiente de aprobación editorial por Núria.</p>
          </div>
        </div>
      </section>

      <section id="csr26" className="section credits-section" aria-labelledby="credits-title">
        <div className="container">
          <SectionHead number="03" label="Comprender CSR26" description="Los créditos CSR26 forman parte del ecosistema de Corsair Group y están relacionados con sus servicios e iniciativas de recuperación de plástico."><span id="credits-title">¿Qué son los créditos de plástico CSR26?</span></SectionHead>
          <p className="credits-intro">Para comprender su utilidad es importante conocer qué representan, cómo se emiten, qué derechos otorgan y qué documentación respalda su funcionamiento.</p>
          <div className="credit-grid">{credits.map((item, index) => <article className="credit-card" key={item.title}><div className="credit-card-top"><item.icon size={27} strokeWidth={1.3} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
          <div className="credit-bottom"><Button>Solicitar información sobre CSR26</Button><p><Info size={19} aria-hidden="true" /><span>La adquisición de créditos no implica automáticamente neutralidad plástica ni cumplimiento de obligaciones ambientales.</span></p></div>
        </div>
      </section>

      <section id="como-funciona" className="section process process-optimized" aria-labelledby="process-title">
        <div className="container">
          <SectionHead number="04" label="El proceso" description="Conoce las principales actividades descritas por Corsair Group y la información que conviene revisar antes de participar."><span id="process-title">De los residuos plásticos<br />a nuevas posibilidades.</span></SectionHead>
          <ol className="steps">{steps.map((step, index) => <li className="step" key={step.title}><div className="step-top"><span>0{index + 1}</span><step.icon size={25} strokeWidth={1.3} aria-hidden="true" /></div><div className="step-line" aria-hidden="true"><span /></div><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
          <div className="process-bottom"><p><FileCheck2 size={20} aria-hidden="true" /><span>Cada afirmación ambiental debe estar respaldada por documentación verificable.</span></p><a href="#transparencia" className="text-link">Revisar las fuentes disponibles <ArrowUpRight size={18} /></a></div>
          <p className="fine-print">El esquema describe actividades del proyecto; no representa una cadena automática de emisión de créditos CSR26.</p>
        </div>
      </section>

      <section id="organizaciones" className="section audiences audiences-optimized" aria-labelledby="audience-title">
        <div className="container">
          <SectionHead number="05" label="A quién nos dirigimos"><span id="audience-title">¿Para quién puede resultar<br />interesante este proyecto?</span></SectionHead>
          <div className="audience-grid">{audiences.map((audience, index) => <a href="#contacto" className="audience-card" data-cta={`Hablar con Núria: ${audience.title}`} key={audience.title}><div className="audience-card-top"><audience.icon size={28} strokeWidth={1.2} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{audience.title}</h3><p>{audience.text}</p><span className="card-arrow" aria-hidden="true"><ArrowUpRight size={21} /></span></a>)}</div>
          <div className="section-action"><Button secondary>Hablar con Núria</Button></div>
        </div>
      </section>

      <section id="transparencia" className="section documentation" aria-labelledby="documentation-title">
        <div className="container">
          <div className="section-head"><div><Eyebrow light>06 / Información y transparencia</Eyebrow><h2 id="documentation-title">Información clara para tomar<br />decisiones con criterio.</h2></div><p className="section-description">Antes de participar en cualquier iniciativa ambiental, es importante comprender cómo funciona, qué documentación existe y cuáles son sus condiciones.</p></div>
          <p className="documentation-intro">Consulta la información oficial disponible sobre Corsair Group y los créditos CSR26.</p>
          <div className="document-grid">{documents.map((doc, index) => <article className="document-card" key={doc.title}><div className="document-card-top"><doc.icon size={26} strokeWidth={1.3} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{doc.title}</h3><p>{doc.text}</p>{doc.href ? <><span className="document-source">{doc.label}</span><a className="document-link" href={doc.href} target="_blank" rel="noopener noreferrer">Consultar documentación <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">: {doc.title} (se abre en otra pestaña)</span></a></> : <p className="document-pending"><Info size={17} aria-hidden="true" /><span>Documentación específica de CSR26 pendiente de verificación.</span></p>}</article>)}</div>
          <p className="documentation-note">Los enlaces llevan a páginas institucionales del grupo, no a una auditoría independiente. La información general del programa CSR se puede consultar en su <a href="https://corsairgroup.com/csr-plastic-credit/" target="_blank" rel="noopener noreferrer">web oficial <ArrowUpRight size={13} className="inline" aria-hidden="true" /><span className="sr-only"> (se abre en otra pestaña)</span></a>; no sustituye la documentación específica de CSR26.</p>
        </div>
      </section>

      <section id="preguntas" className="section faq" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div><Eyebrow>07 / Preguntas frecuentes</Eyebrow><h2 id="faq-title">Preguntas importantes.<br />Respuestas claras.</h2><p>Consulta las cuestiones clave sobre el proyecto, los créditos y el contacto con Núria.</p><a href="#contacto" className="text-link" data-cta="Hablar con Núria">Hablar con Núria <ArrowUpRight size={18} /></a></div>
          <div className="faq-list">{faqs.map((faq, index) => <details key={faq.q}><summary><span className="faq-number">0{index + 1}</span><span>{faq.q}</span><span className="faq-toggle" aria-hidden="true">+</span></summary><p>{faq.a}</p></details>)}</div>
        </div>
      </section>

      <section id="contacto" className="section contact contact-optimized" aria-labelledby="contact-title">
        <div className="container contact-layout">
          <div className="contact-copy"><Eyebrow>08 / Contacto</Eyebrow><h2 id="contact-title">Hablemos de tu interés<br />en Corsair Group.</h2><p>Déjame tus datos y cuéntame qué te gustaría conocer.</p><p>Revisaré tu consulta para orientarte sobre la información disponible.</p><div className="contact-detail"><MessageCircle size={23} strokeWidth={1.3} aria-hidden="true" /><div><strong>Una consulta centrada en tus necesidades</strong><p>Información sobre Corsair Group, CSR26 y recuperación de plástico.</p></div></div><p className="contact-signature">Núria Gelabert<span>Senior Coordinator | Corsair Group</span></p>{site.calendar && <p className="calendar-hint">También puedes acceder al calendario real de Núria desde su sección de contacto profesional.</p>}</div>
          <ContactForm />
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
