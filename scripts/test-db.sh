#!/usr/bin/env bash
# Starts a throwaway Postgres 18 for the integration tests and applies every
# Prisma migration to it. Never points at Neon: production stays untouched.
#
#   scripts/test-db.sh        start (or reuse) the test database
#   scripts/test-db.sh stop   stop it
#
# Uses Docker when the daemon is running, otherwise Homebrew's postgresql@18
# with its data in .test-db/ (gitignored).
set -euo pipefail

cd "$(dirname "$0")/.."

PORT=54329
URL="postgresql://postgres:postgres@localhost:${PORT}/gs_test"
CONTAINER=gs-test-db
PG_BIN=/opt/homebrew/opt/postgresql@18/bin
DATA_DIR=.test-db

stop() {
  if docker info >/dev/null 2>&1 && docker ps -q -f "name=^${CONTAINER}$" | grep -q .; then
    docker stop "$CONTAINER" >/dev/null
  fi
  if [ -f "$DATA_DIR/postmaster.pid" ]; then
    "$PG_BIN/pg_ctl" -D "$DATA_DIR" stop -m fast >/dev/null
  fi
  echo "Test database stopped."
}

if [ "${1:-}" = "stop" ]; then
  stop
  exit 0
fi

if docker info >/dev/null 2>&1; then
  if ! docker ps -q -f "name=^${CONTAINER}$" | grep -q .; then
    docker rm -f "$CONTAINER" >/dev/null 2>&1 || true
    docker run -d --name "$CONTAINER" -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=gs_test \
      -p "${PORT}:5432" postgres:18 >/dev/null
  fi
  until docker exec "$CONTAINER" pg_isready -U postgres >/dev/null 2>&1; do sleep 0.5; done
  # The image creates the database once the server first accepts connections
  until docker exec "$CONTAINER" psql -U postgres -d gs_test -c 'select 1' >/dev/null 2>&1; do sleep 0.5; done
else
  if [ ! -x "$PG_BIN/initdb" ]; then
    echo "Neither Docker nor Homebrew postgresql@18 is available." >&2
    exit 1
  fi
  if [ ! -d "$DATA_DIR" ]; then
    "$PG_BIN/initdb" -D "$DATA_DIR" -U postgres --auth=trust >/dev/null
  fi
  if ! "$PG_BIN/pg_ctl" -D "$DATA_DIR" status >/dev/null 2>&1; then
    "$PG_BIN/pg_ctl" -D "$DATA_DIR" -o "-p ${PORT} -k /tmp" -l "$DATA_DIR/server.log" start -w >/dev/null
  fi
  "$PG_BIN/psql" -h localhost -p "$PORT" -U postgres -tc "select 1 from pg_database where datname='gs_test'" | grep -q 1 \
    || "$PG_BIN/createdb" -h localhost -p "$PORT" -U postgres gs_test
fi

DATABASE_URL="$URL" DIRECT_URL="$URL" npx prisma migrate deploy >/dev/null
echo "Test database ready: $URL"
echo "export TEST_DATABASE_URL=$URL"
