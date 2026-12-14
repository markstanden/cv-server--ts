import { cpus } from "node:os";

/**
 * StrykerJS config for the cv-server mutation audit.
 *
 * Run from the repository root (the npm scripts do this) so the relative globs
 * and report paths resolve as written. `tools/mutation/` is an isolated tool
 * package: it is not application code, not gate config and not part of the
 * root package's dependency graph.
 *
 * The runner is Vitest, matching the repo's own suite. `vitest.unit.config.ts`
 * is the same selection the repo's unit run uses: the GitHub integration test
 * stays out (it needs the network and `netlify dev`).
 */

/**
 * The audit's Stryker options: scope, coverage, timeouts and artefact paths.
 *
 * @type {import("@stryker-mutator/api/core").PartialStrykerOptions}
 */
export default {
    testRunner: "vitest",
    vitest: { configFile: "vitest.unit.config.ts" },
    // Application TypeScript, so a new module is in scope by default. Test
    // files and type-only declarations carry no runtime logic. The tailwind
    // stylesheet helper is included: its test is in-process.
    mutate: [
        "src/**/*.ts",
        "src/**/*.tsx",
        "netlify/**/*.ts",
        "!**/*.test.ts",
        "!**/*.test.tsx",
        "!**/*.d.ts",
        "!**/*.integration.test.ts",
        // Presentation markup and authored content tables: covered by the
        // 100% coverage floor and landmark rendering tests rather than scored
        // as branch logic by the mutation audit.
        "!src/frontend/sections/**",
    ],
    coverageAnalysis: "perTest",
    reporters: ["json", "clear-text"],
    concurrency: Math.max(1, cpus().length - 2),
    // Audit-comparability pins: a mutant timeout is
    // timeoutFactor * dry-run net time + timeoutMS, so changing either makes
    // two runs incomparable. Pin them per campaign; 10,000 ms matches the
    // 2026-12-13 estate default.
    timeoutMS: 10000,
    timeoutFactor: 0.1,
    dryRunTimeoutMinutes: 20,
    thresholds: { high: 100, low: 0, break: null },
    incremental: false,
    incrementalFile: ".mutation-testing/incremental.json",
    jsonReporter: { fileName: ".mutation-testing/report.json" },
    // Stryker deletes tempDirName wholesale on success, so the sandbox is a
    // subdirectory; putting it at `.mutation-testing/` would take the reports
    // with it.
    tempDirName: ".mutation-testing/sandbox",
    ignorePatterns: [
        ".mutation-testing/**",
        "coverage/**",
        "dist/**",
        ".git/**",
        "**/node_modules/**",
    ],
};
