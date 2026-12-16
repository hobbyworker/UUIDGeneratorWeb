// Making many: the count's range, each version made by its rule and read back as made, the time-based ones in order,
// and the standard's rules for the node, the clock sequence and the counter.

import { describe, expect, it } from "vitest";
import { Generating, MAX_COUNT, NAMESPACES, read, uuidOf, type ManyKind, type Uuid } from "$domain";
import { GregorianSequence, UnixSequence } from "../../src/domain/sequences";
import { FixedRandom, NodeHashes, NodeRandom, SetClock } from "../support/fakes";

const MS = 1_645_557_742_000;

const make = (kind: ManyKind, count: number, clock = new SetClock(MS), random = new NodeRandom()) => {
    const made = new Generating(random, clock, new NodeHashes()).many(kind, count);
    if (!made.ok) throw new Error(made.error);
    return made.value;
};

const sorted = (values: readonly Uuid[]) => [...values].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

describe("the count", () => {
    it.each([0, -1, 1.5, MAX_COUNT + 1, Number.NaN])("refuses %d", (count) => {
        const generating = new Generating(new NodeRandom(), new SetClock(MS), new NodeHashes());
        expect(generating.many("v4", count)).toEqual({ ok: false, error: "count" });
    });

    it("makes 1 and MAX_COUNT, asking for 16 random bytes each at once", () => {
        const random = new FixedRandom();
        const generating = new Generating(random, new SetClock(MS), new NodeHashes());
        expect(generating.many("v4", 1)).toMatchObject({ ok: true, value: { length: 1 } });
        expect(generating.many("v4", MAX_COUNT)).toMatchObject({ ok: true, value: { length: MAX_COUNT } });
        expect(random.asked).toEqual([16, 16 * MAX_COUNT]);
    });
});

describe.each(["v4", "v7", "v1", "v6"] as const)("%s", (kind) => {
    const version = Number(kind.slice(1));

    it("reads back as its version, of this standard's variant, all different", () => {
        const made = make(kind, MAX_COUNT);
        for (const uuid of made) expect(read(uuid)).toMatchObject({ variant: "rfc", version });
        expect(new Set(made).size).toBe(MAX_COUNT);
    });
});

describe("the time-based versions", () => {
    it("v7 carries the clock's millisecond, and a batch within it sorts in the order made", () => {
        const made = make("v7", MAX_COUNT);
        expect(read(made[0]!).time).toEqual({ kind: "unix", ms: MS });
        expect(sorted(made)).toEqual(made);
    });

    it("v7 starts each millisecond's counter below 2048 and adds one (section 6.2, method 1)", () => {
        const made = make("v7", 5, new SetClock(MS), new FixedRandom([0xff, 0xff]));
        expect(made.map((uuid) => Number((uuid >> 64n) & 0xfffn))).toEqual([0x7ff, 0x800, 0x801, 0x802, 0x803]);
    });

    it("v1 and v6 carry the clock's time, one 100-nanosecond interval apart, in order", () => {
        for (const kind of ["v1", "v6"] as const) {
            const made = make(kind, 3);
            expect(made.map((uuid) => read(uuid).time)).toEqual(
                [0, 1, 2].map((rest) => ({
                    kind: "gregorian",
                    ticks: 138_648_505_420_000_000n + BigInt(rest),
                    ms: MS,
                    rest,
                })),
            );
        }
        const v6 = make("v6", MAX_COUNT);
        expect(sorted(v6)).toEqual(v6);
    });

    it("v1 keeps one random node and clock sequence; v6 takes new ones for each (section 5.6)", () => {
        const v1 = make("v1", 50).map(read);
        expect(new Set(v1.map((each) => each.node!.value)).size).toBe(1);
        expect(new Set(v1.map((each) => each.clockSeq)).size).toBe(1);
        const v6 = make("v6", 50).map(read);
        expect(new Set(v6.map((each) => each.node!.value)).size).toBe(50);
        for (const each of [...v1, ...v6]) expect(each.node!.random).toBe(true);
    });

    it("a clock that goes back still gives later times", () => {
        const clock = new SetClock(MS);
        const generating = new Generating(new NodeRandom(), clock, new NodeHashes());
        const before = generating.many("v7", 1);
        const beforeV1 = generating.many("v1", 1);
        clock.ms = MS - 60_000;
        const after = generating.many("v7", 1);
        const afterV1 = generating.many("v1", 1);
        if (!before.ok || !after.ok || !beforeV1.ok || !afterV1.ok) throw new Error();
        expect(after.value[0]! > before.value[0]!).toBe(true);
        expect(read(after.value[0]!).time).toEqual({ kind: "unix", ms: MS });
        expect(afterV1.value[0]! > beforeV1.value[0]!).toBe(true);
    });
});

describe("the sequences", () => {
    it("a v7 counter that runs over moves to the next millisecond and starts again", () => {
        const sequence = new UnixSequence();
        const seen: { ms: number; counter: number }[] = [];
        for (let at = 0; at < 4096; at++) seen.push(sequence.next(MS, Uint8Array.of(0, 0)));
        expect(seen[4095]).toEqual({ ms: MS, counter: 4095 });
        expect(sequence.next(MS, Uint8Array.of(0x01, 0x02))).toEqual({ ms: MS + 1, counter: 0x102 });
        expect(sequence.next(MS + 1, Uint8Array.of(0, 0))).toEqual({ ms: MS + 1, counter: 0x103 });
        expect(sequence.next(MS + 5, Uint8Array.of(0xff, 0xff))).toEqual({ ms: MS + 5, counter: 0x7ff });
    });

    it("a new v1 time is always later than the last", () => {
        const sequence = new GregorianSequence();
        const first = sequence.next(MS);
        expect(sequence.next(MS)).toBe(first + 1n);
        expect(sequence.next(MS - 1)).toBe(first + 2n);
        expect(sequence.next(MS + 1)).toBe(first + 10_000n);
    });

    it("each element keeps its own: two generators on the same clock start alike", () => {
        const one = new Generating(new FixedRandom([0, 0]), new SetClock(MS), new NodeHashes()).many("v7", 2);
        const two = new Generating(new FixedRandom([0, 0]), new SetClock(MS), new NodeHashes()).many("v7", 2);
        expect(one).toEqual(two);
    });
});

describe("the same input, the same UUID", () => {
    it("v5 and v3 of a name in a namespace", async () => {
        const generating = new Generating(new NodeRandom(), new SetClock(MS), new NodeHashes());
        const first = await generating.named(5, NAMESPACES.url, "https://example.com/가");
        const again = await generating.named(5, NAMESPACES.url, "https://example.com/가");
        const other = await generating.named(5, NAMESPACES.dns, "https://example.com/가");
        expect(first).toEqual(again);
        expect(first).not.toEqual(other);
        expect(first.ok && read(first.value).version).toBe(5);
    });

    it("v8 writes only the version and the variant", () => {
        const generating = new Generating(new NodeRandom(), new SetClock(MS), new NodeHashes());
        const bits = uuidOf((1n << 128n) - 1n);
        expect(generating.custom(bits).toString(16)).toBe("ffffffffffff8fffbfffffffffffffff");
        expect(generating.custom(uuidOf(0n)).toString(16)).toBe("80008000000000000000");
    });

    it("a hash that cannot be computed is a failure, not a UUID", async () => {
        const generating = new Generating(new NodeRandom(), new SetClock(MS), {
            digest: async () => ({ ok: false, error: "unavailable" }),
        });
        expect(await generating.named(3, NAMESPACES.dns, "x")).toEqual({ ok: false, error: "unavailable" });
    });
});
