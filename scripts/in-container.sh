#!/bin/sh
# Runs a pnpm script inside the Playwright container, on a copy of the project,
# so that the host's node_modules and .next stay untouched. Screenshot baselines
# and the report are written back.
set -eu

root=$(cd "$(dirname "$0")/.." && pwd)
image=gow-playwright

docker build --quiet --tag "$image" --file "$root/docker/playwright.Dockerfile" "$root/docker" >/dev/null
mkdir -p "$root/tests/visual/__screenshots__" "$root/playwright-report" "$root/test-results"

docker run --rm --init --ipc=host \
  --user "$(id -u):$(id -g)" \
  --env HOME=/tmp --env CI="${CI:-}" \
  --volume "$root:/src:ro" \
  --volume "$root/tests/visual/__screenshots__:/out/screenshots" \
  --volume "$root/playwright-report:/out/report" \
  --volume "$root/test-results:/out/results" \
  "$image" sh -c '
    mkdir /tmp/work && cd /src &&
    tar --exclude=./node_modules --exclude=./.next --exclude=./.git \
      --exclude=./storybook-static --exclude=./playwright-report \
      --exclude=./test-results -cf - . | tar -xf - -C /tmp/work &&
    cd /tmp/work && pnpm install --frozen-lockfile --reporter=silent || exit 1
    status=0
    pnpm "$@" || status=$?
    cp -r tests/visual/__screenshots__/. /out/screenshots/ 2>/dev/null
    cp -r playwright-report/. /out/report/ 2>/dev/null
    cp -r test-results/. /out/results/ 2>/dev/null
    exit $status
  ' sh "$@"
