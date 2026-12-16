// Random bytes from the browser's cryptographically strong generator — crypto.getRandomValues, never Math.random
// (RFC 9562, section 6.9). It fills at most 65,536 bytes a call (QuotaExceededError past it), so more is asked in parts.
// It needs no secure context.

/** The part of the browser's Crypto this uses. */
export interface RandomSource {
    getRandomValues(array: Uint8Array<ArrayBuffer>): unknown;
}

/** The most bytes one getRandomValues call fills. */
export const RANDOM_LIMIT = 65_536;

/** Random bytes — the shape of the domain's RandomBytes port. */
export class BrowserRandom {
    readonly #source: RandomSource;

    /** `source` is `crypto`. */
    constructor(source: RandomSource) {
        this.#source = source;
    }

    bytes(length: number): Uint8Array {
        const bytes = new Uint8Array(length);
        for (let at = 0; at < length; at += RANDOM_LIMIT)
            this.#source.getRandomValues(bytes.subarray(at, Math.min(at + RANDOM_LIMIT, length)));
        return bytes;
    }
}
