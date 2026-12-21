// Why use test-discovery-parity here: the mutation audit tooling tests are a
// deliberately separate tool suite, run by `npm --prefix tools/mutation test`
// and the declared mutation-config check; the product suite never loads them.

import assert from "node:assert/strict";
import { test } from "node:test";

import { parseConcurrency } from "./stryker-config.mjs";

// Why not use property here: fixed parser boundaries pin the regex and
// safe-integer branches; generated digits mostly repeat the same success path.
const CONCURRENCY_CASES = [
    [undefined, 4],
    ["", 4],
    ["1", 1],
    ["16", 16],
    [String(Number.MAX_SAFE_INTEGER), Number.MAX_SAFE_INTEGER],
];

for (const [raw, expected] of CONCURRENCY_CASES) {
    test(`parseConcurrency returns ${expected} for ${JSON.stringify(raw)}`, () => {
        // Act
        const concurrency = parseConcurrency(raw);

        // Assert
        assert.equal(concurrency, expected);
    });
}

const INVALID_CONCURRENCY = [
    "0",
    "-1",
    "abc",
    "1.5",
    " ",
    " 16",
    "16 ",
    "9007199254740992",
];

for (const raw of INVALID_CONCURRENCY) {
    test(`parseConcurrency rejects ${JSON.stringify(raw)}`, () => {
        // Act & Assert
        assert.throws(() => parseConcurrency(raw), {
            name: "TypeError",
            message: `MUTATION_CONCURRENCY must be a positive integer; got: ${raw}`,
        });
    });
}
