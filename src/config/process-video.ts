import type {Locale} from '../editorial/routes';
export const processVideo={
 es:{src:'/video/como-funciona-corsair-es.mp4',poster:'/video/poster-es.jpg',title:'Cómo funciona el reciclaje de plástico de Corsair',description:'Recreación ilustrativa del proceso de reciclaje de plástico: preparación, pirólisis y recuperación de aceite para nuevos procesos industriales.',caption:'Reciclaje de plástico de Corsair: recreación ilustrativa del proceso.'},
 en:{src:'/video/como-funciona-corsair-en.mp4',poster:'/video/poster-en.jpg',title:'How Corsair’s plastic recycling works',description:'An illustrative recreation of plastic recycling: preparation, pyrolysis and oil recovery for new industrial processes.',caption:'Corsair’s plastic recycling: an illustrative recreation of the process.'}
} as const;

export function videoSchema(lang:Locale,origin:string,uploadDate?:string){
 const video=processVideo[lang];
 // Set the actual first publication date when publishing; never infer it from file timestamps.
 const verifiedDate=uploadDate&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(uploadDate)&&Number.isFinite(Date.parse(uploadDate))?uploadDate:undefined;
 return {'@context':'https://schema.org','@type':'VideoObject','@id':origin+video.src+'#video',name:video.title,description:video.description,inLanguage:lang,thumbnailUrl:[origin+video.poster],contentUrl:origin+video.src,duration:'PT1M8S',width:1920,height:1080,isFamilyFriendly:true,...(verifiedDate?{uploadDate:verifiedDate}:{})};
}
