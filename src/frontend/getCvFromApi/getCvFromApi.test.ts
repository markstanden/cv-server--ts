import { afterEach, describe, expect, it, vi } from "vitest";
import { getCvFromApi } from "./getCvFromApi.ts";

afterEach(() => {
    vi.unstubAllGlobals();
});

describe("getCvFromApi", () => {
    it("requests the identified CV from the site API", async () => {
        // Arrange
        const fetchMock = vi.fn(async () =>
            Response.json({ user: { name: "Ada" } }),
        );
        vi.stubGlobal("fetch", fetchMock);

        // Act
        const cv = await getCvFromApi("ada");

        // Assert
        expect(fetchMock).toHaveBeenCalledWith("/api/v1/ada");
        expect(cv).toEqual({ user: { name: "Ada" } });
    });

    it("requests the default CV when no id is supplied", async () => {
        // Arrange
        const fetchMock = vi.fn(async () => Response.json({}));
        vi.stubGlobal("fetch", fetchMock);

        // Act
        await getCvFromApi();

        // Assert
        expect(fetchMock).toHaveBeenCalledWith("/api/v1/undefined");
    });
});
