# Reis Store — loja própria

Next.js 14 + Postgres + Mercado Pago (Checkout Pro). Mesmo visual escuro da loja atual, 421 produtos,
26 categorias, 6 páginas institucionais e as mesmas URLs da Nuvemshop (`/produtos/...`, `/calcados/...`), para não perder o Google.

## O que tem
- Vitrine com banners, seções por categoria, busca, ordenação
- Página de produto com galeria, tamanhos, preço Pix (10% off) e 12x, botão de WhatsApp
- Sacola lateral com barra de frete grátis
- Frete em tempo real pelo **SuperFrete** (PAC, SEDEX, Jadlog, Mini Envios, J&T), na página do produto e no checkout
  - Duas origens: **estoque próprio** e **drop** (fornecedor). Pedido misto cota as duas e soma.
  - Frete grátis na opção mais barata a partir do valor definido no painel; tabela fixa de emergência se o SuperFrete cair
- Checkout próprio: dados, CEP com preenchimento automático, escolha do frete, **cupom**
  - **Pix com QR Code na própria loja** (Sicoob direto no banco ou Mercado Pago), confirmação automática
  - **Cartão** até 12x pelo Mercado Pago (Checkout Pro)
- Pagamento confirmado → pedido **pago**, estoque baixa e uso do cupom é contado (webhook + conferência ativa)
- Painel em `/admin`:
  - Pedidos: status, rastreio, botão que manda o rastreio no WhatsApp, itens **DROP** destacados
  - Produtos: preço, promo, custo, estoque por tamanho, novo tamanho, **estoque próprio x drop**, fornecedor, peso
  - Cupons: % ou R$, compra mínima, limite de usos, validade
  - Frete e pagamento: CEPs de origem, frete grátis, serviços, pesos/caixas, status dos gateways
- Sitemap, robots, dados estruturados de produto (Google Shopping), redirecionamentos das URLs antigas

## Subir de graça: Netlify + Neon (recomendado agora)
1. **Neon** (neon.tech) → criar projeto `reis-store` (região São Paulo, se houver) → copiar as duas URLs:
   - *Pooled connection* → `DATABASE_URL`
   - *Direct connection* → `DIRECT_URL`
2. **Netlify** → *Add new project* → *Import from GitHub* → repositório `reis-store`.
   O `netlify.toml` já tem o comando de build (cria as tabelas e importa o catálogo na primeira vez).
3. Em *Site configuration → Environment variables*, adicione as variáveis do `.env.example`
   (`DATABASE_URL`, `DIRECT_URL`, `SITE_URL`, `ADMIN_PASSWORD`, `SUPERFRETE_TOKEN`, `MP_ACCESS_TOKEN`...).
4. *Deploys → Trigger deploy*. Teste no endereço `*.netlify.app`.
5. *Domain management* → adicionar `reisstoremg.com` e seguir as instruções de DNS.

## Subir no Dokploy (VPS)
1. Suba esta pasta para um repositório **privado** no GitHub.
2. No Dokploy: **Create Project → Compose** → aponte para o repositório (arquivo `docker-compose.yml`).
3. Em **Environment**, cole o conteúdo do `.env.example` e preencha:
   - `MP_ACCESS_TOKEN`: Mercado Pago → Seu negócio → Configurações → **Credenciais de produção** → Access Token
   - `ADMIN_PASSWORD` e `POSTGRES_PASSWORD`: senhas fortes
   - `FRETE_*`: valores reais de frete por região
   - `GTM_ID=GTM-KW8696KW` se quiser manter Pixel/Analytics
4. **Deploy**. Na primeira subida o banco é criado e o catálogo importado sozinho.
5. Em **Domains**: adicione `reisstoremg.com` e `www.reisstoremg.com` apontando para o serviço `app`, porta `3000`, com HTTPS (Let's Encrypt).

## Trocar o domínio (quando a loja nova estiver testada)
No painel onde o domínio está registrado (ex.: Registro.br), em DNS:
- `A` `@` → IP da VPS
- `CNAME` `www` → `reisstoremg.com` (ou `A` → IP da VPS)

Remova os registros que apontam para a Nuvemshop. A propagação leva de minutos a algumas horas.

## SuperFrete
web.superfrete.com → Integrações → Desenvolvedores → **Integrar** → copie o token para `SUPERFRETE_TOKEN`.
Depois, no painel da loja (`/admin/configuracoes`), preencha o **CEP de origem**.

## Pix pelo Sicoob (opcional, mais barato)
Precisa: conta PJ Sicoob, chave Pix, cadastro no portal developers.sicoob.com.br (gera o `client_id`)
e o certificado digital A1 (.pfx) da empresa. Preencha as variáveis `SICOOB_*` e, com o domínio no ar,
clique em **Registrar webhook Sicoob** em `/admin/configuracoes`. Sem Sicoob, o Pix sai pelo Mercado Pago.

## Mercado Pago — webhook
Mercado Pago → Suas integrações → sua aplicação → **Webhooks**:
- URL: `https://reisstoremg.com/api/webhooks/mercadopago/`
- Evento: **Pagamentos**
- Copie a **assinatura secreta** para `MP_WEBHOOK_SECRET`.

Para "12x sem juros" de verdade, configure o parcelamento sem juros na conta do Mercado Pago (o custo dos juros passa a ser da loja).

## Teste antes de virar o DNS
Acesse pelo domínio temporário do Dokploy, faça um pedido real de valor baixo no Pix e confira:
pedido aparece em `/admin` → vira **pago** sozinho → estoque baixa.

## Rodar no computador
```
cp .env.example .env   # ajuste DATABASE_URL
npm install
npm run setup          # cria tabelas e importa o catálogo
npm run dev
```
Reimportar o catálogo por cima (apaga edições do painel): `SEED_FORCE=1 npm run db:seed`

## Estrutura
```
prisma/schema.prisma   tabelas (produtos, tamanhos, categorias, pedidos, páginas)
prisma/seed.ts         importação do catálogo exportado da Nuvemshop (data/)
src/lib/               banco, frete, Mercado Pago, cálculo do pedido
src/app/               páginas da loja, checkout, APIs e painel /admin
public/images          fotos dos produtos (817)
```
