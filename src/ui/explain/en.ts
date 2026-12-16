import type { Explanation } from "./table";

export const en: Explanation = {
    overview: {
        title: "What is a UUID",
        intro: [
            "A UUID is a 128-bit (16-byte) identifier, usually written as 32 hexadecimal digits in groups of 8-4-4-4-12. It is made so that values created separately — without asking or registering anywhere — do not collide, which is why it is used for IDs made in many places at once: database keys, and the IDs of files, messages and requests.",
            "How UUIDs are made and read is set by the standard RFC 9562. A GUID is the same thing. This tool makes and reads every version in the standard.",
        ],
        anatomyTitle: "What it looks like",
        anatomyCaption:
            "The standard's v4 example (appendix A). The 13th digit, 4, is the version; the first two bits, 10, of the 17th digit, 9 (binary 1001), are this standard's variant. What the other digits hold depends on the version — choose one from the list.",
        versionDigit: "Version",
        variantDigit: "Variant",
        glanceTitle: "The versions at a glance",
        glanceHead: {
            kind: "Version",
            made: "Made from",
            sorted: "Sorts in the order made",
            shows: "What the value reveals",
        },
        glance: {
            v4: { made: "Random bits", sorted: "No", shows: "Nothing" },
            v7: { made: "Unix time + random bits", sorted: "Yes", shows: "When it was made" },
            v1: { made: "Time + clock sequence + node", sorted: "No", shows: "When it was made, the node" },
            v6: { made: "The same as v1 — time from its high end", sorted: "Yes", shows: "When it was made, the node" },
            v5: { made: "SHA-1 of a namespace and a name", sorted: "No", shows: "Nothing" },
            v3: { made: "MD5 of a namespace and a name", sorted: "No", shows: "Nothing" },
            v8: { made: "Whatever its maker chooses", sorted: "Depends on the layout", shows: "Depends on the layout" },
            nil: { made: "All bits 0", sorted: "The smallest", shows: "—" },
            max: { made: "All bits 1", sorted: "The largest", shows: "—" },
        },
        adviceTitle: "Which to choose",
        advice: {
            default: {
                title: "With no particular reason",
                text: "Use v4. Its 122 random bits leave no worry of a collision, and the value reveals nothing.",
            },
            sorted: {
                title: "For keys that pile up and are sorted",
                text: "Use v7. It sorts in the order made, so new values go at the end of an index. It does reveal when it was made.",
            },
            named: {
                title: "When the same name must always give the same ID",
                text: "Use v5. v3 is the older way with MD5, and the standard recommends v5 over it.",
            },
            legacy: {
                title: "To match a system already in use",
                text: "Use v1 or v6 only to match a system that uses them. The standard says to use v7 where possible.",
            },
        },
        cautionsTitle: "Take care",
        cautions: [
            "A UUID is not a secret. Do not use one as a password, session token or access key — anything that lets in whoever knows it. The standard (section 8) says the same.",
            "v1, v6 and v7 carry the time they were made, for anyone to read (the Read tab). Where that time must not show, use v4.",
            "Some programs put the device's MAC address in the node of v1 and v6. Such a UUID can identify the device that made it.",
            "v3 and v5 come from a name. Whoever can guess the name can work out the UUID.",
        ],
    },
    labels: {
        list: "Explanations",
        groups: {
            random: "Random",
            time: "Time",
            name: "Name",
            custom: "Your own",
            special: "Special values",
        },
        facts: "Summary",
        layout: "What the digits hold",
        layoutCaption: "The standard's example. The colour under each digit is its field in the table below.",
        head: { field: "Field", bits: "Bits", value: "Value", meaning: "Meaning" },
        bitsCount: "{bits} bits",
        fields: {
            time_low: "Time, low part",
            time_mid: "Time, middle part",
            time_high: "Time, high part",
            unix_ts_ms: "Unix time (milliseconds)",
            ver: "Version",
            var: "Variant — 10: this standard",
            clock_seq: "Clock sequence",
            node: "Node",
            rand_a: "Random — a counter when made here",
            rand_b: "Random",
            random_a: "Random",
            random_b: "Random",
            random_c: "Random",
            md5_high: "MD5 hash",
            md5_mid: "MD5 hash",
            md5_low: "MD5 hash",
            sha1_high: "SHA-1 hash",
            sha1_mid: "SHA-1 hash",
            sha1_low: "SHA-1 hash",
            custom_a: "Chosen by its maker",
            custom_b: "Chosen by its maker",
            custom_c: "Chosen by its maker",
        },
        timeRead: "Time written",
        nodeRandom: "The node's multicast bit is 1 — a node made at random.",
        nodeMac: "The node's multicast bit is 0 — it may be a device's MAC address.",
        how: "How it is made",
        when: "When to use it",
        cautions: "Take care",
        related: "See also",
        collision: {
            title: "The chance of a collision",
            caption:
                "How many v4 UUIDs before two of them are the same? The chance, worked out from 122 random bits. It takes about 2.7×10¹⁸ — a billion a second for about 86 years — to reach 50%.",
            x: "UUIDs made",
            y: "Chance that any two are the same",
            count: "Made",
            chance: "Chance",
            half: "50%",
        },
        sorting: {
            title: "Sorted",
            caption:
                "32 v4 and 32 v7 UUIDs made on this device just now, then sorted. Across: the order made; up: the place once sorted. v7 lies on the diagonal — each new value goes at the very end. v4 is scattered — each new value lands anywhere.",
            made: "Order made",
            rank: "Place once sorted",
            again: "Make again",
            appended: "Went at the end: {appended}/{count}",
            point: "Made {made}th → sorted {rank}th",
        },
        reorder: {
            title: "v1 and v6",
            caption:
                "The standard's v1 and v6 examples are made of the same time, clock sequence and node. v1 writes the low part of the time first; v6 writes it from the high end down. So v6 sorted as text is in time order, and v1 is not.",
            time: "Time (60 bits)",
            high: "High part",
            mid: "Middle part",
            low: "Low part",
        },
        hash: {
            title: "From a name to a UUID",
            caption: "The standard's example (appendix A). The two digits that change are the version and the variant.",
            namespace: "Namespace (DNS)",
            name: "Name (UTF-8)",
            digest: "{algorithm} hash — {bits} bits",
            dropped: "The {bits} bits left over are dropped",
            stamped: "The UUID, with the version and variant written in",
        },
        stamp: {
            title: "Writing the version and variant over your digits",
            caption:
                "The standard's example in appendix B.2 — the first 32 digits of a name's SHA-256. The 13th digit becomes 8; the 17th, 9 (1001), already starts with 10, so it stays.",
            input: "32 digits in",
            output: "v8",
        },
        order: {
            title: "Sorted",
            caption: "The examples on these pages, smallest first. Nil is always first and Max always last.",
        },
    },
    kinds: {
        v4: {
            summary: [
                "The random UUID. Of its 128 bits, all 122 but the version (4 bits) and the variant (2 bits) are random.",
                "The value means nothing: it does not show when or where it was made.",
            ],
            facts: [
                { label: "Made from", value: "122 random bits" },
                { label: "Sorting", value: "Does not sort" },
                { label: "Reveals", value: "Nothing" },
                { label: "50% chance of a collision", value: "At about 2.7×10¹⁸ made" },
                { label: "Standard", value: "RFC 9562, section 5.4" },
            ],
            how: [
                {
                    title: "Random bits",
                    text: "128 bits from a cryptographically secure random source — here, the browser's crypto.getRandomValues.",
                },
                { title: "Version", text: "The 13th digit is set to 4." },
                { title: "Variant", text: "The first two bits of the 17th digit are set to 10. The rest stay random." },
            ],
            when: "With no particular reason — most identifiers. It works as a database key, but each new value lands anywhere in the index, so for very large tables v7 is better (standard, section 2.1).",
            cautions: [
                "Random is not secret. The standard (section 8) says not to assume a UUID is hard to guess.",
                "The chance above holds for evenly random bits. The standard says to use a cryptographically secure random source (section 6.9).",
            ],
        },
        v7: {
            summary: [
                "The first 48 bits hold Unix time (milliseconds since 1970); the rest, random bits. So it sorts in the order made, and the time it was made can be read from it.",
                "Several made in the same millisecond are not ordered by time alone. Here the 12 bits right after the time (rand_a) are a counter, which keeps the order made within one millisecond too (the first method of section 6.2).",
            ],
            facts: [
                {
                    label: "Made from",
                    value: "48 bits of Unix time + a 12-bit counter + 62 random bits (as made here)",
                },
                { label: "Sorting", value: "In the order made" },
                { label: "Reveals", value: "When it was made (to the millisecond)" },
                { label: "Time range", value: "1970 to the year 10889" },
                { label: "Standard", value: "RFC 9562, sections 5.7 and 6.2" },
            ],
            how: [
                {
                    title: "Time",
                    text: "The time now, as milliseconds since 1970-01-01 00:00 UTC, goes into the first 48 bits.",
                },
                { title: "Version", text: "The 13th digit is set to 7." },
                {
                    title: "Counter",
                    text: "The first value in a new millisecond starts the 12 bits at random (its top bit 0, so it does not run over); each next one in the same millisecond adds one. A clock that goes back never makes a value smaller than the one before.",
                },
                { title: "Variant and the rest", text: "The variant is set to 10; the remaining 62 bits are random." },
            ],
            when: "Database keys, and records, events and logs that pile up in time order. The standard, too, says to use v7 instead of v1 and v6 where possible (section 5.7).",
            cautions: [
                "It reveals when it was made, to the millisecond. Where that must not be known, use v4.",
                "If the device's clock is wrong, so is the time written.",
            ],
        },
        v1: {
            summary: [
                "Made of a 60-bit time (100-nanosecond intervals since 15 October 1582), a 14-bit clock sequence and a 48-bit node.",
                "The time is written low part first, so sorting the text does not put it in time order — see the drawing below.",
                "The node was meant to be the device's MAC address; here it is random (standard, section 6.10 — with the multicast bit set to 1).",
            ],
            facts: [
                { label: "Made from", value: "60 bits of time + 14-bit clock sequence + 48-bit node" },
                {
                    label: "Sorting",
                    value: "Does not sort — the 32 bits of time in front come round again every 7 minutes or so (429 seconds)",
                },
                { label: "Reveals", value: "When it was made (to 100 nanoseconds), the node" },
                { label: "Time range", value: "1582 to the year 5236" },
                { label: "Standard", value: "RFC 9562, section 5.1" },
            ],
            how: [
                {
                    title: "Time",
                    text: "The time now, in 100-nanosecond intervals since 1582-10-15 00:00 UTC. Several made in the same millisecond each add one, so none is the same.",
                },
                {
                    title: "Split",
                    text: "The 60 bits are split into the low 32 (time_low), the middle 16 (time_mid) and the high 12 (time_high), written in that order, with the version 1 before time_high.",
                },
                {
                    title: "Clock sequence and node",
                    text: "Chosen at random once while this page is open, then kept. The node's multicast bit is set to 1.",
                },
            ],
            when: "To match a system that uses v1. For something new, v7.",
            cautions: [
                "It reveals when it was made, to 100 nanoseconds.",
                "A v1 made by another program may hold the device's MAC address in its node, which can identify that device. The standard says not to put MAC addresses in UUIDs (section 8).",
            ],
        },
        v6: {
            summary: [
                "The same time, clock sequence and node as v1, with the time written from its high end down. So it sorts in the order made.",
                "Here, as the standard recommends, each UUID gets a new random clock sequence and node (section 5.6).",
            ],
            facts: [
                { label: "Made from", value: "The same as v1 — 60 bits of time + 14-bit clock sequence + 48-bit node" },
                { label: "Sorting", value: "In the order made" },
                { label: "Reveals", value: "When it was made (to 100 nanoseconds), the node" },
                { label: "Time range", value: "1582 to the year 5236" },
                { label: "Standard", value: "RFC 9562, section 5.6" },
            ],
            how: [
                { title: "Time", text: "As for v1, 100-nanosecond intervals since 1582-10-15 00:00 UTC." },
                {
                    title: "Split",
                    text: "The 60 bits are written from the high end: 32 bits, 16 bits, the version 6, then the last 12 bits.",
                },
                {
                    title: "Clock sequence and node",
                    text: "Chosen at random for each UUID. The node's multicast bit is set to 1.",
                },
            ],
            when: "When a system that uses v1 needs sorting. Systems that do not use v1 should use v7, says the standard (section 5.6).",
            cautions: ["Like v1, it reveals when it was made, to 100 nanoseconds."],
        },
        v5: {
            summary: [
                "Made by hashing a namespace UUID and a name with SHA-1. The same namespace and name give the same UUID, whenever and wherever it is made.",
                "The standard names four namespaces — DNS (domain names), URL, OID and X.500 DN — and any other UUID may serve as one. The standard does not say how a name becomes bytes; here it is UTF-8, spaces at either end included.",
            ],
            facts: [
                { label: "Made from", value: "Namespace UUID + name → the first 128 bits of SHA-1 (160 bits)" },
                { label: "Sorting", value: "Does not sort" },
                { label: "Reveals", value: "Nothing — but whoever guesses the name can make it again and compare" },
                { label: "Same input", value: "Always the same UUID" },
                { label: "Standard", value: "RFC 9562, section 5.5" },
            ],
            how: [
                { title: "Join", text: "The name's bytes go after the 16 bytes of the namespace UUID." },
                { title: "Hash", text: "SHA-1 gives 160 bits; only the first 128 are used." },
                {
                    title: "Version and variant",
                    text: "The 13th digit is set to 5, and the first two bits of the 17th to 10.",
                },
            ],
            when: "When a name must always give the same ID — one ID per URL, say, or a key that comes out the same when made again.",
            cautions: [
                "Whoever can guess the name can work out the UUID.",
                "SHA-1 is no longer used for security. Do not use v5 as a secret or a signature.",
            ],
        },
        v3: {
            summary: [
                "Made the same way as v5, but the hash is MD5. MD5 gives 128 bits, all of them used.",
                "The same namespace and name give a different UUID in v3 and in v5.",
            ],
            facts: [
                { label: "Made from", value: "Namespace UUID + name → MD5 (128 bits)" },
                { label: "Sorting", value: "Does not sort" },
                { label: "Reveals", value: "Nothing — but whoever guesses the name can make it again and compare" },
                { label: "Same input", value: "Always the same UUID" },
                { label: "Standard", value: "RFC 9562, section 5.3" },
            ],
            how: [
                { title: "Join", text: "The name's bytes go after the 16 bytes of the namespace UUID." },
                { title: "Hash", text: "MD5 gives 128 bits." },
                {
                    title: "Version and variant",
                    text: "The 13th digit is set to 3, and the first two bits of the 17th to 10.",
                },
            ],
            when: "Only to match a system that uses v3. For something new, v5 — the standard, too, recommends v5 over v3.",
            cautions: [
                "Whoever can guess the name can work out the UUID.",
                "MD5 is no longer used for security. Do not use v3 as a secret or a signature.",
            ],
        },
        v8: {
            summary: [
                "Only the version (8) and the variant are set; the other 122 bits are up to whoever makes it. It holds what its maker decides — a time layout no other version has, another hash, a system's own numbers.",
                "A name-based UUID made with a hash newer than SHA-1, such as SHA-256, is also to be v8, not v5, says the standard (section 5.5) — the drawing below is one.",
                "Here, the version and variant bits are written over the 32 hexadecimal digits you give.",
            ],
            facts: [
                { label: "Made from", value: "122 bits chosen by its maker" },
                { label: "Sorting", value: "Depends on the layout" },
                { label: "Reveals", value: "Depends on the layout" },
                { label: "Uniqueness", value: "Not assured — up to its maker" },
                { label: "Standard", value: "RFC 9562, section 5.8; examples in appendix B" },
            ],
            layoutNote: "The example in appendix B.1 (a layout holding a time). Only its maker knows what is where.",
            how: [
                { title: "Content", text: "Decide what the 122 bits hold — here, you type the 32 digits." },
                { title: "Version", text: "The 13th digit is set to 8." },
                {
                    title: "Variant",
                    text: "The first two bits of the 17th digit are set to 10. The rest stay as given.",
                },
            ],
            when: "When a system needs a layout of its own. Nothing assures that others read it the same way.",
            cautions: [
                "The standard says not to assume a v8 is unique (section 5.8). Keeping values apart is up to its maker.",
                "Reading a v8 tells nothing but its version and variant — the Read tab does not take the rest apart either.",
            ],
        },
        nil: {
            summary: [
                "The UUID whose 128 bits are all 0.",
                "Its version and variant bits are 0 too, so it is not this standard's variant. The Read tab shows it as Nil, not as a version.",
            ],
            facts: [
                { label: "Value", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Sorting", value: "The smallest UUID" },
                { label: "Standard", value: "RFC 9562, section 5.9" },
            ],
            layoutNote: "No fields — all 128 bits are 0.",
            how: [],
            when: 'To say "no value" where a UUID goes.',
            cautions: ["Nil is the same for everyone. Do not use it as the ID of anything."],
        },
        max: {
            summary: [
                "The UUID whose 128 bits are all 1.",
                "Its variant bits are 111, which are not this standard's (they are reserved for the future). The Read tab shows it as Max.",
            ],
            facts: [
                { label: "Value", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Sorting", value: "The largest UUID" },
                { label: "Standard", value: "RFC 9562, section 5.10" },
            ],
            layoutNote: "No fields — all 128 bits are 1.",
            how: [],
            when: "To fill a place that needs the largest value, such as the end of a list.",
            cautions: ["Max is the same for everyone. Do not use it as the ID of anything."],
        },
    },
    privacy: "The UUIDs made and the text pasted never leave this device.",
};
