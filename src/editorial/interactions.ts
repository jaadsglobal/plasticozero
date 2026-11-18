export {};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches;
// The animation now starts automatically; discard the retired button preference.
try{localStorage.removeItem('ng-motion')}catch{}
function motion(){document.documentElement.dataset.motion=paused?'paused':'running';window.dispatchEvent(new Event('ng-motion'))}
motion();
reduced.addEventListener('change',()=>{paused=reduced.matches;motion()});
const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');reveal.unobserve(entry.target)}}),{threshold:.08});
if(!paused)document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el=>{el.classList.add('reveal-ready');reveal.observe(el)});
document.querySelector('[data-back-top]')?.addEventListener('click',event=>{event.preventDefault();window.scrollTo({top:0,behavior:paused?'instant':'smooth'})});
const reactor=document.querySelector('[data-reactor]');
if(reactor){const steps=Array.from(reactor.querySelectorAll<HTMLElement>('[data-reactor-step]'));function activate(index:string){reactor!.querySelectorAll('[data-reactor-point]').forEach(point=>point.classList.toggle('active',point.getAttribute('data-reactor-point')===index));reactor!.querySelectorAll('[data-reactor-button]').forEach(button=>button.setAttribute('aria-pressed',String(button.getAttribute('data-reactor-button')===index)));steps.forEach(step=>step.classList.toggle('active',step.dataset.reactorStep===index));reactor!.setAttribute('data-active-step',index)}activate('0');
const observer=new IntersectionObserver(entries=>{const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);if(visible.length)activate((visible[0].target as HTMLElement).dataset.reactorStep!)},{rootMargin:'-20% 0px -45% 0px',threshold:[0,.3,.6]});if(!reactor.hasAttribute('data-reactor-compact'))steps.forEach(step=>observer.observe(step));reactor.querySelectorAll<HTMLButtonElement>('[data-reactor-button]').forEach(button=>button.addEventListener('click',()=>{const index=button.dataset.reactorButton!;activate(index);document.getElementById('reactor-step-'+index)?.scrollIntoView({block:'center',behavior:paused?'instant':'smooth'})}));}
const form=document.querySelector<HTMLFormElement>('[data-contact-form]');
if(form){function inquiry(){const type=(form!.querySelector('[name=type]:checked') as HTMLInputElement|null)?.value||'individual';for(const name of ['company','role']){const input=form!.elements.namedItem(name) as HTMLInputElement;input.required=type!=='individual';input.setCustomValidity('');const optional=input.closest('label')?.querySelector('[data-optional]');if(optional)optional.textContent=type==='individual'?(document.documentElement.lang==='es'?' (opcional)':' (optional)'):''}}form.querySelectorAll('[name=type]').forEach(input=>input.addEventListener('change',inquiry));inquiry()}
const filters=document.querySelectorAll<HTMLButtonElement>('[data-news-filter]');filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));let count=0;document.querySelectorAll<HTMLElement>('[data-news-tag]').forEach(card=>{card.hidden=button.dataset.newsFilter!=='all'&&button.dataset.newsFilter!==card.dataset.newsTag;if(!card.hidden)count++});const empty=document.querySelector<HTMLElement>('[data-news-empty]');if(empty)empty.hidden=count>0}));
const globe=document.querySelector<HTMLElement>('[data-globe]');
if(globe){const canvas=globe.querySelector<HTMLCanvasElement>('canvas')!;const fallback=globe.querySelector<SVGElement>('[data-globe-fallback]')!;const status=globe.querySelector<HTMLElement>('[data-globe-status]')!;
const staticGlobe=()=>{canvas.hidden=true;fallback.removeAttribute('hidden');status.textContent='';globe.dataset.globeState='static'};
if(reduced.matches){staticGlobe()}else{
const start=async()=>{try{
const gl=canvas.getContext('webgl2',{alpha:true,antialias:false});if(!gl){staticGlobe();return}
const {default:createGlobe}=await import('cobe');let phi=-Math.PI/2-2.17*Math.PI/180,theta=41.39*Math.PI/180;let width=globe.clientWidth;let drag:number|null=null,lastX=0;let dragging=false;let animation=0;let visible=true;
const instance=createGlobe(canvas,{width,height:width,phi,theta,mapSamples:10000,mapBrightness:3,baseColor:[.028,.114,.21],markerColor:[.086,.553,.69],glowColor:[.88,.94,.91],diffuse:1.5,dark:0,devicePixelRatio:Math.min(devicePixelRatio,1.5),opacity:1,markers:[{location:[41.39,2.17],size:.07},{location:[61.86,25.19],size:.065},{location:[13.75,100.5],size:.065}]});
canvas.hidden=false;fallback.setAttribute('hidden','');status.textContent='';globe.dataset.globeState='interactive';
function tick(){if(!paused&&!dragging&&visible){phi+=.0018;instance.update({phi,theta})}animation=requestAnimationFrame(tick)}tick();
canvas.addEventListener('pointerdown',event=>{drag=event.pointerId;lastX=event.clientX;dragging=true;canvas.setPointerCapture(event.pointerId)});canvas.addEventListener('pointermove',event=>{if(drag===null)return;phi+=(event.clientX-lastX)/140;lastX=event.clientX;instance.update({phi,theta})});const release=()=>{drag=null;dragging=false};canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);canvas.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)){event.preventDefault();phi+=event.key==='ArrowLeft'?-.15:event.key==='ArrowRight'?.15:0;theta=Math.max(-1,Math.min(1,theta+(event.key==='ArrowUp'?.1:event.key==='ArrowDown'?-.1:0)));instance.update({phi,theta})}});
const resize=new ResizeObserver(()=>{width=canvas.getBoundingClientRect().width;instance.update({width,height:width})});resize.observe(canvas);const visibility=new IntersectionObserver(([entry])=>visible=entry.isIntersecting);visibility.observe(canvas);
canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();cancelAnimationFrame(animation);resize.disconnect();visibility.disconnect();instance.destroy();staticGlobe()});
reduced.addEventListener('change',()=>{if(reduced.matches){cancelAnimationFrame(animation);instance.destroy();resize.disconnect();visibility.disconnect();staticGlobe()}});window.addEventListener('pagehide',()=>{cancelAnimationFrame(animation);instance.destroy();resize.disconnect();visibility.disconnect()},{once:true});
}catch{staticGlobe()}};
const loadWhenVisible=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting&&entry.intersectionRatio>=.3)){loadWhenVisible.disconnect();if('requestIdleCallback' in window)window.requestIdleCallback(()=>void start(),{timeout:1800});else setTimeout(()=>void start(),150)}},{threshold:.3});loadWhenVisible.observe(globe.querySelector('.globe-stage')!);
}}

const menuDialog=document.querySelector<HTMLElement>('#mobile-menu');const menuButton=document.querySelector<HTMLButtonElement>('.menu-toggle');
const dismissMenu=()=>{if(!menuDialog||!menuButton)return;menuDialog.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label',menuButton.dataset.openLabel!);menuButton.querySelector('path')?.setAttribute('d','M4 6h16M4 12h16M4 18h16');menuButton.focus()};
document.querySelector('[data-menu-close]')?.addEventListener('click',dismissMenu);
menuButton?.addEventListener('click',()=>{if(menuDialog&&!menuDialog.hidden){menuDialog.removeAttribute('style');menuDialog.querySelector<HTMLButtonElement>('[data-menu-close]')?.focus()}});
menuDialog?.addEventListener('keydown',event=>{if(event.key!=='Tab')return;const items=Array.from(menuDialog.querySelectorAll<HTMLElement>('a,button')).filter(el=>el.getClientRects().length);const first=items[0],last=items.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus()}});

// Keep the fixed mobile action clear of the form once the visitor reaches contact.
const homeContact=document.querySelector('#contacto');const mobileBooking=document.querySelector<HTMLElement>('.mobile-booking');
if(homeContact&&mobileBooking)new IntersectionObserver(([entry])=>{mobileBooking.hidden=entry.isIntersecting},{threshold:0}).observe(homeContact);

// Preserve links into content now presented as optional technical detail or accordions.
function revealHashDetails(){
 let id='';try{id=decodeURIComponent(location.hash.slice(1))}catch{return}
 const target=document.getElementById(id);if(!target)return;
 let detail=target.closest('details');let opened=false;
 while(detail){if(!detail.open){detail.open=true;opened=true}detail=detail.parentElement?.closest('details')||null}
 if(opened)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
}
revealHashDetails();window.addEventListener('hashchange',revealHashDetails);
