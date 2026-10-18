import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight, Waves, Fingerprint, Building2, Leaf, Users, ScanLine, Recycle, Check, Plus, MessageCircle, FileCheck2, Sparkles } from 'lucide-react';
import { Navigation } from '@/components/navigation';
import { ContactForm } from '@/components/contact-form';
import { Footer } from '@/components/footer';
import { ProfessionalLinks } from '@/components/professional-links';
import { Button, Eyebrow, SectionHead } from '@/components/ui';
import { faqs, site } from '@/lib/site';

const principles = [
  { number: '01', icon: Waves, title: 'Recuperación', text: 'Iniciativas destinadas a retirar residuos plásticos y darles una nueva oportunidad.' },
  { number: '02', icon: Fingerprint, title: 'Trazabilidad', text: 'Información que permite conocer y verificar las actuaciones ambientales.' },
  { number: '03', icon: Building2, title: 'Participación empresarial', text: 'Soluciones que cada organización puede evaluar según sus necesidades.' },
];
const steps = [
  { icon: Recycle, title: 'Recuperación del plástico', text: 'Conocer las actividades de recogida y recuperación, su origen y la documentación disponible.' },
  { icon: ScanLine, title: 'Procesamiento y registro', text: 'Revisar los procesos de tratamiento y los registros que respaldan las actuaciones del proyecto.' },
  { icon: FileCheck2, title: 'Créditos de plástico CSR26', text: 'Comprender su función y su relación con los servicios ambientales, según la documentación vigente.' },
  { icon: Building2, title: 'Aplicación empresarial', text: 'Estudiar su posible encaje en las iniciativas ambientales de tu organización, sin garantías automáticas.' },
];
const audiences = [
  { icon: Building2, title: 'Empresas', text: 'Iniciativas verificables de recuperación de residuos plásticos para explorar desde tu organización.' },
  { icon: Leaf, title: 'Fundaciones', text: 'Información para entidades que desarrollan proyectos de sostenibilidad e impacto ambiental.' },
  { icon: Users, title: 'Asociaciones', text: 'Un punto de partida para explorar iniciativas de colaboración ambiental.' },
  { icon: ScanLine, title: 'Responsables ESG', text: 'Trazabilidad y documentación para profesionales que necesitan evaluar con criterio.' },
];

export default function Home() {
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: site.name, jobTitle: 'Senior Coordinator', url: site.url, ...(site.linkedin ? { sameAs: [site.linkedin] } : {}) };
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
    <Navigation />
    <main id="contenido">
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-photo"><Image src="/images/waves.webp" alt="Olas del océano y espuma sobre el agua azul" fill priority sizes="100vw" quality={85} /></div>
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
        <div className="hero-note"><span className="hero-note-symbol"><Waves size={25} strokeWidth={1.2} /></span><div>Un cambio de perspectiva.<br /><strong>Un futuro con menos plástico.</strong></div></div>
        <div className="hero-bottom container"><span>RECUPERAR. COMPRENDER. AVANZAR.</span><a href="#desafio" aria-label="Descubre el desafío del plástico">DESLIZA PARA DESCUBRIR <ArrowDown size={16} /></a></div>
      </section>

      <div className="intro-strip"><div className="container"><span>DE LA INTENCIÓN A LA ACCIÓN AMBIENTAL</span><div><span><Waves size={19} /> Recuperación de plástico</span><span><Fingerprint size={19} /> Trazabilidad ambiental</span><span><Users size={19} /> Visión empresarial</span></div></div></div>

      <section id="desafio" className="section challenge"><div className="container">
        <SectionHead number="01" label="El desafío compartido" description="La contaminación por plásticos es un desafío global. Comprender cómo se recuperan los residuos es el primer paso para valorar nuestra participación.">El desafío ambiental<br />que compartimos<span className="accent">.</span></SectionHead>
        <div className="challenge-layout"><figure className="challenge-image"><Image src="/images/plastic.webp" alt="Residuos plásticos: un recordatorio del desafío de su gestión" fill sizes="(max-width: 700px) 100vw, 50vw" /><div className="image-label"><span className="tiny-dot" /> CAMBIAR EL DESTINO DEL PLÁSTICO</div><figcaption>Fotografía ilustrativa · no corresponde a una instalación de Corsair.</figcaption></figure><div className="principles">{principles.map(item => <div className="principle" key={item.number}><span className="item-number">{item.number}</span><div><item.icon size={23} strokeWidth={1.4} /><h3>{item.title}</h3><p>{item.text}</p></div></div>)}<a href="#como-funciona" className="text-link">Descubrir cómo funciona <ArrowUpRight size={19} /></a></div></div>
      </div></section>

      <section id="proyecto" className="section project"><div className="container project-layout"><div className="project-copy"><Eyebrow light>02 / El proyecto</Eyebrow><h2>Conoce<br />Corsair Group<span className="accent">.</span></h2><p className="large-copy">Repensar el residuo.<br />Explorar nuevas posibilidades.</p><p>Según su web oficial, Corsair Group desarrolla actividades de gestión y reciclaje de residuos plásticos. Describe el uso de pirólisis, un proceso térmico sin oxígeno, para obtener aceite a partir de estos residuos.</p><p>Su ecosistema incluye créditos de plástico CSR. La documentación de cada programa permite estudiar su relación con las actuaciones ambientales y su posible utilidad para las organizaciones.</p><a href="https://corsairnow.com" className="text-link text-link-light" target="_blank" rel="noopener noreferrer">Visitar la web oficial <ArrowUpRight size={18} /><span className="sr-only"> (se abre en otra pestaña)</span></a><span className="source-note">Fuente: web oficial de Corsair Group · consulta editorial: octubre de 2026.</span></div><div className="project-visual"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="orbit-center"><Recycle size={46} strokeWidth={1} /><span>UNA NUEVA MIRADA</span><strong>Al valor<br />del plástico.</strong></div><span className="orbit-label orbit-label-top"><span /> RESIDUOS PLÁSTICOS</span><span className="orbit-label orbit-label-bottom"><span /> NUEVAS POSIBILIDADES</span><div className="project-caption"><span>RECUPERACIÓN → TRANSFORMACIÓN</span><span>Esquema conceptual</span></div></div></div></section>

      <section id="como-funciona" className="section process"><div className="container"><SectionHead number="03" label="Comprender el proceso" description="Cuatro etapas para conocer el proyecto y hacer las preguntas adecuadas antes de tomar una decisión.">De la recuperación del plástico<br />a la trazabilidad ambiental<span className="accent">.</span></SectionHead><div className="steps">{steps.map((step, index) => <article className="step" key={step.title}><div className="step-top"><span>0{index + 1}</span><step.icon size={25} strokeWidth={1.3} /></div><div className="step-line"><span /></div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div><div className="process-bottom"><p><FileCheck2 size={19} /> Cada afirmación ambiental necesita documentación que la respalde.</p><Button secondary>Solicitar información sobre CSR26</Button></div><p className="fine-print">La adquisición de créditos no implica automáticamente neutralidad plástica ni cumplimiento de obligaciones ambientales. El alcance de cualquier certificado está sujeto a verificación documental.</p></div></section>

      <section id="nuria" className="section about"><div className="container about-layout"><div className="portrait-panel"><Image src="/images/ocean.webp" alt="" fill sizes="(max-width: 700px) 100vw, 45vw" /><div className="portrait-overlay" /><div className="portrait-monogram" aria-hidden="true">ng<span>.</span></div><div className="portrait-quote"><span className="quote-mark">“</span><p>El primer paso para participar<br />es comprender.</p><span>ENFOQUE EDITORIAL</span></div><div className="portrait-pending">Espacio reservado para la fotografía profesional de Núria.</div></div><div className="about-copy"><Eyebrow>04 / Tu contacto en Corsair Group</Eyebrow><h2>Núria<br />Gelabert<span className="accent">.</span></h2><p className="about-role">Senior Coordinator <span>|</span> Corsair Group</p><p>Soy Núria Gelabert y acompaño a empresas, fundaciones y asociaciones interesadas en conocer soluciones relacionadas con la recuperación de plástico, los créditos CSR26 y la sostenibilidad.</p><p>Mi objetivo es facilitar información clara sobre el proyecto y ayudar a cada organización a evaluar si estas soluciones encajan con sus necesidades ambientales.</p><div className="about-points"><span><Check size={17} /> Una persona de contacto</span><span><Check size={17} /> Información comprensible</span><span><Check size={17} /> Un enfoque adaptado a tu organización</span></div><Button>Hablar con Núria</Button><ProfessionalLinks /><p className="editorial-note">Presentación y enfoque editorial pendientes de aprobación por Núria.</p></div></div></section>

      <section className="section audiences"><div className="container"><SectionHead number="05" label="A quién nos dirigimos">Para organizaciones que quieren<br />comprender su impacto ambiental<span className="accent">.</span></SectionHead><div className="audience-grid">{audiences.map((audience, index) => <a href="#contacto" className="audience-card" data-cta={audience.title} key={audience.title}><div className="audience-card-top"><audience.icon size={28} strokeWidth={1.2} /><span>0{index + 1}</span></div><h3>{audience.title}</h3><p>{audience.text}</p><span className="card-arrow"><ArrowUpRight size={21} /></span></a>)}</div></div></section>

      <section className="conversation section"><div className="container conversation-layout"><div><Eyebrow>06 / Cercanía y claridad</Eyebrow><h2>Una conversación.<br />Una perspectiva<br /><em>más clara.</em></h2><p>Entender las posibilidades del proyecto empieza por tus preguntas. Sin presión, con información y a tu ritmo.</p><Button secondary>Agendar una conversación</Button></div><div className="benefit-list">{['Atención personalizada', 'Información sobre Corsair Group', 'Explicación de los créditos CSR26', 'Evaluación inicial de necesidades empresariales'].map((text, i) => <div className="benefit" key={text}><span>0{i + 1}</span><h3>{text}</h3><ArrowUpRight size={20} strokeWidth={1.3} /></div>)}<p className="benefit-note">Una primera conversación para explorar el encaje del proyecto, sin promesas de resultados ambientales ni económicos.</p></div></div></section>

      <section id="preguntas" className="section faq"><div className="container faq-layout"><div><Eyebrow>07 / Preguntas frecuentes</Eyebrow><h2>Más información.<br />Mejores decisiones<span className="accent">.</span></h2><p>Respuestas para empezar.<br />Documentación para profundizar.</p><a href="#contacto" className="text-link">¿Hablamos de tu caso? <ArrowUpRight size={18} /></a></div><div className="faq-list">{faqs.map((faq, index) => <details key={faq.q}><summary><span className="faq-number">0{index + 1}</span><span>{faq.q}</span><Plus size={19} aria-hidden="true" /></summary><p>{faq.a}</p></details>)}</div></div></section>

      <section className="final-cta"><Image src="/images/ocean.webp" alt="" fill sizes="100vw" /><div className="final-cta-overlay" /><div className="container final-cta-content"><Eyebrow light>El futuro se construye paso a paso</Eyebrow><h2>El siguiente paso comienza<br />con una <em>conversación.</em></h2><p>Descubre el proyecto Corsair Group y solicita información<br className="desktop-break" /> sobre recuperación de plástico y CSR26.</p><div className="final-cta-actions"><Button>Hablar con Núria Gelabert</Button><a href="#contacto" className="hero-secondary" data-cta="Solicitar información final">Solicitar información <ArrowRight size={18} /></a></div></div></section>

      <section id="contacto" className="section contact"><div className="container contact-layout"><div className="contact-copy"><Eyebrow>08 / Empecemos por conocernos</Eyebrow><h2>Tu organización.<br />Tus preguntas.<br /><em>Hablemos.</em></h2><p>Cuéntame qué te interesa y qué necesitas conocer. Una consulta es el primer paso para evaluar las posibilidades del proyecto.</p><div className="contact-detail"><MessageCircle size={23} strokeWidth={1.3} /><div><strong>Atención personalizada</strong><p>Para empresas, fundaciones,<br />asociaciones y profesionales.</p></div></div><div className="contact-detail"><Sparkles size={23} strokeWidth={1.3} /><div><strong>Información para decidir</strong><p>Claridad y documentación,<br />sin compromiso de contratación.</p></div></div><p className="contact-signature">Núria Gelabert<span>Senior Coordinator | Corsair Group</span></p></div><ContactForm /></div></section>
    </main>
    <Footer />
  </>;
}
