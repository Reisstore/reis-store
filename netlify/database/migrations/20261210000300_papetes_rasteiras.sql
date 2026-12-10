-- Papetes e rasteiras da CM Dropp (catálogo Lasthub, leitura de 10/12/2026). Estoque 5 por tamanho.
-- Preço = (custo DROP + R$25) x 1,927 no X9,90 mais próximo.
INSERT INTO "Category" (name, path, "parentId", position, visible)
VALUES ('Papetes e Rasteiras', 'calcados/papetes-e-rasteiras', (SELECT id FROM "Category" WHERE path = 'calcados'), 60, true)
ON CONFLICT (path) DO NOTHING;
INSERT INTO "Category" (name, path, "parentId", position, visible)
VALUES ('Rasteirinhas', 'calcados/rasteirinhas', (SELECT id FROM "Category" WHERE path = 'calcados'), 61, true)
ON CONFLICT (path) DO NOTHING;

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('papete-miu-miu-azul-3kqyo', 'Papete Miu Miu Azul', '<p>O <strong>Papete Miu Miu Azul</strong> é a papete de tiras com visual leve e moderno, para o dia a dia e o fim de semana.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Miu Miu</li><li><strong>Modelo:</strong> Papete</li><li><strong>Cor:</strong> Azul</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Papete Miu Miu Azul | Tam. 34 ao 39 | Reis Store', 'Papete Miu Miu Azul: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/papete-miu-miu-azul-3kqyo-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/rasteirinhas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('papete-miu-miu-off-k2te8', 'Papete Miu Miu Off', '<p>O <strong>Papete Miu Miu Off</strong> é a papete de tiras com visual leve e moderno, para o dia a dia e o fim de semana.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Miu Miu</li><li><strong>Modelo:</strong> Papete</li><li><strong>Cor:</strong> Off</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Papete Miu Miu Off | Tam. 34 ao 39 | Reis Store', 'Papete Miu Miu Off: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/papete-miu-miu-off-k2te8-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/rasteirinhas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('papete-miu-miu-rosa-zftus', 'Papete Miu Miu Rosa', '<p>O <strong>Papete Miu Miu Rosa</strong> é a papete de tiras com visual leve e moderno, para o dia a dia e o fim de semana.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Miu Miu</li><li><strong>Modelo:</strong> Papete</li><li><strong>Cor:</strong> Rosa</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Papete Miu Miu Rosa | Tam. 34 ao 39 | Reis Store', 'Papete Miu Miu Rosa: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/papete-miu-miu-rosa-zftus-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/rasteirinhas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('papete-miu-miu-amarela-4xiqm', 'Papete Miu Miu Amarela', '<p>O <strong>Papete Miu Miu Amarela</strong> é a papete de tiras com visual leve e moderno, para o dia a dia e o fim de semana.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Miu Miu</li><li><strong>Modelo:</strong> Papete</li><li><strong>Cor:</strong> Amarela</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Papete Miu Miu Amarela | Tam. 34 ao 39 | Reis Store', 'Papete Miu Miu Amarela: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/papete-miu-miu-amarela-4xiqm-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/rasteirinhas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('papete-miu-miu-laranja-raulj', 'Papete Miu Miu Laranja', '<p>O <strong>Papete Miu Miu Laranja</strong> é a papete de tiras com visual leve e moderno, para o dia a dia e o fim de semana.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Miu Miu</li><li><strong>Modelo:</strong> Papete</li><li><strong>Cor:</strong> Laranja</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Papete Miu Miu Laranja | Tam. 34 ao 39 | Reis Store', 'Papete Miu Miu Laranja: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/papete-miu-miu-laranja-raulj-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/rasteirinhas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('rasteira-adidas-samba-jane-vermelho-lob2v', 'Rasteira Adidas Samba Jane Vermelho', '<p>O <strong>Rasteira Adidas Samba Jane Vermelho</strong> é a rasteira inspirada no Samba: bico arredondado, tira no peito do pé e o visual clássico da linha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba Jane</li><li><strong>Cor:</strong> Vermelho</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Rasteira Adidas Samba Jane Vermelho | Tam. 34 ao 39 | Reis Store', 'Rasteira Adidas Samba Jane Vermelho: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/rasteira-adidas-samba-jane-vermelho-lob2v-0.webp', '/images/rasteira-adidas-samba-jane-vermelho-lob2v-1.webp', '/images/rasteira-adidas-samba-jane-vermelho-lob2v-2.webp', '/images/rasteira-adidas-samba-jane-vermelho-lob2v-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('rasteira-adidas-samba-jane-preto-branco-ihejm', 'Rasteira Adidas Samba Jane Preto Branco', '<p>O <strong>Rasteira Adidas Samba Jane Preto Branco</strong> é a rasteira inspirada no Samba: bico arredondado, tira no peito do pé e o visual clássico da linha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba Jane</li><li><strong>Cor:</strong> Preto Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Rasteira Adidas Samba Jane Preto Branco | Tam. 34 ao 39 | Reis Store', 'Rasteira Adidas Samba Jane Preto Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/rasteira-adidas-samba-jane-preto-branco-ihejm-0.webp', '/images/rasteira-adidas-samba-jane-preto-branco-ihejm-1.webp', '/images/rasteira-adidas-samba-jane-preto-branco-ihejm-2.webp', '/images/rasteira-adidas-samba-jane-preto-branco-ihejm-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('rasteira-adidas-samba-jane-marinho-j5aro', 'Rasteira Adidas Samba Jane Marinho', '<p>O <strong>Rasteira Adidas Samba Jane Marinho</strong> é a rasteira inspirada no Samba: bico arredondado, tira no peito do pé e o visual clássico da linha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba Jane</li><li><strong>Cor:</strong> Marinho</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Rasteira Adidas Samba Jane Marinho | Tam. 34 ao 39 | Reis Store', 'Rasteira Adidas Samba Jane Marinho: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/rasteira-adidas-samba-jane-marinho-j5aro-0.webp', '/images/rasteira-adidas-samba-jane-marinho-j5aro-1.webp', '/images/rasteira-adidas-samba-jane-marinho-j5aro-2.webp', '/images/rasteira-adidas-samba-jane-marinho-j5aro-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('mule-adidas-samba-off-bordo-ha0rd', 'Mule Adidas Samba Off Bordô', '<p>O <strong>Mule Adidas Samba Off Bordô</strong> é o Samba em versão mule, aberto atrás: calça e tira em segundos, com o visual clássico da linha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba Mule</li><li><strong>Cor:</strong> Off Bordô</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Mule Adidas Samba Off Bordô | Tam. 34 ao 39 | Reis Store', 'Mule Adidas Samba Off Bordô: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 259.90, 110.00, true,
          ARRAY['/images/mule-adidas-samba-off-bordo-ha0rd-0.webp', '/images/mule-adidas-samba-off-bordo-ha0rd-1.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('mule-adidas-samba-branco-preto-el8c7', 'Mule Adidas Samba Branco Preto', '<p>O <strong>Mule Adidas Samba Branco Preto</strong> é o Samba em versão mule, aberto atrás: calça e tira em segundos, com o visual clássico da linha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba Mule</li><li><strong>Cor:</strong> Branco Preto</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Mule Adidas Samba Branco Preto | Tam. 34 ao 39 | Reis Store', 'Mule Adidas Samba Branco Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 259.90, 110.00, true,
          ARRAY['/images/mule-adidas-samba-branco-preto-el8c7-0.webp', '/images/mule-adidas-samba-branco-preto-el8c7-1.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('mule-adidas-samba-preto-branco-whu06', 'Mule Adidas Samba Preto Branco', '<p>O <strong>Mule Adidas Samba Preto Branco</strong> é o Samba em versão mule, aberto atrás: calça e tira em segundos, com o visual clássico da linha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba Mule</li><li><strong>Cor:</strong> Preto Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Mule Adidas Samba Preto Branco | Tam. 34 ao 39 | Reis Store', 'Mule Adidas Samba Preto Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 259.90, 110.00, true,
          ARRAY['/images/mule-adidas-samba-preto-branco-whu06-0.webp', '/images/mule-adidas-samba-preto-branco-whu06-1.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('mule-adidas-samba-branco-prata-3iizr', 'Mule Adidas Samba Branco Prata', '<p>O <strong>Mule Adidas Samba Branco Prata</strong> é o Samba em versão mule, aberto atrás: calça e tira em segundos, com o visual clássico da linha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba Mule</li><li><strong>Cor:</strong> Branco Prata</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Mule Adidas Samba Branco Prata | Tam. 34 ao 39 | Reis Store', 'Mule Adidas Samba Branco Prata: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 259.90, 110.00, true,
          ARRAY['/images/mule-adidas-samba-branco-prata-3iizr-0.webp', '/images/mule-adidas-samba-branco-prata-3iizr-1.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('papete-slide-lacoste-preto-fwqzh', 'Papete Slide Lacoste Preto', '<p>O <strong>Papete Slide Lacoste Preto</strong> é a papete slide de tira larga, confortável para o dia a dia e o fim de semana.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Lacoste</li><li><strong>Modelo:</strong> Slide</li><li><strong>Cor:</strong> Preto</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Papete Slide Lacoste Preto | Tam. 38 ao 43 | Reis Store', 'Papete Slide Lacoste Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/papete-slide-lacoste-preto-fwqzh-0.webp', '/images/papete-slide-lacoste-preto-fwqzh-1.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/lacoste');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('papete-slide-lacoste-off-iz7hn', 'Papete Slide Lacoste Off', '<p>O <strong>Papete Slide Lacoste Off</strong> é a papete slide de tira larga, confortável para o dia a dia e o fim de semana.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Lacoste</li><li><strong>Modelo:</strong> Slide</li><li><strong>Cor:</strong> Off</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Papete Slide Lacoste Off | Tam. 38 ao 43 | Reis Store', 'Papete Slide Lacoste Off: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/papete-slide-lacoste-off-iz7hn-0.webp', '/images/papete-slide-lacoste-off-iz7hn-1.webp', '/images/papete-slide-lacoste-off-iz7hn-2.webp', '/images/papete-slide-lacoste-off-iz7hn-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/papetes-e-rasteiras', 'calcados/lacoste');
