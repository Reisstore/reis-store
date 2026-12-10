import Link from 'next/link';
import { db } from '@/lib/db';
import { PageHead, fmtDate } from '@/components/admin/ui';
import { DOMM_BOOKMARKLET } from '@/lib/dommCollector';
import { dommDiff } from '@/lib/dommSync';
import { previewDomm, applyDommAction, loadColeta } from './actions';

export const metadata = { title: 'Sincronizar DOMM' };

export default async function Domm({ searchParams }: { searchParams: { ver?: string; ok?: string; novos?: string; erro?: string } }) {
  const last = await db.setting.findUnique({ where: { key: 'domm_ultima_sync' } });
  const data = searchParams.ver ? await loadColeta() : null;
  const diff = data ? await dommDiff(data) : null;
  const up = diff?.changes.filter((c) => c.to > 0).length ?? 0;
  const down = diff?.changes.filter((c) => c.to === 0).length ?? 0;
  return (
    <div className="space-y-4">
      <PageHead title="Sincronizar DOMM" sub={last ? `Última sincronização: ${fmtDate(new Date(last.value))}` : 'Atualiza o estoque dos produtos DOMM (SKU DM-…) pelo que está disponível no site do fornecedor'} />
      {searchParams.ok && <div className="card border-[#b7e4c7] bg-[#effaf3] text-[13px]">Pronto: {searchParams.ok} tamanho(s) atualizados{Number(searchParams.novos) > 0 ? ` e ${searchParams.novos} tamanho(s) criados` : ''}. Já está valendo no site (sem deploy, sem crédito).</div>}
      {searchParams.erro && <div className="card border-[#f5c2c0] bg-[#fdeeee] text-[13px] text-[#b42318]">{searchParams.erro}</div>}

      {!diff && (
        <section className="card space-y-4 text-[14px]">
          <div>
            <h2 className="text-[15px] font-semibold">1. Instale o botão (só na primeira vez)</h2>
            <p className="mt-1 text-[13px] text-[#6d7175]">No computador, arraste o botão abaixo para a barra de favoritos do navegador.</p>
            <div className="mt-2" dangerouslySetInnerHTML={{ __html: `<a href="${DOMM_BOOKMARKLET.replace(/"/g, '&quot;')}" class="btn-pri inline-block" title="Arraste para a barra de favoritos">⇣ Coletar DOMM</a>` }} />
          </div>
          <div>
            <h2 className="text-[15px] font-semibold">2. Colete</h2>
            <p className="mt-1 text-[13px] text-[#6d7175]">Abra <a href="https://dommatacado.com.br/" target="_blank" className="text-[#0059d5] underline">dommatacado.com.br</a> e clique no favorito <b>Coletar DOMM</b>. Ele passa por polos, sociais, bermudas, calças e shorts (uns 10 minutos, deixe a aba aberta) e copia o resultado sozinho.</p>
          </div>
          <form action={previewDomm} className="space-y-2">
            <h2 className="text-[15px] font-semibold">3. Cole aqui e confira antes de aplicar</h2>
            <textarea name="raw" required rows={4} placeholder="DOMM1;271|P,M,G;..." className="input font-mono text-[12px]" />
            <button className="btn-pri">Ver o que muda</button>
          </form>
        </section>
      )}

      {diff && (
        <>
          <section className="grid gap-3 md:grid-cols-4">
            <div className="card"><p className="text-[12px] text-[#6d7175]">Produtos DOMM na loja</p><p className="text-[22px] font-semibold">{diff.total}</p><p className="text-[12px] text-[#6d7175]">{diff.found} encontrados na DOMM</p></div>
            <div className="card"><p className="text-[12px] text-[#6d7175]">Esgotaram (vão para 0)</p><p className="text-[22px] font-semibold text-[#b42318]">{down}</p></div>
            <div className="card"><p className="text-[12px] text-[#6d7175]">Voltaram (vão para 3)</p><p className="text-[22px] font-semibold text-[#067647]">{up}</p></div>
            <div className="card"><p className="text-[12px] text-[#6d7175]">Sumiram da DOMM</p><p className="text-[22px] font-semibold">{diff.missing.length}</p><p className="text-[12px] text-[#6d7175]">produtos com estoque aqui</p></div>
          </section>

          <form action={applyDommAction} className="card space-y-3 text-[14px]">
            <label className="flex items-start gap-2"><input type="checkbox" name="zerar" className="mt-1" /> <span>Zerar também os {diff.missing.length} produtos que não aparecem mais na DOMM <span className="block text-[12px] text-[#6d7175]">A DOMM esconde o que esgota. Nada é apagado: só some do site até voltar.</span></span></label>
            {diff.newSizes.length > 0 && <label className="flex items-start gap-2"><input type="checkbox" name="criar" className="mt-1" /> <span>Criar {diff.newSizes.length} tamanho(s) que a DOMM tem e a loja não cadastrou, com estoque 3 <span className="block text-[12px] text-[#6d7175]">{diff.newSizes.map((n) => `Ref ${n.ref} (${n.size})`).join(' · ')}</span></span></label>}
            <div className="flex gap-2"><button className="btn-pri">Aplicar no site</button><Link href="/admin/domm/" className="rounded-md border border-[#c9ced4] px-3 py-2 text-[13px]">Cancelar</Link></div>
          </form>

          <section className="card p-0 md:p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-[13px]">
                <thead className="border-b border-[#e3e5e8] bg-[#fafbfb]"><tr><th>Produto</th><th>Ref</th><th>Tamanho</th><th>Agora</th><th>Vai para</th></tr></thead>
                <tbody>
                  {diff.changes.map((c) => (
                    <tr key={c.variantId} className="border-b border-[#f1f2f3]"><td><Link href={`/admin/produtos/${c.productId}/`} className="hover:text-[#0059d5]">{c.name}</Link></td><td>{c.ref}</td><td>{c.size}</td><td>{c.from}</td><td className={c.to ? 'font-semibold text-[#067647]' : 'font-semibold text-[#b42318]'}>{c.to}</td></tr>
                  ))}
                  {diff.missing.map((m) => (
                    <tr key={'m' + m.productId} className="border-b border-[#f1f2f3] bg-[#fffbeb]"><td><Link href={`/admin/produtos/${m.productId}/`} className="hover:text-[#0059d5]">{m.name}</Link></td><td>{m.ref}</td><td>{m.sizes.map((s) => s.size).join(', ')}</td><td>{m.sizes.map((s) => s.stock).join(', ')}</td><td className="text-[#8a5a00]">0 se marcar “zerar”</td></tr>
                  ))}
                  {!diff.changes.length && !diff.missing.length && <tr><td colSpan={5} className="py-6 text-center text-[#6d7175]">Tudo igual à DOMM. Nada para mudar.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
