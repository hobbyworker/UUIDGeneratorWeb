import type { Explanation } from "./table";

export const nl: Explanation = {
    overview: {
        title: "Wat een UUID is",
        intro: [
            "Een UUID is een identificatiecode van 128 bits (16 bytes), meestal geschreven als 32 hexadecimale cijfers in groepen van 8-4-4-4-12. Hij is zo opgezet dat waarden die los van elkaar worden gemaakt — zonder iets te vragen of ergens te registreren — niet botsen. Daarom wordt hij gebruikt voor ID's die op veel plekken tegelijk ontstaan: databasesleutels, en de ID's van bestanden, berichten en verzoeken.",
            "Hoe UUID's worden gemaakt en gelezen, staat in de standaard RFC 9562. Een GUID is hetzelfde. Deze tool maakt en leest elke versie uit de standaard.",
        ],
        anatomyTitle: "Hoe hij eruitziet",
        anatomyCaption:
            "Het v4-voorbeeld uit de standaard (bijlage A). Het 13e cijfer, 4, is de versie; de eerste twee bits, 10, van het 17e cijfer, 9 (binair 1001), zijn de variant van deze standaard. Wat de andere cijfers bevatten, hangt af van de versie — kies er een uit de lijst.",
        versionDigit: "Versie",
        variantDigit: "Variant",
        glanceTitle: "De versies in één oogopslag",
        glanceHead: {
            kind: "Versie",
            made: "Gemaakt uit",
            sorted: "Sorteert in volgorde van maken",
            shows: "Wat de waarde prijsgeeft",
        },
        glance: {
            v4: { made: "Willekeurige bits", sorted: "Nee", shows: "Niets" },
            v7: { made: "Unix-tijd + willekeurige bits", sorted: "Ja", shows: "Wanneer hij is gemaakt" },
            v1: { made: "Tijd + kloksequentie + node", sorted: "Nee", shows: "Wanneer hij is gemaakt, de node" },
            v6: {
                made: "Hetzelfde als v1 — de tijd vanaf het hoge eind",
                sorted: "Ja",
                shows: "Wanneer hij is gemaakt, de node",
            },
            v5: { made: "SHA-1 van een naamruimte en een naam", sorted: "Nee", shows: "Niets" },
            v3: { made: "MD5 van een naamruimte en een naam", sorted: "Nee", shows: "Niets" },
            v8: { made: "Wat de maker kiest", sorted: "Hangt af van de indeling", shows: "Hangt af van de indeling" },
            nil: { made: "Alle bits 0", sorted: "De kleinste", shows: "—" },
            max: { made: "Alle bits 1", sorted: "De grootste", shows: "—" },
        },
        adviceTitle: "Welke kies je",
        advice: {
            default: {
                title: "Zonder bijzondere reden",
                text: "Gebruik v4. Met 122 willekeurige bits hoef je je geen zorgen te maken over een botsing, en de waarde geeft niets prijs.",
            },
            sorted: {
                title: "Voor sleutels die zich opstapelen en worden gesorteerd",
                text: "Gebruik v7. Die sorteert in de volgorde van maken, dus nieuwe waarden komen achteraan in een index. Wel geeft hij prijs wanneer hij is gemaakt.",
            },
            named: {
                title: "Als dezelfde naam altijd dezelfde ID moet geven",
                text: "Gebruik v5. v3 is de oudere manier met MD5, en de standaard raadt v5 aan boven v3.",
            },
            legacy: {
                title: "Om aan te sluiten op een bestaand systeem",
                text: "Gebruik v1 of v6 alleen om aan te sluiten op een systeem dat ze gebruikt. De standaard zegt waar mogelijk v7 te gebruiken.",
            },
        },
        cautionsTitle: "Let op",
        cautions: [
            "Een UUID is geen geheim. Gebruik er geen als wachtwoord, sessietoken of toegangssleutel — niets wat iedereen binnenlaat die hem kent. De standaard (sectie 8) zegt hetzelfde.",
            "v1, v6 en v7 bevatten het tijdstip waarop ze zijn gemaakt, voor iedereen leesbaar (tabblad ‘Lezen’). Waar dat tijdstip niet zichtbaar mag zijn, gebruik je v4.",
            "Sommige programma's zetten het MAC-adres van het apparaat in de node van v1 en v6. Zo'n UUID kan het apparaat identificeren dat hem heeft gemaakt.",
            "v3 en v5 komen voort uit een naam. Wie de naam kan raden, kan de UUID achterhalen.",
        ],
    },
    labels: {
        list: "Pagina's van Uitleg",
        groups: {
            random: "Willekeurig",
            time: "Tijd",
            name: "Naam",
            custom: "Aangepast",
            special: "Speciale waarden",
        },
        facts: "In één oogopslag",
        layout: "Wat de cijfers bevatten",
        layoutCaption:
            "Het voorbeeld uit de standaard. De kleur onder elk cijfer is het veld ervan in de tabel hieronder.",
        head: { field: "Veld", bits: "Bits", value: "Waarde", meaning: "Betekenis" },
        bitsCount: "{bits} bits",
        fields: {
            time_low: "Tijd, laag deel",
            time_mid: "Tijd, middelste deel",
            time_high: "Tijd, hoog deel",
            unix_ts_ms: "Unix-tijd (milliseconden)",
            ver: "Versie",
            var: "Variant — 10: deze standaard",
            clock_seq: "Kloksequentie",
            node: "Node",
            rand_a: "Willekeurig — een teller als hij hier wordt gemaakt",
            rand_b: "Willekeurig",
            random_a: "Willekeurig",
            random_b: "Willekeurig",
            random_c: "Willekeurig",
            md5_high: "MD5-hash",
            md5_mid: "MD5-hash",
            md5_low: "MD5-hash",
            sha1_high: "SHA-1-hash",
            sha1_mid: "SHA-1-hash",
            sha1_low: "SHA-1-hash",
            custom_a: "Gekozen door de maker",
            custom_b: "Gekozen door de maker",
            custom_c: "Gekozen door de maker",
        },
        timeRead: "Vastgelegde tijd",
        nodeRandom: "De multicastbit van de node is 1 — een willekeurig gemaakte node.",
        nodeMac: "De multicastbit van de node is 0 — het kan het MAC-adres van een apparaat zijn.",
        how: "Zo wordt hij gemaakt",
        when: "Wanneer gebruiken",
        cautions: "Let op",
        related: "Zie ook",
        collision: {
            title: "De kans op een botsing",
            caption:
                "Hoeveel v4-UUID's voordat er twee gelijk zijn? De kans, berekend uit 122 willekeurige bits. Er zijn er ongeveer 2,7×10¹⁸ nodig — een miljard per seconde, ongeveer 86 jaar lang — om 50% te halen.",
            x: "Gemaakte UUID's",
            y: "Kans dat er twee gelijk zijn",
            count: "Gemaakt",
            chance: "Kans",
            half: "50%",
        },
        sorting: {
            title: "Gesorteerd",
            caption:
                "32 v4- en 32 v7-UUID's, zojuist op dit apparaat gemaakt en daarna gesorteerd. Horizontaal: de volgorde van maken; verticaal: de plaats na het sorteren. v7 ligt op de diagonaal — elke nieuwe waarde komt helemaal achteraan. v4 ligt verspreid — elke nieuwe waarde komt ergens terecht.",
            made: "Volgorde van maken",
            rank: "Plaats na sorteren",
            again: "Opnieuw maken",
            appended: "Achteraan beland: {appended}/{count}",
            point: "Als {made}e gemaakt → als {rank}e gesorteerd",
        },
        reorder: {
            title: "v1 en v6",
            caption:
                "De v1- en v6-voorbeelden uit de standaard bestaan uit dezelfde tijd, kloksequentie en node. v1 schrijft het lage deel van de tijd eerst; v6 schrijft de tijd vanaf het hoge eind. Daarom staat v6, als tekst gesorteerd, op tijdvolgorde, en v1 niet.",
            time: "Tijd (60 bits)",
            high: "Hoog deel",
            mid: "Middelste deel",
            low: "Laag deel",
        },
        hash: {
            title: "Van een naam naar een UUID",
            caption:
                "Het voorbeeld uit de standaard (bijlage A). De twee cijfers die veranderen, zijn de versie en de variant.",
            namespace: "Naamruimte (DNS)",
            name: "Naam (UTF-8)",
            digest: "{algorithm}-hash — {bits} bits",
            dropped: "De overige {bits} bits vallen weg",
            stamped: "De UUID, met de versie en de variant erin geschreven",
        },
        stamp: {
            title: "De versie en de variant over je eigen cijfers schrijven",
            caption:
                "Het voorbeeld uit de standaard in bijlage B.2 — de eerste 32 cijfers van de SHA-256 van een naam. Het 13e cijfer wordt 8; het 17e, 9 (1001), begint al met 10 en blijft dus zoals het is.",
            input: "32 cijfers erin",
            output: "v8",
        },
        order: {
            title: "Gesorteerd",
            caption:
                "De voorbeelden op deze pagina's, de kleinste eerst. Nil staat altijd vooraan en Max altijd achteraan.",
        },
    },
    kinds: {
        v4: {
            summary: [
                "De willekeurige UUID. Van de 128 bits zijn alle 122 behalve de versie (4 bits) en de variant (2 bits) willekeurig.",
                "De waarde betekent niets: hij laat niet zien wanneer of waar hij is gemaakt.",
            ],
            facts: [
                { label: "Gemaakt uit", value: "122 willekeurige bits" },
                { label: "Sorteren", value: "Sorteert niet" },
                { label: "Geeft prijs", value: "Niets" },
                { label: "50% kans op een botsing", value: "Bij ongeveer 2,7×10¹⁸ gemaakte UUID's" },
                { label: "Standaard", value: "RFC 9562, sectie 5.4" },
            ],
            how: [
                {
                    title: "Willekeurige bits",
                    text: "128 bits uit een cryptografisch veilige bron van willekeur — hier crypto.getRandomValues van de browser.",
                },
                { title: "Versie", text: "Het 13e cijfer wordt 4." },
                {
                    title: "Variant",
                    text: "De eerste twee bits van het 17e cijfer worden 10. De rest blijft willekeurig.",
                },
            ],
            when: "Zonder bijzondere reden — de meeste ID's. Hij werkt als databasesleutel, maar elke nieuwe waarde komt ergens in de index terecht, dus voor heel grote tabellen is v7 beter (standaard, sectie 2.1).",
            cautions: [
                "Willekeurig is niet geheim. De standaard (sectie 8) zegt niet aan te nemen dat een UUID moeilijk te raden is.",
                "De kans hierboven geldt voor gelijkmatig willekeurige bits. De standaard zegt een cryptografisch veilige bron van willekeur te gebruiken (sectie 6.9).",
            ],
        },
        v7: {
            summary: [
                "De eerste 48 bits bevatten Unix-tijd (milliseconden sinds 1970); de rest is willekeurig. Daardoor sorteert hij in de volgorde van maken, en is het tijdstip van maken eruit af te lezen.",
                "Meerdere UUID's die in dezelfde milliseconde zijn gemaakt, zijn niet op tijd alleen te ordenen. Hier zijn de 12 bits direct na de tijd (rand_a) een teller, die de volgorde van maken ook binnen één milliseconde bewaart (de eerste methode uit sectie 6.2).",
            ],
            facts: [
                {
                    label: "Gemaakt uit",
                    value: "48 bits Unix-tijd + een 12-bits teller + 62 willekeurige bits (zoals hier gemaakt)",
                },
                { label: "Sorteren", value: "In de volgorde van maken" },
                { label: "Geeft prijs", value: "Wanneer hij is gemaakt (op de milliseconde)" },
                { label: "Tijdsbereik", value: "1970 tot het jaar 10889" },
                { label: "Standaard", value: "RFC 9562, secties 5.7 en 6.2" },
            ],
            how: [
                {
                    title: "Tijd",
                    text: "De huidige tijd, in milliseconden sinds 1970-01-01 00:00 UTC, gaat in de eerste 48 bits.",
                },
                { title: "Versie", text: "Het 13e cijfer wordt 7." },
                {
                    title: "Teller",
                    text: "De eerste waarde in een nieuwe milliseconde zet de 12 bits willekeurig (met de hoogste bit op 0, zodat de teller niet overloopt); elke volgende in dezelfde milliseconde telt er één bij op. Een klok die terugloopt, maakt nooit een kleinere waarde dan de vorige.",
                },
                {
                    title: "Variant en de rest",
                    text: "De variant wordt 10; de overige 62 bits zijn willekeurig.",
                },
            ],
            when: "Databasesleutels, en records, gebeurtenissen en logs die zich in tijdvolgorde opstapelen. Ook de standaard zegt waar mogelijk v7 te gebruiken in plaats van v1 en v6 (sectie 5.7).",
            cautions: [
                "Hij geeft prijs wanneer hij is gemaakt, op de milliseconde. Waar dat niet bekend mag worden, gebruik je v4.",
                "Als de klok van het apparaat verkeerd staat, klopt ook de vastgelegde tijd niet.",
            ],
        },
        v1: {
            summary: [
                "Gemaakt uit een 60-bits tijd (intervallen van 100 nanoseconden sinds 15 oktober 1582), een 14-bits kloksequentie en een 48-bits node.",
                "De tijd wordt met het lage deel eerst geschreven, dus de tekst sorteren zet hem niet op tijdvolgorde — zie de tekening hieronder.",
                "De node was bedoeld als het MAC-adres van het apparaat; hier is hij willekeurig (standaard, sectie 6.10 — met de multicastbit op 1).",
            ],
            facts: [
                { label: "Gemaakt uit", value: "60 bits tijd + 14-bits kloksequentie + 48-bits node" },
                {
                    label: "Sorteren",
                    value: "Sorteert niet — de 32 bits tijd vooraan beginnen ongeveer elke 7 minuten (429 seconden) opnieuw",
                },
                { label: "Geeft prijs", value: "Wanneer hij is gemaakt (op 100 nanoseconden), de node" },
                { label: "Tijdsbereik", value: "1582 tot het jaar 5236" },
                { label: "Standaard", value: "RFC 9562, sectie 5.1" },
            ],
            how: [
                {
                    title: "Tijd",
                    text: "De huidige tijd, in intervallen van 100 nanoseconden sinds 1582-10-15 00:00 UTC. Als er meerdere in dezelfde milliseconde worden gemaakt, telt elke er één bij op, zodat er geen twee gelijk zijn.",
                },
                {
                    title: "Opsplitsen",
                    text: "De 60 bits worden opgesplitst in de lage 32 (time_low), de middelste 16 (time_mid) en de hoge 12 (time_high), in die volgorde geschreven, met de versie 1 vóór time_high.",
                },
                {
                    title: "Kloksequentie en node",
                    text: "Eén keer willekeurig gekozen zolang deze pagina openstaat, en daarna bewaard. De multicastbit van de node wordt 1.",
                },
            ],
            when: "Om aan te sluiten op een systeem dat v1 gebruikt. Voor iets nieuws: v7.",
            cautions: [
                "Hij geeft prijs wanneer hij is gemaakt, op 100 nanoseconden.",
                "Een v1 die door een ander programma is gemaakt, kan in de node het MAC-adres van het apparaat bevatten, waarmee dat apparaat te identificeren is. De standaard zegt geen MAC-adressen in UUID's te zetten (sectie 8).",
            ],
        },
        v6: {
            summary: [
                "Dezelfde tijd, kloksequentie en node als v1, maar met de tijd geschreven vanaf het hoge eind. Daardoor sorteert hij in de volgorde van maken.",
                "Hier krijgt, zoals de standaard aanraadt, elke UUID een nieuwe willekeurige kloksequentie en node (sectie 5.6).",
            ],
            facts: [
                {
                    label: "Gemaakt uit",
                    value: "Hetzelfde als v1 — 60 bits tijd + 14-bits kloksequentie + 48-bits node",
                },
                { label: "Sorteren", value: "In de volgorde van maken" },
                { label: "Geeft prijs", value: "Wanneer hij is gemaakt (op 100 nanoseconden), de node" },
                { label: "Tijdsbereik", value: "1582 tot het jaar 5236" },
                { label: "Standaard", value: "RFC 9562, sectie 5.6" },
            ],
            how: [
                {
                    title: "Tijd",
                    text: "Zoals bij v1: intervallen van 100 nanoseconden sinds 1582-10-15 00:00 UTC.",
                },
                {
                    title: "Opsplitsen",
                    text: "De 60 bits worden vanaf het hoge eind geschreven: 32 bits, 16 bits, de versie 6, dan de laatste 12 bits.",
                },
                {
                    title: "Kloksequentie en node",
                    text: "Voor elke UUID willekeurig gekozen. De multicastbit van de node wordt 1.",
                },
            ],
            when: "Als een systeem dat v1 gebruikt, sortering nodig heeft. Systemen die geen v1 gebruiken, horen v7 te gebruiken, zegt de standaard (sectie 5.6).",
            cautions: ["Net als v1 geeft hij prijs wanneer hij is gemaakt, op 100 nanoseconden."],
        },
        v5: {
            summary: [
                "Gemaakt door een naamruimte-UUID en een naam met SHA-1 te hashen. Dezelfde naamruimte en naam geven dezelfde UUID, wanneer en waar hij ook wordt gemaakt.",
                "De standaard noemt vier naamruimten — DNS (domeinnamen), URL, OID en X.500 DN — en elke andere UUID kan ook als naamruimte dienen. De standaard zegt niet hoe een naam bytes wordt; hier is dat UTF-8, inclusief spaties aan het begin en het eind.",
            ],
            facts: [
                { label: "Gemaakt uit", value: "Naamruimte-UUID + naam → de eerste 128 bits van SHA-1 (160 bits)" },
                { label: "Sorteren", value: "Sorteert niet" },
                {
                    label: "Geeft prijs",
                    value: "Niets — maar wie de naam raadt, kan hem opnieuw maken en vergelijken",
                },
                { label: "Zelfde invoer", value: "Altijd dezelfde UUID" },
                { label: "Standaard", value: "RFC 9562, sectie 5.5" },
            ],
            how: [
                {
                    title: "Samenvoegen",
                    text: "De bytes van de naam komen na de 16 bytes van de naamruimte-UUID.",
                },
                { title: "Hash", text: "SHA-1 geeft 160 bits; alleen de eerste 128 worden gebruikt." },
                {
                    title: "Versie en variant",
                    text: "Het 13e cijfer wordt 5, en de eerste twee bits van het 17e worden 10.",
                },
            ],
            when: "Als een naam altijd dezelfde ID moet geven — bijvoorbeeld één ID per URL, of een sleutel die opnieuw gemaakt hetzelfde uitkomt.",
            cautions: [
                "Wie de naam kan raden, kan de UUID achterhalen.",
                "SHA-1 wordt niet meer gebruikt voor beveiliging. Gebruik v5 niet als geheim of handtekening.",
            ],
        },
        v3: {
            summary: [
                "Op dezelfde manier gemaakt als v5, maar de hash is MD5. MD5 geeft 128 bits, die allemaal worden gebruikt.",
                "Dezelfde naamruimte en naam geven in v3 een andere UUID dan in v5.",
            ],
            facts: [
                { label: "Gemaakt uit", value: "Naamruimte-UUID + naam → MD5 (128 bits)" },
                { label: "Sorteren", value: "Sorteert niet" },
                {
                    label: "Geeft prijs",
                    value: "Niets — maar wie de naam raadt, kan hem opnieuw maken en vergelijken",
                },
                { label: "Zelfde invoer", value: "Altijd dezelfde UUID" },
                { label: "Standaard", value: "RFC 9562, sectie 5.3" },
            ],
            how: [
                {
                    title: "Samenvoegen",
                    text: "De bytes van de naam komen na de 16 bytes van de naamruimte-UUID.",
                },
                { title: "Hash", text: "MD5 geeft 128 bits." },
                {
                    title: "Versie en variant",
                    text: "Het 13e cijfer wordt 3, en de eerste twee bits van het 17e worden 10.",
                },
            ],
            when: "Alleen om aan te sluiten op een systeem dat v3 gebruikt. Voor iets nieuws: v5 — ook de standaard raadt v5 aan boven v3.",
            cautions: [
                "Wie de naam kan raden, kan de UUID achterhalen.",
                "MD5 wordt niet meer gebruikt voor beveiliging. Gebruik v3 niet als geheim of handtekening.",
            ],
        },
        v8: {
            summary: [
                "Alleen de versie (8) en de variant liggen vast; de andere 122 bits zijn aan de maker. Hij bevat wat de maker bepaalt — een tijdsindeling die geen andere versie heeft, een andere hash, de eigen nummers van een systeem.",
                "Ook een UUID op basis van een naam die met een nieuwere hash dan SHA-1 is gemaakt, zoals SHA-256, hoort v8 te zijn en niet v5, zegt de standaard (sectie 5.5) — de tekening hieronder is er een.",
                "Hier worden de versie- en variantbits over de 32 hexadecimale cijfers geschreven die jij invoert.",
            ],
            facts: [
                { label: "Gemaakt uit", value: "122 bits, gekozen door de maker" },
                { label: "Sorteren", value: "Hangt af van de indeling" },
                { label: "Geeft prijs", value: "Hangt af van de indeling" },
                { label: "Uniekheid", value: "Niet gegarandeerd — aan de maker" },
                { label: "Standaard", value: "RFC 9562, sectie 5.8; voorbeelden in bijlage B" },
            ],
            layoutNote:
                "Het voorbeeld uit bijlage B.1 (een indeling met een tijd erin). Alleen de maker weet wat waar staat.",
            how: [
                {
                    title: "Inhoud",
                    text: "Bepaal wat de 122 bits bevatten — hier typ je de 32 cijfers zelf.",
                },
                { title: "Versie", text: "Het 13e cijfer wordt 8." },
                {
                    title: "Variant",
                    text: "De eerste twee bits van het 17e cijfer worden 10. De rest blijft zoals ingevoerd.",
                },
            ],
            when: "Als een systeem een eigen indeling nodig heeft. Niets garandeert dat anderen hem op dezelfde manier lezen.",
            cautions: [
                "De standaard zegt niet aan te nemen dat een v8 uniek is (sectie 5.8). Waarden uit elkaar houden is aan de maker.",
                "Een v8 lezen vertelt niets behalve de versie en de variant — ook het tabblad ‘Lezen’ ontleedt de rest niet.",
            ],
        },
        nil: {
            summary: [
                "De UUID waarvan alle 128 bits 0 zijn.",
                "Ook de versie- en variantbits zijn 0, dus het is niet de variant van deze standaard. Het tabblad ‘Lezen’ toont hem als Nil, niet als een versie.",
            ],
            facts: [
                { label: "Waarde", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Sorteren", value: "De kleinste UUID" },
                { label: "Standaard", value: "RFC 9562, sectie 5.9" },
            ],
            layoutNote: "Geen velden — alle 128 bits zijn 0.",
            how: [],
            when: "Om ‘geen waarde’ aan te geven waar een UUID hoort.",
            cautions: ["Nil is voor iedereen hetzelfde. Gebruik hem niet als ID van iets."],
        },
        max: {
            summary: [
                "De UUID waarvan alle 128 bits 1 zijn.",
                "De variantbits zijn 111, en die horen niet bij deze standaard (ze zijn gereserveerd voor de toekomst). Het tabblad ‘Lezen’ toont hem als Max.",
            ],
            facts: [
                { label: "Waarde", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Sorteren", value: "De grootste UUID" },
                { label: "Standaard", value: "RFC 9562, sectie 5.10" },
            ],
            layoutNote: "Geen velden — alle 128 bits zijn 1.",
            how: [],
            when: "Om een plek te vullen die de grootste waarde nodig heeft, zoals het eind van een lijst.",
            cautions: ["Max is voor iedereen hetzelfde. Gebruik hem niet als ID van iets."],
        },
    },
    privacy: "De gemaakte UUID's en de geplakte tekst verlaten dit apparaat nooit.",
};
