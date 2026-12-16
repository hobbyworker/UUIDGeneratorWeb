<!--
    v1 and v6 side by side: the 60-bit time in its three parts as v1 splits them, high to low, each a step of one blue;
    under it v1's example and v6's, each digit of the time in its part's colour — v1's parts out of order, v6's in order.
    The clock sequence and node, the same in both, are left grey.
-->
<script lang="ts">
    import type { ReorderView, Run } from "$presentation";
    import type { Labels } from "../explain/table";
    import { localTime } from "../format";
    import { PIECE_COLOR } from "./colors";

    let {
        view,
        words,
        locale,
        timeZone,
    }: { view: ReorderView; words: Labels["reorder"]; locale: string; timeZone: string } = $props();

    const local = $derived(localTime(view.time.ms, locale, timeZone));
    const rows = $derived<readonly { label: string; runs: readonly Run[] }[]>([
        { label: words.time, runs: view.ticks },
        { label: "v1", runs: view.v1 },
        { label: "v6", runs: view.v6 },
    ]);
</script>

<figure class="figure">
    <dl class="rows">
        {#each rows as row (row.label)}
            <div>
                <dt>{row.label}</dt>
                <dd dir="ltr">
                    {#each row.runs as run, index (index)}
                        <span class="run {run.piece}" style:--a={PIECE_COLOR[run.piece]}>{run.text}</span>
                    {/each}
                </dd>
            </div>
        {/each}
    </dl>
    <p class="time">
        <code dir="ltr">{view.time.utc}</code>
        {#if local}<span class="dim">{local}</span>{/if}
    </p>
    <ul class="legend">
        <li><span class="swatch" style:--a={PIECE_COLOR.high}></span>{words.high}</li>
        <li><span class="swatch" style:--a={PIECE_COLOR.mid}></span>{words.mid}</li>
        <li><span class="swatch" style:--a={PIECE_COLOR.low}></span>{words.low}</li>
    </ul>
    <figcaption>{words.caption}</figcaption>
</figure>

<style>
    /* One grid for the three rows, so their digits start in one column. */
    .rows {
        display: grid;
        grid-template-columns: max-content minmax(0, 1fr);
        align-items: baseline;
        gap: 8px 12px;
        margin: 0;
    }
    .rows > div {
        display: contents;
    }
    dt {
        color: var(--ug-dim);
        font-size: 0.9em;
    }
    /* A line of runs, so the markup's spacing never comes between them; a long row wraps between runs. Its digits run
       left to right, but the line stands at the start of its row in the page's direction — beside its label. */
    dd {
        display: flex;
        flex-wrap: wrap;
        justify-self: start;
        row-gap: 6px;
        margin: 0;
        font-family: var(--ug-mono);
        font-size: 1.08em;
    }
    .run {
        padding-block-end: 6px;
        background: linear-gradient(var(--a), var(--a)) bottom / 100% 4px no-repeat;
    }
    .run.rest {
        color: var(--ug-dim);
    }
    .time {
        display: flex;
        flex-wrap: wrap;
        gap: 2px 10px;
        margin: 0;
    }
    .time code {
        font-family: var(--ug-mono);
    }
    .dim {
        color: var(--ug-dim);
    }
    .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 16px;
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 0.9em;
    }
    .legend li {
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }
    .swatch {
        display: inline-block;
        width: 14px;
        height: 8px;
        border-radius: 2px;
        background: var(--a);
    }
    @container (width < 400px) {
        .rows {
            grid-template-columns: minmax(0, 1fr);
            row-gap: 0;
        }
        dd {
            margin-block-end: 6px;
        }
    }
</style>
