-- Tênis casuais novos da CM Dropp (catálogo Lasthub, leitura de 10/12/2026). Estoque 5 por tamanho (a CM Dropp não informa estoque).
-- Preço = (custo DROP + R$25) x 1,927 no X9,90 mais próximo, piso R$ 249,90 (mesma regra dos tênis atuais).
INSERT INTO "Category" (name, path, "parentId", position, visible)
SELECT v.name, v.path, (SELECT id FROM "Category" WHERE path = 'calcados'), 50, true
FROM (VALUES ('Puma', 'calcados/puma'), ('Asics', 'calcados/asics')) AS v(name, path)
ON CONFLICT (path) DO NOTHING;

-- Esportivos saem do site (só ficam ocultos, nada é apagado)
UPDATE "Product" SET published = false, "updatedAt" = now()
WHERE name LIKE 'Tênis Adidas Adizero Adios Pro 04%' OR name LIKE 'Tênis Adidas Adizero Evo SL Knit%';

-- Samba OG Bordô voltou ao catálogo da CM Dropp
UPDATE "Variant" SET stock = 5 WHERE stock = 0 AND "productId" IN (SELECT id FROM "Product" WHERE name = 'Tênis Adidas Samba OG Bordô');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-9060-taupe-couro-3kqyo', 'Tênis New Balance 9060 Taupe Couro', '<p>O <strong>Tênis New Balance 9060 Taupe Couro</strong> é o tênis de inspiração running dos anos 2000 com solado robusto em camadas, o mais desejado da New Balance.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 9060</li><li><strong>Cor:</strong> Taupe</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 9060 Taupe Couro | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 9060 Taupe Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 449.90, 210.00, true,
          ARRAY['/images/tenis-new-balance-9060-taupe-couro-3kqyo-0.webp', '/images/tenis-new-balance-9060-taupe-couro-3kqyo-1.webp', '/images/tenis-new-balance-9060-taupe-couro-3kqyo-2.webp', '/images/tenis-new-balance-9060-taupe-couro-3kqyo-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-sb-platom-marrom-k2te8', 'Tênis Nike SB Platom Marrom', '<p>O <strong>Tênis Nike SB Platom Marrom</strong> tem perfil baixo e solado com plataforma, visual casual de inspiração skate.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> SB Platom</li><li><strong>Cor:</strong> Marrom</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike SB Platom Marrom | Tam. 34 ao 39 | Reis Store', 'Tênis Nike SB Platom Marrom: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 249.90, 100.00, true,
          ARRAY['/images/tenis-nike-sb-platom-marrom-k2te8-0.webp', '/images/tenis-nike-sb-platom-marrom-k2te8-1.webp', '/images/tenis-nike-sb-platom-marrom-k2te8-2.webp', '/images/tenis-nike-sb-platom-marrom-k2te8-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-sb-platom-branco-caramelo-zftus', 'Tênis Nike SB Platom Branco Caramelo', '<p>O <strong>Tênis Nike SB Platom Branco Caramelo</strong> tem perfil baixo e solado com plataforma, visual casual de inspiração skate.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> SB Platom</li><li><strong>Cor:</strong> Branco Caramelo</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike SB Platom Branco Caramelo | Tam. 34 ao 39 | Reis Store', 'Tênis Nike SB Platom Branco Caramelo: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 249.90, 100.00, true,
          ARRAY['/images/tenis-nike-sb-platom-branco-caramelo-zftus-0.webp', '/images/tenis-nike-sb-platom-branco-caramelo-zftus-1.webp', '/images/tenis-nike-sb-platom-branco-caramelo-zftus-2.webp', '/images/tenis-nike-sb-platom-branco-caramelo-zftus-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-upland-marrom-rosa-4xiqm', 'Tênis Vans Upland Marrom Rosa', '<p>O <strong>Tênis Vans Upland Marrom Rosa</strong> é um modelo de visual retrô e solado encorpado, com a identidade da Vans.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Upland</li><li><strong>Cor:</strong> Marrom Rosa</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Upland Marrom Rosa | Tam. 34 ao 39 | Reis Store', 'Tênis Vans Upland Marrom Rosa: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-vans-upland-marrom-rosa-4xiqm-0.webp', '/images/tenis-vans-upland-marrom-rosa-4xiqm-1.webp', '/images/tenis-vans-upland-marrom-rosa-4xiqm-2.webp', '/images/tenis-vans-upland-marrom-rosa-4xiqm-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-upland-branco-preto-raulj', 'Tênis Vans Upland Branco Preto', '<p>O <strong>Tênis Vans Upland Branco Preto</strong> é um modelo de visual retrô e solado encorpado, com a identidade da Vans.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Upland</li><li><strong>Cor:</strong> Branco Preto</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Upland Branco Preto | Tam. 38 ao 43 | Reis Store', 'Tênis Vans Upland Branco Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-vans-upland-branco-preto-raulj-0.webp', '/images/tenis-vans-upland-branco-preto-raulj-1.webp', '/images/tenis-vans-upland-branco-preto-raulj-2.webp', '/images/tenis-vans-upland-branco-preto-raulj-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-upland-marrom-antique-lob2v', 'Tênis Vans Upland Marrom Antique', '<p>O <strong>Tênis Vans Upland Marrom Antique</strong> é um modelo de visual retrô e solado encorpado, com a identidade da Vans.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Upland</li><li><strong>Cor:</strong> Marrom Antique</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Upland Marrom Antique | Tam. 34 ao 43 | Reis Store', 'Tênis Vans Upland Marrom Antique: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-vans-upland-marrom-antique-lob2v-0.webp', '/images/tenis-vans-upland-marrom-antique-lob2v-1.webp', '/images/tenis-vans-upland-marrom-antique-lob2v-2.webp', '/images/tenis-vans-upland-marrom-antique-lob2v-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-hylane-cafe-rosa-ihejm', 'Tênis Vans Hylane Café Rosa', '<p>O <strong>Tênis Vans Hylane Café Rosa</strong> é o tênis de solado robusto da Vans, com visual chunky e cano baixo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Hylane</li><li><strong>Cor:</strong> Café Rosa</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Hylane Café Rosa | Tam. 34 ao 39 | Reis Store', 'Tênis Vans Hylane Café Rosa: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 309.90, 135.00, true,
          ARRAY['/images/tenis-vans-hylane-cafe-rosa-ihejm-0.webp', '/images/tenis-vans-hylane-cafe-rosa-ihejm-1.webp', '/images/tenis-vans-hylane-cafe-rosa-ihejm-2.webp', '/images/tenis-vans-hylane-cafe-rosa-ihejm-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-hylane-branco-azul-bb-j5aro', 'Tênis Vans Hylane Branco Azul BB', '<p>O <strong>Tênis Vans Hylane Branco Azul BB</strong> é o tênis de solado robusto da Vans, com visual chunky e cano baixo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Hylane</li><li><strong>Cor:</strong> Branco Azul BB</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Hylane Branco Azul BB | Tam. 34 ao 39 | Reis Store', 'Tênis Vans Hylane Branco Azul BB: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 309.90, 135.00, true,
          ARRAY['/images/tenis-vans-hylane-branco-azul-bb-j5aro-0.webp', '/images/tenis-vans-hylane-branco-azul-bb-j5aro-1.webp', '/images/tenis-vans-hylane-branco-azul-bb-j5aro-2.webp', '/images/tenis-vans-hylane-branco-azul-bb-j5aro-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-hylane-lilas-ha0rd', 'Tênis Vans Hylane Lilás', '<p>O <strong>Tênis Vans Hylane Lilás</strong> é o tênis de solado robusto da Vans, com visual chunky e cano baixo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Hylane</li><li><strong>Cor:</strong> Lilás</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Hylane Lilás | Tam. 34 ao 39 | Reis Store', 'Tênis Vans Hylane Lilás: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 309.90, 135.00, true,
          ARRAY['/images/tenis-vans-hylane-lilas-ha0rd-0.webp', '/images/tenis-vans-hylane-lilas-ha0rd-1.webp', '/images/tenis-vans-hylane-lilas-ha0rd-2.webp', '/images/tenis-vans-hylane-lilas-ha0rd-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-puma-park-off-bordo-el8c7', 'Tênis Puma Park Off Bordo', '<p>O <strong>Tênis Puma Park Off Bordo</strong> é um tênis de perfil baixo e visual limpo, fácil de combinar.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Puma</li><li><strong>Modelo:</strong> Park</li><li><strong>Cor:</strong> Off Bordo</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Puma Park Off Bordo | Tam. 34 ao 39 | Reis Store', 'Tênis Puma Park Off Bordo: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-puma-park-off-bordo-el8c7-0.webp', '/images/tenis-puma-park-off-bordo-el8c7-1.webp', '/images/tenis-puma-park-off-bordo-el8c7-2.webp', '/images/tenis-puma-park-off-bordo-el8c7-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/puma');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-hylane-celeste-rosa-whu06', 'Tênis Vans Hylane Celeste Rosa', '<p>O <strong>Tênis Vans Hylane Celeste Rosa</strong> é o tênis de solado robusto da Vans, com visual chunky e cano baixo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Hylane</li><li><strong>Cor:</strong> Celeste Rosa</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Hylane Celeste Rosa | Tam. 34 ao 39 | Reis Store', 'Tênis Vans Hylane Celeste Rosa: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 309.90, 135.00, true,
          ARRAY['/images/tenis-vans-hylane-celeste-rosa-whu06-0.webp', '/images/tenis-vans-hylane-celeste-rosa-whu06-1.webp', '/images/tenis-vans-hylane-celeste-rosa-whu06-2.webp', '/images/tenis-vans-hylane-celeste-rosa-whu06-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-puma-park-branco-3iizr', 'Tênis Puma Park Branco', '<p>O <strong>Tênis Puma Park Branco</strong> é um tênis de perfil baixo e visual limpo, fácil de combinar.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Puma</li><li><strong>Modelo:</strong> Park</li><li><strong>Cor:</strong> Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Puma Park Branco | Tam. 34 ao 43 | Reis Store', 'Tênis Puma Park Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-puma-park-branco-3iizr-0.webp', '/images/tenis-puma-park-branco-3iizr-1.webp', '/images/tenis-puma-park-branco-3iizr-2.webp', '/images/tenis-puma-park-branco-3iizr-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/puma');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-hylane-preto-branco-fwqzh', 'Tênis Vans Hylane Preto Branco', '<p>O <strong>Tênis Vans Hylane Preto Branco</strong> é o tênis de solado robusto da Vans, com visual chunky e cano baixo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Hylane</li><li><strong>Cor:</strong> Preto Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Hylane Preto Branco | Tam. 34 ao 43 | Reis Store', 'Tênis Vans Hylane Preto Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 309.90, 135.00, true,
          ARRAY['/images/tenis-vans-hylane-preto-branco-fwqzh-0.webp', '/images/tenis-vans-hylane-preto-branco-fwqzh-1.webp', '/images/tenis-vans-hylane-preto-branco-fwqzh-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-07-prm-2-molten-metal-iz7hn', 'Tênis Nike Air Force 07 PRM 2 Molten Metal', '<p>O <strong>Tênis Nike Air Force 07 PRM 2 Molten Metal</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Molten Metal</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 07 PRM 2 Molten Metal | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Air Force 07 PRM 2 Molten Metal: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-nike-air-force-07-prm-2-molten-metal-iz7hn-0.webp', '/images/tenis-nike-air-force-07-prm-2-molten-metal-iz7hn-1.webp', '/images/tenis-nike-air-force-07-prm-2-molten-metal-iz7hn-2.webp', '/images/tenis-nike-air-force-07-prm-2-molten-metal-iz7hn-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-twist-preto-preto-oo9km', 'Tênis Nike Dunk Twist Preto Preto', '<p>O <strong>Tênis Nike Dunk Twist Preto Preto</strong> é uma variação do Dunk com cabedal diferenciado e o perfil de cano baixo que todo mundo conhece.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Twist</li><li><strong>Cor:</strong> Preto Preto</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk Twist Preto Preto | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Dunk Twist Preto Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-dunk-twist-preto-preto-oo9km-0.webp', '/images/tenis-nike-dunk-twist-preto-preto-oo9km-1.webp', '/images/tenis-nike-dunk-twist-preto-preto-oo9km-2.webp', '/images/tenis-nike-dunk-twist-preto-preto-oo9km-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-twist-branco-branco-tgfb6', 'Tênis Nike Dunk Twist Branco Branco', '<p>O <strong>Tênis Nike Dunk Twist Branco Branco</strong> é uma variação do Dunk com cabedal diferenciado e o perfil de cano baixo que todo mundo conhece.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Twist</li><li><strong>Cor:</strong> Branco Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk Twist Branco Branco | Tam. 34 ao 43 | Reis Store', 'Tênis Nike Dunk Twist Branco Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-dunk-twist-branco-branco-tgfb6-0.webp', '/images/tenis-nike-dunk-twist-branco-branco-tgfb6-1.webp', '/images/tenis-nike-dunk-twist-branco-branco-tgfb6-2.webp', '/images/tenis-nike-dunk-twist-branco-branco-tgfb6-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-twist-preto-nobuck-81o3n', 'Tênis Nike Dunk Twist Preto Nobuck', '<p>O <strong>Tênis Nike Dunk Twist Preto Nobuck</strong> é uma variação do Dunk com cabedal diferenciado e o perfil de cano baixo que todo mundo conhece.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Twist</li><li><strong>Cor:</strong> Preto Nobuck</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk Twist Preto Nobuck | Tam. 34 ao 43 | Reis Store', 'Tênis Nike Dunk Twist Preto Nobuck: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-dunk-twist-preto-nobuck-81o3n-0.webp', '/images/tenis-nike-dunk-twist-preto-nobuck-81o3n-1.webp', '/images/tenis-nike-dunk-twist-preto-nobuck-81o3n-2.webp', '/images/tenis-nike-dunk-twist-preto-nobuck-81o3n-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-twist-branco-cinza-mvklj', 'Tênis Nike Dunk Twist Branco Cinza', '<p>O <strong>Tênis Nike Dunk Twist Branco Cinza</strong> é uma variação do Dunk com cabedal diferenciado e o perfil de cano baixo que todo mundo conhece.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Twist</li><li><strong>Cor:</strong> Branco Cinza</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk Twist Branco Cinza | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Dunk Twist Branco Cinza: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-dunk-twist-branco-cinza-mvklj-0.webp', '/images/tenis-nike-dunk-twist-branco-cinza-mvklj-1.webp', '/images/tenis-nike-dunk-twist-branco-cinza-mvklj-2.webp', '/images/tenis-nike-dunk-twist-branco-cinza-mvklj-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-sambae-tricot-off-caramelo-12el1', 'Tênis Adidas Sambae Tricot Off Caramelo', '<p>O <strong>Tênis Adidas Sambae Tricot Off Caramelo</strong> traz o visual do Samba com plataforma leve e cabedal em tricô, confortável para o dia todo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Sambae Tricot</li><li><strong>Cor:</strong> Off Caramelo</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Sambae Tricot Off Caramelo | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Sambae Tricot Off Caramelo: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 289.90, 125.00, true,
          ARRAY['/images/tenis-adidas-sambae-tricot-off-caramelo-12el1-0.webp', '/images/tenis-adidas-sambae-tricot-off-caramelo-12el1-1.webp', '/images/tenis-adidas-sambae-tricot-off-caramelo-12el1-2.webp', '/images/tenis-adidas-sambae-tricot-off-caramelo-12el1-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-sambae-tricot-off-preto-cq3n7', 'Tênis Adidas Sambae Tricot Off Preto', '<p>O <strong>Tênis Adidas Sambae Tricot Off Preto</strong> traz o visual do Samba com plataforma leve e cabedal em tricô, confortável para o dia todo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Sambae Tricot</li><li><strong>Cor:</strong> Off Preto</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Sambae Tricot Off Preto | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Sambae Tricot Off Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 289.90, 125.00, true,
          ARRAY['/images/tenis-adidas-sambae-tricot-off-preto-cq3n7-0.webp', '/images/tenis-adidas-sambae-tricot-off-preto-cq3n7-1.webp', '/images/tenis-adidas-sambae-tricot-off-preto-cq3n7-2.webp', '/images/tenis-adidas-sambae-tricot-off-preto-cq3n7-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-old-skool-preto-branco-o14zc', 'Tênis Vans Old Skool Preto Branco', '<p>O <strong>Tênis Vans Old Skool Preto Branco</strong> é o clássico de skate com a faixa lateral mais famosa do mundo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Old Skool</li><li><strong>Cor:</strong> Preto Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Old Skool Preto Branco | Tam. 34 ao 43 | Reis Store', 'Tênis Vans Old Skool Preto Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 249.90, 105.00, true,
          ARRAY['/images/tenis-vans-old-skool-preto-branco-o14zc-0.webp', '/images/tenis-vans-old-skool-preto-branco-o14zc-1.webp', '/images/tenis-vans-old-skool-preto-branco-o14zc-2.webp', '/images/tenis-vans-old-skool-preto-branco-o14zc-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-era-poa-rukde', 'Tênis Vans Era Poa', '<p>O <strong>Tênis Vans Era Poa</strong> é um dos modelos mais tradicionais da Vans, cano baixo e visual simples.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Era</li><li><strong>Cor:</strong> Poa</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Era Poa | Tam. 34 ao 39 | Reis Store', 'Tênis Vans Era Poa: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-vans-era-poa-rukde-0.webp', '/images/tenis-vans-era-poa-rukde-1.webp', '/images/tenis-vans-era-poa-rukde-2.webp', '/images/tenis-vans-era-poa-rukde-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-perolado-glitter-fjqq2', 'Tênis Nike Air Force 1 Perolado Glitter', '<p>O <strong>Tênis Nike Air Force 1 Perolado Glitter</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Perolado Glitter</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Perolado Glitter | Tam. 34 ao 39 | Reis Store', 'Tênis Nike Air Force 1 Perolado Glitter: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-nike-air-force-1-perolado-glitter-fjqq2-0.webp', '/images/tenis-nike-air-force-1-perolado-glitter-fjqq2-1.webp', '/images/tenis-nike-air-force-1-perolado-glitter-fjqq2-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-prata-glitter-a4kzr', 'Tênis Nike Air Force 1 Prata Glitter', '<p>O <strong>Tênis Nike Air Force 1 Prata Glitter</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Prata Glitter</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Prata Glitter | Tam. 34 ao 39 | Reis Store', 'Tênis Nike Air Force 1 Prata Glitter: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-nike-air-force-1-prata-glitter-a4kzr-0.webp', '/images/tenis-nike-air-force-1-prata-glitter-a4kzr-1.webp', '/images/tenis-nike-air-force-1-prata-glitter-a4kzr-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-sb-low-pro-off-marinho-dcv7e', 'Tênis Nike Dunk SB Low Pro Off Marinho', '<p>O <strong>Tênis Nike Dunk SB Low Pro Off Marinho</strong> é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Low</li><li><strong>Cor:</strong> Off Marinho</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk SB Low Pro Off Marinho | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Dunk SB Low Pro Off Marinho: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-nike-dunk-sb-low-pro-off-marinho-dcv7e-0.webp', '/images/tenis-nike-dunk-sb-low-pro-off-marinho-dcv7e-1.webp', '/images/tenis-nike-dunk-sb-low-pro-off-marinho-dcv7e-2.webp', '/images/tenis-nike-dunk-sb-low-pro-off-marinho-dcv7e-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-sb-low-pro-natural-wbyu5', 'Tênis Nike Dunk SB Low Pro Natural', '<p>O <strong>Tênis Nike Dunk SB Low Pro Natural</strong> é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Low</li><li><strong>Cor:</strong> Natural</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk SB Low Pro Natural | Tam. 34 ao 43 | Reis Store', 'Tênis Nike Dunk SB Low Pro Natural: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-nike-dunk-sb-low-pro-natural-wbyu5-0.webp', '/images/tenis-nike-dunk-sb-low-pro-natural-wbyu5-1.webp', '/images/tenis-nike-dunk-sb-low-pro-natural-wbyu5-2.webp', '/images/tenis-nike-dunk-sb-low-pro-natural-wbyu5-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-jordan-low-preto-branco-f741s', 'Tênis Nike Air Jordan Low Preto Branco', '<p>O <strong>Tênis Nike Air Jordan Low Preto Branco</strong> é o clássico de basquete em versão cano baixo, um dos modelos mais desejados do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Jordan Low</li><li><strong>Cor:</strong> Preto Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Jordan Low Preto Branco | Tam. 34 ao 43 | Reis Store', 'Tênis Nike Air Jordan Low Preto Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-air-jordan-low-preto-branco-f741s-0.webp', '/images/tenis-nike-air-jordan-low-preto-branco-f741s-1.webp', '/images/tenis-nike-air-jordan-low-preto-branco-f741s-2.webp', '/images/tenis-nike-air-jordan-low-preto-branco-f741s-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-jordan-low-marinho-lrjj7', 'Tênis Nike Air Jordan Low Marinho', '<p>O <strong>Tênis Nike Air Jordan Low Marinho</strong> é o clássico de basquete em versão cano baixo, um dos modelos mais desejados do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Jordan Low</li><li><strong>Cor:</strong> Marinho</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Jordan Low Marinho | Tam. 34 ao 43 | Reis Store', 'Tênis Nike Air Jordan Low Marinho: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-air-jordan-low-marinho-lrjj7-0.webp', '/images/tenis-nike-air-jordan-low-marinho-lrjj7-1.webp', '/images/tenis-nike-air-jordan-low-marinho-lrjj7-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-hylane-off-verde-yy47x', 'Tênis Vans Hylane Off Verde', '<p>O <strong>Tênis Vans Hylane Off Verde</strong> é o tênis de solado robusto da Vans, com visual chunky e cano baixo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Hylane</li><li><strong>Cor:</strong> Off Verde</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Hylane Off Verde | Tam. 34 ao 43 | Reis Store', 'Tênis Vans Hylane Off Verde: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 309.90, 135.00, true,
          ARRAY['/images/tenis-vans-hylane-off-verde-yy47x-0.webp', '/images/tenis-vans-hylane-off-verde-yy47x-1.webp', '/images/tenis-vans-hylane-off-verde-yy47x-2.webp', '/images/tenis-vans-hylane-off-verde-yy47x-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-sambae-branco-brilho-m6jei', 'Tênis Adidas Sambae Branco Brilho', '<p>O <strong>Tênis Adidas Sambae Branco Brilho</strong> é a releitura do Samba com plataforma, visual retrô e muito estilo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Sambae</li><li><strong>Cor:</strong> Branco Brilho</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Sambae Branco Brilho | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Sambae Branco Brilho: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-adidas-sambae-branco-brilho-m6jei-0.webp', '/images/tenis-adidas-sambae-branco-brilho-m6jei-1.webp', '/images/tenis-adidas-sambae-branco-brilho-m6jei-2.webp', '/images/tenis-adidas-sambae-branco-brilho-m6jei-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-sb-platom-bordo-branco-49g1z', 'Tênis Nike SB Platom Bordo Branco', '<p>O <strong>Tênis Nike SB Platom Bordo Branco</strong> tem perfil baixo e solado com plataforma, visual casual de inspiração skate.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> SB Platom</li><li><strong>Cor:</strong> Bordo Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike SB Platom Bordo Branco | Tam. 34 ao 39 | Reis Store', 'Tênis Nike SB Platom Bordo Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 249.90, 100.00, true,
          ARRAY['/images/tenis-nike-sb-platom-bordo-branco-49g1z-0.webp', '/images/tenis-nike-sb-platom-bordo-branco-49g1z-1.webp', '/images/tenis-nike-sb-platom-bordo-branco-49g1z-2.webp', '/images/tenis-nike-sb-platom-bordo-branco-49g1z-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-9060-off-caqui-a24me', 'Tênis New Balance 9060 Off Caqui', '<p>O <strong>Tênis New Balance 9060 Off Caqui</strong> é o tênis de inspiração running dos anos 2000 com solado robusto em camadas, o mais desejado da New Balance.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 9060</li><li><strong>Cor:</strong> Off Caqui</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 9060 Off Caqui | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 9060 Off Caqui: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-new-balance-9060-off-caqui-a24me-0.webp', '/images/tenis-new-balance-9060-off-caqui-a24me-1.webp', '/images/tenis-new-balance-9060-off-caqui-a24me-2.webp', '/images/tenis-new-balance-9060-off-caqui-a24me-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-9060-grafite-preto-abbkw', 'Tênis New Balance 9060 Grafite Preto', '<p>O <strong>Tênis New Balance 9060 Grafite Preto</strong> é o tênis de inspiração running dos anos 2000 com solado robusto em camadas, o mais desejado da New Balance.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 9060</li><li><strong>Cor:</strong> Grafite Preto</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 9060 Grafite Preto | Tam. 34 ao 43 | Reis Store', 'Tênis New Balance 9060 Grafite Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-new-balance-9060-grafite-preto-abbkw-0.webp', '/images/tenis-new-balance-9060-grafite-preto-abbkw-1.webp', '/images/tenis-new-balance-9060-grafite-preto-abbkw-2.webp', '/images/tenis-new-balance-9060-grafite-preto-abbkw-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-sl-72-marinho-bege-2t5to', 'Tênis Adidas SL 72 Marinho Bege', '<p>O <strong>Tênis Adidas SL 72 Marinho Bege</strong> é o runner retrô dos anos 70 com perfil fino e visual vintage.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> SL 72</li><li><strong>Cor:</strong> Marinho Bege</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas SL 72 Marinho Bege | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas SL 72 Marinho Bege: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-adidas-sl-72-marinho-bege-2t5to-0.webp', '/images/tenis-adidas-sl-72-marinho-bege-2t5to-1.webp', '/images/tenis-adidas-sl-72-marinho-bege-2t5to-2.webp', '/images/tenis-adidas-sl-72-marinho-bege-2t5to-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/sl-72');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-sl-72-caramelo-marrom-5xpn6', 'Tênis Adidas SL 72 Caramelo Marrom', '<p>O <strong>Tênis Adidas SL 72 Caramelo Marrom</strong> é o runner retrô dos anos 70 com perfil fino e visual vintage.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> SL 72</li><li><strong>Cor:</strong> Caramelo Marrom</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas SL 72 Caramelo Marrom | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas SL 72 Caramelo Marrom: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-adidas-sl-72-caramelo-marrom-5xpn6-0.webp', '/images/tenis-adidas-sl-72-caramelo-marrom-5xpn6-1.webp', '/images/tenis-adidas-sl-72-caramelo-marrom-5xpn6-2.webp', '/images/tenis-adidas-sl-72-caramelo-marrom-5xpn6-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/sl-72');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-retro-abzorb-cafe-vcglf', 'Tênis New Balance Retro Abzorb Café', '<p>O <strong>Tênis New Balance Retro Abzorb Café</strong> é um tênis de visual retrô com amortecimento confortável.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> Retro Abzorb</li><li><strong>Cor:</strong> Café</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance Retro Abzorb Café | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance Retro Abzorb Café: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 249.90, 100.00, true,
          ARRAY['/images/tenis-new-balance-retro-abzorb-cafe-vcglf-0.webp', '/images/tenis-new-balance-retro-abzorb-cafe-vcglf-1.webp', '/images/tenis-new-balance-retro-abzorb-cafe-vcglf-2.webp', '/images/tenis-new-balance-retro-abzorb-cafe-vcglf-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-retro-abzorb-off-caramelo-84qcw', 'Tênis New Balance Retro Abzorb Off Caramelo', '<p>O <strong>Tênis New Balance Retro Abzorb Off Caramelo</strong> é um tênis de visual retrô com amortecimento confortável.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> Retro Abzorb</li><li><strong>Cor:</strong> Off Caramelo</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance Retro Abzorb Off Caramelo | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance Retro Abzorb Off Caramelo: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 249.90, 100.00, true,
          ARRAY['/images/tenis-new-balance-retro-abzorb-off-caramelo-84qcw-0.webp', '/images/tenis-new-balance-retro-abzorb-off-caramelo-84qcw-1.webp', '/images/tenis-new-balance-retro-abzorb-off-caramelo-84qcw-2.webp', '/images/tenis-new-balance-retro-abzorb-off-caramelo-84qcw-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-advanced-off-caramelo-bwgkj', 'Tênis Adidas Advanced Off Caramelo', '<p>O <strong>Tênis Adidas Advanced Off Caramelo</strong> é um tênis de inspiração skate, simples e versátil para o dia a dia.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Advanced</li><li><strong>Cor:</strong> Off Caramelo</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Advanced Off Caramelo | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Advanced Off Caramelo: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 249.90, 105.00, true,
          ARRAY['/images/tenis-adidas-advanced-off-caramelo-bwgkj-0.webp', '/images/tenis-adidas-advanced-off-caramelo-bwgkj-1.webp', '/images/tenis-adidas-advanced-off-caramelo-bwgkj-2.webp', '/images/tenis-adidas-advanced-off-caramelo-bwgkj-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-advanced-verde-off-4uwdt', 'Tênis Adidas Advanced Verde Off', '<p>O <strong>Tênis Adidas Advanced Verde Off</strong> é um tênis de inspiração skate, simples e versátil para o dia a dia.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Advanced</li><li><strong>Cor:</strong> Verde Off</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Advanced Verde Off | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Advanced Verde Off: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 249.90, 105.00, true,
          ARRAY['/images/tenis-adidas-advanced-verde-off-4uwdt-0.webp', '/images/tenis-adidas-advanced-verde-off-4uwdt-1.webp', '/images/tenis-adidas-advanced-verde-off-4uwdt-2.webp', '/images/tenis-adidas-advanced-verde-off-4uwdt-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-advanced-preto-branco-gkb3g', 'Tênis Adidas Advanced Preto Branco', '<p>O <strong>Tênis Adidas Advanced Preto Branco</strong> é um tênis de inspiração skate, simples e versátil para o dia a dia.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Advanced</li><li><strong>Cor:</strong> Preto Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Advanced Preto Branco | Tam. 34 ao 43 | Reis Store', 'Tênis Adidas Advanced Preto Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 249.90, 105.00, true,
          ARRAY['/images/tenis-adidas-advanced-preto-branco-gkb3g-0.webp', '/images/tenis-adidas-advanced-preto-branco-gkb3g-1.webp', '/images/tenis-adidas-advanced-preto-branco-gkb3g-2.webp', '/images/tenis-adidas-advanced-preto-branco-gkb3g-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-samba-xlg-perola-5a517', 'Tênis Adidas Samba XLG Pérola', '<p>O <strong>Tênis Adidas Samba XLG Pérola</strong> é a versão de sola alta do Samba: o mesmo perfil clássico com plataforma mais encorpada.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba XLG</li><li><strong>Cor:</strong> Pérola</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Samba XLG Pérola | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Samba XLG Pérola: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 289.90, 125.00, true,
          ARRAY['/images/tenis-adidas-samba-xlg-perola-5a517-0.webp', '/images/tenis-adidas-samba-xlg-perola-5a517-1.webp', '/images/tenis-adidas-samba-xlg-perola-5a517-2.webp', '/images/tenis-adidas-samba-xlg-perola-5a517-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-glitter-e3emr', 'Tênis Nike Air Force 1 Glitter', '<p>O <strong>Tênis Nike Air Force 1 Glitter</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Glitter</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Glitter | Tam. 34 ao 39 | Reis Store', 'Tênis Nike Air Force 1 Glitter: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-air-force-1-glitter-e3emr-0.webp', '/images/tenis-nike-air-force-1-glitter-e3emr-1.webp', '/images/tenis-nike-air-force-1-glitter-e3emr-2.webp', '/images/tenis-nike-air-force-1-glitter-e3emr-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-samba-og-cafe-bordo-2zfq3', 'Tênis Adidas Samba OG Café Bordo', '<p>O <strong>Tênis Adidas Samba OG Café Bordo</strong> é um dos tênis mais icônicos de todos os tempos: perfil baixo, biqueira marcante e a clássica sola de borracha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba OG</li><li><strong>Cor:</strong> Café Bordo</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Samba OG Café Bordo | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Samba OG Café Bordo: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-adidas-samba-og-cafe-bordo-2zfq3-0.webp', '/images/tenis-adidas-samba-og-cafe-bordo-2zfq3-1.webp', '/images/tenis-adidas-samba-og-cafe-bordo-2zfq3-2.webp', '/images/tenis-adidas-samba-og-cafe-bordo-2zfq3-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/samba-og');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-spezial-preto-branco-x1tv3', 'Tênis Adidas Spezial Preto Branco', '<p>O <strong>Tênis Adidas Spezial Preto Branco</strong> é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Spezial</li><li><strong>Cor:</strong> Preto Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Spezial Preto Branco | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Spezial Preto Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 289.90, 125.00, true,
          ARRAY['/images/tenis-adidas-spezial-preto-branco-x1tv3-0.webp', '/images/tenis-adidas-spezial-preto-branco-x1tv3-1.webp', '/images/tenis-adidas-spezial-preto-branco-x1tv3-2.webp', '/images/tenis-adidas-spezial-preto-branco-x1tv3-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-sb-platom-marrom-pink-a994g', 'Tênis Nike SB Platom Marrom Pink', '<p>O <strong>Tênis Nike SB Platom Marrom Pink</strong> tem perfil baixo e solado com plataforma, visual casual de inspiração skate.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> SB Platom</li><li><strong>Cor:</strong> Marrom Pink</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike SB Platom Marrom Pink | Tam. 34 ao 39 | Reis Store', 'Tênis Nike SB Platom Marrom Pink: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 249.90, 100.00, true,
          ARRAY['/images/tenis-nike-sb-platom-marrom-pink-a994g-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-sb-platom-branco-preto-c7br4', 'Tênis Nike SB Platom Branco Preto', '<p>O <strong>Tênis Nike SB Platom Branco Preto</strong> tem perfil baixo e solado com plataforma, visual casual de inspiração skate.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> SB Platom</li><li><strong>Cor:</strong> Branco Preto</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike SB Platom Branco Preto | Tam. 34 ao 39 | Reis Store', 'Tênis Nike SB Platom Branco Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 249.90, 100.00, true,
          ARRAY['/images/tenis-nike-sb-platom-branco-preto-c7br4-0.webp', '/images/tenis-nike-sb-platom-branco-preto-c7br4-1.webp', '/images/tenis-nike-sb-platom-branco-preto-c7br4-2.webp', '/images/tenis-nike-sb-platom-branco-preto-c7br4-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-sb-platom-off-bege-gd8ln', 'Tênis Nike SB Platom Off Bege', '<p>O <strong>Tênis Nike SB Platom Off Bege</strong> tem perfil baixo e solado com plataforma, visual casual de inspiração skate.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> SB Platom</li><li><strong>Cor:</strong> Off Bege</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike SB Platom Off Bege | Tam. 34 ao 39 | Reis Store', 'Tênis Nike SB Platom Off Bege: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 249.90, 100.00, true,
          ARRAY['/images/tenis-nike-sb-platom-off-bege-gd8ln-0.webp', '/images/tenis-nike-sb-platom-off-bege-gd8ln-1.webp', '/images/tenis-nike-sb-platom-off-bege-gd8ln-2.webp', '/images/tenis-nike-sb-platom-off-bege-gd8ln-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-sb-platom-off-cinza-5ijqg', 'Tênis Nike SB Platom Off Cinza', '<p>O <strong>Tênis Nike SB Platom Off Cinza</strong> tem perfil baixo e solado com plataforma, visual casual de inspiração skate.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> SB Platom</li><li><strong>Cor:</strong> Off Cinza</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike SB Platom Off Cinza | Tam. 34 ao 39 | Reis Store', 'Tênis Nike SB Platom Off Cinza: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 249.90, 100.00, true,
          ARRAY['/images/tenis-nike-sb-platom-off-cinza-5ijqg-0.webp', '/images/tenis-nike-sb-platom-off-cinza-5ijqg-1.webp', '/images/tenis-nike-sb-platom-off-cinza-5ijqg-2.webp', '/images/tenis-nike-sb-platom-off-cinza-5ijqg-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-sb-low-pro-verde-musgo-rynad', 'Tênis Nike Dunk SB Low Pro Verde Musgo', '<p>O <strong>Tênis Nike Dunk SB Low Pro Verde Musgo</strong> é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Low</li><li><strong>Cor:</strong> Verde Musgo</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk SB Low Pro Verde Musgo | Tam. 34 ao 43 | Reis Store', 'Tênis Nike Dunk SB Low Pro Verde Musgo: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-nike-dunk-sb-low-pro-verde-musgo-rynad-0.webp', '/images/tenis-nike-dunk-sb-low-pro-verde-musgo-rynad-1.webp', '/images/tenis-nike-dunk-sb-low-pro-verde-musgo-rynad-2.webp', '/images/tenis-nike-dunk-sb-low-pro-verde-musgo-rynad-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-sb-low-pro-marrom-pink-77ebp', 'Tênis Nike Dunk SB Low Pro Marrom Pink', '<p>O <strong>Tênis Nike Dunk SB Low Pro Marrom Pink</strong> é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Low</li><li><strong>Cor:</strong> Marrom Pink</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk SB Low Pro Marrom Pink | Tam. 34 ao 39 | Reis Store', 'Tênis Nike Dunk SB Low Pro Marrom Pink: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-nike-dunk-sb-low-pro-marrom-pink-77ebp-0.webp', '/images/tenis-nike-dunk-sb-low-pro-marrom-pink-77ebp-1.webp', '/images/tenis-nike-dunk-sb-low-pro-marrom-pink-77ebp-2.webp', '/images/tenis-nike-dunk-sb-low-pro-marrom-pink-77ebp-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-caramelo-2acsx', 'Tênis Nike Air Force 1 Caramelo', '<p>O <strong>Tênis Nike Air Force 1 Caramelo</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Caramelo</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Caramelo | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Air Force 1 Caramelo: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-nike-air-force-1-caramelo-2acsx-0.webp', '/images/tenis-nike-air-force-1-caramelo-2acsx-1.webp', '/images/tenis-nike-air-force-1-caramelo-2acsx-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-branco-branco-ujwny', 'Tênis Nike Air Force 1 Branco Branco', '<p>O <strong>Tênis Nike Air Force 1 Branco Branco</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Branco Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Branco Branco | Tam. 34 ao 43 | Reis Store', 'Tênis Nike Air Force 1 Branco Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-nike-air-force-1-branco-branco-ujwny-0.webp', '/images/tenis-nike-air-force-1-branco-branco-ujwny-1.webp', '/images/tenis-nike-air-force-1-branco-branco-ujwny-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-preto-preto-ymi90', 'Tênis Nike Air Force 1 Preto Preto', '<p>O <strong>Tênis Nike Air Force 1 Preto Preto</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Preto Preto</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Preto Preto | Tam. 34 ao 43 | Reis Store', 'Tênis Nike Air Force 1 Preto Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-nike-air-force-1-preto-preto-ymi90-0.webp', '/images/tenis-nike-air-force-1-preto-preto-ymi90-1.webp', '/images/tenis-nike-air-force-1-preto-preto-ymi90-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-preto-nobuck-5w101', 'Tênis Nike Air Force 1 Preto Nobuck', '<p>O <strong>Tênis Nike Air Force 1 Preto Nobuck</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Preto Nobuck</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Preto Nobuck | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Air Force 1 Preto Nobuck: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-nike-air-force-1-preto-nobuck-5w101-0.webp', '/images/tenis-nike-air-force-1-preto-nobuck-5w101-1.webp', '/images/tenis-nike-air-force-1-preto-nobuck-5w101-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-hylane-preto-branco-vermelho-9vij5', 'Tênis Vans Hylane Preto Branco Vermelho', '<p>O <strong>Tênis Vans Hylane Preto Branco Vermelho</strong> é o tênis de solado robusto da Vans, com visual chunky e cano baixo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Hylane</li><li><strong>Cor:</strong> Preto Branco Vermelho</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Hylane Preto Branco Vermelho | Tam. 38 ao 43 | Reis Store', 'Tênis Vans Hylane Preto Branco Vermelho: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 309.90, 135.00, true,
          ARRAY['/images/tenis-vans-hylane-preto-branco-vermelho-9vij5-0.webp', '/images/tenis-vans-hylane-preto-branco-vermelho-9vij5-1.webp', '/images/tenis-vans-hylane-preto-branco-vermelho-9vij5-2.webp', '/images/tenis-vans-hylane-preto-branco-vermelho-9vij5-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('sapatenis-hugo-boss-cafe-bvl13', 'Sapatênis Hugo Boss Café', '<p>O <strong>Sapatênis Hugo Boss Café</strong> une o conforto do tênis com o visual mais arrumado do sapato.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Hugo Boss</li><li><strong>Modelo:</strong> Sapatênis</li><li><strong>Cor:</strong> Café</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Sapatênis Hugo Boss Café | Tam. 38 ao 43 | Reis Store', 'Sapatênis Hugo Boss Café: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 249.90, 95.00, true,
          ARRAY['/images/sapatenis-hugo-boss-cafe-bvl13-0.webp', '/images/sapatenis-hugo-boss-cafe-bvl13-1.webp', '/images/sapatenis-hugo-boss-cafe-bvl13-2.webp', '/images/sapatenis-hugo-boss-cafe-bvl13-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/hugo-boss');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('sapatenis-hugo-boss-off-gelo-7pjm4', 'Sapatênis Hugo Boss Off Gelo', '<p>O <strong>Sapatênis Hugo Boss Off Gelo</strong> une o conforto do tênis com o visual mais arrumado do sapato.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Hugo Boss</li><li><strong>Modelo:</strong> Sapatênis</li><li><strong>Cor:</strong> Off Gelo</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Sapatênis Hugo Boss Off Gelo | Tam. 38 ao 43 | Reis Store', 'Sapatênis Hugo Boss Off Gelo: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 249.90, 95.00, true,
          ARRAY['/images/sapatenis-hugo-boss-off-gelo-7pjm4-0.webp', '/images/sapatenis-hugo-boss-off-gelo-7pjm4-1.webp', '/images/sapatenis-hugo-boss-off-gelo-7pjm4-2.webp', '/images/sapatenis-hugo-boss-off-gelo-7pjm4-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/hugo-boss');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('sapatenis-hugo-boss-ret-preto-branco-spfn3', 'Sapatênis Hugo Boss Ret Preto Branco', '<p>O <strong>Sapatênis Hugo Boss Ret Preto Branco</strong> une o conforto do tênis com o visual mais arrumado do sapato.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Hugo Boss</li><li><strong>Modelo:</strong> Sapatênis</li><li><strong>Cor:</strong> Preto Branco</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Sapatênis Hugo Boss Ret Preto Branco | Tam. 38 ao 43 | Reis Store', 'Sapatênis Hugo Boss Ret Preto Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 249.90, 95.00, true,
          ARRAY['/images/sapatenis-hugo-boss-ret-preto-branco-spfn3-0.webp', '/images/sapatenis-hugo-boss-ret-preto-branco-spfn3-1.webp', '/images/sapatenis-hugo-boss-ret-preto-branco-spfn3-2.webp', '/images/sapatenis-hugo-boss-ret-preto-branco-spfn3-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/hugo-boss');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-puma-park-bilk-branco-preto-v9lg8', 'Tênis Puma Park Bilk Branco Preto', '<p>O <strong>Tênis Puma Park Bilk Branco Preto</strong> é um tênis de perfil baixo e visual limpo, fácil de combinar.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Puma</li><li><strong>Modelo:</strong> Park</li><li><strong>Cor:</strong> Branco Preto</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Puma Park Bilk Branco Preto | Tam. 34 ao 43 | Reis Store', 'Tênis Puma Park Bilk Branco Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 249.90, 105.00, true,
          ARRAY['/images/tenis-puma-park-bilk-branco-preto-v9lg8-0.webp', '/images/tenis-puma-park-bilk-branco-preto-v9lg8-1.webp', '/images/tenis-puma-park-bilk-branco-preto-v9lg8-2.webp', '/images/tenis-puma-park-bilk-branco-preto-v9lg8-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/puma');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-ultrarange-knit-verde-3f7m5', 'Tênis Vans Ultrarange Knit Verde', '<p>O <strong>Tênis Vans Ultrarange Knit Verde</strong> tem cabedal leve e solado macio, feito para conforto no dia a dia.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Ultrarange</li><li><strong>Cor:</strong> Verde</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Ultrarange Knit Verde | Tam. 34 ao 43 | Reis Store', 'Tênis Vans Ultrarange Knit Verde: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 259.90, 110.00, true,
          ARRAY['/images/tenis-vans-ultrarange-knit-verde-3f7m5-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-ultrarange-knit-cinza-m9y8m', 'Tênis Vans Ultrarange Knit Cinza', '<p>O <strong>Tênis Vans Ultrarange Knit Cinza</strong> tem cabedal leve e solado macio, feito para conforto no dia a dia.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Ultrarange</li><li><strong>Cor:</strong> Cinza</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Ultrarange Knit Cinza | Tam. 34 ao 43 | Reis Store', 'Tênis Vans Ultrarange Knit Cinza: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 259.90, 110.00, true,
          ARRAY['/images/tenis-vans-ultrarange-knit-cinza-m9y8m-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-ultrarange-knit-preto-branco-puge4', 'Tênis Vans Ultrarange Knit Preto Branco', '<p>O <strong>Tênis Vans Ultrarange Knit Preto Branco</strong> tem cabedal leve e solado macio, feito para conforto no dia a dia.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Ultrarange</li><li><strong>Cor:</strong> Preto Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Ultrarange Knit Preto Branco | Tam. 34 ao 43 | Reis Store', 'Tênis Vans Ultrarange Knit Preto Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 259.90, 110.00, true,
          ARRAY['/images/tenis-vans-ultrarange-knit-preto-branco-puge4-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-forum-low-branco-branco-4ly2b', 'Tênis Adidas Forum Low Branco Branco', '<p>O <strong>Tênis Adidas Forum Low Branco Branco</strong> é o clássico de basquete dos anos 80 em versão cano baixo, com a tira no tornozelo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Forum Low</li><li><strong>Cor:</strong> Branco Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Forum Low Branco Branco | Tam. 34 ao 43 | Reis Store', 'Tênis Adidas Forum Low Branco Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-adidas-forum-low-branco-branco-4ly2b-0.webp', '/images/tenis-adidas-forum-low-branco-branco-4ly2b-1.webp', '/images/tenis-adidas-forum-low-branco-branco-4ly2b-2.webp', '/images/tenis-adidas-forum-low-branco-branco-4ly2b-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-forum-low-camurca-cinza-u6puf', 'Tênis Adidas Forum Low Camurça Cinza', '<p>O <strong>Tênis Adidas Forum Low Camurça Cinza</strong> é o clássico de basquete dos anos 80 em versão cano baixo, com a tira no tornozelo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Forum Low</li><li><strong>Cor:</strong> Camurça Cinza</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Forum Low Camurça Cinza | Tam. 38 ao 43 | Reis Store', 'Tênis Adidas Forum Low Camurça Cinza: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-adidas-forum-low-camurca-cinza-u6puf-0.webp', '/images/tenis-adidas-forum-low-camurca-cinza-u6puf-1.webp', '/images/tenis-adidas-forum-low-camurca-cinza-u6puf-2.webp', '/images/tenis-adidas-forum-low-camurca-cinza-u6puf-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-bailleli-preto-preto-branco-mmg5a', 'Tênis Nike Bailleli Preto Preto Branco', '<p>O <strong>Tênis Nike Bailleli Preto Preto Branco</strong> é um tênis de visual moderno e perfil baixo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Bailleli</li><li><strong>Cor:</strong> Preto Preto Branco</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Bailleli Preto Preto Branco | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Bailleli Preto Preto Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 489.90, 230.00, true,
          ARRAY['/images/tenis-nike-bailleli-preto-preto-branco-mmg5a-0.webp', '/images/tenis-nike-bailleli-preto-preto-branco-mmg5a-1.webp', '/images/tenis-nike-bailleli-preto-preto-branco-mmg5a-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-grand-court-branco-preto-ygsb5', 'Tênis Adidas Grand Court Branco Preto', '<p>O <strong>Tênis Adidas Grand Court Branco Preto</strong> é um tênis de inspiração tênis de quadra, limpo e fácil de combinar.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Grand Court</li><li><strong>Cor:</strong> Branco Preto</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Grand Court Branco Preto | Tam. 34 ao 43 | Reis Store', 'Tênis Adidas Grand Court Branco Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-adidas-grand-court-branco-preto-ygsb5-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-neo-2-0-marrom-nmz5s', 'Tênis Vans Neo 2.0 Marrom', '<p>O <strong>Tênis Vans Neo 2.0 Marrom</strong> tem visual moderno, solado macio e cabedal leve.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Neo 2.0</li><li><strong>Cor:</strong> Marrom</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Neo 2.0 Marrom | Tam. 38 ao 43 | Reis Store', 'Tênis Vans Neo 2.0 Marrom: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 249.90, 105.00, true,
          ARRAY['/images/tenis-vans-neo-2-0-marrom-nmz5s-0.webp', '/images/tenis-vans-neo-2-0-marrom-nmz5s-1.webp', '/images/tenis-vans-neo-2-0-marrom-nmz5s-2.webp', '/images/tenis-vans-neo-2-0-marrom-nmz5s-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-neo-2-0-preto-branco-jjepb', 'Tênis Vans Neo 2.0 Preto Branco', '<p>O <strong>Tênis Vans Neo 2.0 Preto Branco</strong> tem visual moderno, solado macio e cabedal leve.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Neo 2.0</li><li><strong>Cor:</strong> Preto Branco</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Neo 2.0 Preto Branco | Tam. 38 ao 43 | Reis Store', 'Tênis Vans Neo 2.0 Preto Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 249.90, 105.00, true,
          ARRAY['/images/tenis-vans-neo-2-0-preto-branco-jjepb-0.webp', '/images/tenis-vans-neo-2-0-preto-branco-jjepb-1.webp', '/images/tenis-vans-neo-2-0-preto-branco-jjepb-2.webp', '/images/tenis-vans-neo-2-0-preto-branco-jjepb-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-neo-2-0-branco-cinza-2tp3k', 'Tênis Vans Neo 2.0 Branco Cinza', '<p>O <strong>Tênis Vans Neo 2.0 Branco Cinza</strong> tem visual moderno, solado macio e cabedal leve.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Neo 2.0</li><li><strong>Cor:</strong> Branco Cinza</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Neo 2.0 Branco Cinza | Tam. 38 ao 43 | Reis Store', 'Tênis Vans Neo 2.0 Branco Cinza: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 249.90, 105.00, true,
          ARRAY['/images/tenis-vans-neo-2-0-branco-cinza-2tp3k-0.webp', '/images/tenis-vans-neo-2-0-branco-cinza-2tp3k-1.webp', '/images/tenis-vans-neo-2-0-branco-cinza-2tp3k-2.webp', '/images/tenis-vans-neo-2-0-branco-cinza-2tp3k-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-neo-2-0-branco-marrom-lh9sc', 'Tênis Vans Neo 2.0 Branco Marrom', '<p>O <strong>Tênis Vans Neo 2.0 Branco Marrom</strong> tem visual moderno, solado macio e cabedal leve.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Neo 2.0</li><li><strong>Cor:</strong> Branco Marrom</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Neo 2.0 Branco Marrom | Tam. 38 ao 43 | Reis Store', 'Tênis Vans Neo 2.0 Branco Marrom: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 249.90, 105.00, true,
          ARRAY['/images/tenis-vans-neo-2-0-branco-marrom-lh9sc-0.webp', '/images/tenis-vans-neo-2-0-branco-marrom-lh9sc-1.webp', '/images/tenis-vans-neo-2-0-branco-marrom-lh9sc-2.webp', '/images/tenis-vans-neo-2-0-branco-marrom-lh9sc-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-antique-4afmk', 'Tênis Nike Air Force 1 Antique', '<p>O <strong>Tênis Nike Air Force 1 Antique</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Antique</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Antique | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Air Force 1 Antique: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-nike-air-force-1-antique-4afmk-0.webp', '/images/tenis-nike-air-force-1-antique-4afmk-1.webp', '/images/tenis-nike-air-force-1-antique-4afmk-2.webp', '/images/tenis-nike-air-force-1-antique-4afmk-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-off-preto-1lgnj', 'Tênis Nike Air Force 1 Off Preto', '<p>O <strong>Tênis Nike Air Force 1 Off Preto</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Off Preto</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Off Preto | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Air Force 1 Off Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 259.90, 110.00, true,
          ARRAY['/images/tenis-nike-air-force-1-off-preto-1lgnj-0.webp', '/images/tenis-nike-air-force-1-off-preto-1lgnj-1.webp', '/images/tenis-nike-air-force-1-off-preto-1lgnj-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-grafite-nobuck-p5099', 'Tênis Nike Air Force 1 Grafite Nobuck', '<p>O <strong>Tênis Nike Air Force 1 Grafite Nobuck</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Grafite Nobuck</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Grafite Nobuck | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Air Force 1 Grafite Nobuck: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 259.90, 110.00, true,
          ARRAY['/images/tenis-nike-air-force-1-grafite-nobuck-p5099-0.webp', '/images/tenis-nike-air-force-1-grafite-nobuck-p5099-1.webp', '/images/tenis-nike-air-force-1-grafite-nobuck-p5099-2.webp', '/images/tenis-nike-air-force-1-grafite-nobuck-p5099-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-preto-azul-krgh0', 'Tênis Nike Air Force 1 Preto Azul', '<p>O <strong>Tênis Nike Air Force 1 Preto Azul</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Preto Azul</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Preto Azul | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Air Force 1 Preto Azul: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 249.90, 105.00, true,
          ARRAY['/images/tenis-nike-air-force-1-preto-azul-krgh0-0.webp', '/images/tenis-nike-air-force-1-preto-azul-krgh0-1.webp', '/images/tenis-nike-air-force-1-preto-azul-krgh0-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-204l-bege-azul-couro-2pjak', 'Tênis New Balance 204L Bege Azul Couro', '<p>O <strong>Tênis New Balance 204L Bege Azul Couro</strong> é um modelo de perfil baixo com visual retrô e acabamento refinado.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 204L</li><li><strong>Cor:</strong> Bege Azul</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 204L Bege Azul Couro | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 204L Bege Azul Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 469.90, 220.00, true,
          ARRAY['/images/tenis-new-balance-204l-bege-azul-couro-2pjak-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-9060-mint-rose-couro-pi2e0', 'Tênis New Balance 9060 Mint Rosê Couro', '<p>O <strong>Tênis New Balance 9060 Mint Rosê Couro</strong> é o tênis de inspiração running dos anos 2000 com solado robusto em camadas, o mais desejado da New Balance.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 9060</li><li><strong>Cor:</strong> Mint Rosê</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 9060 Mint Rosê Couro | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 9060 Mint Rosê Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 449.90, 210.00, true,
          ARRAY['/images/tenis-new-balance-9060-mint-rose-couro-pi2e0-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-grafite-preto-21v3a', 'Tênis Nike Air Force 1 Grafite Preto', '<p>O <strong>Tênis Nike Air Force 1 Grafite Preto</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Grafite Preto</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Grafite Preto | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Air Force 1 Grafite Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-nike-air-force-1-grafite-preto-21v3a-0.webp', '/images/tenis-nike-air-force-1-grafite-preto-21v3a-1.webp', '/images/tenis-nike-air-force-1-grafite-preto-21v3a-2.webp', '/images/tenis-nike-air-force-1-grafite-preto-21v3a-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-9060-marinho-bege-pemlw', 'Tênis New Balance 9060 Marinho Bege', '<p>O <strong>Tênis New Balance 9060 Marinho Bege</strong> é o tênis de inspiração running dos anos 2000 com solado robusto em camadas, o mais desejado da New Balance.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 9060</li><li><strong>Cor:</strong> Marinho Bege</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 9060 Marinho Bege | Tam. 38 ao 43 | Reis Store', 'Tênis New Balance 9060 Marinho Bege: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-new-balance-9060-marinho-bege-pemlw-0.webp', '/images/tenis-new-balance-9060-marinho-bege-pemlw-1.webp', '/images/tenis-new-balance-9060-marinho-bege-pemlw-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-9060-preto-onix-emtm2', 'Tênis New Balance 9060 Preto Onix', '<p>O <strong>Tênis New Balance 9060 Preto Onix</strong> é o tênis de inspiração running dos anos 2000 com solado robusto em camadas, o mais desejado da New Balance.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 9060</li><li><strong>Cor:</strong> Preto Onix</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 9060 Preto Onix | Tam. 38 ao 43 | Reis Store', 'Tênis New Balance 9060 Preto Onix: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-new-balance-9060-preto-onix-emtm2-0.webp', '/images/tenis-new-balance-9060-preto-onix-emtm2-1.webp', '/images/tenis-new-balance-9060-preto-onix-emtm2-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-campus-00s-cinnamon-rose-ukhys', 'Tênis Adidas Campus 00s Cinnamon Rose', '<p>O <strong>Tênis Adidas Campus 00s Cinnamon Rose</strong> é o clássico de skate dos anos 2000 com cabedal robusto e língua acolchoada.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Campus 00s</li><li><strong>Cor:</strong> Cinnamon Rose</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Campus 00s Cinnamon Rose | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Campus 00s Cinnamon Rose: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-adidas-campus-00s-cinnamon-rose-ukhys-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/campus-00s');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-hylane-petroleo-esms4', 'Tênis Vans Hylane Petroleo', '<p>O <strong>Tênis Vans Hylane Petroleo</strong> é o tênis de solado robusto da Vans, com visual chunky e cano baixo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Hylane</li><li><strong>Cor:</strong> Petroleo</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Hylane Petroleo | Tam. 38 ao 43 | Reis Store', 'Tênis Vans Hylane Petroleo: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 309.90, 135.00, true,
          ARRAY['/images/tenis-vans-hylane-petroleo-esms4-0.webp', '/images/tenis-vans-hylane-petroleo-esms4-1.webp', '/images/tenis-vans-hylane-petroleo-esms4-2.webp', '/images/tenis-vans-hylane-petroleo-esms4-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-gazelle-texture-areia-rkeex', 'Tênis Adidas Gazelle Texture Areia', '<p>O <strong>Tênis Adidas Gazelle Texture Areia</strong> é o clássico de perfil baixo da Adidas, elegante e fácil de combinar.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Gazelle</li><li><strong>Cor:</strong> Areia</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Gazelle Texture Areia | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Gazelle Texture Areia: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-adidas-gazelle-texture-areia-rkeex-0.webp', '/images/tenis-adidas-gazelle-texture-areia-rkeex-1.webp', '/images/tenis-adidas-gazelle-texture-areia-rkeex-2.webp', '/images/tenis-adidas-gazelle-texture-areia-rkeex-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/gazelle');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-retro-rex-preto-branco-especial-b1f9i', 'Tênis Adidas Retro Rex Preto Branco', '<p>O <strong>Tênis Adidas Retro Rex Preto Branco</strong> tem visual retrô e perfil baixo, fácil de usar no dia a dia.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Retro Rex</li><li><strong>Cor:</strong> Preto Branco</li><li><strong>Tamanhos:</strong> 42, 43, 44, 45, 46, 47 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Retro Rex Preto Branco | Tam. 42 ao 47 | Reis Store', 'Tênis Adidas Retro Rex Preto Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 42 ao 47 e envio para todo o Brasil. Reis Store.', 249.90, 100.00, true,
          ARRAY['/images/tenis-adidas-retro-rex-preto-branco-especial-b1f9i-0.webp', '/images/tenis-adidas-retro-rex-preto-branco-especial-b1f9i-1.webp', '/images/tenis-adidas-retro-rex-preto-branco-especial-b1f9i-2.webp', '/images/tenis-adidas-retro-rex-preto-branco-especial-b1f9i-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('42',0), ('43',1), ('44',2), ('45',3), ('46',4), ('47',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-samba-og-carbono-tfajx', 'Tênis Adidas Samba OG Carbono', '<p>O <strong>Tênis Adidas Samba OG Carbono</strong> é um dos tênis mais icônicos de todos os tempos: perfil baixo, biqueira marcante e a clássica sola de borracha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba OG</li><li><strong>Cor:</strong> Carbono</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Samba OG Carbono | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Samba OG Carbono: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 289.90, 125.00, true,
          ARRAY['/images/tenis-adidas-samba-og-carbono-tfajx-0.webp', '/images/tenis-adidas-samba-og-carbono-tfajx-1.webp', '/images/tenis-adidas-samba-og-carbono-tfajx-2.webp', '/images/tenis-adidas-samba-og-carbono-tfajx-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/samba-og');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-samba-og-marinho-qpc78', 'Tênis Adidas Samba OG Marinho', '<p>O <strong>Tênis Adidas Samba OG Marinho</strong> é um dos tênis mais icônicos de todos os tempos: perfil baixo, biqueira marcante e a clássica sola de borracha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba OG</li><li><strong>Cor:</strong> Marinho</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Samba OG Marinho | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Samba OG Marinho: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-adidas-samba-og-marinho-qpc78-0.webp', '/images/tenis-adidas-samba-og-marinho-qpc78-1.webp', '/images/tenis-adidas-samba-og-marinho-qpc78-2.webp', '/images/tenis-adidas-samba-og-marinho-qpc78-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/samba-og');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-samba-og-bordo-branco-ugwji', 'Tênis Adidas Samba OG Bordo Branco', '<p>O <strong>Tênis Adidas Samba OG Bordo Branco</strong> é um dos tênis mais icônicos de todos os tempos: perfil baixo, biqueira marcante e a clássica sola de borracha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba OG</li><li><strong>Cor:</strong> Bordo Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Samba OG Bordo Branco | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Samba OG Bordo Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-adidas-samba-og-bordo-branco-ugwji-0.webp', '/images/tenis-adidas-samba-og-bordo-branco-ugwji-1.webp', '/images/tenis-adidas-samba-og-bordo-branco-ugwji-2.webp', '/images/tenis-adidas-samba-og-bordo-branco-ugwji-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/samba-og');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-samba-og-branco-vermelho-g584c', 'Tênis Adidas Samba OG Branco Vermelho', '<p>O <strong>Tênis Adidas Samba OG Branco Vermelho</strong> é um dos tênis mais icônicos de todos os tempos: perfil baixo, biqueira marcante e a clássica sola de borracha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba OG</li><li><strong>Cor:</strong> Branco Vermelho</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Samba OG Branco Vermelho | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Samba OG Branco Vermelho: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-adidas-samba-og-branco-vermelho-g584c-0.webp', '/images/tenis-adidas-samba-og-branco-vermelho-g584c-1.webp', '/images/tenis-adidas-samba-og-branco-vermelho-g584c-2.webp', '/images/tenis-adidas-samba-og-branco-vermelho-g584c-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/samba-og');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-530-branco-cinza-t4ymf', 'Tênis New Balance 530 Branco Cinza', '<p>O <strong>Tênis New Balance 530 Branco Cinza</strong> é o runner retrô dos anos 2000 com visual tecnológico e muito conforto.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 530</li><li><strong>Cor:</strong> Branco Cinza</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 530 Branco Cinza | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 530 Branco Cinza: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-new-balance-530-branco-cinza-t4ymf-0.webp', '/images/tenis-new-balance-530-branco-cinza-t4ymf-1.webp', '/images/tenis-new-balance-530-branco-cinza-t4ymf-2.webp', '/images/tenis-new-balance-530-branco-cinza-t4ymf-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-530-branco-marinho-c8fzd', 'Tênis New Balance 530 Branco Marinho', '<p>O <strong>Tênis New Balance 530 Branco Marinho</strong> é o runner retrô dos anos 2000 com visual tecnológico e muito conforto.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 530</li><li><strong>Cor:</strong> Branco Marinho</li><li><strong>Tamanhos:</strong> 35, 36, 37, 38, 39, 40 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 530 Branco Marinho | Tam. 35 ao 40 | Reis Store', 'Tênis New Balance 530 Branco Marinho: 15% off no Pix ou até 12x sem juros. Tamanhos 35 ao 40 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-new-balance-530-branco-marinho-c8fzd-0.webp', '/images/tenis-new-balance-530-branco-marinho-c8fzd-1.webp', '/images/tenis-new-balance-530-branco-marinho-c8fzd-2.webp', '/images/tenis-new-balance-530-branco-marinho-c8fzd-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('35',0), ('36',1), ('37',2), ('38',3), ('39',4), ('40',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-9060-machiatto-ked6i', 'Tênis New Balance 9060 Machiatto', '<p>O <strong>Tênis New Balance 9060 Machiatto</strong> é o tênis de inspiração running dos anos 2000 com solado robusto em camadas, o mais desejado da New Balance.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 9060</li><li><strong>Cor:</strong> Machiatto</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 9060 Machiatto | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 9060 Machiatto: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-new-balance-9060-machiatto-ked6i-0.webp', '/images/tenis-new-balance-9060-machiatto-ked6i-1.webp', '/images/tenis-new-balance-9060-machiatto-ked6i-2.webp', '/images/tenis-new-balance-9060-machiatto-ked6i-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-gazelle-branco-sintetico-nq26v', 'Tênis Adidas Gazelle Branco Sintético', '<p>O <strong>Tênis Adidas Gazelle Branco Sintético</strong> é o clássico de perfil baixo da Adidas, elegante e fácil de combinar.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Gazelle</li><li><strong>Cor:</strong> Branco Sintético</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Gazelle Branco Sintético | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Gazelle Branco Sintético: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 289.90, 125.00, true,
          ARRAY['/images/tenis-adidas-gazelle-branco-sintetico-nq26v-0.webp', '/images/tenis-adidas-gazelle-branco-sintetico-nq26v-1.webp', '/images/tenis-adidas-gazelle-branco-sintetico-nq26v-2.webp', '/images/tenis-adidas-gazelle-branco-sintetico-nq26v-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/gazelle');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-samba-og-metallic-prata-5xmi1', 'Tênis Adidas Samba OG Metallic Prata', '<p>O <strong>Tênis Adidas Samba OG Metallic Prata</strong> é um dos tênis mais icônicos de todos os tempos: perfil baixo, biqueira marcante e a clássica sola de borracha.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Samba OG</li><li><strong>Cor:</strong> Metallic Prata</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Samba OG Metallic Prata | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Samba OG Metallic Prata: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 289.90, 125.00, true,
          ARRAY['/images/tenis-adidas-samba-og-metallic-prata-5xmi1-0.webp', '/images/tenis-adidas-samba-og-metallic-prata-5xmi1-1.webp', '/images/tenis-adidas-samba-og-metallic-prata-5xmi1-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/samba-og');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-9060-taupe-bege-8lvr3', 'Tênis New Balance 9060 Taupe Bege', '<p>O <strong>Tênis New Balance 9060 Taupe Bege</strong> é o tênis de inspiração running dos anos 2000 com solado robusto em camadas, o mais desejado da New Balance.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 9060</li><li><strong>Cor:</strong> Taupe Bege</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 9060 Taupe Bege | Tam. 34 ao 43 | Reis Store', 'Tênis New Balance 9060 Taupe Bege: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-new-balance-9060-taupe-bege-8lvr3-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-9060-azul-bb-pnwap', 'Tênis New Balance 9060 Azul BB', '<p>O <strong>Tênis New Balance 9060 Azul BB</strong> é o tênis de inspiração running dos anos 2000 com solado robusto em camadas, o mais desejado da New Balance.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 9060</li><li><strong>Cor:</strong> Azul BB</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 9060 Azul BB | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 9060 Azul BB: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-new-balance-9060-azul-bb-pnwap-0.webp', '/images/tenis-new-balance-9060-azul-bb-pnwap-1.webp', '/images/tenis-new-balance-9060-azul-bb-pnwap-2.webp', '/images/tenis-new-balance-9060-azul-bb-pnwap-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-force-1-shadow-bege-lilas-pink-itrdj', 'Tênis Nike Air Force 1 Shadow Bege Lilás Pink', '<p>O <strong>Tênis Nike Air Force 1 Shadow Bege Lilás Pink</strong> é um dos tênis mais vendidos da história: cano baixo, solado encorpado e visual atemporal.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Force 1</li><li><strong>Cor:</strong> Bege Lilás Pink</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Force 1 Shadow Bege Lilás Pink | Tam. 34 ao 39 | Reis Store', 'Tênis Nike Air Force 1 Shadow Bege Lilás Pink: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 249.90, 105.00, true,
          ARRAY['/images/tenis-nike-air-force-1-shadow-bege-lilas-pink-itrdj-0.webp', '/images/tenis-nike-air-force-1-shadow-bege-lilas-pink-itrdj-1.webp', '/images/tenis-nike-air-force-1-shadow-bege-lilas-pink-itrdj-2.webp', '/images/tenis-nike-air-force-1-shadow-bege-lilas-pink-itrdj-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/air-force-1');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-sb-low-pro-branco-branco-dnqoi', 'Tênis Nike Dunk SB Low Pro Branco Branco', '<p>O <strong>Tênis Nike Dunk SB Low Pro Branco Branco</strong> é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Low</li><li><strong>Cor:</strong> Branco Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk SB Low Pro Branco Branco | Tam. 34 ao 43 | Reis Store', 'Tênis Nike Dunk SB Low Pro Branco Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-nike-dunk-sb-low-pro-branco-branco-dnqoi-0.webp', '/images/tenis-nike-dunk-sb-low-pro-branco-branco-dnqoi-1.webp', '/images/tenis-nike-dunk-sb-low-pro-branco-branco-dnqoi-2.webp', '/images/tenis-nike-dunk-sb-low-pro-branco-branco-dnqoi-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-sb-low-teddy-bear-rosa-g3nxf', 'Tênis Nike Dunk SB Low Teddy Bear Rosa', '<p>O <strong>Tênis Nike Dunk SB Low Teddy Bear Rosa</strong> é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Low</li><li><strong>Cor:</strong> Teddy Bear Rosa</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk SB Low Teddy Bear Rosa | Tam. 34 ao 39 | Reis Store', 'Tênis Nike Dunk SB Low Teddy Bear Rosa: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-nike-dunk-sb-low-teddy-bear-rosa-g3nxf-0.webp', '/images/tenis-nike-dunk-sb-low-teddy-bear-rosa-g3nxf-1.webp', '/images/tenis-nike-dunk-sb-low-teddy-bear-rosa-g3nxf-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-asics-gel-lyte-nyc-off-rosa-4032h', 'Tênis Asics Gel Lyte NYC Off Rosa', '<p>O <strong>Tênis Asics Gel Lyte NYC Off Rosa</strong> é o clássico runner retrô dos anos 90 que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Asics</li><li><strong>Modelo:</strong> Gel Lyte</li><li><strong>Cor:</strong> Off Rosa</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Asics Gel Lyte NYC Off Rosa | Tam. 34 ao 39 | Reis Store', 'Tênis Asics Gel Lyte NYC Off Rosa: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-asics-gel-lyte-nyc-off-rosa-4032h-0.webp', '/images/tenis-asics-gel-lyte-nyc-off-rosa-4032h-1.webp', '/images/tenis-asics-gel-lyte-nyc-off-rosa-4032h-2.webp', '/images/tenis-asics-gel-lyte-nyc-off-rosa-4032h-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/asics');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-asics-gel-lyte-nyc-off-cafe-ouqyg', 'Tênis Asics Gel Lyte NYC Off Café', '<p>O <strong>Tênis Asics Gel Lyte NYC Off Café</strong> é o clássico runner retrô dos anos 90 que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Asics</li><li><strong>Modelo:</strong> Gel Lyte</li><li><strong>Cor:</strong> Off Café</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Asics Gel Lyte NYC Off Café | Tam. 34 ao 39 | Reis Store', 'Tênis Asics Gel Lyte NYC Off Café: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-asics-gel-lyte-nyc-off-cafe-ouqyg-0.webp', '/images/tenis-asics-gel-lyte-nyc-off-cafe-ouqyg-1.webp', '/images/tenis-asics-gel-lyte-nyc-off-cafe-ouqyg-2.webp', '/images/tenis-asics-gel-lyte-nyc-off-cafe-ouqyg-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/asics');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-asics-gel-lyte-nyc-preto-branco-prata-mdgfz', 'Tênis Asics Gel Lyte NYC Preto Branco Prata', '<p>O <strong>Tênis Asics Gel Lyte NYC Preto Branco Prata</strong> é o clássico runner retrô dos anos 90 que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Asics</li><li><strong>Modelo:</strong> Gel Lyte</li><li><strong>Cor:</strong> Preto Branco Prata</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Asics Gel Lyte NYC Preto Branco Prata | Tam. 38 ao 43 | Reis Store', 'Tênis Asics Gel Lyte NYC Preto Branco Prata: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-asics-gel-lyte-nyc-preto-branco-prata-mdgfz-0.webp', '/images/tenis-asics-gel-lyte-nyc-preto-branco-prata-mdgfz-1.webp', '/images/tenis-asics-gel-lyte-nyc-preto-branco-prata-mdgfz-2.webp', '/images/tenis-asics-gel-lyte-nyc-preto-branco-prata-mdgfz-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/asics');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-asics-gel-lyte-nyc-preto-grafite-bege-oahag', 'Tênis Asics Gel Lyte NYC Preto Grafite Bege', '<p>O <strong>Tênis Asics Gel Lyte NYC Preto Grafite Bege</strong> é o clássico runner retrô dos anos 90 que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Asics</li><li><strong>Modelo:</strong> Gel Lyte</li><li><strong>Cor:</strong> Preto Grafite Bege</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Asics Gel Lyte NYC Preto Grafite Bege | Tam. 38 ao 43 | Reis Store', 'Tênis Asics Gel Lyte NYC Preto Grafite Bege: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-asics-gel-lyte-nyc-preto-grafite-bege-oahag-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/asics');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-530-branco-menta-3m5o5', 'Tênis New Balance 530 Branco Menta', '<p>O <strong>Tênis New Balance 530 Branco Menta</strong> é o runner retrô dos anos 2000 com visual tecnológico e muito conforto.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 530</li><li><strong>Cor:</strong> Branco Menta</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 530 Branco Menta | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 530 Branco Menta: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-new-balance-530-branco-menta-3m5o5-0.webp', '/images/tenis-new-balance-530-branco-menta-3m5o5-1.webp', '/images/tenis-new-balance-530-branco-menta-3m5o5-2.webp', '/images/tenis-new-balance-530-branco-menta-3m5o5-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-air-jordan-low-rosa-branco-irk4o', 'Tênis Nike Air Jordan Low Rosa Branco', '<p>O <strong>Tênis Nike Air Jordan Low Rosa Branco</strong> é o clássico de basquete em versão cano baixo, um dos modelos mais desejados do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Air Jordan Low</li><li><strong>Cor:</strong> Rosa Branco</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Air Jordan Low Rosa Branco | Tam. 34 ao 39 | Reis Store', 'Tênis Nike Air Jordan Low Rosa Branco: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-nike-air-jordan-low-rosa-branco-irk4o-0.webp', '/images/tenis-nike-air-jordan-low-rosa-branco-irk4o-1.webp', '/images/tenis-nike-air-jordan-low-rosa-branco-irk4o-2.webp', '/images/tenis-nike-air-jordan-low-rosa-branco-irk4o-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-spezial-bordo-couro-dbsnv', 'Tênis Adidas Spezial Bordô Couro', '<p>O <strong>Tênis Adidas Spezial Bordô Couro</strong> é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Spezial</li><li><strong>Cor:</strong> Bordô</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Spezial Bordô Couro | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Spezial Bordô Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 429.90, 200.00, true,
          ARRAY['/images/tenis-adidas-spezial-bordo-couro-dbsnv-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-spezial-off-bege-couro-cuxrq', 'Tênis Adidas Spezial Off Bege Couro', '<p>O <strong>Tênis Adidas Spezial Off Bege Couro</strong> é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Spezial</li><li><strong>Cor:</strong> Off Bege</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Spezial Off Bege Couro | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Spezial Off Bege Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 429.90, 200.00, true,
          ARRAY['/images/tenis-adidas-spezial-off-bege-couro-cuxrq-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-spezial-bege-vaca-couro-pnmd7', 'Tênis Adidas Spezial Bege Vaca Couro', '<p>O <strong>Tênis Adidas Spezial Bege Vaca Couro</strong> é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Spezial</li><li><strong>Cor:</strong> Bege Vaca</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Spezial Bege Vaca Couro | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Spezial Bege Vaca Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 429.90, 200.00, true,
          ARRAY['/images/tenis-adidas-spezial-bege-vaca-couro-pnmd7-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-spezial-bege-rosa-couro-gxgb8', 'Tênis Adidas Spezial Bege Rosa Couro', '<p>O <strong>Tênis Adidas Spezial Bege Rosa Couro</strong> é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Spezial</li><li><strong>Cor:</strong> Bege Rosa</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Spezial Bege Rosa Couro | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Spezial Bege Rosa Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 429.90, 200.00, true,
          ARRAY['/images/tenis-adidas-spezial-bege-rosa-couro-gxgb8-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-spezial-off-preto-couro-fmzl2', 'Tênis Adidas Spezial Off Preto Couro', '<p>O <strong>Tênis Adidas Spezial Off Preto Couro</strong> é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Spezial</li><li><strong>Cor:</strong> Off Preto</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Spezial Off Preto Couro | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Spezial Off Preto Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 429.90, 200.00, true,
          ARRAY['/images/tenis-adidas-spezial-off-preto-couro-fmzl2-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-spezial-castor-couro-qjrop', 'Tênis Adidas Spezial Castor Couro', '<p>O <strong>Tênis Adidas Spezial Castor Couro</strong> é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Spezial</li><li><strong>Cor:</strong> Castor</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Spezial Castor Couro | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Spezial Castor Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 429.90, 200.00, true,
          ARRAY['/images/tenis-adidas-spezial-castor-couro-qjrop-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-spezial-azul-bb-branco-couro-4jp7v', 'Tênis Adidas Spezial Azul BB Branco Couro', '<p>O <strong>Tênis Adidas Spezial Azul BB Branco Couro</strong> é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Spezial</li><li><strong>Cor:</strong> Azul BB Branco</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Spezial Azul BB Branco Couro | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Spezial Azul BB Branco Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 429.90, 200.00, true,
          ARRAY['/images/tenis-adidas-spezial-azul-bb-branco-couro-4jp7v-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-spezial-preto-branco-couro-mulyv', 'Tênis Adidas Spezial Preto Branco Couro', '<p>O <strong>Tênis Adidas Spezial Preto Branco Couro</strong> é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Spezial</li><li><strong>Cor:</strong> Preto Branco</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Spezial Preto Branco Couro | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Spezial Preto Branco Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 429.90, 200.00, true,
          ARRAY['/images/tenis-adidas-spezial-preto-branco-couro-mulyv-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-spezial-verde-rosa-couro-qw3ig', 'Tênis Adidas Spezial Verde Rosa Couro', '<p>O <strong>Tênis Adidas Spezial Verde Rosa Couro</strong> é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Spezial</li><li><strong>Cor:</strong> Verde Rosa</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Spezial Verde Rosa Couro | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Spezial Verde Rosa Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 429.90, 200.00, true,
          ARRAY['/images/tenis-adidas-spezial-verde-rosa-couro-qw3ig-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-spezial-grafite-preto-couro-q8ewc', 'Tênis Adidas Spezial Grafite Preto Couro', '<p>O <strong>Tênis Adidas Spezial Grafite Preto Couro</strong> é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Spezial</li><li><strong>Cor:</strong> Grafite Preto</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Spezial Grafite Preto Couro | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Spezial Grafite Preto Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 429.90, 200.00, true,
          ARRAY['/images/tenis-adidas-spezial-grafite-preto-couro-q8ewc-0.webp', '/images/tenis-adidas-spezial-grafite-preto-couro-q8ewc-1.webp', '/images/tenis-adidas-spezial-grafite-preto-couro-q8ewc-2.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-spezial-marrom-couro-5d6qi', 'Tênis Adidas Spezial Marrom Couro', '<p>O <strong>Tênis Adidas Spezial Marrom Couro</strong> é o clássico de quadra indoor dos anos 70, com perfil baixo e visual retrô que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Spezial</li><li><strong>Cor:</strong> Marrom</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Spezial Marrom Couro | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Spezial Marrom Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 429.90, 200.00, true,
          ARRAY['/images/tenis-adidas-spezial-marrom-couro-5d6qi-0.webp', '/images/tenis-adidas-spezial-marrom-couro-5d6qi-1.webp', '/images/tenis-adidas-spezial-marrom-couro-5d6qi-2.webp', '/images/tenis-adidas-spezial-marrom-couro-5d6qi-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-530-branco-prata-marinho-rq91o', 'Tênis New Balance 530 Branco Prata Marinho', '<p>O <strong>Tênis New Balance 530 Branco Prata Marinho</strong> é o runner retrô dos anos 2000 com visual tecnológico e muito conforto.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 530</li><li><strong>Cor:</strong> Branco Prata Marinho</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 530 Branco Prata Marinho | Tam. 34 ao 43 | Reis Store', 'Tênis New Balance 530 Branco Prata Marinho: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-new-balance-530-branco-prata-marinho-rq91o-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-530-off-bege-caramelo-v67om', 'Tênis New Balance 530 Off Bege Caramelo', '<p>O <strong>Tênis New Balance 530 Off Bege Caramelo</strong> é o runner retrô dos anos 2000 com visual tecnológico e muito conforto.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 530</li><li><strong>Cor:</strong> Off Bege Caramelo</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 530 Off Bege Caramelo | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 530 Off Bege Caramelo: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-new-balance-530-off-bege-caramelo-v67om-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-530-off-bege-preto-e5zjw', 'Tênis New Balance 530 Off Bege Preto', '<p>O <strong>Tênis New Balance 530 Off Bege Preto</strong> é o runner retrô dos anos 2000 com visual tecnológico e muito conforto.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 530</li><li><strong>Cor:</strong> Off Bege Preto</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 530 Off Bege Preto | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 530 Off Bege Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-new-balance-530-off-bege-preto-e5zjw-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-530-off-bege-nude-6eao8', 'Tênis New Balance 530 Off Bege Nude', '<p>O <strong>Tênis New Balance 530 Off Bege Nude</strong> é o runner retrô dos anos 2000 com visual tecnológico e muito conforto.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 530</li><li><strong>Cor:</strong> Off Bege Nude</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 530 Off Bege Nude | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 530 Off Bege Nude: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-new-balance-530-off-bege-nude-6eao8-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-hylane-off-cinza-rk0ru', 'Tênis Vans Hylane Off Cinza', '<p>O <strong>Tênis Vans Hylane Off Cinza</strong> é o tênis de solado robusto da Vans, com visual chunky e cano baixo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Hylane</li><li><strong>Cor:</strong> Off Cinza</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Hylane Off Cinza | Tam. 38 ao 43 | Reis Store', 'Tênis Vans Hylane Off Cinza: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 309.90, 135.00, true,
          ARRAY['/images/tenis-vans-hylane-off-cinza-rk0ru-0.webp', '/images/tenis-vans-hylane-off-cinza-rk0ru-1.webp', '/images/tenis-vans-hylane-off-cinza-rk0ru-2.webp', '/images/tenis-vans-hylane-off-cinza-rk0ru-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-campus-00s-preto-preto-k7rdq', 'Tênis Adidas Campus 00s Preto Preto', '<p>O <strong>Tênis Adidas Campus 00s Preto Preto</strong> é o clássico de skate dos anos 2000 com cabedal robusto e língua acolchoada.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Campus 00s</li><li><strong>Cor:</strong> Preto Preto</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Campus 00s Preto Preto | Tam. 34 ao 43 | Reis Store', 'Tênis Adidas Campus 00s Preto Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-adidas-campus-00s-preto-preto-k7rdq-0.webp', '/images/tenis-adidas-campus-00s-preto-preto-k7rdq-1.webp', '/images/tenis-adidas-campus-00s-preto-preto-k7rdq-2.webp', '/images/tenis-adidas-campus-00s-preto-preto-k7rdq-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/campus-00s');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-campus-00s-cromo-ppe43', 'Tênis Adidas Campus 00s Cromo', '<p>O <strong>Tênis Adidas Campus 00s Cromo</strong> é o clássico de skate dos anos 2000 com cabedal robusto e língua acolchoada.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Campus 00s</li><li><strong>Cor:</strong> Cromo</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Campus 00s Cromo | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Campus 00s Cromo: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-adidas-campus-00s-cromo-ppe43-0.webp', '/images/tenis-adidas-campus-00s-cromo-ppe43-1.webp', '/images/tenis-adidas-campus-00s-cromo-ppe43-2.webp', '/images/tenis-adidas-campus-00s-cromo-ppe43-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/campus-00s');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-campus-00s-rose-8d3z3', 'Tênis Adidas Campus 00s Rosê', '<p>O <strong>Tênis Adidas Campus 00s Rosê</strong> é o clássico de skate dos anos 2000 com cabedal robusto e língua acolchoada.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Campus 00s</li><li><strong>Cor:</strong> Rosê</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Campus 00s Rosê | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Campus 00s Rosê: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-adidas-campus-00s-rose-8d3z3-0.webp', '/images/tenis-adidas-campus-00s-rose-8d3z3-1.webp', '/images/tenis-adidas-campus-00s-rose-8d3z3-2.webp', '/images/tenis-adidas-campus-00s-rose-8d3z3-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/campus-00s');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-vans-ultrarange-neo-bege-azul-ucxtg', 'Tênis Vans Ultrarange Neo Bege Azul', '<p>O <strong>Tênis Vans Ultrarange Neo Bege Azul</strong> tem cabedal leve e solado macio, feito para conforto no dia a dia.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Vans</li><li><strong>Modelo:</strong> Ultrarange</li><li><strong>Cor:</strong> Bege Azul</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Vans Ultrarange Neo Bege Azul | Tam. 34 ao 43 | Reis Store', 'Tênis Vans Ultrarange Neo Bege Azul: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 279.90, 120.00, true,
          ARRAY['/images/tenis-vans-ultrarange-neo-bege-azul-ucxtg-0.webp', '/images/tenis-vans-ultrarange-neo-bege-azul-ucxtg-1.webp', '/images/tenis-vans-ultrarange-neo-bege-azul-ucxtg-2.webp', '/images/tenis-vans-ultrarange-neo-bege-azul-ucxtg-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/vans');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-9060-cinza-danone-couro-c8hm5', 'Tênis New Balance 9060 Cinza Danone Couro', '<p>O <strong>Tênis New Balance 9060 Cinza Danone Couro</strong> é o tênis de inspiração running dos anos 2000 com solado robusto em camadas, o mais desejado da New Balance.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 9060</li><li><strong>Cor:</strong> Cinza Danone</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 9060 Cinza Danone Couro | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 9060 Cinza Danone Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 449.90, 210.00, true,
          ARRAY['/images/tenis-new-balance-9060-cinza-danone-couro-c8hm5-0.webp', '/images/tenis-new-balance-9060-cinza-danone-couro-c8hm5-1.webp', '/images/tenis-new-balance-9060-cinza-danone-couro-c8hm5-2.webp', '/images/tenis-new-balance-9060-cinza-danone-couro-c8hm5-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-new-balance-9060-branco-bordo-couro-hsigq', 'Tênis New Balance 9060 Branco Bordo Couro', '<p>O <strong>Tênis New Balance 9060 Branco Bordo Couro</strong> é o tênis de inspiração running dos anos 2000 com solado robusto em camadas, o mais desejado da New Balance.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> New Balance</li><li><strong>Modelo:</strong> 9060</li><li><strong>Cor:</strong> Branco Bordo</li><li><strong>Material:</strong> couro</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis New Balance 9060 Branco Bordo Couro | Tam. 34 ao 39 | Reis Store', 'Tênis New Balance 9060 Branco Bordo Couro: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 449.90, 210.00, true,
          ARRAY['/images/tenis-new-balance-9060-branco-bordo-couro-hsigq-0.webp', '/images/tenis-new-balance-9060-branco-bordo-couro-hsigq-1.webp', '/images/tenis-new-balance-9060-branco-bordo-couro-hsigq-2.webp', '/images/tenis-new-balance-9060-branco-bordo-couro-hsigq-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/new-balance');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-asics-gel-lyte-nyc-cinza-grafite-nj2hr', 'Tênis Asics Gel Lyte NYC Cinza Grafite', '<p>O <strong>Tênis Asics Gel Lyte NYC Cinza Grafite</strong> é o clássico runner retrô dos anos 90 que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Asics</li><li><strong>Modelo:</strong> Gel Lyte</li><li><strong>Cor:</strong> Cinza Grafite</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Asics Gel Lyte NYC Cinza Grafite | Tam. 38 ao 43 | Reis Store', 'Tênis Asics Gel Lyte NYC Cinza Grafite: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-asics-gel-lyte-nyc-cinza-grafite-nj2hr-0.webp', '/images/tenis-asics-gel-lyte-nyc-cinza-grafite-nj2hr-1.webp', '/images/tenis-asics-gel-lyte-nyc-cinza-grafite-nj2hr-2.webp', '/images/tenis-asics-gel-lyte-nyc-cinza-grafite-nj2hr-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/asics');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-sb-low-pro-branco-nude-3vtqk', 'Tênis Nike Dunk SB Low Pro Branco Nude', '<p>O <strong>Tênis Nike Dunk SB Low Pro Branco Nude</strong> é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Low</li><li><strong>Cor:</strong> Branco Nude</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk SB Low Pro Branco Nude | Tam. 34 ao 39 | Reis Store', 'Tênis Nike Dunk SB Low Pro Branco Nude: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-dunk-sb-low-pro-branco-nude-3vtqk-0.webp', '/images/tenis-nike-dunk-sb-low-pro-branco-nude-3vtqk-1.webp', '/images/tenis-nike-dunk-sb-low-pro-branco-nude-3vtqk-2.webp', '/images/tenis-nike-dunk-sb-low-pro-branco-nude-3vtqk-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-sb-low-pro-bordo-6vpwf', 'Tênis Nike Dunk SB Low Pro Bordô', '<p>O <strong>Tênis Nike Dunk SB Low Pro Bordô</strong> é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Low</li><li><strong>Cor:</strong> Bordô</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk SB Low Pro Bordô | Tam. 34 ao 43 | Reis Store', 'Tênis Nike Dunk SB Low Pro Bordô: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-dunk-sb-low-pro-bordo-6vpwf-0.webp', '/images/tenis-nike-dunk-sb-low-pro-bordo-6vpwf-1.webp', '/images/tenis-nike-dunk-sb-low-pro-bordo-6vpwf-2.webp', '/images/tenis-nike-dunk-sb-low-pro-bordo-6vpwf-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-sb-low-pro-verde-ze4r1', 'Tênis Nike Dunk SB Low Pro Verde', '<p>O <strong>Tênis Nike Dunk SB Low Pro Verde</strong> é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Low</li><li><strong>Cor:</strong> Verde</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk SB Low Pro Verde | Tam. 34 ao 43 | Reis Store', 'Tênis Nike Dunk SB Low Pro Verde: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-dunk-sb-low-pro-verde-ze4r1-0.webp', '/images/tenis-nike-dunk-sb-low-pro-verde-ze4r1-1.webp', '/images/tenis-nike-dunk-sb-low-pro-verde-ze4r1-2.webp', '/images/tenis-nike-dunk-sb-low-pro-verde-ze4r1-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-sb-low-pro-grafite-x5la3', 'Tênis Nike Dunk SB Low Pro Grafite', '<p>O <strong>Tênis Nike Dunk SB Low Pro Grafite</strong> é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Low</li><li><strong>Cor:</strong> Grafite</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk SB Low Pro Grafite | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Dunk SB Low Pro Grafite: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-dunk-sb-low-pro-grafite-x5la3-0.webp', '/images/tenis-nike-dunk-sb-low-pro-grafite-x5la3-1.webp', '/images/tenis-nike-dunk-sb-low-pro-grafite-x5la3-2.webp', '/images/tenis-nike-dunk-sb-low-pro-grafite-x5la3-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-sb-low-pro-brasil-ktu55', 'Tênis Nike Dunk SB Low Pro Brasil', '<p>O <strong>Tênis Nike Dunk SB Low Pro Brasil</strong> é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Low</li><li><strong>Cor:</strong> Brasil</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk SB Low Pro Brasil | Tam. 38 ao 43 | Reis Store', 'Tênis Nike Dunk SB Low Pro Brasil: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-dunk-sb-low-pro-brasil-ktu55-0.webp', '/images/tenis-nike-dunk-sb-low-pro-brasil-ktu55-1.webp', '/images/tenis-nike-dunk-sb-low-pro-brasil-ktu55-2.webp', '/images/tenis-nike-dunk-sb-low-pro-brasil-ktu55-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-dunk-sb-low-pro-teddy-azul-yk4a0', 'Tênis Nike Dunk SB Low Pro Teddy Azul', '<p>O <strong>Tênis Nike Dunk SB Low Pro Teddy Azul</strong> é o clássico de basquete dos anos 80 que virou ícone do skate e do streetwear.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Dunk Low</li><li><strong>Cor:</strong> Teddy Azul</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Dunk SB Low Pro Teddy Azul | Tam. 34 ao 39 | Reis Store', 'Tênis Nike Dunk SB Low Pro Teddy Azul: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 269.90, 115.00, true,
          ARRAY['/images/tenis-nike-dunk-sb-low-pro-teddy-azul-yk4a0-0.webp', '/images/tenis-nike-dunk-sb-low-pro-teddy-azul-yk4a0-1.webp', '/images/tenis-nike-dunk-sb-low-pro-teddy-azul-yk4a0-2.webp', '/images/tenis-nike-dunk-sb-low-pro-teddy-azul-yk4a0-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/dunk-low');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-asics-gel-lyte-nyc-cinza-grafite-vermelho-pk7if', 'Tênis Asics Gel Lyte NYC Cinza Grafite Vermelho', '<p>O <strong>Tênis Asics Gel Lyte NYC Cinza Grafite Vermelho</strong> é o clássico runner retrô dos anos 90 que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Asics</li><li><strong>Modelo:</strong> Gel Lyte</li><li><strong>Cor:</strong> Cinza Grafite Vermelho</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Asics Gel Lyte NYC Cinza Grafite Vermelho | Tam. 38 ao 43 | Reis Store', 'Tênis Asics Gel Lyte NYC Cinza Grafite Vermelho: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-asics-gel-lyte-nyc-cinza-grafite-vermelho-pk7if-0.webp', '/images/tenis-asics-gel-lyte-nyc-cinza-grafite-vermelho-pk7if-1.webp', '/images/tenis-asics-gel-lyte-nyc-cinza-grafite-vermelho-pk7if-2.webp', '/images/tenis-asics-gel-lyte-nyc-cinza-grafite-vermelho-pk7if-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/asics');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-asics-gel-lyte-nyc-off-bege-6i8r8', 'Tênis Asics Gel Lyte NYC Off Bege', '<p>O <strong>Tênis Asics Gel Lyte NYC Off Bege</strong> é o clássico runner retrô dos anos 90 que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Asics</li><li><strong>Modelo:</strong> Gel Lyte</li><li><strong>Cor:</strong> Off Bege</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Asics Gel Lyte NYC Off Bege | Tam. 38 ao 43 | Reis Store', 'Tênis Asics Gel Lyte NYC Off Bege: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-asics-gel-lyte-nyc-off-bege-6i8r8-0.webp', '/images/tenis-asics-gel-lyte-nyc-off-bege-6i8r8-1.webp', '/images/tenis-asics-gel-lyte-nyc-off-bege-6i8r8-2.webp', '/images/tenis-asics-gel-lyte-nyc-off-bege-6i8r8-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/asics');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-asics-gel-lyte-nyc-preto-verde-hkpdq', 'Tênis Asics Gel Lyte NYC Preto Verde', '<p>O <strong>Tênis Asics Gel Lyte NYC Preto Verde</strong> é o clássico runner retrô dos anos 90 que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Asics</li><li><strong>Modelo:</strong> Gel Lyte</li><li><strong>Cor:</strong> Preto Verde</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Asics Gel Lyte NYC Preto Verde | Tam. 38 ao 43 | Reis Store', 'Tênis Asics Gel Lyte NYC Preto Verde: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-asics-gel-lyte-nyc-preto-verde-hkpdq-0.webp', '/images/tenis-asics-gel-lyte-nyc-preto-verde-hkpdq-1.webp', '/images/tenis-asics-gel-lyte-nyc-preto-verde-hkpdq-2.webp', '/images/tenis-asics-gel-lyte-nyc-preto-verde-hkpdq-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/asics');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-asics-gel-lyte-nyc-bege-grafite-8jgp7', 'Tênis Asics Gel Lyte NYC Bege Grafite', '<p>O <strong>Tênis Asics Gel Lyte NYC Bege Grafite</strong> é o clássico runner retrô dos anos 90 que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Asics</li><li><strong>Modelo:</strong> Gel Lyte</li><li><strong>Cor:</strong> Bege Grafite</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Asics Gel Lyte NYC Bege Grafite | Tam. 38 ao 43 | Reis Store', 'Tênis Asics Gel Lyte NYC Bege Grafite: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-asics-gel-lyte-nyc-bege-grafite-8jgp7-0.webp', '/images/tenis-asics-gel-lyte-nyc-bege-grafite-8jgp7-1.webp', '/images/tenis-asics-gel-lyte-nyc-bege-grafite-8jgp7-2.webp', '/images/tenis-asics-gel-lyte-nyc-bege-grafite-8jgp7-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/asics');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-asics-gel-lyte-nyc-preto-preto-ndyry', 'Tênis Asics Gel Lyte NYC Preto Preto', '<p>O <strong>Tênis Asics Gel Lyte NYC Preto Preto</strong> é o clássico runner retrô dos anos 90 que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Asics</li><li><strong>Modelo:</strong> Gel Lyte</li><li><strong>Cor:</strong> Preto Preto</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Asics Gel Lyte NYC Preto Preto | Tam. 38 ao 43 | Reis Store', 'Tênis Asics Gel Lyte NYC Preto Preto: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-asics-gel-lyte-nyc-preto-preto-ndyry-0.webp', '/images/tenis-asics-gel-lyte-nyc-preto-preto-ndyry-1.webp', '/images/tenis-asics-gel-lyte-nyc-preto-preto-ndyry-2.webp', '/images/tenis-asics-gel-lyte-nyc-preto-preto-ndyry-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/asics');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-asics-gel-lyte-nyc-verde-agua-bd6wo', 'Tênis Asics Gel Lyte NYC Verde Água', '<p>O <strong>Tênis Asics Gel Lyte NYC Verde Água</strong> é o clássico runner retrô dos anos 90 que virou ícone do lifestyle.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Asics</li><li><strong>Modelo:</strong> Gel Lyte</li><li><strong>Cor:</strong> Verde Água</li><li><strong>Tamanhos:</strong> 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Asics Gel Lyte NYC Verde Água | Tam. 38 ao 43 | Reis Store', 'Tênis Asics Gel Lyte NYC Verde Água: 15% off no Pix ou até 12x sem juros. Tamanhos 38 ao 43 e envio para todo o Brasil. Reis Store.', 319.90, 140.00, true,
          ARRAY['/images/tenis-asics-gel-lyte-nyc-verde-agua-bd6wo-0.webp', '/images/tenis-asics-gel-lyte-nyc-verde-agua-bd6wo-1.webp', '/images/tenis-asics-gel-lyte-nyc-verde-agua-bd6wo-2.webp', '/images/tenis-asics-gel-lyte-nyc-verde-agua-bd6wo-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('38',0), ('39',1), ('40',2), ('41',3), ('42',4), ('43',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/asics');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-adidas-campus-00s-preto-off-sa8mb', 'Tênis Adidas Campus 00s Preto Off', '<p>O <strong>Tênis Adidas Campus 00s Preto Off</strong> é o clássico de skate dos anos 2000 com cabedal robusto e língua acolchoada.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Adidas</li><li><strong>Modelo:</strong> Campus 00s</li><li><strong>Cor:</strong> Preto Off</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Adidas Campus 00s Preto Off | Tam. 34 ao 39 | Reis Store', 'Tênis Adidas Campus 00s Preto Off: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 39 e envio para todo o Brasil. Reis Store.', 299.90, 130.00, true,
          ARRAY['/images/tenis-adidas-campus-00s-preto-off-sa8mb-0.webp', '/images/tenis-adidas-campus-00s-preto-off-sa8mb-1.webp', '/images/tenis-adidas-campus-00s-preto-off-sa8mb-2.webp', '/images/tenis-adidas-campus-00s-preto-off-sa8mb-3.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/adidas', 'calcados/adidas/campus-00s');

WITH p AS (
  INSERT INTO "Product" (handle, name, "descriptionHtml", "seoTitle", "seoDescription", price, cost, published, images, fulfillment, "updatedAt")
  VALUES ('tenis-nike-court-vision-sola-alta-azul-bb-9w7db', 'Tênis Nike Court Vision Sola Alta Azul BB', '<p>O <strong>Tênis Nike Court Vision Sola Alta Azul BB</strong> é o tênis de inspiração basquete anos 80 com sola alta e visual limpo.</p><p>Combina com jeans, bermuda, sarja ou alfaiataria leve.</p><ul><li><strong>Marca:</strong> Nike</li><li><strong>Modelo:</strong> Court Vision</li><li><strong>Cor:</strong> Azul BB</li><li><strong>Tamanhos:</strong> 34, 35, 36, 37, 38, 39, 40, 41, 42, 43 (numeração brasileira)</li><li><strong>Brinde:</strong> par de meias (enquanto durar o estoque)</li></ul><p>Envio para todo o Brasil, com postagem em até 5 dias úteis após a confirmação do pagamento. Não sabe seu número? Confira o <a href="/guia-de-tamanhos/"><strong>Guia de Tamanhos</strong></a> ou fale com a Reis Store pelo WhatsApp antes da compra.</p>', 'Tênis Nike Court Vision Sola Alta Azul BB | Tam. 34 ao 43 | Reis Store', 'Tênis Nike Court Vision Sola Alta Azul BB: 15% off no Pix ou até 12x sem juros. Tamanhos 34 ao 43 e envio para todo o Brasil. Reis Store.', 249.90, 100.00, true,
          ARRAY['/images/tenis-nike-court-vision-sola-alta-azul-bb-9w7db-0.webp']::text[], 'proprio', now())
  ON CONFLICT (handle) DO NOTHING RETURNING id
), v AS (
  INSERT INTO "Variant" ("productId", size, stock, position)
  SELECT p.id, s.size, 5, s.pos FROM p, (VALUES ('34',0), ('35',1), ('36',2), ('37',3), ('38',4), ('39',5), ('40',6), ('41',7), ('42',8), ('43',9)) AS s(size, pos)
)
INSERT INTO "ProductCategory" ("productId", "categoryId")
SELECT p.id, c.id FROM p JOIN "Category" c ON c.path IN ('calcados', 'calcados/nike', 'calcados/nike/nike-court');
