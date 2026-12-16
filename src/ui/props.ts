// What the UUID generator element gives the interface besides the models and the words: the parts a build of its own
// adds.

import type { Component } from "svelte";
import type { Language } from "$presentation";

/** What a build's part is given: the language the UUID generator is showing. */
export interface PartProps {
    language: Language;
}

/** A component drawn at the end of the row of tabs: a round button, say (the `icon-button` class), and what it opens. */
export type AppButtonRowItem = Component<PartProps>;

/** A component drawn at the bottom of the UUID generator, in its colours (the `--ug-*` properties). */
export type AppFooter = Component<PartProps>;
