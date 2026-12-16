// The drawings in a language written right to left: a chart is not mirrored — its plot runs left to right, and each
// axis's title stays beside its axis — while around it the page's direction holds and numbers keep their own order.
// Either way the elements are the same: what changes for right to left is a class and the isolates in the text.

import { render } from "svelte/server";
import { describe, expect, it } from "vitest";
import { intlLocale, reorder as reorderView, type SortSeries } from "$presentation";
import { en } from "../../src/ui/explain/en";
import { ar } from "../../src/ui/explain/ar";
import Collision from "../../src/ui/figures/Collision.svelte";
import Reorder from "../../src/ui/figures/Reorder.svelte";
import Sorting from "../../src/ui/figures/Sorting.svelte";

const ISOLATES = /[⁦-⁩]/;

const collision = (rightToLeft: boolean) =>
    render(Collision, {
        props: {
            words: (rightToLeft ? ar : en).labels.collision,
            locale: intlLocale(rightToLeft ? "ar" : "en"),
            rightToLeft,
        },
    }).body;

const series = (kind: SortSeries["kind"]): SortSeries => ({
    kind,
    dots: [{ made: 1, rank: 1, text: "" }],
    appended: 1,
});
const sorting = (rightToLeft: boolean) =>
    render(Sorting, {
        props: {
            series: [series("v4"), series("v7")],
            words: (rightToLeft ? ar : en).labels.sorting,
            again: () => {},
            rightToLeft,
        },
    }).body;

/** The classes of each axis title, in order. */
const axisTitles = (html: string): string[][] =>
    [...html.matchAll(/<p class="([^"]*)"/g)]
        .map((match) => match[1]!.split(" "))
        .filter((classes) => classes.includes("axis"));

/** The elements, without their attributes or text. */
const elements = (html: string): string[] => [...html.matchAll(/<\/?([a-z]+)/g)].map((match) => match[0]);

describe.each([
    ["the chance of a collision", collision],
    ["the sorted sample", sorting],
])("%s", (_name, draw) => {
    it("draws its chart left to right in either direction", () => {
        for (const html of [draw(false), draw(true)]) {
            const charts = [...html.matchAll(/<div[^>]*>/g)]
                .map((match) => match[0])
                .filter((tag) => /class="chart[ "]/.test(tag));
            expect(charts.length).toBeGreaterThan(0);
            for (const chart of charts) expect(chart).toContain('dir="ltr"');
        }
    });

    it("keeps each axis title beside its axis: crossed over only right to left", () => {
        const left = axisTitles(draw(false));
        const right = axisTitles(draw(true));
        expect(left.length).toBeGreaterThan(0);
        for (const classes of left) expect(classes).not.toContain("rtl");
        expect(right).toHaveLength(left.length);
        for (const classes of right) expect(classes).toContain("rtl");
    });

    it("has the same elements in either direction, and no isolate left to right", () => {
        expect(elements(draw(true))).toEqual(elements(draw(false)));
        expect(draw(false)).not.toMatch(ISOLATES);
    });
});

describe("the chance of a collision's table", () => {
    it("keeps its numbers in their own order right to left", () => {
        const html = collision(true);
        const cells = [...html.matchAll(/<td[^>]*>([^<]*)<\/td>/g)].map((match) => match[1]!);
        expect(cells.length).toBeGreaterThan(0);
        for (const cell of cells) expect(cell, cell).toMatch(/^⁨[^⁨]*⁩$/);
    });
});

describe("v1 and v6", () => {
    const reorder = (rightToLeft: boolean) =>
        render(Reorder, {
            props: {
                view: reorderView(),
                words: (rightToLeft ? ar : en).labels.reorder,
                locale: intlLocale(rightToLeft ? "ar" : "en"),
                timeZone: "Asia/Seoul",
            },
        }).body;

    it("lays out the digits left to right, and the local time in the page's direction", () => {
        for (const html of [reorder(false), reorder(true)]) {
            const rows = [...html.matchAll(/<dd([^>]*)>/g)];
            expect(rows).toHaveLength(3);
            for (const row of rows) expect(row[1]).toContain('dir="ltr"');
            expect(html).toMatch(/<span class="dim[^"]*">[^<]+<\/span>/);
        }
        // The local time is in the zone handed in.
        expect(reorder(false)).toMatch(/GMT\+9/);
    });
});
