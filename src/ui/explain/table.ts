// What an explanation in one language holds: the first page — what a UUID is, how it looks, the versions at a glance,
// which to choose and what to take care of — each version's page, and the words of the drawings. The Korean is the
// draft; English is made from it. Numbers the drawings compute are written into the words, and the tests hold them to it.

import type { AdviceId, ExplainGroup, FieldName, Kind } from "$presentation";

export interface Fact {
    readonly label: string;
    readonly value: string;
}

export interface Step {
    readonly title: string;
    readonly text: string;
}

export interface KindExplained {
    /** What it is, a paragraph or more. */
    readonly summary: readonly string[];
    readonly facts: readonly Fact[];
    /** Under the digits of its example, when it says more than the table does. */
    readonly layoutNote?: string;
    /** How it is made; none for Nil and Max. */
    readonly how: readonly Step[];
    readonly when: string;
    readonly cautions: readonly string[];
}

export interface Overview {
    readonly title: string;
    readonly intro: readonly string[];
    readonly anatomyTitle: string;
    readonly anatomyCaption: string;
    readonly versionDigit: string;
    readonly variantDigit: string;
    readonly glanceTitle: string;
    readonly glanceHead: {
        readonly kind: string;
        readonly made: string;
        readonly sorted: string;
        readonly shows: string;
    };
    readonly glance: Readonly<Record<Kind, { readonly made: string; readonly sorted: string; readonly shows: string }>>;
    readonly adviceTitle: string;
    readonly advice: Readonly<Record<AdviceId, { readonly title: string; readonly text: string }>>;
    readonly cautionsTitle: string;
    readonly cautions: readonly string[];
}

export interface Labels {
    /** The list of pages, for a screen reader. */
    readonly list: string;
    readonly groups: Readonly<Record<ExplainGroup, string>>;
    readonly facts: string;
    readonly layout: string;
    readonly layoutCaption: string;
    readonly head: { readonly field: string; readonly bits: string; readonly value: string; readonly meaning: string };
    /** {bits}. */
    readonly bitsCount: string;
    readonly fields: Readonly<Record<FieldName, string>>;
    readonly timeRead: string;
    readonly nodeRandom: string;
    readonly nodeMac: string;
    readonly how: string;
    readonly when: string;
    readonly cautions: string;
    readonly related: string;
    readonly collision: {
        readonly title: string;
        readonly caption: string;
        readonly x: string;
        readonly y: string;
        readonly count: string;
        readonly chance: string;
        readonly half: string;
    };
    readonly sorting: {
        readonly title: string;
        readonly caption: string;
        readonly made: string;
        readonly rank: string;
        readonly again: string;
        /** {appended} of {count}. */
        readonly appended: string;
        /** {made}, {rank}. */
        readonly point: string;
    };
    readonly reorder: {
        readonly title: string;
        readonly caption: string;
        readonly time: string;
        readonly high: string;
        readonly mid: string;
        readonly low: string;
    };
    readonly hash: {
        readonly title: string;
        readonly caption: string;
        readonly namespace: string;
        readonly name: string;
        /** {algorithm}, {bits}. */
        readonly digest: string;
        /** {bits}. */
        readonly dropped: string;
        readonly stamped: string;
    };
    readonly stamp: {
        readonly title: string;
        readonly caption: string;
        readonly input: string;
        readonly output: string;
    };
    readonly order: {
        readonly title: string;
        readonly caption: string;
    };
}

export interface Explanation {
    readonly overview: Overview;
    readonly labels: Labels;
    readonly kinds: Readonly<Record<Kind, KindExplained>>;
    readonly privacy: string;
}
