# Configuration

`TimelockContract::init(owners, threshold, min_delay)` configures multisig quorum and delay rules:
- `owners`: non-empty `Vec<Address>` of unique owner accounts
- `threshold`: `1 <= threshold <= owners.len()`
- `min_delay`: `0..=2_592_000` seconds (30 days maximum)
