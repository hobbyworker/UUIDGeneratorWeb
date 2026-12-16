// The colour of each thing the explanations draw: what a digit holds, and which part of the time it is from. The colours
// themselves are App.svelte's, one property each, light and dark.

import type { Part, Piece } from "$presentation";

export const PART_COLOR: Readonly<Record<Part, string>> = {
    time: "var(--ug-part-time)",
    random: "var(--ug-part-random)",
    counter: "var(--ug-part-counter)",
    hash: "var(--ug-part-hash)",
    custom: "var(--ug-part-custom)",
    clockSeq: "var(--ug-part-clock)",
    node: "var(--ug-part-node)",
    fixed: "var(--ug-part-fixed)",
    none: "var(--ug-line)",
};

export const PIECE_COLOR: Readonly<Record<Piece, string>> = {
    high: "var(--ug-piece-high)",
    mid: "var(--ug-piece-mid)",
    low: "var(--ug-piece-low)",
    ver: "var(--ug-part-fixed)",
    rest: "transparent",
};
