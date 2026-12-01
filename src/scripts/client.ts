export {};
import './language-navigation';
import './preserve-acronyms';
import {isFormReceipt,readFormReceipt} from './form-receipt';
const body=document.body;
const lang=body.dataset.lang==='en'?'en':'es';
const store={get:(key:string)=>{try{return sessionStorage.getItem(key)}catch{return null}},set:(key:string,value:string)=>{try{sessionStorage.setItem(key,value)}catch{}}};
const query=new URLSearchParams(location.search);
const attribution=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','li_fat_id','gclid'];
const carried:Record<string,string>=(()=>{try{return JSON.parse(store.get('ng-attribution')||'{}')}catch{return {}}})();
for(const key of attribution){const value=query.get(key);if(value)carried[key]=value.slice(0,250)}
if(!carried.landing_page)carried.landing_page=location.origin+location.pathname;
store.set('ng-attribution',JSON.stringify(carried));
const menu=document.querySelector<HTMLButtonElement>('.menu-toggle');const nav=document.querySelector<HTMLElement>('#mobile-menu');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?menu.dataset.closeLabel!:menu.dataset.openLabel!);if(nav)nav.hidden=!open});
nav?.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu){closePageMenu();nav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label',menu.dataset.openLabel!);menu.focus()}});
// The hamburger contains website pages; section links stay in the current page navigation.
const headerRow=document.querySelector<HTMLElement>('.header-inner');
function closePageMenu(){if(!menu||!nav)return;nav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label',menu.dataset.openLabel!);const path=menu.querySelector('path');path?.setAttribute('d','M4 6h16M4 12h16M4 18h16')}
function fitPageMenu(){if(nav&&headerRow)nav.style.maxHeight=Math.max(160,innerHeight-headerRow.getBoundingClientRect().bottom)+'px'}
menu?.addEventListener('click',()=>{fitPageMenu();const path=menu.querySelector('path');path?.setAttribute('d',menu.getAttribute('aria-expanded')==='true'?'M6 6l12 12M6 18 18 6':'M4 6h16M4 12h16M4 18h16')});
window.addEventListener('resize',fitPageMenu);
nav?.addEventListener('click',event=>{const link=(event.target as Element).closest<HTMLAnchorElement>('a');if(!link)return;closePageMenu();if(link.hasAttribute('data-section-link')){const target=document.getElementById(link.hash.slice(1));if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true})}}});
document.addEventListener('click',event=>{if(nav&&!nav.hidden&&!nav.contains(event.target as Node)&&!menu?.contains(event.target as Node))closePageMenu()});
document.addEventListener('click',event=>{const link=(event.target as Element).closest<HTMLAnchorElement>('a[data-section-link]');if(!link)return;link.closest('details.section-navigation-details')?.removeAttribute('open');const target=document.getElementById(link.hash.slice(1));if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true})}});
document.querySelectorAll<HTMLAnchorElement>('[data-contact-interest]').forEach(link=>link.addEventListener('click',()=>{if(link.dataset.contactInterest)store.set('ng-contact-interest',link.dataset.contactInterest)}));
// Preserve attribution in session storage, not in canonical or internal URLs.
const form=document.querySelector<HTMLFormElement>('[data-contact-form]');
if(form){
 const interest=form.querySelector<HTMLSelectElement>('[data-inquiry-interest]');const capitalNote=form.querySelector<HTMLElement>('[data-capital-information]');
 function updateInterestNote(){if(!interest||!capitalNote)return;const informational=interest.value==='corsair-capital-info';capitalNote.hidden=!informational;if(informational)interest.setAttribute('aria-describedby',capitalNote.id);else interest.removeAttribute('aria-describedby')}
 const preferredInterest=store.get('ng-contact-interest');if(preferredInterest&&interest&&Array.from(interest.options).some(option=>option.value===preferredInterest)){interest.value=preferredInterest;try{sessionStorage.removeItem('ng-contact-interest')}catch{}}
 interest?.addEventListener('change',updateInterestNote);updateInterestNote();
 for(const key of [...attribution,'landing_page','lang']){const input=form.elements.namedItem(key) as HTMLInputElement|null;if(input)input.value=key==='lang'?lang:carried[key]||''}
 form.addEventListener('invalid',event=>{const field=event.target as HTMLInputElement;if(!field.validity.customError)field.setCustomValidity(field.validity.typeMismatch?form.dataset.emailError!:form.dataset.required!)},true);
 form.addEventListener('input',event=>{const field=event.target as HTMLInputElement;field.setCustomValidity?.('');const status=form.querySelector('.form-status');if(status)status.textContent=''});
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(form.dataset.busy==='true')return;
  const data=new FormData(form);if(data.get('website'))return;
  const status=form.querySelector<HTMLElement>('.form-status')!;const button=form.querySelector<HTMLButtonElement>('[type=submit]')!;
  if(!form.dataset.endpoint){return}
  const payload=Object.fromEntries(data.entries());payload.privacy=String(data.get('privacy')==='on');
  for(const name of ['name']){const field=form.elements.namedItem(name) as HTMLInputElement|HTMLTextAreaElement;if(field.required&&!field.value.trim()){field.setCustomValidity(form.dataset.required!);field.reportValidity();return}}
  for(const key of ['ng-lead-receipt','ng-lead-name','ng-lead-confirmed','ng-lead-pending']){try{sessionStorage.removeItem(key)}catch{}}
  form.dataset.busy='true';button.disabled=true;button.textContent=form.dataset.sendingLabel!;status.textContent='';
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),15000);
  try{
   const response=await fetch(form.dataset.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,privacy:true}),credentials:'omit',signal:controller.signal});
   const receipt=await readFormReceipt(response);
   store.set('ng-lead-receipt',JSON.stringify({receipt,thanksPath:form.dataset.thanks,confirmedAt:Date.now()}));
   store.set('ng-lead-pending',receipt.submissionId);store.set('ng-lead-confirmed','true');
   store.set('ng-lead-name',String(data.get('name')||'').trim().slice(0,100));
   location.assign(form.dataset.thanks!);
  }catch{status.textContent=form.dataset.sendError!;button.disabled=false;button.textContent=form.dataset.sendLabel!;form.dataset.busy='false'}finally{clearTimeout(timeout)}
 });
 const submitButton=form.querySelector<HTMLButtonElement>('[type=submit]');if(submitButton)submitButton.disabled=!form.dataset.endpoint;
}
const heading=document.querySelector<HTMLElement>('[data-thanks-heading]');
let confirmedThanks=false;
if(heading){
 let saved:unknown;try{saved=JSON.parse(store.get('ng-lead-receipt')||'null')}catch{}
 if(saved&&typeof saved==='object'){
  const entry=saved as Record<string,unknown>;
  // One-use confirmation, scoped to the destination and a recent local submission.
  confirmedThanks=isFormReceipt(entry.receipt)&&entry.thanksPath===location.pathname
   &&typeof entry.confirmedAt==='number'&&entry.confirmedAt<=Date.now()&&Date.now()-entry.confirmedAt<15*60*1000;
 }
 const name=store.get('ng-lead-name')?.replace(/[\u0000-\u001f]/g,'').trim().slice(0,100);
 for(const key of ['ng-lead-receipt','ng-lead-name']){try{sessionStorage.removeItem(key)}catch{}}
 if(confirmedThanks){
  heading.textContent=name?heading.dataset.personal!.replace('{name}',name):heading.dataset.confirmed!;
  document.querySelectorAll<HTMLElement>('[data-thanks-confirmed]').forEach(el=>el.hidden=false);
  document.querySelectorAll<HTMLElement>('[data-thanks-neutral]').forEach(el=>el.hidden=true);
 }else{
  for(const key of ['ng-lead-confirmed','ng-lead-pending']){try{sessionStorage.removeItem(key)}catch{}}
 }
 // Legacy name parameters never establish receipt and must not remain in the URL.
 if(query.has('n')){query.delete('n');history.replaceState(null,'',location.pathname+(query.size?'?'+query.toString():'')+location.hash)}
}
type Consent={analytics:boolean;ads:boolean;external:boolean};
let consent:Consent={analytics:false,ads:false,external:false};let saved=false;
try{const value=localStorage.getItem('ng-consent-v2');if(value){const parsed=JSON.parse(value);consent={analytics:parsed.analytics===true,ads:parsed.ads===true,external:parsed.external===true};saved=true}}catch{}
const banner=document.querySelector<HTMLElement>('[data-cookie-banner]');const options=banner?.querySelector<HTMLElement>('.cookie-options');
const dataLayer=()=>((window as unknown as {dataLayer:unknown[]}).dataLayer||=[]);
const gtag=(...args:unknown[])=>{const fn=(window as unknown as {gtag:(...args:unknown[])=>void}).gtag;fn?.(...args)};
let loaded=false;
function measureLead(){if(confirmedThanks&&body.dataset.page==='thanks'&&store.get('ng-lead-confirmed')==='true'&&store.get('ng-lead-pending')&&consent.analytics){dataLayer().push({event:'generate_lead',lang,page_location:location.origin+location.pathname});store.set('ng-lead-pending','')}}
function apply(){
 gtag('consent','update',{analytics_storage:consent.analytics?'granted':'denied',ad_storage:consent.ads?'granted':'denied',ad_user_data:consent.ads?'granted':'denied',ad_personalization:consent.ads?'granted':'denied',functionality_storage:consent.external?'granted':'denied',personalization_storage:'denied',security_storage:'denied'});
 if((consent.analytics||consent.ads)&&body.dataset.gtm&&!loaded){loaded=true;dataLayer().push({'gtm.start':Date.now(),event:'gtm.js',page_location:location.origin+location.pathname});const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(body.dataset.gtm);document.head.append(script)}
 if(consent.external){document.querySelectorAll<HTMLIFrameElement>('[data-calendar-src]').forEach(frame=>{if(!frame.src)frame.src=frame.dataset.calendarSrc!;frame.hidden=false;document.querySelector<HTMLElement>('[data-calendar-load]')?.setAttribute('hidden','')})}else{document.querySelectorAll<HTMLIFrameElement>('[data-calendar-src]').forEach(frame=>{frame.removeAttribute('src');frame.hidden=true});document.querySelector<HTMLElement>('[data-calendar-load]')?.removeAttribute('hidden')}
 measureLead();
}
function save(){try{localStorage.setItem('ng-consent-v2',JSON.stringify(consent));saved=true}catch{}apply();if(banner)banner.hidden=true;const status=banner?.querySelector<HTMLElement>('.cookie-status');if(status)status.textContent=status.dataset.savedLabel!}
function showSettings(){if(banner)banner.hidden=false;if(options)options.hidden=false;for(const key of ['analytics','ads','external'] as const){const input=options?.querySelector<HTMLInputElement>(`[name="${key}"]`);if(input)input.checked=consent[key]}banner?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
document.querySelectorAll('[data-cookie-settings]').forEach(button=>button.addEventListener('click',showSettings));
banner?.querySelectorAll<HTMLButtonElement>('[data-consent]').forEach(button=>button.addEventListener('click',()=>{const action=button.dataset.consent;if(action==='configure'){showSettings();return}if(action==='accept')consent={analytics:true,ads:true,external:true};if(action==='reject')consent={analytics:false,ads:false,external:false};if(action==='save')for(const key of ['analytics','ads','external'] as const)consent[key]=options?.querySelector<HTMLInputElement>(`[name="${key}"]`)?.checked===true;save()}));
document.querySelector('[data-calendar-load]')?.addEventListener('click',()=>{consent.external=true;save()});
if(banner&&saved)banner.hidden=true;apply();

const header=document.querySelector('.header');const hero=document.querySelector('#inicio');
if(header&&hero){new IntersectionObserver(([entry])=>header.classList.toggle('header-scrolled',!entry.isIntersecting)).observe(hero)}else header?.classList.add('header-scrolled');
document.querySelectorAll<HTMLElement>('[data-carbon-chart]').forEach(region=>{
 const tooltip=region.querySelector<HTMLElement>('.carbon-tooltip')!;
 function show(point:Element|null){if(!point)return;const label=point.getAttribute('aria-label')||'';const [year,price,kind]=label.split(' · ');const box=point.getBoundingClientRect(),bounds=region.getBoundingClientRect();tooltip.querySelector('[data-carbon-year]')!.textContent=year;tooltip.querySelector('[data-carbon-price]')!.textContent=price;tooltip.querySelector('[data-carbon-kind]')!.textContent=kind;tooltip.style.left=Math.min(Math.max(box.x+box.width/2-bounds.x+region.scrollLeft,120),region.scrollWidth-120)+'px';tooltip.style.top=(box.y-bounds.y+region.scrollTop)+'px';tooltip.hidden=false;}
 const point=(event:Event)=>(event.target as Element).closest('[data-carbon-index]');
 region.addEventListener('pointerover',event=>show(point(event)));region.addEventListener('focusin',event=>show(point(event)));region.addEventListener('click',event=>show(point(event)));
 region.addEventListener('pointerleave',()=>{if(!region.contains(document.activeElement)||!document.activeElement?.hasAttribute('data-carbon-index'))tooltip.hidden=true});
 region.addEventListener('focusout',event=>{if(!region.contains((event as FocusEvent).relatedTarget as Node|null))tooltip.hidden=true});
 region.addEventListener('keydown',event=>{if(event.key==='Escape'){tooltip.hidden=true;return}const current=point(event);if(!current)return;if(event.key==='Enter'||event.key===' '){event.preventDefault();show(current)}if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();const nodes=Array.from(region.querySelectorAll<SVGCircleElement>('[data-carbon-index]'));nodes[(nodes.indexOf(current as SVGCircleElement)+(event.key==='ArrowRight'?1:-1)+nodes.length)%nodes.length]?.focus()}});
});

document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav&&!nav.hidden&&menu){closePageMenu();nav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label',menu.dataset.openLabel!);menu.focus()}});
