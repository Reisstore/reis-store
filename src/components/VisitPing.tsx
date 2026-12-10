'use client';
import { useEffect } from 'react';
// Registra o acesso do cliente logado uma vez por sessão do navegador (painel → Clientes → último acesso).
export default function VisitPing() {
  useEffect(() => {
    try { if (sessionStorage.getItem('rs_ping')) return; sessionStorage.setItem('rs_ping', '1'); } catch {}
    fetch('/api/conta/ping/', { method: 'POST' }).catch(() => {});
  }, []);
  return null;
}
