// tools/mutation/stryker.config.mjs — the application audit's Stryker config.
//
// Consumer-owned: binds this checkout's scope, pins and artefact paths for the
// shared mutation-harness engine. `tools/mutation/` is an isolated tool
// package: it is not application code, not gate config and not part of the
// root package's dependency graph.
//
// The audit is on demand and audit-only: `.defined.json` carries no mutation
// score, and no mutation suite runs in the gate. Scope and exclusions live in
// `scope.json`; pure values and helpers live in `stryker-config.mjs`.
//
// The runner is Vitest, matching the repo's own suite. `vitest.unit.config.ts`
// is the same selection the repo's unit run uses: the GitHub integration test
// stays out (it needs the network and `netlify dev`).

import { baseConfig, parseConcurrency } from "./stryker-config.mjs";

export default {
    ...baseConfig,
    concurrency: parseConcurrency(process.env.MUTATION_CONCURRENCY),
};
