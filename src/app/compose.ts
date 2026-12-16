// The composition root — the one file that knows every layer. It only wires: the browser's side (data) behind the
// domain's ports and the presentation's — random bytes, the clock, the hashes, kept preferences, the clipboard, files,
// timers, the address — handed to the presentation's models, which the interface draws.

import { Generating, Keeping } from "$domain";
import {
    BrowserAddress,
    BrowserClipboard,
    BrowserFiles,
    BrowserRandom,
    BrowserTimers,
    browserTimeZone,
    BUILD_VERSION,
    LocalPreferences,
    observeLanguage,
    PageLanguage,
    SystemClock,
    WasmHashes,
} from "$data";
import { ToolModel } from "$presentation";
import { showApp, type AppButtonRowItem, type AppFooter } from "$ui";
import { EVENT } from "./names";

/** The parts a build of its own adds. */
export interface Slots {
    readonly buttonRowItem: AppButtonRowItem | null;
    readonly footer: AppFooter | null;
}

/** Puts the UUID generator together in `root` for the element `host`, and gives back what takes it apart. */
export const compose = (root: ShadowRoot, host: HTMLElement, slots: Slots): (() => void) =>
    showApp(root, {
        tool: new ToolModel({
            generating: new Generating(new BrowserRandom(crypto), new SystemClock(), new WasmHashes()),
            keeping: new Keeping(new LocalPreferences(() => localStorage, window, BUILD_VERSION)),
            clipboard: new BrowserClipboard(navigator.clipboard),
            files: new BrowserFiles(document, URL, new BrowserTimers()),
            timers: new BrowserTimers(),
            address: new BrowserAddress(location, history),
        }),
        page: new PageLanguage({
            host,
            root: document.documentElement,
            languages: navigator.languages,
            observe: observeLanguage,
        }),
        timeZone: browserTimeZone(),
        send: (detail) => host.dispatchEvent(new CustomEvent(EVENT, { detail, bubbles: true, composed: true })),
        ...slots,
    });
