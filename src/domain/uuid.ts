// A UUID is its 128 bits, held as one unsigned integer, the most significant bit first — the order it is written in
// (RFC 9562, section 4: network byte order). Bit 0 is the leftmost, as in the standard's figures.

/** A UUID's 128 bits. Made only here, so a value of this type is always within 128 bits. */
export type Uuid = bigint & { readonly __uuid: "uuid" };

const ALL = (1n << 128n) - 1n;

/** The 128 bits of `value`, cut to 128. */
export const uuidOf = (value: bigint): Uuid => (value & ALL) as Uuid;

/** All 128 bits zero (section 5.9). */
export const NIL = uuidOf(0n);

/** All 128 bits one (section 5.10). */
export const MAX = uuidOf(ALL);

/** The `bits` bits that start at bit `start` (0 is the leftmost). */
export const bitsOf = (uuid: Uuid, start: number, bits: number): bigint =>
    (uuid >> BigInt(128 - start - bits)) & ((1n << BigInt(bits)) - 1n);

/** `uuid` with the `bits` bits at `start` replaced by `value` (cut to that width). */
export function withBits(uuid: Uuid, start: number, bits: number, value: bigint): Uuid {
    const shift = BigInt(128 - start - bits);
    const mask = ((1n << BigInt(bits)) - 1n) << shift;
    return uuidOf((uuid & ~mask) | ((value << shift) & mask));
}

/** The UUID whose 16 bytes are the first 16 of `bytes`, the first byte the most significant. */
export function uuidFromBytes(bytes: Uint8Array): Uuid {
    let value = 0n;
    for (const byte of bytes.subarray(0, 16)) value = (value << 8n) | BigInt(byte);
    return uuidOf(value);
}

/** The 16 bytes of `uuid`, the most significant first. */
export function bytesOf(uuid: Uuid): Uint8Array {
    const bytes = new Uint8Array(16);
    let rest: bigint = uuid;
    for (let at = 15; at >= 0; at--) {
        bytes[at] = Number(rest & 0xffn);
        rest >>= 8n;
    }
    return bytes;
}

/** The version field: 4 bits from bit 48 (section 4.2). */
export const VERSION_FIELD = { start: 48, bits: 4 } as const;

/** The variant field of this standard: 2 bits from bit 64, `10` (section 4.1). */
export const VARIANT_FIELD = { start: 64, bits: 2 } as const;

/** `uuid` with its version field set to `version` and its variant field to this standard's, `10`. */
export const stamped = (uuid: Uuid, version: number): Uuid =>
    withBits(
        withBits(uuid, VERSION_FIELD.start, VERSION_FIELD.bits, BigInt(version)),
        VARIANT_FIELD.start,
        VARIANT_FIELD.bits,
        0b10n,
    );
