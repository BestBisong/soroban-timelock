# Security Policy

## Pre-Audit Status

`TimelockContract` (`contracts/timelock/src/lib.rs`) is unaudited (`v0.1.0`). Do not deploy it to Mainnet with real value before an independent audit.

## Reporting a Vulnerability

Report security issues privately via [GitHub Private Vulnerability Reporting](https://github.com/soroban-relay-labs/soroban-timelock/security/advisories/new). Expect an initial response within **5 business days**.

## Supply-Chain Safety

- Every PR runs [malware-guard.yml](.github/workflows/malware-guard.yml) and [security.yml](.github/workflows/security.yml).
- PRs adding `.vscode/tasks.json`, auto-run settings, npm lifecycle hooks, external symlinks, or whitespace-hidden payloads fail CI and are closed.
