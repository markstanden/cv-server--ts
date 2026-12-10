// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CV } from "../../types/CV/CV.ts";

const getCvFromApi = vi.fn<(id?: string) => Promise<CV>>();

vi.mock("../getCvFromApi/getCvFromApi.ts", () => ({ getCvFromApi }));

const { renderPage } = await import("./renderPage.ts");

const cv: CV = {
    user: {
        name: "Ada Lovelace",
        location: { city: "London", country: "UK" },
        contact: { phone: "+44 20 0000 0000", email: "ada@example.com" },
        links: [],
    },
    coverLetter: {
        greeting: "Dear reader",
        text: ["Hello"],
        signOff: "Kind regards",
    },
    experienceSection: {
        title: "Experience",
        items: [
            {
                title: "Engineer",
                business: {
                    title: "Example Ltd",
                    link: "",
                    location: { city: "Leeds", country: "UK" },
                    department: "Engineering",
                },
                dates: "2020 - 2024",
                content: ["Built it"],
            },
        ],
    },
    sections: [
        {
            title: "Education",
            items: [{ title: "BSc", content: ["First class"] }],
        },
    ],
};

beforeEach(() => {
    document.body.innerHTML = '<div id="app"></div>';
    getCvFromApi.mockReset();
});

describe("renderPage", () => {
    it("throws when the root element is missing", async () => {
        // Arrange / Act / Assert
        await expect(renderPage(null, "ada")).rejects.toThrow(
            "renderPage: missing root app element",
        );
    });

    it("throws when the page key is missing", async () => {
        // Arrange
        const app = document.getElementById("app");

        // Act / Assert
        await expect(renderPage(app, undefined)).rejects.toThrow(
            "renderPage: missing page key",
        );
    });

    it("throws when the page key is blank", async () => {
        // Arrange
        const app = document.getElementById("app");

        // Act / Assert
        await expect(renderPage(app, "   ")).rejects.toThrow(
            "renderPage: missing page key",
        );
    });

    it("throws when the API returns no data", async () => {
        // Arrange
        const app = document.getElementById("app");
        getCvFromApi.mockResolvedValue(undefined as unknown as CV);

        // Act / Assert
        await expect(renderPage(app, "ada")).rejects.toThrow(
            "renderPage: API returned no data",
        );
    });

    it("throws when the sections payload is not an array", async () => {
        // Arrange
        const app = document.getElementById("app");
        getCvFromApi.mockResolvedValue({
            ...cv,
            sections: "nope",
        } as unknown as CV);

        // Act / Assert
        await expect(renderPage(app, "ada")).rejects.toThrow(
            "renderPage: sections is not an array",
        );
    });

    it("renders every section into the app root", async () => {
        // Arrange
        const app = document.getElementById("app");
        getCvFromApi.mockResolvedValue(cv);

        // Act
        await renderPage(app, "ada");

        // Assert
        expect(getCvFromApi).toHaveBeenCalledWith("ada");
        expect(app?.className).toBe("mx-4 max-w-5xl");
        expect(app?.querySelectorAll("header")).toHaveLength(1);
        expect(app?.querySelectorAll("section").length).toBeGreaterThanOrEqual(
            3,
        );
        expect(app?.textContent).toContain("Ada Lovelace");
        expect(app?.textContent).toContain("Experience");
        expect(app?.textContent).toContain("Education");
    });
});
