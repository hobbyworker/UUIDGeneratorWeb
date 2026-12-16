<!--
    The examples of every page, smallest first — Nil at the top, Max at the bottom — the page's own marked.
-->
<script lang="ts">
    import { SORTED_EXAMPLES, type Kind } from "$presentation";
    import { KIND_NAME } from "../labels";

    let { focus, caption }: { focus: Kind; caption: string } = $props();
</script>

<figure class="figure">
    <ol class="order">
        {#each SORTED_EXAMPLES as example (example.kind)}
            <li class:focus={example.kind === focus}>
                <span class="badge">{KIND_NAME[example.kind]}</span>
                <code dir="ltr">{example.text}</code>
            </li>
        {/each}
    </ol>
    <figcaption>{caption}</figcaption>
</figure>

<style>
    .order {
        display: grid;
        gap: 2px;
        margin: 0;
        padding: 0;
        list-style: none;
    }
    li {
        display: grid;
        grid-template-columns: 3.4em minmax(0, 1fr);
        align-items: baseline;
        gap: 8px;
        padding-block: 2px;
        padding-inline: 8px;
        border-radius: 6px;
    }
    li.focus {
        background: color-mix(in srgb, var(--ug-accent) 12%, transparent);
        font-weight: 600;
    }
    .badge {
        color: var(--ug-dim);
        font-size: 0.9em;
    }
    code {
        font-family: var(--ug-mono);
        overflow-wrap: anywhere;
        text-align: start;
    }
</style>
