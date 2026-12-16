// What the explanations draw, worked out from the standard's own examples (RFC 9562, appendices A and B) and the domain's
// layout table: which digit holds which field, how v1 and v6 write the same time, what a name's hash becomes, how likely
// two random UUIDs are to be the same, and where the examples fall when sorted. The interface only draws it.

import {
    format,
    hexOf,
    KINDS,
    makeNameBased,
    makeV8,
    MAX,
    MAX_GREGORIAN,
    MAX_UNIX_MS,
    NAMESPACES,
    NIL,
    PLAIN,
    read,
    unixOf,
    uuidFromBytes,
    uuidOf,
    type FieldName,
    type HashAlgorithm,
    type Kind,
    type Uuid,
} from "$domain";
import { nodeText, timeOf, type TimeView } from "./reader-model";

/** The standard's example of each version — appendix A; v8 from appendix B.1 — and Nil and Max. */
export const EXAMPLES: Readonly<Record<Kind, Uuid>> = {
    v4: uuidOf(0x919108f752d143209bacf847db4148a8n),
    v7: uuidOf(0x017f22e279b07cc398c4dc0c0c07398fn),
    v1: uuidOf(0xc232ab00941411ecb3c89f6bdeced846n),
    v6: uuidOf(0x1ec9414c232a6b00b3c89f6bdeced846n),
    v5: uuidOf(0x2ed6657de927568b95e12665a8aea6a2n),
    v3: uuidOf(0x5df418813aed351588a72f4a814cf09en),
    v8: uuidOf(0x2489e9ad2ee28e008ec932d5f69181c0n),
    nil: NIL,
    max: MAX,
};

export const textOf = (uuid: Uuid): string => format(uuid, PLAIN);

/** What a field holds — its colour and its word. `fixed`: the version and variant; `none`: nothing laid out. */
export type Part = "time" | "random" | "counter" | "hash" | "custom" | "clockSeq" | "node" | "fixed" | "none";

const PART_OF: Readonly<Record<FieldName, Part>> = {
    time_low: "time",
    time_mid: "time",
    time_high: "time",
    unix_ts_ms: "time",
    ver: "fixed",
    var: "fixed",
    clock_seq: "clockSeq",
    node: "node",
    rand_a: "counter",
    rand_b: "random",
    random_a: "random",
    random_b: "random",
    random_c: "random",
    md5_high: "hash",
    md5_mid: "hash",
    md5_low: "hash",
    sha1_high: "hash",
    sha1_mid: "hash",
    sha1_low: "hash",
    custom_a: "custom",
    custom_b: "custom",
    custom_c: "custom",
};

/** A hexadecimal digit and what its four bits hold: one part, or two when the digit is shared (the variant's). */
export interface DigitView {
    readonly digit: string;
    readonly parts: readonly Part[];
}

/** A field of the example: its name, what it holds, its width and its bits — hexadecimal, binary when under four. */
export interface FieldRow {
    readonly name: FieldName;
    readonly part: Part;
    readonly bits: number;
    readonly value: string;
}

export interface LayoutView {
    readonly text: string;
    /** The 32 digits, left to right. */
    readonly digits: readonly DigitView[];
    readonly fields: readonly FieldRow[];
    readonly time: TimeView | null;
    readonly node: { readonly text: string; readonly random: boolean } | null;
}

const valueText = (value: bigint, bits: number): string =>
    bits < 4 ? value.toString(2).padStart(bits, "0") : value.toString(16).padStart(Math.ceil(bits / 4), "0");

/** The example of `kind`, digit by digit and field by field, and what reading it finds. */
export function layoutOf(kind: Kind): LayoutView {
    const uuid = EXAMPLES[kind];
    const reading = read(uuid);
    const fields = reading.fields.map(({ field, value }) => ({
        name: field.name,
        part: PART_OF[field.name],
        bits: field.bits,
        value: valueText(value, field.bits),
    }));
    const digits = [...hexOf(uuid)].map((digit, at) => {
        const parts = reading.fields
            .filter(({ field }) => field.start < at * 4 + 4 && field.start + field.bits > at * 4)
            .map(({ field }) => PART_OF[field.name]);
        return { digit, parts: parts.length === 0 ? ["none" as const] : parts };
    });
    return {
        text: textOf(uuid),
        digits,
        fields,
        time: reading.time === null ? null : timeOf(reading.time),
        node: reading.node === null ? null : { text: nodeText(reading.node.value), random: reading.node.random },
    };
}

/** Where the version and the variant sit, on v4's example: the 13th digit, and the first two bits of the 17th. */
export function anatomy(): readonly DigitView[] {
    return layoutOf("v4").digits.map(({ digit, parts }) => ({
        digit,
        parts: parts.map((part) => (part === "fixed" ? part : "none")),
    }));
}

/** v4's random bits: 128 less the version's 4 and the variant's 2 (section 5.4). */
export const V4_RANDOM_BITS = 122;

/** How likely it is that some two of `count` v4 UUIDs are the same — the birthday bound, 1 − e^(−n²/2N). */
export const collisionChance = (count: number): number => -Math.expm1(-(count * count) / 2 ** (V4_RANDOM_BITS + 1));

/** How many v4 UUIDs make it as likely as not that two are the same: √(2 ln 2 · 2¹²²). */
export const HALF_CHANCE_AT = Math.sqrt(2 * Math.LN2 * 2 ** V4_RANDOM_BITS);

/** The chance at a few counts — the drawing's values, for reading rather than pointing. */
export const COLLISION_POINTS: readonly { readonly count: number; readonly chance: number }[] = [
    1e12,
    1e15,
    1e17,
    1e18,
    HALF_CHANCE_AT,
    1e19,
].map((count) => ({ count, chance: collisionChance(count) }));

export interface CurvePoint {
    /** The count, as a power of ten. */
    readonly exponent: number;
    readonly chance: number;
}

/** The counts the curve spans, as powers of ten: 10⁹ to 10²⁰. */
export const COLLISION_FROM = 9;
export const COLLISION_TO = 20;

/** The chance of a same pair, for 10⁹ to 10²⁰ UUIDs, a tenth of a power of ten apart. */
export const COLLISION_CURVE: readonly CurvePoint[] = Array.from(
    { length: (COLLISION_TO - COLLISION_FROM) * 10 + 1 },
    (_, at) => {
        const exponent = COLLISION_FROM + at / 10;
        return { exponent, chance: collisionChance(10 ** exponent) };
    },
);

/** The point of the curve at `across` — 0 at its start, 1 at its end; beyond them, the end nearer. */
export function curvePointAt(across: number): CurvePoint {
    const at = Math.round(Math.min(1, Math.max(0, across)) * (COLLISION_CURVE.length - 1));
    return COLLISION_CURVE[at]!;
}

/** The last year each clock can write: v7's 48 bits of milliseconds, v1 and v6's 60 bits of 100 nanoseconds. */
export const LAST_YEAR = {
    unix: new Date(MAX_UNIX_MS).getUTCFullYear(),
    gregorian: new Date(unixOf(MAX_GREGORIAN).ms).getUTCFullYear(),
} as const;

/** How long v1's time_low — the 32 lowest bits of the time, written first — takes to come round again, in seconds. */
export const V1_TURN_SECONDS = (2 ** 32 * 100) / 1e9;

/** Which part of the 60-bit time a digit is from, as v1 splits it: high, mid, low. */
export type Piece = "high" | "mid" | "low" | "ver" | "rest";

export interface Run {
    readonly text: string;
    readonly piece: Piece;
}

export interface ReorderView {
    /** The time, 15 hexadecimal digits: v1's high, mid and low. */
    readonly ticks: readonly Run[];
    readonly v1: readonly Run[];
    readonly v6: readonly Run[];
    readonly time: TimeView;
}

const TICK_DIGITS = 15;
const pieceOfTick = (at: number): Piece => (at < 3 ? "high" : at < 7 ? "mid" : "low");

/** Runs of `uuid`'s text, each digit's piece by `tickAt` — the time digit it holds, "ver", or null for the rest. */
function runsOf(uuid: Uuid, tickAt: (digit: number) => number | "ver" | null): Run[] {
    const runs: Run[] = [];
    let digit = 0;
    for (const char of textOf(uuid)) {
        let piece: Piece = "rest";
        if (char !== "-") {
            const at = tickAt(digit);
            piece = at === "ver" ? "ver" : at === null ? "rest" : pieceOfTick(at);
            digit++;
        }
        const last = runs.at(-1);
        if (last && last.piece === piece) runs[runs.length - 1] = { text: last.text + char, piece };
        else runs.push({ text: char, piece });
    }
    return runs;
}

/** v1's and v6's examples — the same time, clock sequence and node — with each time digit marked by where v1 keeps it. */
export function reorder(): ReorderView {
    const time = read(EXAMPLES.v1).time;
    const ticks = time?.kind === "gregorian" ? time.ticks.toString(16).padStart(TICK_DIGITS, "0") : "";
    const tickRuns: Run[] = [
        { text: ticks.slice(0, 3), piece: "high" },
        { text: ticks.slice(3, 7), piece: "mid" },
        { text: ticks.slice(7), piece: "low" },
    ];
    // v1: time_low (8 digits), time_mid (4), the version, time_high (3). v6: the time in order, the version after 12.
    const v1 = runsOf(EXAMPLES.v1, (at) =>
        at < 8 ? at + 7 : at < 12 ? at - 5 : at === 12 ? "ver" : at < 16 ? at - 13 : null,
    );
    const v6 = runsOf(EXAMPLES.v6, (at) => (at < 12 ? at : at === 12 ? "ver" : at < 16 ? at - 1 : null));
    return { ticks: tickRuns, v1, v6, time: timeOf(time ?? { kind: "unix", ms: 0 }) };
}

/** The name the standard's v3 and v5 examples use, in the DNS namespace (appendix A.2, A.4). */
export const EXAMPLE_NAME = "www.example.com";

/** The hash of the DNS namespace's 16 bytes and EXAMPLE_NAME's UTF-8: MD5 for v3, SHA-1 for v5. */
export const DIGESTS: Readonly<Record<3 | 5, string>> = {
    3: "5df418813aed051548a72f4a814cf09e",
    5: "2ed6657de927468b55e12665a8aea6a22dee3e35",
};

/** The first 32 digits of SHA-256 of the same — appendix B.2's v8, written over by the version and variant alone. */
export const V8_INPUT = "5c146b143c524afd938a375d0df1fbf6";

/** 32 digits before and after the version and variant are written over them: which changed, and what was left over. */
export interface StampView {
    readonly before: readonly string[];
    readonly dropped: string;
    readonly after: readonly { readonly digit: string; readonly changed: boolean }[];
    readonly text: string;
}

const bytesFromHex = (hex: string): Uint8Array => Uint8Array.from(hex.match(/../g) ?? [], (pair) => parseInt(pair, 16));

function stamp(input: string, made: Uuid): StampView {
    const before = [...input.slice(0, 32)];
    const after = [...hexOf(made)].map((digit, at) => ({ digit, changed: digit !== before[at] }));
    return { before, dropped: input.slice(32), after, text: textOf(made) };
}

export interface HashFlowView {
    readonly namespace: string;
    readonly name: string;
    readonly algorithm: HashAlgorithm;
    readonly stamp: StampView;
}

/** How the standard's v3 or v5 example is made: namespace and name, their hash, the hash's first 128 bits stamped. */
export function hashFlow(version: 3 | 5): HashFlowView {
    const digest = DIGESTS[version];
    return {
        namespace: textOf(NAMESPACES.dns),
        name: EXAMPLE_NAME,
        algorithm: version === 3 ? "md5" : "sha1",
        stamp: stamp(digest, makeNameBased(version, bytesFromHex(digest))),
    };
}

/** Appendix B.2's v8: 32 digits in, the version and variant written over them. */
export const customStamp = (): StampView => stamp(V8_INPUT, makeV8(uuidFromBytes(bytesFromHex(V8_INPUT))));

/** Every example, smallest first: Nil first, Max last. */
export const SORTED_EXAMPLES: readonly { readonly kind: Kind; readonly text: string }[] = [...KINDS]
    .sort((a, b) => (EXAMPLES[a] < EXAMPLES[b] ? -1 : EXAMPLES[a] > EXAMPLES[b] ? 1 : 0))
    .map((kind) => ({ kind, text: textOf(EXAMPLES[kind]) }));

/** A UUID of a sample: the order it was made in and its place once sorted, both from 1. */
export interface SortDot {
    readonly made: number;
    readonly rank: number;
    readonly text: string;
}

/** Where each of `made` lands when they are sorted. */
export function sortDots(made: readonly Uuid[]): SortDot[] {
    const sorted = [...made].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    return made.map((uuid, at) => ({ made: at + 1, rank: sorted.indexOf(uuid) + 1, text: textOf(uuid) }));
}

/**
 * The dot nearest to a point of the chart, if one is within `reach`. The point is given as parts of the plot — `across`
 * 0 at the first made, 1 at the last; `up` 0 at the first in order, 1 at the last — and the plot's size, so that the
 * distance is the one seen.
 */
export function nearestDot(
    dots: readonly SortDot[],
    at: { readonly across: number; readonly up: number },
    plot: { readonly width: number; readonly height: number },
    reach: number,
): SortDot | null {
    const steps = Math.max(1, dots.length - 1);
    let nearest: SortDot | null = null;
    let distance = reach;
    for (const dot of dots) {
        const away = Math.hypot(
            ((dot.made - 1) / steps - at.across) * plot.width,
            ((dot.rank - 1) / steps - at.up) * plot.height,
        );
        if (away < distance) {
            distance = away;
            nearest = dot;
        }
    }
    return nearest;
}

/** How many of `dots`, in the order made, were larger than every one before them — each would go at an index's end. */
export const appendedOf = (dots: readonly SortDot[]): number =>
    dots.filter((dot, at) => dots.slice(0, at).every((before) => before.rank < dot.rank)).length;
