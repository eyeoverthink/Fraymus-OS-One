import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, symlinkSync } from "node:fs";
import http from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const port = 20000 + Math.floor(Math.random() * 20000);
const home = mkdtempSync(path.join(tmpdir(), "os-one-"));
let studio;

function ask(method, url, headers = {}, body) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: "127.0.0.1", port, method, path: url, headers }, (res) => {
      let text = "";
      res.on("data", (part) => { text += part; });
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, text }));
    });
    req.on("error", reject);
    req.end(body);
  });
}

before(async () => {
  symlinkSync(path.join(root, "node_modules"), path.join(home, "node_modules"), "junction");
  studio = spawn(process.execPath, [path.join(root, "server/index.js")], { cwd: home, env: { ...process.env, FRAYMUS_PORT: String(port), MONGODB_URI: "" }, stdio: "ignore" });
  for (let i = 0; i < 100; i += 1) {
    try { await ask("GET", "/api/health"); return; } catch { await new Promise((done) => setTimeout(done, 100)); }
  }
  throw new Error("The studio did not start");
});
after(() => { studio.kill(); rmSync(home, { recursive: true, force: true }); });

const page = JSON.stringify({ id: "door-test", name: "Door" });
const json = { "content-type": "application/json" };

test("its own pages and tools without a browser get in", async () => {
  assert.equal((await ask("GET", "/api/health")).status, 200);
  for (const origin of [`http://127.0.0.1:${port}`, "http://127.0.0.1:5173", "http://localhost:5173"]) {
    assert.equal((await ask("POST", "/api/projects", { ...json, origin }, page)).status, 201, origin);
  }
});

test("another website is turned away, before anything happens", async () => {
  for (const origin of ["https://example.com", "null", "http://127.0.0.1.example.com", "http://localhost.example.com:4177", "https://example.com/127.0.0.1"]) {
    const start = await ask("POST", "/api/runtime/start", { ...json, origin }, JSON.stringify({ id: "door-test", profile: "node", port: 4180, files: {} }));
    assert.equal(start.status, 403, origin);
    assert.equal(start.headers["access-control-allow-origin"], undefined);
    assert.equal((await ask("GET", "/api/projects", { origin })).status, 403);
    assert.equal((await ask("OPTIONS", "/api/runtime/start", { origin, "access-control-request-method": "POST" })).status, 403);
  }
});

test("a name that only points at this computer is turned away", async () => {
  assert.equal((await ask("GET", "/api/projects", { host: "evil.example.com" })).status, 403);
});
