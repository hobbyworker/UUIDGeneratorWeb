// What the domain needs from outside, and the composition hands in: chance, the time, and the two hashes.

import type { Result } from "./result";

/** Cryptographically strong random bytes (RFC 9562, section 6.9). */
export interface RandomBytes {
    bytes(length: number): Uint8Array;
}

/** The time now, in milliseconds since 1970-01-01 00:00 UTC. */
export interface Clock {
    now(): number;
}

export type HashAlgorithm = "md5" | "sha1";

/** Why a hash was not computed: the page could not run what computes it. */
export type HashFailure = "unavailable";

/** MD5 (version 3) and SHA-1 (version 5) of some bytes. */
export interface NameHashes {
    digest(algorithm: HashAlgorithm, data: Uint8Array): Promise<Result<Uint8Array, HashFailure>>;
}
