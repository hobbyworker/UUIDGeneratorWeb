// What a UUID says about itself: its variant and version (sections 4.1, 4.2), its fields by the layout table, and for
// the time-based versions the time written in it, the clock sequence and the node. What is read is what the maker wrote
// — true only when the maker followed the standard.

import { LAYOUTS, V1, V6, V7, VERSIONS, type Field, type Version } from "./layouts";
import { isRandomNode } from "./making";
import { unixOf } from "./time";
import { bitsOf, MAX, NIL, VERSION_FIELD, type Uuid } from "./uuid";

/** The variant (section 4.1, table 1): Apollo NCS (`0xx`), this standard (`10x`), Microsoft (`110`), reserved (`111`). */
export type Variant = "ncs" | "rfc" | "microsoft" | "future";

/** The two UUIDs that are all one bit (sections 5.9, 5.10). */
export type Special = "nil" | "max";

/** A field and the bits in it. */
export interface FieldValue {
    readonly field: Field;
    readonly value: bigint;
}

/** The time a UUID carries: since 1582 in 100-nanosecond intervals (versions 1, 6), or Unix milliseconds (version 7). */
export type WrittenTime =
    | { readonly kind: "gregorian"; readonly ticks: bigint; readonly ms: number; readonly rest: number }
    | { readonly kind: "unix"; readonly ms: number };

export interface Reading {
    readonly uuid: Uuid;
    readonly special: Special | null;
    readonly variant: Variant;
    /** The version field's number, when the variant is this standard's — whether or not the standard lays it out. */
    readonly version: number | null;
    /** The fields of a version the standard lays out, left to right; none otherwise. */
    readonly fields: readonly FieldValue[];
    readonly time: WrittenTime | null;
    readonly clockSeq: number | null;
    /** The node, and whether its multicast bit says it was made at random (section 6.10). */
    readonly node: { readonly value: bigint; readonly random: boolean } | null;
}

export function variantOf(uuid: Uuid): Variant {
    const top = bitsOf(uuid, 64, 3);
    return top < 0b100n ? "ncs" : top < 0b110n ? "rfc" : top === 0b110n ? "microsoft" : "future";
}

const isLaidOut = (version: number): version is Version => (VERSIONS as readonly number[]).includes(version);

const value = (uuid: Uuid, field: Field): bigint => bitsOf(uuid, field.start, field.bits);

function timeOf(uuid: Uuid, version: Version): WrittenTime | null {
    if (version === 7) return { kind: "unix", ms: Number(value(uuid, V7.unix_ts_ms)) };
    if (version !== 1 && version !== 6) return null;
    const ticks =
        version === 1
            ? (value(uuid, V1.time_high) << 48n) | (value(uuid, V1.time_mid) << 32n) | value(uuid, V1.time_low)
            : (value(uuid, V6.time_high) << 28n) | (value(uuid, V6.time_mid) << 12n) | value(uuid, V6.time_low);
    return { kind: "gregorian", ticks, ...unixOf(ticks) };
}

export function read(uuid: Uuid): Reading {
    const special = uuid === NIL ? "nil" : uuid === MAX ? "max" : null;
    const variant = variantOf(uuid);
    const version = variant === "rfc" ? Number(bitsOf(uuid, VERSION_FIELD.start, VERSION_FIELD.bits)) : null;
    const laidOut = version !== null && isLaidOut(version) ? version : null;
    const gregorian = laidOut === 1 || laidOut === 6;
    const node = gregorian ? value(uuid, V1.node) : null;
    return {
        uuid,
        special,
        variant,
        version,
        fields: laidOut === null ? [] : LAYOUTS[laidOut].map((field) => ({ field, value: value(uuid, field) })),
        time: laidOut === null ? null : timeOf(uuid, laidOut),
        clockSeq: gregorian ? Number(value(uuid, V1.clock_seq)) : null,
        node: node === null ? null : { value: node, random: isRandomNode(node) },
    };
}
