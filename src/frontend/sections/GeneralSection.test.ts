// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import type { General } from "../../types/CV/CV.ts";
import { GeneralSection } from "./GeneralSection.ts";

const general: General = {
    title: "Education",
    items: [
        {
            title: "BSc Computer Science",
            link: "https://example.com/course",
            dates: "2008 - 2011",
            content: ["First class"],
        },
        {
            title: "A Levels",
            content: ["Maths", "Physics"],
        },
    ],
};

describe("GeneralSection", () => {
    it("renders the section heading", () => {
        // Arrange / Act
        const rendered = GeneralSection.create(general).render();

        // Assert
        expect(rendered.innerHTML).toContain(">Education</h2>");
    });

    it("renders one list item per entry", () => {
        // Arrange / Act
        const rendered = GeneralSection.create(general).render();

        // Assert
        expect(rendered.querySelectorAll("li")).toHaveLength(2);
    });

    it("links a titled entry when a link is supplied", () => {
        // Arrange / Act
        const rendered = GeneralSection.create(general).render();

        // Assert
        expect(rendered.innerHTML).toContain(
            '<a href="https://example.com/course">BSc Computer Science</a>',
        );
    });

    it("renders an unlinked title when no link is supplied", () => {
        // Arrange / Act
        const rendered = GeneralSection.create(general).render();

        // Assert
        expect(rendered.innerHTML).toContain("A Levels");
        expect(rendered.innerHTML).not.toContain('<a href="">A Levels</a>');
    });

    it("renders a dates column only for entries with dates", () => {
        // Arrange / Act
        const rendered = GeneralSection.create(general).render();

        // Assert
        const items = rendered.querySelectorAll("li");
        expect(items[0]?.innerHTML).toContain("2008 - 2011");
        expect(items[1]?.innerHTML).not.toContain("2008 - 2011");
    });

    it("renders every content point", () => {
        // Arrange / Act
        const rendered = GeneralSection.create(general).render();

        // Assert
        const points = [...rendered.querySelectorAll("span")].map((point) =>
            point.textContent?.trim(),
        );
        expect(points).toEqual(["First class", "Maths", "Physics"]);
    });
});
