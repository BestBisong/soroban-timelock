# Contributing to soroban-timelock

## Module Ownership Map

| Module | Label | Owned Paths |
|---|---|---|
| **1 — Timelock Contract** | `module:timelock-contract` | `contracts/timelock/**`, `Cargo.toml` |
| **2 — Multisig Auth Logic** | `module:multisig-auth` | `src/auth/**` |
| **3 — TypeScript SDK** | `module:ts-sdk` | `src/sdk/**`, `src/index.ts` |
| **4 — Verification CLI** | `module:cli` | `src/cli/**` |
| **5 — Docs & DX** | `module:docs-dx` | `docs/**`, `scripts/**`, `.github/**`, `.devcontainer/**` |

## Local Setup & Tests

```bash
git clone https://github.com/soroban-relay-labs/soroban-timelock.git
cd soroban-timelock
npm run setup
npm test
npm run lint
npm run docs:check
npm run contract:format
npm run contract:test
```

## Claiming an Issue & PR Rules

1. Browse [ISSUES.md](ISSUES.md) or [GitHub Issues](https://github.com/soroban-relay-labs/soroban-timelock/issues).
2. **Comment on the issue to claim it and wait for assignment** before opening a PR.
3. Check for **overlapping issues** noted in `ISSUES.md` before branching.
4. **One issue per PR.** Reference `Closes #N` in the PR body.
5. Add unit tests for every behavior change or bug fix.
6. Update `docs/` and `[Unreleased]` in [CHANGELOG.md](CHANGELOG.md) when user-facing behavior changes.
7. Never commit `.vscode/tasks.json` or install-time npm scripts (see [SECURITY.md](SECURITY.md)).

## License

Contributions are licensed under [Apache-2.0](LICENSE).
