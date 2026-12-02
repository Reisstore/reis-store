# Reis Store — loja própria

Next.js 14 + Postgres + Mercado Pago (Checkout Pro). Mesmo visual escuro da loja atual, 421 produtos,
26 categorias, 6 páginas institucionais e as mesmas URLs da Nuvemshop (`/produtos/...`, `/calcados/...`), para não perder o Google.

## O que tem
- Vitrine com banners, seções por categoria, busca, ordenação
- Página de produto com galeria, tamanhos, preço Pix (10% off) e 12x, botão de WhatsApp
- Sacola lateral com barra de frete grátis
- Checkout próprio (dados, CEP com preenchimento automático, frete por região) → paga no Mercado Pago
  - **Pix**: desconto de 10% aplicado no item, só Pix liberado
  - **Cartão**: até 12x
- Webhook do Mercado Pago: marca o pedido como **pago** e baixa o estoque sozinho
- Painel em `/admin`: pedidos (status, rastreio, botão que manda o rastreio no WhatsApp do cliente) e produtos (preço, promo, custo, estoque por tamanho, novo tamanho, publicar/ocultar)
- Sitemap, robots, dados estruturados de produto (Google Shopping), redirecionamentos das URLs antigas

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
