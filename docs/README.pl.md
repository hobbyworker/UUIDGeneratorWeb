<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ikona aplikacji"></p>

<h1 align="center">Generator UUID dla stron internetowych</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pl/services/uuid-generator/">Strona internetowa</a> · <a href="https://hobbyworker.me/pl/projects/uuid-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <b>Polski</b> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Komponent webowy, który tworzy UUID wszystkich wersji z RFC 9562 — wersji 4, 7, 1, 6, 5, 3 i 8 oraz UUID Nil i Max — i
odczytuje wklejone do niego UUID: jaką wersję i wariant ma UUID, jaki czas jest w nim zapisany i jak wygląda ta sama
wartość w innych formach zapisu. Wklej log albo dowolny inny tekst, a każdy zawarty w nim UUID zostanie znaleziony.
Wszystko odbywa się w przeglądarce: utworzone UUID i wklejony tekst nigdy nie są nigdzie wysyłane.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Generator UUID na karcie Generuj z wybraną wersją 7 i polem Liczba ustawionym na 5: pięć UUID w wersji 7, które mają wspólne pierwsze cyfry i rosną kolejno, każdy z przyciskiem kopiowania, nad przyciskami Kopiuj wszystko i Pobierz">
  </picture>
</p>

| Wersja    | Jak powstaje                                                                                         |
| --------- | ---------------------------------------------------------------------------------------------------- |
| 4         | 122 losowe bity                                                                                      |
| 7         | czas Unix w milisekundach, 12-bitowy licznik i losowe bity — sortuje się w kolejności tworzenia UUID |
| 1         | czas w krokach co 100 nanosekund od 1582 roku, sekwencja zegara i węzeł                              |
| 6         | te same pola co w wersji 1, ułożone tak, by UUID sortowały się według czasu                          |
| 5         | skrót SHA-1 z przestrzeni nazw i nazwy                                                               |
| 3         | skrót MD5 z przestrzeni nazw i nazwy                                                                 |
| 8         | 32 własne cyfry szesnastkowe, w których ustawiane są tylko bity wersji i wariantu                    |
| Nil · Max | wszystkie 128 bitów to 0 · wszystkie 128 bitów to 1                                                  |

- **Generuj** — do 1 000 naraz. UUID w wersji 7 zachowują kolejność utworzenia nawet w obrębie jednej milisekundy: 12
  bitów po czasie to licznik, który zaczyna od losowej wartości (pierwsza metoda z sekcji 6.2 standardu). Wersje 1 i 6
  biorą bieżący czas, losową sekwencję zegara i losowy węzeł — nie adres MAC urządzenia — z ustawionym bitem
  multicast, jak mówi sekcja 6.10. Wersje 5 i 3 biorą przestrzeń nazw — DNS, URL, OID, X.500 albo własny UUID — i
  nazwę, a ta sama nazwa zawsze daje ten sam UUID.
- **Formy zapisu** — małe lub wielkie litery, z łącznikami lub bez, bez otoczenia, w nawiasach klamrowych albo jako
  URN.
- **Kopiowanie i pobieranie** — skopiuj jeden UUID albo wszystkie: po jednym w wierszu, w cudzysłowach i rozdzielone
  przecinkami, jako tablicę JSON albo jako SQL `IN (…)`; pobierz je jako plik .txt, .csv lub .json.
- **Odczytaj** — wklej UUID zapisany małymi lub wielkimi literami, z łącznikami lub bez, w nawiasach klamrowych albo
  jako `urn:uuid:…`, a zobaczysz jego wersję, wariant, zapisany w nim czas (wersje 1, 6 i 7, w UTC i w czasie
  lokalnym), sekwencję zegara i węzeł albo informację, że to UUID Nil lub Max. Ta sama wartość jest pokazana w siedmiu
  formach zapisu, każda z przyciskiem kopiowania: małe litery, wielkie litery, nawiasy klamrowe, URN, bez łączników,
  Base64 i zapis dziesiętny.
- **Wyszukiwanie w tekście** — wklej kilka wierszy albo log, a każdy zapisany w nim z łącznikami UUID zostanie
  znaleziony i pokazany na liście wraz z wersją; na liście jest pierwszych 1 000, a pozostałe są tylko liczone.
  Wybierz jeden, aby go odczytać.
- **Przewodnik** — trzecia karta objaśnia UUID: czym jest UUID, jak jest zbudowany, wersje w skrócie, co wybrać i na
  co uważać, a dalej strona dla każdej wersji — czym jest i kiedy jej używać, jak powstaje, na co uważać, przykład ze
  standardu z każdą cyfrą pokolorowaną według jej pola oraz własny rysunek (jak prawdopodobne jest powtórzenie się
  wersji 4, jak sortuje się wersja 7, wersje 1 i 6 obok siebie, obliczanie skrótu w wersjach 5 i 3, bity wersji 8
  nałożone na twoje cyfry oraz miejsce UUID Nil i Max w sortowaniu).

<p align="center"><img src="../.github/read.png" width="720" alt="Karta Odczytaj z wklejonymi trzema wierszami logu: trzy znalezione UUID, oznaczone v7, v6 i v1, i odczytany pierwszy z nich — wersja 7, czas Unix; wariant RFC 9562; zapisany czas, w UTC i w czasie lokalnym — nad jego siedmioma formami zapisu: małe litery, wielkie litery, nawiasy klamrowe, URN, bez łączników, Base64 i zapis dziesiętny"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Karta Przewodnik otwarta na wersji 7: po lewej lista stron pogrupowanych jako Losowe, Oparte na czasie, Oparte na nazwie, Własne i Wartości specjalne, a po prawej tabela faktów — 48 bitów czasu Unix, 12-bitowy licznik i 62 losowe bity; w kolejności utworzenia; RFC 9562, sekcje 5.7 i 6.2 — nad przykładem ze standardu z kolorową linią pod każdym polem i tabelą jego pól"></p>

Każda wersja jest tu tworzona i odczytywana w TypeScripcie na podstawie RFC 9562 i testowana na przykładach z samego
standardu (dodatek A) oraz przez odczytanie z powrotem tego, co zostało utworzone — wersji, wariantu i czasu. Liczby
losowe pochodzą wyłącznie z `crypto.getRandomValues`. MD5 i SHA-1 dla wersji 3 i 5 pochodzą z
[hash-wasm](https://github.com/Daninet/hash-wasm).

Narzędzie jest dostępne w 22 językach — angielskim, koreańskim, japońskim, chińskim (uproszczonym i tradycyjnym),
niemieckim, hiszpańskim (Hiszpania i Ameryka Łacińska), francuskim, włoskim, portugalskim (Portugalia i Brazylia),
niderlandzkim, szwedzkim, polskim, rosyjskim, tureckim, arabskim, hindi, tajskim, indonezyjskim i wietnamskim — i
używa języka strony, na której się znajduje. W pozostałych językach wyświetla się po angielsku. Kolory odpowiadają
jasnemu lub ciemnemu ustawieniu urządzenia albo ustawieniu samej strony, jeśli strona je przekaże.

Kod źródłowy w tym repozytorium jest objęty licencją MIT. Ikona na górze jest pokazana wyłącznie poglądowo: nie
obejmuje jej licencja MIT, lecz CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), i nie ma
jej w kompilacjach zbudowanych z tego repozytorium.

## Wypróbuj

Generator UUID działa na [hobbyworker.me](https://hobbyworker.me/pl/services/uuid-generator/), we wszystkich 22
językach.

## Wymagania

- Aktualna przeglądarka: Chrome lub Edge 111 albo nowsze, Safari 16.4 albo nowsze, Firefox 121 albo nowszy.
- Narzędzie z niczym się nie łączy: poza wczytaniem własnych plików nie wysyła żadnych żądań. Content Security Policy
  musi zezwalać na te pliki i WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`) oraz na style, które element
  umieszcza we własnym shadow root (`style-src 'unsafe-inline'`). Bez WebAssembly wersje 5 i 3 informują, że na tej
  stronie nie można obliczyć skrótu; wszystko inne działa.
- Kopiowanie korzysta ze schowka przeglądarki, do którego strona ma dostęp tylko przez HTTPS (albo na `localhost`). W
  innych przypadkach przycisk kopiowania informuje, że nie udało się skopiować, a wartość można zaznaczyć i skopiować
  ręcznie.

## Budowanie

```sh
npm install
npm run dev     # strona demonstracyjna na porcie 5194, z przełącznikami języka, motywu i szerokości
npm test        # testy jednostkowe (Vitest)
npm run build   # dist/uuid-generator.js, jego chunki i THIRD_PARTY_LICENSES.txt
```

Budowanie i testy sprawdzono z Node.js 24.

`dist/uuid-generator.js` to moduł ES, który zawiera Svelte i hash-wasm i po wczytaniu rejestruje `<uuid-generator>`.
Obok niego leżą jego chunki, wczytywane w razie potrzeby: przewodnik po angielsku (`uuid-generator-en-….js`) oraz —
dla każdego innego języka — jego teksty i jego przewodnik (dwa pliki o nazwie `uuid-generator-ko-….js`). Trzymaj je w
jednym folderze i dołączaj do nich plik `THIRD_PARTY_LICENSES.txt`.

## Sposób użycia

1. **Generuj**, pierwsza karta: po otwarciu narzędzia jest już tam UUID w wersji 4. Wybierz wersję w grupie
   **Wersja**; wiersz pod wersjami mówi, jak powstaje ta wersja, a ⓘ obok niego otwiera stronę tej wersji w
   przewodniku.
2. Wersje 4, 7, 1 i 6 można tworzyć hurtowo: **Liczba** przyjmuje do 1 000, a **Generuj ponownie** tworzy nowy zestaw.
   **Wielkie litery**, **Bez łączników** i **Otaczanie** — brak, nawiasy klamrowe `{…}` albo URN `urn:uuid:…` —
   zmieniają sposób zapisu (URN zawsze zawiera łączniki).
3. Wersje 5 i 3: wybierz **Przestrzeń nazw** — DNS (nazwa domeny), URL, OID, X.500 DN albo **Wpisz własną**, aby podać
   UUID przestrzeni nazw — i wpisz nazwę w polu **Nazwa**; UUID pojawia się w trakcie pisania. Wersja 8: wpisz 32
   cyfry szesnastkowe w polu **Zawartość**, a pojawią się z ustawionymi bitami wersji i wariantu. Nil i Max to zawsze
   ta sama wartość.
4. Każdy UUID ma przycisk kopiowania. **Kopiuj wszystko** kopiuje je w formie wybranej obok — **Po jednym w wierszu**,
   **W cudzysłowach, rozdzielone przecinkami**, **Tablica JSON** albo **SQL IN (…)** — a **Pobierz** zapisuje je w
   typie pliku wybranym obok: .txt, .csv lub .json.
5. **Odczytaj**, druga karta: wklej UUID albo tekst zawierający UUID. Pojedyncza wartość może być zapisana małymi lub
   wielkimi literami, z łącznikami lub bez, w nawiasach klamrowych albo jako `urn:uuid:…`; w tekście wyszukiwane są
   UUID zapisane z łącznikami. Gdy jest ich kilka, są pokazane na liście wraz z wersjami, a odczytywany jest pierwszy;
   wybierz inny, aby go odczytać.
6. Co jest odczytywane: **Wersja** i **Wariant**, **Zapisany czas** w wersjach 1, 6 i 7 — w UTC i w czasie lokalnym —
   **Sekwencja zegara** i **Węzeł** w wersjach 1 i 6 (wraz z informacją, czy węzeł utworzono losowo, czy może to być
   adres MAC) oraz **Inne formy zapisu**: ten sam UUID małymi literami, wielkimi literami, w nawiasach klamrowych,
   jako URN, bez łączników, w Base64 i dziesiętnie, każda forma z przyciskiem kopiowania.
7. **Przewodnik**, trzecia karta, zawiera listę stron — najpierw **Czym jest UUID**, potem wersje — i pokazuje wybraną
   stronę. ⓘ na karcie Generuj otwiera stronę wybranej wersji.

## Użycie na stronie

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

Element nie ma własnych atrybutów.

- Język to `lang` elementu albo najbliższego przodka — zwykle `<html lang>` — i zmienia się razem z nim. Języka
  przeglądarki używa się tylko wtedy, gdy żaden element go nie deklaruje. Języki to `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (Hiszpania) `es-419` (Ameryka Łacińska) `fr` `pt` (Portugalia) `pt-br` (Brazylia) `vi` `de` `it` `pl` `ru`
  `th` `ar` `nl` `sv` `tr` `hi`; znaczniki takie jak `zh-TW` czy `pt-BR` są odwzorowywane na odpowiedni język. W
  języku arabskim narzędzie ma układ od prawej do lewej, a UUID, cyfry i kod pozostają zapisane od lewej do prawej;
  wykresy przewodnika nie są odbijane lustrzanie.
- Tryb jasny lub ciemny wynika z właściwości CSS `color-scheme`, domyślnie z ustawienia urządzenia. Aby element
  podążał za trybem ciemnym strony, nadaj mu własną wartość: `uuid-generator { color-scheme: inherit; }` przejmuje
  ustawienie strony, albo `uuid-generator { color-scheme: dark; }` na czas, gdy strona jest ciemna. Przeglądarki bez
  `light-dark()` (Chrome i Edge przed wersją 123, Firefox przed 120, Safari przed 17.5) pokazują jasne kolory.
- Element wypełnia szerokość, którą daje mu kontener, i zmienia swój układ, gdy jest ona mała.
- W `localStorage` przechowywany jest jeden wpis, `uuid-generator:preferences`: wersja, liczba, wielkie litery, bez
  łączników, otaczanie, forma kopiowania, typ pliku, rodzaj przestrzeni nazw i ostatnio używana karta. Utworzone lub
  wklejone UUID, nazwy, wpisany UUID przestrzeni nazw i cyfry wersji 8 nigdy nie są przechowywane. Gdy narzędzie
  otworzy się ponownie, od razu tworzy tę wersję w tej liczbie (wersje 5, 3 i 8 czekają na to, co zostanie wpisane).
- Adres strony wskazuje, która karta jest otwarta — `?tab=generate`, `?tab=read` albo `?tab=explain` — a `&version=v7`
  (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) wybiera wersję na karcie Generuj albo otwiera jej stronę w
  przewodniku, więc do obu można podać link. Gdy nie ma `tab`, otwiera się ostatnio używana karta. Element zapisuje te
  dwa parametry za pomocą `history.replaceState`, a wszystkie pozostałe zostawia bez zmian. To, co zostało wpisane lub
  wklejone, nigdy nie trafia do adresu.
- To, co robi użytkownik, wychodzi na zewnątrz jako zdarzenie `uuid-generator`, które bąbelkuje i jest composed. Jego
  `detail` zawiera rodzaje i liczby, nigdy utworzony lub wklejony UUID, nazwę, wpisaną przestrzeń nazw ani cyfry
  wersji 8:

  | `detail.type` | Wysyłane                                                                                                                                                                                                                                          | Pozostałe pola                                                                                                                                                                                                        |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `generate`    | gdy UUID są tworzone w wyniku działania użytkownika — wybrania wersji, zmiany liczby, naciśnięcia **Generuj ponownie**; dla wersji 5, 3 i 8, gdy wpisany tekst nie zmienia się przez 1,5 sekundy. Nie dla UUID tworzonego przy otwarciu narzędzia | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` — liczba utworzonych UUID                                                                                                                         |
  | `copy`        | gdy kopiowany jest jeden UUID lub wszystkie                                                                                                                                                                                                       | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql` albo `one`), `count` — liczba skopiowanych UUID                                                                                                        |
  | `download`    | gdy UUID są pobierane                                                                                                                                                                                                                             | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                                |
  | `option`      | gdy zmieniane jest ustawienie na karcie Generuj                                                                                                                                                                                                   | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` — nowa wartość: `true` lub `false` dla przełącznika, `none` `braces` `urn`, forma kopiowania, typ pliku albo `dns` `url` `oid` `x500` `custom` |
  | `read`        | gdy wklejony tekst jest odczytywany, po tym jak nie zmienia się przez 1,5 sekundy                                                                                                                                                                 | `count` — liczba znalezionych UUID (`0`, gdy nie ma żadnego), `version` — czym jest pierwszy (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant` albo `none`)                                             |
  | `copy_form`   | gdy kopiowana jest jedna z form zapisu odczytanego UUID                                                                                                                                                                                           | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                                      |
  | `tab`         | gdy wybierana jest karta                                                                                                                                                                                                                          | `tab` (`generate` `read` `explain`)                                                                                                                                                                                   |
  | `explain`     | gdy wywoływana jest strona wersji w przewodniku                                                                                                                                                                                                   | `version`                                                                                                                                                                                                             |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` oraz typy `UuidEvent` i `Language` są eksportowane.

Własny build może dodać do narzędzia dwie części. `buttonRowItem()` zwraca komponent Svelte rysowany na końcu rzędu
kart, a `footer()` — rysowany na samym dole; każdy otrzymuje aktualnie wyświetlany język (`{ language }`) i znajduje
się wewnątrz shadow root narzędzia, w jego kolorach:

```ts
import { defineUuidGenerator, UuidGeneratorElement } from "./src/app/index.ts";
import Footer from "./Footer.svelte";

class MyUuidGenerator extends UuidGeneratorElement {
  protected footer() {
    return Footer;
  }
}
defineUuidGenerator("uuid-generator", MyUuidGenerator);
```

`src/app/index.ts` niczego nie rejestruje, więc podklasa może przyjąć nazwę `uuid-generator`. Kod źródłowy korzysta z
aliasów ścieżek ustawionych w `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); build, który go
kompiluje, potrzebuje takich samych.

## Struktura

```
src/
├── domain/         tworzenie i odczytywanie UUID bit po bicie — układ każdej wersji, czasy, licznik wersji 7, przestrzenie nazw — wyszukiwanie UUID w tekście, formy kopiowania i pliki, preferencje (bez operacji wejścia-wyjścia)
├── data/           liczby losowe i zegar przeglądarki, MD5 i SHA-1 (hash-wasm), localStorage, schowek, pobieranie plików, adres i język strony
├── presentation/   to, co rysuje interfejs: generowanie, odczytywanie, karty, strony i rysunki przewodnika, zdarzenia, język
├── ui/             interfejs (Svelte), jego teksty w 22 językach (words/), przewodnik w 22 językach (explain/), rysunki (figures/)
└── app/            element <uuid-generator> — index.ts to publiczne API i niczego nie rejestruje, main.ts to punkt wejścia bundla
tests/              Vitest — przykłady ze standardu, tworzenie i odczytywanie z powrotem, wyszukiwanie UUID w tekście, preferencje i adres, teksty, przewodnik i rysunki
scripts/            sprawdzenie, czy każdy import wskazuje do wewnątrz: ui → presentation → domain ← data
licenses/           licencja ikony na górze (CC BY-SA 4.0)
docs/               te pliki README
index.html          strona demonstracyjna
```

Tylko `ui` i `app` importują Svelte; pilnuje tego `npm run check`. Teksty w każdym języku mają te same klucze i
symbole zastępcze co angielskie; tego też pilnują kontrola typów i testy.

## Ograniczenia

- Wersja 2 (DCE Security) jest poza standardem i nie jest tworzona; przy odczycie jest nazywana, ale nie rozkładana na
  części.
- Wersje 7, 1 i 6 biorą czas z zegara urządzenia: zegar, który źle chodzi, daje zły czas.
- Odczytanie UUID w wersji 5 lub 3 podaje jego wersję, ale nie przestrzeń nazw i nazwę, z których powstał; sprawdzanie
  UUID względem nazwy nie jest dostępne.
- Kolejność bajtów w strukturze GUID firmy Microsoft nie jest odwracana: GUID skopiowany z jego bajtów w tej
  kolejności jest odczytywany jako inny UUID.
- W tekście wyszukiwane są tylko UUID zapisane z łącznikami; UUID bez łączników jest odczytywany tylko wtedy, gdy
  stanowi całe dane wejściowe. UUID zapisanego w Base64 lub jako liczba dziesiętna nie można wkleić do odczytu.
- Naraz tworzonych jest do 1 000 UUID, a na liście pokazywanych jest do 1 000 znalezionych.
- Identyfikatory, które nie są UUID — ULID, NanoID, KSUID, Snowflake i podobne — nie są tworzone ani odczytywane.

## Licencja

MIT — zobacz [LICENSE](../LICENSE). Licencje Svelte i hash-wasm znajdują się w pliku `THIRD_PARTY_LICENSES.txt`,
tworzonym podczas budowania. Ikona na górze: CC BY-SA 4.0 — zobacz
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
