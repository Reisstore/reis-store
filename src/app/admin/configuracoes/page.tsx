import PasswordInput from '@/components/PasswordInput';
import { PageHead } from '@/components/admin/ui';
import { getSettings } from '@/lib/settings';
import { sfToken } from '@/lib/shipping';
import { ZONES } from '@/lib/localZones';
import { saveConfig, registerSicoobWebhook, changePassword } from '../actions';
import { pixGateway, cardGateway, availableGateways, nupayEnabled } from '@/lib/pay';
import { nupaySandbox, nupayConnected } from '@/lib/pay/nupay';
import { sicoobEnabled } from '@/lib/pay/sicoob';

const F = ({ name, label, value, hint }: { name: string; label: string; value: string; hint?: string }) => (
  <div><label className="label">{label}</label><input name={name} defaultValue={value} className="input" />{hint && <p className="mt-1 text-[11px] text-mute">{hint}</p>}</div>
);

export default async function Config({ searchParams }: { searchParams: { ok?: string; erro?: string } }) {
  const s = await getSettings();
  const sf = !!sfToken(s);
  const pix = await pixGateway();
  const card = await cardGateway();
  const ok = await availableGateways();
  const NOME: Record<string, string> = { sicoob: 'Sicoob', mercadopago: 'Mercado Pago', infinitepay: 'InfinitePay', nubank: 'Nubank (Pix direto)' };
  return (
    <div className="max-w-3xl space-y-5">
      <PageHead title="Configurações" sub="Pagamentos, frete e acesso ao painel" />
      {searchParams.ok && <p className="ok-box">{searchParams.ok === 'webhook' ? 'Webhook do Sicoob registrado ✓' : searchParams.ok === 'senha' ? 'Senha do painel trocada ✓' : 'Salvo ✓'}</p>}
      {searchParams.erro && <p className="err-box">{searchParams.erro}</p>}
      <section className="grid gap-3 card text-sm md:grid-cols-4">
        <p>Frete: {sf ? <b className="text-[#1e7d3a]">SuperFrete ativo</b> : <b className="text-[#b42318]">SuperFrete sem token (usando tabela)</b>}</p>
        <p>Pix: {pix ? <b className="text-[#1e7d3a]">{NOME[pix]}</b> : <b className="text-[#b42318]">não configurado</b>}</p>
        <p>Cartão: {card ? <b className="text-[#1e7d3a]">{NOME[card]}</b> : <b className="text-[#b42318]">não configurado</b>}</p>
        <p>NuPay: {(await nupayEnabled()) ? <b className="text-[#1e7d3a]">ativo no site{(await nupaySandbox()) ? ' (modo teste)' : ''}</b> : (await nupayConnected()) ? <b className="text-[#8a5a00]">conectado, oculto no site</b> : <b className="text-[#6d7175]">não conectado</b>}</p>
      </section>
      <form action={saveConfig} className="space-y-6">
        <section className="space-y-3 card">
          <h2 className="text-[15px] font-semibold">Pagamentos</h2>
          <p className="text-xs text-mute">Conectados: Nubank {ok.nubank ? '✓' : '✗'} · InfinitePay {ok.infinitepay ? '✓' : '✗'} · Mercado Pago {ok.mercadopago ? '✓' : '✗'} · Sicoob {ok.sicoob ? '✓' : '✗'}</p>
          <div className="grid gap-3 rounded-md border border-[#e3e5e8] bg-[#fafbfb] p-3 md:grid-cols-2">
            <p className="text-[13px] font-medium md:col-span-2">NuPay (cartão e saldo Nubank)</p>
            <div><label className="label">Merchant Key</label><input key={'k' + Date.now()} name="nupay_key" type="password" autoComplete="off" className="input" placeholder={s.nupay_key ? 'Salva ••••••• (cole outra só para trocar)' : 'Cole a Merchant Key da NuPay'} /></div>
            <div><label className="label">Merchant Token</label><input key={'t' + Date.now()} name="nupay_token" type="password" autoComplete="off" className="input" placeholder={s.nupay_token ? 'Salvo ••••••• (cole outro só para trocar)' : 'Cole o Merchant Token da NuPay'} /></div>
            <label className="flex items-center gap-2 text-[13px] font-medium md:col-span-2"><input type="checkbox" name="nupay_ativo" defaultChecked={s.nupay_ativo === '1'} /> Mostrar NuPay no site (desligado = oculto para os clientes)</label>
            <label className="flex items-center gap-2 text-[13px]"><input type="checkbox" name="nupay_sandbox" defaultChecked={s.nupay_sandbox === '1'} /> Chaves de teste (sandbox)</label>
            {(s.nupay_key || s.nupay_token) && <label className="flex items-center gap-2 text-[13px]"><input type="checkbox" name="nupay_remove" /> Remover chaves salvas</label>}
            <p className="text-[11px] text-mute md:col-span-2">As chaves ficam em segredo e não aparecem de novo. Endereço de aviso (callback) para informar à NuPay: https://reisstoremg.com/api/webhooks/nupay/</p>
          </div>
          <div className="grid gap-3 rounded-md border border-[#e3e5e8] bg-[#fafbfb] p-3 md:grid-cols-2">
            <p className="text-[13px] font-medium md:col-span-2">Desconto por forma de pagamento (sobre os produtos, depois do cupom; o frete não tem desconto)</p>
            <F name="desconto_pix" label="Desconto no Pix (%)" value={s.desconto_pix} hint="Aparece em todos os produtos, no carrinho e no checkout" />
            <F name="desconto_nupay" label="Desconto no NuPay (%)" value={s.desconto_nupay} hint="Vale à vista ou parcelado. Só aparece com a NuPay conectada." />
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <div><label className="label">Pix recebe por</label>
              <select name="gateway_pix" defaultValue={s.gateway_pix} className="input">
                <option value="auto">Automático</option><option value="nubank">Nubank – Pix direto, taxa zero (confirmação manual)</option><option value="mercadopago">Mercado Pago (QR no site)</option><option value="sicoob">Sicoob (QR no site)</option><option value="infinitepay">InfinitePay (checkout deles)</option>
              </select></div>
            <div><label className="label">Cartão recebe por</label>
              <select name="gateway_cartao" defaultValue={s.gateway_cartao} className="input">
                <option value="auto">Automático</option><option value="mercadopago">Mercado Pago</option><option value="infinitepay">InfinitePay</option>
              </select></div>
            <F name="infinitepay_handle" label="InfiniteTag (InfinitePay)" value={s.infinitepay_handle} hint="Seu usuário no app InfinitePay, sem o $" />
          </div>
          <div className="grid gap-3 rounded-md border border-[#e3e5e8] bg-[#fafbfb] p-3 md:grid-cols-4">
            <p className="text-[13px] font-medium md:col-span-4">Nubank – Pix direto na sua chave (sem taxa). O cliente paga pelo QR e manda o comprovante; você confere no app e marca o pedido como "pago".</p>
            <F name="nubank_chave" label="Chave Pix" value={s.nubank_chave} />
            <div><label className="label">Tipo da chave</label>
              <select name="nubank_tipo" defaultValue={s.nubank_tipo} className="input">
                <option value="cnpj">CNPJ</option><option value="cpf">CPF</option><option value="email">E-mail</option><option value="telefone">Celular</option><option value="aleatoria">Aleatória</option>
              </select></div>
            <F name="nubank_nome" label="Nome do recebedor" value={s.nubank_nome} hint="Como aparece no Nubank (até 25 letras)" />
            <F name="nubank_cidade" label="Cidade" value={s.nubank_cidade} />
            <div className="md:col-span-4"><F name="pix_razao_social" label="Nome que aparece no app do banco ao pagar (razão social)" value={s.pix_razao_social} hint="Faça um Pix de teste e copie o nome exatamente como aparece. O cliente vê esse nome na tela do Pix para conferir, junto com o aviso de que é a razão social da Reis Store." /></div>
          </div>
          <p className="text-[11px] text-mute">NuPay, Mercado Pago e Sicoob usam chaves secretas: ficam no Netlify (Project configuration → Environment variables). NuPay: NUPAY_MERCHANT_KEY e NUPAY_MERCHANT_TOKEN. Endereço de aviso (callback) para informar à NuPay: {process.env.SITE_URL ?? 'https://reisstoremg.com'}/api/webhooks/nupay/</p>
        </section>
        <section className="space-y-3 card">
          <h2 className="text-[15px] font-semibold">Endereços de envio (origem)</h2>
          <div className="grid gap-3 md:grid-cols-2">
            <F name="origem_cep" label="CEP do estoque próprio" value={s.origem_cep} hint="De onde você posta os pedidos" />
            <F name="origem_drop_cep" label="CEP do fornecedor (drop)" value={s.origem_drop_cep} hint="Produtos marcados como Drop cotam a partir daqui" />
            <F name="frete_prazo_extra" label="Dias para postar (estoque próprio)" value={s.frete_prazo_extra} />
            <F name="frete_drop_prazo_extra" label="Dias para postar (drop)" value={s.frete_drop_prazo_extra} />
          </div>
        </section>
        <section className="space-y-3 card">
          <h2 className="text-[15px] font-semibold">Frete</h2>
          <div className="rounded-md border border-[#e3e5e8] bg-[#fafbfb] p-3">
            <label className="label">Token do SuperFrete</label>
            <input key={Date.now()} name="superfrete_token" type="password" autoComplete="off" className="input" placeholder={s.superfrete_token ? 'Token salvo ••••••• (cole outro só se quiser trocar)' : process.env.SUPERFRETE_TOKEN ? 'Configurado no Netlify' : 'Cole aqui o token gerado no SuperFrete'} />
            <p className="mt-1 text-[11px] text-mute">No SuperFrete: Integrações → Desenvolvedores → Gerar token. Fica guardado em segredo e não aparece de novo aqui.</p>
            {s.superfrete_token && <label className="mt-2 flex items-center gap-2 text-[12px]"><input type="checkbox" name="superfrete_token_remove" /> Remover token salvo</label>}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <F name="frete_gratis_min" label="Frete grátis a partir de (R$)" value={s.frete_gratis_min} hint="0 = sem frete grátis. Vale para a opção mais barata." />
            <F name="frete_servicos" label="Serviços SuperFrete" value={s.frete_servicos} hint="1 PAC · 2 SEDEX · 3 Jadlog · 17 Mini Envios · 33 J&T" />
            <F name="peso_calcado" label="Peso padrão calçado (kg)" value={s.peso_calcado} />
            <F name="dims_calcado" label="Caixa calçado (A x L x C cm)" value={s.dims_calcado} />
            <F name="peso_roupa" label="Peso padrão roupa (kg)" value={s.peso_roupa} />
            <F name="dims_roupa" label="Pacote roupa (A x L x C cm)" value={s.dims_roupa} />
          </div>
          <div className="grid gap-3 rounded-md border border-[#e3e5e8] bg-[#fafbfb] p-3 md:grid-cols-3">
            <label className="flex items-center gap-2 text-[13px] font-medium md:col-span-3"><input type="checkbox" name="entrega_local_ativa" defaultChecked={s.entrega_local_ativa === '1'} /> Entrega própria nas {ZONES.length} cidades até 50 km de estrada de Congonhal</label>
            <details className="text-[12px] md:col-span-3"><summary className="cursor-pointer text-[#0059d5]">Ver cidades atendidas</summary><p className="mt-1 leading-relaxed text-mute">{ZONES.map((z) => `${z.city} (${z.km} km · R$ ${(z.km * Number((s.entrega_local_preco_km || '1').replace(',', '.'))).toFixed(2).replace('.', ',')})`).join(' · ')}</p></details>
            <F name="entrega_local_nome" label="Nome para o cliente" value={s.entrega_local_nome} />
            <F name="entrega_local_gratis_min" label="Grátis a partir de (R$)" value={s.entrega_local_gratis_min} hint="Vale para todas as cidades da entrega própria" />
            <F name="entrega_local_raio" label="Raio “perto” (km)" value={s.entrega_local_raio} />
            <F name="entrega_local_origem" label="Coordenadas da loja (saída)" value={s.entrega_local_origem} hint="No Google Maps, clique com o botão direito no local e copie os números (ex: -22.1489, -46.0405). Vazio = centro de Congonhal." />
            <F name="entrega_local_preco_km" label="Valor por km (R$)" value={s.entrega_local_preco_km} hint="Frete = km de estrada da loja até o endereço do cliente × este valor (abaixo do grátis)" />
            <F name="entrega_local_prazo" label="Prazo (dias úteis)" value={s.entrega_local_prazo} hint="Entregamos em até X dias úteis" />
            <F name="entrega_local_min_longe" label="Pedido mínimo acima do raio (R$)" value={s.entrega_local_min_longe} hint="Abaixo disso, só Correios/transportadora" />
            <div className="md:col-span-3"><label className="label">CEPs extras (tratados como “perto”)</label><textarea name="entrega_local_ceps" defaultValue={s.entrega_local_ceps} rows={2} className="input" placeholder="Opcional. Um por linha: 37584000-37584999 ou 37550" /></div>
            <label className="flex items-center gap-2 text-[13px] font-medium md:col-span-3"><input type="checkbox" name="retirada_ativa" defaultChecked={s.retirada_ativa === '1'} /> Cliente pode retirar pessoalmente (grátis)</label>
            <div className="md:col-span-2"><F name="retirada_endereco" label="Onde retirar" value={s.retirada_endereco} hint="Ex: Rua X, 123 – Centro, Congonhal (combinar horário pelo WhatsApp)" /></div>
            <F name="retirada_prazo" label="Pronto em (dias úteis)" value={s.retirada_prazo} />
            <p className="text-[11px] text-mute md:col-span-3">Só aparecem quando todos os itens são do estoque próprio (produtos Drop saem do fornecedor). A retirada aparece só nas cidades da entrega própria (quando ela está ligada).</p>
          </div>
          <p className="pt-2 text-xs text-mute">Tabela fixa — usada só se o SuperFrete estiver fora do ar:</p>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            <F name="frete_fixo_sudeste" label="Sudeste" value={s.frete_fixo_sudeste} />
            <F name="frete_fixo_sul" label="Sul" value={s.frete_fixo_sul} />
            <F name="frete_fixo_centro_oeste" label="Centro-Oeste" value={s.frete_fixo_centro_oeste} />
            <F name="frete_fixo_nordeste" label="Nordeste" value={s.frete_fixo_nordeste} />
            <F name="frete_fixo_norte" label="Norte" value={s.frete_fixo_norte} />
          </div>
        </section>
        <section className="space-y-3 card">
          <h2 className="text-[15px] font-semibold">Google Shopping (listagens gratuitas)</h2>
          <p className="text-[12px] text-mute">Link do feed para cadastrar no Merchant Center: <a href="/feed/google.xml" target="_blank" className="text-[#0059d5] underline">reisstoremg.com/feed/google.xml</a></p>
          <div className="grid gap-3 md:grid-cols-2">
            <F name="gmc_marcas_fora" label="Marcas fora do Google" value={s.gmc_marcas_fora} hint="Separadas por vírgula. Produto com essa marca no nome não entra no feed." />
            <F name="gmc_verificacao" label="Código de verificação do Google" value={s.gmc_verificacao} hint="No Merchant Center: verificar site > tag HTML. Cole só o que vem em content=&quot;...&quot;." />
          </div>
        </section>
        <button className="btn-pri w-full">Salvar configurações</button>
      </form>
      <form action={changePassword} className="space-y-3 card">
        <h2 className="text-[15px] font-semibold">Trocar senha do painel</h2>
        <div className="grid gap-3 md:grid-cols-3">
          <PasswordInput name="current" placeholder="Senha atual" required autoComplete="current-password" />
          <PasswordInput name="password" placeholder="Nova senha" required minLength={8} autoComplete="new-password" />
          <PasswordInput name="confirm" placeholder="Repita a nova" required minLength={8} autoComplete="new-password" />
        </div>
        <button className="btn-ghost">Trocar senha</button>
      </form>
      {sicoobEnabled() && (
        <form action={registerSicoobWebhook} className="card text-sm">
          <p className="mb-3 text-mute">Registra no Sicoob o endereço que avisa a loja quando um Pix é pago (fazer uma vez, depois do domínio no ar).</p>
          <button className="btn-ghost">Registrar webhook Sicoob</button>
        </form>
      )}
    </div>
  );
}
