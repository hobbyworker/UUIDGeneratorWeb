import { mount, unmount } from "svelte";
import { pickLanguage, type PageReading, type ToolModel, type UuidEvent } from "$presentation";
import App from "./App.svelte";
import type { AppButtonRowItem, AppFooter } from "./props";
import { Words } from "./words.svelte";

/** What says the page's language, and hears it change. */
export interface LanguageSource {
    read(): PageReading;
    watch(run: (reading: PageReading) => void): () => void;
}

/** What the interface is given to draw. */
export interface AppParts {
    readonly tool: ToolModel;
    readonly page: LanguageSource;
    /** The zone the reader's clock is in — "Asia/Seoul". */
    readonly timeZone: string;
    /** Hears each thing that happened — the element sends it to the page. */
    readonly send: (event: UuidEvent) => void;
    readonly buttonRowItem: AppButtonRowItem | null;
    readonly footer: AppFooter | null;
}

/** Draws the UUID generator in `target`, in the page's language, and gives back what takes it all away. */
export function showApp(target: ShadowRoot, parts: AppParts): () => void {
    const words = new Words(parts.timeZone);
    const follow = (reading: PageReading) => void words.show(pickLanguage(reading));
    follow(parts.page.read());
    const stopFollowing = parts.page.watch(follow);
    const stopSending = parts.tool.onEvent(parts.send);
    const app = mount(App, {
        target,
        props: {
            generator: parts.tool.generator,
            reader: parts.tool.reader,
            explain: parts.tool.explain,
            tabs: parts.tool.tabs,
            words,
            buttonRowItem: parts.buttonRowItem,
            footer: parts.footer,
        },
    });
    return () => {
        stopFollowing();
        stopSending();
        void unmount(app);
        parts.tool.dispose();
    };
}
