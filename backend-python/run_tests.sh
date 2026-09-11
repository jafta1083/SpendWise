#!/usr/bin/env bash
set -e

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PYTEST_BIN="$DIR/venv/bin/pytest"

if [ ! -f "$PYTEST_BIN" ]; then
    PYTEST_BIN="pytest"
fi

echo "Running tests across all Python microservices..."
for svc in analytics-service health-tracking-service investment-service recommendation-engine; do
    echo "=================================================="
    echo "Running tests for: $svc"
    echo "=================================================="
    (cd "$DIR/$svc" && PYTHONPATH=. "$PYTEST_BIN")
done
echo "All Python microservice tests passed!"
