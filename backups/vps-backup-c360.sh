#!/bin/bash
set -euo pipefail
TS=$(date -u +%Y%m%d_%H%M%S)
mkdir -p /opt/backups
ENV_FILE=/opt/apps/compliance360/.env
U=$(grep '^POSTGRES_USER=' "$ENV_FILE" | cut -d= -f2-)
D=$(grep '^POSTGRES_DB=' "$ENV_FILE" | cut -d= -f2-)
echo "backup_user_len=${#U} backup_db_len=${#D}"
docker exec compliance360_postgres pg_dump -U "$U" -d "$D" -Fc -f /tmp/c360-prewipe.dump
docker cp compliance360_postgres:/tmp/c360-prewipe.dump "/opt/backups/compliance360-prewipe-${TS}.dump"
sha256sum "/opt/backups/compliance360-prewipe-${TS}.dump" | tee "/opt/backups/compliance360-prewipe-${TS}.sha256"
cp "$ENV_FILE" "/opt/backups/compliance360-env-${TS}.bak"
cp /opt/apps/compliance360/docker-compose.yml "/opt/backups/compliance360-compose-${TS}.bak"
ls -lh "/opt/backups/compliance360-prewipe-${TS}.dump"
echo "BACKUP_OK ts=$TS"
