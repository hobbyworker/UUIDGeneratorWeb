<!--
    The chance that two of so many v4 UUIDs are the same: a curve over 10⁹ to 10²⁰, the count on a scale of powers of
    ten, the point of 50% marked. Pointing at the curve reads it; the table under it holds a few of its values for
    reading without pointing. The chart reads left to right in every language, its axes and their titles where they are
    in English; around it — the table, the words — the page's direction holds.
-->
<script lang="ts">
    import {
        COLLISION_CURVE,
        COLLISION_FROM,
        COLLISION_POINTS,
        COLLISION_TO,
        curvePointAt,
        HALF_CHANCE_AT,
        type CurvePoint,
    } from "$presentation";
    import type { Labels } from "../explain/table";
    import { chanceText, isolated, powerText, tenTo } from "../format";

    let { words, locale, rightToLeft }: { words: Labels["collision"]; locale: string; rightToLeft: boolean } = $props();

    const FROM = COLLISION_FROM;
    const TO = COLLISION_TO;
    const TICKS = [9, 12, 15, 18];
    const HEIGHT = 200;
    const TOP = 10;
    const BOTTOM = 24;
    const START = 40;
    const END = 14;
    const HALF = Math.log10(HALF_CHANCE_AT);

    let width = $state(0);
    let pointed: CurvePoint | null = $state.raw(null);

    const plotWidth = $derived(Math.max(0, width - START - END));
    const x = (exponent: number): number => START + ((exponent - FROM) / (TO - FROM)) * plotWidth;
    const y = (chance: number): number => TOP + (1 - chance) * (HEIGHT - TOP - BOTTOM);
    const curve = $derived(
        COLLISION_CURVE.map(
            (point, at) => `${at === 0 ? "M" : "L"}${x(point.exponent).toFixed(1)} ${y(point.chance).toFixed(1)}`,
        ).join(""),
    );
    const percent = (chance: number): string =>
        new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }).format(chance);
    const countText = (exponent: number): string => powerText(10 ** exponent, locale);

    /** Reads the curve where the pointer is across the plot. */
    function point(event: PointerEvent): void {
        const box = (event.currentTarget as SVGElement).getBoundingClientRect();
        pointed = curvePointAt((event.clientX - box.left - START) / Math.max(1, plotWidth));
    }

    /** Where the reading sits: over the point, kept inside the chart. */
    const tipAt = (exponent: number): number => Math.min(Math.max(x(exponent), 80), Math.max(80, width - 80));
</script>

<figure class="figure">
    <p class="axis" class:rtl={rightToLeft}>{words.y}</p>
    <div class="chart" dir="ltr" bind:clientWidth={width}>
        {#if width > 0}
            <svg
                {width}
                height={HEIGHT}
                viewBox="0 0 {width} {HEIGHT}"
                aria-hidden="true"
                onpointermove={point}
                onpointerleave={() => (pointed = null)}
            >
                {#each [0, 0.5, 1] as chance (chance)}
                    <line class="grid" x1={START} x2={START + plotWidth} y1={y(chance)} y2={y(chance)} />
                    <text class="tick" x={START - 6} y={y(chance) + 4} text-anchor="end">{percent(chance)}</text>
                {/each}
                <line class="axis-line" x1={START} x2={START + plotWidth} y1={y(0)} y2={y(0)} />
                {#each TICKS as exponent (exponent)}
                    <line class="grid" x1={x(exponent)} x2={x(exponent)} y1={TOP} y2={y(0)} />
                    <text class="tick" x={x(exponent)} y={HEIGHT - 6} text-anchor="middle">{tenTo(exponent)}</text>
                {/each}
                <path class="curve" d={curve} />
                <circle class="half" cx={x(HALF)} cy={y(0.5)} r="4.5" />
                <text class="label" x={x(HALF) - 8} y={y(0.5) - 8} text-anchor="end">
                    {words.half} · {powerText(HALF_CHANCE_AT, locale)}
                </text>
                {#if pointed}
                    <line class="cross" x1={x(pointed.exponent)} x2={x(pointed.exponent)} y1={TOP} y2={y(0)} />
                    <circle class="at" cx={x(pointed.exponent)} cy={y(pointed.chance)} r="4.5" />
                {/if}
            </svg>
            {#if pointed}
                <p class="tip" style:inset-inline-start="{tipAt(pointed.exponent)}px">
                    {countText(pointed.exponent)} → {chanceText(pointed.chance, locale)}
                </p>
            {/if}
        {/if}
    </div>
    <p class="axis x" class:rtl={rightToLeft}>{words.x}</p>
    <div class="scroll">
        <table class="values">
            <thead>
                <tr>
                    <th scope="col">{words.count}</th>
                    <th scope="col">{words.chance}</th>
                </tr>
            </thead>
            <tbody>
                {#each COLLISION_POINTS as value (value.count)}
                    <tr>
                        <td>{isolated(powerText(value.count, locale), rightToLeft)}</td>
                        <td>{isolated(chanceText(value.chance, locale), rightToLeft)}</td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>
    <figcaption>{words.caption}</figcaption>
</figure>

<style>
    .chart {
        position: relative;
        min-width: 0;
        touch-action: pan-y;
    }
    svg {
        display: block;
        overflow: visible;
    }
    .grid {
        stroke: var(--ug-grid);
        stroke-width: 1;
    }
    .axis-line {
        stroke: var(--ug-axis);
        stroke-width: 1;
    }
    .tick {
        fill: var(--ug-dim);
        font-size: 11px;
        font-variant-numeric: tabular-nums;
    }
    .curve {
        fill: none;
        stroke: var(--ug-part-random);
        stroke-width: 2;
        stroke-linejoin: round;
    }
    .half,
    .at {
        fill: var(--ug-part-random);
        stroke: var(--ug-field);
        stroke-width: 2;
    }
    .label {
        fill: var(--ug-fg);
        font-size: 12px;
    }
    .cross {
        stroke: var(--ug-axis);
        stroke-width: 1;
        stroke-dasharray: 3 3;
    }
    .tip {
        position: absolute;
        inset-block-start: 0;
        margin: 0;
        padding-block: 2px;
        padding-inline: 8px;
        border: 1px solid var(--ug-line);
        border-radius: 6px;
        background: var(--ug-raised);
        box-shadow: var(--ug-shadow-raised);
        font-size: 0.85em;
        white-space: nowrap;
        transform: translateX(-50%);
        pointer-events: none;
    }
    .axis {
        margin: 0;
        color: var(--ug-dim);
        font-size: 0.85em;
    }
    .axis.x {
        text-align: end;
    }
    /* The chart is not mirrored, so in a page written right to left each title crosses over to stay beside its axis:
       the count's over the left edge, the made's at the right end. */
    .axis.rtl {
        text-align: end;
    }
    .axis.x.rtl {
        text-align: start;
    }
    .values {
        border-collapse: collapse;
        font-size: 0.9em;
        font-variant-numeric: tabular-nums;
    }
    .values th,
    .values td {
        padding-block: 3px;
        padding-inline: 10px;
        border-block-end: 1px solid var(--ug-line);
        text-align: start;
    }
    .values th {
        color: var(--ug-dim);
        font-weight: 600;
    }
</style>
