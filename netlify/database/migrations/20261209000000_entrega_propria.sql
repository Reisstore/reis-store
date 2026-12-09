-- Entrega própria nas cidades até 50 km de Congonhal (pedido do Edson em 09/12/2026):
-- grátis acima de R$249,90; pedido mínimo de R$199,90 acima de 20 km.
INSERT INTO "Setting" ("key", "value") VALUES ('entrega_local_ativa', '1')
ON CONFLICT ("key") DO UPDATE SET "value" = '1';
INSERT INTO "Setting" ("key", "value") VALUES
  ('entrega_local_gratis_min', '249.90'),
  ('entrega_local_min_longe', '199.90'),
  ('entrega_local_raio', '20'),
  ('entrega_local_preco_perto', '9.90'),
  ('entrega_local_preco_longe', '14.90'),
  ('entrega_local_prazo_perto', '1'),
  ('entrega_local_prazo_longe', '2')
ON CONFLICT ("key") DO NOTHING;
