import { Section } from "./Section.ts";
import { General } from "../../types/CV/CV.ts";
import { tw } from "../../tailwind/tw/tw.ts";

/** Renders a free-form CV section with an optional date column. */
export class GeneralSection implements Section {
    private readonly title: string;
    private readonly items: {
        title: string;
        link?: string;
        dates?: string;
        content: string[];
    }[];

    /** Binds the section payload used by the render pass. */
    constructor({ title, items }: General) {
        this.title = title;
        this.items = items;
    }

    /**
     * Creates the section from its CV payload.
     *
     * @param general Section content to render.
     * @returns The configured section.
     */
    static create(general: General) {
        return new GeneralSection(general);
    }

    /** Renders the entries as a heading and a list. */
    render() {
        const entries = this.items
            .map((item) => this.renderItem(item))
            .join("");
        return Section.createSection(`
        <h2 class="text-xl/8 border-b-2 border-b-indigo-700 mt-6 print:mt-1 mb-1 print:text-base/6">${this.title}</h2>
            ${entries}
        `);
    }

    private renderItem(item: General["items"][number]) {
        const columns = item.dates
            ? tw`sm:grid-cols-[8rem_1fr_6rem] print:grid-cols-[4rem_1fr_6rem]`
            : tw`sm:grid-cols-[8rem_1fr] print:grid-cols-[6rem_1fr]`;
        const itemClass = tw`grid-auto-rows text-base/6.5 my-1 inline-grid w-full sm:grid-rows-1 print:my-0 print:text-xs/5 [&:nth-child(odd)]:bg-indigo-50 ${columns} gap-1 sm:gap-4`;
        const titleClass = tw`text-bold order-1`;
        const title = item.link
            ? `<a href="${item.link}">${item.title}</a>`
            : item.title;
        const pointsClass = tw`order-3 ml-0.5 border-l-2 border-indigo-700 sm:order-2 sm:border-l-0 print:text-xs/5`;
        const pointClass = tw``;
        const points = item.content
            .map(
                (point) => `
                                    <span class"${pointClass}">${point}</span>
                                `,
            )
            .join("");
        const datesClass = tw`order-2 sm:order-3 sm:text-right`;
        const dates = item.dates
            ? `<p class"${datesClass}">${item.dates}</p>`
            : "";
        return `
                        <li class="${itemClass}">
                            <h3 class"${titleClass}">
                                ${title}
                            </h3>
                            <p class"${pointsClass}">
                                ${points}
                            </p>
                            ${dates}
                        </li> 
                    `;
    }
}
