// The explanations: the page shown — what a UUID is and which to choose, or one version's — asked for by the address,
// the list beside the page, a link in it or the making tab; what each page draws; and for v7's page, a sample of v4
// and v7 UUIDs made now, to show where each lands when sorted. The words are the interface's.

import type { Generating, Kind, ManyKind } from "$domain";
import { Emitter } from "./emitter";
import type { UuidEvent } from "./events";
import { appendedOf, sortDots, type SortDot } from "./explain-figures";

/** The versions in the list, in groups by what they are made of. */
export type ExplainGroup = "random" | "time" | "name" | "custom" | "special";

export const EXPLAIN_GROUPS: readonly { readonly id: ExplainGroup; readonly kinds: readonly Kind[] }[] = [
    { id: "random", kinds: ["v4"] },
    { id: "time", kinds: ["v7", "v1", "v6"] },
    { id: "name", kinds: ["v5", "v3"] },
    { id: "custom", kinds: ["v8"] },
    { id: "special", kinds: ["nil", "max"] },
];

/** The versions explained, in the list's order. */
export const EXPLAINED: readonly Kind[] = EXPLAIN_GROUPS.flatMap((group) => group.kinds);

/** What each version's page is seen with, at its end. */
export const RELATED: Readonly<Record<Kind, readonly Kind[]>> = {
    v4: ["v7"],
    v7: ["v4", "v6"],
    v1: ["v6", "v7"],
    v6: ["v1", "v7"],
    v5: ["v3"],
    v3: ["v5"],
    v8: ["v4", "v7"],
    nil: ["max"],
    max: ["nil"],
};

/** The advice on the first page, each with the versions it points to. */
export type AdviceId = "default" | "sorted" | "named" | "legacy";

export const ADVICE: readonly { readonly id: AdviceId; readonly kinds: readonly Kind[] }[] = [
    { id: "default", kinds: ["v4"] },
    { id: "sorted", kinds: ["v7"] },
    { id: "named", kinds: ["v5", "v3"] },
    { id: "legacy", kinds: ["v1", "v6"] },
];

/** The drawings a version's page has besides its digits: the chance of a same pair, a sorted sample, v1 beside v6, a
 * name's hash, digits written over, and the examples sorted. */
export type FigureId = "collision" | "sorting" | "reorder" | "hash" | "stamp" | "order";

export const FIGURES: Readonly<Record<Kind, readonly FigureId[]>> = {
    v4: ["collision"],
    v7: ["sorting"],
    v1: ["reorder"],
    v6: ["reorder"],
    v5: ["hash"],
    v3: ["hash"],
    v8: ["stamp"],
    nil: ["order"],
    max: ["order"],
};

/** How many of each the sorted sample makes. */
export const SAMPLE_SIZE = 32;

/** The versions the sorted sample sets side by side. */
export const SAMPLED: readonly ManyKind[] = ["v4", "v7"];

export interface SortSeries {
    readonly kind: ManyKind;
    readonly dots: readonly SortDot[];
    /** How many went at the end, larger than all made before them. */
    readonly appended: number;
}

export interface ExplainView {
    /** The version whose page is shown; null for the first page. */
    readonly focus: Kind | null;
    /** Counts each asking, so that asking for the page shown again brings it into view again. */
    readonly asked: number;
    /** The sorted sample — made when v7's page is first shown. */
    readonly sample: readonly SortSeries[] | null;
}

export class ExplainModel {
    readonly #generating: Generating;
    readonly #out = new Emitter<ExplainView>();
    #view: ExplainView = { focus: null, asked: 0, sample: null };

    constructor(generating: Generating) {
        this.#generating = generating;
    }

    get view(): ExplainView {
        return this.#view;
    }

    subscribe(run: (view: ExplainView) => void): () => void {
        return this.#out.subscribe(this.#view, run);
    }

    onEvent(run: (event: UuidEvent) => void): () => void {
        return this.#out.onEvent(run);
    }

    /** Shows `kind`'s page. `quietly`: asked by the address, not by someone's press — nothing is counted. */
    show(kind: Kind, quietly = false): void {
        const sample = this.#view.sample ?? (FIGURES[kind].includes("sorting") ? this.#sample() : null);
        this.#set({ focus: kind, asked: this.#view.asked + 1, sample });
        if (!quietly) this.#out.send({ type: "explain", version: kind });
    }

    /** Shows the first page: what a UUID is and which to choose. */
    overview(): void {
        this.#set({ ...this.#view, focus: null, asked: this.#view.asked + 1 });
    }

    /** Makes the sorted sample again. */
    sampleAgain(): void {
        this.#set({ ...this.#view, sample: this.#sample() });
    }

    dispose(): void {
        this.#out.clear();
    }

    #set(view: ExplainView): void {
        this.#view = view;
        this.#out.tell(view);
    }

    #sample(): readonly SortSeries[] {
        return SAMPLED.map((kind) => {
            // The count is within range, so this never fails; were it to, the drawing would be empty.
            const made = this.#generating.many(kind, SAMPLE_SIZE);
            const dots = made.ok ? sortDots(made.value) : [];
            return { kind, dots, appended: appendedOf(dots) };
        });
    }
}
