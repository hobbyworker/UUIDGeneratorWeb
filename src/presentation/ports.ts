// What the page asks of the outside, beyond the domain's use cases: the clipboard, files, time, the address. The data
// layer implements these by their shape — it cannot import this layer — and the composition root's compiler checks they
// fit.

import type { FileType, Kind, Tab } from "$domain";

/** Puts text on the clipboard. */
export interface Clipboard {
    /**
     * Copies `text`, saying whether the browser let it. Called inside the press that asked for it, before anything is
     * awaited — browsers copy only in the turn of the user's action. It never rejects: a refusal comes back as false.
     */
    write(text: string): Promise<boolean>;
}

/** Saves a list as a file. */
export interface Files {
    /** Saves `texts` as a file of `type`. Call it inside the press. Says whether the browser took it. */
    save(texts: readonly string[], type: FileType): boolean;
}

/** The page's own time: when a notice goes away, when typing has settled. */
export interface Timers {
    /** Runs `run` after `ms` milliseconds; gives back what stops it (harmless after it ran). */
    after(ms: number, run: () => void): () => void;
}

/** Where the address points: a tab and a version — each null when the address names none, or one it does not know. */
export interface AddressPlace {
    readonly tab: Tab | null;
    readonly version: Kind | null;
}

/** The page's address — the UUID generator keeps its place there, in parameters of its own, and touches no other. */
export interface Address {
    read(): AddressPlace;
    /** Puts `place` in the address, without a step in the history. Never throws. */
    write(place: { readonly tab: Tab; readonly version: Kind | null }): void;
}
