import { Experience, Location } from "../../types/CV/CV.ts";
import { Section } from "./Section.ts";
import { tw } from "../../tailwind/tw/tw.ts";

/** Renders the professional-history section. */
export class ExperienceSection implements Section {
    private readonly title: string;
    private readonly items: {
        title: string;
        business: {
            title: string;
            link: string;
            location: Location;
            department: string;
        };
        dates: string;
        content: string[];
    }[];

    /** Binds the experience payload used by the render pass. */
    constructor({ title, items }: Experience) {
        this.title = title;
        this.items = items;
    }

    /**
     * Creates the section from its CV payload.
     *
     * @param experience Experience content to render.
     * @returns The configured section.
     */
    static create(experience: Experience) {
        return new ExperienceSection(experience);
    }

    /** Renders the roles as a heading and a list of articles. */
    render() {
        const headingClass = tw`mb-1 mt-6 border-b-2 border-b-indigo-700 text-xl/8 print:mt-1 print:text-base/6`;
        const articles = this.items
            .map((item) => this.renderItem(item))
            .join("");
        return Section.createSection(`
        <h2 class="${headingClass}">${this.title}</h2>
        ${articles}

       `);
    }

    private renderItem(item: Experience["items"][number]) {
        const articleClass = tw`my-2 print:my-1`;
        const headerClass = tw`mb-0.5 ml-0.5 mt-1.5 flex flex-col sm:flex-row print:text-sm/5`;
        const roleClass = tw`flex flex-grow flex-col print:flex-row print:align-middle print:text-base/5`;
        const titleClass = tw`text-lg font-bold print:text-sm/5`;
        const separatorClass = tw`hidden print:mx-2 print:inline-block`;
        const employerClass = tw`flex-grow print:text-sm/5`;
        const datesClass = tw`font-bold print:text-sm/5`;
        const contentClass = tw`ml-0.5 border-l-2 border-indigo-700 pl-2 sm:border-l-2 print:text-xs/4`;
        const pointClass = tw``;
        const points = item.content
            .map((point) => `<li class="${pointClass}">${point}</li>`)
            .join("");
        return `
            <article class="${articleClass}">
                <div class="${headerClass}">
                    <div class="${roleClass}">
                        <h3 class="${titleClass}">${item.title}</h3>
                        <span class="${separatorClass}">//</span>
                        <span class="${employerClass}">
                            <em>${item.business.title}, ${item.business.location.city}</em>
                        </span>
                    </div>
                    <p class="${datesClass}">${item.dates}</p>
                </div>
                <ul class="${contentClass}">
                ${points}
                </ul>
            </article> 
        `;
    }
}
