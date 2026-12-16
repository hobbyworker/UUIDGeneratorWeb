// How each version is made from what it is made of — pure: the random bytes, the time and the hash come in as values.
// Each writes its fields through the layout table (layouts.ts), then the version and the variant (sections 4.1, 4.2).

import { V1, V6, V7, type Field } from "./layouts";
import { MAX_GREGORIAN, MAX_UNIX_MS } from "./time";
import { NIL, stamped, uuidFromBytes, withBits, type Uuid } from "./uuid";

const put = (uuid: Uuid, field: Field, value: bigint): Uuid => withBits(uuid, field.start, field.bits, value);

/** Version 4 (section 5.4): 122 random bits — the 16 bytes given, with the version and variant written over. */
export const makeV4 = (random: Uint8Array): Uuid => stamped(uuidFromBytes(random), 4);

/**
 * Version 7 (section 5.7) at `ms`, with a counter in rand_a (section 6.2, method 1) and rand_b from the last 8 of the 16
 * random bytes given.
 */
export function makeV7(ms: number, counter: number, random: Uint8Array): Uuid {
    const time = BigInt(Math.min(Math.max(Math.floor(ms), 0), MAX_UNIX_MS));
    let uuid = put(uuidFromBytes(random), V7.unix_ts_ms, time);
    uuid = put(uuid, V7.rand_a, BigInt(counter));
    return stamped(uuid, 7);
}

/** What versions 1 and 6 share: the time since 1582 in 100-nanosecond intervals, the clock sequence and the node. */
export interface GregorianParts {
    readonly ticks: bigint;
    readonly clockSeq: number;
    readonly node: bigint;
}

const gregorian = (ticks: bigint): bigint => (ticks < 0n ? 0n : ticks > MAX_GREGORIAN ? MAX_GREGORIAN : ticks);

/** Version 1 (section 5.1): the 60-bit time split into its low 32, middle 16 and high 12 bits. */
export function makeV1({ ticks, clockSeq, node }: GregorianParts): Uuid {
    const time = gregorian(ticks);
    let uuid = put(NIL, V1.time_low, time & 0xffff_ffffn);
    uuid = put(uuid, V1.time_mid, (time >> 32n) & 0xffffn);
    uuid = put(uuid, V1.time_high, time >> 48n);
    uuid = put(uuid, V1.clock_seq, BigInt(clockSeq));
    uuid = put(uuid, V1.node, node);
    return stamped(uuid, 1);
}

/** Version 6 (section 5.6): the same time, its most significant 48 bits first, then the low 12. */
export function makeV6({ ticks, clockSeq, node }: GregorianParts): Uuid {
    const time = gregorian(ticks);
    let uuid = put(NIL, V6.time_high, time >> 28n);
    uuid = put(uuid, V6.time_mid, (time >> 12n) & 0xffffn);
    uuid = put(uuid, V6.time_low, time & 0xfffn);
    uuid = put(uuid, V6.clock_seq, BigInt(clockSeq));
    uuid = put(uuid, V6.node, node);
    return stamped(uuid, 6);
}

/** A random clock sequence (14 bits) from 2 random bytes. */
export const clockSeqOf = (random: Uint8Array): number => (((random[0] ?? 0) << 8) | (random[1] ?? 0)) & 0x3fff;

/**
 * A random node (48 bits) from 6 random bytes, its first octet's least significant bit set — the multicast bit, never
 * set in a network card's address, so it cannot be one (section 6.10, a MUST).
 */
export function randomNode(random: Uint8Array): bigint {
    let node = 0n;
    for (const byte of random.subarray(0, 6)) node = (node << 8n) | BigInt(byte);
    return node | (1n << 40n);
}

/** Whether a node has the multicast bit set — so it was made at random, not read from a network card (section 6.10). */
export const isRandomNode = (node: bigint): boolean => ((node >> 40n) & 1n) === 1n;

/**
 * Versions 3 and 5 (sections 5.3, 5.5): the first 128 bits of the hash of the namespace's 16 bytes followed by the
 * name's — MD5's all of them, SHA-1's first 128 of 160.
 */
export const makeNameBased = (version: 3 | 5, digest: Uint8Array): Uuid => stamped(uuidFromBytes(digest), version);

/** Version 8 (section 5.8): the 122 bits given, with only the version and variant written over. */
export const makeV8 = (custom: Uuid): Uuid => stamped(custom, 8);
