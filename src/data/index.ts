// The data layer: the domain's ports in the browser — random bytes, the clock, the hashes — and the presentation's:
// the clipboard, the page's language, timers.

export { BrowserRandom, RANDOM_LIMIT, type RandomSource } from "./random";
export { browserTimeZone, SystemClock, type ZoneSource } from "./clock";
export { WasmHashes } from "./hashes";
export { BUILD_VERSION } from "./build";
export { BrowserClipboard, type TextClipboard } from "./clipboard";
export { observeLanguage, PageLanguage, type LanguagePage, type LanguageReading } from "./page-language";
export { BrowserTimers } from "./timers";
export {
    LocalPreferences,
    PREFERENCES_KEY,
    readPreferences,
    writePreferences,
    type KeyValues,
    type StorageEvents,
} from "./preferences-store";
export { BrowserAddress, type PageHistory, type PageLocation } from "./address";
export { BrowserFiles, fileOf, KEEP_DOWNLOAD_FOR, type DownloadPage, type LaterTimers, type ObjectUrls } from "./files";
export {
    decoded,
    FILE_CODES,
    KIND_CODES,
    NAMESPACE_CODES,
    SHAPE_CODES,
    TAB_CODES,
    WRAP_CODES,
    type Codes,
} from "./codes";
