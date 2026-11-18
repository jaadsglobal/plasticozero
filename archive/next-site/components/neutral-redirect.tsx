'use client';
import { useEffect } from 'react';
export function NeutralRedirect() {
 useEffect(() => {
   let saved: string | null = null;
   try { saved = localStorage.getItem('ng-language'); } catch {}
   const locale = saved === 'es' || saved === 'en' ? saved : navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
   location.replace(`/${locale}${location.pathname}${location.search}${location.hash}`);
 }, []);
 return <main className="container legal-main"><h1>Núria Gelabert</h1><nav aria-label="Language / Idioma"><a href="/es/" lang="es">Español</a> | <a href="/en/" lang="en">English</a></nav></main>;
}
