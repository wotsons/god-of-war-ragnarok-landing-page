#!/bin/sh
# Checks the budgets of SPEC.md section 7 against an existing build. LCP is
# measured with applied throttling, the rest simulated (docs/adr/0003-lcp.md).
# Both always run, and either failing fails the script.
cd "$(dirname "$0")/.." || exit 1

# Under WSL, Chrome's launcher leaves a folder literally named `C:\Users\...`
# here, and its socket breaks the next `next build`.
cleanup() { find . -maxdepth 1 -name 'C:*' -exec rm -rf {} +; }
trap cleanup EXIT

rm -rf .lighthouseci
status=0
for config in lighthouserc.json lighthouserc.lcp.json; do
  pnpm dlx @lhci/cli@0.16.1 autorun --config="$config" || status=1
done
exit $status
