-- Texto de apresentação da categoria (igual à loja antiga)
ALTER TABLE "Category" ADD COLUMN IF NOT EXISTS "description" TEXT;
UPDATE "Category" SET "description" = 'Mais de 140 polos masculinas, clássicas e texturizadas, do P ao GG. Escolha o estilo e a cor e parcele em até 12x no cartão ou pague no Pix com 10% off.' WHERE "path" = 'camisetas-polo' AND "description" IS NULL;
