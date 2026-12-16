// The interface: Svelte components that draw the presentation's state, and the words they draw it in.

export { counted, fill, isolated, leftToRightRuns, localTime, runsIsolatedIn, withoutIsolates } from "./format";
export {
    FILE_WORD,
    FORM_WORD,
    KIND_NAME,
    KIND_SUMMARY,
    NAMESPACE_WORD,
    readKindShort,
    readKindWords,
    SHAPE_WORD,
    VARIANT_WORD,
    WRAP_WORD,
} from "./labels";
export type { AppButtonRowItem, AppFooter, PartProps } from "./props";
export { showApp, type AppParts, type LanguageSource } from "./show";
export { Words, type WordKey } from "./words.svelte";
