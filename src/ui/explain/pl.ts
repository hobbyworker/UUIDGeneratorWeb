import type { Explanation } from "./table";

export const pl: Explanation = {
    overview: {
        title: "Czym jest UUID",
        intro: [
            "UUID to 128-bitowy (16-bajtowy) identyfikator, zwykle zapisywany jako 32 cyfry szesnastkowe w grupach 8-4-4-4-12. Jest tworzony tak, by wartości powstające niezależnie — bez pytania kogokolwiek i bez rejestracji gdziekolwiek — nie kolidowały ze sobą. Dlatego używa się go jako identyfikatorów tworzonych w wielu miejscach naraz: kluczy w bazach danych oraz identyfikatorów plików, wiadomości i żądań.",
            "Sposób tworzenia i odczytywania UUID określa standard RFC 9562. GUID to to samo. To narzędzie tworzy i odczytuje każdą wersję ze standardu.",
        ],
        anatomyTitle: "Jak wygląda",
        anatomyCaption:
            "Przykład v4 ze standardu (dodatek A). 13. cyfra (4) to wersja; pierwsze dwa bity (10) 17. cyfry, czyli 9 (dwójkowo 1001), to wariant tego standardu. Co zawierają pozostałe cyfry, zależy od wersji — wybierz ją z listy.",
        versionDigit: "Wersja",
        variantDigit: "Wariant",
        glanceTitle: "Wersje w skrócie",
        glanceHead: {
            kind: "Wersja",
            made: "Z czego powstaje",
            sorted: "Sortuje się w kolejności utworzenia",
            shows: "Co zdradza wartość",
        },
        glance: {
            v4: { made: "Losowe bity", sorted: "Nie", shows: "Nic" },
            v7: { made: "Czas Unix + losowe bity", sorted: "Tak", shows: "Kiedy został utworzony" },
            v1: { made: "Czas + sekwencja zegara + węzeł", sorted: "Nie", shows: "Kiedy został utworzony, węzeł" },
            v6: {
                made: "To samo co v1 — czas od starszej części",
                sorted: "Tak",
                shows: "Kiedy został utworzony, węzeł",
            },
            v5: { made: "SHA-1 z przestrzeni nazw i nazwy", sorted: "Nie", shows: "Nic" },
            v3: { made: "MD5 z przestrzeni nazw i nazwy", sorted: "Nie", shows: "Nic" },
            v8: { made: "Cokolwiek wybierze twórca", sorted: "Zależy od układu", shows: "Zależy od układu" },
            nil: { made: "Wszystkie bity 0", sorted: "Najmniejszy", shows: "—" },
            max: { made: "Wszystkie bity 1", sorted: "Największy", shows: "—" },
        },
        adviceTitle: "Co wybrać",
        advice: {
            default: {
                title: "Bez szczególnego powodu",
                text: "Użyj v4. Przy 122 losowych bitach kolizją nie trzeba się martwić, a wartość niczego nie zdradza.",
            },
            sorted: {
                title: "Dla kluczy, które przybywają i są sortowane",
                text: "Użyj v7. Sortuje się w kolejności utworzenia, więc nowe wartości trafiają na koniec indeksu. Zdradza jednak, kiedy został utworzony.",
            },
            named: {
                title: "Gdy ta sama nazwa ma zawsze dawać ten sam identyfikator",
                text: "Użyj v5. v3 to starszy sposób z MD5, a standard zaleca zamiast niego v5.",
            },
            legacy: {
                title: "Aby pasować do istniejącego systemu",
                text: "Używaj v1 lub v6 tylko po to, by pasować do systemu, który ich używa. Standard zaleca v7 wszędzie tam, gdzie to możliwe.",
            },
        },
        cautionsTitle: "Na co uważać",
        cautions: [
            "UUID nie jest tajemnicą. Nie używaj go jako hasła, tokenu sesji ani klucza dostępu — niczego, co wpuszcza każdego, kto go zna. Standard (sekcja 8) mówi to samo.",
            "v1, v6 i v7 zawierają czas utworzenia, który każdy może odczytać (karta Odczytaj). Tam, gdzie ten czas nie może być widoczny, użyj v4.",
            "Niektóre programy umieszczają w węźle v1 i v6 adres MAC urządzenia. Taki UUID może zidentyfikować urządzenie, które go utworzyło.",
            "v3 i v5 powstają z nazwy. Kto zgadnie nazwę, może wyliczyć UUID.",
        ],
    },
    labels: {
        list: "Strony przewodnika",
        groups: {
            random: "Losowe",
            time: "Oparte na czasie",
            name: "Oparte na nazwie",
            custom: "Własne",
            special: "Wartości specjalne",
        },
        facts: "W skrócie",
        layout: "Co zawierają cyfry",
        layoutCaption: "Przykład ze standardu. Kolor pod każdą cyfrą oznacza jej pole w tabeli poniżej.",
        head: { field: "Pole", bits: "Bity", value: "Wartość", meaning: "Znaczenie" },
        bitsCount: "Bity: {bits}",
        fields: {
            time_low: "Czas, młodsza część",
            time_mid: "Czas, środkowa część",
            time_high: "Czas, starsza część",
            unix_ts_ms: "Czas Unix (milisekundy)",
            ver: "Wersja",
            var: "Wariant — 10: ten standard",
            clock_seq: "Sekwencja zegara",
            node: "Węzeł",
            rand_a: "Losowe — tutaj licznik",
            rand_b: "Losowe",
            random_a: "Losowe",
            random_b: "Losowe",
            random_c: "Losowe",
            md5_high: "Skrót MD5",
            md5_mid: "Skrót MD5",
            md5_low: "Skrót MD5",
            sha1_high: "Skrót SHA-1",
            sha1_mid: "Skrót SHA-1",
            sha1_low: "Skrót SHA-1",
            custom_a: "Wybrane przez twórcę",
            custom_b: "Wybrane przez twórcę",
            custom_c: "Wybrane przez twórcę",
        },
        timeRead: "Zapisany czas",
        nodeRandom: "Bit multicast węzła to 1 — węzeł utworzony losowo.",
        nodeMac: "Bit multicast węzła to 0 — może to być adres MAC urządzenia.",
        how: "Jak powstaje",
        when: "Kiedy używać",
        cautions: "Na co uważać",
        related: "Zobacz też",
        collision: {
            title: "Prawdopodobieństwo kolizji",
            caption:
                "Ile UUID v4 trzeba utworzyć, zanim dwa okażą się takie same? Prawdopodobieństwo wyliczone ze 122 losowych bitów. Aby osiągnęło 50%, potrzeba ich około 2,7×10¹⁸ — miliard na sekundę przez mniej więcej 86 lat.",
            x: "Utworzone UUID",
            y: "Szansa, że któreś dwa są takie same",
            count: "Utworzono",
            chance: "Szansa",
            half: "50%",
        },
        sorting: {
            title: "Po posortowaniu",
            caption:
                "32 UUID v4 i 32 UUID v7 utworzone przed chwilą na tym urządzeniu, a potem posortowane. W poziomie: kolejność utworzenia; w pionie: miejsce po sortowaniu. v7 leży na przekątnej — każda nowa wartość trafia na sam koniec. v4 jest rozrzucony — każda nowa wartość trafia w dowolne miejsce.",
            made: "Kolejność utworzenia",
            rank: "Miejsce po sortowaniu",
            again: "Utwórz ponownie",
            appended: "Na końcu: {appended}/{count}",
            point: "Utworzony jako nr {made} → po sortowaniu nr {rank}",
        },
        reorder: {
            title: "v1 i v6",
            caption:
                "Przykłady v1 i v6 ze standardu składają się z tego samego czasu, sekwencji zegara i węzła. v1 zapisuje najpierw młodszą część czasu; v6 zapisuje go od starszej części w dół. Dlatego v6 posortowany jako tekst układa się w kolejności czasu, a v1 nie.",
            time: "Czas (60 bitów)",
            high: "Starsza część",
            mid: "Środkowa część",
            low: "Młodsza część",
        },
        hash: {
            title: "Od nazwy do UUID",
            caption: "Przykład ze standardu (dodatek A). Dwie zmieniające się cyfry to wersja i wariant.",
            namespace: "Przestrzeń nazw (DNS)",
            name: "Nazwa (UTF-8)",
            digest: "{bits}-bitowy skrót {algorithm}",
            dropped: "Pozostałe bity ({bits}) są odrzucane",
            stamped: "UUID z wpisaną wersją i wariantem",
        },
        stamp: {
            title: "Wpisanie wersji i wariantu w twoje cyfry",
            caption:
                "Przykład ze standardu z dodatku B.2 — pierwsze 32 cyfry skrótu SHA-256 nazwy. 13. cyfra staje się 8; 17. cyfra, 9 (1001), już zaczyna się od 10, więc zostaje bez zmian.",
            input: "32 cyfry na wejściu",
            output: "v8",
        },
        order: {
            title: "Po posortowaniu",
            caption: "Przykłady z tych stron, od najmniejszego. Nil jest zawsze pierwszy, a Max zawsze ostatni.",
        },
    },
    kinds: {
        v4: {
            summary: [
                "Losowy UUID. Ze 128 bitów wszystkie 122 poza wersją (4 bity) i wariantem (2 bity) są losowe.",
                "Wartość nic nie znaczy: nie pokazuje, kiedy ani gdzie została utworzona.",
            ],
            facts: [
                { label: "Z czego powstaje", value: "122 losowe bity" },
                { label: "Sortowanie", value: "Nie sortuje się" },
                { label: "Co zdradza", value: "Nic" },
                { label: "50% szans na kolizję", value: "Przy około 2,7×10¹⁸ utworzonych" },
                { label: "Standard", value: "RFC 9562, sekcja 5.4" },
            ],
            how: [
                {
                    title: "Losowe bity",
                    text: "128 bitów z kryptograficznie bezpiecznego źródła losowości — tutaj z crypto.getRandomValues przeglądarki.",
                },
                { title: "Wersja", text: "13. cyfra jest ustawiana na 4." },
                { title: "Wariant", text: "Pierwsze dwa bity 17. cyfry są ustawiane na 10. Reszta pozostaje losowa." },
            ],
            when: "Bez szczególnego powodu — w większości identyfikatorów. Sprawdza się jako klucz bazy danych, ale każda nowa wartość trafia w dowolne miejsce indeksu, więc dla bardzo dużych tabel lepszy jest v7 (standard, sekcja 2.1).",
            cautions: [
                "Losowy nie znaczy tajny. Standard (sekcja 8) mówi, by nie zakładać, że UUID jest trudny do odgadnięcia.",
                "Powyższe prawdopodobieństwo dotyczy równomiernie losowych bitów. Standard zaleca kryptograficznie bezpieczne źródło losowości (sekcja 6.9).",
            ],
        },
        v7: {
            summary: [
                "Pierwsze 48 bitów zawiera czas Unix (milisekundy od 1970 roku); reszta to losowe bity. Dlatego sortuje się w kolejności utworzenia i można z niego odczytać, kiedy został utworzony.",
                "Kilku UUID utworzonych w tej samej milisekundzie nie uporządkuje sam czas. Tutaj 12 bitów tuż za czasem (rand_a) to licznik, który zachowuje kolejność utworzenia także w obrębie jednej milisekundy (pierwsza metoda z sekcji 6.2).",
            ],
            facts: [
                {
                    label: "Z czego powstaje",
                    value: "48 bitów czasu Unix + 12-bitowy licznik + 62 losowe bity (tak jak tutaj)",
                },
                { label: "Sortowanie", value: "W kolejności utworzenia" },
                { label: "Co zdradza", value: "Kiedy został utworzony (z dokładnością do milisekundy)" },
                { label: "Zakres czasu", value: "Od 1970 do roku 10889" },
                { label: "Standard", value: "RFC 9562, sekcje 5.7 i 6.2" },
            ],
            how: [
                {
                    title: "Czas",
                    text: "Bieżący czas jako liczba milisekund od 1970-01-01 00:00 UTC trafia do pierwszych 48 bitów.",
                },
                { title: "Wersja", text: "13. cyfra jest ustawiana na 7." },
                {
                    title: "Licznik",
                    text: "Pierwsza wartość w nowej milisekundzie ustawia 12 bitów losowo (z najwyższym bitem 0, by licznik się nie przepełnił); każda kolejna w tej samej milisekundzie dodaje jeden. Nawet gdy zegar cofnie się w czasie, nowa wartość nigdy nie jest mniejsza od poprzedniej.",
                },
                { title: "Wariant i reszta", text: "Wariant jest ustawiany na 10; pozostałe 62 bity są losowe." },
            ],
            when: "Klucze baz danych oraz rekordy, zdarzenia i logi przybywające w kolejności czasu. Również standard zaleca v7 zamiast v1 i v6 wszędzie tam, gdzie to możliwe (sekcja 5.7).",
            cautions: [
                "Zdradza, kiedy został utworzony, z dokładnością do milisekundy. Tam, gdzie nie może to być znane, użyj v4.",
                "Jeśli zegar urządzenia jest źle ustawiony, zapisany czas również jest błędny.",
            ],
        },
        v1: {
            summary: [
                "Składa się z 60-bitowego czasu (odstępy 100-nanosekundowe od 15 października 1582 roku), 14-bitowej sekwencji zegara i 48-bitowego węzła.",
                "Czas jest zapisany od młodszej części, więc sortowanie tekstu nie układa go w kolejności czasu — zobacz rysunek poniżej.",
                "Węzeł miał być adresem MAC urządzenia; tutaj jest losowy (standard, sekcja 6.10 — z bitem multicast ustawionym na 1).",
            ],
            facts: [
                { label: "Z czego powstaje", value: "60 bitów czasu + 14-bitowa sekwencja zegara + 48-bitowy węzeł" },
                {
                    label: "Sortowanie",
                    value: "Nie sortuje się — 32 bity czasu na początku zaczynają się od nowa mniej więcej co 7 minut (429 sekund)",
                },
                { label: "Co zdradza", value: "Kiedy został utworzony (z dokładnością do 100 nanosekund), węzeł" },
                { label: "Zakres czasu", value: "Od 1582 do roku 5236" },
                { label: "Standard", value: "RFC 9562, sekcja 5.1" },
            ],
            how: [
                {
                    title: "Czas",
                    text: "Bieżący czas w odstępach 100-nanosekundowych od 1582-10-15 00:00 UTC. Gdy w tej samej milisekundzie powstaje kilka, każdy kolejny dodaje jeden, więc żadne dwa nie są takie same.",
                },
                {
                    title: "Podział",
                    text: "60 bitów dzieli się na młodsze 32 (time_low), środkowe 16 (time_mid) i starsze 12 (time_high), zapisane w tej kolejności, z wersją 1 przed time_high.",
                },
                {
                    title: "Sekwencja zegara i węzeł",
                    text: "Wybierane losowo raz, gdy ta strona jest otwarta, i potem zachowywane. Bit multicast węzła jest ustawiany na 1.",
                },
            ],
            when: "Aby pasować do systemu, który używa v1. Do nowych zastosowań — v7.",
            cautions: [
                "Zdradza, kiedy został utworzony, z dokładnością do 100 nanosekund.",
                "v1 utworzony przez inny program może zawierać w węźle adres MAC urządzenia, który pozwala to urządzenie zidentyfikować. Standard zaleca, by nie umieszczać adresów MAC w UUID (sekcja 8).",
            ],
        },
        v6: {
            summary: [
                "Ten sam czas, sekwencja zegara i węzeł co w v1, ale czas jest zapisany od starszej części w dół. Dlatego sortuje się w kolejności utworzenia.",
                "Tutaj, zgodnie z zaleceniem standardu, każdy UUID dostaje nową losową sekwencję zegara i nowy węzeł (sekcja 5.6).",
            ],
            facts: [
                {
                    label: "Z czego powstaje",
                    value: "To samo co v1 — 60 bitów czasu + 14-bitowa sekwencja zegara + 48-bitowy węzeł",
                },
                { label: "Sortowanie", value: "W kolejności utworzenia" },
                { label: "Co zdradza", value: "Kiedy został utworzony (z dokładnością do 100 nanosekund), węzeł" },
                { label: "Zakres czasu", value: "Od 1582 do roku 5236" },
                { label: "Standard", value: "RFC 9562, sekcja 5.6" },
            ],
            how: [
                { title: "Czas", text: "Jak w v1 — odstępy 100-nanosekundowe od 1582-10-15 00:00 UTC." },
                {
                    title: "Podział",
                    text: "60 bitów jest zapisywanych od starszej części: 32 bity, 16 bitów, wersja 6, a potem ostatnie 12 bitów.",
                },
                {
                    title: "Sekwencja zegara i węzeł",
                    text: "Wybierane losowo dla każdego UUID. Bit multicast węzła jest ustawiany na 1.",
                },
            ],
            when: "Gdy system używający v1 potrzebuje sortowania. Systemy, które nie używają v1, powinny używać v7 — tak mówi standard (sekcja 5.6).",
            cautions: ["Tak jak v1 zdradza, kiedy został utworzony, z dokładnością do 100 nanosekund."],
        },
        v5: {
            summary: [
                "Powstaje przez obliczenie skrótu SHA-1 z UUID przestrzeni nazw i nazwy. Ta sama przestrzeń nazw i nazwa dają ten sam UUID, niezależnie od tego, kiedy i gdzie zostanie utworzony.",
                "Standard wymienia cztery przestrzenie nazw — DNS (nazwy domen), URL, OID i X.500 DN — a jako przestrzeń nazw może służyć dowolny inny UUID. Standard nie określa, jak nazwa staje się bajtami; tutaj jest to UTF-8, łącznie ze spacjami na początku i na końcu.",
            ],
            facts: [
                {
                    label: "Z czego powstaje",
                    value: "UUID przestrzeni nazw + nazwa → pierwsze 128 bitów SHA-1 (160 bitów)",
                },
                { label: "Sortowanie", value: "Nie sortuje się" },
                { label: "Co zdradza", value: "Nic — ale kto zgadnie nazwę, może utworzyć go ponownie i porównać" },
                { label: "To samo wejście", value: "Zawsze ten sam UUID" },
                { label: "Standard", value: "RFC 9562, sekcja 5.5" },
            ],
            how: [
                { title: "Połączenie", text: "Bajty nazwy są dopisywane po 16 bajtach UUID przestrzeni nazw." },
                { title: "Skrót", text: "SHA-1 daje 160 bitów; używane są tylko pierwsze 128." },
                {
                    title: "Wersja i wariant",
                    text: "13. cyfra jest ustawiana na 5, a pierwsze dwa bity 17. cyfry na 10.",
                },
            ],
            when: "Gdy nazwa ma zawsze dawać ten sam identyfikator — na przykład jeden identyfikator na URL albo klucz, który przy ponownym utworzeniu wychodzi taki sam.",
            cautions: [
                "Kto zgadnie nazwę, może wyliczyć UUID.",
                "SHA-1 nie jest już używany do celów bezpieczeństwa. Nie używaj v5 jako tajemnicy ani podpisu.",
            ],
        },
        v3: {
            summary: [
                "Powstaje tak samo jak v5, ale skrótem jest MD5. MD5 daje 128 bitów i wszystkie są używane.",
                "Ta sama przestrzeń nazw i nazwa dają w v3 inny UUID niż w v5.",
            ],
            facts: [
                { label: "Z czego powstaje", value: "UUID przestrzeni nazw + nazwa → MD5 (128 bitów)" },
                { label: "Sortowanie", value: "Nie sortuje się" },
                { label: "Co zdradza", value: "Nic — ale kto zgadnie nazwę, może utworzyć go ponownie i porównać" },
                { label: "To samo wejście", value: "Zawsze ten sam UUID" },
                { label: "Standard", value: "RFC 9562, sekcja 5.3" },
            ],
            how: [
                { title: "Połączenie", text: "Bajty nazwy są dopisywane po 16 bajtach UUID przestrzeni nazw." },
                { title: "Skrót", text: "MD5 daje 128 bitów." },
                {
                    title: "Wersja i wariant",
                    text: "13. cyfra jest ustawiana na 3, a pierwsze dwa bity 17. cyfry na 10.",
                },
            ],
            when: "Tylko po to, by pasować do systemu, który używa v3. Do nowych zastosowań — v5; również standard zaleca v5 zamiast v3.",
            cautions: [
                "Kto zgadnie nazwę, może wyliczyć UUID.",
                "MD5 nie jest już używany do celów bezpieczeństwa. Nie używaj v3 jako tajemnicy ani podpisu.",
            ],
        },
        v8: {
            summary: [
                "Ustawione są tylko wersja (8) i wariant; o pozostałych 122 bitach decyduje ten, kto go tworzy. Zawiera to, co ustali twórca — układ czasu, którego nie ma żadna inna wersja, inny skrót, własne numery systemu.",
                "UUID oparty na nazwie, utworzony skrótem nowszym niż SHA-1, np. SHA-256, również powinien być v8, a nie v5 — mówi standard (sekcja 5.5). Rysunek poniżej przedstawia właśnie taki UUID.",
                "Tutaj bity wersji i wariantu są wpisywane w 32 cyfry szesnastkowe, które podasz.",
            ],
            facts: [
                { label: "Z czego powstaje", value: "122 bity wybrane przez twórcę" },
                { label: "Sortowanie", value: "Zależy od układu" },
                { label: "Co zdradza", value: "Zależy od układu" },
                { label: "Unikalność", value: "Niezagwarantowana — zależy od twórcy" },
                { label: "Standard", value: "RFC 9562, sekcja 5.8; przykłady w dodatku B" },
            ],
            layoutNote: "Przykład z dodatku B.1 (układ zawierający czas). Tylko twórca wie, co gdzie jest.",
            how: [
                { title: "Zawartość", text: "Ustal, co zawierają 122 bity — tutaj wpisujesz 32 cyfry." },
                { title: "Wersja", text: "13. cyfra jest ustawiana na 8." },
                {
                    title: "Wariant",
                    text: "Pierwsze dwa bity 17. cyfry są ustawiane na 10. Reszta pozostaje taka, jak podano.",
                },
            ],
            when: "Gdy system potrzebuje własnego układu. Nic nie gwarantuje, że inni odczytają go tak samo.",
            cautions: [
                "Standard mówi, by nie zakładać, że v8 jest unikalny (sekcja 5.8). O rozróżnienie wartości musi zadbać twórca.",
                "Odczyt v8 nie mówi nic poza wersją i wariantem — karta Odczytaj też nie rozkłada reszty na części.",
            ],
        },
        nil: {
            summary: [
                "UUID, w którym wszystkie 128 bitów to 0.",
                "Jego bity wersji i wariantu też są równe 0, więc nie jest to wariant tego standardu. Karta Odczytaj pokazuje go jako Nil, a nie jako wersję.",
            ],
            facts: [
                { label: "Wartość", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Sortowanie", value: "Najmniejszy UUID" },
                { label: "Standard", value: "RFC 9562, sekcja 5.9" },
            ],
            layoutNote: "Brak pól — wszystkie 128 bitów to 0.",
            how: [],
            when: "Aby wyrazić „brak wartości” tam, gdzie powinien być UUID.",
            cautions: ["Nil jest taki sam dla wszystkich. Nie używaj go jako identyfikatora czegokolwiek."],
        },
        max: {
            summary: [
                "UUID, w którym wszystkie 128 bitów to 1.",
                "Jego bity wariantu to 111, czyli nie wariant tego standardu (ta wartość jest zarezerwowana na przyszłość). Karta Odczytaj pokazuje go jako Max.",
            ],
            facts: [
                { label: "Wartość", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Sortowanie", value: "Największy UUID" },
                { label: "Standard", value: "RFC 9562, sekcja 5.10" },
            ],
            layoutNote: "Brak pól — wszystkie 128 bitów to 1.",
            how: [],
            when: "Aby wypełnić miejsce, które wymaga największej wartości, np. koniec listy.",
            cautions: ["Max jest taki sam dla wszystkich. Nie używaj go jako identyfikatora czegokolwiek."],
        },
    },
    privacy: "Utworzone UUID i wklejony tekst nigdy nie opuszczają tego urządzenia.",
};
