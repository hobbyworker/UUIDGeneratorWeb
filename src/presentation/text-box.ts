// How long a text the reading box shows. Laying a text out takes a browser time that grows with it, and more for
// right-to-left writing or one long paragraph: two million Arabic letters pasted into a box hold Chrome for seconds.
// A longer text — a whole log, say — is held aside: the box gives way to a card with its length, and it is read all
// the same.

/** The longest text the box shows. */
export const BOX_HOLDS_UP_TO = 50_000;

/** The text box shows `text`: it is not too long to lay out. */
export function fitsTheBox(text: string): boolean {
    return text.length <= BOX_HOLDS_UP_TO;
}
