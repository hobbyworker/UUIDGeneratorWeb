// The page's address, through the browser's history — the shape of the presentation's Address port. The UUID
// generator's place is two query parameters of its own: `?tab=generate`, `?tab=read` or `?tab=explain` opens that tab,
// and `&version=v7` (v4 · v7 · v1 · v6 · v5 · v3 · v8 · nil · max) chooses that version on the making tab, or opens its
// part of the explanations. A value it does not know is as if absent. It is read, and written when someone changes the
// tab or the version, without a step in the history: every other parameter (the redirects' utm_* among them), the path
// and the fragment kept. A page that will not let it (a sandboxed frame, an opaque origin) throws; the address is then
// left as it is.

import type { Kind, Tab } from "$domain";
import { decoded, KIND_CODES, TAB_CODES } from "./codes";

const TAB = "tab";
const VERSION = "version";

/** The parts of the browser's location and history this uses. */
export interface PageLocation {
    readonly pathname: string;
    readonly search: string;
    readonly hash: string;
}

export interface PageHistory {
    readonly state: unknown;
    replaceState(state: unknown, unused: string, url: string): void;
}

/** The address of the page. */
export class BrowserAddress {
    readonly #location: PageLocation;
    readonly #history: PageHistory;

    constructor(location: PageLocation, history: PageHistory) {
        this.#location = location;
        this.#history = history;
    }

    read(): { tab: Tab | null; version: Kind | null } {
        const params = new URLSearchParams(this.#location.search);
        const tab = params.get(TAB);
        const version = params.get(VERSION)?.toLowerCase();
        return { tab: decoded(TAB_CODES, tab), version: decoded(KIND_CODES, version) };
    }

    write(place: { readonly tab: Tab; readonly version: Kind | null }): void {
        const params = new URLSearchParams(this.#location.search);
        params.set(TAB, TAB_CODES[place.tab]);
        if (place.version === null) params.delete(VERSION);
        else params.set(VERSION, KIND_CODES[place.version]);
        const search = `?${params.toString()}`;
        if (search === this.#location.search) return;
        try {
            // The page's own state is kept: a router of the page may keep something there.
            this.#history.replaceState(
                this.#history.state,
                "",
                `${this.#location.pathname}${search}${this.#location.hash}`,
            );
        } catch {
            // The page will not let the address change: the tab still turns, only the address stays.
        }
    }
}
