// The browser's side of the domain's ports: random bytes asked for in parts the browser allows, and the hashing
// library's MD5 and SHA-1 — its WebAssembly runs in Node too — against the standard's vectors and Node's own hashes.

import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { format, Generating, NAMESPACES, PLAIN } from "$domain";
import { BrowserRandom, browserTimeZone, RANDOM_LIMIT, WasmHashes, type RandomSource } from "$data";
import { SetClock } from "../support/fakes";

describe("BrowserRandom", () => {
    it("asks for at most 65,536 bytes a call, as the browser allows, and fills all asked for", () => {
        const sizes: number[] = [];
        const source: RandomSource = {
            getRandomValues(array) {
                if (array.byteLength > RANDOM_LIMIT) throw new Error("QuotaExceededError");
                sizes.push(array.byteLength);
                new Uint8Array(array.buffer, array.byteOffset, array.byteLength).fill(7);
                return array;
            },
        };
        const bytes = new BrowserRandom(source).bytes(RANDOM_LIMIT * 2 + 5);
        expect(sizes).toEqual([RANDOM_LIMIT, RANDOM_LIMIT, 5]);
        expect(bytes.every((byte) => byte === 7)).toBe(true);
        expect(new BrowserRandom(source).bytes(0)).toHaveLength(0);
    });

    it("draws from the platform's generator", () => {
        const bytes = new BrowserRandom(globalThis.crypto).bytes(16_000);
        expect(new Set(bytes).size).toBeGreaterThan(200);
    });
});

describe("WasmHashes", () => {
    const hashes = new WasmHashes();
    const hex = (bytes: Uint8Array) => Buffer.from(bytes).toString("hex");

    it.each([
        ["md5", "", "d41d8cd98f00b204e9800998ecf8427e"],
        ["md5", "abc", "900150983cd24fb0d6963f7d28e17f72"],
        ["sha1", "", "da39a3ee5e6b4b0d3255bfef95601890afd80709"],
        ["sha1", "abc", "a9993e364706816aba3e25717850c26c9cd0d89d"],
    ] as const)("%s of %j", async (algorithm, input, expected) => {
        const digest = await hashes.digest(algorithm, new TextEncoder().encode(input));
        expect(digest.ok && hex(digest.value)).toBe(expected);
    });

    it("agrees with Node's on many inputs, the hasher reused", async () => {
        for (let length = 0; length < 300; length += 7) {
            const data = Uint8Array.from({ length }, (_, at) => (at * 31 + length) & 0xff);
            for (const algorithm of ["md5", "sha1"] as const) {
                const digest = await hashes.digest(algorithm, data);
                expect(digest.ok && hex(digest.value)).toBe(createHash(algorithm).update(data).digest("hex"));
            }
        }
    });

    it("makes the standard's versions 3 and 5 (appendix A.2, A.4)", async () => {
        const generating = new Generating(new BrowserRandom(globalThis.crypto), new SetClock(0), hashes);
        const v3 = await generating.named(3, NAMESPACES.dns, "www.example.com");
        const v5 = await generating.named(5, NAMESPACES.dns, "www.example.com");
        expect(v3.ok && format(v3.value, PLAIN)).toBe("5df41881-3aed-3515-88a7-2f4a814cf09e");
        expect(v5.ok && format(v5.value, PLAIN)).toBe("2ed6657d-e927-568b-95e1-2665a8aea6a2");
    });
});

describe("browserTimeZone", () => {
    it("says the zone the browser's clock is in, as Intl resolves it", () => {
        const intl = {
            DateTimeFormat: class {
                resolvedOptions() {
                    return { timeZone: "Asia/Seoul" };
                }
            },
        };
        expect(browserTimeZone(intl)).toBe("Asia/Seoul");
        expect(browserTimeZone()).toBe(new Intl.DateTimeFormat().resolvedOptions().timeZone);
    });
});
