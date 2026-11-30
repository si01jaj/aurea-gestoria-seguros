#!/bin/sh
set -e

echo "Sincronizando esquema Prisma con la base de datos..."
node ./node_modules/prisma/build/index.js db push --skip-generate

echo "Comprobando si es necesario sembrar datos iniciales..."
USER_COUNT=$(node -e "const { PrismaClient } = require('@prisma/client'); const p = new PrismaClient(); p.user.count().then(c => { console.log(c); p.\$disconnect(); }).catch(() => { console.log(0); process.exit(0); });")

if [ "$USER_COUNT" = "0" ]; then
  echo "Base de datos vacía. Sembrando cuentas y datos demo de Nexo Seguros..."
  node prisma/seed.cjs
else
  echo "Base de datos ya inicializada ($USER_COUNT usuarios)."
fi

echo "Arrancando servidor Next.js en puerto $PORT..."
exec node server.js
