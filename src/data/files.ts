// A list of UUIDs saved as a file: its format (plain text, CSV, JSON) and the browser's download. The texts are UUIDs
// in the style chosen — ASCII, with no comma, quote or line break that would need escaping in any of these.

import { listOf, type FileType } from "$domain";

/** The file a list becomes: its content, its type and its name. Plain text and JSON are the lists copied as lines and
 * as a JSON array, with the line break a file ends with. */
export function fileOf(texts: readonly string[], type: FileType): { content: string; mime: string; name: string } {
    switch (type) {
        case "txt":
            return { content: `${listOf(texts, "lines")}\n`, mime: "text/plain;charset=utf-8", name: "uuids.txt" };
        case "csv":
            // RFC 4180: a header, then a record a line, each line ended with CR LF.
            return { content: `uuid\r\n${texts.join("\r\n")}\r\n`, mime: "text/csv;charset=utf-8", name: "uuids.csv" };
        case "json":
            return {
                content: `${listOf(texts, "json")}\n`,
                mime: "application/json;charset=utf-8",
                name: "uuids.json",
            };
    }
}

/** The parts of the page a download uses. */
export interface DownloadPage {
    createElement(tag: "a"): HTMLAnchorElement;
    readonly body: HTMLElement;
}

/** The parts of URL a download uses. */
export interface ObjectUrls {
    createObjectURL(blob: Blob): string;
    revokeObjectURL(url: string): void;
}

/** What runs something later — BrowserTimers in a browser. */
export interface LaterTimers {
    after(ms: number, run: () => void): () => void;
}

/** How long a downloaded file's address is kept after the download has started, before it is let go. */
export const KEEP_DOWNLOAD_FOR = 30_000;

/** Saves files with the browser's download — the shape of the presentation's Files port. */
export class BrowserFiles {
    readonly #page: DownloadPage;
    readonly #urls: ObjectUrls;
    readonly #timers: LaterTimers;

    /** `timers` let a file's address go once the download has started (KEEP_DOWNLOAD_FOR later). */
    constructor(page: DownloadPage, urls: ObjectUrls, timers: LaterTimers) {
        this.#page = page;
        this.#urls = urls;
        this.#timers = timers;
    }

    /** Saves `texts` as a `type` file. Call it inside the press. Says whether the browser took it. */
    save(texts: readonly string[], type: FileType): boolean {
        try {
            const file = fileOf(texts, type);
            const url = this.#urls.createObjectURL(new Blob([file.content], { type: file.mime }));
            const link = this.#page.createElement("a");
            link.href = url;
            link.download = file.name;
            link.rel = "noopener";
            this.#page.body.append(link);
            link.click();
            link.remove();
            this.#timers.after(KEEP_DOWNLOAD_FOR, () => this.#urls.revokeObjectURL(url));
            return true;
        } catch {
            return false;
        }
    }
}
