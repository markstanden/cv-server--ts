// tools/mutation/stryker-config.mjs — pure StrykerJS config values and helpers
// shared by the Stryker config and the gate-run config check. Import-safe in a
// checkout without `.git`: no git command runs at module load.

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const DEFAULT_CONCURRENCY = 4;

export const scope = JSON.parse(
    readFileSync(resolve(import.meta.dirname, "scope.json"), "utf8"),
);

export const baseConfig = {
    testRunner: "vitest",
    vitest: { configFile: "vitest.unit.config.ts" },
    mutate: scope.mutate,
    coverageAnalysis: "perTest",
    reporters: ["json", "clear-text"],
    // Audit-comparability pins: a mutant timeout is
    // timeoutFactor * dry-run net time + timeoutMS, so changing either makes
    // two runs incomparable. Pin them per campaign; 10,000 ms matches the
    // 2026-12-13 estate default.
    timeoutMS: 10000,
    timeoutFactor: 0.1,
    // The Vitest dry run is sequential over every selected test; a wide suite
    // on a loaded host can exceed the 5-minute default.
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

function invalidConcurrency(raw) {
    return new TypeError(
        `MUTATION_CONCURRENCY must be a positive integer; got: ${raw}`,
    );
}

/**
 * Parse MUTATION_CONCURRENCY: unset or empty uses the portable default,
 * otherwise a positive safe integer.
 *
 * @param raw Raw environment value.
 * @returns The worker count.
 */
export function parseConcurrency(raw) {
    if (raw === undefined || raw === "") {
        return DEFAULT_CONCURRENCY;
    }
    if (!/^[1-9]\d*$/u.test(raw)) {
        throw invalidConcurrency(raw);
    }
    const concurrency = Number(raw);
    if (!Number.isSafeInteger(concurrency)) {
        throw invalidConcurrency(raw);
    }
    return concurrency;
}
