import { db } from '@/lib/db';
import { saveCategory } from '../actions';
import { PageHead } from '@/components/admin/ui';

export default async function Categorias({ searchParams }: { searchParams: { ok?: string; erro?: string; edit?: string } }) {
  const cats = await db.category.findMany({ orderBy: [{ path: 'asc' }], include: { _count: { select: { products: true } } } });
  const editing = searchParams.edit ? cats.find((c) => c.id === Number(searchParams.edit)) : null;
  return (
    <div>
      <PageHead title="Categorias" sub={`${cats.length} categorias`} />
      {searchParams.ok && <p className="ok-box mb-4">Categoria salva ✓</p>}
      {searchParams.erro && <p className="err-box mb-4">{searchParams.erro}</p>}
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="card p-0 md:p-0">
          {cats.map((c) => {
            const depth = c.path.split('/').length - 1;
            return (
              <a key={c.id} href={`/admin/categorias/?edit=${c.id}`} className={`flex items-center gap-3 border-b border-[#f1f2f3] px-4 py-2.5 text-[14px] hover:bg-[#fafbfb] ${editing?.id === c.id ? 'bg-[#e8f0fd]' : ''}`} style={{ paddingLeft: 16 + depth * 22 }}>
                <span className={`flex-1 ${depth ? '' : 'font-medium'}`}>{depth > 0 && <span className="mr-1 text-[#c9ced4]">└</span>}{c.name}</span>
                {!c.visible && <span className="tag bg-[#f1f2f3] text-[#6d7175]">Oculta</span>}
                <span className="text-[12px] text-[#6d7175]">{c._count.products} produtos</span>
              </a>
            );
          })}
        </div>
        <form action={saveCategory} key={editing?.id ?? 'nova'} className="card h-fit space-y-3">
          <p className="text-[15px] font-semibold">{editing ? `Editar: ${editing.name}` : 'Nova categoria'}</p>
          <input type="hidden" name="id" value={editing?.id ?? ''} />
          <div><label className="label">Nome</label><input name="name" defaultValue={editing?.name} required className="input" /></div>
          {!editing && (
            <div><label className="label">Dentro de</label>
              <select name="parentId" className="input"><option value="">Nenhuma (categoria principal)</option>{cats.map((c) => <option key={c.id} value={c.id}>{'— '.repeat(c.path.split('/').length - 1)}{c.name}</option>)}</select></div>
          )}
          <div><label className="label">Texto de apresentação</label><textarea name="description" defaultValue={editing?.description ?? ''} rows={3} className="input" placeholder="Aparece embaixo do título da categoria" /></div>
          <div><label className="label">Ordem no menu</label><input name="position" defaultValue={editing?.position ?? 50} className="input" inputMode="numeric" /></div>
          <label className="flex items-center gap-2 text-[14px]"><input type="checkbox" name="visible" defaultChecked={editing?.visible ?? true} className="accent-[#0059d5]" /> Visível na loja</label>
          {editing && <p className="text-[12px] text-[#6d7175]">Endereço: /{editing.path}/</p>}
          <div className="flex gap-2"><button className="btn-pri flex-1">Salvar</button>{editing && <a href="/admin/categorias/" className="btn-sec">Nova</a>}</div>
        </form>
      </div>
    </div>
  );
}
