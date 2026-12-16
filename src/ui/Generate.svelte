<!--
    The making tab: the version, what versions 5, 3 and 8 are made from, how many and how they are written — then the
    UUIDs, each with its copy button, and copying all or downloading them. It draws what the model holds and tells the
    model what the user did.
-->
<script lang="ts">
    import {
        FILE_TYPES,
        KINDS,
        LIST_SHAPES,
        MAX_COUNT,
        NAMESPACE_CHOICES,
        type FileType,
        type GeneratorModel,
        type Kind,
        type ListShape,
        type NamespaceChoice,
        type Wrap,
    } from "$presentation";
    import CopyIcon from "./CopyIcon.svelte";
    import { counted } from "./format";
    import { FILE_WORD, KIND_NAME, KIND_SUMMARY, NAMESPACE_WORD, PROMPT_WORD, SHAPE_WORD, WRAP_WORD } from "./labels";
    import type { WordKey, Words } from "./words.svelte";

    let {
        generator,
        words,
        explainKind,
    }: { generator: GeneratorModel; words: Words; explainKind: (kind: Kind) => void } = $props();

    const view = $derived($generator);
    const t = (key: WordKey, values?: Readonly<Record<string, string | number>>) => words.t(key, values);
    const WRAPS: readonly Wrap[] = ["none", "braces", "urn"];

    /** The count typed, once it is committed — the field then shows the count the model keeps (1 to 1,000). */
    function countChanged(event: Event & { currentTarget: HTMLInputElement }): void {
        generator.setCount(event.currentTarget.valueAsNumber);
        event.currentTarget.value = String(generator.view.count);
    }

    const countLabel = $derived(
        view.rows.length === 1 ? t("countOne") : t("countOther", { count: counted(view.rows.length, words.locale) }),
    );
</script>

<div class="generate">
    <fieldset class="versions">
        <legend>{t("version")}</legend>
        <div class="chips">
            {#each KINDS as kind (kind)}
                <label class="chip">
                    <input
                        type="radio"
                        name="ug-kind"
                        value={kind}
                        checked={view.kind === kind}
                        onchange={() => generator.choose(kind)}
                    />
                    {KIND_NAME[kind]}
                </label>
            {/each}
        </div>
        <p class="summary">
            <span>{t(KIND_SUMMARY[view.kind])}</span>
            <button
                type="button"
                class="info"
                aria-label={t("explainKind", { name: KIND_NAME[view.kind] })}
                data-hint={t("explainKind", { name: KIND_NAME[view.kind] })}
                onclick={() => explainKind(view.kind)}
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        d="M12 11v6M12 7.5v.01"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                    />
                </svg>
            </button>
        </p>
    </fieldset>

    {#if view.takesName}
        <div class="inputs">
            <label class="stacked">
                <span>{t("namespace")}</span>
                <select
                    value={view.namespace}
                    onchange={(event) => generator.setNamespace(event.currentTarget.value as NamespaceChoice)}
                >
                    {#each NAMESPACE_CHOICES as choice (choice)}
                        <option value={choice}>{t(NAMESPACE_WORD[choice])}</option>
                    {/each}
                </select>
            </label>
            {#if view.namespace === "custom"}
                <label class="stacked">
                    <span>{t("namespaceTyped")}</span>
                    <input
                        type="text"
                        dir="ltr"
                        spellcheck="false"
                        autocomplete="off"
                        value={view.namespaceText}
                        aria-invalid={view.namespaceProblem !== null}
                        aria-describedby={view.namespaceProblem ? "ug-namespace-problem" : undefined}
                        oninput={(event) => generator.setNamespaceText(event.currentTarget.value)}
                    />
                </label>
                {#if view.namespaceProblem}
                    <p class="problem" id="ug-namespace-problem">{t("notUuid")}</p>
                {/if}
            {/if}
            <label class="stacked">
                <span>{t("name")}</span>
                <input
                    type="text"
                    dir="auto"
                    spellcheck="false"
                    autocomplete="off"
                    placeholder={t("namePlaceholder")}
                    value={view.name}
                    oninput={(event) => generator.setName(event.currentTarget.value)}
                />
            </label>
        </div>
    {/if}

    {#if view.takesCustom}
        <div class="inputs">
            <label class="stacked">
                <span>{t("custom")}</span>
                <input
                    type="text"
                    dir="ltr"
                    spellcheck="false"
                    autocomplete="off"
                    value={view.custom}
                    aria-invalid={view.customProblem !== null}
                    aria-describedby={view.customProblem ? "ug-custom-problem" : undefined}
                    oninput={(event) => generator.setCustom(event.currentTarget.value)}
                />
            </label>
            {#if view.customProblem}
                <p class="problem" id="ug-custom-problem">{t("notUuid")}</p>
            {/if}
        </div>
    {/if}

    <div class="toolbar">
        {#if view.takesCount}
            <label class="field" data-hint={t("countHint", { max: counted(MAX_COUNT, words.locale) })}>
                {t("count")}
                <input
                    class="count"
                    type="number"
                    inputmode="numeric"
                    min="1"
                    max={MAX_COUNT}
                    value={view.count}
                    onchange={countChanged}
                />
            </label>
        {/if}
        <label class="check">
            <input
                type="checkbox"
                checked={view.style.upper}
                onchange={(event) => generator.setUpper(event.currentTarget.checked)}
            />
            {t("upper")}
        </label>
        <label class="check" data-hint={view.hyphensFixed ? t("hyphensFixed") : undefined}>
            <input
                type="checkbox"
                checked={view.noHyphens}
                disabled={view.hyphensFixed}
                onchange={(event) => generator.setHyphens(!event.currentTarget.checked)}
            />
            {t("noHyphens")}
        </label>
        <label class="field">
            {t("wrap")}
            <select value={view.style.wrap} onchange={(event) => generator.setWrap(event.currentTarget.value as Wrap)}>
                {#each WRAPS as wrap (wrap)}
                    <option value={wrap}>{t(WRAP_WORD[wrap])}</option>
                {/each}
            </select>
        </label>
        {#if view.canMakeAgain}
            <button type="button" class="primary end" onclick={() => generator.makeAgain()}>
                {t("makeAgain")}
            </button>
        {/if}
    </div>

    {#if view.prompt === "hashUnavailable"}
        <p class="problem" role="alert">{t("hashUnavailable")}</p>
    {:else if view.prompt !== null}
        <p class="empty">{t(PROMPT_WORD[view.prompt])}</p>
    {/if}

    {#if view.rows.length > 0}
        <div class="results">
            <p class="count-label">{countLabel}</p>
            <ol class="rows" aria-label={t("results")}>
                {#each view.rows as row, index (index)}
                    <li>
                        {#if view.rows.length > 1}<span class="number" aria-hidden="true">{index + 1}</span>{/if}
                        <code dir="ltr">{row}</code>
                        <button
                            type="button"
                            class="icon-button"
                            class:copied={view.copied === index}
                            aria-label={view.copied === index ? t("copied") : t("copyNumber", { number: index + 1 })}
                            data-hint={view.copied === index ? t("copied") : t("copy")}
                            onclick={() => generator.copy(index)}
                        >
                            <CopyIcon copied={view.copied === index} />
                        </button>
                    </li>
                {/each}
            </ol>
            <div class="actions">
                <span class="group">
                    <button type="button" class:copied={view.copied === "all"} onclick={() => generator.copyAll()}>
                        <CopyIcon copied={view.copied === "all"} />
                        {view.copied === "all" ? t("copied") : t("copyAll")}
                    </button>
                    <label class="field">
                        <span class="hidden">{t("copyShape")}</span>
                        <select
                            value={view.listShape}
                            onchange={(event) => generator.setListShape(event.currentTarget.value as ListShape)}
                        >
                            {#each LIST_SHAPES as shape (shape)}
                                <option value={shape}>{t(SHAPE_WORD[shape])}</option>
                            {/each}
                        </select>
                    </label>
                </span>
                <span class="group">
                    <button type="button" onclick={() => generator.download()}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                                d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                        {t("download")}
                    </button>
                    <label class="field">
                        <span class="hidden">{t("fileType")}</span>
                        <select
                            value={view.fileType}
                            onchange={(event) => generator.setFileType(event.currentTarget.value as FileType)}
                        >
                            {#each FILE_TYPES as type (type)}
                                <option value={type}>{t(FILE_WORD[type])}</option>
                            {/each}
                        </select>
                    </label>
                </span>
            </div>
            {#if view.copyFailed}
                <p class="problem" role="alert">{t("copyFailed")}</p>
            {/if}
            {#if view.downloadFailed}
                <p class="problem" role="alert">{t("downloadFailed")}</p>
            {/if}
        </div>
    {/if}
</div>

<style>
    .generate {
        display: grid;
        gap: 14px;
        min-width: 0;
    }
    fieldset {
        display: grid;
        gap: 8px;
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
    }
    legend {
        float: inline-start;
        margin-block-end: 6px;
        padding: 0;
        font-weight: 600;
    }
    .chips {
        clear: both;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }
    /* A version: a radio button drawn as a pill — the arrow keys move between them, as between radio buttons. */
    .chip {
        position: relative;
        display: inline-flex;
        align-items: center;
        padding: 4px 14px;
        border: 1px solid var(--ug-line);
        border-radius: 999px;
        background: var(--ug-field);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
    }
    .chip input {
        position: absolute;
        inset: 0;
        margin: 0;
        opacity: 0;
        cursor: pointer;
    }
    .chip:hover {
        border-color: var(--ug-accent);
    }
    .chip:has(input:checked) {
        border-color: var(--ug-accent);
        background: color-mix(in srgb, var(--ug-accent) 12%, var(--ug-field));
        color: var(--ug-accent);
    }
    .chip:has(input:focus-visible) {
        outline: 2px solid var(--ug-accent);
        outline-offset: 2px;
    }
    @media (forced-colors: active) {
        .chip:has(input:checked) {
            border-width: 2px;
            border-color: Highlight;
        }
    }
    .summary {
        display: flex;
        align-items: center;
        gap: 8px;
        color: var(--ug-dim);
        font-size: 0.92em;
    }
    /* The version's explanation: a round "i" after what it is. */
    .generate .info {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        padding: 0;
        border-radius: 50%;
        color: var(--ug-dim);
    }
    .generate .info:hover {
        border-color: var(--ug-accent);
        color: var(--ug-accent);
    }
    .info svg {
        width: 18px;
        height: 18px;
    }
    .inputs {
        display: grid;
        gap: 10px;
        padding: 12px;
        border-radius: 12px;
        background: var(--ug-tint);
    }
    .stacked {
        display: grid;
        gap: 4px;
        min-width: 0;
    }
    .stacked span {
        font-size: 0.9em;
        font-weight: 600;
    }
    .stacked input,
    .stacked select {
        width: 100%;
    }
    .stacked input[dir="ltr"] {
        font-family: var(--ug-mono);
    }
    .count {
        width: 6em;
        font-variant-numeric: tabular-nums;
    }
    /* One column as wide as the tab, not as its widest part: a long list shape's name shrinks its menu instead. */
    .results {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 8px;
        min-width: 0;
    }
    .count-label {
        color: var(--ug-dim);
        font-size: 0.9em;
    }
    /* The UUIDs: a box of its own height at most, scrolled — a thousand rows do not stretch the page. */
    .rows {
        max-height: 26em;
        margin: 0;
        padding: 0;
        overflow-y: auto;
        list-style: none;
        border: 1px solid var(--ug-line);
        border-radius: 12px;
        background: var(--ug-field);
        overscroll-behavior: contain;
    }
    .rows li {
        display: flex;
        align-items: center;
        gap: 10px;
        padding-block: 6px;
        padding-inline: 12px 8px;
    }
    .rows li + li {
        border-block-start: 1px solid var(--ug-line);
    }
    .number {
        flex: none;
        min-width: 2.5em;
        color: var(--ug-dim);
        font-size: 0.8em;
        font-variant-numeric: tabular-nums;
        text-align: end;
    }
    code {
        flex: 1;
        min-width: 0;
        font-family: var(--ug-mono);
        font-size: 0.95em;
        overflow-wrap: anywhere;
        text-align: start;
        unicode-bidi: isolate;
    }
    .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 16px;
    }
    .group {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        min-width: 0;
        max-width: 100%;
    }
    .actions button {
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }
    .actions svg {
        flex: none;
        width: 16px;
        height: 16px;
    }
</style>
