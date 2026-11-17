import { describe, expect, test } from "bun:test";
import { browserExecutable, foreign, listener } from "../src/settings.ts";

function request(host: string, method = "GET", origin?: string): Request {
  const headers = new Headers({ host });
  if (origin !== undefined) headers.set("origin", origin);
  return new Request("http://127.0.0.1:4173/", { method, headers });
}

describe("container settings", () => {
  test("the listener stays local unless explicitly set for Docker", () => {
    expect(listener(undefined)).toBe("127.0.0.1");
    expect(listener("127.0.0.1")).toBe("127.0.0.1");
    expect(listener("0.0.0.0")).toBe("0.0.0.0");
    for (const value of ["", "localhost", "::", "192.168.0.1", " 0.0.0.0", "0.0.0.0:4173"]) {
      expect(() => listener(value)).toThrow("CHOIR_LISTEN");
    }
  });

  test("the browser override requires an executable file", () => {
    expect(browserExecutable(undefined)).toBeUndefined();
    expect(browserExecutable(process.execPath)).toBe(process.execPath);
    for (const value of ["", "chromium", "./chromium", "/choir-no-such-browser", import.meta.dir, import.meta.filename]) {
      expect(() => browserExecutable(value)).toThrow("CHOIR_CHROMIUM_EXECUTABLE");
    }
  });
});

describe("local page protections", () => {
  test("Docker's listener does not expand the allowed Host addresses", () => {
    expect(listener("0.0.0.0")).toBe("0.0.0.0");
    for (const host of ["127.0.0.1:4173", "localhost:4173"]) {
      expect(foreign(request(host), 4173)).toBe(false);
    }
    for (const host of ["0.0.0.0:4173", "192.168.0.1:4173", "evil.test:4173", "localhost.evil.test:4173", "localhost:4174"]) {
      expect(foreign(request(host), 4173)).toBe(true);
    }
    const spoofed = request("evil.test:4173");
    spoofed.headers.set("x-forwarded-host", "localhost:4173");
    expect(foreign(spoofed, 4173)).toBe(true);
  });

  test("mutations reject foreign Origins even with a local Host", () => {
    for (const method of ["POST", "PUT", "DELETE"]) {
      for (const origin of ["http://evil.test", "http://0.0.0.0:4173", "http://localhost:4174", "null", "https://localhost:4173"]) {
        expect(foreign(request("localhost:4173", method, origin), 4173)).toBe(true);
      }
      for (const origin of ["http://localhost:4173", "http://127.0.0.1:4173", undefined]) {
        expect(foreign(request("127.0.0.1:4173", method, origin), 4173)).toBe(false);
      }
    }
  });
});
