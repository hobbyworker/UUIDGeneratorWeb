import { describe, expect, it } from "vitest";
import { DEFAULT_PREFERENCES, Generating, Keeping, listOf, type NameHashes, type Preferences } from "$domain";
import { Choices, GeneratorModel, NOTICE_FOR, SETTLE_FOR, type UuidEvent } from "$presentation";
import {
    FailingHashes,
    ManualTimers,
    MemoryClipboard,
    MemoryFiles,
    MemoryStore,
    NodeHashes,
    SharedStore,
    NodeRandom,
    SetClock,
    settle,
} from "../support/fakes";

const LOWER = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const ANY_UUID = /[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}/i;

function setUp(kept: Partial<Preferences> | null = null, hashes: NameHashes = new NodeHashes()) {
    const store = new MemoryStore(kept === null ? null : { ...DEFAULT_PREFERENCES, ...kept });
    const timers = new ManualTimers();
    const clipboard = new MemoryClipboard();
    const files = new MemoryFiles();
    const clock = new SetClock(Date.UTC(2026, 11, 16, 9, 30));
    const model = new GeneratorModel(
        new Generating(new NodeRandom(), clock, hashes),
        new Choices(new Keeping(store)),
        clipboard,
        files,
        timers,
    );
    const events: UuidEvent[] = [];
    model.onEvent((event) => events.push(event));
    return { model, store, timers, clipboard, files, clock, events };
}

describe("opening", () => {
    it("shows one version 4 UUID, in lower case with hyphens, and counts nothing", () => {
        const { model, events } = setUp();
        expect(model.view.kind).toBe("v4");
        expect(model.view.rows).toHaveLength(1);
        expect(model.view.rows[0]).toMatch(LOWER);
        expect(model.view.rows[0]?.[14]).toBe("4");
        expect(events).toEqual([]);
    });

    it("makes the version and count kept last time", () => {
        const { model } = setUp({ kind: "v7", count: 5 });
        expect(model.view.rows).toHaveLength(5);
        expect(model.view.rows.every((row) => row[14] === "7")).toBe(true);
        expect([...model.view.rows].sort()).toEqual(model.view.rows);
    });

    it("leaves versions 5, 3 and 8 empty: nothing typed yet", () => {
        for (const kind of ["v5", "v3"] as const) {
            const { model } = setUp({ kind });
            expect(model.view.rows).toEqual([]);
            expect(model.view.waiting).toBe("name");
            expect(model.view.takesName).toBe(true);
        }
        const { model } = setUp({ kind: "v8" });
        expect(model.view.rows).toEqual([]);
        expect(model.view.waiting).toBe("custom");
        expect(model.view.customProblem).toBeNull();
    });
});

describe("choosing", () => {
    it("makes the version chosen, keeps it, and counts it", () => {
        const { model, store, events } = setUp();
        model.choose("v7");
        expect(model.view.rows[0]?.[14]).toBe("7");
        expect(store.saved?.kind).toBe("v7");
        expect(events).toEqual([{ type: "generate", version: "v7", count: 1 }]);
    });

    it("chosen quietly — by the address — counts nothing", () => {
        const { model, events } = setUp();
        model.choose("v1", true);
        expect(model.view.rows[0]?.[14]).toBe("1");
        expect(events).toEqual([]);
    });

    it("keeps the count within 1 to 1,000", () => {
        const { model } = setUp();
        model.setCount(10);
        expect(model.view.rows).toHaveLength(10);
        model.setCount(5000);
        expect(model.view.count).toBe(1000);
        expect(model.view.rows).toHaveLength(1000);
        expect(new Set(model.view.rows).size).toBe(1000);
        model.setCount(Number.NaN);
        expect(model.view.count).toBe(1);
        model.setCount(2.7);
        expect(model.view.count).toBe(2);
    });

    it("Make again makes others; Nil and Max are made once and take no count", () => {
        const { model, events } = setUp({ count: 3 });
        const before = model.view.rows;
        model.makeAgain();
        expect(model.view.rows).toHaveLength(3);
        expect(model.view.rows.some((row) => before.includes(row))).toBe(false);
        expect(events).toEqual([{ type: "generate", version: "v4", count: 3 }]);
        model.choose("nil");
        expect(model.view.rows).toEqual(["00000000-0000-0000-0000-000000000000"]);
        expect(model.view.takesCount).toBe(false);
        expect(model.view.canMakeAgain).toBe(false);
        model.choose("max");
        expect(model.view.rows).toEqual(["ffffffff-ffff-ffff-ffff-ffffffffffff"]);
    });
});

describe("how they are written", () => {
    it("follows the style chosen, and a URN keeps its hyphens", () => {
        const { model, events, store } = setUp({ kind: "max" });
        model.setUpper(true);
        expect(model.view.rows).toEqual(["FFFFFFFF-FFFF-FFFF-FFFF-FFFFFFFFFFFF"]);
        model.setHyphens(false);
        expect(model.view.rows).toEqual(["FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF"]);
        model.setWrap("braces");
        expect(model.view.rows).toEqual(["{FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF}"]);
        expect(model.view.noHyphens).toBe(true);
        model.setWrap("urn");
        expect(model.view.hyphensFixed).toBe(true);
        expect(model.view.noHyphens).toBe(false);
        expect(model.view.rows).toEqual(["urn:uuid:FFFFFFFF-FFFF-FFFF-FFFF-FFFFFFFFFFFF"]);
        expect(store.saved?.style).toEqual({ upper: true, hyphens: false, wrap: "urn" });
        expect(events).toEqual([
            { type: "option", option: "upper", value: "true" },
            { type: "option", option: "hyphens", value: "false" },
            { type: "option", option: "wrap", value: "braces" },
            { type: "option", option: "wrap", value: "urn" },
        ]);
    });

    it("follows what another tab chose of the style, the list and the file — not its version", () => {
        const { model, store } = setUp();
        store.elsewhere({ ...DEFAULT_PREFERENCES, kind: "max", style: { upper: true, hyphens: true, wrap: "none" } });
        expect(model.view.kind).toBe("v4");
        expect(model.view.style.upper).toBe(true);
        expect(model.view.rows[0]).toBe(model.view.rows[0]?.toUpperCase());
    });

    it("does not keep again what it heard: two tabs that differ do not answer each other", async () => {
        const shared = new SharedStore();
        const tab = () =>
            new GeneratorModel(
                new Generating(new NodeRandom(), new SetClock(Date.UTC(2026, 11, 16)), new NodeHashes()),
                new Choices(new Keeping(shared.tab())),
                new MemoryClipboard(),
                new MemoryFiles(),
                new ManualTimers(),
            );
        const [a, b] = [tab(), tab()];
        b.choose("v7");
        await settle();
        const before = shared.saves;
        a.setUpper(true);
        for (let n = 0; n < 5; n += 1) await settle();
        expect(b.view.style.upper).toBe(true);
        expect(b.view.kind).toBe("v7");
        expect(a.view.kind).toBe("v4");
        expect(shared.saves).toBe(before + 1);
        // What b keeps next carries what it followed.
        b.setWrap("braces");
        for (let n = 0; n < 5; n += 1) await settle();
        expect(shared.saved?.style).toEqual({ upper: true, hyphens: true, wrap: "braces" });
        expect(a.view.style.wrap).toBe("braces");
        expect(shared.saves).toBe(before + 2);
    });
});

describe("versions 5 and 3", () => {
    it("make the standard's examples once the name is typed, and count them once it settles", async () => {
        const { model, events, timers } = setUp({ kind: "v5" });
        model.setName("www.example.com");
        await settle();
        expect(model.view.rows).toEqual(["2ed6657d-e927-568b-95e1-2665a8aea6a2"]);
        expect(model.view.waiting).toBeNull();
        expect(events).toEqual([]);
        timers.pass(SETTLE_FOR);
        expect(events).toEqual([{ type: "generate", version: "v5", count: 1 }]);
        model.choose("v3");
        await settle();
        expect(model.view.rows).toEqual(["5df41881-3aed-3515-88a7-2f4a814cf09e"]);
    });

    it("show only the answer to the last name typed", async () => {
        const { model, timers, events } = setUp({ kind: "v5" });
        model.setName("www.example.co");
        model.setName("www.example.com");
        await settle();
        expect(model.view.rows).toEqual(["2ed6657d-e927-568b-95e1-2665a8aea6a2"]);
        timers.pass(SETTLE_FOR);
        expect(events).toHaveLength(1);
    });

    it("take a namespace typed, and say what is wrong with one that is no UUID", async () => {
        const { model, store } = setUp({ kind: "v5" });
        model.setNamespace("custom");
        model.setName("www.example.com");
        expect(model.view.waiting).toBe("namespace");
        expect(model.view.prompt).toBe("namespace");
        expect(model.view.namespaceProblem).toBeNull();
        model.setNamespaceText("6ba7b810-9dad-11d1-80b4");
        expect(model.view.namespaceProblem).toBe("not-uuid");
        // What is wrong with it is said beside it: the line under the options gives way.
        expect(model.view.prompt).toBeNull();
        model.setNamespaceText(" {6BA7B810-9DAD-11D1-80B4-00C04FD430C8} ");
        await settle();
        expect(model.view.rows).toEqual(["2ed6657d-e927-568b-95e1-2665a8aea6a2"]);
        expect(store.saved?.namespace).toBe("custom");
        expect(JSON.stringify(store.saved)).not.toMatch(ANY_UUID);
    });

    it("say so when the hash cannot be computed", async () => {
        const { model } = setUp({ kind: "v5" }, new FailingHashes());
        model.setName("www.example.com");
        await settle();
        expect(model.view.rows).toEqual([]);
        expect(model.view.hashUnavailable).toBe(true);
        expect(model.view.prompt).toBe("hashUnavailable");
    });

    it("hash an empty name to nothing: a name is asked for", async () => {
        const { model } = setUp({ kind: "v3" });
        model.setName("");
        await settle();
        expect(model.view.rows).toEqual([]);
        expect(model.view.waiting).toBe("name");
        expect(model.view.prompt).toBe("name");
    });
});

describe("version 8", () => {
    it("writes the version and variant over the bits given", () => {
        const { model } = setUp({ kind: "v8" });
        expect(model.view.prompt).toBe("custom");
        model.setCustom("zz");
        expect(model.view.customProblem).toBe("not-uuid");
        expect(model.view.prompt).toBeNull();
        model.setCustom("ffffffffffffffffffffffffffffffff");
        expect(model.view.rows).toEqual(["ffffffff-ffff-8fff-bfff-ffffffffffff"]);
        model.setCustom("00000000-0000-0000-0000-000000000000");
        expect(model.view.rows).toEqual(["00000000-0000-8000-8000-000000000000"]);
    });
});

describe("copying and downloading", () => {
    it("copies a row, says so a moment, and counts it", async () => {
        const { model, clipboard, timers, events } = setUp({ count: 2 });
        model.copy(1);
        await settle();
        expect(clipboard.texts).toEqual([model.view.rows[1]]);
        expect(model.view.copied).toBe(1);
        timers.pass(NOTICE_FOR);
        expect(model.view.copied).toBeNull();
        expect(events).toEqual([{ type: "copy", target: "one", shape: "one", count: 1 }]);
    });

    it("copies all in the list shape chosen", async () => {
        const { model, clipboard, events } = setUp({ count: 3 });
        model.setListShape("sql");
        model.copyAll();
        await settle();
        expect(clipboard.texts).toEqual([listOf(model.view.rows, "sql")]);
        expect(model.view.copied).toBe("all");
        expect(events.at(-1)).toEqual({ type: "copy", target: "all", shape: "sql", count: 3 });
    });

    it("says when the browser refused to copy, and counts no copy", async () => {
        const { model, clipboard, events } = setUp();
        clipboard.allows = false;
        model.copyAll();
        model.copy(0);
        await settle();
        expect(model.view.copyFailed).toBe(true);
        expect(model.view.copied).toBeNull();
        expect(events.filter((event) => event.type === "copy")).toEqual([]);
    });

    it("downloads the rows as the file type chosen, or says it could not", () => {
        const { model, files, events } = setUp({ count: 4 });
        model.setFileType("json");
        model.download();
        expect(files.saved).toEqual([{ texts: model.view.rows, type: "json" }]);
        expect(events.at(-1)).toEqual({ type: "download", format: "json", count: 4 });
        files.allows = false;
        model.download();
        expect(model.view.downloadFailed).toBe(true);
    });

    it("never says a UUID, a name or a namespace in what it counts", async () => {
        const { model, events, timers } = setUp({ count: 2 });
        model.copy(0);
        model.copyAll();
        model.download();
        model.choose("v5");
        model.setNamespace("custom");
        model.setNamespaceText("6ba7b810-9dad-11d1-80b4-00c04fd430c8");
        model.setName("secret name");
        await settle();
        timers.pass(SETTLE_FOR);
        expect(events.length).toBeGreaterThan(4);
        expect(JSON.stringify(events)).not.toMatch(ANY_UUID);
        expect(JSON.stringify(events)).not.toContain("secret");
    });
});
