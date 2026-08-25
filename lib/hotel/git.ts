import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

/**
 * Each mutation is committed as its own transaction, so the room/reservation
 * history lives in `git log`. Silently no-ops if git is unavailable or the
 * filesystem is read-only (e.g. a serverless production deploy).
 */
export async function commitToGit(message: string, filePaths: string[]) {
  try {
    await execFileAsync("git", ["add", "--", ...filePaths], { cwd: process.cwd() });
    await execFileAsync(
      "git",
      ["commit", "-m", message, "--author", "Hotel App <hotel-app@local>"],
      { cwd: process.cwd() }
    );
  } catch {
    // Nothing to commit, or no writable git repo in this environment.
  }
}
