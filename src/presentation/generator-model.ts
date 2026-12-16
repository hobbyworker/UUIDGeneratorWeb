// The making tab: the version and how many, what versions 5, 3 and 8 are made from, how the UUIDs are written, copied
// and downloaded. It decides what is shown — the rows, why there are none, which settings apply — and the interface
// only draws it.

import {
    countWithin,
    format,
    isMany,
    listOf,
    MAX,
    NAMESPACES,
    NIL,
    ok,
    parse,
    type FileType,
    type Generating,
    type Kind,
    type ListShape,
    type NamespaceChoice,
    type NotUuid,
    type Preferences,
    type Result,
    type Style,
    type Uuid,
    type Wrap,
} from "$domain";
import type { Choices } from "./choices";
import { Emitter } from "./emitter";
import type { OptionName, UuidEvent } from "./events";
import type { Clipboard, Files, Timers } from "./ports";

/** How long "Copied" stays. */
export const NOTICE_FOR = 1500;

/** How long typing must stay still before what it made is counted. */
export const SETTLE_FOR = 1500;

/** Why there is no UUID to show: a name to type, a namespace to give, the bits of version 8 to give. */
export type Waiting = "name" | "namespace" | "custom";

/** The one line under the options: the hash that could not be computed, or what is still to be given — unless what was
 * typed for it already says what is wrong. */
export type Prompt = "hashUnavailable" | Waiting;

export interface GeneratorView {
    readonly kind: Kind;
    readonly count: number;
    /** The count applies: the kind is made many at once, each different. */
    readonly takesCount: boolean;
    readonly style: Style;
    /** A URN is always hyphenated: the switch for hyphens does nothing then. */
    readonly hyphensFixed: boolean;
    /** "No hyphens" is ticked: the hyphens are left out, and the wrap lets them be. */
    readonly noHyphens: boolean;
    readonly listShape: ListShape;
    readonly fileType: FileType;
    /** Versions 5 and 3: a namespace and a name are asked for. */
    readonly takesName: boolean;
    readonly namespace: NamespaceChoice;
    readonly namespaceText: string;
    /** What is wrong with the namespace typed — only when "custom" is chosen and something is typed. */
    readonly namespaceProblem: NotUuid | null;
    readonly name: string;
    /** Version 8: its bits are asked for. */
    readonly takesCustom: boolean;
    readonly custom: string;
    /** What is wrong with the bits typed for version 8 — only when something is typed. */
    readonly customProblem: NotUuid | null;
    /** Why there are no rows, when there are none and something is to be given. */
    readonly waiting: Waiting | null;
    /** The hash for versions 5 and 3 could not be computed on this page. */
    readonly hashUnavailable: boolean;
    /** The line shown under the options, if any. */
    readonly prompt: Prompt | null;
    /** The UUIDs, written in the style chosen. */
    readonly rows: readonly string[];
    /** Make again makes others: the kind gives a new UUID each time. */
    readonly canMakeAgain: boolean;
    /** What was just copied: a row, all of them, or nothing. */
    readonly copied: number | "all" | null;
    readonly copyFailed: boolean;
    readonly downloadFailed: boolean;
}

export class GeneratorModel {
    readonly #generating: Generating;
    readonly #choices: Choices;
    readonly #clipboard: Clipboard;
    readonly #files: Files;
    readonly #timers: Timers;
    readonly #out = new Emitter<GeneratorView>();
    readonly #stopWatching: () => void;

    #values: readonly Uuid[] = [];
    #namespaceText = "";
    #name = "";
    #custom = "";
    #hashUnavailable = false;
    /** Counts what was asked of the hashes, so that only the answer to the last is shown. */
    #asked = 0;
    #copied: number | "all" | null = null;
    #copyFailed = false;
    #downloadFailed = false;
    #stopNotice: (() => void) | null = null;
    #stopSettling: (() => void) | null = null;
    #view: GeneratorView;

    constructor(generating: Generating, choices: Choices, clipboard: Clipboard, files: Files, timers: Timers) {
        this.#generating = generating;
        this.#choices = choices;
        this.#clipboard = clipboard;
        this.#files = files;
        this.#timers = timers;
        this.#view = this.#viewNow();
        this.#make();
        // Another tab changed how UUIDs are written, copied or downloaded: follow it, without keeping it again. What is
        // made here stays.
        this.#stopWatching = choices.watch((kept) => {
            this.#choices.adopt({ style: kept.style, listShape: kept.listShape, fileType: kept.fileType });
            this.#publish();
        });
    }

    get view(): GeneratorView {
        return this.#view;
    }

    subscribe(run: (view: GeneratorView) => void): () => void {
        return this.#out.subscribe(this.#view, run);
    }

    onEvent(run: (event: UuidEvent) => void): () => void {
        return this.#out.onEvent(run);
    }

    /** Chooses `kind` and makes it. `quietly`: chosen by the address, not by someone's press — nothing is counted. */
    choose(kind: Kind, quietly = false): void {
        if (kind === this.#prefs.kind && this.#values.length > 0) return;
        this.#choices.update({ kind });
        this.#make();
        if (!quietly) this.#counted(true);
    }

    /** Sets how many are made at once (1 to 1,000) and makes them. */
    setCount(count: number): void {
        const within = countWithin(count);
        if (within === this.#prefs.count) return this.#publish();
        this.#choices.update({ count: within });
        if (isMany(this.#prefs.kind)) {
            this.#make();
            this.#counted(true);
        } else this.#publish();
    }

    /** Makes new ones of a kind that differs each time. */
    makeAgain(): void {
        if (!isMany(this.#prefs.kind)) return;
        this.#make();
        this.#counted(true);
    }

    setUpper(upper: boolean): void {
        this.#style({ upper }, "upper", String(upper));
    }

    setHyphens(hyphens: boolean): void {
        this.#style({ hyphens }, "hyphens", String(hyphens));
    }

    setWrap(wrap: Wrap): void {
        this.#style({ wrap }, "wrap", wrap);
    }

    setListShape(listShape: ListShape): void {
        if (listShape === this.#prefs.listShape) return;
        this.#choices.update({ listShape });
        this.#option("list", listShape);
    }

    setFileType(fileType: FileType): void {
        if (fileType === this.#prefs.fileType) return;
        this.#choices.update({ fileType });
        this.#option("file", fileType);
    }

    setNamespace(namespace: NamespaceChoice): void {
        if (namespace === this.#prefs.namespace) return;
        this.#choices.update({ namespace });
        this.#option("namespace", namespace);
        this.#make();
        this.#counted(false);
    }

    setNamespaceText(text: string): void {
        this.#namespaceText = text;
        this.#make();
        this.#counted(false);
    }

    setName(name: string): void {
        this.#name = name;
        this.#make();
        this.#counted(false);
    }

    setCustom(text: string): void {
        this.#custom = text;
        this.#make();
        this.#counted(false);
    }

    /** Copies row `index`. Call it inside the press. */
    copy(index: number): void {
        const text = this.#view.rows[index];
        if (text === undefined) return;
        this.#copy(text, index, { type: "copy", target: "one", shape: "one", count: 1 });
    }

    /** Copies every row, in the list shape chosen. Call it inside the press. */
    copyAll(): void {
        const rows = this.#view.rows;
        if (rows.length === 0) return;
        this.#copy(listOf(rows, this.#prefs.listShape), "all", {
            type: "copy",
            target: "all",
            shape: this.#prefs.listShape,
            count: rows.length,
        });
    }

    /** Saves every row as a file of the type chosen. Call it inside the press. */
    download(): void {
        const rows = this.#view.rows;
        if (rows.length === 0) return;
        this.#downloadFailed = !this.#files.save(rows, this.#prefs.fileType);
        this.#publish();
        if (!this.#downloadFailed)
            this.#out.send({ type: "download", format: this.#prefs.fileType, count: rows.length });
    }

    dispose(): void {
        this.#stopWatching();
        this.#stopNotice?.();
        this.#stopSettling?.();
        this.#asked += 1;
        this.#out.clear();
    }

    get #prefs(): Preferences {
        return this.#choices.current;
    }

    #style(change: Partial<Style>, option: OptionName, value: string): void {
        const style = { ...this.#prefs.style, ...change };
        if (
            style.upper === this.#prefs.style.upper &&
            style.hyphens === this.#prefs.style.hyphens &&
            style.wrap === this.#prefs.style.wrap
        )
            return;
        this.#choices.update({ style });
        this.#option(option, value);
    }

    #option(option: OptionName, value: string): void {
        this.#publish();
        this.#out.send({ type: "option", option, value });
    }

    /** The namespace for versions 5 and 3: one the standard defines, or the one typed. */
    #namespace(): Result<Uuid, NotUuid> {
        const chosen = this.#prefs.namespace;
        if (chosen !== "custom") return ok(NAMESPACES[chosen]);
        const typed = parse(this.#namespaceText);
        return typed.ok ? ok(typed.value.uuid) : typed;
    }

    /** Makes what the choices say, now or — for versions 5 and 3 — when the hash is computed. */
    #make(): void {
        const kind = this.#prefs.kind;
        this.#asked += 1;
        this.#hashUnavailable = false;
        this.#copied = null;
        this.#copyFailed = false;
        this.#downloadFailed = false;
        if (isMany(kind)) {
            const made = this.#generating.many(kind, this.#prefs.count);
            this.#values = made.ok ? made.value : [];
        } else if (kind === "nil" || kind === "max") {
            this.#values = [kind === "nil" ? NIL : MAX];
        } else if (kind === "v8") {
            const bits = parse(this.#custom);
            this.#values = bits.ok ? [this.#generating.custom(bits.value.uuid)] : [];
        } else {
            const namespace = this.#namespace();
            this.#values = [];
            if (namespace.ok && this.#name !== "") {
                const asked = this.#asked;
                void this.#generating.named(kind === "v5" ? 5 : 3, namespace.value, this.#name).then((made) => {
                    if (asked !== this.#asked) return;
                    this.#values = made.ok ? [made.value] : [];
                    this.#hashUnavailable = !made.ok;
                    this.#publish();
                });
            }
        }
        this.#publish();
    }

    /** Counts what was made — at once for a press, after typing settles for what is typed. */
    #counted(atOnce: boolean): void {
        this.#stopSettling?.();
        this.#stopSettling = null;
        const send = () => {
            if (this.#values.length > 0)
                this.#out.send({ type: "generate", version: this.#prefs.kind, count: this.#values.length });
        };
        if (atOnce) send();
        else this.#stopSettling = this.#timers.after(SETTLE_FOR, send);
    }

    /** Copies `text`; `counted` goes out once the browser has copied it — a refusal is not counted. */
    #copy(text: string, what: number | "all", counted: UuidEvent): void {
        void this.#clipboard.write(text).then((copied) => {
            this.#stopNotice?.();
            this.#copied = copied ? what : null;
            this.#copyFailed = !copied;
            this.#publish();
            if (copied) this.#out.send(counted);
            this.#stopNotice = this.#timers.after(NOTICE_FOR, () => {
                this.#copied = null;
                this.#copyFailed = false;
                this.#publish();
            });
        });
    }

    #viewNow(): GeneratorView {
        const prefs = this.#prefs;
        const kind = prefs.kind;
        const takesName = kind === "v5" || kind === "v3";
        const takesCustom = kind === "v8";
        const namespace = this.#namespace();
        const namespaceProblem =
            prefs.namespace === "custom" && this.#namespaceText.trim() !== "" && !namespace.ok ? namespace.error : null;
        const custom = parse(this.#custom);
        const customProblem = this.#custom.trim() !== "" && !custom.ok ? custom.error : null;
        const waiting: Waiting | null = takesName
            ? !namespace.ok
                ? "namespace"
                : this.#name === ""
                  ? "name"
                  : null
            : takesCustom && !custom.ok
              ? "custom"
              : null;
        const hyphensFixed = prefs.style.wrap === "urn";
        const problemShown =
            (waiting === "namespace" && namespaceProblem !== null) || (waiting === "custom" && customProblem !== null);
        return {
            kind,
            count: prefs.count,
            takesCount: isMany(kind),
            style: prefs.style,
            hyphensFixed,
            noHyphens: !prefs.style.hyphens && !hyphensFixed,
            listShape: prefs.listShape,
            fileType: prefs.fileType,
            takesName,
            namespace: prefs.namespace,
            namespaceText: this.#namespaceText,
            namespaceProblem,
            name: this.#name,
            takesCustom,
            custom: this.#custom,
            customProblem,
            waiting,
            hashUnavailable: this.#hashUnavailable,
            prompt: this.#hashUnavailable ? "hashUnavailable" : problemShown ? null : waiting,
            rows: this.#values.map((value) => format(value, prefs.style)),
            canMakeAgain: isMany(kind),
            copied: this.#copied,
            copyFailed: this.#copyFailed,
            downloadFailed: this.#downloadFailed,
        };
    }

    #publish(): void {
        this.#view = this.#viewNow();
        this.#out.tell(this.#view);
    }
}
