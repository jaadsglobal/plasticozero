'use client';
import { useRef, useState, type SyntheticEvent } from 'react';
import { useI18n } from './i18n-provider';
import { chartPoints, renderCarbonSvg, formatEuro, carbonHistory } from '@/lib/carbon-chart.mjs';

export function CarbonChart({ embedded = false }: { embedded?: boolean }) {
 const { locale, t } = useI18n();
 const region = useRef<HTMLDivElement>(null);
 const [active, setActive] = useState<{ index: number; left: number; top: number } | null>(null);
 const selected = active ? chartPoints[active.index] : null;
 function showPoint(event: SyntheticEvent) {
  const point = (event.target as Element).closest<SVGCircleElement>('[data-carbon-index]');
  const viewport = region.current;
  if (!point || !viewport) return;
  const index = Number(point.dataset.carbonIndex);
  if (!Number.isInteger(index) || !chartPoints[index]) return;
  const box = point.getBoundingClientRect();
  const bounds = viewport.getBoundingClientRect();
  setActive({ index, left: Math.min(Math.max(box.x + box.width / 2 - bounds.x + viewport.scrollLeft, 120), viewport.scrollWidth - 120), top: box.y - bounds.y + viewport.scrollTop });
 }
 const Wrapper = embedded ? 'div' : 'section';
 return <Wrapper id={embedded ? "carbon-graphic" : "carbono"} className={embedded ? "narrative-chart" : "section carbon-section"} aria-labelledby="carbon-title"><div className={embedded ? undefined : "container"}>
  {!embedded && <p className="eyebrow">{t('Contexto / Mercado del carbono')}</p>}
  <h2 id="carbon-title" className="sr-only">{t('Evolución histórica del precio del carbono en Europa.')}</h2>
  <figure className="carbon-figure">
   <div className="carbon-scroll" ref={region} role="region" tabIndex={0} aria-label={t('Precio de los permisos de emisión')}
    onPointerOver={showPoint} onClick={showPoint} onFocusCapture={showPoint}
    onPointerLeave={() => { if (!region.current?.contains(document.activeElement) || !document.activeElement?.hasAttribute('data-carbon-index')) setActive(null); }}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setActive(null); }}
    onKeyDown={event => {
     if (event.key === 'Escape') { setActive(null); return; }
     const point = (event.target as Element).closest<SVGCircleElement>('[data-carbon-index]');
     if (!point) return;
     if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showPoint(event); }
     if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = (Number(point.dataset.carbonIndex) + (event.key === 'ArrowRight' ? 1 : -1) + chartPoints.length) % chartPoints.length;
      region.current?.querySelector<SVGCircleElement>(`[data-carbon-index="${next}"]`)?.focus();
     }
    }}>
    <div dangerouslySetInnerHTML={{ __html: renderCarbonSvg(locale, t, { interactive: true }) }} />
    {active && selected && <div className="carbon-tooltip" role="tooltip" style={{ left: active.left, top: active.top }}>
     {selected.year}{selected.kind === 'snapshot' ? '*' : ''}<strong>{formatEuro(selected.price, locale)}</strong><span>{t(selected.kind === 'snapshot' ? 'dato puntual' : 'precio medio anual')}</span>
    </div>}
   </div>
   <figcaption>{t('Los datos de 2013 a 2024 se han contrastado con el informe ETC CM 2025/06, sección 1.2. El valor de 2026 (88,09 €) procede de la imagen facilitada y está pendiente de verificación con una fuente de mercado.')}</figcaption>
  </figure>
  <p className="carbon-scroll-hint">{t('Desliza horizontalmente para ver toda la gráfica.')}</p>
  <div className="carbon-actions"><a href={carbonHistory.historicalSource} target="_blank" rel="noopener noreferrer">{t('Consultar el informe original')}</a><a href={`/charts/carbon-history-${locale}.svg`} download>{t('Descargar gráfica en SVG')}</a><details><summary>{t('Ver los datos representados')}</summary><div className="carbon-table"><table><thead><tr><th scope="col">{t('Año')}</th><th scope="col">{t('Precio (EUR)')}</th><th scope="col">{t('Tipo de dato')}</th></tr></thead><tbody>{chartPoints.map((point,index)=><tr key={index}><td>{point.year}{point.kind === 'snapshot' ? '*' : ''}</td><td>{formatEuro(point.price,locale)}</td><td>{t(point.kind === 'snapshot' ? 'dato puntual' : 'precio medio anual')}</td></tr>)}</tbody></table></div></details></div>
 </div></Wrapper>;
}
