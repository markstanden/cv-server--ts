# Mutation audit baseline

Generated from the Stryker JSON reports, fresh lcov and run log under `.mutation-testing/`
by the mutation-harness engine. Raw reports remain gitignored; compare
later audits against these counts.

## Script audit

- **Scope:** 9 source files, 159 mutants.
- **Test selection:** 14 test files.
- **Result:** 144 killed, 15 survived, 0 timeout, 0 no coverage, 0 errors.
- **Scores:** 90.57% total, 90.57% covered, 90.57% strict kills (timeouts excluded).
- **Dry-run net:** 186 ms (the timeout comparison input).
- **Not covering:** 1 — `src/constants.test.ts`.

| Module                                       | Mutants |  Killed | Survived | Timeout | No cov |      Score |    Covered | Survivor lines | Covered survivor lines |
| -------------------------------------------- | ------: | ------: | -------: | ------: | -----: | ---------: | ---------: | -------------: | ---------------------: |
| `netlify/functions`                          |      25 |      24 |        1 |       0 |      0 |     96.00% |     96.00% |              1 |                      1 |
| `getData/getData.ts`                         |      25 |      24 |        1 |       0 |      0 |     96.00% |     96.00% |              1 |                      1 |
| `src`                                        |      27 |      24 |        3 |       0 |      0 |     88.89% |     88.89% |              3 |                      3 |
| `constants.ts`                               |       3 |       3 |        0 |       0 |      0 |    100.00% |    100.00% |              0 |                      0 |
| `main.ts`                                    |      24 |      21 |        3 |       0 |      0 |     87.50% |     87.50% |              3 |                      3 |
| `src/frontend`                               |      33 |      32 |        1 |       0 |      0 |     96.97% |     96.97% |              1 |                      1 |
| `getCvFromApi/getCvFromApi.ts`               |       1 |       1 |        0 |       0 |      0 |    100.00% |    100.00% |              0 |                      0 |
| `renderPage/renderPage.ts`                   |      32 |      31 |        1 |       0 |      0 |     96.88% |     96.88% |              1 |                      1 |
| `src/lib`                                    |      16 |      16 |        0 |       0 |      0 |    100.00% |    100.00% |              0 |                      0 |
| `OnlyAlphas/OnlyAlphas.ts`                   |      13 |      13 |        0 |       0 |      0 |    100.00% |    100.00% |              0 |                      0 |
| `getFromApi/getFromApi.ts`                   |       3 |       3 |        0 |       0 |      0 |    100.00% |    100.00% |              0 |                      0 |
| `src/node`                                   |      56 |      46 |       10 |       0 |      0 |     82.14% |     82.14% |              9 |                      3 |
| `GitHubRepoDataStore/GithubRepoDataStore.ts` |      56 |      46 |       10 |       0 |      0 |     82.14% |     82.14% |              9 |                      3 |
| `src/tailwind`                               |       2 |       2 |        0 |       0 |      0 |    100.00% |    100.00% |              0 |                      0 |
| `tw/tw.ts`                                   |       2 |       2 |        0 |       0 |      0 |    100.00% |    100.00% |              0 |                      0 |
| **All**                                      | **159** | **144** |   **15** |   **0** |  **0** | **90.57%** | **90.57%** |          **—** |                  **—** |

Survivors are audit follow-up, not a gate failure; triage by survivor cluster
rather than relying on the aggregate score alone.
