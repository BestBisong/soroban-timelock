import assert from "node:assert/strict";
import test from "node:test";
import { Keypair } from "@stellar/stellar-sdk";
import { checkDelayWindow, computeApprovalQuorum, dedupeOwners, validateOwners } from "./quorum.js";

test("validateOwners accepts unique valid addresses and threshold", () => {
  const k1 = Keypair.random().publicKey();
  const k2 = Keypair.random().publicKey();
  assert.deepEqual(validateOwners([k1, k2], 2), { valid: true, errors: [] });
});

test("validateOwners rejects duplicates, invalid addresses, and bad threshold", () => {
  const k1 = Keypair.random().publicKey();
  assert.equal(validateOwners([k1, k1], 1).valid, false);
  assert.equal(validateOwners(["BAD_ADDR"], 1).valid, false);
  assert.equal(validateOwners([k1], 2).valid, false);
});

test("dedupeOwners removes duplicates and preserves first-seen order", () => {
  const k1 = Keypair.random().publicKey();
  const k2 = Keypair.random().publicKey();
  const k3 = Keypair.random().publicKey();
  const input = [k2, k1, k2, k3, k1];
  const unique = dedupeOwners(input);
  assert.deepEqual(unique, [k2, k1, k3]);
  assert.equal(validateOwners(unique, 2).valid, true);
  assert.deepEqual(input, [k2, k1, k2, k3, k1], "the input list is not modified");
  assert.deepEqual(dedupeOwners([]), []);
});

test("computeApprovalQuorum tracks remaining approvals", () => {
  assert.deepEqual(computeApprovalQuorum(1, 3), { met: false, approvals: 1, threshold: 3, remaining: 2 });
  assert.deepEqual(computeApprovalQuorum(3, 3), { met: true, approvals: 3, threshold: 3, remaining: 0 });
});

test("checkDelayWindow validates minDelay and elapsed execution time", () => {
  assert.equal(checkDelayWindow({ createdAt: 100, eta: 200, minDelay: 3600, now: 500 }).validEta, false);
  assert.equal(checkDelayWindow({ createdAt: 100, eta: 4000, minDelay: 3600, now: 1000 }).ready, false);
  assert.equal(checkDelayWindow({ createdAt: 100, eta: 4000, minDelay: 3600, now: 4000 }).ready, true);
});
