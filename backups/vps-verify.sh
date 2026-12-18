#!/bin/bash
set -euo pipefail
cd /opt/apps/compliance360
U=$(grep '^POSTGRES_USER=' .env | cut -d= -f2-)
D=$(grep '^POSTGRES_DB=' .env | cut -d= -f2-)
P=$(grep '^POSTGRES_PASSWORD=' .env | cut -d= -f2-)
docker exec -e PGPASSWORD="$P" compliance360_postgres psql -U "$U" -d "$D" -tAc "SELECT 'tenants='||count(*) FROM compliance360.tenants;"
docker exec -e PGPASSWORD="$P" compliance360_postgres psql -U "$U" -d "$D" -tAc "SELECT 'products='||count(*) FROM compliance360.products;"
docker exec -e PGPASSWORD="$P" compliance360_postgres psql -U "$U" -d "$D" -tAc "SELECT 'dossiers='||count(*) FROM compliance360.registration_dossiers;"
docker exec -e PGPASSWORD="$P" compliance360_postgres psql -U "$U" -d "$D" -tAc "SELECT 'companies='||count(*) FROM compliance360.companies;"
docker exec -e PGPASSWORD="$P" compliance360_postgres psql -U "$U" -d "$D" -tAc "SELECT email FROM compliance360.users ORDER BY 1 LIMIT 5;"
echo "---"
curl -sfk -o /dev/null -w 'https_home=%{http_code}\n' https://compliance360.164.68.99.83.nip.io/
curl -sf http://127.0.0.1:8086/health/ready; echo
docker ps --filter name=compliance360_ --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'
echo VERIFY_OK
