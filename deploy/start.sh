#!/bin/sh
set -eu
: "${NEXTAUTH_URL:?Set the public HTTPS site URL}"
: "${NEXTAUTH_SECRET:?Set the session secret}"
: "${ADMIN_EMAIL:?Set the admin email}"
if [ -z "${ADMIN_PASSWORD_HASH_B64:-}${ADMIN_PASSWORD_HASH:-}" ]; then
  echo "Set the admin password hash" >&2
  exit 1
fi
# SQLite must have a writable file on the mounted volume for the first migration.
touch "${DATABASE_URL#file:}"
npm run db:deploy
npm run db:seed
exec node server.js
