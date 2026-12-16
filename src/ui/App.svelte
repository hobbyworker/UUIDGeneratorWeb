<!--
    The UUID generator: three tabs — make (Generate.svelte), read (Read.svelte) and the explanations (Explain.svelte).
    It draws what the models hold and tells them what the user did; its words are the language's (words.svelte.ts).
    A build of its own adds a part at the end of the row of tabs (`buttonRowItem`) and at the bottom (`footer`), drawn in
    the same colours.
-->
<script lang="ts">
    import type { ExplainModel, GeneratorModel, Kind, ReaderModel, Tab, TabsModel } from "$presentation";
    import Explain from "./Explain.svelte";
    import { Explanations } from "./explanations.svelte";
    import Generate from "./Generate.svelte";
    import { hints } from "./hints";
    import type { AppButtonRowItem, AppFooter } from "./props";
    import Read from "./Read.svelte";
    import type { WordKey, Words } from "./words.svelte";

    let {
        generator,
        reader,
        explain,
        tabs,
        words,
        buttonRowItem: ButtonRowItem = null,
        footer: Footer = null,
    }: {
        generator: GeneratorModel;
        reader: ReaderModel;
        explain: ExplainModel;
        tabs: TabsModel;
        words: Words;
        buttonRowItem?: AppButtonRowItem | null;
        footer?: AppFooter | null;
    } = $props();

    const tab: Tab = $derived($tabs.tab);
    const t = (key: WordKey) => words.t(key);
    let tabList: HTMLElement | undefined = $state();

    const TABS: readonly { tab: Tab; label: WordKey }[] = [
        { tab: "generate", label: "tabGenerate" },
        { tab: "read", label: "tabRead" },
        { tab: "explain", label: "tabExplain" },
    ];

    // The explanations are loaded the first time they are shown, in the language shown.
    const explanations = new Explanations();
    $effect(() => {
        if (tab === "explain") void explanations.show(words.language);
    });

    /** Arrow keys (the other way round right to left), Home and End move between the tabs — the WAI-ARIA tabs. */
    function tabKey(event: KeyboardEvent, index: number): void {
        const last = TABS.length - 1;
        const forward = words.rightToLeft ? "ArrowLeft" : "ArrowRight";
        const back = words.rightToLeft ? "ArrowRight" : "ArrowLeft";
        const to =
            event.key === forward
                ? (index + 1) % TABS.length
                : event.key === back
                  ? (index + last) % TABS.length
                  : event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? last
                      : -1;
        if (to < 0) return;
        event.preventDefault();
        const chosen = TABS[to]!.tab;
        tabs.choose(chosen);
        tabList?.querySelector<HTMLButtonElement>(`#ug-tab-${chosen}`)?.focus();
    }

    const explainKind = (kind: Kind) => tabs.explain(kind);
</script>

{#if words.ready}
    <section class="ug" lang={words.language} dir={words.rightToLeft ? "rtl" : "ltr"} {@attach hints}>
        <div class="bar">
            <div class="tabs" role="tablist" aria-label={t("tabsLabel")} bind:this={tabList}>
                {#each TABS as each, index (each.tab)}
                    <button
                        type="button"
                        role="tab"
                        id="ug-tab-{each.tab}"
                        aria-selected={tab === each.tab}
                        aria-controls="ug-panel"
                        tabindex={tab === each.tab ? 0 : -1}
                        data-label={t(each.label)}
                        onclick={() => tabs.choose(each.tab)}
                        onkeydown={(event) => tabKey(event, index)}
                    >
                        {t(each.label)}
                    </button>
                {/each}
            </div>
            {#if ButtonRowItem}<span class="bar-item"><ButtonRowItem language={words.language} /></span>{/if}
        </div>
        <div class="panel" id="ug-panel" role="tabpanel" aria-labelledby="ug-tab-{tab}">
            {#if tab === "generate"}
                <Generate {generator} {words} {explainKind} />
            {:else if tab === "read"}
                <Read {reader} {words} />
            {:else}
                <Explain {explain} {words} table={explanations.table} />
            {/if}
        </div>
        {#if Footer}<Footer language={words.language} />{/if}
    </section>
{/if}

<style>
    /* Light or dark is the CSS colour scheme the page gives the element — `uuid-generator { color-scheme: inherit; }`
       passes the page's on — and else the device's setting. */
    :global(:host) {
        display: block;
        color-scheme: light dark;
    }
    /* The colours, for the UUID generator and the parts a build adds (they read the same properties). */
    .ug {
        --ug-fg: light-dark(#1d1d1f, #f5f5f7);
        --ug-dim: light-dark(#6e6e73, #a1a1a6);
        --ug-line: light-dark(#d2d2d7, #424245);
        --ug-tint: light-dark(#f5f5f7, #1c1c1e);
        --ug-raised: light-dark(#ffffff, #2c2c2e);
        --ug-field: light-dark(#ffffff, #1c1c1e);
        --ug-accent: light-dark(#0071e3, #2997ff);
        --ug-on-accent: light-dark(#ffffff, #0b0b0c);
        --ug-ok: light-dark(#1a7f37, #3fb950);
        --ug-problem: light-dark(#c42b1c, #ff6b5b);
        --ug-caution: light-dark(#b45309, #ffb340);
        --ug-caution-tint: light-dark(#fff4e0, rgb(255 159 10 / 0.14));
        --ug-shadow-raised: 0 8px 28px light-dark(rgb(0 0 0 / 0.14), rgb(0 0 0 / 0.5));
        /* What a UUID's digits hold, in the explanations' drawings — one colour each, checked to stay apart side by
           side (with colour blindness too); the fixed bits stay grey. The time's three parts, high to low, are steps of
           one blue, the high one the strongest. Lines and grids of the charts. */
        --ug-part-time: light-dark(#257de0, #338ced);
        --ug-part-random: light-dark(#00b894, #00a888);
        --ug-part-counter: light-dark(#f47230, #e76624);
        --ug-part-hash: light-dark(#f2a600, #d28e05);
        --ug-part-custom: light-dark(#6a4ce2, #9887ef);
        --ug-part-clock: light-dark(#ee7fac, #e24d8b);
        --ug-part-node: light-dark(#008a17, #0aac23);
        --ug-part-fixed: light-dark(#6e6e73, #a1a1a6);
        --ug-piece-high: light-dark(#0e3d7e, #9dc8f7);
        --ug-piece-mid: light-dark(#2370cd, #338ced);
        --ug-piece-low: light-dark(#84b9f3, #1757ac);
        --ug-grid: light-dark(#e7e7e7, #303030);
        --ug-axis: light-dark(#c2c2c2, #474747);
        --ug-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
        container-type: inline-size;
        position: relative;
        display: grid;
        gap: 14px;
        color: var(--ug-fg);
        font: inherit;
        line-height: 1.6;
        text-align: start;
    }
    /* A browser without light-dark(): the light colours. */
    @supports not (color: light-dark(#000, #fff)) {
        .ug {
            --ug-fg: #1d1d1f;
            --ug-dim: #6e6e73;
            --ug-line: #d2d2d7;
            --ug-tint: #f5f5f7;
            --ug-raised: #ffffff;
            --ug-field: #ffffff;
            --ug-accent: #0071e3;
            --ug-on-accent: #ffffff;
            --ug-ok: #1a7f37;
            --ug-problem: #c42b1c;
            --ug-caution: #b45309;
            --ug-caution-tint: #fff4e0;
            --ug-shadow-raised: 0 8px 28px rgb(0 0 0 / 0.14);
            --ug-part-time: #257de0;
            --ug-part-random: #00b894;
            --ug-part-counter: #f47230;
            --ug-part-hash: #f2a600;
            --ug-part-custom: #6a4ce2;
            --ug-part-clock: #ee7fac;
            --ug-part-node: #008a17;
            --ug-part-fixed: #6e6e73;
            --ug-piece-high: #0e3d7e;
            --ug-piece-mid: #2370cd;
            --ug-piece-low: #84b9f3;
            --ug-grid: #e7e7e7;
            --ug-axis: #c2c2c2;
        }
    }
    /* A control's hint (hints.ts): drawn by the script, so styled from here; a moment after the mouse rests, at once for
       the keyboard. */
    .ug :global(.ug-hint) {
        position: absolute;
        z-index: 10;
        box-sizing: border-box;
        width: max-content;
        max-width: min(18rem, 100%);
        padding: 5px 9px;
        border-radius: 7px;
        background: var(--ug-fg);
        color: var(--ug-field);
        font-size: 0.8em;
        font-weight: 400;
        line-height: 1.4;
        white-space: normal;
        overflow-wrap: anywhere;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.12s;
    }
    .ug :global(.ug-hint.shown) {
        opacity: 1;
        transition-delay: 0.35s;
    }
    .ug :global(.ug-hint.now.shown) {
        transition-delay: 0s;
    }
    @media (prefers-reduced-motion: reduce) {
        .ug :global(.ug-hint) {
            transition: none;
        }
    }
    .ug:lang(ko) {
        word-break: keep-all;
    }
    .ug :global(p) {
        margin: 0;
    }
    .ug :global(button),
    .ug :global(input),
    .ug :global(select),
    .ug :global(textarea) {
        font: inherit;
        color: inherit;
    }
    .ug :global(button) {
        padding: 5px 14px;
        border-radius: 8px;
        border: 1px solid var(--ug-line);
        background: var(--ug-field);
        cursor: pointer;
        white-space: normal;
    }
    .ug :global(button:disabled) {
        opacity: 0.5;
        cursor: default;
    }
    .ug :global(button.primary) {
        border-color: var(--ug-accent);
        background: var(--ug-accent);
        color: var(--ug-on-accent);
        font-weight: 600;
    }
    .ug :global(button.link) {
        padding: 0;
        border: 0;
        background: none;
        color: var(--ug-accent);
        text-decoration: underline;
        text-underline-offset: 2px;
    }
    .ug :global(button.copied) {
        border-color: var(--ug-ok);
        color: var(--ug-ok);
    }
    .ug :global(select),
    .ug :global(input[type="text"]),
    .ug :global(input[type="number"]) {
        box-sizing: border-box;
        min-width: 0;
        max-width: 100%;
        padding: 4px 8px;
        border: 1px solid var(--ug-line);
        border-radius: 8px;
        background: var(--ug-field);
    }
    .ug :global(input[aria-invalid="true"]) {
        border-color: var(--ug-problem);
    }
    .ug :global(:focus-visible) {
        outline: 2px solid var(--ug-accent);
        outline-offset: 2px;
    }
    /* A round button — the copy buttons, and the trigger a build's part draws with this class. */
    :global(.icon-button) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 34px;
        height: 34px;
        padding: 0;
        border: 1px solid var(--ug-line);
        border-radius: 50%;
        background: var(--ug-field);
        color: var(--ug-fg);
        cursor: pointer;
    }
    :global(.icon-button svg) {
        width: 16px;
        height: 16px;
    }
    .ug :global(.icon-button) {
        padding: 0;
        border-radius: 50%;
    }
    .ug :global(.icon-button.copied) {
        border-color: var(--ug-ok);
        color: var(--ug-ok);
    }
    .ug :global(.toolbar) {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 16px;
    }
    .ug :global(.check),
    .ug :global(.field) {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        min-width: 0;
        max-width: 100%;
        cursor: pointer;
    }
    .ug :global(.check input) {
        margin: 0;
        accent-color: var(--ug-accent);
    }
    .ug :global(.check:has(input:disabled)) {
        color: var(--ug-dim);
        cursor: default;
    }
    .ug :global(.end) {
        margin-inline-start: auto;
    }
    .ug :global(.empty) {
        padding: 18px 4px;
        color: var(--ug-dim);
        font-size: 0.9em;
        text-align: center;
    }
    .ug :global(.problem) {
        color: var(--ug-problem);
    }
    /* Read aloud, not shown. */
    .ug :global(.hidden) {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }
    .bar {
        display: flex;
        align-items: center;
        gap: 8px;
        border-block-end: 1px solid var(--ug-line);
    }
    .bar-item {
        display: inline-flex;
        margin-inline-start: auto;
    }
    /* The three tabs, as the other tools of the blog draw them: each as wide as its name in bold, so choosing one does
       not move the others. */
    .tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        min-width: 0;
    }
    .tabs [role="tab"] {
        display: inline-grid;
        justify-items: center;
        min-width: 0;
        overflow-wrap: anywhere;
        margin-block-end: -1px;
        padding: 8px 16px;
        border: 0;
        border-block-end: 2px solid transparent;
        border-radius: 0;
        background: none;
        color: var(--ug-dim);
    }
    .tabs [role="tab"]::after {
        content: attr(data-label);
        height: 0;
        overflow: hidden;
        font-weight: 700;
        visibility: hidden;
    }
    .tabs [role="tab"]:hover {
        color: var(--ug-fg);
    }
    .tabs [role="tab"][aria-selected="true"] {
        border-block-end-color: var(--ug-accent);
        color: var(--ug-fg);
        font-weight: 700;
    }
    .panel {
        display: grid;
        min-width: 0;
    }
    @container (width < 480px) {
        .tabs [role="tab"] {
            padding-inline: 10px;
        }
        .ug :global(.end) {
            margin-inline-start: 0;
        }
    }
</style>
