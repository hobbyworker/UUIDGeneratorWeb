// Many UUIDs as one text to paste: a line each, or as code.

/** The shapes a list is copied in: a line each, quoted with commas, a JSON array, an SQL `IN (…)`. */
export type ListShape = "lines" | "quoted" | "json" | "sql";

export const LIST_SHAPES: readonly ListShape[] = ["lines", "quoted", "json", "sql"];

/** `texts` as one text in `shape`. The texts are UUIDs, which need no escaping in any of these. */
export function listOf(texts: readonly string[], shape: ListShape): string {
    switch (shape) {
        case "lines":
            return texts.join("\n");
        case "quoted":
            return texts.map((text) => `"${text}"`).join(",\n");
        case "json":
            return JSON.stringify(texts, null, 2);
        case "sql":
            return `IN (\n${texts.map((text) => `  '${text}'`).join(",\n")}\n)`;
    }
}
