// How the domain's values are written where they outlive the page — the kept preferences and the address. Written out
// here, value by value, so that renaming a value in the domain cannot change what was kept or what a link says: such a
// change has to come here, where its cost is seen.

import type { FileType, Kind, ListShape, NamespaceChoice, Tab, Wrap } from "$domain";

/** A table of how each value of a domain type is written. */
export type Codes<Value extends string> = Readonly<Record<Value, string>>;

export const KIND_CODES: Codes<Kind> = {
    v4: "v4",
    v7: "v7",
    v1: "v1",
    v6: "v6",
    v5: "v5",
    v3: "v3",
    v8: "v8",
    nil: "nil",
    max: "max",
};

export const TAB_CODES: Codes<Tab> = { generate: "generate", read: "read", explain: "explain" };

export const WRAP_CODES: Codes<Wrap> = { none: "none", braces: "braces", urn: "urn" };

export const SHAPE_CODES: Codes<ListShape> = { lines: "lines", quoted: "quoted", json: "json", sql: "sql" };

export const FILE_CODES: Codes<FileType> = { txt: "txt", csv: "csv", json: "json" };

export const NAMESPACE_CODES: Codes<NamespaceChoice> = {
    dns: "dns",
    url: "url",
    oid: "oid",
    x500: "x500",
    custom: "custom",
};

/** The value written as `code`, or null for what is not one of the table's. */
export function decoded<Value extends string>(codes: Codes<Value>, code: unknown): Value | null {
    for (const [value, written] of Object.entries(codes) as [Value, string][]) if (written === code) return value;
    return null;
}
