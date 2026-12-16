// What happened, for a page that counts it — the events the UUID generator sends out. Kinds and numbers, never a UUID
// made or pasted, a name, a namespace typed or the bits given to version 8.

import type { FileType, Kind, ListShape, NamespaceChoice, Tab } from "$domain";

/** A setting changed on the making tab. */
export type OptionName = "upper" | "hyphens" | "wrap" | "list" | "file" | "namespace";

/** What a reading found, by kind: a version ("v1"…"v8", "v0", "v9"…"v15"), Nil or Max, another variant, or none. */
export type ReadKind = `v${number}` | "nil" | "max" | "other-variant" | "none";

/**
 * What happened, for a page that counts it. `type` says what; the other keys are plain values, ready to be counted.
 */
export type UuidEvent =
    /**
     * UUIDs were made by someone's doing — a version chosen, the count changed, Make again pressed; for versions 5, 3
     * and 8, once what was typed has settled. Not the one made when the page opens.
     */
    | { readonly type: "generate"; readonly version: Kind; readonly count: number }
    /** Copied: one UUID, or all of them in `shape`. `count` is how many were copied. */
    | {
          readonly type: "copy";
          readonly target: "one" | "all";
          readonly shape: ListShape | "one";
          readonly count: number;
      }
    /** The list was downloaded as `format`. */
    | { readonly type: "download"; readonly format: FileType; readonly count: number }
    /** A setting changed; `value` is what it became ("true"/"false" for a switch). */
    | { readonly type: "option"; readonly option: OptionName; readonly value: string }
    /**
     * Something pasted was read, once it stayed the same a moment. `count` is how many UUIDs were found (0 for none);
     * `version` what the first was.
     */
    | { readonly type: "read"; readonly count: number; readonly version: ReadKind }
    /** One of the forms a read UUID is written in was copied. */
    | { readonly type: "copy_form"; readonly form: FormId }
    /** A tab was chosen. */
    | { readonly type: "tab"; readonly tab: Tab }
    /** A version's explanation was asked for — from its link, or from the making tab. */
    | { readonly type: "explain"; readonly version: Kind };

/** The forms a read UUID is shown in. */
export type FormId = "lower" | "upper" | "braces" | "urn" | "hex" | "base64" | "decimal";

export type { NamespaceChoice };
