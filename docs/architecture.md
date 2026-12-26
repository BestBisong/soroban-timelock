# Architecture

```mermaid
flowchart LR
  Owners["Multisig Owners"] --> Contract["TimelockContract (contracts/timelock)"]
  SDK["TypeScript SDK (src/sdk, src/auth)"] --> Contract
  CLI["CLI (src/cli)"] --> SDK
```
