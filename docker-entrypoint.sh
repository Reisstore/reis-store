#!/bin/sh
set -e
# cria/atualiza as tabelas (não apaga dados) e importa o catálogo só se o banco estiver vazio
node node_modules/prisma/build/index.js db push --skip-generate --schema prisma/schema.prisma
node dist/seed.js
exec node server.js
