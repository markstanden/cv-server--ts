// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import type { CoverLetter, UserData } from "../../types/CV/CV.ts";
import { CoverLetterSection } from "./CoverLetterSection.ts";

const coverLetter: CoverLetter = {
    greeting: "Dear reader",
    text: ["First paragraph", "Second paragraph"],
    signOff: "Kind regards",
};

const userData: UserData = {
    name: "Ada Lovelace",
    location: { city: "London", country: "UK" },
    contact: { phone: "+44 20 0000 0000", email: "ada@example.com" },
    links: [],
};

describe("CoverLetterSection", () => {
    it("renders a section element", () => {
        // Arrange / Act
        const rendered = CoverLetterSection.create(
            coverLetter,
            userData,
        ).render();

        // Assert
        expect(rendered.tagName).toBe("SECTION");
    });

    it("renders the letter and the postal address", () => {
        // Arrange / Act
        const rendered = CoverLetterSection.create(
            coverLetter,
            userData,
        ).render();

        // Assert
        expect(rendered.innerHTML).toContain("<article");
        expect(rendered.innerHTML).toContain("Ada Lovelace,");
        expect(rendered.innerHTML).toContain("London,");
        expect(rendered.innerHTML).toContain("UK.");
        expect(rendered.innerHTML).toContain("Dear reader,");
        expect(rendered.innerHTML).toContain("Kind regards");
    });

    it("renders every paragraph in order", () => {
        // Arrange / Act
        const rendered = CoverLetterSection.create(
            coverLetter,
            userData,
        ).render();

        // Assert
        const letterBody = rendered.querySelectorAll("article > div")[1];
        const paragraphs = [
            ...(letterBody?.querySelectorAll(":scope > p") ?? []),
        ].map((paragraph) => paragraph.textContent?.trim());
        expect(paragraphs).toEqual(["First paragraph", "Second paragraph"]);
    });

    it("links the email and telephone contact details", () => {
        // Arrange / Act
        const rendered = CoverLetterSection.create(
            coverLetter,
            userData,
        ).render();

        // Assert
        expect(rendered.innerHTML).toContain(
            'href="mailto:ada@example.com?subject=CV Review"',
        );
        expect(rendered.innerHTML).toContain('href="tel:+44 20 0000 0000"');
    });
});
