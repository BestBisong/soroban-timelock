# Issues Backlog

This file mirrors all **75 scoped issues** filed on [GitHub Issues](https://github.com/soroban-relay-labs/soroban-timelock/issues) with identical issue numbers, titles, and labels.

## Summary

- **Total**: 75 (60% `trivial`: 45, 27% `medium`: 20, 13% `high`: 10)
- **Good first issues**: 5
- **Labels on every issue**: `bug`/`enhancement` + `module:<name>` + `trivial`/`medium`/`high` + `Stellar Wave`

| Module | Label | Trivial | Medium | High | Total |
|---|---|---|---|---|---|
| Module 1 — Timelock Contract | `module:timelock-contract` | 9 | 4 | 2 | 15 |
| Module 2 — Multisig Auth Logic | `module:multisig-auth` | 9 | 4 | 2 | 15 |
| Module 3 — TypeScript SDK | `module:ts-sdk` | 9 | 4 | 2 | 15 |
| Module 4 — Verification CLI | `module:cli` | 9 | 4 | 2 | 15 |
| Module 5 — Docs & DX | `module:docs-dx` | 9 | 4 | 2 | 15 |

> Comment on an issue to claim it and wait for assignment before opening a PR. See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Module 1 — Timelock Contract

### Effort: `trivial` (9)

#### [#1 — Add unit test for cancel() owner authorization and status transition](https://github.com/soroban-relay-labs/soroban-timelock/issues/1)

**Labels:** `enhancement`, `module:timelock-contract`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** contracts/timelock/src/lib.rs tests propose/approve/execute but does not test cancel().

**What to do:** Add test verifying owner cancels a Pending proposal and execute() subsequently returns InvalidStatus.

**Acceptance criteria:**
- [ ] cancel transitions to Cancelled
- [ ] cargo test passes

#### [#2 — Add unit test for get_proposal returning ProposalNotFound](https://github.com/soroban-relay-labs/soroban-timelock/issues/2)

**Labels:** `enhancement`, `module:timelock-contract`, `trivial`, `Stellar Wave`

**Problem:** Missing proposal ID error path in contracts/timelock/src/lib.rs has no test.

**What to do:** Add test asserting client.try_get_proposal(&99) returns Err(Ok(Error::ProposalNotFound)).

**Acceptance criteria:**
- [ ] ProposalNotFound verified
- [ ] cargo test passes

#### [#3 — Add unit test for AlreadyInitialized error on second init()](https://github.com/soroban-relay-labs/soroban-timelock/issues/3)

**Labels:** `enhancement`, `module:timelock-contract`, `trivial`, `Stellar Wave`

**Problem:** Double initialization in TimelockContract::init is untested.

**What to do:** Add Rust unit test asserting second init() returns Err(Ok(Error::AlreadyInitialized)).

**Acceptance criteria:**
- [ ] AlreadyInitialized tested
- [ ] cargo test passes

#### [#4 — Add unit test for NotOwner error on propose, approve, and cancel](https://github.com/soroban-relay-labs/soroban-timelock/issues/4)

**Labels:** `enhancement`, `module:timelock-contract`, `trivial`, `Stellar Wave`

**Problem:** Non-owner access rejection is untested in contracts/timelock/src/lib.rs.

**What to do:** Add unit test verifying non-owner calls return Err(Ok(Error::NotOwner)).

**Acceptance criteria:**
- [ ] All 3 owner-gated methods tested
- [ ] cargo test passes

#### [#5 — Add unit test for InvalidDelay exceeding MAX_MIN_DELAY_SECONDS](https://github.com/soroban-relay-labs/soroban-timelock/issues/5)

**Labels:** `enhancement`, `module:timelock-contract`, `trivial`, `Stellar Wave`

**Problem:** Upper bound check in TimelockContract::init has no test.

**What to do:** Assert init with MAX_MIN_DELAY_SECONDS + 1 returns Err(Ok(Error::InvalidDelay)).

**Acceptance criteria:**
- [ ] Upper bound verified
- [ ] cargo test passes

#### [#6 — Add unit test for NotInitialized error before init()](https://github.com/soroban-relay-labs/soroban-timelock/issues/6)

**Labels:** `enhancement`, `module:timelock-contract`, `trivial`, `Stellar Wave`

**Problem:** Calling get_config or propose before init() is untested.

**What to do:** Assert get_config returns Err(Ok(Error::NotInitialized)).

**Acceptance criteria:**
- [ ] NotInitialized verified
- [ ] cargo test passes

#### [#7 — Emit Soroban events for propose, approve, cancel, and execute](https://github.com/soroban-relay-labs/soroban-timelock/issues/7)

**Labels:** `enhancement`, `module:timelock-contract`, `trivial`, `Stellar Wave`

**Problem:** TimelockContract updates storage without emitting events for indexers.

**What to do:** Publish env.events().publish(...) topics on all 4 state transitions.

**Acceptance criteria:**
- [ ] Tests assert emitted events
- [ ] cargo test passes

#### [#8 — Prevent duplicate owner addresses inside TimelockContract::init](https://github.com/soroban-relay-labs/soroban-timelock/issues/8)

**Labels:** `enhancement`, `module:timelock-contract`, `trivial`, `Stellar Wave`

**Problem:** init() checks owner count and threshold but allows duplicate addresses in owners Vec.

**What to do:** Verify no duplicate Address entries exist in owners during init(), returning InvalidThreshold or new error.

**Acceptance criteria:**
- [ ] Duplicate owners rejected
- [ ] Unit test added

#### [#9 — Add rustfmt.toml at workspace root](https://github.com/soroban-relay-labs/soroban-timelock/issues/9)

**Labels:** `enhancement`, `module:timelock-contract`, `trivial`, `Stellar Wave`

**Problem:** Repo relies on default rustfmt settings.

**What to do:** Add rustfmt.toml with edition = '2021'.

**Acceptance criteria:**
- [ ] npm run contract:format passes
- [ ] Committed at root

### Effort: `medium` (4)

#### [#10 — Add grace period expiration window for stale Pending proposals](https://github.com/soroban-relay-labs/soroban-timelock/issues/10)

**Labels:** `enhancement`, `module:timelock-contract`, `medium`, `Stellar Wave`

**Problem:** Queued proposals can execute indefinitely after eta.

**What to do:** Add optional GRACE_PERIOD_SECONDS constant and ProposalExpired error in contracts/timelock/src/lib.rs.

**Acceptance criteria:**
- [ ] Execution after eta + grace_period fails
- [ ] Ledger timestamp tests added

#### [#11 — Add proposal execution helper forwarding args to target contract](https://github.com/soroban-relay-labs/soroban-timelock/issues/11)

**Labels:** `enhancement`, `module:timelock-contract`, `medium`, `Stellar Wave`

**Problem:** execute() marks status Executed without cross-contract invoke_contract.

**What to do:** Store encoded args Vec<Val> and optionally invoke target when configured.

**Acceptance criteria:**
- [ ] Invokes target contract in test
- [ ] Unit tests verify target state change

#### [#12 — Add self-governed owner rotation and threshold update proposals](https://github.com/soroban-relay-labs/soroban-timelock/issues/12)

**Labels:** `enhancement`, `module:timelock-contract`, `medium`, `Stellar Wave`

**Problem:** Owners and threshold are immutable after init().

**What to do:** Add set_config internal action gated to env.current_contract_address().require_auth().

**Acceptance criteria:**
- [ ] Only timelock itself can update config
- [ ] Tests verify owner add/remove

#### [#13 — Add negative MockAuth authorization tests without mock_all_auths](https://github.com/soroban-relay-labs/soroban-timelock/issues/13)

**Labels:** `enhancement`, `module:timelock-contract`, `medium`, `Stellar Wave`

**Problem:** Unit tests use mock_all_auths(), masking missing require_auth() bugs.

**What to do:** Add explicit MockAuth tests verifying wrong signer traps on propose/approve/cancel/execute.

**Acceptance criteria:**
- [ ] Wrong signer rejected
- [ ] cargo test passes

### Effort: `high` (2)

#### [#14 — Implement direct WASM upgrade execution via update_current_contract_wasm](https://github.com/soroban-relay-labs/soroban-timelock/issues/14)

**Labels:** `enhancement`, `module:timelock-contract`, `high`, `Stellar Wave`

**Problem:** wasm_hash is stored on Proposal but not executed automatically.

**What to do:** Add guarded upgrade execution path using deployer().update_current_contract_wasm.

**Acceptance criteria:**
- [ ] Only queued, quorum-met, elapsed proposals upgrade
- [ ] Tests verify hash validation

#### [#15 — Add property/invariant fuzz-style tests for multisig state transitions](https://github.com/soroban-relay-labs/soroban-timelock/issues/15)

**Labels:** `enhancement`, `module:timelock-contract`, `high`, `Stellar Wave`

**Problem:** No randomized state-machine tests verify quorum and status invariants.

**What to do:** Add deterministic pseudo-random sequence test covering init/propose/approve/cancel/execute.

**Acceptance criteria:**
- [ ] Never executes without quorum or elapsed delay
- [ ] cargo test passes

---

## Module 2 — Multisig Auth Logic

### Effort: `trivial` (9)

#### [#16 — Reject negative or non-integer minDelay in checkDelayWindow](https://github.com/soroban-relay-labs/soroban-timelock/issues/16)

**Labels:** `enhancement`, `module:multisig-auth`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** checkDelayWindow in src/auth/quorum.ts assumes valid integers.

**What to do:** Guard Number.isInteger and >= 0 in checkDelayWindow.

**Acceptance criteria:**
- [ ] Negative minDelay returns validEta: false
- [ ] quorum.test.ts covers edge cases

#### [#17 — Export owner deduplication helper dedupeOwners](https://github.com/soroban-relay-labs/soroban-timelock/issues/17)

**Labels:** `enhancement`, `module:multisig-auth`, `trivial`, `Stellar Wave`

**Problem:** validateOwners detects duplicates but callers cannot normalize lists.

**What to do:** Add dedupeOwners(owners) returning unique list preserving order.

**Acceptance criteria:**
- [ ] Removes duplicates cleanly
- [ ] quorum.test.ts tests helper

#### [#18 — Add unit tests for contract C... addresses in validateOwners](https://github.com/soroban-relay-labs/soroban-timelock/issues/18)

**Labels:** `enhancement`, `module:multisig-auth`, `trivial`, `Stellar Wave`

**Problem:** quorum.test.ts only tests G... Ed25519 keys.

**What to do:** Add test asserting valid C... contract address passes validateOwners.

**Acceptance criteria:**
- [ ] Valid C... accepted
- [ ] Invalid C... rejected

#### [#19 — Add gracePeriod expiry support to checkDelayWindow](https://github.com/soroban-relay-labs/soroban-timelock/issues/19)

**Labels:** `enhancement`, `module:multisig-auth`, `trivial`, `Stellar Wave`

**Problem:** checkDelayWindow checks eta >= createdAt + minDelay without optional expiration.

**What to do:** Add optional gracePeriod?: number and expired?: boolean to DelayStatus.

**Acceptance criteria:**
- [ ] Returns expired: true past eta + gracePeriod
- [ ] quorum.test.ts covers expiry

#### [#20 — Return human-readable quorum summary message](https://github.com/soroban-relay-labs/soroban-timelock/issues/20)

**Labels:** `enhancement`, `module:multisig-auth`, `trivial`, `Stellar Wave`

**Problem:** computeApprovalQuorum returns counts only.

**What to do:** Add summary field on QuorumStatus.

**Acceptance criteria:**
- [ ] Clear message for met and unmet states
- [ ] quorum.test.ts checks summary

#### [#21 — Handle NaN approvals and threshold safely in computeApprovalQuorum](https://github.com/soroban-relay-labs/soroban-timelock/issues/21)

**Labels:** `bug`, `module:multisig-auth`, `trivial`, `Stellar Wave`

**Problem:** Math.floor(NaN) yields NaN in src/auth/quorum.ts.

**What to do:** Guard Number.isFinite before Math.floor in computeApprovalQuorum.

**Acceptance criteria:**
- [ ] NaN handled deterministically
- [ ] quorum.test.ts tests NaN

#### [#22 — Add maxDelay upper bound check matching contract 30-day constant](https://github.com/soroban-relay-labs/soroban-timelock/issues/22)

**Labels:** `enhancement`, `module:multisig-auth`, `trivial`, `Stellar Wave`

**Problem:** checkDelayWindow does not check MAX_MIN_DELAY_SECONDS (2_592_000).

**What to do:** Export MAX_MIN_DELAY_SECONDS and validate in checkDelayWindow.

**Acceptance criteria:**
- [ ] Exceeding 30 days flagged
- [ ] quorum.test.ts verifies constant

#### [#23 — Add empty-owners error test in quorum.test.ts](https://github.com/soroban-relay-labs/soroban-timelock/issues/23)

**Labels:** `enhancement`, `module:multisig-auth`, `trivial`, `Stellar Wave`

**Problem:** Empty array path in validateOwners is untested.

**What to do:** Add assertion for validateOwners([], 1).

**Acceptance criteria:**
- [ ] Returns valid: false with clear error
- [ ] npm test passes

#### [#24 — Add diffOwners(current, next) helper for rotation proposals](https://github.com/soroban-relay-labs/soroban-timelock/issues/24)

**Labels:** `enhancement`, `module:multisig-auth`, `trivial`, `Stellar Wave`

**Problem:** No helper computes added/removed owners during rotation.

**What to do:** Add diffOwners returning { added, removed, unchanged }.

**Acceptance criteria:**
- [ ] Correctly identifies added/removed keys
- [ ] Unit tests added

### Effort: `medium` (4)

#### [#25 — Validate JSON multisig policy config file (timelock.config.json)](https://github.com/soroban-relay-labs/soroban-timelock/issues/25)

**Labels:** `enhancement`, `module:multisig-auth`, `medium`, `Stellar Wave`

**Problem:** Operators lack a policy loader matching TimelockContract::init.

**What to do:** Add loadTimelockConfig(filePath) validating owners, threshold, and minDelay.

**Acceptance criteria:**
- [ ] Validates schema and duplicates
- [ ] Unit tests cover valid/invalid files

#### [#26 — Add weighted voting calculation helper](https://github.com/soroban-relay-labs/soroban-timelock/issues/26)

**Labels:** `enhancement`, `module:multisig-auth`, `medium`, `Stellar Wave`

**Problem:** Only 1-owner-1-vote quorum is modeled today.

**What to do:** Add optional computeWeightedQuorum(weights, approvals, requiredWeight).

**Acceptance criteria:**
- [ ] Supports per-owner weights
- [ ] Unit tests cover tie/boundary cases

#### [#27 — Add signature expiration ledger checker helper](https://github.com/soroban-relay-labs/soroban-timelock/issues/27)

**Labels:** `enhancement`, `module:multisig-auth`, `medium`, `Stellar Wave`

**Problem:** No helper checks Soroban signatureExpirationLedger against latestLedger.

**What to do:** Add checkSignatureExpiry(expirationLedger, latestLedger) helper.

**Acceptance criteria:**
- [ ] Reports expired vs remaining ledgers
- [ ] Unit tests cover boundary

#### [#28 — Add signer overlap check between current and rotated owner sets](https://github.com/soroban-relay-labs/soroban-timelock/issues/28)

**Labels:** `enhancement`, `module:multisig-auth`, `medium`, `Stellar Wave`

**Problem:** No guard warns if a rotation drops all active signers.

**What to do:** Add validateRotation(current, next, threshold) helper.

**Acceptance criteria:**
- [ ] Flags dangerous rotations
- [ ] Unit tests cover safe and unsafe swaps

### Effort: `high` (2)

#### [#29 — Add off-chain proposal approval bundle verification (Ed25519)](https://github.com/soroban-relay-labs/soroban-timelock/issues/29)

**Labels:** `enhancement`, `module:multisig-auth`, `high`, `Stellar Wave`

**Problem:** Approvals cannot be pre-collected and verified offline before submitting.

**What to do:** Verify signed proposal digest bundles using @stellar/stellar-sdk Keypair.verify.

**Acceptance criteria:**
- [ ] Rejects tampered or non-owner signatures
- [ ] Unit tests cover valid/invalid bundles

#### [#30 — Add policy simulator predicting quorum reachability under offline owners](https://github.com/soroban-relay-labs/soroban-timelock/issues/30)

**Labels:** `enhancement`, `module:multisig-auth`, `high`, `Stellar Wave`

**Problem:** Teams cannot test fault tolerance of M-of-N configs.

**What to do:** Add simulateAvailability(owners, threshold, offlineOwners).

**Acceptance criteria:**
- [ ] Reports whether quorum remains achievable
- [ ] Unit tests cover edge scenarios

---

## Module 3 — TypeScript SDK

### Effort: `trivial` (9)

#### [#31 — Validate WASM magic header bytes in computeWasmHash helper](https://github.com/soroban-relay-labs/soroban-timelock/issues/31)

**Labels:** `enhancement`, `module:ts-sdk`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** src/sdk/wasm.ts hashes arbitrary bytes without optional WASM header check.

**What to do:** Add isValidWasmBinary(bytes) checking 0x00 0x61 0x73 0x6d.

**Acceptance criteria:**
- [ ] Returns true for valid header, false otherwise
- [ ] wasm.test.ts tests helper

#### [#32 — Add error tests for invalid hex digest in verifyWasmHash](https://github.com/soroban-relay-labs/soroban-timelock/issues/32)

**Labels:** `enhancement`, `module:ts-sdk`, `trivial`, `Stellar Wave`

**Problem:** verifyWasmHash throws on non-64-hex input without a unit test.

**What to do:** Add unit tests in src/sdk/wasm.test.ts for short, uppercase, and non-hex inputs.

**Acceptance criteria:**
- [ ] Uppercase valid hex normalized to lowercase
- [ ] Invalid hex throws clear error

#### [#33 — Add buildTimelockProposalArgs test when wasmHashHex is omitted](https://github.com/soroban-relay-labs/soroban-timelock/issues/33)

**Labels:** `enhancement`, `module:ts-sdk`, `trivial`, `Stellar Wave`

**Problem:** src/sdk/wasm.test.ts only tests with wasmHashHex set.

**What to do:** Add assertion that omitted wasmHashHex encodes scvVoid.

**Acceptance criteria:**
- [ ] 5th arg is scvVoid
- [ ] npm test passes

#### [#34 — Reject empty functionName in buildTimelockProposalArgs](https://github.com/soroban-relay-labs/soroban-timelock/issues/34)

**Labels:** `enhancement`, `module:ts-sdk`, `trivial`, `Stellar Wave`

**Problem:** Empty function names pass straight to xdr.ScVal.scvSymbol.

**What to do:** Throw descriptive error if functionName is blank or > 32 chars.

**Acceptance criteria:**
- [ ] Empty/long functionName rejected
- [ ] wasm.test.ts tests validation

#### [#35 — Add buildTimelockInitArgs ScVal encoder helper](https://github.com/soroban-relay-labs/soroban-timelock/issues/35)

**Labels:** `enhancement`, `module:ts-sdk`, `trivial`, `Stellar Wave`

**Problem:** SDK encodes propose args but not init(owners, threshold, min_delay).

**What to do:** Add buildTimelockInitArgs matching TimelockContract::init.

**Acceptance criteria:**
- [ ] Encodes Vec<Address>, u32, u64
- [ ] wasm.test.ts covers init args

#### [#36 — Add buildTimelockApproveArgs and buildTimelockCancelArgs helpers](https://github.com/soroban-relay-labs/soroban-timelock/issues/36)

**Labels:** `enhancement`, `module:ts-sdk`, `trivial`, `Stellar Wave`

**Problem:** Callers must encode proposal_id u64 manually.

**What to do:** Add typed helpers encoding Address and u64 ScVals.

**Acceptance criteria:**
- [ ] Both return exact [Address, u64]
- [ ] wasm.test.ts covers both

#### [#37 — Add buildTimelockExecuteArgs helper](https://github.com/soroban-relay-labs/soroban-timelock/issues/37)

**Labels:** `enhancement`, `module:ts-sdk`, `trivial`, `Stellar Wave`

**Problem:** No helper builds execute(executor, proposal_id) args.

**What to do:** Add buildTimelockExecuteArgs(executor, proposalId).

**Acceptance criteria:**
- [ ] Returns [Address, u64]
- [ ] wasm.test.ts covers output

#### [#38 — Export all TypeScript interfaces from src/index.ts](https://github.com/soroban-relay-labs/soroban-timelock/issues/38)

**Labels:** `enhancement`, `module:ts-sdk`, `trivial`, `Stellar Wave`

**Problem:** src/index.ts only exports runtime functions.

**What to do:** Re-export QuorumStatus, DelayStatus, ProposalScValInput types from src/index.ts.

**Acceptance criteria:**
- [ ] Consumers import types directly
- [ ] npm run typecheck passes

#### [#39 — Add deterministic SHA-256 base64 helper for Soroban BytesN<32>](https://github.com/soroban-relay-labs/soroban-timelock/issues/39)

**Labels:** `enhancement`, `module:ts-sdk`, `trivial`, `Stellar Wave`

**Problem:** Only hex digest output exists today.

**What to do:** Add toBase64Digest(hex) helper matching Soroban JSON fixtures.

**Acceptance criteria:**
- [ ] Round-trips cleanly between hex and base64
- [ ] wasm.test.ts tests helper

### Effort: `medium` (4)

#### [#40 — Add formatProposalSummary normalizer for contract get_proposal output](https://github.com/soroban-relay-labs/soroban-timelock/issues/40)

**Labels:** `enhancement`, `module:ts-sdk`, `medium`, `Stellar Wave`

**Problem:** Raw scValToNative structs vary slightly across SDK versions.

**What to do:** Normalize Proposal struct into typed ProposalSummary with ISO ETA.

**Acceptance criteria:**
- [ ] Formats status, approvals count, and wasmHash hex
- [ ] Unit tests cover all 3 statuses

#### [#41 — Add proposal digest generator matching on-chain target/fn/eta/hash](https://github.com/soroban-relay-labs/soroban-timelock/issues/41)

**Labels:** `enhancement`, `module:ts-sdk`, `medium`, `Stellar Wave`

**Problem:** No deterministic hash ties off-chain approvals to proposal parameters.

**What to do:** Add computeProposalDigest(input) using SHA-256 over canonical JSON/XDR.

**Acceptance criteria:**
- [ ] Identical inputs yield identical digests
- [ ] Unit tests verify sensitivity to changes

#### [#42 — Add Soroban RPC read wrapper for get_config and get_proposal](https://github.com/soroban-relay-labs/soroban-timelock/issues/42)

**Labels:** `enhancement`, `module:ts-sdk`, `medium`, `Stellar Wave`

**Problem:** SDK builds args without a thin RPC simulation wrapper.

**What to do:** Add mockable readProposal/readConfig helpers using fetchImpl.

**Acceptance criteria:**
- [ ] Works offline in unit tests
- [ ] Returns typed normalized objects

#### [#43 — Add reproducible WASM file-list manifest generator](https://github.com/soroban-relay-labs/soroban-timelock/issues/43)

**Labels:** `enhancement`, `module:ts-sdk`, `medium`, `Stellar Wave`

**Problem:** Multi-contract upgrades often verify several WASM files together.

**What to do:** Add buildWasmManifest(paths) returning sorted [{ path, size, sha256 }].

**Acceptance criteria:**
- [ ] Deterministic ordering across OSes
- [ ] Unit tests cover temp WASM files

### Effort: `high` (2)

#### [#44 — Add end-to-end unsigned XDR transaction builder for propose/approve/execute](https://github.com/soroban-relay-labs/soroban-timelock/issues/44)

**Labels:** `enhancement`, `module:ts-sdk`, `high`, `Stellar Wave`

**Problem:** SDK builds ScVal args without assembling full TransactionBuilder envelopes.

**What to do:** Add buildTimelockTxXdr combining source account, Contract.call, and network passphrase.

**Acceptance criteria:**
- [ ] Produces valid TransactionEnvelope XDR
- [ ] Unit tests decode back with stellar-sdk

#### [#45 — Add TypeScript contract binding sync check against compiled WASM spec](https://github.com/soroban-relay-labs/soroban-timelock/issues/45)

**Labels:** `enhancement`, `module:ts-sdk`, `high`, `Stellar Wave`

**Problem:** Hand-authored arg builders can drift from contracts/timelock/src/lib.rs.

**What to do:** Add script verifying method names and arg counts match Rust #[contractimpl].

**Acceptance criteria:**
- [ ] Detects signature drift in CI
- [ ] Documented in CONTRIBUTING.md

---

## Module 4 — Verification CLI

### Effort: `trivial` (9)

#### [#46 — Add --version flag reading package.json](https://github.com/soroban-relay-labs/soroban-timelock/issues/46)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** src/cli/index.ts lacks --version / -v.

**What to do:** Read version from package.json and print it.

**Acceptance criteria:**
- [ ] Matches package.json version
- [ ] CLI test verifies output

#### [#47 — Add --json flag to hash command](https://github.com/soroban-relay-labs/soroban-timelock/issues/47)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** hash in src/cli/index.ts prints raw hex only.

**What to do:** Support --json returning { file, sha256, bytes }.

**Acceptance criteria:**
- [ ] Valid JSON emitted
- [ ] CLI test covers --json

#### [#48 — Check WASM magic header in hash and verify CLI commands](https://github.com/soroban-relay-labs/soroban-timelock/issues/48)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** CLI hashes any existing file without warning if not WASM.

**What to do:** Warn or reject files lacking \0asm header unless --allow-any is set.

**Acceptance criteria:**
- [ ] Non-WASM file flagged cleanly
- [ ] CLI test added

#### [#49 — Validate numeric CLI flags in check-quorum and check-delay](https://github.com/soroban-relay-labs/soroban-timelock/issues/49)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** Invalid numbers turn into NaN silently in src/cli/index.ts.

**What to do:** Validate finite integers and exit with code 2 on bad input.

**Acceptance criteria:**
- [ ] Non-numeric flags exit 2
- [ ] CLI test covers invalid args

#### [#50 — Add init-config command writing sample timelock.config.json](https://github.com/soroban-relay-labs/soroban-timelock/issues/50)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** Operators lack a template generator.

**What to do:** Add init-config [--out timelock.config.json] command.

**Acceptance criteria:**
- [ ] Creates valid JSON config
- [ ] CLI test verifies file

#### [#51 — Add --quiet flag to verify command for CI scripts](https://github.com/soroban-relay-labs/soroban-timelock/issues/51)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** verify always prints full JSON.

**What to do:** Add -q/--quiet suppressing stdout when match is true.

**Acceptance criteria:**
- [ ] Exit code 0/1 still accurate
- [ ] CLI test covers quiet mode

#### [#52 — Add diff-owners command wrapping diffOwners helper](https://github.com/soroban-relay-labs/soroban-timelock/issues/52)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** CLI cannot preview owner rotation diffs.

**What to do:** Wire diff-owners --current <csv> --next <csv> in src/cli/index.ts.

**Acceptance criteria:**
- [ ] Outputs added/removed/unchanged
- [ ] CLI test covers rotation

#### [#53 — Add shell completion generator command](https://github.com/soroban-relay-labs/soroban-timelock/issues/53)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** CLI has no bash/zsh/powershell completion script.

**What to do:** Add completion <shell> listing all subcommands.

**Acceptance criteria:**
- [ ] Covers all subcommands
- [ ] Unit test verifies output

#### [#54 — Support reading expected hash from a .sha256 checksum file](https://github.com/soroban-relay-labs/soroban-timelock/issues/54)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** verify requires pasting 64-char hex manually.

**What to do:** Allow verify <wasm> --checksum-file <path>.

**Acceptance criteria:**
- [ ] Parses standard sha256sum output
- [ ] CLI test covers file format

### Effort: `medium` (4)

#### [#55 — Add CLI integration test suite in src/cli/index.test.ts](https://github.com/soroban-relay-labs/soroban-timelock/issues/55)

**Labels:** `enhancement`, `module:cli`, `medium`, `Stellar Wave`

**Problem:** src/cli/index.ts has no automated tests.

**What to do:** Test hash, verify, check-quorum, check-delay, and error exit codes via spawnSync.

**Acceptance criteria:**
- [ ] All commands verified offline
- [ ] npm test runs CLI suite

#### [#56 — Add encode-propose command outputting base64 ScVal args JSON](https://github.com/soroban-relay-labs/soroban-timelock/issues/56)

**Labels:** `enhancement`, `module:cli`, `medium`, `Stellar Wave`

**Problem:** Operators cannot generate propose args from CLI.

**What to do:** Add encode-propose wrapping buildTimelockProposalArgs.

**Acceptance criteria:**
- [ ] Outputs base64 XDR array
- [ ] CLI test verifies round-trip

#### [#57 — Add verify-manifest command checking multiple WASM hashes](https://github.com/soroban-relay-labs/soroban-timelock/issues/57)

**Labels:** `enhancement`, `module:cli`, `medium`, `Stellar Wave`

**Problem:** Batch upgrade releases cannot be verified in one command.

**What to do:** Add verify-manifest <manifest.json> verifying every listed file.

**Acceptance criteria:**
- [ ] Exits 1 if any digest mismatches
- [ ] CLI test covers pass/fail

#### [#58 — Add format-markdown option to check-quorum and check-delay](https://github.com/soroban-relay-labs/soroban-timelock/issues/58)

**Labels:** `enhancement`, `module:cli`, `medium`, `Stellar Wave`

**Problem:** CI PR comments cannot render Markdown status directly.

**What to do:** Support --format markdown output.

**Acceptance criteria:**
- [ ] Renders GFM status table
- [ ] CLI test verifies markdown

### Effort: `high` (2)

#### [#59 — Add watch/countdown mode to check-delay until eta elapses](https://github.com/soroban-relay-labs/soroban-timelock/issues/59)

**Labels:** `enhancement`, `module:cli`, `high`, `Stellar Wave`

**Problem:** Operators waiting on timelock windows re-run check-delay manually.

**What to do:** Add --wait polling until ready or timeout.

**Acceptance criteria:**
- [ ] Exits 0 when elapsed
- [ ] Exits cleanly on SIGINT

#### [#60 — Add GitHub Action action.yml verifying WASM hashes in release PRs](https://github.com/soroban-relay-labs/soroban-timelock/issues/60)

**Labels:** `enhancement`, `module:cli`, `high`, `Stellar Wave`

**Problem:** Teams cannot drop WASM verification into CI in one line.

**What to do:** Add composite action.yml running soroban-timelock verify.

**Acceptance criteria:**
- [ ] Documents inputs/outputs
- [ ] Validated in CI

---

## Module 5 — Docs & DX

### Effort: `trivial` (9)

#### [#61 — Add THREAT_MODEL.md outlining multisig and timelock risks](https://github.com/soroban-relay-labs/soroban-timelock/issues/61)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** No dedicated threat model exists yet.

**What to do:** Create docs/THREAT_MODEL.md covering key compromise, premature execution, and WASM swap risks.

**Acceptance criteria:**
- [ ] Every threat has mitigation and status
- [ ] Linked from docs/README.md

#### [#62 — Add deployment walkthrough guide for Stellar Testnet](https://github.com/soroban-relay-labs/soroban-timelock/issues/62)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** No step-by-step stellar-cli deploy example exists.

**What to do:** Add docs/testnet-deploy.md showing init, propose, approve, and execute commands.

**Acceptance criteria:**
- [ ] All method names match lib.rs
- [ ] docs:check passes

#### [#63 — Add CODEOWNERS aligned with .github/labeler.yml](https://github.com/soroban-relay-labs/soroban-timelock/issues/63)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** No .github/CODEOWNERS exists.

**What to do:** Create .github/CODEOWNERS covering all 5 modules.

**Acceptance criteria:**
- [ ] Matches labeler globs
- [ ] Committed cleanly

#### [#64 — Add ESLint setup for src/ and scripts/](https://github.com/soroban-relay-labs/soroban-timelock/issues/64)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** scripts/lint.mjs checks conflict markers and JSON only.

**What to do:** Add ESLint config and integrate with npm run lint.

**Acceptance criteria:**
- [ ] Zero ESLint errors
- [ ] CI stays green

#### [#65 — Add Prettier formatting check for TS/JS/MD](https://github.com/soroban-relay-labs/soroban-timelock/issues/65)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** No formatting check exists for non-Rust files.

**What to do:** Add .prettierrc.json and npm run format:check.

**Acceptance criteria:**
- [ ] All files pass check
- [ ] CI stays green

#### [#66 — Add WASM size report step in CI contract job](https://github.com/soroban-relay-labs/soroban-timelock/issues/66)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** CI builds soroban_timelock.wasm without logging byte size.

**What to do:** Print compiled WASM size in .github/workflows/ci.yml.

**Acceptance criteria:**
- [ ] Size logged on PRs
- [ ] CI stays green

#### [#67 — Document all TimelockContract Error codes (#1-#10) in docs/modules/timelock-contract.md](https://github.com/soroban-relay-labs/soroban-timelock/issues/67)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** Module page lists methods but not Error variants.

**What to do:** Add table of Error #1-#10 matching contracts/timelock/src/lib.rs.

**Acceptance criteria:**
- [ ] All 10 variants match source
- [ ] docs:check passes

#### [#68 — Add audit checklist in SECURITY.md for protocol teams](https://github.com/soroban-relay-labs/soroban-timelock/issues/68)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** SECURITY.md only notes pre-audit status.

**What to do:** Add pre-Mainnet deployment checklist in SECURITY.md.

**Acceptance criteria:**
- [ ] Covers threshold, min_delay, owner keys, WASM hash
- [ ] docs:check passes

#### [#69 — Add Node version >= 20 guard in scripts/setup.mjs](https://github.com/soroban-relay-labs/soroban-timelock/issues/69)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** scripts/setup.mjs does not verify Node major version.

**What to do:** Check process.versions.node >= 20 with clear error message.

**Acceptance criteria:**
- [ ] Exits 1 on Node < 20
- [ ] Works on Node 20/22

### Effort: `medium` (4)

#### [#70 — Add Mermaid state diagram of ProposalStatus lifecycle in docs/architecture.md](https://github.com/soroban-relay-labs/soroban-timelock/issues/70)

**Labels:** `enhancement`, `module:docs-dx`, `medium`, `Stellar Wave`

**Problem:** docs/architecture.md only has a basic flowchart.

**What to do:** Add stateDiagram-v2 covering Pending -> Executed / Cancelled.

**Acceptance criteria:**
- [ ] Matches lib.rs transitions
- [ ] docs:check passes

#### [#71 — Add reproducible WASM build guide (Docker / pinned rust-toolchain.toml)](https://github.com/soroban-relay-labs/soroban-timelock/issues/71)

**Labels:** `enhancement`, `module:docs-dx`, `medium`, `Stellar Wave`

**Problem:** No rust-toolchain.toml pins the Rust channel.

**What to do:** Add rust-toolchain.toml and docs/reproducible-builds.md.

**Acceptance criteria:**
- [ ] Documents deterministic hash verification
- [ ] Linked from docs/README.md

#### [#72 — Add upgrade runbook example combining propose + verify + execute](https://github.com/soroban-relay-labs/soroban-timelock/issues/72)

**Labels:** `enhancement`, `module:docs-dx`, `medium`, `Stellar Wave`

**Problem:** No end-to-end upgrade tutorial exists.

**What to do:** Create docs/upgrade-runbook.md referencing real CLI commands.

**Acceptance criteria:**
- [ ] Uses real soroban-timelock flags
- [ ] docs:check passes

#### [#73 — Add TypeScript coverage reporting script](https://github.com/soroban-relay-labs/soroban-timelock/issues/73)

**Labels:** `enhancement`, `module:docs-dx`, `medium`, `Stellar Wave`

**Problem:** No coverage report runs for src/ tests.

**What to do:** Add npm run test:coverage using node --test --experimental-test-coverage.

**Acceptance criteria:**
- [ ] Outputs coverage summary
- [ ] Documented in CONTRIBUTING.md

### Effort: `high` (2)

#### [#74 — Add release workflow publishing WASM artifact, SHA256SUMS, and npm tarball](https://github.com/soroban-relay-labs/soroban-timelock/issues/74)

**Labels:** `enhancement`, `module:docs-dx`, `high`, `Stellar Wave`

**Problem:** No release.yml exists for tagged releases.

**What to do:** Add .github/workflows/release.yml triggered on v*.*.* tags.

**Acceptance criteria:**
- [ ] Builds WASM + SHA256SUMS.txt + npm pack check
- [ ] Drafts GitHub Release

#### [#75 — Add static docs site build and GitHub Pages deployment](https://github.com/soroban-relay-labs/soroban-timelock/issues/75)

**Labels:** `enhancement`, `module:docs-dx`, `high`, `Stellar Wave`

**Problem:** docs/ is plain Markdown only.

**What to do:** Build static docs site and deploy on main in docs.yml.

**Acceptance criteria:**
- [ ] CI verifies site build
- [ ] All module pages reachable
