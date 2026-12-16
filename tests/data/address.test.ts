import { describe, expect, it } from "vitest";
import { BrowserAddress, type PageHistory, type PageLocation } from "$data";

/** A location and history in memory: replaceState moves the location, as the browser's does. */
function page(search: string, hash = "", refuse = false) {
    const location: PageLocation & { search: string } = { pathname: "/ko/services/uuid-generator", search, hash };
    const written: string[] = [];
    const history: PageHistory = {
        state: { router: 1 },
        replaceState(state, _unused, url) {
            if (refuse) throw new DOMException("The operation is insecure.", "SecurityError");
            expect(state).toEqual({ router: 1 });
            written.push(url);
            location.search = new URL(url, "https://example.test").search;
        },
    };
    return { address: new BrowserAddress(location, history), written };
}

describe("reading", () => {
    it("names the tab and the version of its parameters", () => {
        expect(page("?tab=read").address.read()).toEqual({ tab: "read", version: null });
        expect(page("?utm_source=x&tab=generate&version=v7").address.read()).toEqual({
            tab: "generate",
            version: "v7",
        });
        expect(page("?tab=explain&version=NIL").address.read()).toEqual({ tab: "explain", version: "nil" });
        expect(page("?version=v1").address.read()).toEqual({ tab: null, version: "v1" });
    });

    it("names none without them, or with a value it does not know", () => {
        expect(page("").address.read()).toEqual({ tab: null, version: null });
        expect(page("?tab=Read&version=v2").address.read()).toEqual({ tab: null, version: null });
        expect(page("?tab=files&version=ulid").address.read()).toEqual({ tab: null, version: null });
    });
});

describe("writing", () => {
    it("puts the tab and version in their parameters, keeping the path, every other parameter and the fragment", () => {
        const { address, written } = page("?utm_source=blog&utm_medium=post", "#top");
        address.write({ tab: "generate", version: "v7" });
        expect(written).toEqual([
            "/ko/services/uuid-generator?utm_source=blog&utm_medium=post&tab=generate&version=v7#top",
        ]);
        address.write({ tab: "read", version: null });
        expect(written.at(-1)).toBe("/ko/services/uuid-generator?utm_source=blog&utm_medium=post&tab=read#top");
        expect(address.read()).toEqual({ tab: "read", version: null });
    });

    it("leaves the address alone when it already says so", () => {
        const { address, written } = page("?tab=explain&version=v5");
        address.write({ tab: "explain", version: "v5" });
        expect(written).toEqual([]);
    });

    it("does not throw where the page will not let the address change", () => {
        const { address } = page("", "", true);
        expect(() => address.write({ tab: "read", version: null })).not.toThrow();
    });
});
