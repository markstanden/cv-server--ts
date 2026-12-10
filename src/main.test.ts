// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from "vitest";

const renderPage =
    vi.fn<(app: Element | null, key?: string) => Promise<void>>();

vi.mock("./frontend/renderPage/renderPage.ts", () => ({ renderPage }));

document.body.innerHTML = '<div id="app"></div>';
await import("./main.ts");
const app = document.getElementById("app");

beforeEach(() => {
    app?.replaceChildren();
    history.pushState({}, "", "/");
    renderPage.mockReset();
});

async function dispatchPageLoad() {
    dispatchEvent(new Event("DOMContentLoaded"));
}

describe("main", () => {
    it("renders the page for the first path segment", async () => {
        // Arrange
        renderPage.mockResolvedValue(undefined);
        history.pushState({}, "", "/blog/post");

        // Act
        await dispatchPageLoad();

        // Assert
        await vi.waitFor(() => {
            expect(renderPage).toHaveBeenCalledOnce();
        });
        expect(renderPage.mock.calls[0]?.[0]).toBe(app);
        expect(renderPage.mock.calls[0]?.[1]).toBe("blog");
    });

    it("shows the loader and removes it once the page loads", async () => {
        // Arrange
        renderPage.mockImplementation(async () => {
            const loader = document.getElementById("page-loader");
            expect(loader).not.toBeNull();
            expect(loader?.getAttribute("aria-busy")).toBe("true");
        });

        // Act
        await dispatchPageLoad();

        // Assert
        await vi.waitFor(() => {
            expect(document.getElementById("page-loader")).toBeNull();
        });
    });

    it("keeps an error panel when rendering fails", async () => {
        // Arrange
        renderPage.mockRejectedValue(new Error("boom"));

        // Act
        await dispatchPageLoad();

        // Assert
        await vi.waitFor(() => {
            expect(
                document.getElementById("page-loader")?.textContent,
            ).toContain("Sorry, we couldn't load the page.");
        });
    });
});
