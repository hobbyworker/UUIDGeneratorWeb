<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Appsymbol"></p>

<h1 align="center">UUID-generator för webben</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/sv/services/uuid-generator/">Webbplats</a> · <a href="https://hobbyworker.me/sv/projects/uuid-generator/">Blogg</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <b>Svenska</b> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

En webbkomponent som skapar UUID av alla versioner i RFC 9562 – version 4, 7, 1, 6, 5, 3 och 8 samt Nil- och
Max-UUID – och läser de UUID som klistras in i den: vilken version och variant ett UUID har, tiden som är inskriven i
det och samma värde i andra format. Klistra in en logg eller vilken annan text som helst, så hittas varje UUID i den.
Allt sker i webbläsaren: de UUID som skapas och texten som klistras in skickas aldrig någonstans.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="UUID-generatorn på fliken Generera med version 7 vald och ”Antal” satt till 5: fem UUID av version 7 som har samma första siffror och räknar uppåt, vart och ett med en kopieringsknapp, ovanför ”Kopiera alla” och ”Ladda ned”">
  </picture>
</p>

| Version   | Hur det skapas                                                                                             |
| --------- | ---------------------------------------------------------------------------------------------------------- |
| 4         | 122 slumpmässiga bitar                                                                                     |
| 7         | Unix-tid i millisekunder, en räknare på 12 bitar och slumpmässiga bitar – sorteras i den ordning de skapas |
| 1         | tiden i steg om 100 nanosekunder sedan 1582, en klocksekvens och en nod                                    |
| 6         | samma fält som version 1, ordnade så att UUID sorteras efter tid                                           |
| 5         | en SHA-1-hash av en namnrymd och ett namn                                                                  |
| 3         | en MD5-hash av en namnrymd och ett namn                                                                    |
| 8         | 32 egna hexadecimala siffror, där bara versions- och variantbitarna sätts                                  |
| Nil · Max | alla 128 bitar 0 · alla 128 bitar 1                                                                        |

- **Generera** – upp till 1 000 åt gången. UUID av version 7 behåller den ordning de skapades i, även inom samma
  millisekund: de 12 bitarna efter tiden är en räknare som börjar på ett slumpmässigt värde (den första metoden i
  standardens avsnitt 6.2). Version 1 och 6 tar aktuell tid, en slumpmässig klocksekvens och en slumpmässig nod – inte
  enhetens MAC-adress – med multicast-biten satt, som avsnitt 6.10 säger. Version 5 och 3 tar en namnrymd – DNS, URL,
  OID, X.500 eller ett eget UUID – och ett namn, och samma namn ger alltid samma UUID.
- **Format** – gemener eller versaler, med eller utan bindestreck, utan inramning, inom klammerparenteser eller som
  URN.
- **Kopiera och ladda ned** – kopiera ett UUID, eller alla: ett per rad, inom citattecken och kommaseparerade, som en
  JSON-array eller som SQL `IN (…)`; ladda ned dem som en .txt-, .csv- eller .json-fil.
- **Läs** – klistra in ett UUID med gemener eller versaler, med eller utan bindestreck, inom klammerparenteser eller
  som `urn:uuid:…`, och se dess version, dess variant, tiden som är inskriven i det (version 1, 6 och 7, i UTC och i
  lokal tid), dess klocksekvens och nod, eller att det är Nil- eller Max-UUID:t. Samma värde visas i sju format, vart
  och ett med en kopieringsknapp: gemener, versaler, klammerparenteser, URN, utan bindestreck, Base64 och decimalt.
- **Hitta i text** – klistra in flera rader eller en logg, så hittas och listas varje UUID i den som är skrivet med
  bindestreck, tillsammans med sin version; de första 1 000 listas och resten räknas. Välj ett för att läsa det.
- **Guide** – en tredje flik förklarar UUID: vad ett UUID är, hur det är uppbyggt, versionerna i korthet, vilken man
  ska välja och vad man ska tänka på, och sedan en sida för varje version – vad den är och när den ska användas, hur
  den skapas, vad man ska tänka på, standardens exempel med varje siffra färgad efter sitt fält, och en egen bild (hur
  troligt det är att version 4 upprepas, hur version 7 sorteras, version 1 och 6 sida vid sida, hashningen i version 5
  och 3, version 8:s bitar lagda över dina siffror, och var Nil- och Max-UUID:t hamnar i sorteringen).

<p align="center"><img src="../.github/read.png" width="720" alt="Fliken Läs med tre inklistrade loggrader: de tre hittade UUID, märkta v7, v6 och v1, och det första av dem läst – version 7, Unix-tid; variant RFC 9562; den inskrivna tiden, i UTC och i lokal tid – ovanför dess sju format: gemener, versaler, klammerparenteser, URN, utan bindestreck, Base64 och decimalt"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Fliken Guide öppen på version 7: listan över sidor till vänster, grupperad som Slumpmässiga, Tidsbaserade, Namnbaserade, Egna och Specialvärden, och till höger en tabell med fakta – 48 bitar Unix-tid, en räknare på 12 bitar och 62 slumpmässiga bitar; i den ordning de skapas; RFC 9562, avsnitt 5.7 och 6.2 – ovanför standardens exempel med en färgad linje under varje fält och en tabell över dess fält"></p>

Varje version skapas och läses här i TypeScript utifrån RFC 9562, och testas mot standardens egna exempel (bilaga A)
och genom att läsa tillbaka det som skapats – versionen, varianten och tiden. Slumptal kommer bara från
`crypto.getRandomValues`. MD5 och SHA-1 för version 3 och 5 kommer från
[hash-wasm](https://github.com/Daninet/hash-wasm).

Verktyget finns på 22 språk – engelska, koreanska, japanska, kinesiska (förenklad och traditionell), tyska, spanska
(Spanien och Latinamerika), franska, italienska, portugisiska (Portugal och Brasilien), nederländska, svenska, polska,
ryska, turkiska, arabiska, hindi, thai, indonesiska och vietnamesiska – och följer språket på den sida där det ligger.
För andra språk visas engelska. Färgerna följer enhetens ljusa eller mörka inställning, eller sidans egen när sidan
skickar den vidare.

Källkoden i det här arkivet är MIT-licensierad. Ikonen högst upp visas som referens: den omfattas inte av MIT-licensen
utan av CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), och byggen från det här arkivet
innehåller den inte.

## Prova

UUID-generatorn finns på [hobbyworker.me](https://hobbyworker.me/sv/services/uuid-generator/), på alla 22 språk.

## Krav

- En aktuell webbläsare: Chrome eller Edge 111 eller senare, Safari 16.4 eller senare, Firefox 121 eller senare.
- Verktyget kontaktar ingenting: det gör inga anrop utöver att läsa in sina egna filer. En Content Security Policy
  måste tillåta de filerna och WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`) och de stilar som elementet lägger
  i sin egen shadow root (`style-src 'unsafe-inline'`). Utan WebAssembly säger version 5 och 3 att hashen inte kan
  beräknas på sidan; allt annat fungerar.
- Kopiering använder webbläsarens urklipp, som en sida bara har tillgång till över HTTPS (eller på `localhost`). På
  andra ställen säger en kopieringsknapp att den inte kunde kopiera, och värdet kan markeras och kopieras för hand.

## Bygga

```sh
npm install
npm run dev     # demosidan på port 5194, med växlare för språk, tema och bredd
npm test        # enhetstester (Vitest)
npm run build   # dist/uuid-generator.js, dess chunkar och THIRD_PARTY_LICENSES.txt
```

Bygge och tester har kontrollerats med Node.js 24.

`dist/uuid-generator.js` är en ES-modul som innehåller Svelte och hash-wasm och registrerar `<uuid-generator>` när den
läses in. Bredvid den ligger dess chunkar, som läses in vid behov: guiden på engelska (`uuid-generator-en-….js`) och
för varje annat språk dess texter och dess guide (två filer med namnet `uuid-generator-ko-….js`). Håll dem i en och
samma mapp, och skicka med `THIRD_PARTY_LICENSES.txt`.

## Användning

1. **Generera**, den första fliken: ett UUID av version 4 finns redan där när verktyget öppnas. Välj en version under
   **Version**; raden under versionerna säger hur den versionen skapas, och ⓘ bredvid öppnar versionens sida i guiden.
2. Version 4, 7, 1 och 6 kan skapas i mängd: **Antal** tar upp till 1 000, och **Generera igen** skapar en ny omgång.
   **Versaler**, **Utan bindestreck** och **Inramning** – ingen, klammerparenteser `{…}` eller en URN `urn:uuid:…` –
   ändrar hur de skrivs (en URN har alltid bindestreck).
3. Version 5 och 3: välj en **Namnrymd** – DNS (domännamn), URL, OID, X.500 DN eller **Ange egen** för att ange ett
   UUID som namnrymd – och skriv ett **Namn**; UUID:t visas medan du skriver. Version 8: skriv 32 hexadecimala siffror
   i **Innehåll**, så visas de med versions- och variantbitarna satta. Nil och Max är alltid samma värde.
4. Varje UUID har en kopieringsknapp. **Kopiera alla** kopierar dem i det format som valts bredvid – **Ett per rad**,
   **Inom citattecken, kommaseparerade**, **JSON-array** eller **SQL IN (…)** – och **Ladda ned** sparar dem i den
   filtyp som valts bredvid: .txt, .csv eller .json.
5. **Läs**, den andra fliken: klistra in ett UUID, eller en text med UUID i. Ett enskilt värde får vara skrivet med
   gemener eller versaler, med eller utan bindestreck, inom klammerparenteser eller som `urn:uuid:…`; i en text hittas
   de UUID som är skrivna med bindestreck. När det finns flera listas de med sina versioner och det första läses; välj
   ett annat för att läsa det.
6. Det som läses: **Version** och **Variant**, **Inskriven tid** i version 1, 6 och 7 – i UTC och i lokal tid –,
   **Klocksekvens** och **Nod** i version 1 och 6 (med om noden skapades slumpmässigt eller kan vara en MAC-adress),
   och **Andra format**: samma UUID med gemener, versaler, klammerparenteser, URN, utan bindestreck, Base64 och
   decimalt, vart och ett med en kopieringsknapp.
7. **Guide**, den tredje fliken, listar sidorna – först **Vad ett UUID är**, sedan versionerna – och visar den som
   valts. ⓘ på fliken Generera öppnar den valda versionens sida.

## Användning på en sida

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

Elementet har inga egna attribut.

- Språket är elementets `lang` eller den närmaste förfaderns – oftast `<html lang>` – och följer med när det ändras.
  Bara när inget element anger något språk används webbläsarens språk. Språken är `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (Spanien) `es-419` (Latinamerika) `fr` `pt` (Portugal) `pt-br` (Brasilien) `vi` `de` `it` `pl` `ru` `th`
  `ar` `nl` `sv` `tr` `hi`; taggar som `zh-TW` eller `pt-BR` mappas till rätt språk. På arabiska är verktyget upplagt
  från höger till vänster, medan UUID, siffror och kod står kvar från vänster till höger; guidens diagram speglas
  inte.
- Ljust eller mörkt kommer från CSS-egenskapen `color-scheme`, som standard enhetens inställning. Om elementet ska
  följa sidans mörka läge ger du det ett eget värde: `uuid-generator { color-scheme: inherit; }` tar över sidans,
  eller `uuid-generator { color-scheme: dark; }` medan sidan är mörk. Webbläsare utan `light-dark()` (Chrome och Edge
  före 123, Firefox före 120, Safari före 17.5) visar de ljusa färgerna.
- Elementet fyller den bredd som dess behållare ger det och ordnar om sig när den är smal.
- `localStorage` innehåller en enda post, `uuid-generator:preferences`: versionen, antalet, versaler, utan
  bindestreck, inramningen, kopieringsformatet, filtypen, typen av namnrymd och den flik som användes senast. De UUID
  som skapas eller klistras in, namnen, ett inskrivet namnrymds-UUID och siffrorna i version 8 sparas aldrig. När
  verktyget öppnas igen skapar det direkt den versionen, i det antalet (version 5, 3 och 8 väntar på det som skrivs
  in).
- Sidans adress anger vilken flik som är öppen – `?tab=generate`, `?tab=read` eller `?tab=explain` – och `&version=v7`
  (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) väljer en version på fliken Generera, eller öppnar dess sida i
  guiden, så det går att länka till båda. Utan `tab` öppnas den flik som användes senast. Elementet skriver de två
  parametrarna med `history.replaceState` och låter alla andra parametrar vara. Det som skrivs eller klistras in läggs
  aldrig i adressen.
- Det användaren gör skickas ut som händelsen `uuid-generator`, som bubblar och är composed. Dess `detail` innehåller
  typer och tal, aldrig ett UUID som skapats eller klistrats in, ett namn, en inskriven namnrymd eller siffrorna i
  version 8:

  | `detail.type` | Skickas                                                                                                                                                                                                                                        | Övriga fält                                                                                                                                                                                                                    |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `generate`    | när UUID skapas genom något användaren gör – en version väljs, antalet ändras, **Generera igen** trycks; för version 5, 3 och 8 när det som skrivits in har varit oförändrat i 1,5 sekunder. Inte för det UUID som skapas när verktyget öppnas | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` – antalet skapade UUID                                                                                                                                     |
  | `copy`        | när ett UUID eller alla kopieras                                                                                                                                                                                                               | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql`, eller `one`), `count` – antalet kopierade UUID                                                                                                                 |
  | `download`    | när UUID laddas ned                                                                                                                                                                                                                            | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                                         |
  | `option`      | när en inställning på fliken Generera ändras                                                                                                                                                                                                   | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` – det nya värdet: `true` eller `false` för ett reglage, `none` `braces` `urn`, ett kopieringsformat, en filtyp, eller `dns` `url` `oid` `x500` `custom` |
  | `read`        | när inklistrad text läses, när den har varit oförändrad i 1,5 sekunder                                                                                                                                                                         | `count` – antalet hittade UUID (`0` om inga), `version` – vad det första är (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant` eller `none`)                                                                      |
  | `copy_form`   | när ett av ett läst UUID:s format kopieras                                                                                                                                                                                                     | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                                               |
  | `tab`         | när en flik väljs                                                                                                                                                                                                                              | `tab` (`generate` `read` `explain`)                                                                                                                                                                                            |
  | `explain`     | när en versions sida i guiden efterfrågas                                                                                                                                                                                                      | `version`                                                                                                                                                                                                                      |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` och typerna `UuidEvent` och `Language` exporteras.

Ett eget bygge kan lägga till två delar i verktyget. `buttonRowItem()` ger en Svelte-komponent som ritas i slutet av
raden med flikar, och `footer()` en som ritas längst ned; var och en får det språk som visas (`{ language }`) och
ligger inuti verktygets shadow root, i dess färger:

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

`src/app/index.ts` registrerar ingenting, så underklassen kan ta namnet `uuid-generator`. Källkoden är skriven med de
sökvägsalias som ställs in i `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); ett bygge som kompilerar
den behöver samma alias.

## Struktur

```
src/
├── domain/         att skapa och läsa UUID bit för bit – varje versions layout, tiderna, räknaren i version 7, namnrymderna – att hitta UUID i text, kopieringsformaten och filerna, inställningarna (ingen in- eller utmatning)
├── data/           webbläsarens slumptal och klocka, MD5 och SHA-1 (hash-wasm), localStorage, urklipp, nedladdningar, sidans adress och språk
├── presentation/   det som gränssnittet ritar: genereringen, läsningen, flikarna, guidens sidor och bilder, händelserna, språket
├── ui/             gränssnittet (Svelte), dess texter på 22 språk (words/), guiden på 22 språk (explain/), bilderna (figures/)
└── app/            elementet <uuid-generator> – index.ts är det publika API:et och registrerar ingenting, main.ts är bundelns ingångspunkt
tests/              Vitest – standardens exempel, att skapa och läsa tillbaka, att hitta UUID i text, inställningarna och adressen, texterna, guiden och bilderna
scripts/            kontrollen av att varje import pekar inåt: ui → presentation → domain ← data
licenses/           licensen för ikonen högst upp (CC BY-SA 4.0)
docs/               dessa README-filer
index.html          demosidan
```

Bara `ui` och `app` importerar Svelte; det kontrolleras av `npm run check`. Varje språks texter har samma nycklar och
platshållare som de engelska; det kontrolleras också, av typkontrollen och testerna.

## Begränsningar

- Version 2 (DCE Security) ligger utanför standarden och skapas inte; när den läses namnges den men delas inte upp.
- Version 7, 1 och 6 tar tiden från enhetens klocka: en klocka som går fel ger fel tid.
- När ett UUID av version 5 eller 3 läses visas dess version, inte den namnrymd och det namn det skapades av; att
  kontrollera ett UUID mot ett namn erbjuds inte.
- Byteordningen i Microsofts GUID-struktur återställs inte: ett GUID som kopierats från sina byte i den ordningen
  läses som ett annat UUID.
- I text hittas bara UUID som är skrivna med bindestreck; ett utan bindestreck läses bara när det är hela indata. Ett
  UUID skrivet i Base64 eller som ett decimaltal kan inte klistras in för att läsas.
- Upp till 1 000 UUID skapas åt gången, och upp till 1 000 hittade listas.
- Id:n som inte är UUID – ULID, NanoID, KSUID, Snowflake och liknande – varken skapas eller läses.

## Licens

MIT – se [LICENSE](../LICENSE). Licenserna för Svelte och hash-wasm finns i `THIRD_PARTY_LICENSES.txt`, som bygget
skriver. Ikonen högst upp: CC BY-SA 4.0 – se [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
