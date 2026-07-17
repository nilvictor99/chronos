#!/bin/bash
set -e

# ============================================================
#  start-docker.sh — Inicia Chronos con Docker
#  Uso: bash start-docker.sh
# ============================================================

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "🚀 Chronos — Inicio con Docker"
echo "================================"

# 1. Verificar .env
if [ ! -f .env ]; then
  echo "⚠️  No existe .env. Creando desde .env.example..."
  if [ -f .env.example ]; then
    cp .env.example .env
    echo "✏️  Se creó .env — edítalo con tus claves antes de producir."
  else
    cat > .env <<-EOF
DATABASE_URL="postgresql://chronos:chronos123@localhost:5432/chronos?schema=public"
AUTH_SECRET="$(openssl rand -base64 32)"
AUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
RESEND_API_KEY=""
NEXT_PUBLIC_APP_URL="http://localhost:3000"
EOF
    echo "✅ .env creado con valores por defecto."
  fi
fi

# 2. Construir y levantar servicios
echo "🐳 Construyendo imágenes Docker..."
docker compose build

echo "📡 Iniciando servicios..."
docker compose up -d

# 4. Esperar a que PostgreSQL esté listo
echo "⏳ Esperando a PostgreSQL..."
until docker compose exec db pg_isready -U chronos 2>/dev/null; do
  sleep 2
done
echo "✅ PostgreSQL listo."

# 5. Migrar base de datos
echo "🗃️  Ejecutando migraciones..."
docker compose exec -T app npx prisma db push --accept-data-loss 2>/dev/null || true

# 6. Sembrar datos iniciales
echo "🌱 Sembrando datos..."
docker compose exec -T app npx prisma db seed 2>/dev/null || echo "   Seed omitido (ya ejecutado o no configurado)."

# 7. Mostrar estado
echo ""
echo "✅ Chronos está corriendo"
echo "   └─ http://localhost:3000"
echo ""
echo "Comandos útiles:"
echo "   docker compose logs -f app    → Ver logs"
echo "   docker compose down           → Detener todo"
echo "   bash start-docker.sh          → Reconstruir y reiniciar"
echo ""
