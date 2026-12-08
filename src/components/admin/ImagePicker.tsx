'use client';
import { useRef, useState } from 'react';
// Fotos do produto: reordenar (capa), remover e enviar novas. As novas são reduzidas no navegador
// (máx. 1600px, WebP) para caber no limite de envio e carregar rápido na loja.
async function shrink(f: File): Promise<File> {
  if (!f.type.startsWith('image/') || f.type === 'image/gif') return f;
  const bmp = await createImageBitmap(f).catch(() => null);
  if (!bmp) return f;
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  const blob: Blob | null = await new Promise((r) => c.toBlob(r, 'image/webp', 0.85));
  return blob && blob.size < f.size ? new File([blob], f.name.replace(/\.\w+$/, '') + '.webp', { type: 'image/webp' }) : f;
}
export default function ImagePicker({ images }: { images: string[] }) {
  const [list, setList] = useState(images);
  const [removed, setRemoved] = useState<string[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const move = (i: number, d: number) => setList((l) => { const n = [...l]; const j = i + d; if (j < 0 || j >= n.length) return l; [n[i], n[j]] = [n[j], n[i]]; return n; });
  const onFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []); if (!files.length) return;
    setBusy(true);
    const small = await Promise.all(files.map(shrink));
    const dt = new DataTransfer(); small.forEach((f) => dt.items.add(f));
    if (input.current) input.current.files = dt.files;
    setPreviews(small.map((f) => URL.createObjectURL(f)));
    setBusy(false);
  };
  return (
    <div>
      {list.map((u) => <input key={u} type="hidden" name="images" value={u} />)}
      {removed.map((u) => <input key={u} type="hidden" name="removeImage" value={u} />)}
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
        {list.filter((u) => !removed.includes(u)).map((u) => {
          const i = list.indexOf(u);
          return (
            <div key={u} className="group relative overflow-hidden rounded-md border border-[#e3e5e8] bg-[#f6f6f7]">
              <img src={u} alt="" className="aspect-square w-full object-cover" />
              {i === 0 && <span className="tag absolute left-1.5 top-1.5 bg-black/75 text-white">Capa</span>}
              <div className="absolute inset-x-0 bottom-0 flex justify-between bg-white/90 p-1 text-[12px]">
                <button type="button" onClick={() => move(i, -1)} className="px-1.5" aria-label="Mover para a esquerda">◀</button>
                <button type="button" onClick={() => setRemoved((r) => [...r, u])} className="px-1.5 text-[#b42318]">Remover</button>
                <button type="button" onClick={() => move(i, 1)} className="px-1.5" aria-label="Mover para a direita">▶</button>
              </div>
            </div>
          );
        })}
        {previews.map((u) => <div key={u} className="relative overflow-hidden rounded-md border-2 border-dashed border-[#0059d5]"><img src={u} alt="" className="aspect-square w-full object-cover opacity-80" /><span className="tag absolute left-1.5 top-1.5 bg-[#0059d5] text-white">Nova</span></div>)}
        <label className="grid aspect-square cursor-pointer place-items-center rounded-md border-2 border-dashed border-[#c9ced4] text-center text-[12px] text-[#6d7175] hover:border-[#0059d5] hover:text-[#0059d5]">
          <span>{busy ? 'Preparando…' : <>+ Adicionar<br />fotos</>}</span>
          <input ref={input} type="file" name="upload" accept="image/*" multiple className="hidden" onChange={onFiles} />
        </label>
      </div>
      {removed.length > 0 && <p className="mt-2 text-[12px] text-[#6d7175]">{removed.length} foto(s) serão removidas ao salvar. <button type="button" className="text-[#0059d5] underline" onClick={() => setRemoved([])}>Desfazer</button></p>}
      <p className="mt-2 text-[12px] text-[#6d7175]">A primeira foto é a capa. As novas aparecem depois de salvar.</p>
    </div>
  );
}
