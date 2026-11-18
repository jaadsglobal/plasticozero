import { ImageResponse } from 'next/og';
export const alt = 'Núria Gelabert · Recuperación de plástico. Corsair Group y créditos CSR26.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';
export default function Image() {
  return new ImageResponse(<div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', background: '#061a2c', color: 'white', padding: '65px 75px' }}><div style={{ display: 'flex', fontSize: 23, letterSpacing: 4 }}>NÚRIA GELABERT<span style={{ color: '#15c4b8' }}>.</span></div><div style={{ display: 'flex', fontSize: 14, letterSpacing: 3, color: '#9ae1d6', marginTop: 30 }}>RECUPERACIÓN DE PLÁSTICO · SOSTENIBILIDAD</div><div style={{ display: 'flex', flexDirection: 'column', fontSize: 64, lineHeight: 1.15, letterSpacing: -2, marginTop: 36 }}><span>Recuperación de plástico.</span><span style={{ color: '#9ae1d6' }}>Corsair Group y créditos CSR26.</span></div><div style={{ display: 'flex', color: '#bed0d6', fontSize: 20, marginTop: 50 }}>Senior Coordinator | Corsair Group</div><div style={{ display: 'flex', width: '100%', height: 3, background: '#15c4b8', marginTop: 'auto' }} /></div>, size);
}
