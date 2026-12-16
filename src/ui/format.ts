// How values go into the words: placeholders filled, numbers and times in the language shown, and runs of code kept
// left to right in a language written right to left. Pure, so the tests read them.

/** `text` with each `{name}` replaced by `values[name]`; a placeholder without a value stays as written. */
export function fill(text: string, values: Readonly<Record<string, string | number>> = {}): string {
    return text.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
        const value = values[name];
        return value === undefined ? placeholder : String(value);
    });
}

/** `count` in `locale`: "1,000". */
export const counted = (count: number, locale: string): string => new Intl.NumberFormat(locale).format(count);

/**
 * `ms` (Unix milliseconds) as a date and time in `timeZone` (the reader's, handed in), in `locale` — to the millisecond,
 * with the zone's name. A time no calendar of the browser can say comes back as null.
 */
export function localTime(ms: number, locale: string, timeZone: string): string | null {
    try {
        return new Intl.DateTimeFormat(locale, {
            timeZone,
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            fractionalSecondDigits: 3,
            timeZoneName: "short",
        }).format(ms);
    } catch {
        return null;
    }
}

const SUPERSCRIPT: Readonly<Record<string, string>> = {
    "-": "⁻",
    "0": "⁰",
    "1": "¹",
    "2": "²",
    "3": "³",
    "4": "⁴",
    "5": "⁵",
    "6": "⁶",
    "7": "⁷",
    "8": "⁸",
    "9": "⁹",
};

/** 10 to the power `exponent`, written with a raised exponent: "10¹⁸". */
export const tenTo = (exponent: number): string =>
    `10${[...String(exponent)].map((char) => SUPERSCRIPT[char] ?? char).join("")}`;

/** `value` (above 0) as a number times a power of ten, the number to two figures in `locale`: "2.7×10¹⁸". */
export function powerText(value: number, locale: string): string {
    const exponent = Math.floor(Math.log10(value) + 1e-9);
    const number = new Intl.NumberFormat(locale, { maximumSignificantDigits: 2 }).format(value / 10 ** exponent);
    return number === "1" ? tenTo(exponent) : `${number}×${tenTo(exponent)}`;
}

/** A chance in `locale`: a percentage from 0.1% up, a power of ten below — "9%", "9.4×10⁻⁸". */
export function chanceText(chance: number, locale: string): string {
    if (chance < 0.001) return powerText(chance, locale);
    // Short of certain is never rounded up to it: 0.99992 is "99.99%", not "100%".
    const nearlyCertain = chance >= 0.995 && chance < 1;
    return new Intl.NumberFormat(locale, { style: "percent", maximumSignificantDigits: nearlyCertain ? 4 : 2 }).format(
        nearlyCertain ? Math.floor(chance * 10_000) / 10_000 : chance,
    );
}

/** First-strong isolate and its pop: a value set into a right-to-left sentence keeps its own direction. */
const FSI = String.fromCharCode(0x2068);
const PDI = String.fromCharCode(0x2069);

/** `value` isolated for a sentence written right to left; as it is for one written left to right. */
export function isolated(value: string, rightToLeft: boolean): string {
    return rightToLeft ? `${FSI}${value}${PDI}` : value;
}
/** Left-to-right isolate: what it holds is laid out left to right, whatever the sentence around it. */
const LRI = String.fromCharCode(0x2066);

/** A word not written right to left — no Hebrew or Arabic letter, no isolate, none of the marks that join a sentence's
 * parts (quotes, dashes, arrows) — and the words after it, a space apart. */
const WORD = "[^\\s\\u0590-\\u08FF\\uFB1D-\\uFDFF\\uFE70-\\uFEFF\\u2066-\\u2069«»—←→↔]+";
const RUN = new RegExp(`${WORD}(?: ${WORD})*`, "g");

/** The sentence's own marks, where they meet a run: its full stop or comma after it, a colon right after a word. */
const SENTENCE_START = /^[.,:;!?]+/;
const SENTENCE_END = /[.,:;!?]+$/;
/** A sign between a run and the words written right to left around it: "32 + البايتات", "… أحرف / Base45". */
const SIGN_START = /^[+\-×÷=/·]+\s+/;
const SIGN_END = /\s+[+\-×÷=/·]+$/;
/** An entity's semicolon is the code's, not the sentence's: "&amp;." keeps "&amp;". */
const ENTITY = /&#?\w+;$/;

/** Where `run` has a parenthesis that opens or closes outside it — the sentence's, not the run's. */
function strayParentheses(run: string): readonly number[] {
    const open: number[] = [];
    const stray: number[] = [];
    for (let at = 0; at < run.length; at += 1) {
        if (run[at] === "(") open.push(at);
        else if (run[at] === ")" && open.pop() === undefined) stray.push(at);
    }
    return [...stray, ...open].sort((a, b) => a - b);
}

/** `piece` isolated left to right if it holds a letter, a digit or more than one sign — its spaces at either end
 * outside, and a sign at an end that meets words written right to left (`open`: the start, the end). */
function isolatedPiece(piece: string, open: { readonly start: boolean; readonly end: boolean }): string {
    let [, before = "", core = "", after = ""] = /^(\s*)(.*?)(\s*)$/su.exec(piece) ?? [];
    const start = open.start ? SIGN_START.exec(core) : null;
    if (start !== null) {
        before += start[0];
        core = core.slice(start[0].length);
    }
    const end = open.end ? SIGN_END.exec(core) : null;
    if (end !== null) {
        after = end[0] + after;
        core = core.slice(0, end.index);
    }
    // One sign alone reads the same either way; two can turn around ("\'" as "'\").
    const turns = /[\p{L}\p{N}]/u.test(core) || core.replace(/\s/g, "").length > 1;
    return turns ? `${before}${LRI}${core}${PDI}${after}` : piece;
}

/**
 * `text`, a sentence written right to left, with each run of numbers, code or left-to-right words in it isolated left to
 * right: "0–9", "⌈n ÷ 5⌉ × 8" and "\n" keep their order, where the sentence's direction would turn their numbers and signs
 * around. The sentence's own marks in a run stay outside it: a full stop after it, a colon right after the word before
 * it, a sign between it and the words around it, a parenthesis that opens or closes around words written right to left.
 */
export function leftToRightRuns(text: string): string {
    return text.replace(RUN, (run: string, at: number) => {
        let core = run;
        let before = "";
        let after = "";
        const attached = at > 0 && !/\s/.test(text[at - 1] ?? "");
        const start = attached ? SENTENCE_START.exec(core) : null;
        if (start !== null) {
            before = start[0];
            core = core.slice(before.length);
        }
        const end = text[at + run.length] === "»" ? null : SENTENCE_END.exec(core);
        if (end !== null) {
            const cut =
                core[end.index] === ";" && ENTITY.test(core.slice(0, end.index + 1)) ? end.index + 1 : end.index;
            after = core.slice(cut);
            core = core.slice(0, cut);
        }
        // Words written right to left before the run, or after it — a space between.
        const wordsBefore = !attached && text.slice(0, at).trim() !== "";
        const next = at + run.length;
        const wordsAfter = after === "" && /^\s+\S/.test(text.slice(next));
        let pieces = "";
        let from = 0;
        for (const stray of strayParentheses(core)) {
            pieces += isolatedPiece(core.slice(from, stray), { start: from > 0 || wordsBefore, end: true });
            pieces += core[stray];
            from = stray + 1;
        }
        return (
            before +
            pieces +
            isolatedPiece(core.slice(from), { start: from > 0 || wordsBefore, end: wordsAfter }) +
            after
        );
    });
}

/** `table` — texts in records and arrays, nothing else, as a language's words are — with the runs in each text isolated
 * by `leftToRightRuns`. A copy: the table itself is left as it is. */
export function runsIsolatedIn<Table>(table: Table): Table {
    return JSON.parse(JSON.stringify(table), (_key, value: unknown) =>
        typeof value === "string" ? leftToRightRuns(value) : value,
    );
}

/** `text` without the isolates `leftToRightRuns` put in — for what leaves the screen, as copied text does. */
export function withoutIsolates(text: string): string {
    return text.replace(/[\u2066-\u2069]/g, "");
}
