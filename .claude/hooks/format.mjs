// PostToolUse: formats the file just edited. Prettier applies its own ignore list.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const file = JSON.parse(readFileSync(0, "utf8")).tool_input?.file_path;

if (file) {
  execFileSync(
    "pnpm",
    ["exec", "prettier", "--write", "--ignore-unknown", file],
    {
      cwd: process.env.CLAUDE_PROJECT_DIR,
      stdio: "ignore",
    },
  );
}
