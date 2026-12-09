-- Entrega própria: R$1,00 por km, em até 3 dias úteis (Edson, 09/12/2026). Grátis e pedido mínimo continuam iguais.
INSERT INTO "Setting" ("key", "value") VALUES ('entrega_local_preco_km', '1'), ('entrega_local_prazo', '3')
ON CONFLICT ("key") DO UPDATE SET "value" = EXCLUDED."value";
DELETE FROM "Setting" WHERE "key" IN ('entrega_local_preco_perto', 'entrega_local_preco_longe', 'entrega_local_prazo_perto', 'entrega_local_prazo_longe');
