<!--
    How a name becomes v3 or v5, on the standard's example: the namespace and the name, their hash, and the hash's first
    128 bits with the version and variant written over them — the two digits that change marked.
-->
<script lang="ts">
    import type { HashFlowView } from "$presentation";
    import type { Labels } from "../explain/table";
    import { fill } from "../format";
    import Stamp from "./Stamp.svelte";

    let { view, words }: { view: HashFlowView; words: Labels["hash"] } = $props();

    const ALGORITHM = { md5: "MD5", sha1: "SHA-1" } as const;
    const name = $derived(ALGORITHM[view.algorithm]);
    const bits = $derived((view.stamp.before.length + view.stamp.dropped.length) * 4);
</script>

<figure class="figure">
    <dl class="inputs">
        <div>
            <dt>{words.namespace}</dt>
            <dd><code dir="ltr">{view.namespace}</code></dd>
        </div>
        <div>
            <dt>{words.name}</dt>
            <dd><code dir="ltr">{view.name}</code></dd>
        </div>
    </dl>
    <p class="arrow" aria-hidden="true">↓ {name}</p>
    <Stamp
        stamp={view.stamp}
        before={fill(words.digest, { algorithm: name, bits })}
        after={words.stamped}
        dropped={view.stamp.dropped ? fill(words.dropped, { bits: view.stamp.dropped.length * 4 }) : null}
    />
    <figcaption>{words.caption}</figcaption>
</figure>

<style>
    /* One grid for both inputs, so their values start in one column. */
    .inputs {
        display: grid;
        grid-template-columns: max-content minmax(0, 1fr);
        align-items: baseline;
        gap: 4px 12px;
        margin: 0;
    }
    .inputs > div {
        display: contents;
    }
    dt {
        color: var(--ug-dim);
        font-size: 0.88em;
    }
    dd {
        margin: 0;
        min-width: 0;
        overflow-wrap: anywhere;
    }
    code {
        font-family: var(--ug-mono);
    }
    .arrow {
        margin: 0;
        color: var(--ug-dim);
    }
    @container (width < 400px) {
        .inputs {
            grid-template-columns: minmax(0, 1fr);
            row-gap: 0;
        }
        dd {
            margin-block-end: 4px;
        }
    }
</style>
