#!/bin/bash
set -euo pipefail
APP=/opt/apps/compliance360
STAGE=/opt/apps/compliance360-stage-new
ARCHIVE=/tmp/c360-source.tar.gz
DUMP=/tmp/local-compliance360-for-vps.dump
ENV_BAK=$(ls -1t /opt/backups/compliance360-env-*.bak 2>/dev/null | head -1 || true)

echo "=== STOP compliance360 only ==="
cd "$APP"
docker compose stop web worker postgres || true
docker compose rm -f web worker || true
# keep postgres container for volume ops, or down without removing other stacks
docker compose down || true

echo "=== REPLACE CODE (preserve .env) ==="
rm -rf "$STAGE"
mkdir -p "$STAGE"
tar -xzf "$ARCHIVE" -C "$STAGE"
# restore production env
if [[ -f "$APP/.env" ]]; then
  cp "$APP/.env" "$STAGE/.env"
elif [[ -n "${ENV_BAK:-}" && -f "$ENV_BAK" ]]; then
  cp "$ENV_BAK" "$STAGE/.env"
else
  echo "FATAL: no .env to preserve" >&2
  exit 1
fi
# swap directories
TS=$(date -u +%Y%m%d_%H%M%S)
mv "$APP" "/opt/apps/compliance360.old.${TS}"
mv "$STAGE" "$APP"
cd "$APP"
chmod 600 .env || true

echo "=== RECREATE STACK ==="
docker compose up -d postgres
# wait healthy
for i in $(seq 1 60); do
  st=$(docker inspect -f '{{.State.Health.Status}}' compliance360_postgres 2>/dev/null || echo starting)
  echo "postgres_health=$st"
  [[ "$st" == "healthy" ]] && break
  sleep 2
done

U=$(grep '^POSTGRES_USER=' .env | cut -d= -f2-)
D=$(grep '^POSTGRES_DB=' .env | cut -d= -f2-)
P=$(grep '^POSTGRES_PASSWORD=' .env | cut -d= -f2-)

echo "=== WIPE+RESTORE DB from local dump ==="
docker cp "$DUMP" compliance360_postgres:/tmp/local.dump
# drop/recreate database (ONLY this DB name from env)
docker exec -i -e PGPASSWORD="$P" compliance360_postgres psql -U "$U" -d postgres -v ON_ERROR_STOP=1 <<SQL
SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = '${D}' AND pid <> pg_backend_pid();
DROP DATABASE IF EXISTS "${D}";
CREATE DATABASE "${D}" OWNER "${U}";
SQL
docker exec -e PGPASSWORD="$P" compliance360_postgres pg_restore -U "$U" -d "$D" --no-owner --role="$U" /tmp/local.dump
# pg_restore returns non-zero on some warnings; verify table count
docker exec -e PGPASSWORD="$P" compliance360_postgres psql -U "$U" -d "$D" -c "SELECT count(*) AS tables FROM information_schema.tables WHERE table_schema NOT IN ('pg_catalog','information_schema');"

echo "=== BUILD+START web/worker ==="
docker compose build --pull web worker
docker compose up -d
sleep 8
docker ps --filter name=compliance360_ --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'
curl -sf http://127.0.0.1:8086/health/ready || curl -sf http://127.0.0.1:8086/health || true
echo
echo DEPLOY_DONE
