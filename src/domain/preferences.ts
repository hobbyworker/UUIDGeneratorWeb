// What someone chose that outlives the page: the version and how many, how UUIDs are written, copied and downloaded,
// which namespace versions 5 and 3 start from, and the tab used last. Never a UUID made or pasted, a name, a custom
// namespace typed, or the bits given to version 8.

import { isMany, KINDS, MAX_COUNT, type Kind, type NamespaceId } from "./generating";
import { LIST_SHAPES, type ListShape } from "./lists";
import { PLAIN, type Style, type Wrap } from "./text";

/** The file formats a list is downloaded as. */
export type FileType = "txt" | "csv" | "json";

export const FILE_TYPES: readonly FileType[] = ["txt", "csv", "json"];

/** The namespace a name is in: one the standard defines, or one typed. */
export type NamespaceChoice = NamespaceId | "custom";

export const NAMESPACE_CHOICES: readonly NamespaceChoice[] = ["dns", "url", "oid", "x500", "custom"];

/** The tabs: making, reading, the versions explained. */
export type Tab = "generate" | "read" | "explain";

export const TABS: readonly Tab[] = ["generate", "read", "explain"];

export interface Preferences {
    readonly kind: Kind;
    /** How many of a kind made many at once. */
    readonly count: number;
    readonly style: Style;
    readonly listShape: ListShape;
    readonly fileType: FileType;
    readonly namespace: NamespaceChoice;
    readonly tab: Tab;
}

/** Nothing kept: one version 4, written the standard's way, on the making tab. */
export const DEFAULT_PREFERENCES: Preferences = {
    kind: "v4",
    count: 1,
    style: PLAIN,
    listShape: "lines",
    fileType: "txt",
    namespace: "dns",
    tab: "generate",
};

/** Where preferences are kept. It reads what it can and gives null for nothing kept or nothing it understands. */
export interface PreferencesStore {
    load(): Preferences | null;
    save(preferences: Preferences): void;
    /** Hears preferences saved elsewhere (another tab); gives back what stops it. */
    watch(listener: (preferences: Preferences | null) => void): () => void;
}

/** Keeping preferences. */
export class Keeping {
    readonly #store: PreferencesStore;

    constructor(store: PreferencesStore) {
        this.#store = store;
    }

    /** What was kept, or the defaults. */
    load(): Preferences {
        return settled(this.#store.load());
    }

    save(preferences: Preferences): void {
        this.#store.save(settled(preferences));
    }

    /** Hears preferences saved in another tab. */
    watch(listener: (preferences: Preferences) => void): () => void {
        return this.#store.watch((preferences) => listener(settled(preferences)));
    }
}

const oneOf = <T extends string>(list: readonly T[], value: unknown, otherwise: T): T =>
    list.find((each) => each === value) ?? otherwise;

/** A count within 1 to MAX_COUNT, whole. */
export const countWithin = (count: number): number =>
    Number.isFinite(count) ? Math.min(Math.max(Math.trunc(count), 1), MAX_COUNT) : 1;

/** `preferences` made sound — every value one this tool knows, else its default. */
export function settled(preferences: Preferences | null): Preferences {
    if (!preferences) return DEFAULT_PREFERENCES;
    const wrap = oneOf<Wrap>(["none", "braces", "urn"], preferences.style.wrap, "none");
    return {
        kind: oneOf(KINDS, preferences.kind, DEFAULT_PREFERENCES.kind),
        count: countWithin(preferences.count),
        style: { upper: preferences.style.upper === true, hyphens: preferences.style.hyphens !== false, wrap },
        listShape: oneOf(LIST_SHAPES, preferences.listShape, DEFAULT_PREFERENCES.listShape),
        fileType: oneOf(FILE_TYPES, preferences.fileType, DEFAULT_PREFERENCES.fileType),
        namespace: oneOf(NAMESPACE_CHOICES, preferences.namespace, DEFAULT_PREFERENCES.namespace),
        tab: oneOf(TABS, preferences.tab, DEFAULT_PREFERENCES.tab),
    };
}

/** Whether a kind's count means anything — only kinds made many at once take one. */
export const takesCount = isMany;
