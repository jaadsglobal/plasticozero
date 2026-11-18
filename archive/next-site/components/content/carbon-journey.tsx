'use client';
import Image from 'next/image';
import { ArrowUpRight, Waves, Factory, ScanLine, FileCheck2 } from 'lucide-react';
import { useI18n } from '@/components/i18n-provider';
import { CarbonChart } from '@/components/carbon-chart';
import { Navigation } from '@/components/navigation';
import { ContactForm } from '@/components/contact-form';
import { Footer } from '@/components/footer';
import { ProfessionalLinks } from '@/components/professional-links';
import { Button, Eyebrow } from '@/components/ui';
import { JourneyHero } from '@/components/journey-hero';
import { site } from '@/lib/site';
import { journeyStructuredData } from '@/lib/structured-data';
import copy from '@/data/landing-content.json';

export default function CarbonJourney() {
 const { t, locale } = useI18n();
 const paragraphs = (lines: string[]) => lines.map(line => <p key={line}>{t(line)}</p>);
 const external = (href: string, label: string) => <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{t(label)}<span className="sr-only"> {t('(se abre en otra pestaña)')}</span></a>;
 const timeline = [8,11,14];
 const stepIcons = [Waves,Factory,ScanLine,FileCheck2];
 const faqTargets = ['#carbono','#transparencia','#como-funciona'];
 const faqLabels = [copy['4'][0],copy['10'][0],copy['6'][0]];
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(journeyStructuredData(locale)).replace(/</g,'\\u003c')}} />
  <Navigation narrative />
  <main id="contenido">
   <JourneyHero />
   <section className="intro-strip" aria-labelledby="questions-title"><div className="container narrative-intro">
    <h2 className="eyebrow" id="questions-title">{t(copy['2'][0])}</h2>
    <div>{[1,3,5].map(index=><a href={index===1?'#proyecto':index===3?'#organizaciones':'#transparencia'} key={index}><span>{t(copy['2'][index])}</span>{t(copy['2'][index+1])}</a>)}</div>
    <p>{t(copy['2'][7])}</p>
   </div></section>

   <section id="proyecto" data-narrative-section="01" className="section project project-overview" aria-labelledby="project-title"><div className="container">
    <div className="project-layout"><div className="project-copy">
     <Eyebrow>{t(copy['3'][0])}</Eyebrow><h2 id="project-title">{t(copy['3'][1])}<br />{t(copy['3'][2])}</h2>
     {paragraphs(copy['3'].slice(3,8))}
    </div><figure className="challenge-image project-photo">
     <Image src="/images/plastic.webp" alt={t('Personas recogiendo residuos en una playa')} fill sizes="(max-width: 1023px) calc(100vw - 40px), 592px" />
     <div className="image-label"><span className="tiny-dot" />{t('RECUPERACIÓN DE RESIDUOS PLÁSTICOS')}</div>
     <figcaption>{t('Fotografía ilustrativa · no corresponde a una actuación de Corsair.')}</figcaption>
    </figure></div>
    <div className="project-pillars narrative-timeline">{timeline.map(index=><article key={copy['3'][index]}><div><span>{t(copy['3'][index])}</span></div><h3>{t(copy['3'][index+1])}</h3><p>{t(copy['3'][index+2])}</p></article>)}</div>
    <p className="fine-print">{t(copy['3'][17])}</p>
   </div></section>

   <section id="carbono" data-narrative-section="02" className="section carbon-section" aria-labelledby="market-title"><div className="container narrative-copy">
    <Eyebrow>{t(copy['4'][0])}</Eyebrow><h2 id="market-title">{t(copy['4'][1])}<br />{t(copy['4'][2])}</h2>
    {paragraphs(copy['4'].slice(3,6))}
    <div className="narrative-chart-heading"><Eyebrow>{t(copy['4'][6])}</Eyebrow><h3>{t(copy['4'][7])}</h3>{paragraphs(copy['4'].slice(8,10))}</div>
    <CarbonChart embedded />
    <dl className="narrative-chart-meta">{[10,12,14].map(index=><div key={index}><dt>{t(copy['4'][index])}</dt><dd>{t(copy['4'][index+1])}</dd></div>)}</dl>
    <p className="fine-print">{t('La gráfica ampliada incluye los demás años disponibles y el dato puntual de 2026, diferenciado de las medias anuales.')}</p>
    <article className="credit-card narrative-start"><span>{t(copy['4'][16])}</span><h3>{t(copy['4'][17])}</h3><p>{t(copy['4'][18])}</p><h3>{t(copy['4'][19])}</h3><p>{t(copy['4'][20])}</p></article>
    {paragraphs(copy['4'].slice(21,25))}
    {external('https://tradingeconomics.com/commodity/carbon',copy['4'][25])}
    <details className="narrative-source-note"><summary>{t(copy['4'][26])}</summary><p>{t('Los datos de 2013 a 2024 se han contrastado con el informe ETC CM 2025/06, sección 1.2. El valor de 2026 (88,09 €) procede de la imagen facilitada y está pendiente de verificación con una fuente de mercado.')}</p></details>
   </div></section>

   <section id="csr26" data-narrative-section="03" className="section credits-section" aria-labelledby="credits-title"><div className="container narrative-copy">
    <Eyebrow>{t(copy['5'][0])}</Eyebrow><h2 id="credits-title">{t(copy['5'][1])}</h2>
    {paragraphs(copy['5'].slice(2,6))}
    <div className="credit-grid narrative-credits">
     <article className="credit-card"><Eyebrow>{t(copy['5'][6])}</Eyebrow><h3>{t(copy['5'][7])}</h3>{paragraphs(copy['5'].slice(8,10))}</article>
     <article className="credit-card"><Eyebrow>{t(copy['5'][10])}</Eyebrow><h3>{t(copy['5'][11])}</h3><p>{t(copy['5'][12])}</p></article>
     <article className="credit-card"><Eyebrow>{t(copy['5'][13])}</Eyebrow><h3>{t(copy['5'][14])}</h3><p>{t(copy['5'][15])}</p></article>
    </div>
    {external('https://corsairgroup.com/pyrolysis/',copy['5'][16])}
   </div></section>

   <section id="como-funciona" data-narrative-section="04" className="section process process-optimized" aria-labelledby="process-title"><div className="container narrative-copy">
    <Eyebrow>{t(copy['6'][0])}</Eyebrow><h2 id="process-title">{t(copy['6'][1])}</h2>
    {paragraphs(copy['6'].slice(2,4))}
    <ol className="steps narrative-steps">{[4,6,8,10].map((index,i)=>{const Icon=stepIcons[i];return <li className="step" key={index}><div className="step-top"><Icon size={25} aria-hidden="true" /></div><div className="step-line" aria-hidden="true"><span /></div><h3>{t(copy['6'][index])}</h3><p>{t(copy['6'][index+1])}</p></li>;})}</ol>
    <div id="organizaciones" className="narrative-uses"><Eyebrow>{t(copy['7'][0])}</Eyebrow><h3>{t(copy['7'][1])}</h3><p>{t(copy['7'][2])}</p><Eyebrow>{t(copy['7'][3])}</Eyebrow>{paragraphs(copy['7'].slice(4))}</div>
    <div className="credit-grid narrative-use-grid">
     <article className="credit-card"><Eyebrow>{t(copy['8'][0])}</Eyebrow><h3>{t(copy['8'][1])}</h3>{paragraphs(copy['8'].slice(2))}</article>
     <article className="credit-card"><Eyebrow>{t(copy['9'][0])}</Eyebrow><h3>{t(copy['9'][1])}</h3>{paragraphs(copy['9'].slice(2,5))}<h3>{t(copy['9'][5])}</h3><h4>{t(copy['9'][6])}</h4><p>{t(copy['9'][7])}</p>{external('https://www.lbank.com/',copy['9'][8])}</article>
    </div>
   </div></section>

   <section id="transparencia" data-narrative-section="05" className="section documentation" aria-labelledby="value-title"><div className="container narrative-copy">
    <Eyebrow light>{t(copy['10'][0])}</Eyebrow><h2 id="value-title">{t(copy['10'][1])}</h2>{paragraphs(copy['10'].slice(2))}
    <div className="document-grid narrative-value-grid">{(['11','12','13'] as const).map(group=><article className="document-card" key={group}><Eyebrow light>{t(copy[group][0])}</Eyebrow><h3>{t(copy[group][1])}</h3>{paragraphs(copy[group].slice(2))}</article>)}</div>
    <aside className="narrative-warning" aria-labelledby="warning-title"><h3 id="warning-title">{t(copy['14'][0])}</h3>{paragraphs(copy['14'].slice(1))}</aside>
   </div></section>

   <section id="preguntas" data-narrative-section="06" className="section faq" aria-labelledby="faq-title"><div className="container faq-layout">
    <div><Eyebrow>{t(copy['15'][0])}</Eyebrow><h2 id="faq-title">{t(copy['15'][1])}</h2></div>
    <div className="faq-list">{copy['15'].slice(2).map((question,index)=><details key={question}><summary><span className="faq-number">0{index+1}</span><span>{t(question)}</span><span className="faq-toggle" aria-hidden="true">+</span></summary><p><a className="text-link" href={faqTargets[index]}>{t(faqLabels[index])}<ArrowUpRight size={16} aria-hidden="true" /></a></p></details>)}</div>
   </div></section>

   <section id="contacto" className="section contact contact-optimized" aria-labelledby="contact-title"><div className="container contact-layout">
    <div className="contact-copy"><Eyebrow>{t(copy['16'][0])}</Eyebrow><h2 id="contact-title">{t(copy['16'][1])}</h2>{paragraphs(copy['16'].slice(2,4))}
     <div className="about-actions"><Button>{t(copy['16'][4])}</Button><ProfessionalLinks /></div>
     <figure className="portrait-panel journey-portrait" id="nuria"><Image src="/images/ocean.webp" alt="" fill sizes="(max-width: 900px) calc(100vw - 44px), 500px" /><div className="portrait-overlay" /><div className="portrait-person"><Image src="/images/nuria-cutout.webp" alt={t('Núria Gelabert sonriendo y aplaudiendo')} fill sizes="(max-width: 900px) calc(100vw - 44px), 500px" /></div><figcaption className="portrait-identity"><strong>Núria Gelabert</strong><span>Senior Coordinator | Corsair Group</span></figcaption></figure>
     <p>{t(copy['17'][0])}</p>
    </div><ContactForm />
   </div></section>
  </main><Footer narrative />
 </>;
}
