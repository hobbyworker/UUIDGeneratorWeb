// Stand-ins for the ports: random bytes read from a list (so a test knows them), a clock that says what it is told, the
// hashes from Node's crypto — an implementation of its own to check the hashing library against — and the page's
// clipboard, files, timers, kept preferences and address, in memory.

import { createHash } from "node:crypto";
import {
    fail,
    ok,
    type Clock,
    type FileType,
    type HashAlgorithm,
    type Kind,
    type NameHashes,
    type Preferences,
    type PreferencesStore,
    type RandomBytes,
    type Result,
    type Tab,
} from "$domain";
import type { Address, AddressPlace, Clipboard, Files, Timers } from "$presentation";

/** Random bytes that repeat `pattern` — or count 0, 1, 2… — and remember how many were asked for. */
export class FixedRandom implements RandomBytes {
    asked: number[] = [];
    constructor(private readonly pattern: readonly number[] = []) {}
    bytes(length: number): Uint8Array {
        this.asked.push(length);
        return Uint8Array.from({ length }, (_, at) =>
            this.pattern.length > 0 ? this.pattern[at % this.pattern.length]! : at & 0xff,
        );
    }
}

/** Random bytes from Node's generator. */
export class NodeRandom implements RandomBytes {
    bytes(length: number): Uint8Array {
        return Uint8Array.from(globalThis.crypto.getRandomValues(new Uint8Array(length)));
    }
}

export class SetClock implements Clock {
    constructor(public ms: number) {}
    now(): number {
        return this.ms;
    }
}

export class NodeHashes implements NameHashes {
    async digest(algorithm: HashAlgorithm, data: Uint8Array): Promise<Result<Uint8Array, never>> {
        return ok(Uint8Array.from(createHash(algorithm).update(data).digest()));
    }
}

/** A UUID's bytes, from its text. */
export const bytesFrom = (text: string): Uint8Array => Uint8Array.from(Buffer.from(text.replaceAll("-", ""), "hex"));

/** Hashes that cannot be computed — a page where the WebAssembly is refused. */
export class FailingHashes implements NameHashes {
    async digest(): Promise<Result<Uint8Array, "unavailable">> {
        return fail("unavailable");
    }
}

/** Time that moves only when told: `run` what is due after `ms` more milliseconds. */
export class ManualTimers implements Timers {
    #now = 0;
    #due: { at: number; run: () => void; stopped: boolean }[] = [];

    after(ms: number, run: () => void): () => void {
        const timer = { at: this.#now + ms, run, stopped: false };
        this.#due.push(timer);
        return () => {
            timer.stopped = true;
        };
    }

    pass(ms: number): void {
        this.#now += ms;
        const due = this.#due.filter((timer) => timer.at <= this.#now);
        this.#due = this.#due.filter((timer) => timer.at > this.#now);
        for (const timer of due) if (!timer.stopped) timer.run();
    }

    /** How many timers wait, not stopped. */
    get waiting(): number {
        return this.#due.filter((timer) => !timer.stopped).length;
    }
}

/** A clipboard that keeps what it was given — or refuses it. */
export class MemoryClipboard implements Clipboard {
    texts: string[] = [];
    constructor(public allows = true) {}
    async write(text: string): Promise<boolean> {
        if (this.allows) this.texts.push(text);
        return this.allows;
    }
}

export class MemoryFiles implements Files {
    saved: { texts: readonly string[]; type: FileType }[] = [];
    constructor(public allows = true) {}
    save(texts: readonly string[], type: FileType): boolean {
        if (this.allows) this.saved.push({ texts, type });
        return this.allows;
    }
}

/** Preferences kept in memory; `elsewhere` plays another tab saving its own. */
export class MemoryStore implements PreferencesStore {
    saved: Preferences | null;
    saves = 0;
    #listeners = new Set<(preferences: Preferences | null) => void>();
    constructor(kept: Preferences | null = null) {
        this.saved = kept;
    }
    load(): Preferences | null {
        return this.saved;
    }
    save(preferences: Preferences): void {
        this.saved = preferences;
        this.saves += 1;
    }
    watch(listener: (preferences: Preferences | null) => void): () => void {
        this.#listeners.add(listener);
        return () => this.#listeners.delete(listener);
    }
    elsewhere(preferences: Preferences): void {
        this.saved = preferences;
        for (const listener of this.#listeners) listener(preferences);
    }
}

/**
 * One storage that several tabs keep their preferences in, as localStorage is: a save that changes what is kept is heard
 * by every other tab, a moment later; a save of what is kept already is heard by none.
 */
export class SharedStore {
    saved: Preferences | null = null;
    saves = 0;
    readonly #tabs: Set<(preferences: Preferences | null) => void>[] = [];

    /** The store as one tab sees it. */
    tab(): PreferencesStore {
        const listeners = new Set<(preferences: Preferences | null) => void>();
        this.#tabs.push(listeners);
        return {
            load: () => this.saved,
            save: (preferences) => {
                this.saves += 1;
                if (JSON.stringify(preferences) === JSON.stringify(this.saved)) return;
                this.saved = preferences;
                for (const others of this.#tabs)
                    if (others !== listeners) for (const listener of others) setTimeout(() => listener(preferences), 0);
            },
            watch: (listener) => {
                listeners.add(listener);
                return () => listeners.delete(listener);
            },
        };
    }
}

/** An address that says `place` and keeps what is written to it. */
export class MemoryAddress implements Address {
    written: { tab: Tab; version: Kind | null }[] = [];
    constructor(public place: AddressPlace = { tab: null, version: null }) {}
    read(): AddressPlace {
        return this.place;
    }
    write(place: { readonly tab: Tab; readonly version: Kind | null }): void {
        this.written.push({ ...place });
        this.place = place;
    }
}

/** Lets the promises already settled run their callbacks. */
export const settle = (): Promise<void> => new Promise((done) => setTimeout(done, 0));
