<!--
    The explanations: the list of the versions in their groups — beside the page when there is room, a drop-down above
    it when not — and the page chosen. The first page: what a UUID is, how it looks, the versions at a glance, which to
    choose and what to take care of. A version's page: what it is, its facts, its example digit by digit, the drawing of
    what sets it apart (figures/), how it is made, when to use it, what to take care of, and the versions to see with it.
    Which page, and what the drawings show, is the explanations model's; the words are the language's, loaded with the
    tab.
-->
<script lang="ts">
    import {
        ADVICE,
        anatomy,
        customStamp,
        EXPLAIN_GROUPS,
        EXPLAINED,
        FIGURES,
        hashFlow,
        layoutOf,
        RELATED,
        reorder,
        type ExplainModel,
        type Kind,
    } from "$presentation";
    import type { Explanation } from "./explain/table";
    import Collision from "./figures/Collision.svelte";
    import { PART_COLOR } from "./figures/colors";
    import Digits from "./figures/Digits.svelte";
    import HashFlow from "./figures/HashFlow.svelte";
    import Layout from "./figures/Layout.svelte";
    import Order from "./figures/Order.svelte";
    import Reorder from "./figures/Reorder.svelte";
    import Sorting from "./figures/Sorting.svelte";
    import Stamp from "./figures/Stamp.svelte";
    import { KIND_NAME, KIND_SUMMARY } from "./labels";
    import type { Words } from "./words.svelte";

    let { explain, words, table }: { explain: ExplainModel; words: Words; table: Explanation | null } = $props();

    const view = $derived($explain);
    const ANATOMY = anatomy();
    const REORDER = reorder();

    function chosen(value: string): void {
        const kind = EXPLAINED.find((each) => each === value);
        if (kind) explain.show(kind);
        else explain.overview();
    }

    let page: HTMLElement | undefined = $state();

    // Each asking shows the page from its top — scrolled to, when its top is above the window.
    $effect(() => {
        void view.asked;
        if (!page || page.getBoundingClientRect().top >= 0) return;
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        page.scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" });
    });
</script>

{#snippet chips(kinds: readonly Kind[])}
    <span class="chips">
        {#each kinds as kind (kind)}
            <button type="button" class="chip" onclick={() => explain.show(kind)}>{KIND_NAME[kind]}</button>
        {/each}
    </span>
{/snippet}

{#if table}
    {@const labels = table.labels}
    <div class="explain">
        <nav class="list" aria-label={labels.list}>
            <button
                type="button"
                class="entry"
                aria-current={view.focus === null ? "page" : undefined}
                onclick={() => explain.overview()}
            >
                {table.overview.title}
            </button>
            {#each EXPLAIN_GROUPS as group (group.id)}
                <p class="group">{labels.groups[group.id]}</p>
                <ul>
                    {#each group.kinds as kind (kind)}
                        <li>
                            <button
                                type="button"
                                class="entry"
                                aria-current={view.focus === kind ? "page" : undefined}
                                onclick={() => explain.show(kind)}
                            >
                                <span class="name">{KIND_NAME[kind]}</span>
                                <span class="what">{words.t(KIND_SUMMARY[kind])}</span>
                            </button>
                        </li>
                    {/each}
                </ul>
            {/each}
        </nav>

        <select
            class="narrow"
            aria-label={labels.list}
            value={view.focus ?? ""}
            onchange={(event) => chosen(event.currentTarget.value)}
        >
            <option value="">{table.overview.title}</option>
            {#each EXPLAIN_GROUPS as group (group.id)}
                <optgroup label={labels.groups[group.id]}>
                    {#each group.kinds as kind (kind)}
                        <option value={kind}>{KIND_NAME[kind]} — {words.t(KIND_SUMMARY[kind])}</option>
                    {/each}
                </optgroup>
            {/each}
        </select>

        <article class="page" bind:this={page}>
            {#if view.focus === null}
                {@const overview = table.overview}
                <h2>{overview.title}</h2>
                {#each overview.intro as paragraph, index (index)}
                    <p>{paragraph}</p>
                {/each}

                <h3>{overview.anatomyTitle}</h3>
                <figure class="figure">
                    <Digits digits={ANATOMY} />
                    <ul class="marks">
                        <li>
                            <span class="swatch" style:--a={PART_COLOR.fixed}></span>
                            <code>{ANATOMY[12]?.digit}</code>
                            {overview.versionDigit}
                        </li>
                        <li>
                            <span class="swatch half" style:--a={PART_COLOR.fixed}></span>
                            <code>{ANATOMY[16]?.digit}</code>
                            {overview.variantDigit}
                        </li>
                    </ul>
                    <figcaption>{overview.anatomyCaption}</figcaption>
                </figure>

                <h3>{overview.glanceTitle}</h3>
                <div class="scroll">
                    <table class="glance">
                        <thead>
                            <tr>
                                <th scope="col">{overview.glanceHead.kind}</th>
                                <th scope="col">{overview.glanceHead.made}</th>
                                <th scope="col">{overview.glanceHead.sorted}</th>
                                <th scope="col">{overview.glanceHead.shows}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {#each EXPLAINED as kind (kind)}
                                <tr>
                                    <th scope="row">
                                        <button type="button" class="chip" onclick={() => explain.show(kind)}>
                                            {KIND_NAME[kind]}
                                        </button>
                                    </th>
                                    <td>{overview.glance[kind].made}</td>
                                    <td>{overview.glance[kind].sorted}</td>
                                    <td>{overview.glance[kind].shows}</td>
                                </tr>
                            {/each}
                        </tbody>
                    </table>
                </div>

                <h3>{overview.adviceTitle}</h3>
                <ul class="advice">
                    {#each ADVICE as advice (advice.id)}
                        <li>
                            <strong>{overview.advice[advice.id].title}</strong>
                            <span>{overview.advice[advice.id].text}</span>
                            {@render chips(advice.kinds)}
                        </li>
                    {/each}
                </ul>

                <h3>{overview.cautionsTitle}</h3>
                <ul class="points">
                    {#each overview.cautions as caution, index (index)}
                        <li>{caution}</li>
                    {/each}
                </ul>

                <p class="privacy">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect
                            x="5"
                            y="11"
                            width="14"
                            height="10"
                            rx="2"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                        />
                        <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="1.8" />
                    </svg>
                    {table.privacy}
                </p>
            {:else}
                {@const kind = view.focus}
                {@const text = table.kinds[kind]}
                <h2>{KIND_NAME[kind]}</h2>
                {#each text.summary as paragraph, index (index)}
                    <p>{paragraph}</p>
                {/each}
                <dl class="facts" aria-label={labels.facts}>
                    {#each text.facts as fact, index (index)}
                        <div>
                            <dt>{fact.label}</dt>
                            <dd>{fact.value}</dd>
                        </div>
                    {/each}
                </dl>

                <h3>{labels.layout}</h3>
                <Layout
                    layout={layoutOf(kind)}
                    {labels}
                    note={text.layoutNote}
                    locale={words.locale}
                    timeZone={words.timeZone}
                />

                {#each FIGURES[kind] as figure (figure)}
                    {#if figure === "collision"}
                        <h3>{labels.collision.title}</h3>
                        <Collision words={labels.collision} locale={words.locale} rightToLeft={words.rightToLeft} />
                    {:else if figure === "sorting" && view.sample}
                        <h3>{labels.sorting.title}</h3>
                        <Sorting
                            series={view.sample}
                            words={labels.sorting}
                            again={() => explain.sampleAgain()}
                            rightToLeft={words.rightToLeft}
                        />
                    {:else if figure === "reorder"}
                        <h3>{labels.reorder.title}</h3>
                        <Reorder
                            view={REORDER}
                            words={labels.reorder}
                            locale={words.locale}
                            timeZone={words.timeZone}
                        />
                    {:else if figure === "hash" && (kind === "v5" || kind === "v3")}
                        <h3>{labels.hash.title}</h3>
                        <HashFlow view={hashFlow(kind === "v5" ? 5 : 3)} words={labels.hash} />
                    {:else if figure === "stamp"}
                        <h3>{labels.stamp.title}</h3>
                        <figure class="figure">
                            <Stamp
                                stamp={customStamp()}
                                before={labels.stamp.input}
                                after={labels.stamp.output}
                                dropped={null}
                            />
                            <figcaption>{labels.stamp.caption}</figcaption>
                        </figure>
                    {:else if figure === "order"}
                        <h3>{labels.order.title}</h3>
                        <Order focus={kind} caption={labels.order.caption} />
                    {/if}
                {/each}

                {#if text.how.length > 0}
                    <h3>{labels.how}</h3>
                    <ol class="steps">
                        {#each text.how as step, index (index)}
                            <li><strong>{step.title}</strong> — {step.text}</li>
                        {/each}
                    </ol>
                {/if}

                <h3>{labels.when}</h3>
                <p>{text.when}</p>

                {#if text.cautions.length > 0}
                    <h3>{labels.cautions}</h3>
                    <ul class="points">
                        {#each text.cautions as caution, index (index)}
                            <li>{caution}</li>
                        {/each}
                    </ul>
                {/if}

                <h3>{labels.related}</h3>
                <p>{@render chips(RELATED[kind])}</p>
            {/if}
        </article>
    </div>
{/if}

<style>
    .explain {
        display: grid;
        grid-template-columns: minmax(10em, 14em) minmax(0, 1fr);
        align-items: start;
        gap: 24px;
    }

    /* One column the list's width — a long line is cut short, never widening it. */
    .list {
        position: sticky;
        inset-block-start: 8px;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2px;
    }
    .list ul {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 1px;
        margin: 0;
        padding: 0;
        list-style: none;
    }
    .group {
        margin-block: 10px 2px;
        margin-inline: 0;
        padding-inline: 8px;
        color: var(--ug-dim);
        font-size: 0.82em;
        font-weight: 600;
    }
    /* Each rule on a button or the drop-down starts at .explain, to be stronger than the tool's rule for every button
       and field. */
    .explain .entry {
        display: flex;
        align-items: baseline;
        gap: 8px;
        box-sizing: border-box;
        width: 100%;
        padding-block: 3px;
        padding-inline: 8px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: inherit;
        text-align: start;
        font-size: 0.94em;
        cursor: pointer;
    }
    .explain .entry:hover {
        background: var(--ug-tint);
    }
    .explain .entry[aria-current="page"] {
        background: color-mix(in srgb, var(--ug-accent) 14%, transparent);
        color: var(--ug-accent);
        font-weight: 600;
    }
    .entry .name {
        flex: none;
        min-width: 2.4em;
        font-variant-numeric: tabular-nums;
    }
    .entry .what {
        min-width: 0;
        color: var(--ug-dim);
        font-size: 0.88em;
        font-weight: normal;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .explain .narrow {
        display: none;
        box-sizing: border-box;
        width: 100%;
        padding-block: 7px;
        padding-inline: 10px;
        border: 1px solid var(--ug-line);
        border-radius: 8px;
        background: var(--ug-field);
        color: inherit;
        font: inherit;
    }

    /* A word with no place to break breaks anywhere rather than widen the page; tables scroll instead. */
    .page {
        display: grid;
        gap: 10px;
        min-width: 0;
        overflow-wrap: anywhere;
    }
    .page p {
        margin: 0;
    }
    h2,
    h3 {
        margin: 0;
        line-height: 1.3;
    }
    h2 {
        font-size: 1.35em;
    }
    h3 {
        margin-block-start: 10px;
        font-size: 1.05em;
    }

    .facts {
        display: grid;
        margin: 0;
        padding-block: 4px;
        padding-inline: 12px;
        border-radius: 10px;
        background: var(--ug-tint);
    }
    .facts > div {
        display: grid;
        grid-template-columns: minmax(6em, 10em) minmax(0, 1fr);
        gap: 12px;
        padding-block: 4px;
    }
    .facts > div + div {
        border-block-start: 1px solid var(--ug-line);
    }
    .facts dt {
        color: var(--ug-dim);
        font-weight: 600;
    }
    dd {
        margin: 0;
        min-width: 0;
    }

    /* The drawings' frame, caption and scrolling, for the figures in figures/ too. */
    .explain :global(.figure) {
        display: grid;
        gap: 10px;
        min-width: 0;
        margin: 0;
        padding: 14px;
        border: 1px solid var(--ug-line);
        border-radius: 10px;
    }
    .explain :global(figcaption) {
        color: var(--ug-dim);
        font-size: 0.92em;
    }
    .explain :global(.scroll) {
        min-width: 0;
        overflow-x: auto;
    }
    .explain :global(.figure button) {
        padding-block: 4px;
        padding-inline: 12px;
    }

    .marks {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 18px;
        margin: 0;
        padding: 0;
        list-style: none;
    }
    .marks li {
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }
    .marks code {
        font-family: var(--ug-mono);
        font-weight: 700;
    }
    .swatch {
        display: inline-block;
        width: 14px;
        height: 8px;
        border-radius: 2px;
        background: var(--a);
    }
    .swatch.half {
        background: linear-gradient(to right, var(--a) 50%, var(--ug-line) 50%);
    }

    .glance {
        border-collapse: collapse;
        font-size: 0.92em;
        overflow-wrap: normal;
    }
    .glance th,
    .glance td {
        padding-block: 5px;
        padding-inline: 10px;
        border-block-end: 1px solid var(--ug-line);
        text-align: start;
        vertical-align: top;
    }
    .glance thead th {
        color: var(--ug-dim);
        font-size: 0.92em;
        vertical-align: bottom;
    }
    .glance th:first-child {
        padding-inline-start: 0;
        white-space: nowrap;
    }

    .steps,
    .points,
    .advice {
        display: grid;
        gap: 6px;
        margin: 0;
        padding-inline-start: 1.5em;
    }
    .advice {
        gap: 10px;
        padding-inline-start: 1.2em;
    }
    .advice li > strong {
        display: block;
    }

    .chips {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-inline-start: 4px;
        vertical-align: middle;
    }
    .explain .chip {
        padding-block: 1px;
        padding-inline: 10px;
        border: 1px solid var(--ug-accent);
        border-radius: 999px;
        background: transparent;
        color: var(--ug-accent);
        font-size: 0.92em;
        font-variant-numeric: tabular-nums;
    }
    .explain .chip:hover {
        background: color-mix(in srgb, var(--ug-accent) 10%, transparent);
    }

    .privacy {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-block-start: 6px;
        color: var(--ug-dim);
        font-size: 0.92em;
    }
    .privacy svg {
        flex: none;
        width: 18px;
        height: 18px;
    }

    /* Narrow: the drop-down above the page in place of the list beside it. */
    @container (width < 640px) {
        .explain {
            grid-template-columns: minmax(0, 1fr);
            gap: 14px;
        }
        .list {
            display: none;
        }
        .explain .narrow {
            display: block;
        }
    }
    @container (width < 400px) {
        .facts > div {
            grid-template-columns: minmax(0, 1fr);
            gap: 0;
        }
    }
</style>
