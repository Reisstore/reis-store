// Coletor que roda no site da DOMM (favorito/bookmarklet no navegador do Edson).
// Lê o que a própria página mostra (cards com os tamanhos disponíveis), sem chave nem API,
// e copia o resultado para colar em Painel > Sincronizar DOMM.
// Formato copiado: "DOMM1;ref|P,M;ref|GG;..."
export const DOMM_CATS = [20, 29, 31, 30, 4, 7, 26, 27]; // polos, sociais (curta, xadrez, longa), bermudas, calças, short linho, short sarja

const src = `(async()=>{
if(!/dommatacado\\.com\\.br/.test(location.host)){alert('Abra o site da DOMM (dommatacado.com.br) e clique no favorito de novo.');return;}
const W=ms=>new Promise(r=>setTimeout(r,ms));const D={};
const box=document.createElement('div');box.style.cssText='position:fixed;z-index:99999;top:12px;right:12px;width:340px;background:#111;color:#fff;font:14px sans-serif;padding:14px;border-radius:10px;box-shadow:0 6px 30px #0008';document.body.appendChild(box);
const say=t=>box.innerHTML='<b>Reis Store · coletando DOMM</b><br>'+t;
const sels=()=>document.querySelectorAll('select.sel');
const cnt=()=>{const m=(document.getElementById('contagem')||document.body).innerText.match(/(\\d+)\\s*produto/);return m?+m[1]:0;};
const set=async(i,v)=>{const s=sels()[i];if(!s||s.value===v)return;s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}));await W(1300);};
const all=async()=>{let last=-1;for(let k=0;k<40;k++){const n=document.querySelectorAll('button.card[data-i]').length;if(n===last)break;last=n;const s=document.getElementById('sentinela');if(s)s.scrollIntoView();window.scrollTo(0,document.body.scrollHeight);await W(900);}};
const grab=()=>document.querySelectorAll('button.card[data-i]').forEach(c=>{D[c.dataset.i]=(c.querySelector('.tams')?.textContent||'').split('·').map(x=>x.trim()).filter(Boolean).join(',');});
const cats=${JSON.stringify(DOMM_CATS)};
for(let ci=0;ci<cats.length;ci++){location.hash='#c='+cats[ci]+'&t=todos';await W(2500);
 const brands=['',...[...(sels()[0]?.options||[])].map(o=>o.value).filter(Boolean)];
 for(const b of brands){say('Categoria '+(ci+1)+' de '+cats.length+'<br>'+(b||'Todas as marcas')+'<br>'+Object.keys(D).length+' produtos lidos');
  await set(0,b);await set(1,'');
  if(cnt()<=120){await all();grab();}
  else{const cores=[...(sels()[1]?.options||[])].map(o=>o.value).filter(Boolean);for(const c of cores){await set(1,c);if(!cnt())continue;await all();grab();}await set(1,'');}
 }
 await set(0,'');}
const out='DOMM1;'+Object.entries(D).map(([k,v])=>k+'|'+v).join(';');
let ok=false;try{await navigator.clipboard.writeText(out);ok=true;}catch(e){}
box.innerHTML='<b>Pronto: '+Object.keys(D).length+' produtos lidos.</b><br>'+(ok?'Já copiei. Volte no painel e cole em <i>Sincronizar DOMM</i>.':'Copie o texto abaixo e cole no painel:')+'<textarea style="width:100%;height:90px;margin-top:8px;color:#000">'+out+'</textarea><button style="margin-top:6px" onclick="this.parentNode.remove()">Fechar</button>';
})()`;

export const DOMM_BOOKMARKLET = 'javascript:' + encodeURIComponent(src.replace(/\n/g, ''));
export const DOMM_SCRIPT = src;

/** Lê o texto colado: "DOMM1;ref|P,M;..." → { ref: ['P','M'] } */
export function parseDomm(raw: string): Record<string, string[]> | null {
  const t = raw.trim();
  if (!t.startsWith('DOMM1;')) return null;
  const out: Record<string, string[]> = {};
  for (const part of t.slice(6).split(';')) {
    const [ref, tams = ''] = part.split('|');
    if (/^\d+$/.test(ref)) out[ref] = tams.split(',').map((s) => s.trim().toUpperCase()).filter(Boolean);
  }
  return out;
}
