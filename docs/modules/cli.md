# Module 4: Verification CLI (`module:cli`)

Files: `src/cli/index.ts`, `src/cli/index.test.ts`.
Commands: `hash`, `verify`, `check-quorum`, `check-delay`.

`hash` and `verify` exit with code 2 when the file doesn't start with the WASM magic header (`\0asm`). Pass `--allow-any` to hash or verify any other file.
