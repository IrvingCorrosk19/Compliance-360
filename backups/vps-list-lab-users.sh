#!/bin/bash
set -euo pipefail
cd /opt/apps/compliance360
U=$(grep '^POSTGRES_USER=' .env | cut -d= -f2-)
D=$(grep '^POSTGRES_DB=' .env | cut -d= -f2-)
P=$(grep '^POSTGRES_PASSWORD=' .env | cut -d= -f2-)
docker exec -e PGPASSWORD="$P" compliance360_postgres psql -U "$U" -d "$D" -c \
"SELECT u.\"Email\", string_agg(DISTINCT r.\"Name\", ', ' ORDER BY r.\"Name\") AS roles
 FROM compliance360.users u
 LEFT JOIN compliance360.user_roles ur ON ur.\"UserId\" = u.\"Id\"
 LEFT JOIN compliance360.roles r ON r.\"Id\" = ur.\"RoleId\"
 WHERE u.\"Email\" ILIKE '%cert.local%'
    OR u.\"Email\" ILIKE '%irving%'
    OR u.\"Email\" ILIKE '%notif%'
    OR u.\"Email\" ILIKE '%suppl%'
    OR COALESCE(r.\"Name\",'') ILIKE '%Supplier%'
    OR COALESCE(r.\"Name\",'') ILIKE '%Notification%'
 GROUP BY u.\"Email\"
 ORDER BY 1;"
