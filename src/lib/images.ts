import fs from "node:fs";
import path from "node:path";

/**
 * Server-only. Returns true when a file exists in /public, so a placeholder can be swapped for
 * the client's real photo automatically as soon as the file is added.
 * Example: publicFileExists("/images/fleet/premium-sedan.jpg")
 */
export function publicFileExists(publicPath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", publicPath));
  } catch {
    return false;
  }
}
