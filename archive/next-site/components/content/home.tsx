'use client';
import { useI18n } from '@/components/i18n-provider';
import Image from 'next/image';
import { ArrowUpRight, Waves, Fingerprint, Building2, Factory, Users, ScanLine, Recycle, FileCheck2, FileText, Info, MessageCircle } from 'lucide-react';
import { CarbonChart } from '@/components/carbon-chart';
import { Navigation } from '@/components/navigation';
import { ContactForm } from '@/components/contact-form';
import { Footer } from '@/components/footer';
import { ProfessionalLinks } from '@/components/professional-links';
import { Button, Eyebrow, SectionHead } from '@/components/ui';
import { Hero } from '@/components/hero';
import { faqs, site } from '@/lib/site';
import { getStructuredData } from '@/lib/structured-data';


export default function Home() {
const { t, path, locale } = useI18n();
const pillars = [
  { icon: Waves, title: t("Medir"), text: t("Saber cuántos kilos de plástico mueve tu organización al año.") },
  { icon: Recycle, title: t("Actuar"), text: t("Financiar la retirada y el reciclaje de esa cantidad.") },
  { icon: Fingerprint, title: t("Demostrar"), text: t("Un certificado auditado que puedes incluir en tu información de sostenibilidad.") },
];
const credits = [
  { icon: Waves, title: t("100 g por crédito"), text: t("Cada crédito corresponde a 100 g de plástico retirado y reciclado.") },
  { icon: FileCheck2, title: t("10 créditos por kilo"), text: t("Diez créditos corresponden a un kilo de plástico retirado y reciclado.") },
  { icon: Building2, title: t("Registro a tu nombre"), text: t("Asignar los créditos a nombre de tu organización evita que otra organización contabilice esa misma cantidad.") },
];
const steps = [
  { icon: Recycle, title: t("Calculamos tu huella"), text: t("En una llamada de 15 minutos estimamos cuántos kilos de plástico mueve tu organización al año.") },
  { icon: Factory, title: t("Te preparo la propuesta"), text: t("Con los kilos, los créditos CSR26 y el precio. Cada crédito corresponde a 100 g de plástico retirado y reciclado.") },
  { icon: ScanLine, title: t("Se retira y se recicla"), text: t("Corsair Group retira y recicla esa cantidad de plástico, y los créditos se asignan a tu organización.") },
  { icon: FileCheck2, title: t("Recibes tu certificado"), text: t("Con los kilos retirados y reciclados y la verificación independiente, para tu información de sostenibilidad.") },
];
const audiences = [
  { icon: Building2, title: t("Empresas"), text: t("Producto envasado, hostelería, comercio electrónico, servicios y despachos profesionales: un dato verificable para clientes y memoria de sostenibilidad.") },
  { icon: Factory, title: t("Fundaciones"), text: t("Un indicador concreto para memorias anuales, financiadores y patronato.") },
  { icon: ScanLine, title: t("Responsables ESG"), text: t("Kilos certificados y documentación auditada para tu informe.") },
  { icon: Users, title: t("Asociaciones"), text: t("Para eventos, campañas y actividades que generan plástico.") },
];
const documents = [
  { icon: Building2, title: t("Reciclaje industrial"), text: t("Operaciones de reciclaje en Tailandia desde 2020, con sede en Bangkok."), href: 'https://corsairgroup.com/', label: t("Web institucional de Corsair Group") },
  { icon: FileText, title: t("Acuerdo con Shell"), text: t("Acuerdo de suministro con Shell Chemicals Europe, anunciado en septiembre de 2024."), href: 'https://www.accessnewswire.com/newsroom/en/clean-technology/corsair-to-supply-shell-with-plastic-pyrolysis-oil-from-finland-913812', label: t("Nota de prensa del acuerdo con Shell") },
  { icon: FileCheck2, title: t("Certificación y auditoría"), text: t("Certificación ISCC de trazabilidad. Verificación del programa CSR por Control Union."), href: '', label: '' },
];

const localizedFaqs = faqs.map(faq => ({ q: t(faq.q), a: t(faq.a) }));
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: localizedFaqs.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData(locale)).replace(/</g, '\\u003c') }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
    <Navigation />
    <main id="contenido">
      <Hero />

      <section id="proyecto" className="section project project-overview" aria-labelledby="project-title">
        <div className="container">
          <div className="project-layout">
            <div className="project-copy">
              <Eyebrow>{t("01 / Quién recicla el plástico")}</Eyebrow>
              <h2 id="project-title">{t("Corsair Group.")}<br />{t("Reciclaje industrial de plástico")}<span className="accent">.</span></h2>
              <p>{t("Corsair Group convierte")} <strong>{t("residuos plásticos")}</strong> {t("en")} <strong>{t("aceite de pirólisis")}</strong>{t(", una materia prima que la industria petroquímica usa para fabricar plástico nuevo.")}</p>
              <p>{t("Reciclaje en Tailandia desde 2020, con sede en Bangkok. ·")} <a href="https://www.accessnewswire.com/newsroom/en/clean-technology/corsair-to-supply-shell-with-plastic-pyrolysis-oil-from-finland-913812" target="_blank" rel="noopener noreferrer">{t("Acuerdo de suministro con Shell Chemicals Europe (septiembre de 2024)")}</a>.</p>
              <p>{t("Certificación ISCC de trazabilidad. · Verificación de cantidades por Control Union dentro del programa CSR.")}</p>
              <a href="https://corsairgroup.com" className="text-link" target="_blank" rel="noopener noreferrer">{t("Visitar la web oficial")} <ArrowUpRight size={18} /><span className="sr-only"> {t("(web oficial, se abre en otra pestaña)")}</span></a>
              <span className="source-note">{t("Fuentes: web de Corsair Group y nota de prensa del acuerdo con Shell · octubre de 2026.")}</span>
            </div>
            <figure className="challenge-image project-photo">
              <Image src="/images/plastic.webp" alt={t("Personas recogiendo residuos en una playa")} fill sizes="(max-width: 1023px) calc(100vw - 40px), (max-width: 1312px) calc((100vw - 128px) / 2), 592px" />
              <div className="image-label"><span className="tiny-dot" /> {t("RECUPERACIÓN DE RESIDUOS PLÁSTICOS")}</div>
              <figcaption>{t("Fotografía ilustrativa · no corresponde a una actuación de Corsair.")}</figcaption>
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
            <div className="portrait-person"><Image src="/images/nuria-cutout.webp" alt={t("Núria Gelabert sonriendo y aplaudiendo")} fill sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 540px, (max-width: 1312px) calc((100vw - 128px) / 2), 592px" /></div>
            <figcaption className="portrait-identity"><strong>{t("Núria Gelabert")}</strong><span>{t("Senior Coordinator | Corsair Group")}</span></figcaption>
          </figure>
          <div className="about-copy">
            <Eyebrow>{t("02 / Sobre Núria")}</Eyebrow>
            <h2 id="nuria-title">{t("Conoce a Núria Gelabert.")}<br /><em>{t("Tu contacto en Barcelona.")}</em></h2>
            <p className="about-role">{t("Senior Coordinator")} <span>|</span> {t("Corsair Group")}</p>
            <p>{t("Soy Núria Gelabert, Senior Coordinator en Corsair Group.")}</p>
            <p>{t("Llevo 28 años conectando empresarios en Barcelona y Girona.")}</p>
            <p>{t("Hoy acompaño a empresas, fundaciones, asociaciones y despachos profesionales a financiar el reciclaje de su plástico con los créditos CSR26.")}</p>
            <p>{t("Mi trabajo es darte la información clara y documentada para que decidas con criterio, sin presión.")}</p>
            <div className="about-actions"><Button>{t("Reserva 15 minutos")}</Button><ProfessionalLinks /></div>
          </div>
        </div>
      </section>

      <section id="csr26" className="section credits-section" aria-labelledby="credits-title">
        <div className="container">
          <SectionHead number="03" label={t("Comprender CSR26")} description={t("Cada crédito corresponde a 100 g de plástico retirado y reciclado (10 créditos por kilo).")}><span id="credits-title">{t("¿Qué son los créditos de plástico CSR26?")}</span></SectionHead>
          <p className="credits-intro">{t("Al asignar los créditos")} <strong>{t("a nombre de tu organización")}</strong>{t(", esa cantidad queda registrada y se evita que otra organización la contabilice de nuevo.")}</p>
          <div className="credit-grid">{credits.map((item, index) => <article className="credit-card" key={item.title}><div className="credit-card-top"><item.icon size={27} strokeWidth={1.3} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
          <p className="narrative-page-link"><a className="text-link" href={path("/del-carbono-al-plastico/")}>{t("Del carbono al plástico.")} <ArrowUpRight size={18} aria-hidden="true" /></a></p>
          <div className="credit-bottom"><Button>{t("Reserva 15 minutos")}</Button><p><Info size={19} aria-hidden="true" /><span>{t("La adquisición de créditos no implica automáticamente neutralidad plástica ni cumplimiento de obligaciones ambientales.")}</span></p></div>
        </div>
      </section>

      <section id="como-funciona" className="section process process-optimized" aria-labelledby="process-title">
        <div className="container">
          <SectionHead number="04" label={t("Cómo funciona")} description={t("Sin compromiso hasta que tengas todos los datos.")}><span id="process-title">{t("Cuatro pasos,")}<br />{t("de la llamada al certificado.")}</span></SectionHead>
          <ol className="steps">{steps.map((step, index) => <li className="step" key={step.title}><div className="step-top"><span>0{index + 1}</span><step.icon size={25} strokeWidth={1.3} aria-hidden="true" /></div><div className="step-line" aria-hidden="true"><span /></div><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
          <div className="process-bottom"><p><FileCheck2 size={20} aria-hidden="true" /><span>{t("Cada afirmación ambiental necesita documentación que la respalde.")}</span></p><a href={site.bookingUrl} className="text-link" data-cta={t("Reserva 15 minutos")}>{t("Reserva 15 minutos")} <ArrowUpRight size={18} /></a></div>
          <p className="fine-print">{t("El certificado indica los kilos retirados y reciclados a nombre de tu organización.")}</p>
        </div>
      </section>

      <section id="organizaciones" className="section audiences audiences-optimized" aria-labelledby="audience-title">
        <div className="container">
          <SectionHead number="05" label={t("A quién nos dirigimos")}><span id="audience-title">{t("Un dato verificable")}<br />{t("para tu organización.")}</span></SectionHead>
          <div className="audience-grid">{audiences.map((audience, index) => <a href="#contacto" className="audience-card" data-cta={`${t("Escribir a Núria")}: ${audience.title}`} key={audience.title}><div className="audience-card-top"><audience.icon size={28} strokeWidth={1.2} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{audience.title}</h3><p>{audience.text}</p><span className="card-arrow" aria-hidden="true"><ArrowUpRight size={21} /></span></a>)}</div>
          <div className="section-action"><Button secondary>{t("Reserva 15 minutos")}</Button></div>
        </div>
      </section>

      <section id="transparencia" className="section documentation" aria-labelledby="documentation-title">
        <div className="container">
          <div className="section-head"><div><Eyebrow light>{t("06 / Información y transparencia")}</Eyebrow><h2 id="documentation-title">{t("Información clara para tomar")}<br />{t("decisiones con criterio.")}</h2></div><p className="section-description">{t("Corsair Group realiza el reciclaje industrial. Estos documentos permiten contrastar su actividad, el acuerdo de suministro y la trazabilidad.")}</p></div>
          <p className="documentation-intro">{t("Reciclaje industrial, trazabilidad y")} <strong>{t("verificación independiente")}</strong>{t(": las pruebas que respaldan el servicio.")}</p>
          <div className="document-grid">{documents.map((doc, index) => <article className="document-card" key={doc.title}><div className="document-card-top"><doc.icon size={26} strokeWidth={1.3} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{doc.title}</h3><p>{doc.text}</p>{doc.href ? <><span className="document-source">{doc.label}</span><a className="document-link" href={doc.href} target="_blank" rel="noopener noreferrer">{t("Consultar documentación")} <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">: {doc.title} {t("(se abre en otra pestaña)")}</span></a></> : null}</article>)}</div>
          <p className="documentation-note">{t("La certificación ISCC y la verificación por Control Union se describen en la")} <a href="https://corsairgroup.com/csr-plastic-credit/" target="_blank" rel="noopener noreferrer">{t("web oficial")} <ArrowUpRight size={13} className="inline" aria-hidden="true" /><span className="sr-only"> {t("(se abre en otra pestaña)")}</span></a>{t(". El acuerdo con Shell Chemicals Europe se anunció en septiembre de 2024.")}</p>
        </div>
      </section>

      <CarbonChart />

      <section id="preguntas" className="section faq" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div><Eyebrow>{t("07 / Preguntas frecuentes")}</Eyebrow><h2 id="faq-title">{t("Preguntas importantes.")}<br />{t("Respuestas claras.")}</h2><p>{t("Consulta cómo se retira y recicla el plástico, qué acredita el certificado y cómo hablar con Núria.")}</p><a href="#contacto" className="text-link" data-cta={t("Escribir a Núria")}>{t("Escribir a Núria")} <ArrowUpRight size={18} /></a></div>
          <div className="faq-list">{localizedFaqs.map((faq, index) => <details key={faq.q}><summary><span className="faq-number">0{index + 1}</span><span>{faq.q}</span><span className="faq-toggle" aria-hidden="true">+</span></summary><p>{faq.a}</p></details>)}</div>
        </div>
      </section>

      <section id="contacto" className="section contact contact-optimized" aria-labelledby="contact-title">
        <div className="container contact-layout">
          <div className="contact-copy"><Eyebrow>{t("08 / Contacto")}</Eyebrow><h2 id="contact-title">{t("El siguiente paso:")}<br />{t("saber cuánto plástico mueves.")}</h2><p>{t("Reserva 15 minutos y lo calculamos juntos.")}</p><p>{t("En la llamada calculamos tu huella plástica y te explico, con documentación, qué recibirías. Sin presión.")}</p><div className="contact-detail"><MessageCircle size={23} strokeWidth={1.3} aria-hidden="true" /><div><strong>{t("15 minutos. Una cifra clara.")}</strong><p>{t("Mi trabajo es que tengas un dato claro, con sus pruebas, antes de decidir.")}</p></div></div><p className="contact-signature">{t("Núria Gelabert")}<span>{t("Senior Coordinator | Corsair Group")}</span></p>{site.calendar && <p className="calendar-hint">{t("Reserva 15 minutos en el calendario de Núria.")}</p>}</div>
          <ContactForm />
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
