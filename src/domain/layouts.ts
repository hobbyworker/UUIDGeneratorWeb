// Where each field of each version sits, as the standard draws them (RFC 9562, section 5). Making and reading both go by
// this table: making writes a version's fields here, reading takes them out from here.

/** The versions this standard lays out, by their number. Version 2 (DCE Security) is outside it (section 5.2). */
export type Version = 1 | 3 | 4 | 5 | 6 | 7 | 8;

export const VERSIONS: readonly Version[] = [1, 3, 4, 5, 6, 7, 8];

/** A field's name, as the standard writes it. */
export type FieldName =
    | "time_low"
    | "time_mid"
    | "time_high"
    | "ver"
    | "var"
    | "clock_seq"
    | "node"
    | "unix_ts_ms"
    | "rand_a"
    | "rand_b"
    | "random_a"
    | "random_b"
    | "random_c"
    | "md5_high"
    | "md5_mid"
    | "md5_low"
    | "sha1_high"
    | "sha1_mid"
    | "sha1_low"
    | "custom_a"
    | "custom_b"
    | "custom_c";

/** A field: its name, its first bit (0 is the leftmost) and its width in bits. */
export interface Field {
    readonly name: FieldName;
    readonly start: number;
    readonly bits: number;
}

const field = (name: FieldName, start: number, bits: number): Field => ({ name, start, bits });

const VER = field("ver", 48, 4);
const VAR = field("var", 64, 2);

/** The shape most versions share: 48 bits, the version, 12 bits, the variant, 62 bits. */
const threeParts = <A extends FieldName, B extends FieldName, C extends FieldName>(a: A, b: B, c: C) =>
    ({ [a]: field(a, 0, 48), ver: VER, [b]: field(b, 52, 12), var: VAR, [c]: field(c, 66, 62) }) as Readonly<
        Record<A | B | C | "ver" | "var", Field>
    >;

/** Version 1's fields (section 5.1): the 60-bit time split low, mid, high. */
export const V1 = {
    time_low: field("time_low", 0, 32),
    time_mid: field("time_mid", 32, 16),
    ver: VER,
    time_high: field("time_high", 52, 12),
    var: VAR,
    clock_seq: field("clock_seq", 66, 14),
    node: field("node", 80, 48),
} as const;

/** Version 6's fields (section 5.6): the same time, its most significant bits first. */
export const V6 = {
    time_high: field("time_high", 0, 32),
    time_mid: field("time_mid", 32, 16),
    ver: VER,
    time_low: field("time_low", 52, 12),
    var: VAR,
    clock_seq: field("clock_seq", 66, 14),
    node: field("node", 80, 48),
} as const;

/** Version 7's fields (section 5.7). */
export const V7 = {
    unix_ts_ms: field("unix_ts_ms", 0, 48),
    ver: VER,
    rand_a: field("rand_a", 52, 12),
    var: VAR,
    rand_b: field("rand_b", 66, 62),
} as const;

/** The fields of each version, left to right. */
export const LAYOUTS: Readonly<Record<Version, readonly Field[]>> = {
    1: Object.values(V1),
    3: Object.values(threeParts("md5_high", "md5_mid", "md5_low")),
    4: Object.values(threeParts("random_a", "random_b", "random_c")),
    5: Object.values(threeParts("sha1_high", "sha1_mid", "sha1_low")),
    6: Object.values(V6),
    7: Object.values(V7),
    8: Object.values(threeParts("custom_a", "custom_b", "custom_c")),
};
