// A UUID as text: written out in the forms people paste into code, and read back from any of them (RFC 9562, section 4:
// 8-4-4-4-12 hexadecimal digits, either case on output, any case on input; the URN form `urn:uuid:`).

import { fail, ok, type Result } from "./result";
import { bytesOf, uuidOf, type Uuid } from "./uuid";

/** What goes around the digits. */
export type Wrap = "none" | "braces" | "urn";

/** How a UUID is written. A URN is always hyphenated — its syntax is the 8-4-4-4-12 form. */
export interface Style {
    readonly upper: boolean;
    readonly hyphens: boolean;
    readonly wrap: Wrap;
}

/** The standard's form: lower case, hyphenated, nothing around. */
export const PLAIN: Style = { upper: false, hyphens: true, wrap: "none" };

/** The 32 hexadecimal digits, lower case. */
export const hexOf = (uuid: Uuid): string => uuid.toString(16).padStart(32, "0");

const hyphenated = (hex: string): string =>
    `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;

/** `uuid` written in `style`. Case changes ignore the language: these are digits, never words. */
export function format(uuid: Uuid, style: Style): string {
    const hex = style.upper ? hexOf(uuid).toUpperCase() : hexOf(uuid);
    const body = style.hyphens || style.wrap === "urn" ? hyphenated(hex) : hex;
    return style.wrap === "braces" ? `{${body}}` : style.wrap === "urn" ? `urn:uuid:${body}` : body;
}

/** The case a pasted UUID was written in; `none` when it has no letter at all. */
export type Case = "lower" | "upper" | "mixed" | "none";

/** How a pasted UUID was written. */
export interface Form {
    readonly hyphens: boolean;
    readonly wrap: Wrap;
    readonly case: Case;
}

/** Why a text is not a UUID: nothing in it, or something else. */
export type NotUuid = "empty" | "not-uuid";

const HYPHENATED = "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}";
const DIGITS = "[0-9a-fA-F]{32}";
// A URN is hyphenated only; braces go around either form, as `format` writes them.
const WHOLE = new RegExp(
    `^(?:[uU][rR][nN]:[uU][uU][iI][dD]:(?<u>${HYPHENATED})|\\{(?<b>${HYPHENATED}|${DIGITS})\\}|(?<h>${HYPHENATED}|${DIGITS}))$`,
);

const caseOf = (digits: string): Case => {
    const lower = /[a-f]/.test(digits);
    const upper = /[A-F]/.test(digits);
    return lower && upper ? "mixed" : lower ? "lower" : upper ? "upper" : "none";
};

/** Reads one UUID — the whole text but the spaces around it — in any of the forms `format` writes, in any case. */
export function parse(text: string): Result<{ readonly uuid: Uuid; readonly form: Form }, NotUuid> {
    const trimmed = text.trim();
    if (trimmed === "") return fail("empty");
    const found = WHOLE.exec(trimmed)?.groups;
    const digits = found?.["u"] ?? found?.["b"] ?? found?.["h"];
    if (!found || digits === undefined) return fail("not-uuid");
    const wrap: Wrap = found["u"] !== undefined ? "urn" : found["b"] !== undefined ? "braces" : "none";
    return ok({
        uuid: uuidOf(BigInt(`0x${digits.replaceAll("-", "")}`)),
        form: { hyphens: digits.includes("-"), wrap, case: caseOf(digits) },
    });
}

/** A UUID found in a longer text, and the text it was written as. */
export interface Found {
    readonly uuid: Uuid;
    readonly written: string;
}

// In running text only the hyphenated form is a UUID (braced, or as a URN, too) — 32 digits alone are as likely a hash.
// A line that is nothing but a UUID is one in any form. A UUID found may not touch more letters, digits or a hyphen.
const IN_TEXT = new RegExp(
    `(?<![0-9A-Za-z-])(?:[uU][rR][nN]:[uU][uU][iI][dD]:${HYPHENATED}|\\{${HYPHENATED}\\}|${HYPHENATED})(?![0-9A-Za-z-])`,
    "g",
);

/** Every UUID in `text`, in order: lines that are a UUID in any form, and hyphenated ones anywhere. */
export function findAll(text: string): readonly Found[] {
    const found: Found[] = [];
    for (const line of text.split(/\r\n|\r|\n/)) {
        const whole = parse(line);
        if (whole.ok) found.push({ uuid: whole.value.uuid, written: line.trim() });
        else
            for (const match of line.matchAll(IN_TEXT)) {
                const read = parse(match[0]);
                if (read.ok) found.push({ uuid: read.value.uuid, written: match[0] });
            }
    }
    return found;
}

const BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/** The 16 bytes in Base64 (RFC 4648, section 4) — 24 characters, the last two `=`. */
export function base64Of(uuid: Uuid): string {
    const bytes = bytesOf(uuid);
    let out = "";
    for (let at = 0; at < 16; at += 3) {
        const a = bytes[at] ?? 0;
        const b = bytes[at + 1];
        const c = bytes[at + 2];
        const group = (a << 16) | ((b ?? 0) << 8) | (c ?? 0);
        out += BASE64[(group >> 18) & 63]! + BASE64[(group >> 12) & 63]!;
        out += b === undefined ? "=" : BASE64[(group >> 6) & 63]!;
        out += c === undefined ? "=" : BASE64[group & 63]!;
    }
    return out;
}

/** The 128 bits as one unsigned decimal number. */
export const decimalOf = (uuid: Uuid): string => uuid.toString(10);

/**
 * A text as UTF-8 bytes — how a name becomes the bytes versions 3 and 5 hash. The standard leaves the bytes to the
 * namespace's conventions (section 6.5); UTF-8 is what other implementations use. A lone surrogate, which is no
 * character, becomes U+FFFD, as the browser's TextEncoder does.
 */
export function utf8Of(text: string): Uint8Array {
    const out: number[] = [];
    for (const character of text) {
        let code = character.codePointAt(0) ?? 0xfffd;
        if (code >= 0xd800 && code <= 0xdfff) code = 0xfffd;
        if (code < 0x80) out.push(code);
        else if (code < 0x800) out.push(0xc0 | (code >> 6), 0x80 | (code & 63));
        else if (code < 0x10000) out.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 63), 0x80 | (code & 63));
        else out.push(0xf0 | (code >> 18), 0x80 | ((code >> 12) & 63), 0x80 | ((code >> 6) & 63), 0x80 | (code & 63));
    }
    return Uint8Array.from(out);
}
