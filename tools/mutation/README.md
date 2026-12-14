# Mutation audit harness

StrykerJS lives here so the mutation audit never enters a product or gate
dependency graph. It is audit-only: `.defined.json` and the gate carry no
mutation entry, and nothing here runs in the normal test suite or CI.

## Install

```bash
npm ci
npm ci --prefix tools/mutation
```

`tools/mutation/package.json` is private, has its own lockfile and pins
`@stryker-mutator/core`, `@stryker-mutator/vitest-runner` and `typescript`
exactly. The local `typescript` exists only for Stryker's TS-config
preprocessor; the repo's typecheck uses the root compiler. The root compiler is
TypeScript 7, which breaks StrykerJS 10.1.1's preprocessor, so do not dedupe
this pin.

## Run

From the repo root (the npm scripts `cd` there for you):

```bash
# Fresh coverage first: the summary's covered-survivor column is only today's
# if lcov is today's.
npm --prefix tools/mutation run mutation:coverage

npm --prefix tools/mutation run mutation:dry    # prove the sandbox and test set
# Tee the full run: the summary reads the dry-run net time from this log.
npm --prefix tools/mutation run mutation 2>&1 | tee .mutation-testing/run.log
npm --prefix tools/mutation run mutation:summary

# After a later audit, diff the two survivor ledgers:
npm --prefix tools/mutation run mutation:compare -- \
  .mutation-testing/previous/survivors.csv .mutation-testing/summary/survivors.csv
```

The scripts use `cd ../..` because Stryker resolves relative globs from
`process.cwd()`; running the config from `tools/mutation/` would match nothing.

The audit tool's own tests run with:

```bash
npm --prefix tools/mutation test
```

## Scope

`stryker.config.mjs` mutates the application TypeScript:

- `src/**/*.ts` and `src/**/*.tsx`
- `netlify/**/*.ts`

Excluded from mutation:

| Pattern                    | Why                                                                 | Cost |
| -------------------------- | ------------------------------------------------------------------- | ---- |
| `**/*.test.ts{,x}`         | tests                                                               | none |
| `**/*.d.ts`                | type-only declarations, no runtime                                  | none |
| `**/*.integration.test.ts` | network + `netlify dev`, not in-process                             | none |
| `src/frontend/sections/**` | presentation markup/data tables, guarded by 100% coverage and tests | none |

The test runner is Vitest with `vitest.unit.config.ts`, the same selection as
`npm run vitest-unit-only`, so the GitHub integration test is out of the run.

## Interpreting the run

- Report `killed` and `timeout` separately. Stryker counts timeouts as killed;
  a rising score can hide falling raw kills when loop mutants time out. The
  summary prints **strict kills** (`killed / total`, timeouts excluded) beside
  the headline score, and records the dry-run **net time** when the run log is
  passed. Compare strict kills and net time, not the two-decimal percentage.
- `timeoutMS` and `timeoutFactor` are pinned in `stryker.config.mjs`: every
  mutant timeout is `timeoutFactor * netTime + timeoutMS + overhead`, so a
  change to either makes two runs incomparable. Pin them per campaign.
- The audit is read-only: mutants live in `.mutation-testing/sandbox/`, never in
  the checkout.

## Compare

`mutation-compare.mts` diffs two survivor ledgers by **file + mutator +
replacement** — never by line, because a refactor that moves a surviving mutant
has fixed nothing. It prints added/removed counts per module and writes
`compare.md` when given an output directory.

Artefacts (all gitignored) under `.mutation-testing/`:

- `report.json` — Stryker JSON
- `lcov.info` — coverage copy
- `summary/module-summary.md`, `summary/survivors.csv`
- `incremental.json`, `sandbox/`, and `run.log` if you tee the output

## Capacity

Check inodes, not just space, before a long run:

```bash
df -h . && df -i .
```

An inode-exhausted `/tmp` makes git fixtures fail as `No space left on device`
on `HEAD.lock`, a different test each time, which reads as flaky tests. Point
`TMPDIR` at a disk-backed path for the run:

```bash
TMPDIR=/var/tmp/mutation-audit npm --prefix tools/mutation run mutation
```
