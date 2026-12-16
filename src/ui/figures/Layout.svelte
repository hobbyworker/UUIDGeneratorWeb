<!--
    A version's example, digit by digit: the digits with their fields' colours, the fields in a table — name, width,
    bits, meaning — and what reading the example finds: the time written in it, and whether its node was made at random.
-->
<script lang="ts">
    import type { LayoutView } from "$presentation";
    import type { Labels } from "../explain/table";
    import { fill, localTime } from "../format";
    import { PART_COLOR } from "./colors";
    import Digits from "./Digits.svelte";

    let {
        layout,
        labels,
        note,
        locale,
        timeZone,
    }: { layout: LayoutView; labels: Labels; note: string | undefined; locale: string; timeZone: string } = $props();

    const local = $derived(layout.time === null ? null : localTime(layout.time.ms, locale, timeZone));
</script>

<figure class="figure">
    <Digits digits={layout.digits} />
    {#if layout.fields.length > 0}
        <div class="scroll">
            <table class="fields">
                <thead>
                    <tr>
                        <td></td>
                        <th scope="col">{labels.head.field}</th>
                        <th scope="col" class="number">{labels.head.bits}</th>
                        <th scope="col">{labels.head.value}</th>
                        <th scope="col">{labels.head.meaning}</th>
                    </tr>
                </thead>
                <tbody>
                    {#each layout.fields as field (field.name)}
                        <tr>
                            <td class="mark"><span class="swatch" style:--a={PART_COLOR[field.part]}></span></td>
                            <th scope="row" class="name"><code>{field.name}</code></th>
                            <td class="number">
                                <span class="wide">{field.bits}</span>
                                <span class="narrow">{fill(labels.bitsCount, { bits: field.bits })}</span>
                            </td>
                            <td class="value"><code>{field.value}</code></td>
                            <td class="meaning">{labels.fields[field.name]}</td>
                        </tr>
                    {/each}
                </tbody>
            </table>
        </div>
    {/if}
    {#if layout.time}
        <p class="read">
            <span class="dim">{labels.timeRead}</span>
            <code dir="ltr">{layout.time.utc}</code>
            {#if local}<span>{local}</span>{/if}
        </p>
    {/if}
    {#if layout.node}
        <p class="read">{layout.node.random ? labels.nodeRandom : labels.nodeMac}</p>
    {/if}
    <figcaption>{note ?? labels.layoutCaption}</figcaption>
</figure>

<style>
    .fields {
        border-collapse: collapse;
        font-size: 0.92em;
        overflow-wrap: normal;
    }
    .fields th,
    .fields td {
        padding-block: 4px;
        padding-inline: 8px;
        border-block-end: 1px solid var(--ug-line);
        text-align: start;
        vertical-align: baseline;
    }
    .fields thead th {
        color: var(--ug-dim);
        font-weight: 600;
        white-space: nowrap;
    }
    .fields tbody th {
        font-weight: normal;
        white-space: nowrap;
    }
    .fields .number {
        text-align: end;
        font-variant-numeric: tabular-nums;
    }
    .fields .mark {
        padding-inline-end: 0;
    }
    .narrow {
        display: none;
    }
    .swatch {
        display: inline-block;
        width: 14px;
        height: 8px;
        border-radius: 2px;
        background: var(--a);
    }
    code {
        font-family: var(--ug-mono);
    }
    .value code {
        overflow-wrap: anywhere;
    }
    .read {
        display: flex;
        flex-wrap: wrap;
        gap: 2px 10px;
        margin: 0;
    }
    .dim {
        color: var(--ug-dim);
    }
    /* Narrow: each field a small block — its colour, name and width on one line, its bits and meaning under them. */
    @container (width < 460px) {
        .fields thead {
            display: none;
        }
        .fields,
        .fields tbody {
            display: block;
        }
        .fields tr {
            display: grid;
            grid-template-columns: 14px max-content minmax(0, 1fr);
            align-items: baseline;
            gap: 0 8px;
            padding-block: 6px;
            border-block-end: 1px solid var(--ug-line);
        }
        .fields th,
        .fields td {
            display: block;
            padding: 0;
            border: 0;
        }
        .fields .number {
            color: var(--ug-dim);
            text-align: start;
        }
        .wide {
            display: none;
        }
        .narrow {
            display: inline;
        }
        .fields .value,
        .fields .meaning {
            grid-column: 2 / -1;
        }
    }
</style>
