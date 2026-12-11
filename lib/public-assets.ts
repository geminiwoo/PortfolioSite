import { existsSync } from "node:fs";
import path from "node:path";

/** URL of a file in public/, or undefined when it has not been added yet. Server only. */
export function publicAsset(relativePath: string): string | undefined {
  return existsSync(path.join(process.cwd(), "public", relativePath)) ? `/${relativePath}` : undefined;
}
