// The word tables and the explanations: one of each for every language, each with each key English has and no other, with
// the same placeholders, none empty; every kind, setting, variant and form the models hold has its words; each language
// shows its own, with numbers and code isolated left to right in a language written right to left.

import { describe, expect, it } from "vitest";
import {
    FILE_TYPES,
    HALF_CHANCE_AT,
    isRightToLeft,
    KINDS,
    LANGUAGES,
    LAST_YEAR,
    LIST_SHAPES,
    NAMESPACE_CHOICES,
    SAMPLE_SIZE,
    V1_TURN_SECONDS,
    type FormId,
    type Kind,
    type Variant,
} from "$presentation";
import {
    FILE_WORD,
    FORM_WORD,
    KIND_SUMMARY,
    leftToRightRuns,
    NAMESPACE_WORD,
    readKindShort,
    readKindWords,
    SHAPE_WORD,
    VARIANT_WORD,
    WRAP_WORD,
    Words as Shown,
    type WordKey,
} from "$ui";
import { en, type Words } from "../../src/ui/words/en";
import { en as explainEn } from "../../src/ui/explain/en";
import type { Explanation } from "../../src/ui/explain/table";
import { Explanations } from "../../src/ui/explanations.svelte";

const TABLES = import.meta.glob<Record<string, Words>>("../../src/ui/words/*.ts", { eager: true });
const EXPLANATIONS = import.meta.glob<Record<string, Explanation>>("../../src/ui/explain/*.ts", { eager: true });
const languageOf = (path: string) => path.replace(/^.*\/|\.ts$/g, "");
const only = <T>(module: Record<string, T>): T => {
    const values = Object.values(module);
    expect(values).toHaveLength(1);
    return values[0]!;
};

const placeholders = (text: string): string[] => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]!).sort();

describe("the tables", () => {
    it("are one for each language, and no other", () => {
        const languages = (paths: string[]) => paths.map(languageOf).filter((name) => name !== "table");
        expect(languages(Object.keys(TABLES)).sort()).toEqual([...LANGUAGES].sort());
        expect(languages(Object.keys(EXPLANATIONS)).sort()).toEqual([...LANGUAGES].sort());
    });
});

describe.each(Object.keys(TABLES).map(languageOf))("the words in %s", (language) => {
    const words = only(TABLES[`../../src/ui/words/${language}.ts`]!);

    it("have each key English has, and no other", () => {
        expect(Object.keys(words)).toEqual(Object.keys(en));
    });

    it("keep each sentence's placeholders, and leave none empty", () => {
        for (const key of Object.keys(en) as (keyof Words)[]) {
            expect(words[key].trim(), `${language}.${key}`).not.toBe("");
            expect(placeholders(words[key]), `${language}.${key}`).toEqual(placeholders(en[key]));
        }
    });

    it("keep the names that are not translated", () => {
        expect(words.variantRfc).toBe("RFC 9562");
        expect(words.formBase64).toBe("Base64");
        expect(words.shapeSql).toContain("IN (…)");
        expect(words.wrapUrn).toContain("urn:uuid:");
    });
});

/** Every text in an explanation, by where it is. */
function texts(table: Explanation, at = ""): [string, string][] {
    return Object.entries(table).flatMap(([key, value]): [string, string][] =>
        typeof value === "string" ? [[`${at}${key}`, value]] : texts(value as Explanation, `${at}${key}.`),
    );
}

describe.each(
    Object.keys(EXPLANATIONS)
        .filter((path) => !path.endsWith("table.ts"))
        .map(languageOf),
)("the explanations in %s", (language) => {
    const table = only(EXPLANATIONS[`../../src/ui/explain/${language}.ts`]!);

    it("say what English says, part for part, none empty", () => {
        expect(texts(table).map(([at]) => at)).toEqual(texts(explainEn).map(([at]) => at));
        for (const [at, text] of texts(table)) expect(text.trim(), `${language}.${at}`).not.toBe("");
    });

    it("explain every kind made", () => {
        expect(Object.keys(table.kinds).sort()).toEqual([...KINDS].sort());
    });

    it("quote the numbers the drawings work out", () => {
        const facts = (kind: Kind) => table.kinds[kind].facts.map((fact) => fact.value).join(" ");
        expect(facts("v7")).toContain(String(LAST_YEAR.unix));
        expect(facts("v1")).toContain(String(LAST_YEAR.gregorian));
        expect(facts("v6")).toContain(String(LAST_YEAR.gregorian));
        expect(facts("v1")).toContain(String(Math.floor(V1_TURN_SECONDS)));
        const half = /2[.,]7×10¹⁸/;
        expect(facts("v4")).toMatch(half);
        expect(table.labels.collision.caption).toMatch(half);
        expect(table.labels.collision.caption).toContain(String(Math.round(HALF_CHANCE_AT / 1e9 / (365.25 * 86400))));
        expect(table.labels.sorting.caption).toContain(String(SAMPLE_SIZE));
    });
});

describe("the names", () => {
    it("name every kind, setting, variant and form by a key the tables have", () => {
        const keys: WordKey[] = [
            ...KINDS.map((kind) => KIND_SUMMARY[kind]),
            ...NAMESPACE_CHOICES.map((choice) => NAMESPACE_WORD[choice]),
            ...LIST_SHAPES.map((shape) => SHAPE_WORD[shape]),
            ...FILE_TYPES.map((type) => FILE_WORD[type]),
            ...(["none", "braces", "urn"] as const).map((wrap) => WRAP_WORD[wrap]),
            ...(["rfc", "ncs", "microsoft", "future"] as Variant[]).map((variant) => VARIANT_WORD[variant]),
            ...(["lower", "upper", "braces", "urn", "hex", "base64", "decimal"] as FormId[]).map((id) => FORM_WORD[id]),
        ];
        for (const key of keys) expect(en, key).toHaveProperty(key);
    });

    it("say what a reading is, for every version field and the other kinds", () => {
        expect(readKindWords("v7")).toEqual({ key: "kindV7" });
        expect(readKindWords("v2")).toEqual({ key: "kindV2" });
        expect(readKindWords("v0")).toEqual({ key: "kindUnassigned", values: { number: "0" } });
        expect(readKindWords("v15")).toEqual({ key: "kindUnassigned", values: { number: "15" } });
        expect(readKindWords("nil")).toEqual({ key: "kindNil" });
        expect(readKindWords("other-variant")).toEqual({ key: "kindOther" });
        expect(readKindShort("v7")).toBe("v7");
        expect(readKindShort("max")).toBe("Max");
        expect(readKindShort("other-variant")).toBeNull();
    });
});

describe("the words shown", () => {
    it("are the table's, with placeholders filled", async () => {
        const words = new Shown("UTC");
        await words.show("ko");
        const ko = only(TABLES["../../src/ui/words/ko.ts"]!);
        for (const key of Object.keys(en) as WordKey[])
            if (placeholders(en[key]).length === 0) expect(words.t(key), key).toBe(ko[key]);
        expect(words.t("countOther", { count: "1,000" })).toBe("UUID 1,000개");
    });
});

describe.each(LANGUAGES)("what is shown in %s", (language) => {
    const own = (text: string) => (isRightToLeft(language) ? leftToRightRuns(text) : text);

    it("is the language's own words", async () => {
        const words = only(TABLES[`../../src/ui/words/${language}.ts`]!);
        const shown = new Shown("UTC");
        await shown.show(language);
        expect(shown.language).toBe(language);
        for (const key of Object.keys(en) as WordKey[])
            if (placeholders(en[key]).length === 0) expect(shown.t(key), key).toBe(own(words[key]));
    });

    it("is the language's own explanations", async () => {
        const explained = only(EXPLANATIONS[`../../src/ui/explain/${language}.ts`]!);
        const shown = new Explanations();
        await shown.show(language);
        const table = shown.table!;
        expect(texts(table).map(([at]) => at)).toEqual(texts(explained).map(([at]) => at));
        const written = new Map(texts(explained));
        for (const [at, text] of texts(table)) expect(text, at).toBe(own(written.get(at)!));
    });
});
