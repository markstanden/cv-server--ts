import { describe, expect, it } from "vitest";
import { GithubRepoDataStore } from "./GithubRepoDataStore.ts";
import { CV } from "../../types/CV/CV.ts";

function makeGithubDataStoreFromEnvironment<TYPE>() {
    return new GithubRepoDataStore<TYPE>({
        userName: process.env["GITHUB_USERNAME"] ?? "",
        repoName: process.env["GITHUB_REPO"] ?? "",
        basePath: process.env["GITHUB_REPO_DIRECTORY"] ?? "",
        filename: process.env["GITHUB_REPO_FILENAME"] ?? "",
        apiKey: process.env["GITHUB_API_KEY"] ?? "",
    });
}

function getTargetBranchFromEnvironment() {
    return process.env["GITHUB_TEST_BRANCH"] ?? "";
}

describe.concurrent("GithubRepoDataStore", async () => {
    describe.concurrent(
        "with a correct branch name fetches test data",
        async () => {
            it.concurrent("should fetch CV data", async ({ expect }) => {
                // Arrange
                const githubDataStore =
                    makeGithubDataStoreFromEnvironment<CV>();
                const id = getTargetBranchFromEnvironment();

                // Act
                const result = await githubDataStore.getByID(id);

                // Assert
                expect(result).toMatchObject({
                    coverLetter: {},
                    user: {},
                    experienceSection: {},
                    sections: {},
                });
            });
        },
    );

    describe.concurrent(
        "check required environment variables are available",
        async () => {
            // Why use ambient-environment here: this preflight test asserts
            // the caller-supplied integration configuration is present; the
            // suite is run through netlify dev:exec, which injects these
            // variables from the environment before the test starts.
            // Why not use property here: the rows are the documented required integration variables.
            it.each([
                "GITHUB_USERNAME",
                "GITHUB_REPO",
                "GITHUB_API_KEY",
                "GITHUB_REPO_DIRECTORY",
                "GITHUB_REPO_FILENAME",
                "GITHUB_TEST_BRANCH",
            ])(
                "environment variable %s should be available",
                async (envKey) => {
                    // Act
                    const result = process.env[envKey];

                    // Assert
                    expect(result).toBeTruthy();
                },
            );
        },
    );
});
