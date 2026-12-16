// Making UUIDs — the use case. It asks the ports for chance, the time and the hashes, keeps the time-based versions in
// order (sequences.ts), and makes each version by its rule (making.ts).

import {
    clockSeqOf,
    makeNameBased,
    makeV1,
    makeV4,
    makeV6,
    makeV7,
    makeV8,
    randomNode,
    type GregorianParts,
} from "./making";
import type { Clock, HashFailure, NameHashes, RandomBytes } from "./ports";
import { fail, ok, type Result } from "./result";
import { GregorianSequence, UnixSequence } from "./sequences";
import { utf8Of } from "./text";
import { bytesOf, uuidOf, type Uuid } from "./uuid";

/** What can be made, in the order the interface offers it. */
export type Kind = "v4" | "v7" | "v1" | "v6" | "v5" | "v3" | "v8" | "nil" | "max";

export const KINDS: readonly Kind[] = ["v4", "v7", "v1", "v6", "v5", "v3", "v8", "nil", "max"];

/** The kinds made many at once — each one different. The others give the same UUID for the same input. */
export type ManyKind = "v4" | "v7" | "v1" | "v6";

export const isMany = (kind: Kind): kind is ManyKind =>
    kind === "v4" || kind === "v7" || kind === "v1" || kind === "v6";

/** The most made at once. */
export const MAX_COUNT = 1000;

/** The namespaces the standard defines (section 6.6). */
export type NamespaceId = "dns" | "url" | "oid" | "x500";

export const NAMESPACES: Readonly<Record<NamespaceId, Uuid>> = {
    dns: uuidOf(0x6ba7b8109dad11d180b400c04fd430c8n),
    url: uuidOf(0x6ba7b8119dad11d180b400c04fd430c8n),
    oid: uuidOf(0x6ba7b8129dad11d180b400c04fd430c8n),
    x500: uuidOf(0x6ba7b8149dad11d180b400c04fd430c8n),
};

/** Why nothing was made: a count outside 1 to MAX_COUNT. */
export type CountOutOfRange = "count";

export class Generating {
    readonly #random: RandomBytes;
    readonly #clock: Clock;
    readonly #hashes: NameHashes;
    readonly #unix = new UnixSequence();
    readonly #gregorian = new GregorianSequence();
    /** Version 1's clock sequence and node: chosen at random once, then kept (section 5.1). */
    #v1: Omit<GregorianParts, "ticks"> | null = null;

    constructor(random: RandomBytes, clock: Clock, hashes: NameHashes) {
        this.#random = random;
        this.#clock = clock;
        this.#hashes = hashes;
    }

    /** `count` new UUIDs of `kind`, each different, the time-based ones in the order made. */
    many(kind: ManyKind, count: number): Result<readonly Uuid[], CountOutOfRange> {
        if (!Number.isInteger(count) || count < 1 || count > MAX_COUNT) return fail("count");
        const random = this.#random.bytes(count * 16);
        const made: Uuid[] = [];
        for (let at = 0; at < count; at++) made.push(this.#one(kind, random.subarray(at * 16, at * 16 + 16)));
        return ok(made);
    }

    #one(kind: ManyKind, random: Uint8Array): Uuid {
        switch (kind) {
            case "v4":
                return makeV4(random);
            case "v7": {
                const { ms, counter } = this.#unix.next(this.#clock.now(), random);
                return makeV7(ms, counter, random);
            }
            case "v1":
                this.#v1 ??= { clockSeq: clockSeqOf(random.subarray(8)), node: randomNode(random.subarray(10)) };
                return makeV1({ ticks: this.#gregorian.next(this.#clock.now()), ...this.#v1 });
            case "v6":
                // A new clock sequence and node for each (section 5.6, a SHOULD).
                return makeV6({
                    ticks: this.#gregorian.next(this.#clock.now()),
                    clockSeq: clockSeqOf(random),
                    node: randomNode(random.subarray(2)),
                });
        }
    }

    /** Version 3 (MD5) or 5 (SHA-1) of `name` in `namespace` — the same UUID every time for the same two. */
    async named(version: 3 | 5, namespace: Uuid, name: string): Promise<Result<Uuid, HashFailure>> {
        const nameBytes = utf8Of(name);
        const data = new Uint8Array(16 + nameBytes.length);
        data.set(bytesOf(namespace));
        data.set(nameBytes, 16);
        const digest = await this.#hashes.digest(version === 3 ? "md5" : "sha1", data);
        return digest.ok ? ok(makeNameBased(version, digest.value)) : digest;
    }

    /** Version 8 of the bits given — only the version and variant are written over. */
    custom(bits: Uuid): Uuid {
        return makeV8(bits);
    }
}
