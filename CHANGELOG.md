# Changelog

All notable changes to `soroban-timelock` are documented in this file.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · Versioning: [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `dedupeOwners` helper that removes duplicate owner addresses and keeps their order. ([#17](https://github.com/soroban-relay-labs/soroban-timelock/issues/17))
- Testnet deployment walkthrough in `docs/testnet-deploy.md`. ([#62](https://github.com/soroban-relay-labs/soroban-timelock/issues/62))
- Initial `TimelockContract` (`init`, `propose`, `approve`, `cancel`, `execute`, `get_proposal`, `get_config`) with Rust unit tests.
- TypeScript SDK (`validateOwners`, `computeApprovalQuorum`, `checkDelayWindow`, `computeWasmHash`, `verifyWasmHash`, `buildTimelockProposalArgs`) and verification CLI.
- Five-module structure, `docs/`, governance templates, CI, docs check, security/CodeQL, Dependabot, malware guard, and auto-labeler workflows.

### Changed
- `hash` and `verify` reject files without the WASM magic header unless `--allow-any` is passed. ([#48](https://github.com/soroban-relay-labs/soroban-timelock/issues/48))

## [0.1.0] - 2026-12-26

### Added
- Initial public release scaffold.
