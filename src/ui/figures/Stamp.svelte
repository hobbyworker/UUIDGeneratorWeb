<!--
    32 digits before and after the version and variant are written over them, one above the other so each digit stands
    over itself: the digits that change marked in both, what was left over after the 32 struck through. Each row is a
    line of one-character cells in their groups, so the columns meet whatever the markup's spacing, and a narrow row
    wraps between groups.
-->
<script lang="ts">
    import type { StampView } from "$presentation";

    let { stamp, before, after, dropped }: { stamp: StampView; before: string; after: string; dropped: string | null } =
        $props();

    /** The 8-4-4-4-12 groups, by their first and last digit. */
    const GROUPS: readonly (readonly [number, number])[] = [
        [0, 8],
        [8, 12],
        [12, 16],
        [16, 20],
        [20, 32],
    ];

    interface Cell {
        readonly text: string;
        readonly kind: "digit" | "changed" | "gap" | "dropped";
    }

    /** The digits in their groups, each but the last followed by `gap` — a hyphen, or a space under one. */
    const groupsOf = (digits: readonly { digit: string; changed: boolean }[], gap: string): Cell[][] =>
        GROUPS.map(([from, to], index) => [
            ...digits
                .slice(from, to)
                .map(({ digit, changed }): Cell => ({ text: digit, kind: changed ? "changed" : "digit" })),
            ...(index < GROUPS.length - 1 ? [{ text: gap, kind: "gap" } as const] : []),
        ]);

    const beforeGroups = $derived([
        ...groupsOf(
            stamp.before.map((digit, at) => ({ digit, changed: stamp.after[at]?.changed ?? false })),
            "",
        ),
        ...(stamp.dropped ? [[{ text: stamp.dropped, kind: "dropped" } as const]] : []),
    ]);
    const afterGroups = $derived(groupsOf(stamp.after, "-"));
</script>

{#snippet row(groups: readonly (readonly Cell[])[], which: string)}
    <p class="digits {which}" dir="ltr">
        {#each groups as group, index (index)}
            <span class="group">
                {#each group as cell, at (at)}
                    <span class={cell.kind}>{cell.text}</span>
                {/each}
            </span>
        {/each}
    </p>
{/snippet}

<div class="stamp">
    <p class="label">{before}</p>
    {@render row(beforeGroups, "before")}
    {#if dropped}<p class="note">{dropped}</p>{/if}
    <p class="arrow" aria-hidden="true">↓</p>
    <p class="label">{after}</p>
    {@render row(afterGroups, "after")}
</div>

<style>
    .stamp {
        display: grid;
        gap: 2px;
        min-width: 0;
    }
    .label,
    .note {
        margin: 0;
        color: var(--ug-dim);
        font-size: 0.88em;
    }
    /* The groups wrap where the line ends — at the same places in both rows, their cells being as wide. */
    .digits {
        display: flex;
        flex-wrap: wrap;
        margin: 0;
        font-family: var(--ug-mono);
        font-size: 1.02em;
        line-height: 1.5;
    }
    .group {
        display: inline-flex;
        white-space: nowrap;
    }
    .dropped {
        margin-inline-start: 1ch;
    }
    .gap {
        min-width: 1ch;
        text-align: center;
    }
    .before .changed {
        text-decoration: underline 2px var(--ug-dim);
        text-underline-offset: 4px;
    }
    .after .changed {
        border-radius: 3px;
        background: color-mix(in srgb, var(--ug-accent) 22%, transparent);
        font-weight: 700;
    }
    .dropped {
        color: var(--ug-dim);
        text-decoration: line-through;
    }
    .arrow {
        margin: 0;
        color: var(--ug-dim);
        line-height: 1.2;
    }
</style>
