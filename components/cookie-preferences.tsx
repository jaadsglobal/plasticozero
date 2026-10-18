'use client';
import { useEffect, useState } from 'react';
import { readConsent, saveConsent } from '@/lib/consent';
export function CookiePreferences() {
  const [state, setState] = useState('Sin preferencia guardada.');
  useEffect(() => { const value = readConsent(); if (value) setState(value === 'accepted' ? 'Preferencia guardada: analítica permitida.' : 'Preferencia guardada: analítica rechazada.'); }, []);
  function update(accepted: boolean) { if (!saveConsent(accepted)) { setState('Tu navegador no permite guardar esta preferencia. La analítica permanece desactivada.'); return; } setState(accepted ? 'Preferencia guardada: analítica permitida. No hay proveedores de analítica activos.' : 'Preferencia guardada: analítica rechazada.'); }
  return <><div className="legal-actions"><button onClick={() => update(false)}>Rechazar analítica</button><button onClick={() => update(true)}>Permitir analítica</button></div><p role="status" aria-live="polite" className="mt-4 text-sm">{state}</p></>;
}
