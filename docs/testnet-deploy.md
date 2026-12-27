# Deploying to Stellar Testnet

This walkthrough deploys `TimelockContract` to Testnet and takes one proposal through `init`, `propose`, `approve` and `execute`, with two owners and a threshold of 2.

> `TimelockContract` is pre-audit. Use it on Testnet only.

You need [Rust](https://rustup.rs), [`stellar-cli`](https://developers.stellar.org/docs/tools/cli/install-cli), and Node.js 20+ for the hash check. The commands use a POSIX shell (on Windows, Git Bash or WSL). Run them from the repository root, in one terminal, so the variables stay set.

## 1. Create two funded owners

```bash
stellar keys generate alice --network testnet --fund
stellar keys generate bob --network testnet --fund
ALICE=$(stellar keys address alice)
BOB=$(stellar keys address bob)
```

## 2. Build the contract

```bash
rustup target add wasm32v1-none
cargo build --locked -p soroban-timelock --target wasm32v1-none --release
WASM=target/wasm32v1-none/release/soroban_timelock.wasm
```

Record the hash of what you are about to deploy:

```bash
npm ci && npm run build
node dist/cli/index.js hash "$WASM"
```

## 3. Deploy

```bash
CONTRACT_ID=$(stellar contract deploy --wasm "$WASM" --source alice --network testnet)
echo "$CONTRACT_ID"
```

## 4. Initialize

`min_delay` is in seconds. Five minutes keeps the walkthrough short; real deployments should use a much longer delay (up to 30 days).

```bash
stellar contract invoke --id "$CONTRACT_ID" --source alice --network testnet -- \
  init --owners "[\"$ALICE\",\"$BOB\"]" --threshold 2 --min_delay 300
```

`init` works once and doesn't check who calls it, so run it right after deploying and confirm the result:

```bash
stellar contract invoke --id "$CONTRACT_ID" --source alice --network testnet -- get_config
```

## 5. Propose

`eta` is the Unix time from which the proposal may execute. It must be at least `min_delay` after the current ledger time, so this adds a minute of slack. `target` is the contract the proposal is about; the example uses the timelock itself.

```bash
ETA=$(( $(date +%s) + 360 ))
stellar contract invoke --id "$CONTRACT_ID" --source alice --network testnet -- \
  propose --proposer "$ALICE" --target "$CONTRACT_ID" --function_name upgrade --eta "$ETA"
```

The command prints the proposal ID, `0` for the first one. Proposing counts as Alice's approval. To tie the proposal to an upgrade, also pass `--wasm_hash <sha256-hex>` with the output of the `hash` command.

## 6. Approve

Bob's approval reaches the threshold of 2 and prints the new approval count:

```bash
stellar contract invoke --id "$CONTRACT_ID" --source bob --network testnet -- \
  approve --owner "$BOB" --proposal_id 0
```

Any owner can call `cancel --owner <address> --proposal_id 0` instead while the proposal is pending.

## 7. Wait, then execute

See how long is left:

```bash
node dist/cli/index.js check-delay --created $(( ETA - 360 )) --eta "$ETA" --min-delay 300
```

Once it reports `"ready": true`:

```bash
stellar contract invoke --id "$CONTRACT_ID" --source alice --network testnet -- \
  execute --executor "$ALICE" --proposal_id 0
```

It prints the proposal with status `Executed`. `execute` only records that the proposal passed quorum and delay: it doesn't call `function_name` on `target`, so that call is a separate step.

Read the proposal back at any time:

```bash
stellar contract invoke --id "$CONTRACT_ID" --source alice --network testnet -- \
  get_proposal --proposal_id 0
```

## Common errors

| Error | Meaning |
|---|---|
| `#1 AlreadyInitialized` | `init` has already run on this contract |
| `#4 InvalidDelay` | `eta` is earlier than ledger time plus `min_delay`, or `min_delay` is over 30 days |
| `#5 NotOwner` | The proposer or approver isn't in `owners` |
| `#6 ProposalNotFound` | No proposal has that ID |
| `#7 AlreadyApproved` | That owner already approved; the proposer's approval is automatic |
| `#9 QuorumNotMet` | Fewer approvals than `threshold` |
| `#10 DelayNotElapsed` | The ledger time hasn't reached `eta` |

See [Troubleshooting](troubleshooting.md) and [Configuration](configuration.md) for more.
