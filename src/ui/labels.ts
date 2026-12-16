// Which words name what: each kind, setting, variant and form the models hold, by its key in the words — and the names
// that are the same in every language.

import type {
    FileType,
    FormId,
    Kind,
    ListShape,
    NamespaceChoice,
    Prompt,
    ReadKind,
    Variant,
    Wrap,
} from "$presentation";
import type { WordKey } from "./words.svelte";

/** The kinds' names — the same in every language. */
export const KIND_NAME: Readonly<Record<Kind, string>> = {
    v4: "v4",
    v7: "v7",
    v1: "v1",
    v6: "v6",
    v5: "v5",
    v3: "v3",
    v8: "v8",
    nil: "Nil",
    max: "Max",
};

export const KIND_SUMMARY: Readonly<Record<Kind, WordKey>> = {
    v4: "summaryV4",
    v7: "summaryV7",
    v1: "summaryV1",
    v6: "summaryV6",
    v5: "summaryV5",
    v3: "summaryV3",
    v8: "summaryV8",
    nil: "summaryNil",
    max: "summaryMax",
};

export const NAMESPACE_WORD: Readonly<Record<NamespaceChoice, WordKey>> = {
    dns: "namespaceDns",
    url: "namespaceUrl",
    oid: "namespaceOid",
    x500: "namespaceX500",
    custom: "namespaceCustom",
};

export const WRAP_WORD: Readonly<Record<Wrap, WordKey>> = {
    none: "wrapNone",
    braces: "wrapBraces",
    urn: "wrapUrn",
};

/** The line under the options. */
export const PROMPT_WORD: Readonly<Record<Prompt, WordKey>> = {
    hashUnavailable: "hashUnavailable",
    name: "waitingName",
    namespace: "waitingNamespace",
    custom: "waitingCustom",
};

export const SHAPE_WORD: Readonly<Record<ListShape, WordKey>> = {
    lines: "shapeLines",
    quoted: "shapeQuoted",
    json: "shapeJson",
    sql: "shapeSql",
};

export const FILE_WORD: Readonly<Record<FileType, WordKey>> = {
    txt: "typeTxt",
    csv: "typeCsv",
    json: "typeJson",
};

export const VARIANT_WORD: Readonly<Record<Variant, WordKey>> = {
    rfc: "variantRfc",
    ncs: "variantNcs",
    microsoft: "variantMicrosoft",
    future: "variantFuture",
};

export const FORM_WORD: Readonly<Record<FormId, WordKey>> = {
    lower: "formLower",
    upper: "formUpper",
    braces: "formBraces",
    urn: "formUrn",
    hex: "formHex",
    base64: "formBase64",
    decimal: "formDecimal",
};

const VERSION_WORD: Readonly<Record<string, WordKey>> = {
    v1: "kindV1",
    v2: "kindV2",
    v3: "kindV3",
    v4: "kindV4",
    v5: "kindV5",
    v6: "kindV6",
    v7: "kindV7",
    v8: "kindV8",
};

/** What a reading is, in words: the key and the values it takes. */
export function readKindWords(kind: ReadKind): { readonly key: WordKey; readonly values?: Record<string, string> } {
    if (kind === "nil") return { key: "kindNil" };
    if (kind === "max") return { key: "kindMax" };
    if (kind === "other-variant" || kind === "none") return { key: "kindOther" };
    const key = VERSION_WORD[kind];
    return key === undefined ? { key: "kindUnassigned", values: { number: kind.slice(1) } } : { key };
}

/** A UUID found, named short in the list — "v7", "Nil" — or null for one of another variant. */
export function readKindShort(kind: ReadKind): string | null {
    if (kind === "nil") return "Nil";
    if (kind === "max") return "Max";
    return kind === "other-variant" || kind === "none" ? null : kind;
}
