#!/bin/bash
set -euo pipefail
cd /opt/apps/compliance360
U=$(grep '^POSTGRES_USER=' .env | cut -d= -f2-)
D=$(grep '^POSTGRES_DB=' .env | cut -d= -f2-)
P=$(grep '^POSTGRES_PASSWORD=' .env | cut -d= -f2-)
echo "DB=$D USER=$U"
echo "=== stop web/worker ==="
docker compose stop web worker || true
echo "=== drop+create DB (with -i) ==="
docker exec -i -e PGPASSWORD="$P" compliance360_postgres psql -U "$U" -d postgres -v ON_ERROR_STOP=1 <<SQL
SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = '${D}' AND pid <> pg_backend_pid();
DROP DATABASE IF EXISTS "${D}";
CREATE DATABASE "${D}" OWNER "${U}";
SQL
echo "=== ensure dump present ==="
docker exec compliance360_postgres test -f /tmp/local.dump || docker cp /tmp/local-compliance360-for-vps.dump compliance360_postgres:/tmp/local.dump
echo "=== pg_restore ==="
docker exec -e PGPASSWORD="$P" compliance360_postgres pg_restore -U "$U" -d "$D" --no-owner --role="$U" /tmp/local.dump
echo "=== counts ==="
docker exec -e PGPASSWORD="$P" compliance360_postgres psql -U "$U" -d "$D" -c "SELECT count(*) AS tables FROM information_schema.tables WHERE table_schema='compliance360';"
docker exec -e PGPASSWORD="$P" compliance360_postgres psql -U "$U" -d "$D" -tAc "SELECT 'users='||count(*) FROM compliance360.users;"
docker exec -e PGPASSWORD="$P" compliance360_postgres psql -U "$U" -d "$D" -tAc "SELECT 'companies='||count(*) FROM compliance360.companies;"
echo "=== start stack ==="
docker compose up -d
sleep 12
docker ps --filter name=compliance360_ --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'
curl -sf http://127.0.0.1:8086/health/ready; echo
curl -sfk https://compliance360.164.68.99.83.nip.io/health/ready || true; echo
echo RESTORE_FIXED_OK
