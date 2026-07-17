#!/bin/bash
set -e

# ============================================================
#  start.sh — Inicia Chronos sin Docker (Node + PostgreSQL local)
#  Uso: bash start.sh
# ============================================================

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "🚀 Chronos — Inicio local (sin Docker)"
echo "======================================="

# 1. Verificar Node
if ! command -v node &>/dev/null; then
  echo "❌ Node.js no encontrado. Instálalo desde https://nodejs.org"
  exit 1
fi
echo "✅ Node $(node -v)"

# 2. Verificar PostgreSQL
if ! command -v psql &>/dev/null; then
  echo "⚠️  psql no encontrado. Asegúrate de que PostgreSQL esté instalado y corriendo."
  echo "   Puedes instalarlo con: sudo apt install postgresql  (o brew, o chocolatey)"
fi

# 3. Verificar .env
if [ ! -f .env ]; then
  echo "⚠️  No existe .env. Creando desde .env.example..."
  if [ -f .env.example ]; then
    cp .env.example .env
    echo "✏️  Se creó .env — edita DATABASE_URL con tu conexión local."
  else
    cat > .env <<-EOF
DATABASE_URL="postgresql://$(whoami):@localhost:5432/chronos?schema=public"
AUTH_SECRET="$(openssl rand -base64 32)"
AUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
RESEND_API_KEY=""
NEXT_PUBLIC_APP_URL="http://localhost:3000"
EOF
    echo "✅ .env creado. Verifica que DATABASE_URL sea correcta."
  fi
fi

# 4. Instalar dependencias
if [ ! -d node_modules ]; then
  echo "📦 Instalando dependencias..."
  npm install
else
  echo "📦 Dependencias ya instaladas."
fi

# 5. Generar cliente Prisma
echo "📦 Generando cliente Prisma..."
npx prisma generate

# 6. Migrar base de datos
echo "🗃️  Aplicando migraciones..."
npx prisma db push --accept-data-loss 2>/dev/null || {
  echo "⚠️  Error al migrar. Verifica que PostgreSQL esté corriendo y DATABASE_URL sea correcta."
  echo "   Crea la base de datos: createdb chronos"
  exit 1
}

# 7. Sembrar datos
echo "🌱 Sembrando datos iniciales..."
npx prisma db seed 2>/dev/null || echo "   Seed omitido."

# 8. Iniciar servidor
echo ""
echo "✅ Chronos listo — iniciando servidor de desarrollo..."
echo "   └─ http://localhost:3000"
echo ""
echo "Presiona Ctrl+C para detener."
echo ""

npm run dev
