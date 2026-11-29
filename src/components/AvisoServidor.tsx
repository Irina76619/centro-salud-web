import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { BASE } from '../api/client';

/** Despierta el servidor (Render gratis) apenas carga la página y avisa si tarda. */
export function AvisoServidor() {
  const [despertando, setDespertando] = useState(false);

  useEffect(() => {
    let vivo = true;
    const ctrl = new AbortController();
    const aviso = setTimeout(() => vivo && setDespertando(true), 1500);

    (async () => {
      for (let i = 0; i < 8 && vivo; i++) {
        try {
          const r = await fetch(`${BASE}/health`, { signal: ctrl.signal, cache: 'no-store' });
          if (r.status < 500) break;
        } catch { /* sigue intentando */ }
        await new Promise((ok) => setTimeout(ok, 5000));
      }
      if (vivo) { clearTimeout(aviso); setDespertando(false); }
    })();

    return () => { vivo = false; clearTimeout(aviso); ctrl.abort(); };
  }, []);

  if (!despertando) return null;
  return (
    <div role="status" className="flex items-center justify-center gap-2 bg-pending-tint px-4 py-2.5 text-sm font-medium text-pending">
      <Loader2 className="size-4 animate-spin" aria-hidden />
      Despertando el servidor… puede tardar hasta un minuto la primera vez.
    </div>
  );
}