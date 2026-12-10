// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import type { Experience } from "../../types/CV/CV.ts";
import { ExperienceSection } from "./ExperienceSection.ts";

const experience: Experience = {
    title: "Experience",
    items: [
        {
            title: "Senior Engineer",
            business: {
                title: "Example Ltd",
                link: "https://example.com",
                location: { city: "Leeds", country: "UK" },
                department: "Engineering",
            },
            dates: "2020 - 2024",
            content: ["Built the thing", "Fixed the other thing"],
        },
        {
            title: "Engineer",
            business: {
                title: "Earlier Ltd",
                link: "",
                location: { city: "York", country: "UK" },
                department: "Engineering",
            },
            dates: "2016 - 2020",
            content: ["Learned the thing"],
        },
    ],
};

describe("ExperienceSection", () => {
    it("renders the section heading", () => {
        // Arrange / Act
        const rendered = ExperienceSection.create(experience).render();

        // Assert
        expect(rendered.innerHTML).toContain(">Experience</h2>");
    });

    it("renders one article per role", () => {
        // Arrange / Act
        const rendered = ExperienceSection.create(experience).render();

        // Assert
        expect(rendered.querySelectorAll("article")).toHaveLength(2);
    });

    it("renders the role, employer and dates", () => {
        // Arrange / Act
        const rendered = ExperienceSection.create(experience).render();

        // Assert
        expect(rendered.innerHTML).toContain("Senior Engineer");
        expect(rendered.innerHTML).toContain("Example Ltd, Leeds");
        expect(rendered.innerHTML).toContain("2020 - 2024");
        expect(rendered.innerHTML).toContain("Earlier Ltd, York");
    });

    it("renders every achievement bullet", () => {
        // Arrange / Act
        const rendered = ExperienceSection.create(experience).render();

        // Assert
        const bullets = [...rendered.querySelectorAll("li")].map((item) =>
            item.textContent?.trim(),
        );
        expect(bullets).toEqual([
            "Built the thing",
            "Fixed the other thing",
            "Learned the thing",
        ]);
    });
});
