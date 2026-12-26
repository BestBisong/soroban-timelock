# Installation

Requires **Node.js 20+**, and **Rust** with `wasm32-unknown-unknown` to build/test `contracts/timelock`.

```bash
git clone https://github.com/soroban-relay-labs/soroban-timelock.git
cd soroban-timelock
npm run setup
npm test
npm run contract:test
```

On Windows, install Visual Studio Build Tools (*Desktop development with C++*) so Cargo has `link.exe`.
