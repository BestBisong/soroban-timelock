import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { computeWasmHash } from "../sdk/wasm.js";

const CLI = path.join(path.dirname(fileURLToPath(import.meta.url)), "index.js");
const WASM = new Uint8Array([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00]);
const TEXT = Buffer.from("not a wasm file");

function runCli(...args: string[]) {
  const { status, stdout, stderr } = spawnSync(process.execPath, [CLI, ...args], { encoding: "utf-8" });
  return { status, stdout, stderr };
}

function withFiles(fn: (files: { wasm: string; text: string }) => void): void {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "timelock-cli-"));
  try {
    const wasm = path.join(dir, "contract.wasm");
    const text = path.join(dir, "renamed.wasm");
    fs.writeFileSync(wasm, WASM);
    fs.writeFileSync(text, TEXT);
    fn({ wasm, text });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test("hash and verify accept a file with the WASM magic header", () => {
  withFiles(({ wasm }) => {
    const hash = computeWasmHash(WASM);
    assert.deepEqual(runCli("hash", wasm), { status: 0, stdout: `${hash}\n`, stderr: "" });
    assert.equal(runCli("verify", wasm, hash).status, 0);
    assert.equal(runCli("verify", wasm, "0".repeat(64)).status, 1);
  });
});

test("hash and verify reject a non-WASM file without printing a hash", () => {
  withFiles(({ text }) => {
    for (const args of [["hash", text], ["verify", text, computeWasmHash(TEXT)]]) {
      const res = runCli(...args);
      assert.equal(res.status, 2);
      assert.equal(res.stdout, "");
      assert.match(res.stderr, /not a WASM binary .*--allow-any/);
    }
  });
});

test("--allow-any hashes and verifies any file, wherever the flag is placed", () => {
  withFiles(({ text }) => {
    const hash = computeWasmHash(TEXT);
    assert.equal(runCli("hash", text, "--allow-any").stdout.trim(), hash);
    assert.equal(runCli("hash", "--allow-any", text).stdout.trim(), hash);
    assert.equal(runCli("verify", text, hash, "--allow-any").status, 0);
  });
});
