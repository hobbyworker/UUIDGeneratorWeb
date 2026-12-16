import { describe, expect, it } from "vitest";
import {
    DEFAULT_PREFERENCES,
    FILE_TYPES,
    KINDS,
    LIST_SHAPES,
    NAMESPACE_CHOICES,
    TABS,
    type Preferences,
} from "$domain";
import {
    decoded,
    FILE_CODES,
    KIND_CODES,
    NAMESPACE_CODES,
    SHAPE_CODES,
    TAB_CODES,
    WRAP_CODES,
    type Codes,
    BrowserFiles,
    fileOf,
    KEEP_DOWNLOAD_FOR,
    LocalPreferences,
    PREFERENCES_KEY,
    readPreferences,
    writePreferences,
    type KeyValues,
    type StorageEvents,
} from "$data";

const CHOSEN: Preferences = {
    kind: "v7",
    count: 25,
    style: { upper: true, hyphens: false, wrap: "braces" },
    listShape: "sql",
    fileType: "csv",
    namespace: "custom",
    tab: "read",
};

/** CHOSEN as the first version wrote it — what a reader kept then must read the same now. */
const KEPT_BY_1_0_0 = {
    app: "uuid-generator",
    schema: 1,
    version: "1.0.0",
    kind: "v7",
    count: 25,
    upper: true,
    hyphens: false,
    wrap: "braces",
    listShape: "sql",
    fileType: "csv",
    namespace: "custom",
    tab: "read",
};

class MemoryStorage implements KeyValues {
    items = new Map<string, string>();
    getItem(key: string): string | null {
        return this.items.get(key) ?? null;
    }
    setItem(key: string, value: string): void {
        this.items.set(key, value);
    }
}

describe("preferences", () => {
    it("are kept under the service's key, in an envelope, and read back as they were", () => {
        const storage = new MemoryStorage();
        const store = new LocalPreferences(() => storage, null, "1.2.3");
        store.save(CHOSEN);
        const kept = JSON.parse(storage.items.get(PREFERENCES_KEY)!);
        expect(kept).toMatchObject({ app: "uuid-generator", schema: 1, version: "1.2.3" });
        expect(store.load()).toEqual(CHOSEN);
    });

    it("are kept in the form 1.0.0 kept them in: a key and a code each", () => {
        expect(JSON.parse(writePreferences(CHOSEN, "1.0.0"))).toEqual(KEPT_BY_1_0_0);
        expect(readPreferences(JSON.stringify(KEPT_BY_1_0_0))).toEqual(CHOSEN);
    });

    it("keep no UUID: a namespace typed stays out", () => {
        expect(writePreferences(CHOSEN, "1.0.0")).not.toMatch(/[0-9a-f]{8}-?[0-9a-f]{4}/i);
    });

    it("read nothing from another app's, another form's or what is not JSON — and each value not understood as the default", () => {
        expect(readPreferences(null)).toBeNull();
        expect(readPreferences("{")).toBeNull();
        expect(readPreferences(JSON.stringify({ app: "other", schema: 1 }))).toBeNull();
        expect(readPreferences(JSON.stringify({ app: "uuid-generator", schema: 2 }))).toBeNull();
        expect(
            readPreferences(
                JSON.stringify({ app: "uuid-generator", schema: 1, kind: "v2", count: 5000, wrap: "x", tab: "read" }),
            ),
        ).toEqual({ ...DEFAULT_PREFERENCES, count: 1000, tab: "read" });
    });

    it("go on without throwing where the storage is refused", () => {
        const refused = () => {
            throw new DOMException("denied", "SecurityError");
        };
        const store = new LocalPreferences(refused, null, "1.0.0");
        expect(store.load()).toBeNull();
        expect(() => store.save(CHOSEN)).not.toThrow();
    });

    it("hear what another tab keeps under the key, and only that", () => {
        const listeners = new Set<(event: StorageEvent) => void>();
        const events: StorageEvents = {
            addEventListener: (_type, listener) => listeners.add(listener),
            removeEventListener: (_type, listener) => listeners.delete(listener),
        };
        const heard: (Preferences | null)[] = [];
        const stop = new LocalPreferences(() => new MemoryStorage(), events, "1.0.0").watch((p) => heard.push(p));
        const tell = (key: string, newValue: string) =>
            listeners.forEach((listener) => listener({ key, newValue } as StorageEvent));
        tell("other:key", "x");
        tell(PREFERENCES_KEY, writePreferences(CHOSEN, "1.0.0"));
        expect(heard).toEqual([CHOSEN]);
        stop();
        expect(listeners.size).toBe(0);
    });
});

describe("files", () => {
    const rows = ["919108f7-52d1-4320-9bac-f847db4148a8", "017f22e2-79b0-7cc3-98c4-dc0c0c07398f"];

    it("are a line each, a CSV column under a heading, or a JSON array", () => {
        expect(fileOf(rows, "txt")).toEqual({
            content: `${rows[0]}\n${rows[1]}\n`,
            mime: "text/plain;charset=utf-8",
            name: "uuids.txt",
        });
        expect(fileOf(rows, "csv").content).toBe(`uuid\r\n${rows[0]}\r\n${rows[1]}\r\n`);
        expect(fileOf(rows, "csv").name).toBe("uuids.csv");
        expect(JSON.parse(fileOf(rows, "json").content)).toEqual(rows);
        expect(fileOf(rows, "json").name).toBe("uuids.json");
    });

    it("are saved through a link pressed, its address let go afterwards", () => {
        const clicked: string[] = [];
        const revoked: string[] = [];
        const later: { ms: number; run: () => void }[] = [];
        const files = new BrowserFiles(
            {
                createElement: () => {
                    const link = { download: "", href: "", click: () => clicked.push(`${link.download} ${link.href}`) };
                    return Object.assign(link, { remove() {} }) as unknown as HTMLAnchorElement;
                },
                body: { append() {} } as unknown as HTMLElement,
            },
            { createObjectURL: () => "blob:1", revokeObjectURL: (url) => revoked.push(url) },
            { after: (ms, run) => (later.push({ ms, run }), () => {}) },
        );
        expect(files.save(rows, "json")).toBe(true);
        expect(clicked).toEqual(["uuids.json blob:1"]);
        expect(revoked).toEqual([]);
        expect(later.map((timer) => timer.ms)).toEqual([KEEP_DOWNLOAD_FOR]);
        later.forEach((timer) => timer.run());
        expect(revoked).toEqual(["blob:1"]);
    });
});

describe("codes", () => {
    const tables: readonly [readonly string[], Codes<string>][] = [
        [KINDS, KIND_CODES],
        [TABS, TAB_CODES],
        [["none", "braces", "urn"], WRAP_CODES],
        [LIST_SHAPES, SHAPE_CODES],
        [FILE_TYPES, FILE_CODES],
        [NAMESPACE_CHOICES, NAMESPACE_CODES],
    ];

    it("write each of the domain's values in a code of its own, and read it back", () => {
        for (const [values, codes] of tables) {
            expect(Object.keys(codes).sort()).toEqual([...values].sort());
            expect(new Set(Object.values(codes)).size).toBe(values.length);
            for (const value of values) expect(decoded(codes, codes[value])).toBe(value);
        }
    });

    it("read what is not one of them as nothing", () => {
        expect(decoded(KIND_CODES, "v2")).toBeNull();
        expect(decoded(KIND_CODES, "V7")).toBeNull();
        expect(decoded(TAB_CODES, null)).toBeNull();
        expect(decoded(WRAP_CODES, 1)).toBeNull();
    });
});
