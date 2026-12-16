// The state that keeps time-based UUIDs from one page in order and apart. Each is an object the composition makes, so
// two elements on one page each keep their own (nothing here is shared by importing it).

import { gregorianOf } from "./time";

/** A rand_a counter's largest value: it is 12 bits. */
const MAX_COUNTER = 0xfff;

/**
 * Version 7's time and counter (RFC 9562, section 6.2, method 1 — a fixed-length counter in rand_a, right after the
 * time). Each new millisecond starts the counter at a random value whose top bit is 0 (0–2047), a guard against it
 * running over; the same millisecond — or a clock that went back — adds one. A batch of the most this tool makes at once
 * (1,000) cannot run over; were it to, the time moves a millisecond ahead and the counter starts again, as the standard
 * allows, because a page cannot wait for the clock.
 */
export class UnixSequence {
    #ms = -1;
    #counter = 0;

    /** The time and counter for the next UUID, given the clock's `now` and 2 random bytes for a new start. */
    next(now: number, random: Uint8Array): { readonly ms: number; readonly counter: number } {
        const start = (((random[0] ?? 0) << 8) | (random[1] ?? 0)) & 0x7ff;
        if (now > this.#ms) {
            this.#ms = now;
            this.#counter = start;
        } else if (this.#counter < MAX_COUNTER) {
            this.#counter += 1;
        } else {
            this.#ms += 1;
            this.#counter = start;
        }
        return { ms: this.#ms, counter: this.#counter };
    }
}

/**
 * Versions 1 and 6's time, in 100-nanosecond intervals. The clock gives milliseconds, so the UUIDs made within one
 * count up from it, one interval each (section 6.1, a high-resolution time simulated by a count). A time already given
 * is never given again, even when the clock goes back — so the clock sequence need not change (section 5.1).
 */
export class GregorianSequence {
    #last = -1n;

    next(now: number): bigint {
        const ticks = gregorianOf(now);
        this.#last = ticks > this.#last ? ticks : this.#last + 1n;
        return this.#last;
    }
}
