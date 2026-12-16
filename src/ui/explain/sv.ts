import type { Explanation } from "./table";

export const sv: Explanation = {
    overview: {
        title: "Vad ett UUID är",
        intro: [
            "Ett UUID är en identifierare på 128 bitar (16 byte), som oftast skrivs som 32 hexadecimala siffror i grupperna 8-4-4-4-12. Det är gjort så att värden som skapas var för sig — utan att man frågar eller registrerar något någonstans — inte krockar. Därför används det för id:n som skapas på många ställen samtidigt: databasnycklar och id:n för filer, meddelanden och förfrågningar.",
            "Hur UUID skapas och läses bestäms av standarden RFC 9562. Ett GUID är samma sak. Det här verktyget skapar och läser alla versioner i standarden.",
        ],
        anatomyTitle: "Hur det ser ut",
        anatomyCaption:
            "Standardens exempel på v4 (bilaga A). Den 13:e siffran (4) är versionen; de två första bitarna (10) i den 17:e siffran, 9 (binärt 1001), är den här standardens variant. Vad de andra siffrorna innehåller beror på versionen — välj en i listan.",
        versionDigit: "Version",
        variantDigit: "Variant",
        glanceTitle: "Versionerna i korthet",
        glanceHead: {
            kind: "Version",
            made: "Skapas av",
            sorted: "Sorteras i den ordning de skapas",
            shows: "Vad värdet avslöjar",
        },
        glance: {
            v4: { made: "Slumpmässiga bitar", sorted: "Nej", shows: "Ingenting" },
            v7: { made: "Unix-tid + slumpmässiga bitar", sorted: "Ja", shows: "När det skapades" },
            v1: { made: "Tid + klocksekvens + nod", sorted: "Nej", shows: "När det skapades, noden" },
            v6: { made: "Samma som v1 — tiden från den höga änden", sorted: "Ja", shows: "När det skapades, noden" },
            v5: { made: "SHA-1 av en namnrymd och ett namn", sorted: "Nej", shows: "Ingenting" },
            v3: { made: "MD5 av en namnrymd och ett namn", sorted: "Nej", shows: "Ingenting" },
            v8: { made: "Vad skaparen än väljer", sorted: "Beror på layouten", shows: "Beror på layouten" },
            nil: { made: "Alla bitar 0", sorted: "Det minsta", shows: "—" },
            max: { made: "Alla bitar 1", sorted: "Det största", shows: "—" },
        },
        adviceTitle: "Vilken ska man välja",
        advice: {
            default: {
                title: "Utan särskild anledning",
                text: "Använd v4. Med 122 slumpmässiga bitar behöver man inte oroa sig för krockar, och värdet avslöjar ingenting.",
            },
            sorted: {
                title: "För nycklar som läggs till och sorteras",
                text: "Använd v7. Det sorteras i den ordning de skapas, så nya värden hamnar i slutet av ett index. Det avslöjar dock när det skapades.",
            },
            named: {
                title: "När samma namn alltid ska ge samma id",
                text: "Använd v5. v3 är det äldre sättet med MD5, och standarden rekommenderar v5 framför det.",
            },
            legacy: {
                title: "För att passa ett system som redan används",
                text: "Använd v1 eller v6 bara för att passa ett system som använder dem. Standarden säger att v7 ska användas där det går.",
            },
        },
        cautionsTitle: "Tänk på",
        cautions: [
            "Ett UUID är ingen hemlighet. Använd det inte som lösenord, sessionstoken eller åtkomstnyckel — något som släpper in den som känner till det. Standarden (avsnitt 8) säger detsamma.",
            "v1, v6 och v7 bär tiden då de skapades, och vem som helst kan läsa den (fliken Läs). Där den tiden inte får synas, använd v4.",
            "Vissa program lägger enhetens MAC-adress i noden i v1 och v6. Ett sådant UUID kan identifiera enheten som skapade det.",
            "v3 och v5 kommer från ett namn. Den som kan gissa namnet kan räkna fram UUID:t.",
        ],
    },
    labels: {
        list: "Guidesidor",
        groups: {
            random: "Slumpmässiga",
            time: "Tidsbaserade",
            name: "Namnbaserade",
            custom: "Egna",
            special: "Specialvärden",
        },
        facts: "I korthet",
        layout: "Vad siffrorna innehåller",
        layoutCaption: "Standardens exempel. Färgen under varje siffra är dess fält i tabellen nedan.",
        head: { field: "Fält", bits: "Bitar", value: "Värde", meaning: "Betydelse" },
        bitsCount: "{bits} bitar",
        fields: {
            time_low: "Tid, låg del",
            time_mid: "Tid, mellersta del",
            time_high: "Tid, hög del",
            unix_ts_ms: "Unix-tid (millisekunder)",
            ver: "Version",
            var: "Variant — 10: den här standarden",
            clock_seq: "Klocksekvens",
            node: "Nod",
            rand_a: "Slumpmässigt — här en räknare",
            rand_b: "Slumpmässigt",
            random_a: "Slumpmässigt",
            random_b: "Slumpmässigt",
            random_c: "Slumpmässigt",
            md5_high: "MD5-hash",
            md5_mid: "MD5-hash",
            md5_low: "MD5-hash",
            sha1_high: "SHA-1-hash",
            sha1_mid: "SHA-1-hash",
            sha1_low: "SHA-1-hash",
            custom_a: "Valt av skaparen",
            custom_b: "Valt av skaparen",
            custom_c: "Valt av skaparen",
        },
        timeRead: "Inskriven tid",
        nodeRandom: "Nodens multicast-bit är 1 — en slumpmässigt skapad nod.",
        nodeMac: "Nodens multicast-bit är 0 — det kan vara en enhets MAC-adress.",
        how: "Hur det skapas",
        when: "När det ska användas",
        cautions: "Tänk på",
        related: "Se även",
        collision: {
            title: "Risken för en krock",
            caption:
                "Hur många UUID v4 behövs innan två av dem är lika? Sannolikheten, beräknad utifrån 122 slumpmässiga bitar. Det krävs ungefär 2,7×10¹⁸ — en miljard per sekund i ungefär 86 år — för att nå 50 %.",
            x: "Skapade UUID",
            y: "Sannolikhet att två av dem är lika",
            count: "Skapade",
            chance: "Sannolikhet",
            half: "50 %",
        },
        sorting: {
            title: "Sorterade",
            caption:
                "32 UUID v4 och 32 UUID v7 som just skapats på den här enheten och sedan sorterats. Vågrätt: ordningen de skapades i; lodrätt: platsen efter sortering. v7 ligger på diagonalen — varje nytt värde hamnar allra sist. v4 är utspritt — varje nytt värde hamnar var som helst.",
            made: "Skapandeordning",
            rank: "Plats efter sortering",
            again: "Skapa igen",
            appended: "Hamnade sist: {appended}/{count}",
            point: "Skapad som nr {made} → sorterad som nr {rank}",
        },
        reorder: {
            title: "v1 och v6",
            caption:
                "Standardens exempel på v1 och v6 består av samma tid, klocksekvens och nod. v1 skriver tidens låga del först; v6 skriver den från den höga änden och nedåt. Därför ligger v6 i tidsordning när det sorteras som text, men inte v1.",
            time: "Tid (60 bitar)",
            high: "Hög del",
            mid: "Mellersta del",
            low: "Låg del",
        },
        hash: {
            title: "Från ett namn till ett UUID",
            caption: "Standardens exempel (bilaga A). De två siffror som ändras är versionen och varianten.",
            namespace: "Namnrymd (DNS)",
            name: "Namn (UTF-8)",
            digest: "{algorithm}-hash — {bits} bitar",
            dropped: "De {bits} bitar som blir över kastas",
            stamped: "UUID:t, med version och variant inskrivna",
        },
        stamp: {
            title: "Version och variant skrivs över dina siffror",
            caption:
                "Standardens exempel i bilaga B.2 — de första 32 siffrorna i ett namns SHA-256. Den 13:e siffran blir 8; den 17:e, 9 (1001), börjar redan med 10, så den förblir oförändrad.",
            input: "32 siffror in",
            output: "v8",
        },
        order: {
            title: "Sorterade",
            caption: "Exemplen på de här sidorna, minst först. Nil är alltid först och Max alltid sist.",
        },
    },
    kinds: {
        v4: {
            summary: [
                "Det slumpmässiga UUID:t. Av de 128 bitarna är alla 122 utom versionen (4 bitar) och varianten (2 bitar) slumpmässiga.",
                "Värdet betyder ingenting: det visar inte när eller var det skapades.",
            ],
            facts: [
                { label: "Skapas av", value: "122 slumpmässiga bitar" },
                { label: "Sortering", value: "Sorteras inte" },
                { label: "Avslöjar", value: "Ingenting" },
                { label: "50 % risk för krock", value: "Vid ungefär 2,7×10¹⁸ skapade" },
                { label: "Standard", value: "RFC 9562, avsnitt 5.4" },
            ],
            how: [
                {
                    title: "Slumpmässiga bitar",
                    text: "128 bitar från en kryptografiskt säker slumpkälla — här webbläsarens crypto.getRandomValues.",
                },
                { title: "Version", text: "Den 13:e siffran sätts till 4." },
                {
                    title: "Variant",
                    text: "De två första bitarna i den 17:e siffran sätts till 10. Resten förblir slumpmässiga.",
                },
            ],
            when: "Utan särskild anledning — de flesta identifierare. Det fungerar som databasnyckel, men varje nytt värde hamnar var som helst i indexet, så för mycket stora tabeller är v7 bättre (standarden, avsnitt 2.1).",
            cautions: [
                "Slumpmässigt är inte hemligt. Standarden (avsnitt 8) säger att man inte ska anta att ett UUID är svårt att gissa.",
                "Sannolikheten ovan gäller för jämnt fördelade slumpmässiga bitar. Standarden säger att en kryptografiskt säker slumpkälla ska användas (avsnitt 6.9).",
            ],
        },
        v7: {
            summary: [
                "De första 48 bitarna innehåller Unix-tid (millisekunder sedan 1970); resten är slumpmässiga bitar. Därför sorteras det i den ordning de skapas, och tiden då det skapades kan läsas ut.",
                "Flera som skapas under samma millisekund ordnas inte av tiden ensam. Här är de 12 bitarna direkt efter tiden (rand_a) en räknare, som behåller skapandeordningen även inom en millisekund (den första metoden i avsnitt 6.2).",
            ],
            facts: [
                {
                    label: "Skapas av",
                    value: "48 bitar Unix-tid + en räknare på 12 bitar + 62 slumpmässiga bitar (så som de skapas här)",
                },
                { label: "Sortering", value: "I den ordning de skapas" },
                { label: "Avslöjar", value: "När det skapades (på millisekunden)" },
                { label: "Tidsintervall", value: "1970 till år 10889" },
                { label: "Standard", value: "RFC 9562, avsnitt 5.7 och 6.2" },
            ],
            how: [
                {
                    title: "Tid",
                    text: "Aktuell tid, som millisekunder sedan 1970-01-01 00:00 UTC, läggs i de första 48 bitarna.",
                },
                { title: "Version", text: "Den 13:e siffran sätts till 7." },
                {
                    title: "Räknare",
                    text: "Det första värdet i en ny millisekund startar de 12 bitarna slumpmässigt (den översta biten 0, så att räknaren inte slår över); varje följande värde i samma millisekund lägger till ett. En klocka som går bakåt ger aldrig ett värde som är mindre än det föregående.",
                },
                {
                    title: "Variant och resten",
                    text: "Varianten sätts till 10; de återstående 62 bitarna är slumpmässiga.",
                },
            ],
            when: "Databasnycklar och poster, händelser och loggar som läggs till i tidsordning. Även standarden säger att v7 ska användas i stället för v1 och v6 där det går (avsnitt 5.7).",
            cautions: [
                "Det avslöjar när det skapades, på millisekunden. Där det inte får bli känt, använd v4.",
                "Om enhetens klocka går fel blir också den inskrivna tiden fel.",
            ],
        },
        v1: {
            summary: [
                "Består av en tid på 60 bitar (intervall om 100 nanosekunder sedan den 15 oktober 1582), en klocksekvens på 14 bitar och en nod på 48 bitar.",
                "Tiden skrivs med den låga delen först, så sortering av texten ger inte tidsordning — se bilden nedan.",
                "Noden var tänkt att vara enhetens MAC-adress; här är den slumpmässig (standarden, avsnitt 6.10 — med multicast-biten satt till 1).",
            ],
            facts: [
                { label: "Skapas av", value: "60 bitar tid + klocksekvens på 14 bitar + nod på 48 bitar" },
                {
                    label: "Sortering",
                    value: "Sorteras inte — de 32 tidsbitarna längst fram börjar om ungefär var 7:e minut (429 sekunder)",
                },
                { label: "Avslöjar", value: "När det skapades (på 100 nanosekunder), noden" },
                { label: "Tidsintervall", value: "1582 till år 5236" },
                { label: "Standard", value: "RFC 9562, avsnitt 5.1" },
            ],
            how: [
                {
                    title: "Tid",
                    text: "Aktuell tid i intervall om 100 nanosekunder sedan 1582-10-15 00:00 UTC. Om flera skapas under samma millisekund lägger var och en till ett, så att inga blir lika.",
                },
                {
                    title: "Uppdelning",
                    text: "De 60 bitarna delas upp i de låga 32 (time_low), de mellersta 16 (time_mid) och de höga 12 (time_high), som skrivs i den ordningen, med version 1 före time_high.",
                },
                {
                    title: "Klocksekvens och nod",
                    text: "Väljs slumpmässigt en gång medan sidan är öppen och behålls sedan. Nodens multicast-bit sätts till 1.",
                },
            ],
            when: "För att passa ett system som använder v1. För något nytt, v7.",
            cautions: [
                "Det avslöjar när det skapades, på 100 nanosekunder.",
                "Ett v1 som skapats av ett annat program kan ha enhetens MAC-adress i noden, vilket kan identifiera enheten. Standarden säger att MAC-adresser inte ska läggas i UUID (avsnitt 8).",
            ],
        },
        v6: {
            summary: [
                "Samma tid, klocksekvens och nod som v1, med tiden skriven från den höga änden och nedåt. Därför sorteras det i den ordning de skapas.",
                "Här får varje UUID, som standarden rekommenderar, en ny slumpmässig klocksekvens och nod (avsnitt 5.6).",
            ],
            facts: [
                {
                    label: "Skapas av",
                    value: "Samma som v1 — 60 bitar tid + klocksekvens på 14 bitar + nod på 48 bitar",
                },
                { label: "Sortering", value: "I den ordning de skapas" },
                { label: "Avslöjar", value: "När det skapades (på 100 nanosekunder), noden" },
                { label: "Tidsintervall", value: "1582 till år 5236" },
                { label: "Standard", value: "RFC 9562, avsnitt 5.6" },
            ],
            how: [
                { title: "Tid", text: "Som för v1, intervall om 100 nanosekunder sedan 1582-10-15 00:00 UTC." },
                {
                    title: "Uppdelning",
                    text: "De 60 bitarna skrivs från den höga änden: 32 bitar, 16 bitar, version 6 och sedan de sista 12 bitarna.",
                },
                {
                    title: "Klocksekvens och nod",
                    text: "Väljs slumpmässigt för varje UUID. Nodens multicast-bit sätts till 1.",
                },
            ],
            when: "När ett system som använder v1 behöver sortering. System som inte använder v1 bör använda v7, säger standarden (avsnitt 5.6).",
            cautions: ["Liksom v1 avslöjar det när det skapades, på 100 nanosekunder."],
        },
        v5: {
            summary: [
                "Skapas genom att ett namnrymds-UUID och ett namn hashas med SHA-1. Samma namnrymd och namn ger samma UUID, oavsett när och var det skapas.",
                "Standarden namnger fyra namnrymder — DNS (domännamn), URL, OID och X.500 DN — och vilket annat UUID som helst kan fungera som namnrymd. Standarden säger inte hur ett namn blir byte; här är det UTF-8, inklusive blanksteg i början och slutet.",
            ],
            facts: [
                { label: "Skapas av", value: "Namnrymds-UUID + namn → de första 128 bitarna av SHA-1 (160 bitar)" },
                { label: "Sortering", value: "Sorteras inte" },
                { label: "Avslöjar", value: "Ingenting — men den som gissar namnet kan skapa det igen och jämföra" },
                { label: "Samma indata", value: "Alltid samma UUID" },
                { label: "Standard", value: "RFC 9562, avsnitt 5.5" },
            ],
            how: [
                { title: "Sammanfogning", text: "Namnets byte läggs efter namnrymds-UUID:ts 16 byte." },
                { title: "Hash", text: "SHA-1 ger 160 bitar; bara de första 128 används." },
                {
                    title: "Version och variant",
                    text: "Den 13:e siffran sätts till 5 och de två första bitarna i den 17:e till 10.",
                },
            ],
            when: "När ett namn alltid ska ge samma id — till exempel ett id per URL, eller en nyckel som blir likadan när den skapas igen.",
            cautions: [
                "Den som kan gissa namnet kan räkna fram UUID:t.",
                "SHA-1 används inte längre för säkerhet. Använd inte v5 som hemlighet eller signatur.",
            ],
        },
        v3: {
            summary: [
                "Skapas på samma sätt som v5, men hashen är MD5. MD5 ger 128 bitar, som alla används.",
                "Samma namnrymd och namn ger olika UUID i v3 och i v5.",
            ],
            facts: [
                { label: "Skapas av", value: "Namnrymds-UUID + namn → MD5 (128 bitar)" },
                { label: "Sortering", value: "Sorteras inte" },
                { label: "Avslöjar", value: "Ingenting — men den som gissar namnet kan skapa det igen och jämföra" },
                { label: "Samma indata", value: "Alltid samma UUID" },
                { label: "Standard", value: "RFC 9562, avsnitt 5.3" },
            ],
            how: [
                { title: "Sammanfogning", text: "Namnets byte läggs efter namnrymds-UUID:ts 16 byte." },
                { title: "Hash", text: "MD5 ger 128 bitar." },
                {
                    title: "Version och variant",
                    text: "Den 13:e siffran sätts till 3 och de två första bitarna i den 17:e till 10.",
                },
            ],
            when: "Bara för att passa ett system som använder v3. För något nytt, v5 — även standarden rekommenderar v5 framför v3.",
            cautions: [
                "Den som kan gissa namnet kan räkna fram UUID:t.",
                "MD5 används inte längre för säkerhet. Använd inte v3 som hemlighet eller signatur.",
            ],
        },
        v8: {
            summary: [
                "Bara versionen (8) och varianten är satta; de övriga 122 bitarna bestämmer den som skapar det. Det innehåller vad skaparen beslutar — en tidslayout som ingen annan version har, en annan hash, ett systems egna nummer.",
                "Ett namnbaserat UUID som skapas med en nyare hash än SHA-1, till exempel SHA-256, ska också vara v8, inte v5, säger standarden (avsnitt 5.5) — bilden nedan visar ett sådant.",
                "Här skrivs versions- och variantbitarna över de 32 hexadecimala siffror du anger.",
            ],
            facts: [
                { label: "Skapas av", value: "122 bitar som skaparen väljer" },
                { label: "Sortering", value: "Beror på layouten" },
                { label: "Avslöjar", value: "Beror på layouten" },
                { label: "Unikhet", value: "Inte garanterad — upp till skaparen" },
                { label: "Standard", value: "RFC 9562, avsnitt 5.8; exempel i bilaga B" },
            ],
            layoutNote:
                "Exemplet i bilaga B.1 (en layout som innehåller en tid). Bara skaparen vet vad som ligger var.",
            how: [
                { title: "Innehåll", text: "Bestäm vad de 122 bitarna innehåller — här skriver du de 32 siffrorna." },
                { title: "Version", text: "Den 13:e siffran sätts till 8." },
                {
                    title: "Variant",
                    text: "De två första bitarna i den 17:e siffran sätts till 10. Resten förblir som de angavs.",
                },
            ],
            when: "När ett system behöver en egen layout. Inget garanterar att andra läser den på samma sätt.",
            cautions: [
                "Standarden säger att man inte ska anta att ett v8 är unikt (avsnitt 5.8). Att hålla isär värden är skaparens sak.",
                "Att läsa ett v8 säger ingenting utom versionen och varianten — fliken Läs delar inte heller upp resten.",
            ],
        },
        nil: {
            summary: [
                "UUID:t där alla 128 bitar är 0.",
                "Även versions- och variantbitarna är 0, så det är inte den här standardens variant. Fliken Läs visar det som Nil, inte som en version.",
            ],
            facts: [
                { label: "Värde", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Sortering", value: "Det minsta UUID:t" },
                { label: "Standard", value: "RFC 9562, avsnitt 5.9" },
            ],
            layoutNote: "Inga fält — alla 128 bitar är 0.",
            how: [],
            when: "För att säga ”inget värde” där ett UUID ska stå.",
            cautions: ["Nil är detsamma för alla. Använd det inte som id för något."],
        },
        max: {
            summary: [
                "UUID:t där alla 128 bitar är 1.",
                "Variantbitarna är 111, vilket inte är den här standardens variant (de är reserverade för framtiden). Fliken Läs visar det som Max.",
            ],
            facts: [
                { label: "Värde", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Sortering", value: "Det största UUID:t" },
                { label: "Standard", value: "RFC 9562, avsnitt 5.10" },
            ],
            layoutNote: "Inga fält — alla 128 bitar är 1.",
            how: [],
            when: "För att fylla en plats som kräver det största värdet, till exempel slutet av en lista.",
            cautions: ["Max är detsamma för alla. Använd det inte som id för något."],
        },
    },
    privacy: "De UUID som skapas och den text som klistras in lämnar aldrig den här enheten.",
};
