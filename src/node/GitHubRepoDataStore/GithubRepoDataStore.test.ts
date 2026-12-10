import { afterEach, describe, expect, it, vi } from "vitest";
import { GithubRepoDataStore } from "./GithubRepoDataStore.ts";

const baseOptions = {
    userName: "mark",
    repoName: "content",
    basePath: "",
    filename: "cv.json",
    apiKey: "secret",
};

afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
});

describe("GithubRepoDataStore", () => {
    it("rejects an incomplete configuration", () => {
        // Arrange / Act / Assert
        expect(
            () => new GithubRepoDataStore({ ...baseOptions, apiKey: "" }),
        ).toThrow("Invalid Arguments");
    });

    it.each(["userName", "repoName", "filename", "apiKey"] as const)(
        "rejects a configuration with a blank %s",
        (field) => {
            // Arrange / Act / Assert
            expect(
                () =>
                    new GithubRepoDataStore({
                        ...baseOptions,
                        [field]: "",
                    }),
            ).toThrow("Invalid Arguments");
        },
    );

    it("builds the request template from the repository and file", () => {
        // Arrange / Act
        const store = new GithubRepoDataStore(baseOptions);

        // Assert
        expect(store.instanceTemplate).toBe(
            "https://api.github.com/repos/mark/content/contents/cv.json?ref=%BRANCH%",
        );
        expect(store.apiKey).toBe("secret");
    });

    it("prefixes a configured directory with a trailing slash", () => {
        // Arrange / Act
        const store = new GithubRepoDataStore({
            ...baseOptions,
            basePath: "cvs",
        });

        // Assert
        expect(store.instanceTemplate).toContain("/contents/cvs/cv.json");
    });

    it("normalises an empty directory to no prefix", () => {
        // Arrange
        const store = new GithubRepoDataStore(baseOptions);

        // Act / Assert
        expect(store.getBasePath("")).toBe("");
    });

    it("decodes the record and substitutes the branch placeholder", async () => {
        // Arrange
        const record = { branch: "%BRANCH_NAME%", name: "Ada" };
        const fetchMock = vi.fn(async () =>
            Response.json({
                content: btoa(JSON.stringify(record)),
            }),
        );
        vi.stubGlobal("fetch", fetchMock);
        const store = new GithubRepoDataStore(baseOptions);

        // Act
        const result = await store.getByID("ada");

        // Assert
        expect(fetchMock).toHaveBeenCalledWith(
            "https://api.github.com/repos/mark/content/contents/cv.json?ref=ada",
            expect.objectContaining({
                headers: expect.objectContaining({
                    Authorization: "Bearer secret",
                }),
            }),
        );
        expect(result).toEqual({ branch: "ada", name: "Ada" });
    });

    it("returns undefined when the repository has no content", async () => {
        // Arrange
        vi.stubGlobal(
            "fetch",
            vi.fn(async () => Response.json({})),
        );
        const store = new GithubRepoDataStore(baseOptions);

        // Act
        const result = await store.getByID("ada");

        // Assert
        expect(result).toBeUndefined();
    });

    it("returns undefined when the content cannot be decoded", async () => {
        // Arrange
        vi.stubGlobal(
            "fetch",
            vi.fn(async () => Response.json({ content: "!!!" })),
        );
        const store = new GithubRepoDataStore(baseOptions);

        // Act
        const result = await store.getByID("ada");

        // Assert
        expect(result).toBeUndefined();
    });

    it("builds a store from the GitHub environment", () => {
        // Arrange
        vi.stubEnv("GITHUB_USERNAME", "mark");
        vi.stubEnv("GITHUB_REPO", "content");
        vi.stubEnv("GITHUB_REPO_DIRECTORY", "cvs");
        vi.stubEnv("GITHUB_REPO_FILENAME", "cv.json");
        vi.stubEnv("GITHUB_API_KEY", "secret");

        // Act
        const store = GithubRepoDataStore.createFromEnvironment();

        // Assert
        expect(store.instanceTemplate).toContain("/contents/cvs/cv.json");
        expect(store.apiKey).toBe("secret");
    });

    it("falls back to empty strings when the environment is unset", () => {
        // Arrange
        vi.stubEnv("GITHUB_USERNAME", undefined);
        vi.stubEnv("GITHUB_REPO", undefined);
        vi.stubEnv("GITHUB_REPO_DIRECTORY", undefined);
        vi.stubEnv("GITHUB_REPO_FILENAME", undefined);
        vi.stubEnv("GITHUB_API_KEY", undefined);

        // Act / Assert
        expect(() => GithubRepoDataStore.createFromEnvironment()).toThrow(
            "Invalid Arguments",
        );
    });
});
