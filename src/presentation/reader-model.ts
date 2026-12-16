// The reading tab: what was pasted, the UUIDs found in it — the first thousand listed, the rest only counted — and what
// the one chosen says: its version and variant, the time written in it, its clock sequence and node, and the forms it
// can be written in. It decides what is shown; the interface only draws it.

import {
    base64Of,
    decimalOf,
    findAll,
    format,
    hexOf,
    PLAIN,
    read,
    type Found,
    type Reading,
    type Uuid,
    type Variant,
    type WrittenTime,
} from "$domain";
import { textDirection, type TextDirection } from "./direction";
import { Emitter } from "./emitter";
import type { FormId, ReadKind, UuidEvent } from "./events";
import { NOTICE_FOR, SETTLE_FOR } from "./generator-model";
import type { Clipboard, Timers } from "./ports";
import { fitsTheBox } from "./text-box";

/** The most UUIDs listed; the ones after are only counted. */
export const READ_LIMIT = 1000;

/** The time a UUID carries, ready to show. */
export interface TimeView {
    /** Since 1582 in 100-nanosecond intervals (versions 1 and 6), or Unix milliseconds (version 7). */
    readonly kind: "gregorian" | "unix";
    /** The Unix milliseconds — for the time where the reader is. */
    readonly ms: number;
    /**
     * In UTC as ISO 8601, to the digit the UUID holds: tenths of a microsecond for versions 1 and 6
     * (2022-02-22T19:22:22.0000000Z), milliseconds for version 7 (2022-02-22T19:22:22.000Z).
     */
    readonly utc: string;
}

/** A form the UUID chosen is written in, for copying. */
export interface FormView {
    readonly id: FormId;
    readonly text: string;
}

/** What the UUID chosen says. */
export interface DetailView {
    readonly written: string;
    readonly kind: ReadKind;
    readonly variant: Variant;
    /** The version field's number, when the variant is the standard's. */
    readonly version: number | null;
    readonly time: TimeView | null;
    /** Versions 1 and 6: the 14 bits, as a number and in hexadecimal (4 digits). */
    readonly clockSeq: { readonly value: number; readonly hex: string } | null;
    /** Versions 1 and 6: six bytes, a colon between each, and whether it says it was made at random. */
    readonly node: { readonly text: string; readonly random: boolean } | null;
    readonly forms: readonly FormView[];
}

/** A UUID found, in the list. */
export interface FoundRow {
    readonly written: string;
    readonly kind: ReadKind;
}

export interface ReaderView {
    readonly text: string;
    /** The box holds the text: it is not too long to lay out. Otherwise a card stands in for it. */
    readonly inBox: boolean;
    readonly direction: TextDirection;
    /** Nothing pasted; something without a UUID; UUIDs found. */
    readonly state: "empty" | "none" | "found";
    /** What was pasted is one line — when none is found, it is that line that is no UUID. */
    readonly oneLine: boolean;
    /** How many UUIDs were found. */
    readonly total: number;
    /** The first `READ_LIMIT` found. */
    readonly rows: readonly FoundRow[];
    /** How many were found beyond the rows. */
    readonly more: number;
    /** The list is shown: more than one was found. */
    readonly listed: boolean;
    readonly selected: number;
    readonly detail: DetailView | null;
    /** The form just copied. */
    readonly copied: FormId | null;
    readonly copyFailed: boolean;
}

const FORMS: readonly { readonly id: FormId; readonly text: (uuid: Uuid) => string }[] = [
    { id: "lower", text: (uuid) => format(uuid, PLAIN) },
    { id: "upper", text: (uuid) => format(uuid, { ...PLAIN, upper: true }) },
    { id: "braces", text: (uuid) => format(uuid, { ...PLAIN, wrap: "braces" }) },
    { id: "urn", text: (uuid) => format(uuid, { ...PLAIN, wrap: "urn" }) },
    { id: "hex", text: hexOf },
    { id: "base64", text: base64Of },
    { id: "decimal", text: decimalOf },
];

/** What a reading is, in a word: a version by its number, Nil or Max, or a variant not the standard's. */
export function kindOf(reading: Reading): ReadKind {
    if (reading.special !== null) return reading.special;
    return reading.variant === "rfc" && reading.version !== null ? `v${reading.version}` : "other-variant";
}

/** The time written, in UTC, to the digit the UUID holds. */
export function timeOf(time: WrittenTime): TimeView {
    const iso = new Date(time.ms).toISOString();
    return time.kind === "unix"
        ? { kind: "unix", ms: time.ms, utc: iso }
        : { kind: "gregorian", ms: time.ms, utc: `${iso.slice(0, -1)}${String(time.rest).padStart(4, "0")}Z` };
}

/** The node's six bytes, a colon between each. */
export const nodeText = (node: bigint): string => (node.toString(16).padStart(12, "0").match(/../g) ?? []).join(":");

export function detailOf(found: Found): DetailView {
    const reading = read(found.uuid);
    return {
        written: found.written,
        kind: kindOf(reading),
        variant: reading.variant,
        version: reading.version,
        time: reading.time === null ? null : timeOf(reading.time),
        clockSeq:
            reading.clockSeq === null
                ? null
                : { value: reading.clockSeq, hex: reading.clockSeq.toString(16).padStart(4, "0") },
        node: reading.node === null ? null : { text: nodeText(reading.node.value), random: reading.node.random },
        forms: FORMS.map((form) => ({ id: form.id, text: form.text(found.uuid) })),
    };
}

export class ReaderModel {
    readonly #clipboard: Clipboard;
    readonly #timers: Timers;
    readonly #out = new Emitter<ReaderView>();

    #text = "";
    #found: readonly Found[] = [];
    #rows: readonly FoundRow[] = [];
    #selected = 0;
    #detail: DetailView | null = null;
    #copied: FormId | null = null;
    #copyFailed = false;
    #stopNotice: (() => void) | null = null;
    #stopSettling: (() => void) | null = null;
    #view: ReaderView;

    constructor(clipboard: Clipboard, timers: Timers) {
        this.#clipboard = clipboard;
        this.#timers = timers;
        this.#view = this.#viewNow();
    }

    get view(): ReaderView {
        return this.#view;
    }

    subscribe(run: (view: ReaderView) => void): () => void {
        return this.#out.subscribe(this.#view, run);
    }

    onEvent(run: (event: UuidEvent) => void): () => void {
        return this.#out.onEvent(run);
    }

    /** Reads `text` — typed, pasted or dropped. What was found is counted once it stays the same a moment. */
    setText(text: string): void {
        if (text === this.#text) return;
        this.#text = text;
        this.#found = findAll(text);
        this.#rows = this.#found.slice(0, READ_LIMIT).map((found) => ({
            written: found.written,
            kind: kindOf(read(found.uuid)),
        }));
        this.#selected = 0;
        this.#detail = this.#found[0] === undefined ? null : detailOf(this.#found[0]);
        this.#forgetCopy();
        this.#publish();
        this.#stopSettling?.();
        this.#stopSettling =
            text.trim() === ""
                ? null
                : this.#timers.after(SETTLE_FOR, () => {
                      this.#stopSettling = null;
                      this.#out.send({
                          type: "read",
                          count: this.#found.length,
                          version: this.#rows[0]?.kind ?? "none",
                      });
                  });
    }

    clear(): void {
        this.setText("");
    }

    /** Shows what row `index` says. */
    select(index: number): void {
        const found = this.#found[index];
        if (found === undefined || index >= READ_LIMIT || index === this.#selected) return;
        this.#selected = index;
        this.#detail = detailOf(found);
        this.#forgetCopy();
        this.#publish();
    }

    /** Copies the UUID chosen in form `id`. Call it inside the press. */
    copy(id: FormId): void {
        const text = this.#detail?.forms.find((form) => form.id === id)?.text;
        if (text === undefined) return;
        void this.#clipboard.write(text).then((copied) => {
            this.#stopNotice?.();
            this.#copied = copied ? id : null;
            this.#copyFailed = !copied;
            this.#publish();
            // Counted once the browser has copied it — a refusal is not counted.
            if (copied) this.#out.send({ type: "copy_form", form: id });
            this.#stopNotice = this.#timers.after(NOTICE_FOR, () => {
                this.#forgetCopy();
                this.#publish();
            });
        });
    }

    dispose(): void {
        this.#stopNotice?.();
        this.#stopSettling?.();
        this.#out.clear();
    }

    #forgetCopy(): void {
        this.#stopNotice?.();
        this.#stopNotice = null;
        this.#copied = null;
        this.#copyFailed = false;
    }

    #viewNow(): ReaderView {
        const text = this.#text;
        const total = this.#found.length;
        return {
            text,
            inBox: fitsTheBox(text),
            direction: textDirection(text),
            state: text.trim() === "" ? "empty" : total === 0 ? "none" : "found",
            oneLine: !/[\r\n]/.test(text.trim()),
            total,
            rows: this.#rows,
            more: Math.max(0, total - READ_LIMIT),
            listed: total > 1,
            selected: this.#selected,
            detail: this.#detail,
            copied: this.#copied,
            copyFailed: this.#copyFailed,
        };
    }

    #publish(): void {
        this.#view = this.#viewNow();
        this.#out.tell(this.#view);
    }
}
