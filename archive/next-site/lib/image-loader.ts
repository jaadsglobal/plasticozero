'use client';
import type { ImageLoaderProps } from 'next/image';

// Variantes locales generadas en build; no necesita servidor de imágenes ni CDN externo.
export default function imageLoader({ src, width }: ImageLoaderProps) {
  const name = src.match(/^\/images\/(waves|ocean|plastic|nuria-cutout)\.webp$/)?.[1];
  if (!name) return src;
  const sizes = ['plastic', 'nuria-cutout'].includes(name) ? [480, 768, 1000] : [480, 768, 1024, 1600];
  const size = sizes.find(size => size >= width) || sizes[sizes.length - 1];
  return `/images/responsive/${name}-${size}.webp`;
}
