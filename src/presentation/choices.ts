// The preferences in force for one element, shared by its models: each changes its own part, and the whole is kept.

import type { Keeping, Preferences } from "$domain";

export class Choices {
    readonly #keeping: Keeping;
    #current: Preferences;

    constructor(keeping: Keeping) {
        this.#keeping = keeping;
        this.#current = keeping.load();
    }

    get current(): Preferences {
        return this.#current;
    }

    /** Changes `change`'s part of the preferences, keeps the whole, and gives it back. */
    update(change: Partial<Preferences>): Preferences {
        this.#current = { ...this.#current, ...change };
        this.#keeping.save(this.#current);
        return this.#current;
    }

    /**
     * Takes `change`'s part of what another tab kept, without keeping it again: that tab has kept it already, and a
     * save here would be heard there — two tabs that differ elsewhere would answer each other for ever.
     */
    adopt(change: Partial<Preferences>): Preferences {
        this.#current = { ...this.#current, ...change };
        return this.#current;
    }

    /** Hears preferences kept by another tab. */
    watch(listener: (preferences: Preferences) => void): () => void {
        return this.#keeping.watch(listener);
    }
}
