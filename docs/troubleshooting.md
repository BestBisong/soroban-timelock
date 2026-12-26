# Troubleshooting

- **`QuorumNotMet` (#9)**: Ensure at least `threshold` distinct owners have approved the proposal.
- **`DelayNotElapsed` (#10)**: Wait until `ledger.timestamp() >= proposal.eta`.
- **Windows `linker 'link.exe' not found`**: Install Visual Studio Build Tools with *Desktop development with C++*.
