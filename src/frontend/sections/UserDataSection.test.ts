// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import type { UserData } from "../../types/CV/CV.ts";
import { UserDataSection } from "./UserDataSection.ts";

const userData: UserData = {
    name: "Ada Lovelace",
    location: { city: "London", country: "UK" },
    contact: { phone: "+44 20 0000 0000", email: "ada@example.com" },
    links: [
        { title: "GitHub", url: "https://github.com/ada" },
        { title: "Site", url: "https://ada.example.com" },
    ],
};

describe("UserDataSection", () => {
    it("renders a header element", () => {
        // Arrange / Act
        const rendered = UserDataSection.create(userData).render();

        // Assert
        expect(rendered.tagName).toBe("HEADER");
    });

    it("renders the name and location", () => {
        // Arrange / Act
        const rendered = UserDataSection.create(userData).render();

        // Assert
        expect(rendered.innerHTML).toContain(">Ada Lovelace</h1>");
        expect(rendered.innerHTML).toContain("London, UK");
    });

    it("links the email and telephone contact details", () => {
        // Arrange / Act
        const rendered = UserDataSection.create(userData).render();

        // Assert
        expect(rendered.innerHTML).toContain(
            'href="mailto:ada@example.com?subject=CV Review"',
        );
        expect(rendered.innerHTML).toContain('href="tel:+44 20 0000 0000"');
    });

    it("renders one link per profile, showing the address without its scheme", () => {
        // Arrange / Act
        const rendered = UserDataSection.create(userData).render();

        // Assert
        expect(rendered.querySelectorAll("nav li")).toHaveLength(2);
        expect(rendered.innerHTML).toContain('href="https://github.com/ada"');
        expect(rendered.innerHTML).toContain(">github.com/ada</a>");
        expect(rendered.innerHTML).toContain(">ada.example.com</a>");
    });
});
