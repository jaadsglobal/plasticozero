// Browser negotiation is used exclusively for language-neutral entry URLs.
export function preferredLocale(header='',cookie=''){
 const saved=cookie.match(/(?:^|;\s*)ng-language=(es|en)(?:;|$)/)?.[1];if(saved)return saved;
 const ordered=header.split(',').map((part,index)=>{const [tag,...params]=part.trim().split(';');const quality=params.find(v=>v.trim().startsWith('q='));return {tag:tag.toLowerCase().split('-')[0],q:quality?Number(quality.trim().slice(2)):1,index}}).filter(v=>v.tag&&Number.isFinite(v.q)&&v.q>0&&v.q<=1).sort((a,b)=>b.q-a.q||a.index-b.index);
 return ordered[0]?.tag==='es'?'es':'en';
}
