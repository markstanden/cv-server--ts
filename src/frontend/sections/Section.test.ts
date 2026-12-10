// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import { Section } from "./Section.ts";

describe("Section", () => {
    it("renders an empty section element", () => {
        // Arrange
        const section = Section.create();

        // Act
        const rendered = section.render();

        // Assert
        expect(rendered.tagName).toBe("SECTION");
        expect(rendered.innerHTML).toBe("");
        expect(rendered.className).toBe("m-0");
    });

    it("fills the element with the supplied markup", () => {
        // Arrange / Act
        const rendered = Section.createSection("<p>hello</p>");

        // Assert
        expect(rendered.innerHTML).toBe("<p>hello</p>");
    });

    it("creates the requested element name", () => {
        // Arrange / Act
        const rendered = Section.createSection("<p>hello</p>", "header");

        // Assert
        expect(rendered.tagName).toBe("HEADER");
    });

    it("creates an empty element when no content is supplied", () => {
        // Arrange / Act
        const rendered = Section.createSection();

        // Assert
        expect(rendered.innerHTML).toBe("");
    });
});
