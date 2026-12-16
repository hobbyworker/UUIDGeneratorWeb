import { describe, expect, it } from "vitest";
import { DEFAULT_PREFERENCES, Generating, Keeping, type Preferences } from "$domain";
import { Choices, ExplainModel, GeneratorModel, TabsModel, type AddressPlace, type UuidEvent } from "$presentation";
import {
    ManualTimers,
    MemoryAddress,
    MemoryClipboard,
    MemoryFiles,
    MemoryStore,
    NodeHashes,
    NodeRandom,
    SetClock,
} from "../support/fakes";

function setUp(place: AddressPlace = { tab: null, version: null }, kept: Partial<Preferences> | null = null) {
    const store = new MemoryStore(kept === null ? null : { ...DEFAULT_PREFERENCES, ...kept });
    const choices = new Choices(new Keeping(store));
    const generating = new Generating(new NodeRandom(), new SetClock(0), new NodeHashes());
    const generator = new GeneratorModel(
        generating,
        choices,
        new MemoryClipboard(),
        new MemoryFiles(),
        new ManualTimers(),
    );
    const explain = new ExplainModel(generating);
    const address = new MemoryAddress(place);
    const tabs = new TabsModel(generator, explain, choices, address);
    const events: UuidEvent[] = [];
    for (const model of [generator, explain, tabs]) model.onEvent((event) => events.push(event));
    return { tabs, generator, explain, address, store, events };
}

describe("opening", () => {
    it("opens on the making tab the first time, and leaves the address alone", () => {
        const { tabs, address } = setUp();
        expect(tabs.view.tab).toBe("generate");
        expect(address.written).toEqual([]);
    });

    it("opens on the tab used last, when the address names none", () => {
        const { tabs } = setUp(undefined, { tab: "explain" });
        expect(tabs.view.tab).toBe("explain");
    });

    it("opens on the tab the address names, and keeps it as the last", () => {
        const { tabs, store, address } = setUp({ tab: "read", version: null }, { tab: "explain" });
        expect(tabs.view.tab).toBe("read");
        expect(store.saved?.tab).toBe("read");
        expect(address.written).toEqual([]);
    });

    it("makes the version the address names, without counting it", () => {
        const { generator, events, address } = setUp({ tab: "generate", version: "v7" });
        expect(generator.view.kind).toBe("v7");
        expect(generator.view.rows[0]?.[14]).toBe("7");
        expect(events).toEqual([]);
        expect(address.written).toEqual([]);
    });

    it("explains the version the address names, without counting it", () => {
        const { explain, generator, events } = setUp({ tab: "explain", version: "v1" });
        expect(explain.view.focus).toBe("v1");
        expect(generator.view.kind).toBe("v4");
        expect(events).toEqual([]);
    });
});

describe("turning", () => {
    it("puts the tab in the address, keeps it, and counts it", () => {
        const { tabs, address, store, events } = setUp();
        tabs.choose("read");
        expect(address.written).toEqual([{ tab: "read", version: null }]);
        expect(store.saved?.tab).toBe("read");
        expect(events).toEqual([{ type: "tab", tab: "read" }]);
        tabs.choose("read");
        expect(events).toHaveLength(1);
        tabs.choose("generate");
        expect(address.written.at(-1)).toEqual({ tab: "generate", version: "v4" });
    });

    it("keeps the version made in the address while the making tab is shown", () => {
        const { tabs, generator, address } = setUp();
        generator.choose("v6");
        expect(address.written).toEqual([{ tab: "generate", version: "v6" }]);
        tabs.choose("read");
        generator.choose("v7");
        expect(address.written.at(-1)).toEqual({ tab: "read", version: null });
    });

    it("opens the explanations' first page when the address names no version, and follows going back to it", () => {
        const { tabs, explain, address } = setUp({ tab: "explain", version: null });
        expect(explain.view.focus).toBeNull();
        explain.show("v7");
        expect(address.written.at(-1)).toEqual({ tab: "explain", version: "v7" });
        explain.overview();
        expect(address.written.at(-1)).toEqual({ tab: "explain", version: null });
        expect(tabs.view.tab).toBe("explain");
    });

    it("opens a version's explanation from the making tab", () => {
        const { tabs, explain, address, events } = setUp();
        tabs.explain("v5");
        expect(tabs.view.tab).toBe("explain");
        expect(explain.view.focus).toBe("v5");
        expect(address.written.at(-1)).toEqual({ tab: "explain", version: "v5" });
        expect(events).toEqual([
            { type: "tab", tab: "explain" },
            { type: "explain", version: "v5" },
        ]);
    });
});
