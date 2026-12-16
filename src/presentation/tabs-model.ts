// The three tabs: the one shown — the one the address names, else the one used last — turning to another, and the
// address kept in step: the tab, and the version made or explained.

import type { Kind, Tab } from "$domain";
import type { Choices } from "./choices";
import { Emitter } from "./emitter";
import type { UuidEvent } from "./events";
import type { ExplainModel } from "./explain-model";
import type { GeneratorModel } from "./generator-model";
import type { Address } from "./ports";

export interface TabsView {
    readonly tab: Tab;
}

export class TabsModel {
    readonly #generator: GeneratorModel;
    readonly #explain: ExplainModel;
    readonly #choices: Choices;
    readonly #address: Address;
    readonly #out = new Emitter<TabsView>();
    readonly #stops: readonly (() => void)[];
    #view: TabsView;
    /** Where the address was last put — or, until then, where the page opened. */
    #written: { tab: Tab; version: Kind | null };

    constructor(generator: GeneratorModel, explain: ExplainModel, choices: Choices, address: Address) {
        this.#generator = generator;
        this.#explain = explain;
        this.#choices = choices;
        this.#address = address;
        const place = address.read();
        const tab = place.tab ?? choices.current.tab;
        this.#view = { tab };
        if (tab !== choices.current.tab) choices.update({ tab });
        if (place.version !== null && tab === "generate") generator.choose(place.version, true);
        if (place.version !== null && tab === "explain") explain.show(place.version, true);
        // The address is left as it was found; what is chosen or explained afterwards, it follows.
        this.#written = { tab, version: this.#version() };
        this.#stops = [generator.subscribe(() => this.#follow()), explain.subscribe(() => this.#follow())];
    }

    get view(): TabsView {
        return this.#view;
    }

    subscribe(run: (view: TabsView) => void): () => void {
        return this.#out.subscribe(this.#view, run);
    }

    onEvent(run: (event: UuidEvent) => void): () => void {
        return this.#out.onEvent(run);
    }

    /** Turns to `tab`: kept for the next time, and in the address. */
    choose(tab: Tab): void {
        if (tab === this.#view.tab) return;
        this.#view = { tab };
        this.#choices.update({ tab });
        this.#follow();
        this.#out.tell(this.#view);
        this.#out.send({ type: "tab", tab });
    }

    /** Opens the explanations at `kind` — asked from the making tab. */
    explain(kind: Kind): void {
        this.choose("explain");
        this.#explain.show(kind);
    }

    dispose(): void {
        for (const stop of this.#stops) stop();
        this.#out.clear();
    }

    /** The version the tab shown is about: the one made, the one explained; none for reading. */
    #version(): Kind | null {
        const tab = this.#view.tab;
        return tab === "generate" ? this.#generator.view.kind : tab === "explain" ? this.#explain.view.focus : null;
    }

    #follow(): void {
        const place = { tab: this.#view.tab, version: this.#version() };
        if (place.tab === this.#written.tab && place.version === this.#written.version) return;
        this.#written = place;
        this.#address.write(place);
    }
}
