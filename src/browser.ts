import { chromium, type Browser } from "playwright-core";
import { browserExecutable } from "./settings.ts";

/** The doctor and film must use the same installed browser. */
export async function openBrowser(args: string[] = []): Promise<Browser> {
  const executablePath = browserExecutable(process.env.CHOIR_CHROMIUM_EXECUTABLE);
  if (executablePath !== undefined) {
    return chromium.launch({ executablePath, headless: true, args });
  }
  let last: unknown;
  for (const channel of ["chrome", "msedge", "chromium"]) {
    try {
      return await chromium.launch({ channel, headless: true, args });
    } catch (error) {
      last = error;
    }
  }
  throw new Error(`no browser to draw the film in: install Google Chrome, Microsoft Edge or Chromium (${String(last).split("\n")[0]})`);
}
