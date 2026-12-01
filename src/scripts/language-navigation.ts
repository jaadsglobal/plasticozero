const positionKey='ng-language-position';
type ReadingPosition={path:string;section:string|null;offset:number;progress:number;savedAt:number};

document.querySelectorAll<HTMLAnchorElement>('[data-language]').forEach(link=>link.addEventListener('click',event=>{
 if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const locale=link.dataset.language!;
 try{localStorage.setItem('ng-language',locale)}catch{}
 try{document.cookie=`ng-language=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol==='https:'?'; Secure':''}`}catch{}
 const target=new URL(link.href);target.search=location.search;target.hash=location.hash;link.href=target.href;
 const readingLine=(document.querySelector('.header')?.getBoundingClientRect().bottom||0)+24;
 const sections=Array.from(document.querySelectorAll<HTMLElement>('main section[id],main article[id]'));
 const section=sections.filter(el=>el.getBoundingClientRect().top<=readingLine).at(-1);
 const availableScroll=Math.max(0,document.documentElement.scrollHeight-innerHeight);
 const position:ReadingPosition={path:target.pathname,section:section?.id||null,offset:section?-section.getBoundingClientRect().top:scrollY,progress:availableScroll?scrollY/availableScroll:0,savedAt:Date.now()};
 try{sessionStorage.setItem(positionKey,JSON.stringify(position))}catch{}
}));

async function restoreReadingPosition(){
 let position:ReadingPosition;
 try{
  const saved=sessionStorage.getItem(positionKey);if(!saved)return;
  sessionStorage.removeItem(positionKey);position=JSON.parse(saved);
 }catch{return}
 if(position.path!==location.pathname||Date.now()-position.savedAt>30000)return;
 await document.fonts.ready;
 await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
 const section=position.section?document.getElementById(position.section):null;
 const top=section?section.getBoundingClientRect().top+scrollY+position.offset:Math.max(0,document.documentElement.scrollHeight-innerHeight)*position.progress;
 window.scrollTo({top:Math.max(0,top),behavior:'instant'});
}
void restoreReadingPosition();
