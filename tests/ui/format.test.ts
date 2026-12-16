import { describe, expect, it } from "vitest";
import { chanceText, counted, fill, localTime, powerText, tenTo } from "../../src/ui/format";

describe("filling", () => {
    it("puts each value in its placeholder, and leaves one without a value as written", () => {
        expect(fill("UUID {count}개", { count: 5 })).toBe("UUID 5개");
        expect(fill("중괄호 {…} {missing}")).toBe("중괄호 {…} {missing}");
    });
});

describe("numbers and times", () => {
    it("count in the language shown, with the digits 0–9", () => {
        expect(counted(1000, "en")).toBe("1,000");
        expect(counted(1000, "de")).toBe("1.000");
        expect(counted(1000, "ar-u-nu-latn")).toMatch(/^1.?000$/u);
    });

    it("say a time to the millisecond in the zone handed in, with the zone", () => {
        const at = Date.UTC(2022, 1, 22, 19, 22, 22, 5);
        expect(localTime(at, "en-GB", "UTC")).toMatch(/^22\/02\/2022, 19:22:22\.005 UTC$/);
        expect(localTime(at, "en-GB", "Asia/Seoul")).toMatch(/^23\/02\/2022, 04:22:22\.005 GMT\+9$/);
        expect(localTime(at, "en-GB", "America/New_York")).toMatch(/^22\/02\/2022, 14:22:22\.005 (GMT-5|EST)$/);
    });

    it("say the far ends a UUID can hold: 1582, and version 7's year 10889", () => {
        expect(localTime(Date.UTC(1582, 9, 15), "en", "UTC")).toMatch(/1582/);
        expect(localTime(2 ** 48 - 1, "en", "UTC")).toMatch(/10889/);
    });
});

describe("powers of ten and chances", () => {
    it("write a power of ten with a raised exponent, a number before it to two figures", () => {
        expect(tenTo(18)).toBe("10¹⁸");
        expect(tenTo(-14)).toBe("10⁻¹⁴");
        expect(powerText(1e12, "en")).toBe("10¹²");
        expect(powerText(2.714e18, "en")).toBe("2.7×10¹⁸");
        expect(powerText(2.714e18, "de")).toBe("2,7×10¹⁸");
        expect(powerText(9.4e-8, "en")).toBe("9.4×10⁻⁸");
    });

    it("write a chance as a percentage from 0.1%, never rounding short of certain up to it", () => {
        expect(chanceText(0.5, "en")).toBe("50%");
        expect(chanceText(0.0898, "en")).toBe("9%");
        expect(chanceText(0.99992, "en")).toBe("99.99%");
        expect(chanceText(1, "en")).toBe("100%");
        expect(chanceText(9.4e-14, "en")).toBe("9.4×10⁻¹⁴");
    });
});
