#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkDelayWindow, computeApprovalQuorum, validateOwners } from "../auth/quorum.js";
import { computeWasmHash, isValidWasmBinary, verifyWasmHash } from "../sdk/wasm.js";

function getFlag(args: string[], name: string): string | undefined {
  const idx = args.indexOf(name);
  if (idx === -1) return undefined;
  return args[idx + 1];
}

/** Reads a WASM file, or returns undefined (exit code 2) when it lacks the \0asm header and --allow-any is not set. */
function readWasm(file: string, allowAny: boolean): Uint8Array | undefined {
  const bytes = fs.readFileSync(file);
  if (!allowAny && !isValidWasmBinary(bytes)) {
    console.error(`"${file}" is not a WASM binary (missing \\0asm header). Pass --allow-any to hash it anyway.`);
    process.exitCode = 2;
    return undefined;
  }
  return bytes;
}

function usage(): string {
  return [
    "soroban-timelock — Multisig & WASM upgrade hash verifier for TimelockContract",
    "",
    "Commands:",
    "  hash <wasmFile> [--allow-any]",
    "  verify <wasmFile> <expectedSha256Hex> [--allow-any]",
    "  check-quorum --owners <addr1,addr2> --threshold <n> --approvals <n>",
    "  check-delay --created <unix> --eta <unix> --min-delay <secs> [--now <unix>]",
  ].join("\n");
}

function main(): void {
  const [command, ...rest] = process.argv.slice(2);
  if (command === "--version" || command === "-v") {
    const pkgPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../package.json");
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as { version: string };
    console.log(pkg.version);
    return;
  }
  if (!command || command === "--help" || command === "-h") {
    console.log(usage());
    return;
  }

  const allowAny = rest.includes("--allow-any");
  const positional = rest.filter((arg) => arg !== "--allow-any");

  if (command === "hash") {
    const file = positional[0];
    if (!file || !fs.existsSync(file)) {
      console.error("Provide an existing path to a .wasm file.");
      process.exitCode = 2;
      return;
    }
    const bytes = readWasm(file, allowAny);
    if (bytes) console.log(computeWasmHash(bytes));
    return;
  }

  if (command === "verify") {
    const [file, expected] = positional;
    if (!file || !expected || !fs.existsSync(file)) {
      console.error("Usage: soroban-timelock verify <wasmFile> <expectedSha256Hex> [--allow-any]");
      process.exitCode = 2;
      return;
    }
    const bytes = readWasm(file, allowAny);
    if (!bytes) return;
    const res = verifyWasmHash(bytes, expected);
    console.log(JSON.stringify(res, null, 2));
    if (!res.match) process.exitCode = 1;
    return;
  }

  if (command === "check-quorum") {
    const ownersRaw = getFlag(rest, "--owners") ?? "";
    const owners = ownersRaw.split(",").map((s) => s.trim()).filter(Boolean);
    const threshold = Number(getFlag(rest, "--threshold"));
    const approvals = Number(getFlag(rest, "--approvals") ?? 0);
    const validation = validateOwners(owners, threshold);
    const quorum = computeApprovalQuorum(approvals, threshold);
    console.log(JSON.stringify({ validation, quorum }, null, 2));
    if (!validation.valid || !quorum.met) process.exitCode = 1;
    return;
  }

  if (command === "check-delay") {
    const createdAt = Number(getFlag(rest, "--created"));
    const eta = Number(getFlag(rest, "--eta"));
    const minDelay = Number(getFlag(rest, "--min-delay"));
    const now = Number(getFlag(rest, "--now") ?? Math.floor(Date.now() / 1000));
    const status = checkDelayWindow({ createdAt, eta, minDelay, now });
    console.log(JSON.stringify(status, null, 2));
    if (!status.ready) process.exitCode = 1;
    return;
  }

  console.error(`Unknown command "${command}".\n\n${usage()}`);
  process.exitCode = 2;
}

try {
  main();
} catch (err: unknown) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
}
