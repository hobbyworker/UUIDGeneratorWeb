<!--
    The sorted sample: for v4 and for v7, each UUID made, across by the order it was made in, up by its place once they
    are sorted — v7 on the diagonal, v4 scattered — with how many went at the very end, and a button to make them again.
    Pointing at a dot reads it, under the chart. The charts read left to right in every language, their axes and their
    titles where they are in English; around them — the two charts' order, the words — the page's direction holds.
-->
<script lang="ts">
    import { nearestDot, type SortDot, type SortSeries } from "$presentation";
    import type { Labels } from "../explain/table";
    import { fill } from "../format";
    import { KIND_NAME } from "../labels";

    let {
        series,
        words,
        again,
        rightToLeft,
    }: { series: readonly SortSeries[]; words: Labels["sorting"]; again: () => void; rightToLeft: boolean } = $props();

    const HEIGHT = 210;
    const TOP = 8;
    const BOTTOM = 22;
    const START = 28;
    const END = 10;

    let widths: number[] = $state([]);
    let pointed: { series: number; dot: SortDot } | null = $state.raw(null);

    const scale = (count: number, from: number, to: number) => (value: number) =>
        from + ((value - 1) / Math.max(1, count - 1)) * (to - from);

    /** Reads the dot nearest the pointer, within 18 px: where the pointer is, as parts of the plot. */
    function point(event: PointerEvent, index: number, dots: readonly SortDot[], width: number): void {
        const box = (event.currentTarget as SVGElement).getBoundingClientRect();
        const plot = { width: Math.max(1, width - END - START), height: HEIGHT - BOTTOM - TOP };
        const at = {
            across: (event.clientX - box.left - START) / plot.width,
            up: (HEIGHT - BOTTOM - (event.clientY - box.top)) / plot.height,
        };
        const nearest = nearestDot(dots, at, plot, 18);
        pointed = nearest === null ? null : { series: index, dot: nearest };
    }
</script>

<figure class="figure">
    <div class="charts">
        {#each series as each, index (each.kind)}
            {@const width = widths[index] ?? 0}
            {@const x = scale(each.dots.length, START, width - END)}
            {@const y = scale(each.dots.length, HEIGHT - BOTTOM, TOP)}
            <div class="one">
                <p class="title">
                    <strong>{KIND_NAME[each.kind]}</strong>
                    <span class="dim">
                        {fill(words.appended, { appended: each.appended, count: each.dots.length })}
                    </span>
                </p>
                <p class="axis" class:rtl={rightToLeft}>{words.rank}</p>
                <div class="chart" dir="ltr" bind:clientWidth={widths[index]}>
                    {#if width > 0 && each.dots.length > 0}
                        <svg
                            {width}
                            height={HEIGHT}
                            viewBox="0 0 {width} {HEIGHT}"
                            aria-hidden="true"
                            onpointermove={(event) => point(event, index, each.dots, width)}
                            onpointerleave={() => (pointed = null)}
                        >
                            <line class="axis-line" x1={START} x2={width - END} y1={y(1) + 8} y2={y(1) + 8} />
                            <line class="axis-line" x1={START - 8} x2={START - 8} y1={TOP} y2={y(1) + 8} />
                            <line
                                class="diagonal"
                                x1={x(1)}
                                y1={y(1)}
                                x2={x(each.dots.length)}
                                y2={y(each.dots.length)}
                            />
                            <text class="tick" x={START - 12} y={y(1) + 4} text-anchor="end">1</text>
                            <text class="tick" x={START - 12} y={y(each.dots.length) + 4} text-anchor="end">
                                {each.dots.length}
                            </text>
                            <text class="tick" x={x(1)} y={HEIGHT - 4} text-anchor="middle">1</text>
                            <text class="tick" x={x(each.dots.length)} y={HEIGHT - 4} text-anchor="middle">
                                {each.dots.length}
                            </text>
                            {#each each.dots as dot (dot.made)}
                                <circle
                                    class="dot"
                                    class:on={pointed?.series === index && pointed.dot.made === dot.made}
                                    cx={x(dot.made)}
                                    cy={y(dot.rank)}
                                    r="4"
                                />
                            {/each}
                        </svg>
                    {/if}
                </div>
                <p class="axis x" class:rtl={rightToLeft}>{words.made}</p>
                <p class="reading" aria-hidden="true">
                    {#if pointed?.series === index}
                        {fill(words.point, { made: pointed.dot.made, rank: pointed.dot.rank })}
                        <code>{pointed.dot.text}</code>
                    {/if}
                </p>
            </div>
        {/each}
    </div>
    <button type="button" class="again" onclick={again}>{words.again}</button>
    <figcaption>{words.caption}</figcaption>
</figure>

<style>
    .charts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
        gap: 14px 20px;
    }
    .one {
        display: grid;
        gap: 2px;
        min-width: 0;
    }
    .title {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 2px 10px;
        margin: 0;
    }
    .dim {
        color: var(--ug-dim);
        font-size: 0.9em;
    }
    .chart {
        position: relative;
        min-width: 0;
        touch-action: pan-y;
    }
    svg {
        display: block;
        overflow: visible;
    }
    .axis-line {
        stroke: var(--ug-axis);
        stroke-width: 1;
    }
    .diagonal {
        stroke: var(--ug-grid);
        stroke-width: 2;
        stroke-dasharray: 4 4;
    }
    .tick {
        fill: var(--ug-dim);
        font-size: 11px;
        font-variant-numeric: tabular-nums;
    }
    .dot {
        fill: var(--ug-accent);
        stroke: var(--ug-field);
        stroke-width: 1.5;
    }
    .dot.on {
        stroke: var(--ug-fg);
        stroke-width: 2;
    }
    .reading {
        min-height: 2.6em;
        margin: 0;
        font-size: 0.85em;
        overflow-wrap: anywhere;
    }
    .reading code {
        display: block;
        font-family: var(--ug-mono);
    }
    .axis {
        margin: 0;
        color: var(--ug-dim);
        font-size: 0.85em;
    }
    .axis.x {
        text-align: end;
    }
    /* The charts are not mirrored, so in a page written right to left each title crosses over to stay beside its axis:
       the place's over the left edge, the order made's at the right end. */
    .axis.rtl {
        text-align: end;
    }
    .axis.x.rtl {
        text-align: start;
    }
    .again {
        justify-self: start;
    }
</style>
