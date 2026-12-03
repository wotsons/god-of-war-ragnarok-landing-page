// Stop: type checks before the turn ends; exit code 2 hands the errors back.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

// Already continuing because of this hook: do not loop.
if (JSON.parse(readFileSync(0, "utf8")).stop_hook_active) process.exit(0);

const { status, stdout, stderr } = spawnSync("pnpm", ["typecheck"], {
  cwd: process.env.CLAUDE_PROJECT_DIR,
  encoding: "utf8",
});

if (status !== 0) {
  process.stderr.write(`${stdout}${stderr}`);
  process.exit(2);
}
