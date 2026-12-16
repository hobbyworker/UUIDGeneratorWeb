// The two clocks UUIDs carry. Versions 1 and 6: 100-nanosecond intervals since 1582-10-15 00:00 UTC, 60 bits
// (section 5.1). Version 7: milliseconds since 1970-01-01 00:00 UTC, leap seconds excluded, 48 bits (section 5.7).

/** 100-nanosecond intervals from 1582-10-15 00:00 UTC to 1970-01-01 00:00 UTC. */
export const GREGORIAN_TO_UNIX = 122_192_928_000_000_000n;

/** 100-nanosecond intervals in a millisecond. */
export const TICKS_PER_MS = 10_000n;

/** The largest 60-bit time. */
export const MAX_GREGORIAN = (1n << 60n) - 1n;

/** The largest 48-bit time. */
export const MAX_UNIX_MS = 2 ** 48 - 1;

/** A Unix time in milliseconds as 100-nanosecond intervals since 1582. */
export const gregorianOf = (unixMs: number): bigint => BigInt(unixMs) * TICKS_PER_MS + GREGORIAN_TO_UNIX;

/** A time since 1582 as Unix milliseconds (rounded down, before 1970 too) and the 100-nanosecond intervals left over (0–9999). */
export function unixOf(ticks: bigint): { readonly ms: number; readonly rest: number } {
    const since1970 = ticks - GREGORIAN_TO_UNIX;
    let ms = since1970 / TICKS_PER_MS;
    let rest = since1970 % TICKS_PER_MS;
    if (rest < 0n) {
        ms -= 1n;
        rest += TICKS_PER_MS;
    }
    return { ms: Number(ms), rest: Number(rest) };
}
