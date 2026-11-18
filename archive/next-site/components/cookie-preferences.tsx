'use client';
import { useI18n } from '@/components/i18n-provider';
import { useEffect, useState } from 'react';
import { readConsent, saveConsent } from '@/lib/consent';
export function CookiePreferences() {
  const { t, path } = useI18n();
  const [state, setState] = useState(t("Sin preferencia guardada."));
  useEffect(() => { const value = readConsent(); if (value) setState(value === 'accepted' ? t("Preferencia guardada: analítica permitida.") : t("Preferencia guardada: analítica rechazada.")); }, []);
  function update(accepted: boolean) { if (!saveConsent(accepted)) { setState(t("Tu navegador no permite guardar esta preferencia. La analítica permanece desactivada.")); return; } setState(accepted ? t("Preferencia guardada: analítica permitida. No hay proveedores de analítica activos.") : t("Preferencia guardada: analítica rechazada.")); }
  return <><div className="legal-actions"><button onClick={() => update(false)}>{t("Rechazar analítica")}</button><button onClick={() => update(true)}>{t("Permitir analítica")}</button></div><p role="status" aria-live="polite" className="mt-4 text-sm">{state}</p></>;
}
