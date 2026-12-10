import { describe, expect, it } from "vitest";
import { API_BASE_PATH } from "./constants.ts";

describe("API_BASE_PATH", () => {
    it("is the versioned API prefix shared by the client and redirect", () => {
        // Arrange / Act / Assert
        expect(API_BASE_PATH).toBe("/api/v1");
    });
});
