'use client';
import { useRef, useState } from 'react';
// Editor simples da descrição (negrito, itálico, listas, link) + modo HTML.
export default function RichText({ name, initial }: { name: string; initial: string }) {
  const [html, setHtml] = useState(initial);
  const [raw, setRaw] = useState(false);
  const ed = useRef<HTMLDivElement>(null);
  const cmd = (c: string, v?: string) => { document.execCommand(c, false, v); setHtml(ed.current?.innerHTML ?? ''); ed.current?.focus(); };
  const B = ({ c, v, children, t }: { c: string; v?: string; children: React.ReactNode; t: string }) => <button type="button" title={t} onMouseDown={(e) => { e.preventDefault(); cmd(c, v); }} className="min-w-[30px] rounded px-2 py-1 text-[13px] hover:bg-[#e8eaed]">{children}</button>;
  return (
    <div className="rounded-md border border-[#c9ced4] bg-white focus-within:border-[#0059d5]">
      <input type="hidden" name={name} value={html} />
      <div className="flex flex-wrap items-center gap-0.5 border-b border-[#e3e5e8] p-1">
        {!raw && <>
          <B c="bold" t="Negrito"><b>B</b></B><B c="italic" t="Itálico"><i>I</i></B><B c="underline" t="Sublinhado"><u>U</u></B>
          <B c="formatBlock" v="P" t="Parágrafo">¶</B><B c="formatBlock" v="H3" t="Título">T</B>
          <B c="insertUnorderedList" t="Lista">• Lista</B><B c="insertOrderedList" t="Lista numerada">1. Lista</B>
          <button type="button" className="rounded px-2 py-1 text-[13px] hover:bg-[#e8eaed]" onMouseDown={(e) => { e.preventDefault(); const u = prompt('Endereço do link'); if (u) cmd('createLink', u); }}>Link</button>
          <B c="removeFormat" t="Limpar formatação">Tx</B>
        </>}
        <button type="button" onClick={() => setRaw(!raw)} className="ml-auto rounded px-2 py-1 text-[12px] text-[#0059d5] hover:bg-[#e8f0fd]">{raw ? 'Editor visual' : 'Editar HTML'}</button>
      </div>
      {raw ? (
        <textarea value={html} onChange={(e) => setHtml(e.target.value)} rows={14} className="w-full rounded-b-md p-3 font-mono text-[12px] outline-none" />
      ) : (
        <div ref={ed} contentEditable suppressContentEditableWarning onInput={(e) => setHtml((e.target as HTMLDivElement).innerHTML)} dangerouslySetInnerHTML={{ __html: initial }}
          className="prose-rs min-h-[220px] p-3 outline-none [&_ul]:list-disc [&_ol]:list-decimal" />
      )}
    </div>
  );
}
