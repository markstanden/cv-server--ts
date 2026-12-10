// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from "vitest";

const renderPage =
    vi.fn<(app: Element | null, key?: string) => Promise<void>>();

vi.mock("./frontend/renderPage/renderPage.ts", () => ({ renderPage }));

beforeEach(() => {
    document.body.innerHTML = '<div id="app"></div>';
    renderPage.mockReset();
    vi.resetModules();
});

async function loadMain() {
    await import("./main.ts");
    dispatchEvent(new Event("DOMContentLoaded"));
}

describe("main", () => {
    it("renders the page for the first path segment", async () => {
        // Arrange
        renderPage.mockResolvedValue(undefined);

        // Act
        await loadMain();

        // Assert
        await vi.waitFor(() => {
            expect(renderPage).toHaveBeenCalledOnce();
        });
        expect(renderPage.mock.calls[0]?.[0]).toBe(
            document.getElementById("app"),
        );
    });

    it("shows the loader and removes it once the page loads", async () => {
        // Arrange
        renderPage.mockImplementation(async () => {
            const loader = document.getElementById("page-loader");
            expect(loader).not.toBeNull();
            expect(loader?.getAttribute("aria-busy")).toBe("true");
        });

        // Act
        await loadMain();

        // Assert
        await vi.waitFor(() => {
            expect(document.getElementById("page-loader")).toBeNull();
        });
    });

    it("keeps an error panel when rendering fails", async () => {
        // Arrange
        renderPage.mockRejectedValue(new Error("boom"));

        // Act
        await loadMain();

        // Assert
        await vi.waitFor(() => {
            expect(
                document.getElementById("page-loader")?.textContent,
            ).toContain("Sorry, we couldn't load the page.");
        });
    });
});
