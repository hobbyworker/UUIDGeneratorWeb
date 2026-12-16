// The explanations' drawings and pages: the standard's examples are what they say they are, each digit is marked by the
// field the layout table puts there, the numbers the words quote are the ones worked out, v1 and v6 hold the same time
// digit for digit, a name's hash becomes the standard's UUID — and the explanations model shows the page asked for, with
// a sample of v4 and v7 made now for v7's page.

import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { Generating, KINDS, NAMESPACES, bytesOf, read } from "$domain";
import {
    appendedOf,
    anatomy,
    COLLISION_CURVE,
    collisionChance,
    curvePointAt,
    customStamp,
    EXPLAINED,
    ExplainModel,
    FIGURES,
    HALF_CHANCE_AT,
    hashFlow,
    LAST_YEAR,
    layoutOf,
    RELATED,
    reorder,
    SAMPLE_SIZE,
    SORTED_EXAMPLES,
    V1_TURN_SECONDS,
    type UuidEvent,
} from "$presentation";
import { DIGESTS, EXAMPLE_NAME, EXAMPLES, nearestDot, sortDots, textOf } from "../../src/presentation/explain-figures";
import { NodeHashes, NodeRandom, SetClock } from "../support/fakes";

const STANDARD = {
    v4: "919108f7-52d1-4320-9bac-f847db4148a8",
    v7: "017f22e2-79b0-7cc3-98c4-dc0c0c07398f",
    v1: "c232ab00-9414-11ec-b3c8-9f6bdeced846",
    v6: "1ec9414c-232a-6b00-b3c8-9f6bdeced846",
    v5: "2ed6657d-e927-568b-95e1-2665a8aea6a2",
    v3: "5df41881-3aed-3515-88a7-2f4a814cf09e",
    v8: "2489e9ad-2ee2-8e00-8ec9-32d5f69181c0",
    nil: "00000000-0000-0000-0000-000000000000",
    max: "ffffffff-ffff-ffff-ffff-ffffffffffff",
} as const;

describe("the examples", () => {
    it("are the standard's, each read back as its own kind", () => {
        for (const kind of KINDS) {
            expect(textOf(EXAMPLES[kind]), kind).toBe(STANDARD[kind]);
            const reading = read(EXAMPLES[kind]);
            if (kind === "nil" || kind === "max") expect(reading.special).toBe(kind);
            else expect(reading.version, kind).toBe(Number(kind.slice(1)));
        }
    });

    it("sort smallest first, Nil first and Max last", () => {
        const texts = SORTED_EXAMPLES.map((each) => each.text);
        expect(texts).toEqual([...texts].sort());
        expect(SORTED_EXAMPLES[0]?.kind).toBe("nil");
        expect(SORTED_EXAMPLES.at(-1)?.kind).toBe("max");
        expect(SORTED_EXAMPLES.map((each) => each.kind).sort()).toEqual([...KINDS].sort());
    });
});

describe("the digits and fields", () => {
    it("mark each digit by the fields over its four bits — two where the variant shares one", () => {
        const v7 = layoutOf("v7");
        expect(v7.digits).toHaveLength(32);
        expect(v7.digits.slice(0, 12).every((digit) => digit.parts.join() === "time")).toBe(true);
        expect(v7.digits[12]).toEqual({ digit: "7", parts: ["fixed"] });
        expect(v7.digits[13]?.parts).toEqual(["counter"]);
        expect(v7.digits[16]).toEqual({ digit: "9", parts: ["fixed", "random"] });
        expect(v7.digits[31]?.parts).toEqual(["random"]);
        const v1 = layoutOf("v1");
        expect(v1.digits[16]?.parts).toEqual(["fixed", "clockSeq"]);
        expect(v1.digits[20]?.parts).toEqual(["node"]);
        expect(layoutOf("v5").digits[0]?.parts).toEqual(["hash"]);
        expect(layoutOf("v8").digits[0]?.parts).toEqual(["custom"]);
    });

    it("give each field's bits, in hexadecimal — in binary under four bits", () => {
        expect(layoutOf("v7").fields).toEqual([
            { name: "unix_ts_ms", part: "time", bits: 48, value: "017f22e279b0" },
            { name: "ver", part: "fixed", bits: 4, value: "7" },
            { name: "rand_a", part: "counter", bits: 12, value: "cc3" },
            { name: "var", part: "fixed", bits: 2, value: "10" },
            { name: "rand_b", part: "random", bits: 62, value: "18c4dc0c0c07398f" },
        ]);
        const v1 = layoutOf("v1").fields.map((field) => [field.name, field.value]);
        expect(v1).toEqual([
            ["time_low", "c232ab00"],
            ["time_mid", "9414"],
            ["ver", "1"],
            ["time_high", "1ec"],
            ["var", "10"],
            ["clock_seq", "33c8"],
            ["node", "9f6bdeced846"],
        ]);
    });

    it("read the time and node the examples carry", () => {
        expect(layoutOf("v7").time?.utc).toBe("2022-02-22T19:22:22.000Z");
        expect(layoutOf("v1").time?.utc).toBe("2022-02-22T19:22:22.0000000Z");
        expect(layoutOf("v6").time?.utc).toBe("2022-02-22T19:22:22.0000000Z");
        expect(layoutOf("v1").node).toEqual({ text: "9f:6b:de:ce:d8:46", random: true });
        expect(layoutOf("v4").time).toBeNull();
        expect(layoutOf("v4").node).toBeNull();
    });

    it("have no fields in Nil and Max", () => {
        for (const kind of ["nil", "max"] as const) {
            const layout = layoutOf(kind);
            expect(layout.fields).toEqual([]);
            expect(layout.digits.every((digit) => digit.parts.join() === "none")).toBe(true);
        }
    });

    it("show the version and variant alone on the first page", () => {
        const digits = anatomy();
        expect(digits[12]).toEqual({ digit: "4", parts: ["fixed"] });
        expect(digits[16]).toEqual({ digit: "9", parts: ["fixed", "none"] });
        const others = digits.filter((_, at) => at !== 12 && at !== 16);
        expect(others.every((digit) => digit.parts.join() === "none")).toBe(true);
    });
});

describe("the numbers", () => {
    it("put the even chance of a same pair at about 2.7×10¹⁸ — a billion a second for 86 years", () => {
        expect(HALF_CHANCE_AT).toBeGreaterThan(2.7e18);
        expect(HALF_CHANCE_AT).toBeLessThan(2.72e18);
        expect(collisionChance(HALF_CHANCE_AT)).toBeCloseTo(0.5, 12);
        expect(Math.round(HALF_CHANCE_AT / 1e9 / (365.25 * 24 * 3600))).toBe(86);
    });

    it("draw a curve that only rises, from about nothing to about certain", () => {
        expect(COLLISION_CURVE[0]).toEqual({ exponent: 9, chance: collisionChance(1e9) });
        expect(COLLISION_CURVE.at(-1)?.exponent).toBeCloseTo(20, 9);
        expect(COLLISION_CURVE[0]!.chance).toBeLessThan(1e-17);
        expect(COLLISION_CURVE.at(-1)!.chance).toBeGreaterThan(0.999);
        for (let at = 1; at < COLLISION_CURVE.length; at++) {
            expect(COLLISION_CURVE[at]!.chance).toBeGreaterThanOrEqual(COLLISION_CURVE[at - 1]!.chance);
        }
        expect(collisionChance(1e18)).toBeCloseTo(0.0898, 4);
    });

    it("end v7's time in 10889 and v1 and v6's in 5236; turn v1's front over every 429 seconds", () => {
        expect(LAST_YEAR).toEqual({ unix: 10889, gregorian: 5236 });
        expect(Math.floor(V1_TURN_SECONDS)).toBe(429);
    });
});

describe("v1 beside v6", () => {
    const view = reorder();
    const joined = (runs: readonly { text: string }[]) => runs.map((run) => run.text).join("");
    const of = (runs: readonly { text: string; piece: string }[], piece: string) =>
        runs
            .filter((run) => run.piece === piece)
            .map((run) => run.text)
            .join("");

    it("is the examples' own text, run by run", () => {
        expect(joined(view.ticks)).toBe("1ec9414c232ab00");
        expect(joined(view.v1)).toBe(STANDARD.v1);
        expect(joined(view.v6)).toBe(STANDARD.v6);
    });

    it("finds each part of the time where each version keeps it", () => {
        expect([of(view.ticks, "high"), of(view.ticks, "mid"), of(view.ticks, "low")]).toEqual([
            "1ec",
            "9414",
            "c232ab00",
        ]);
        expect([of(view.v1, "high"), of(view.v1, "mid"), of(view.v1, "low")]).toEqual(["1ec", "9414", "c232ab00"]);
        // v6 holds the same digits in the same order — the time, read straight through.
        const v6Time = view.v6.filter((run) => ["high", "mid", "low"].includes(run.piece)).map((run) => run.text);
        expect(v6Time.join("")).toBe("1ec9414c232ab00");
        expect(of(view.v1, "ver")).toBe("1");
        expect(of(view.v6, "ver")).toBe("6");
        expect(view.time.utc).toBe("2022-02-22T19:22:22.0000000Z");
    });
});

describe("a name's hash", () => {
    const hashed = (algorithm: string) =>
        createHash(algorithm)
            .update(Buffer.concat([bytesOf(NAMESPACES.dns), Buffer.from(EXAMPLE_NAME, "utf8")]))
            .digest("hex");

    it("is the hash of the DNS namespace and the standard's name", () => {
        expect(DIGESTS[3]).toBe(hashed("md5"));
        expect(DIGESTS[5]).toBe(hashed("sha1"));
    });

    it("becomes the standard's v3 and v5, the version and variant digits alone changed", () => {
        for (const version of [3, 5] as const) {
            const flow = hashFlow(version);
            expect(flow.namespace).toBe("6ba7b810-9dad-11d1-80b4-00c04fd430c8");
            expect(flow.stamp.text).toBe(STANDARD[version === 3 ? "v3" : "v5"]);
            const changed = flow.stamp.after.flatMap((digit, at) => (digit.changed ? [at] : []));
            expect(changed).toEqual([12, 16]);
        }
        expect(hashFlow(5).stamp.dropped).toBe("2dee3e35");
        expect(hashFlow(3).stamp.dropped).toBe("");
        expect(hashFlow(5).algorithm).toBe("sha1");
    });

    it("of SHA-256 becomes appendix B.2's v8, the version digit alone changed", () => {
        const stamp = customStamp();
        expect(stamp.text).toBe("5c146b14-3c52-8afd-938a-375d0df1fbf6");
        expect(stamp.after.flatMap((digit, at) => (digit.changed ? [at] : []))).toEqual([12]);
    });
});

describe("the sorted sample", () => {
    const made = (texts: string[]) => texts.map((text) => EXAMPLES[text as keyof typeof EXAMPLES]);

    it("places each by its rank once sorted, and counts those larger than all before them", () => {
        const rising = sortDots(made(["nil", "v7", "v6", "max"]));
        expect(rising.map((dot) => [dot.made, dot.rank])).toEqual([
            [1, 1],
            [2, 2],
            [3, 3],
            [4, 4],
        ]);
        expect(appendedOf(rising)).toBe(4);
        const mixed = sortDots(made(["v4", "nil", "max", "v7"]));
        expect(mixed.map((dot) => dot.rank)).toEqual([3, 1, 4, 2]);
        expect(appendedOf(mixed)).toBe(2);
        expect(mixed[0]?.text).toBe(STANDARD.v4);
    });
});

function setUp() {
    const explain = new ExplainModel(
        new Generating(new NodeRandom(), new SetClock(1_700_000_000_000), new NodeHashes()),
    );
    const events: UuidEvent[] = [];
    explain.onEvent((event) => events.push(event));
    return { explain, events };
}

describe("the explanations model", () => {
    it("lists every version once, each with a drawing and others to see", () => {
        expect([...EXPLAINED].sort()).toEqual([...KINDS].sort());
        for (const kind of KINDS) {
            expect(FIGURES[kind].length, kind).toBeGreaterThan(0);
            expect(RELATED[kind].length, kind).toBeGreaterThan(0);
            expect(RELATED[kind], kind).not.toContain(kind);
        }
    });

    it("starts on the first page", () => {
        expect(setUp().explain.view).toEqual({ focus: null, asked: 0, sample: null });
    });

    it("shows a version's page and counts the asking — not when the address asked", () => {
        const { explain, events } = setUp();
        explain.show("v5");
        expect(explain.view.focus).toBe("v5");
        expect(explain.view.asked).toBe(1);
        explain.show("v3", true);
        expect(explain.view.focus).toBe("v3");
        expect(events).toEqual([{ type: "explain", version: "v5" }]);
    });

    it("goes back to the first page, uncounted", () => {
        const { explain, events } = setUp();
        explain.show("v4");
        explain.overview();
        expect(explain.view.focus).toBeNull();
        expect(explain.view.asked).toBe(2);
        expect(events).toHaveLength(1);
    });

    it("makes the sample for v7's page only, v7 in order however fast it is made, and keeps it", () => {
        const { explain } = setUp();
        explain.show("v4");
        expect(explain.view.sample).toBeNull();
        explain.show("v7");
        const sample = explain.view.sample!;
        expect(sample.map((series) => series.kind)).toEqual(["v4", "v7"]);
        for (const series of sample) expect(series.dots).toHaveLength(SAMPLE_SIZE);
        const v7 = sample[1]!;
        expect(v7.dots.every((dot) => dot.rank === dot.made)).toBe(true);
        expect(v7.appended).toBe(SAMPLE_SIZE);
        explain.show("v1");
        expect(explain.view.sample).toBe(sample);
        explain.sampleAgain();
        expect(explain.view.sample).not.toBe(sample);
        expect(explain.view.sample?.[0]?.dots.map((dot) => dot.text)).not.toEqual(
            sample[0]?.dots.map((dot) => dot.text),
        );
    });
});

describe("reading the charts by pointing", () => {
    it("reads the curve at a part of its width, its ends beyond it", () => {
        expect(curvePointAt(0)).toBe(COLLISION_CURVE[0]);
        expect(curvePointAt(1)).toBe(COLLISION_CURVE.at(-1));
        expect(curvePointAt(-0.3)).toBe(COLLISION_CURVE[0]);
        expect(curvePointAt(1.4)).toBe(COLLISION_CURVE.at(-1));
        // 10^14.5: halfway between 9 and 20.
        expect(curvePointAt(0.5).exponent).toBeCloseTo(14.5, 9);
        expect(curvePointAt(0.504).exponent).toBeCloseTo(14.5, 9);
    });

    it("finds the dot nearest the point within reach, by the distance seen", () => {
        const dots = [
            { made: 1, rank: 1, text: "a" },
            { made: 2, rank: 3, text: "b" },
            { made: 3, rank: 2, text: "c" },
        ];
        const plot = { width: 200, height: 100 };
        expect(nearestDot(dots, { across: 0.5, up: 1 }, plot, 18)?.text).toBe("b");
        expect(nearestDot(dots, { across: 0.95, up: 0.55 }, plot, 18)?.text).toBe("c");
        // 0.1 of the width is 20 px — out of reach; 0.1 of the height is 10 px — within it.
        expect(nearestDot(dots, { across: 0.1, up: 0 }, plot, 18)).toBeNull();
        expect(nearestDot(dots, { across: 0, up: 0.1 }, plot, 18)?.text).toBe("a");
        expect(nearestDot([], { across: 0, up: 0 }, plot, 18)).toBeNull();
    });
});
