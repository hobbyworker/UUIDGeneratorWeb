<!--
    The reading tab: a box to paste into — a card in its place for a text too long to lay out — the UUIDs found when
    there are several, and what the one chosen says: version, variant, the time written in it (in UTC and where the
    reader is), clock sequence and node, and its other forms, each with a copy button.
-->
<script lang="ts">
    import { fitsTheBox, type ReaderModel } from "$presentation";
    import CopyIcon from "./CopyIcon.svelte";
    import { counted, localTime } from "./format";
    import { FORM_WORD, readKindShort, readKindWords, VARIANT_WORD } from "./labels";
    import type { WordKey, Words } from "./words.svelte";

    let { reader, words }: { reader: ReaderModel; words: Words } = $props();

    const view = $derived($reader);
    const detail = $derived(view.detail);
    const t = (key: WordKey, values?: Readonly<Record<string, string | number>>) => words.t(key, values);
    const kindText = (words: ReturnType<typeof readKindWords>) => t(words.key, words.values);

    /** A text that would make the box's text too long to lay out goes to the model before the browser lays it out. */
    function pasted(event: ClipboardEvent & { currentTarget: HTMLTextAreaElement }): void {
        const field = event.currentTarget;
        const pastedText = event.clipboardData?.getData("text/plain") ?? "";
        const next = field.value.slice(0, field.selectionStart) + pastedText + field.value.slice(field.selectionEnd);
        if (fitsTheBox(next)) return;
        event.preventDefault();
        reader.setText(next);
    }
</script>

<div class="read">
    <div class="input">
        {#if view.inBox}
            <textarea
                aria-label={t("inputRead")}
                placeholder={t("inputRead")}
                spellcheck="false"
                autocomplete="off"
                dir={view.direction}
                value={view.text}
                oninput={(event) => reader.setText(event.currentTarget.value)}
                onpaste={pasted}></textarea>
        {:else}
            <div class="long">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        d="M7 3h7l5 5v13H7zM14 3v5h5M10 12h6M10 16h6"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.6"
                        stroke-linejoin="round"
                    />
                </svg>
                <span class="long-facts">
                    <span>{t("longText")}</span>
                    <span class="dim">{t("textLength", { count: counted(view.text.length, words.locale) })}</span>
                </span>
            </div>
        {/if}
        {#if view.state !== "empty"}
            <button type="button" class="clear" onclick={() => reader.clear()}>{t("clearText")}</button>
        {/if}
    </div>

    {#if view.state === "none"}
        <p class="notice">{view.oneLine ? t("noneOne") : t("noneText")}</p>
    {:else if view.state === "found"}
        {#if view.listed}
            <div class="found">
                <p class="count-label">
                    {t("foundCount", { count: counted(view.total, words.locale) })}
                    {#if view.more > 0}
                        {t("foundMore", {
                            shown: counted(view.rows.length, words.locale),
                            more: counted(view.more, words.locale),
                        })}
                    {/if}
                </p>
                <ol class="rows" aria-label={t("foundList")}>
                    {#each view.rows as row, index (index)}
                        <li>
                            <button
                                type="button"
                                class="row"
                                aria-current={index === view.selected ? "true" : undefined}
                                aria-label="{row.written} — {t('showDetail')}"
                                onclick={() => reader.select(index)}
                            >
                                <span class="number" aria-hidden="true">{index + 1}</span>
                                <code dir="ltr">{row.written}</code>
                                <span class="tag">{readKindShort(row.kind) ?? t("listOther")}</span>
                            </button>
                        </li>
                    {/each}
                </ol>
            </div>
        {/if}

        {#if detail}
            <section class="detail">
                <p class="written"><code dir="ltr">{detail.written}</code></p>
                <dl>
                    <div>
                        <dt>{t("detailVersion")}</dt>
                        <dd>{kindText(readKindWords(detail.kind))}</dd>
                    </div>
                    <div>
                        <dt>{t("detailVariant")}</dt>
                        <dd>{t(VARIANT_WORD[detail.variant])}</dd>
                    </div>
                    {#if detail.time}
                        <div>
                            <dt>{t("detailTime")}</dt>
                            <dd class="time">
                                <span>
                                    <span class="dim">{t("timeUtc")}</span> <code dir="ltr">{detail.time.utc}</code>
                                </span>
                                {#if localTime(detail.time.ms, words.locale, words.timeZone)}
                                    <span>
                                        <span class="dim">{t("timeLocal")}</span>
                                        {localTime(detail.time.ms, words.locale, words.timeZone)}
                                    </span>
                                {/if}
                                <span class="dim note">{t("timeNote")}</span>
                            </dd>
                        </div>
                    {/if}
                    {#if detail.clockSeq}
                        <div>
                            <dt>{t("detailClockSeq")}</dt>
                            <dd>
                                <code dir="ltr">{detail.clockSeq.value}</code>
                                <span class="dim">(<code dir="ltr">0x{detail.clockSeq.hex}</code>)</span>
                            </dd>
                        </div>
                    {/if}
                    {#if detail.node}
                        <div>
                            <dt>{t("detailNode")}</dt>
                            <dd class="time">
                                <code dir="ltr">{detail.node.text}</code>
                                <span class="dim note">{detail.node.random ? t("nodeRandom") : t("nodeMac")}</span>
                            </dd>
                        </div>
                    {/if}
                </dl>
                <h3>{t("detailForms")}</h3>
                <ul class="forms">
                    {#each detail.forms as form (form.id)}
                        <li>
                            <span class="form-name">{t(FORM_WORD[form.id])}</span>
                            <code dir="ltr">{form.text}</code>
                            <button
                                type="button"
                                class="icon-button"
                                class:copied={view.copied === form.id}
                                aria-label={view.copied === form.id
                                    ? t("copied")
                                    : t("copyName", { name: t(FORM_WORD[form.id]) })}
                                data-hint={view.copied === form.id ? t("copied") : t("copy")}
                                onclick={() => reader.copy(form.id)}
                            >
                                <CopyIcon copied={view.copied === form.id} />
                            </button>
                        </li>
                    {/each}
                </ul>
                {#if view.copyFailed}
                    <p class="problem" role="alert">{t("copyFailed")}</p>
                {/if}
            </section>
        {/if}
    {/if}
</div>

<style>
    .read {
        display: grid;
        gap: 14px;
        min-width: 0;
    }
    .input {
        display: grid;
        gap: 8px;
        justify-items: start;
    }
    .read textarea {
        box-sizing: border-box;
        width: 100%;
        min-height: 7em;
        padding: 10px 12px;
        border: 1px solid var(--ug-line);
        border-radius: 10px;
        background: var(--ug-field);
        font-family: var(--ug-mono);
        font-size: 0.95em;
        resize: vertical;
    }
    .long {
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        min-height: 7em;
        padding: 10px 12px;
        border: 1px solid var(--ug-line);
        border-radius: 10px;
        background: var(--ug-field);
    }
    .long svg {
        flex: none;
        width: 28px;
        height: 28px;
        color: var(--ug-dim);
    }
    .long-facts {
        display: grid;
        gap: 2px;
        min-width: 0;
    }
    .dim {
        color: var(--ug-dim);
    }
    .notice {
        padding: 10px 12px;
        border-radius: 10px;
        background: var(--ug-caution-tint);
        color: var(--ug-caution);
    }
    .found {
        display: grid;
        gap: 8px;
        min-width: 0;
    }
    .count-label {
        color: var(--ug-dim);
        font-size: 0.9em;
    }
    /* The UUIDs found: a box of its own height at most, scrolled. */
    .rows {
        max-height: 16em;
        margin: 0;
        padding: 0;
        overflow-y: auto;
        list-style: none;
        border: 1px solid var(--ug-line);
        border-radius: 12px;
        background: var(--ug-field);
        overscroll-behavior: contain;
    }
    .rows li + li {
        border-block-start: 1px solid var(--ug-line);
    }
    .read .row {
        display: flex;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        width: 100%;
        padding-block: 6px;
        padding-inline: 12px;
        border: 0;
        border-radius: 0;
        background: transparent;
        text-align: start;
    }
    .read .row:hover {
        background: var(--ug-tint);
    }
    .read .row:focus-visible {
        outline-offset: -2px;
    }
    .read .row[aria-current="true"] {
        background: color-mix(in srgb, var(--ug-accent) 12%, var(--ug-field));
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
        font-family: var(--ug-mono);
        font-size: 0.95em;
        overflow-wrap: anywhere;
        unicode-bidi: isolate;
    }
    .row code,
    .forms code {
        flex: 1;
        min-width: 0;
        text-align: start;
    }
    .tag {
        flex: none;
        padding: 0 8px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--ug-accent) 14%, transparent);
        font-size: 0.8em;
        font-weight: 600;
    }
    .detail {
        display: grid;
        gap: 12px;
        min-width: 0;
        padding: 14px;
        border: 1px solid var(--ug-line);
        border-radius: 12px;
    }
    .written code {
        font-size: 1.05em;
        font-weight: 600;
    }
    dl {
        display: grid;
        gap: 8px;
        margin: 0;
    }
    dl > div {
        display: grid;
        grid-template-columns: minmax(6em, 10em) 1fr;
        gap: 4px 12px;
    }
    dt {
        color: var(--ug-dim);
    }
    dd {
        min-width: 0;
        margin: 0;
    }
    .time {
        display: grid;
        gap: 2px;
    }
    .note {
        font-size: 0.85em;
    }
    h3 {
        margin: 4px 0 0;
        font-size: 1em;
    }
    .forms {
        display: grid;
        margin: 0;
        padding: 0;
        list-style: none;
        border: 1px solid var(--ug-line);
        border-radius: 10px;
    }
    .forms li {
        display: flex;
        align-items: center;
        gap: 10px;
        padding-block: 5px;
        padding-inline: 12px 8px;
    }
    .forms li + li {
        border-block-start: 1px solid var(--ug-line);
    }
    .form-name {
        flex: none;
        width: 7em;
        color: var(--ug-dim);
        font-size: 0.9em;
    }
    @container (width < 480px) {
        dl > div {
            grid-template-columns: 1fr;
        }
        .forms li {
            flex-wrap: wrap;
        }
        .form-name {
            width: 100%;
        }
    }
</style>
