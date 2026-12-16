import { describe, expect, it } from "vitest";
import { ReaderModel, READ_LIMIT, SETTLE_FOR, NOTICE_FOR, type UuidEvent } from "$presentation";
import { ManualTimers, MemoryClipboard, settle } from "../support/fakes";

function setUp() {
    const timers = new ManualTimers();
    const clipboard = new MemoryClipboard();
    const model = new ReaderModel(clipboard, timers);
    const events: UuidEvent[] = [];
    model.onEvent((event) => events.push(event));
    return { model, timers, clipboard, events };
}

describe("one UUID", () => {
    it("reads the standard's version 1 example: the time to the tenth of a microsecond, the clock sequence, the node", () => {
        const { model } = setUp();
        model.setText("C232AB00-9414-11EC-B3C8-9F6BDECED846");
        const detail = model.view.detail;
        expect(model.view.state).toBe("found");
        expect(model.view.listed).toBe(false);
        expect(detail?.kind).toBe("v1");
        expect(detail?.variant).toBe("rfc");
        expect(detail?.time).toEqual({
            kind: "gregorian",
            ms: Date.UTC(2022, 1, 22, 19, 22, 22),
            utc: "2022-02-22T19:22:22.0000000Z",
        });
        expect(detail?.clockSeq).toEqual({ value: 0x33c8, hex: "33c8" });
        expect(detail?.node).toEqual({ text: "9f:6b:de:ce:d8:46", random: true });
    });

    it("reads the same time from the version 6 example, and the milliseconds from version 7's", () => {
        const { model } = setUp();
        model.setText("1EC9414C-232A-6B00-B3C8-9F6BDECED846");
        expect(model.view.detail?.kind).toBe("v6");
        expect(model.view.detail?.time?.utc).toBe("2022-02-22T19:22:22.0000000Z");
        model.setText("017F22E2-79B0-7CC3-98C4-DC0C0C07398F");
        expect(model.view.detail?.kind).toBe("v7");
        expect(model.view.detail?.time).toEqual({ kind: "unix", ms: 1645557742000, utc: "2022-02-22T19:22:22.000Z" });
        expect(model.view.detail?.clockSeq).toBeNull();
        expect(model.view.detail?.node).toBeNull();
    });

    it("keeps the hundred-nanosecond digits a version 1 UUID holds", () => {
        const { model } = setUp();
        // 1 tick past the standard's example.
        model.setText("c232ab01-9414-11ec-b3c8-9f6bdeced846");
        expect(model.view.detail?.time?.utc).toBe("2022-02-22T19:22:22.0000001Z");
        // The first tick of the Gregorian calendar.
        model.setText("00000000-0000-1000-8000-000000000000");
        expect(model.view.detail?.time?.utc).toBe("1582-10-15T00:00:00.0000000Z");
    });

    it("writes it in every form", () => {
        const { model } = setUp();
        model.setText("urn:uuid:919108F7-52D1-4320-9BAC-F847DB4148A8");
        const forms = Object.fromEntries(model.view.detail?.forms.map((form) => [form.id, form.text]) ?? []);
        expect(forms).toEqual({
            lower: "919108f7-52d1-4320-9bac-f847db4148a8",
            upper: "919108F7-52D1-4320-9BAC-F847DB4148A8",
            braces: "{919108f7-52d1-4320-9bac-f847db4148a8}",
            urn: "urn:uuid:919108f7-52d1-4320-9bac-f847db4148a8",
            hex: "919108f752d143209bacf847db4148a8",
            base64: Buffer.from("919108f752d143209bacf847db4148a8", "hex").toString("base64"),
            decimal: BigInt("0x919108f752d143209bacf847db4148a8").toString(10),
        });
    });

    it("names Nil, Max, the versions the standard leaves open and the other variants", () => {
        const { model } = setUp();
        const kinds: Record<string, string> = {
            "00000000-0000-0000-0000-000000000000": "nil",
            "ffffffff-ffff-ffff-ffff-ffffffffffff": "max",
            "00000000-0000-2000-8000-000000000000": "v2",
            "00000000-0000-0000-8000-000000000000": "v0",
            "00000000-0000-f000-8000-000000000000": "v15",
            "00000000-0000-4000-c000-000000000000": "other-variant",
            "00000000-0000-4000-0000-000000000000": "other-variant",
        };
        for (const [text, kind] of Object.entries(kinds)) {
            model.setText(text);
            expect(model.view.detail?.kind, text).toBe(kind);
        }
    });
});

describe("many UUIDs", () => {
    it("finds every UUID in a log, lists them, and reads the one chosen", () => {
        const { model } = setUp();
        model.setText(
            [
                "12:00:01 GET /orders/017f22e2-79b0-7cc3-98c4-dc0c0c07398f 200",
                "12:00:02 user=c232ab00-9414-11ec-b3c8-9f6bdeced846 ok",
                "{919108F7-52D1-4320-9BAC-F847DB4148A8}",
                "hash 919108f752d143209bacf847db4148a8 skipped",
            ].join("\n"),
        );
        expect(model.view.total).toBe(3);
        expect(model.view.listed).toBe(true);
        expect(model.view.rows.map((row) => row.kind)).toEqual(["v7", "v1", "v4"]);
        expect(model.view.detail?.kind).toBe("v7");
        model.select(1);
        expect(model.view.selected).toBe(1);
        expect(model.view.detail?.written).toBe("c232ab00-9414-11ec-b3c8-9f6bdeced846");
        model.select(7);
        expect(model.view.selected).toBe(1);
    });

    it("lists the first thousand and counts the rest", () => {
        const { model } = setUp();
        const lines = Array.from(
            { length: 1500 },
            (_, at) => `00000000-0000-4000-8000-${at.toString(16).padStart(12, "0")}`,
        );
        model.setText(lines.join("\n"));
        expect(model.view.total).toBe(1500);
        expect(model.view.rows).toHaveLength(READ_LIMIT);
        expect(model.view.more).toBe(500);
        model.select(1200);
        expect(model.view.selected).toBe(0);
    });

    it("reads a long log quickly, and holds it outside the box", () => {
        const { model } = setUp();
        const line = "2026-12-16T09:30:00Z INFO request 017f22e2-79b0-7cc3-98c4-dc0c0c07398f served in 12 ms\n";
        const text = line.repeat(60_000); // about 5 MB
        const started = performance.now();
        model.setText(text);
        const took = performance.now() - started;
        expect(model.view.total).toBe(60_000);
        expect(model.view.more).toBe(59_000);
        expect(model.view.inBox).toBe(false);
        expect(took).toBeLessThan(3000);
    });
});

describe("nothing found", () => {
    it("says whether the one line was no UUID, or a text held none", () => {
        const { model } = setUp();
        expect(model.view.state).toBe("empty");
        model.setText("  919108f7-52d1-4320-9bac  ");
        expect(model.view.state).toBe("none");
        expect(model.view.oneLine).toBe(true);
        expect(model.view.detail).toBeNull();
        model.setText("one\ntwo");
        expect(model.view.oneLine).toBe(false);
        model.clear();
        expect(model.view.state).toBe("empty");
        expect(model.view.direction).toBeNull();
    });

    it("lets the browser find the direction only of a text that may run right to left", () => {
        const { model } = setUp();
        model.setText("919108f7-52d1-4320-9bac-f847db4148a8");
        expect(model.view.direction).toBe("ltr");
        model.setText("المعرف 919108f7-52d1-4320-9bac-f847db4148a8");
        expect(model.view.direction).toBe("auto");
        expect(model.view.total).toBe(1);
    });
});

describe("counting and copying", () => {
    it("counts a reading once the text stays the same a moment — never what it is", () => {
        const { model, timers, events } = setUp();
        model.setText("919108f7");
        model.setText("919108f7-52d1-4320-9bac-f847db4148a8 and 017f22e2-79b0-7cc3-98c4-dc0c0c07398f");
        timers.pass(SETTLE_FOR);
        expect(events).toEqual([{ type: "read", count: 2, version: "v4" }]);
        model.setText("nothing here");
        timers.pass(SETTLE_FOR);
        expect(events.at(-1)).toEqual({ type: "read", count: 0, version: "none" });
        model.clear();
        timers.pass(SETTLE_FOR);
        expect(events).toHaveLength(2);
    });

    it("copies a form, says so a moment, and counts which form", async () => {
        const { model, clipboard, timers, events } = setUp();
        model.setText("919108f7-52d1-4320-9bac-f847db4148a8");
        model.copy("base64");
        await settle();
        expect(clipboard.texts).toEqual(["kZEI91LRQyCbrPhH20FIqA=="]);
        expect(model.view.copied).toBe("base64");
        timers.pass(NOTICE_FOR);
        expect(model.view.copied).toBeNull();
        expect(events.filter((event) => event.type === "copy_form")).toEqual([{ type: "copy_form", form: "base64" }]);
    });

    it("says when the browser refused to copy", async () => {
        const { model, clipboard } = setUp();
        clipboard.allows = false;
        model.setText("919108f7-52d1-4320-9bac-f847db4148a8");
        model.copy("upper");
        await settle();
        expect(model.view.copyFailed).toBe(true);
    });

    it("counts no copy the browser refused", async () => {
        const { model, clipboard, events } = setUp();
        clipboard.allows = false;
        model.setText("919108f7-52d1-4320-9bac-f847db4148a8");
        model.copy("upper");
        await settle();
        expect(events.filter((event) => event.type === "copy_form")).toEqual([]);
    });
});
