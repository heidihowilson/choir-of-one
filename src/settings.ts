import { accessSync, constants, statSync } from "node:fs";
import { isAbsolute } from "node:path";

/** Only Docker needs the second address. It must not change the allowed Host or Origin. */
export function listener(value: string | undefined): "127.0.0.1" | "0.0.0.0" {
  if (value === undefined || value === "127.0.0.1") return "127.0.0.1";
  if (value === "0.0.0.0") return value;
  throw new Error("CHOIR_LISTEN must be 127.0.0.1 or 0.0.0.0. Leave it unset outside Docker.");
}

/** Use an installed browser, never a downloaded Playwright browser. */
export function browserExecutable(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  const error = "CHOIR_CHROMIUM_EXECUTABLE must name an absolute, executable browser file.";
  if (!isAbsolute(value)) throw new Error(error);
  try {
    if (!statSync(value).isFile()) throw new Error(error);
    accessSync(value, constants.X_OK);
  } catch {
    throw new Error(error);
  }
  return value;
}

/** Keep these addresses independent from the internal container listener. */
export function foreign(req: Request, port: number): boolean {
  const allowed = [`127.0.0.1:${port}`, `localhost:${port}`];
  const host = req.headers.get("host");
  if (host && !allowed.includes(host)) return true;
  const origin = req.headers.get("origin");
  return req.method !== "GET" && req.method !== "HEAD" && origin !== null && !allowed.some((h) => origin === `http://${h}`);
}
