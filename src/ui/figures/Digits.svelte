<!--
    A UUID's 32 digits in their 8-4-4-4-12 groups, each with a bar under it in the colour of what it holds — split in
    two where a digit's bits are shared (the variant's). A small gap where one field meets the next. The groups wrap,
    never a hyphen at the start of a line; the digits read left to right in every language.
-->
<script lang="ts">
    import type { DigitView } from "$presentation";
    import { PART_COLOR } from "./colors";

    let { digits }: { digits: readonly DigitView[] } = $props();

    const GROUPS: readonly (readonly [number, number])[] = [
        [0, 8],
        [8, 12],
        [12, 16],
        [16, 20],
        [20, 32],
    ];

    /** The digit starts a field: its first part is not the last part of the digit before. */
    const starts = (at: number): boolean => at > 0 && digits[at - 1]?.parts.at(-1) !== digits[at]?.parts[0];
</script>

<p class="digits" dir="ltr">
    {#each GROUPS as [from, to], group (from)}
        <span class="group">
            {#each digits.slice(from, to) as digit, index (from + index)}
                <span
                    class="digit"
                    class:starts={index > 0 && starts(from + index)}
                    style:--a={PART_COLOR[digit.parts[0] ?? "none"]}
                    style:--b={PART_COLOR[digit.parts.at(-1) ?? "none"]}
                >
                    {digit.digit}
                </span>
            {/each}{#if group < GROUPS.length - 1}<span class="dash">-</span>{/if}
        </span>
    {/each}
</p>

<style>
    .digits {
        display: flex;
        flex-wrap: wrap;
        row-gap: 8px;
        margin: 0;
        font-family: var(--ug-mono);
        font-size: 1.08em;
        line-height: 1.2;
    }
    .group {
        display: inline-flex;
        white-space: nowrap;
    }
    .digit {
        padding-block: 1px 9px;
        background: linear-gradient(to right, var(--a) 50%, var(--b) 50%) bottom / 100% 4px no-repeat;
    }
    .digit.starts {
        margin-inline-start: 3px;
    }
    .dash {
        padding-inline: 2px;
        color: var(--ug-dim);
    }
</style>
