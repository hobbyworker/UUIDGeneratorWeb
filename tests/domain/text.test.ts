// Writing a UUID in each form and reading it back; finding UUIDs in a text; Base64, decimal and UTF-8 checked against
// Node's own.

import { describe, expect, it } from "vitest";
import { base64Of, decimalOf, findAll, format, listOf, parse, utf8Of, uuidOf, type Style } from "$domain";

const A1 = uuidOf(0xc232ab00941411ecb3c89f6bdeced846n);

describe("format", () => {
    const styles: [Style, string][] = [
        [{ upper: false, hyphens: true, wrap: "none" }, "c232ab00-9414-11ec-b3c8-9f6bdeced846"],
        [{ upper: true, hyphens: true, wrap: "none" }, "C232AB00-9414-11EC-B3C8-9F6BDECED846"],
        [{ upper: false, hyphens: false, wrap: "none" }, "c232ab00941411ecb3c89f6bdeced846"],
        [{ upper: true, hyphens: true, wrap: "braces" }, "{C232AB00-9414-11EC-B3C8-9F6BDECED846}"],
        [{ upper: false, hyphens: false, wrap: "braces" }, "{c232ab00941411ecb3c89f6bdeced846}"],
        [{ upper: false, hyphens: true, wrap: "urn" }, "urn:uuid:c232ab00-9414-11ec-b3c8-9f6bdeced846"],
        [{ upper: false, hyphens: false, wrap: "urn" }, "urn:uuid:c232ab00-9414-11ec-b3c8-9f6bdeced846"],
    ];
    it.each(styles)("%o", (style, written) => expect(format(A1, style)).toBe(written));

    it("keeps the leading zeros", () => {
        expect(format(uuidOf(1n), { upper: false, hyphens: true, wrap: "none" })).toBe(
            "00000000-0000-0000-0000-000000000001",
        );
    });
});

describe("parse", () => {
    it.each([
        ["c232ab00-9414-11ec-b3c8-9f6bdeced846", { hyphens: true, wrap: "none", case: "lower" }],
        ["C232AB00-9414-11EC-B3C8-9F6BDECED846", { hyphens: true, wrap: "none", case: "upper" }],
        ["c232AB00-9414-11ec-b3c8-9f6bdeced846", { hyphens: true, wrap: "none", case: "mixed" }],
        ["c232ab00941411ecb3c89f6bdeced846", { hyphens: false, wrap: "none", case: "lower" }],
        ["{C232AB00-9414-11EC-B3C8-9F6BDECED846}", { hyphens: true, wrap: "braces", case: "upper" }],
        ["urn:uuid:c232ab00-9414-11ec-b3c8-9f6bdeced846", { hyphens: true, wrap: "urn", case: "lower" }],
        ["URN:UUID:c232ab00-9414-11ec-b3c8-9f6bdeced846", { hyphens: true, wrap: "urn", case: "lower" }],
        ["  c232ab00-9414-11ec-b3c8-9f6bdeced846\n", { hyphens: true, wrap: "none", case: "lower" }],
    ])("reads %j", (written, form) => {
        expect(parse(written)).toEqual({ ok: true, value: { uuid: A1, form } });
    });

    it("tells a digits-only UUID's case as none", () => {
        expect(parse("12345678-1234-1234-1234-123456789012")).toMatchObject({
            ok: true,
            value: { form: { case: "none" } },
        });
    });

    it.each([
        ["", "empty"],
        ["   \n ", "empty"],
        ["c232ab00-9414-11ec-b3c8-9f6bdeced84", "not-uuid"],
        ["c232ab00-9414-11ec-b3c8-9f6bdeced8466", "not-uuid"],
        ["g232ab00-9414-11ec-b3c8-9f6bdeced846", "not-uuid"],
        ["c232ab009414-11ec-b3c8-9f6bdeced846", "not-uuid"],
        ["{c232ab00-9414-11ec-b3c8-9f6bdeced846", "not-uuid"],
        ["urn:uuid:c232ab00941411ecb3c89f6bdeced846", "not-uuid"],
        ["urn:uuid:{c232ab00-9414-11ec-b3c8-9f6bdeced846}", "not-uuid"],
        ["c232ab00-9414-11ec-b3c8-9f6bdeced846 c232ab00-9414-11ec-b3c8-9f6bdeced846", "not-uuid"],
    ])("refuses %j as %s", (written, error) => {
        expect(parse(written)).toEqual({ ok: false, error });
    });

    it("reads back what format wrote, in every style", () => {
        for (const upper of [false, true])
            for (const hyphens of [false, true])
                for (const wrap of ["none", "braces", "urn"] as const) {
                    const parsed = parse(format(A1, { upper, hyphens, wrap }));
                    expect(parsed.ok && parsed.value.uuid).toBe(A1);
                }
    });
});

describe("findAll", () => {
    it("finds hyphenated UUIDs in running text, braced and as URNs too", () => {
        const log = [
            "2026-12-16 INFO request=c232ab00-9414-11ec-b3c8-9f6bdeced846 user {017F22E2-79B0-7CC3-98C4-DC0C0C07398F}",
            'ref "urn:uuid:919108f7-52d1-4320-9bac-f847db4148a8", done',
        ].join("\n");
        expect(findAll(log).map((each) => each.written)).toEqual([
            "c232ab00-9414-11ec-b3c8-9f6bdeced846",
            "{017F22E2-79B0-7CC3-98C4-DC0C0C07398F}",
            "urn:uuid:919108f7-52d1-4320-9bac-f847db4148a8",
        ]);
    });

    it("takes 32 digits only as a line of their own — in running text they may be a hash", () => {
        const text = "c232ab00941411ecb3c89f6bdeced846\r\nmd5 5df418813aed351588a72f4a814cf09e here\n";
        expect(findAll(text).map((each) => each.uuid)).toEqual([A1]);
    });

    it("does not take a UUID that runs on into more digits, letters or hyphens", () => {
        expect(findAll("xc232ab00-9414-11ec-b3c8-9f6bdeced846 c232ab00-9414-11ec-b3c8-9f6bdeced846-1")).toEqual([]);
        expect(findAll("c232ab00-9414-11ec-b3c8-9f6bdeced8461")).toEqual([]);
    });

    it("finds none in a text without one", () => {
        expect(findAll("")).toEqual([]);
        expect(findAll("no uuid\nhere")).toEqual([]);
    });
});

describe("other notations", () => {
    it("Base64 is Node's, of the 16 bytes", () => {
        for (const value of [A1, uuidOf(0n), uuidOf((1n << 128n) - 1n), uuidOf(0x0102030405060708090a0b0c0d0e0f10n)]) {
            const bytes = Buffer.from(value.toString(16).padStart(32, "0"), "hex");
            expect(base64Of(value)).toBe(bytes.toString("base64"));
        }
        expect(base64Of(A1)).toBe("wjKrAJQUEeyzyJ9r3s7YRg==");
    });

    it("decimal is the 128-bit number", () => {
        expect(decimalOf(A1)).toBe("258133314363070689776975542038781941830");
        expect(decimalOf(uuidOf(0n))).toBe("0");
    });

    it("UTF-8 is the TextEncoder's, lone surrogates as U+FFFD", () => {
        for (const text of ["www.example.com", "", "가나다", "é", "😀 𝄞", "\u{10ffff}", "a\ud800b", "\udc00", "\0"])
            expect([...utf8Of(text)]).toEqual([...new TextEncoder().encode(text)]);
    });
});

describe("listOf", () => {
    const two = ["a1", "b2"];
    it.each([
        ["lines", "a1\nb2"],
        ["quoted", '"a1",\n"b2"'],
        ["json", '[\n  "a1",\n  "b2"\n]'],
        ["sql", "IN (\n  'a1',\n  'b2'\n)"],
    ] as const)("%s", (shape, written) => expect(listOf(two, shape)).toBe(written));

    it("parses back as JSON", () => {
        expect(JSON.parse(listOf(two, "json"))).toEqual(two);
    });
});
