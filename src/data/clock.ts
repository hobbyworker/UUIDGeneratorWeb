// The time now — the shape of the domain's Clock port — and the zone the reader's clock is in, for the interface.

export class SystemClock {
    now(): number {
        return Date.now();
    }
}

/** What says the browser's time zone — Intl in a browser. */
export interface ZoneSource {
    readonly DateTimeFormat: new () => { resolvedOptions(): { timeZone: string } };
}

/** The zone the browser's clock is in: "Asia/Seoul". */
export const browserTimeZone = (intl: ZoneSource = Intl): string =>
    new intl.DateTimeFormat().resolvedOptions().timeZone;
