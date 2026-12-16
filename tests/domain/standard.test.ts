// The standard's test vectors (RFC 9562, appendix A; the version 8 examples of appendix B): each version made from what
// the standard made it of gives the standard's UUID, and read back gives what went in.

import { describe, expect, it } from "vitest";
import {
    format,
    Generating,
    GREGORIAN_TO_UNIX,
    MAX,
    NAMESPACES,
    NIL,
    parse,
    PLAIN,
    read,
    uuidOf,
    type Uuid,
} from "$domain";
import { makeNameBased, makeV1, makeV4, makeV6, makeV7, makeV8 } from "../../src/domain/making";
import { bytesFrom, FixedRandom, NodeHashes, SetClock } from "../support/fakes";

const text = (uuid: Uuid) => format(uuid, PLAIN);
const uuid = (written: string): Uuid => {
    const parsed = parse(written);
    if (!parsed.ok) throw new Error(written);
    return parsed.value.uuid;
};

// A.1, A.5: Tuesday, February 22, 2022 2:22:22.00 PM GMT-05:00, clock sequence 0x33C8, node 9F6BDECED846.
const TICKS = 138_648_505_420_000_000n;
const CLOCK_SEQ = 0x33c8;
const NODE = 0x9f6bdeced846n;
const MS = 1_645_557_742_000;

describe("appendix A", () => {
    it("the time of A.1 is the standard's time since 1582", () => {
        expect((TICKS - GREGORIAN_TO_UNIX) / 10_000n).toBe(BigInt(MS));
        expect(new Date(MS).toISOString()).toBe("2022-02-22T19:22:22.000Z");
    });

    it("A.1 — version 1", () => {
        expect(text(makeV1({ ticks: TICKS, clockSeq: CLOCK_SEQ, node: NODE }))).toBe(
            "c232ab00-9414-11ec-b3c8-9f6bdeced846",
        );
    });

    it("A.5 — version 6, from the same time, clock sequence and node", () => {
        expect(text(makeV6({ ticks: TICKS, clockSeq: CLOCK_SEQ, node: NODE }))).toBe(
            "1ec9414c-232a-6b00-b3c8-9f6bdeced846",
        );
    });

    it("A.6 — version 7: the time, rand_a 0xCC3, rand_b 0x18C4DC0C0C07398F", () => {
        const random = bytesFrom("00000000000000000000000000000000");
        random.set(bytesFrom("18c4dc0c0c07398f"), 8);
        expect(text(makeV7(MS, 0xcc3, random))).toBe("017f22e2-79b0-7cc3-98c4-dc0c0c07398f");
    });

    it("A.3 — version 4: the random bits are the UUID's, the version and variant written over", () => {
        expect(text(makeV4(bytesFrom("919108f7-52d1-4320-9bac-f847db4148a8")))).toBe(
            "919108f7-52d1-4320-9bac-f847db4148a8",
        );
        expect(text(makeV4(new Uint8Array(16).fill(0xff)))).toBe("ffffffff-ffff-4fff-bfff-ffffffffffff");
        expect(text(makeV4(new Uint8Array(16)))).toBe("00000000-0000-4000-8000-000000000000");
    });

    it("A.2, A.4 — versions 3 and 5 of www.example.com in the DNS namespace", async () => {
        const generating = new Generating(new FixedRandom(), new SetClock(0), new NodeHashes());
        const v3 = await generating.named(3, NAMESPACES.dns, "www.example.com");
        const v5 = await generating.named(5, NAMESPACES.dns, "www.example.com");
        expect(v3.ok && text(v3.value)).toBe("5df41881-3aed-3515-88a7-2f4a814cf09e");
        expect(v5.ok && text(v5.value)).toBe("2ed6657d-e927-568b-95e1-2665a8aea6a2");
    });

    it("the namespaces the standard defines (section 6.6)", () => {
        expect(Object.fromEntries(Object.entries(NAMESPACES).map(([id, each]) => [id, text(each)]))).toEqual({
            dns: "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
            url: "6ba7b811-9dad-11d1-80b4-00c04fd430c8",
            oid: "6ba7b812-9dad-11d1-80b4-00c04fd430c8",
            x500: "6ba7b814-9dad-11d1-80b4-00c04fd430c8",
        });
    });
});

describe("appendix B — version 8", () => {
    it("B.1: a UUID already version 8 stays as it is", () => {
        const b1 = uuid("2489E9AD-2EE2-8E00-8EC9-32D5F69181C0");
        expect(makeV8(b1)).toBe(b1);
    });

    it("B.2: the first 128 bits of the SHA-256 of the DNS namespace and www.example.com", () => {
        const sha256 = uuid("5c146b143c524afd938a375d0df1fbf6");
        expect(text(makeV8(sha256))).toBe("5c146b14-3c52-8afd-938a-375d0df1fbf6");
        expect(text(makeNameBased(5, bytesFrom("5c146b143c524afd938a375d0df1fbf6")))).toBe(
            "5c146b14-3c52-5afd-938a-375d0df1fbf6",
        );
    });
});

describe("reading the standard's values", () => {
    it("A.1 — version 1: the time, the clock sequence, a node made at random", () => {
        const reading = read(uuid("C232AB00-9414-11EC-B3C8-9F6BDECED846"));
        expect(reading).toMatchObject({
            special: null,
            variant: "rfc",
            version: 1,
            time: { kind: "gregorian", ticks: TICKS, ms: MS, rest: 0 },
            clockSeq: CLOCK_SEQ & 0x3fff,
            node: { value: NODE, random: true },
        });
        expect(reading.fields.map(({ field, value }) => [field.name, value.toString(16)])).toEqual([
            ["time_low", "c232ab00"],
            ["time_mid", "9414"],
            ["ver", "1"],
            ["time_high", "1ec"],
            ["var", "2"],
            ["clock_seq", "33c8"],
            ["node", "9f6bdeced846"],
        ]);
    });

    it("A.5 — version 6: the same time", () => {
        expect(read(uuid("1EC9414C-232A-6B00-B3C8-9F6BDECED846"))).toMatchObject({
            version: 6,
            time: { kind: "gregorian", ticks: TICKS, ms: MS, rest: 0 },
            clockSeq: 0x33c8,
            node: { value: NODE, random: true },
        });
    });

    it("A.6 — version 7: the time", () => {
        const reading = read(uuid("017F22E2-79B0-7CC3-98C4-DC0C0C07398F"));
        expect(reading).toMatchObject({ version: 7, time: { kind: "unix", ms: MS }, clockSeq: null, node: null });
        expect(reading.fields.map(({ field }) => field.name)).toEqual(["unix_ts_ms", "ver", "rand_a", "var", "rand_b"]);
    });

    it("versions 3, 4, 5 and 8 carry no time", () => {
        for (const [written, version] of [
            ["5df41881-3aed-3515-88a7-2f4a814cf09e", 3],
            ["919108f7-52d1-4320-9bac-f847db4148a8", 4],
            ["2ed6657d-e927-568b-95e1-2665a8aea6a2", 5],
            ["2489E9AD-2EE2-8E00-8EC9-32D5F69181C0", 8],
        ] as const)
            expect(read(uuid(written))).toMatchObject({ variant: "rfc", version, time: null, node: null });
    });

    it("Nil and Max are of no version, and of the NCS and the reserved variant (sections 5.9, 5.10)", () => {
        expect(read(NIL)).toMatchObject({ special: "nil", variant: "ncs", version: null, fields: [] });
        expect(read(MAX)).toMatchObject({ special: "max", variant: "future", version: null, fields: [] });
        expect(text(NIL)).toBe("00000000-0000-0000-0000-000000000000");
        expect(text(MAX)).toBe("ffffffff-ffff-ffff-ffff-ffffffffffff");
    });

    it("the variant by the top bits of octet 8 (section 4.1)", () => {
        const withNibble = (nibble: string) => read(uuid(`00000000-0000-4000-${nibble}000-000000000000`));
        expect([..."0123456789abcdef"].map((nibble) => withNibble(nibble).variant)).toEqual([
            ...Array(8).fill("ncs"),
            ...Array(4).fill("rfc"),
            "microsoft",
            "microsoft",
            "future",
            "future",
        ]);
        expect(withNibble("c").version).toBeNull();
    });

    it("a version the standard does not lay out has its number and no fields", () => {
        expect(read(uuid("00000000-0000-2000-8000-000000000000"))).toMatchObject({
            version: 2,
            fields: [],
            time: null,
        });
        expect(read(uuid("00000000-0000-f000-8000-000000000000"))).toMatchObject({ version: 15, fields: [] });
        expect(read(uuid("00000000-0000-0000-8000-000000000000"))).toMatchObject({ version: 0, fields: [] });
    });
});

it("uuidOf keeps 128 bits", () => {
    expect(uuidOf(1n << 128n)).toBe(NIL);
});
