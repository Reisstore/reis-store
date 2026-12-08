import Link from 'next/link';
export function PageHead({ title, sub, back, children }: { title: string; sub?: React.ReactNode; back?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3">
      {back && <Link href={back} className="grid h-8 w-8 place-items-center rounded-md border border-[#c9ced4] bg-white hover:bg-[#f2f4f6]" aria-label="Voltar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 5-7 7 7 7" /></svg></Link>}
      <div className="flex-1"><h1 className="text-[22px] font-semibold">{title}</h1>{sub && <p className="text-[13px] text-[#6d7175]">{sub}</p>}</div>
      {children}
    </div>
  );
}
const ST: Record<string, [string, string]> = {
  pendente: ['Pagamento pendente', 'bg-[#fff4d6] text-[#8a5a00]'],
  pago: ['Pago · a enviar', 'bg-[#e8f0fd] text-[#0047ab]'],
  enviado: ['Enviado', 'bg-[#efe8fd] text-[#5b2bb5]'],
  entregue: ['Entregue', 'bg-[#ebf8ef] text-[#1e7d3a]'],
  cancelado: ['Cancelado', 'bg-[#f1f2f3] text-[#6d7175]'],
};
export const StatusTag = ({ s }: { s: string }) => <span className={`tag ${ST[s]?.[1] ?? 'bg-[#f1f2f3]'}`}>{ST[s]?.[0] ?? s}</span>;
export const STATUS_LABEL = Object.fromEntries(Object.entries(ST).map(([k, v]) => [k, v[0]]));
export function Kpi({ label, value, sub, href }: { label: string; value: React.ReactNode; sub?: React.ReactNode; href?: string }) {
  const body = <><p className="text-[13px] text-[#6d7175]">{label}</p><p className="mt-1 text-[22px] font-semibold">{value}</p>{sub && <p className="text-[12px] text-[#6d7175]">{sub}</p>}</>;
  return href ? <Link href={href} className="card block hover:border-[#0059d5]">{body}</Link> : <div className="card">{body}</div>;
}
export const fmtDate = (d: Date) => d.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });
