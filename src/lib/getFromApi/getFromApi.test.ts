import { describe, expect, it } from "vitest";
import { getFromApiFactory } from "./getFromApi.ts";

function fakeFetcher() {
    let calledWith: string | undefined;
    return {
        fetch: async (path?: string) => {
            calledWith = path;
            return Response.json({ path: path });
        },
        calledWith: () => calledWith,
    };
}

describe.concurrent("getCV", async () => {
    describe.each([
        ["", undefined],
        [undefined, ""],
        [undefined, undefined],
        ["", ""],
        ["/path", "id"],
        ["/path", "id-id"],
        ["/path", "id_id"],
        ["/base-path", "path"],
        ["/base_path", "path"],
        ["/base-path", "id-id"],
        ["/base-path", "id_id"],
        ["/base_path", "id-id"],
        ["/base_path", "id_id"],
    ])("calls the fetcher with the path: %s/%s'", async (basePath, path) => {
        it.concurrent("fetcher called with correct path", async () => {
            // Arrange
            const mockFetcher = fakeFetcher();
            const getCV = await getFromApiFactory<object>(
                mockFetcher.fetch,
                basePath,
            );

            // Act
            await getCV(path);

            // Assert
            expect(mockFetcher.calledWith()).equals(`${basePath}/${path}`);
        });

        it.concurrent(
            "should return return pojo with expected result",
            async ({ expect }) => {
                // Arrange
                const getCV = await getFromApiFactory<{ path: string }>(
                    fakeFetcher().fetch,
                    basePath,
                );

                // Act
                const result = await getCV(path);

                // Assert
                expect(result).toMatchObject({ path: `${basePath}/${path}` });
            },
        );
    });
});
