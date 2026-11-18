import {preferredLocale} from '../src/config/language.mjs';
export default function handler(req,res){
 const url=new URL(req.url,'https://local.invalid');const journey=url.searchParams.get('__document')==='journey';url.searchParams.delete('__document');
 const lang=preferredLocale(req.headers['accept-language'],req.headers.cookie);const path=`/${lang}/${journey?'del-carbono-al-plastico/':''}`;
 res.writeHead(307,{Location:path+(url.searchParams.size?'?'+url.searchParams.toString():''),Vary:'Accept-Language, Cookie','Cache-Control':'private, no-store'});res.end();
}
