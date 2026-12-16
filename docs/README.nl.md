<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-symbool"></p>

<h1 align="center">UUID-generator voor het web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/nl/services/uuid-generator/">Website</a> · <a href="https://hobbyworker.me/nl/projects/uuid-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <b>Nederlands</b> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Een webcomponent die UUID's maakt van elke versie in RFC 9562 – de versies 4, 7, 1, 6, 5, 3 en 8, en de Nil- en de
Max-UUID – en de UUID's leest die erin worden geplakt: welke versie en variant een UUID is, de tijd die erin is
vastgelegd, en dezelfde waarde in andere vormen. Plak een log of een andere tekst, en elke UUID daarin wordt gevonden.
Alles gebeurt in de browser: de gemaakte UUID's en de geplakte tekst worden nooit ergens naartoe gestuurd.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="De UUID-generator op het tabblad ‘Genereren’ met versie 7 gekozen en ‘Aantal’ op 5: vijf UUID's van versie 7 die dezelfde eerste cijfers hebben en oplopen, elk met een kopieerknop, boven ‘Kopieer alles’ en ‘Download’">
  </picture>
</p>

| Versie    | Hoe hij wordt gemaakt                                                                                                         |
| --------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 4         | 122 willekeurige bits                                                                                                         |
| 7         | Unix-tijd in milliseconden, een 12-bits teller en willekeurige bits – sorteert in de volgorde waarin de UUID's worden gemaakt |
| 1         | de tijd in stappen van 100 nanoseconden sinds 1582, een kloksequentie en een node                                             |
| 6         | dezelfde velden als versie 1, zo gerangschikt dat de UUID's op tijd sorteren                                                  |
| 5         | een SHA-1-hash van een naamruimte en een naam                                                                                 |
| 3         | een MD5-hash van een naamruimte en een naam                                                                                   |
| 8         | 32 hexadecimale cijfers van jezelf, waarin alleen de versie- en variantbits worden gezet                                      |
| Nil · Max | alle 128 bits 0 · alle 128 bits 1                                                                                             |

- **Genereren** – tot 1.000 tegelijk. De UUID's van versie 7 houden de volgorde waarin ze zijn gemaakt, zelfs binnen
  één milliseconde: de 12 bits na de tijd zijn een teller die bij een willekeurige waarde begint (de eerste methode
  uit sectie 6.2 van de standaard). Versie 1 en 6 nemen de huidige tijd, een willekeurige kloksequentie en een
  willekeurige node – niet het MAC-adres van het apparaat – met de multicastbit gezet, zoals sectie 6.10 voorschrijft.
  Versie 5 en 3 nemen een naamruimte – DNS, URL, OID, X.500 of een eigen UUID – en een naam, en dezelfde naam geeft
  altijd dezelfde UUID.
- **Vormen** – kleine letters of hoofdletters, met of zonder streepjes, zonder omsluiting, tussen accolades of als
  URN.
- **Kopiëren en downloaden** – kopieer één UUID, of alle UUID's: één per regel, tussen aanhalingstekens en gescheiden
  door komma's, als JSON-array of als SQL `IN (…)`; download ze als .txt-, .csv- of .json-bestand.
- **Lezen** – plak een UUID in kleine letters of hoofdletters, met of zonder streepjes, tussen accolades of als
  `urn:uuid:…`, en zie de versie, de variant, de tijd die erin is vastgelegd (versie 1, 6 en 7, in UTC en in lokale
  tijd), de kloksequentie en de node, of dat het de Nil- of de Max-UUID is. Dezelfde waarde wordt in zeven vormen
  getoond, elk met een kopieerknop: kleine letters, hoofdletters, accolades, URN, zonder streepjes, Base64 en
  decimaal.
- **Zoeken in tekst** – plak meerdere regels of een log, en elke UUID die daarin met streepjes is geschreven, wordt
  gevonden en met zijn versie in een lijst gezet; de eerste 1.000 staan in de lijst en de rest wordt geteld. Kies er
  een om die te lezen.
- **Uitleg** – een derde tabblad legt UUID's uit: wat een UUID is, hoe hij is opgebouwd, de versies in één oogopslag,
  welke je kiest en waar je op moet letten, en dan een pagina voor elke versie – wat hij is en wanneer je hem
  gebruikt, hoe hij wordt gemaakt, waar je op moet letten, het voorbeeld uit de standaard met elk cijfer gekleurd naar
  zijn veld, en een eigen tekening (hoe waarschijnlijk het is dat versie 4 zich herhaalt, hoe versie 7 sorteert,
  versie 1 en 6 naast elkaar, het hashen bij versie 5 en 3, de bits van versie 8 over je eigen cijfers gelegd, en waar
  de Nil- en de Max-UUID in de sortering staan).

<p align="center"><img src="../.github/read.png" width="720" alt="Het tabblad ‘Lezen’ met drie geplakte logregels: de drie gevonden UUID's, gemarkeerd als v7, v6 en v1, en de eerste daarvan gelezen – versie 7, Unix-tijd; variant RFC 9562; de vastgelegde tijd, in UTC en in lokale tijd – boven de zeven vormen ervan: kleine letters, hoofdletters, accolades, URN, zonder streepjes, Base64 en decimaal"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Het tabblad ‘Uitleg’, geopend op versie 7: links de lijst met pagina's, gegroepeerd als Willekeurig, Tijd, Naam, Aangepast en Speciale waarden, en rechts een tabel met kenmerken – 48 bits Unix-tijd, een 12-bits teller en 62 willekeurige bits; in de volgorde van maken; RFC 9562, secties 5.7 en 6.2 – boven het voorbeeld uit de standaard met een gekleurde lijn onder elk veld en een tabel met de velden"></p>

Elke versie wordt hier in TypeScript gemaakt en gelezen aan de hand van RFC 9562, en wordt getest met de voorbeelden
uit de standaard zelf (bijlage A) en door terug te lezen wat er is gemaakt – de versie, de variant en de tijd.
Willekeurige getallen komen alleen van `crypto.getRandomValues`. De MD5 en SHA-1 van versie 3 en 5 zijn die van
[hash-wasm](https://github.com/Daninet/hash-wasm).

De tool is beschikbaar in 22 talen – Engels, Koreaans, Japans, Chinees (vereenvoudigd en traditioneel), Duits, Spaans
(Spanje en Latijns-Amerika), Frans, Italiaans, Portugees (Portugal en Brazilië), Nederlands, Zweeds, Pools, Russisch,
Turks, Arabisch, Hindi, Thai, Indonesisch en Vietnamees – en volgt de taal van de pagina waarin hij staat. Voor andere
talen wordt Engels gebruikt. De kleuren volgen de instelling van het apparaat voor licht of donker, of die van de
pagina zelf wanneer de pagina die doorgeeft.

De broncode in deze repository valt onder de MIT-licentie. Het pictogram bovenaan staat er ter illustratie: het valt
niet onder de MIT-licentie maar onder CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), en
het zit niet in builds uit deze repository.

## Uitproberen

De UUID-generator draait op [hobbyworker.me](https://hobbyworker.me/nl/services/uuid-generator/), in alle 22 talen.

## Vereisten

- Een recente browser: Chrome of Edge 111 of nieuwer, Safari 16.4 of nieuwer, Firefox 121 of nieuwer.
- Er wordt nergens verbinding mee gemaakt: de tool doet geen verzoeken, behalve om de eigen bestanden te laden. Een
  Content Security Policy moet die bestanden en WebAssembly toestaan (`script-src 'self' 'wasm-unsafe-eval'`), en ook
  de stijlen die het element in zijn eigen shadow root zet (`style-src 'unsafe-inline'`). Zonder WebAssembly melden
  versie 5 en 3 dat de hash niet op de pagina kan worden berekend; al het andere werkt.
- Kopiëren gebruikt het klembord van de browser, dat een pagina alleen via HTTPS (of op `localhost`) heeft. Elders
  meldt een kopieerknop dat het kopiëren niet is gelukt, en dan kan de waarde met de hand worden geselecteerd en
  gekopieerd.

## Bouwen

```sh
npm install
npm run dev     # de demopagina op poort 5194, met schakelaars voor taal, thema en breedte
npm test        # unittests (Vitest)
npm run build   # dist/uuid-generator.js, de bijbehorende chunks en THIRD_PARTY_LICENSES.txt
```

Bouwen en testen zijn gecontroleerd met Node.js 24.

`dist/uuid-generator.js` is een ES-module die Svelte en hash-wasm bevat en bij het laden `<uuid-generator>`
registreert. Ernaast staan de bijbehorende chunks, die worden geladen wanneer ze nodig zijn: de uitleg in het Engels
(`uuid-generator-en-….js`), en voor elke andere taal de teksten en de uitleg (twee bestanden met de naam
`uuid-generator-ko-….js`). Houd ze bij elkaar in één map en lever `THIRD_PARTY_LICENSES.txt` mee.

## Gebruik

1. **Genereren**, het eerste tabblad: als de tool opent, staat er al een UUID van versie 4. Kies een versie onder
   **Versie**; de regel onder de versies zegt hoe die versie wordt gemaakt, en de ⓘ ernaast opent de pagina van de
   versie in de uitleg.
2. Versie 4, 7, 1 en 6 kunnen in grote aantallen worden gemaakt: **Aantal** neemt tot 1.000, en **Opnieuw genereren**
   maakt een nieuwe reeks. **Hoofdletters**, **Zonder streepjes** en **Omsluiten** – geen, accolades `{…}` of een URN
   `urn:uuid:…` – veranderen hoe ze worden geschreven (een URN heeft altijd streepjes).
3. Versie 5 en 3: kies een **Naamruimte** – DNS (domeinnaam), URL, OID, X.500 DN, of **Zelf invoeren** om een UUID als
   naamruimte op te geven – en typ een **Naam**; de UUID verschijnt terwijl je typt. Versie 8: typ 32 hexadecimale
   cijfers in **Inhoud**, en ze verschijnen met de versie- en variantbits gezet. Nil en Max zijn altijd dezelfde
   waarde.
4. Elke UUID heeft een kopieerknop. **Kopieer alles** kopieert ze in de vorm die ernaast is gekozen –
   **Eén per regel**, **Tussen aanhalingstekens, gescheiden door komma's**, **JSON-array** of **SQL IN (…)** – en
   **Download** slaat ze op in het bestandstype dat ernaast is gekozen: .txt, .csv of .json.
5. **Lezen**, het tweede tabblad: plak een UUID, of een tekst waar UUID's in staan. Eén waarde mag in kleine letters
   of hoofdletters zijn geschreven, met of zonder streepjes, tussen accolades of als `urn:uuid:…`; binnen een tekst
   worden de UUID's gevonden die met streepjes zijn geschreven. Zijn het er meerdere, dan worden ze met hun versies in
   een lijst gezet en wordt de eerste gelezen; kies een andere om die te lezen.
6. Wat er wordt gelezen: de **Versie** en de **Variant**, de **Vastgelegde tijd** in versie 1, 6 en 7 – in UTC en in
   lokale tijd –, de **Kloksequentie** en de **Node** van versie 1 en 6 (met of de node willekeurig is gemaakt of een
   MAC-adres kan zijn), en **Andere vormen**: dezelfde UUID in kleine letters, hoofdletters, accolades, URN, zonder
   streepjes, Base64 en decimaal, elk met een kopieerknop.
7. **Uitleg**, het derde tabblad, toont de lijst met pagina's – eerst **Wat een UUID is**, dan de versies – en toont
   de gekozen pagina. De ⓘ op het tabblad ‘Genereren’ opent de pagina van de gekozen versie.

## Gebruik in een pagina

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

Het element heeft geen eigen attributen.

- De taal is de `lang` van het element of van de dichtstbijzijnde voorouder – meestal `<html lang>` – en verandert
  mee. Alleen als geen enkel element een taal opgeeft, wordt de taal van de browser gebruikt. De talen zijn `en` `ko`
  `ja` `zh-hans` `zh-hant` `id` `es` (Spanje) `es-419` (Latijns-Amerika) `fr` `pt` (Portugal) `pt-br` (Brazilië) `vi`
  `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags zoals `zh-TW` of `pt-BR` worden omgezet. In het Arabisch is
  de tool van rechts naar links opgemaakt, terwijl UUID's, cijfers en code van links naar rechts blijven staan; de
  grafieken van de uitleg worden niet gespiegeld.
- Licht of donker komt van de CSS-eigenschap `color-scheme`, standaard de instelling van het apparaat. Om de donkere
  modus van de pagina te volgen, geef je het element een eigen waarde: `uuid-generator { color-scheme: inherit; }`
  neemt die van de pagina over, of `uuid-generator { color-scheme: dark; }` zolang de pagina donker is. Browsers
  zonder `light-dark()` (Chrome en Edge vóór 123, Firefox vóór 120, Safari vóór 17.5) tonen de lichte kleuren.
- Het element vult de breedte die zijn container biedt en herschikt zichzelf wanneer die smal is.
- `localStorage` bewaart één item, `uuid-generator:preferences`: de versie, het aantal, hoofdletters, zonder
  streepjes, de omsluiting, de kopieervorm, het bestandstype, de soort naamruimte en het tabblad dat het laatst is
  gebruikt. De gemaakte of geplakte UUID's, de namen, een ingetypte UUID van de naamruimte en de cijfers van versie 8
  worden nooit bewaard. Als de tool weer opent, maakt hij meteen die versie, in dat aantal (versie 5, 3 en 8 wachten
  op wat er wordt getypt).
- Het adres van de pagina zegt welk tabblad open is – `?tab=generate`, `?tab=read` of `?tab=explain` – en
  `&version=v7` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) kiest een versie op het tabblad ‘Genereren’, of opent
  de pagina van die versie in de uitleg, zodat naar allebei kan worden gelinkt. Zonder `tab` opent het tabblad dat het
  laatst is gebruikt. Het element schrijft de twee parameters met `history.replaceState` en laat alle andere
  parameters zoals ze zijn. Wat wordt getypt of geplakt, komt nooit in het adres.
- Wat de gebruiker doet, gaat naar buiten als een `uuid-generator`-event dat bubbelt en composed is. De `detail`
  daarvan bevat soorten en getallen, nooit een gemaakte of geplakte UUID, een naam, een ingetypte naamruimte of de
  cijfers van versie 8:

  | `detail.type` | Verzonden                                                                                                                                                                                                                                                                         | Andere velden                                                                                                                                                                                                                   |
  | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `generate`    | wanneer er UUID's worden gemaakt doordat de gebruiker iets doet – een versie gekozen, het aantal gewijzigd, **Opnieuw genereren** ingedrukt; bij versie 5, 3 en 8 zodra wat er is getypt 1,5 seconde hetzelfde is gebleven. Niet voor de UUID die wordt gemaakt als de tool opent | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` – gemaakte UUID's                                                                                                                                           |
  | `copy`        | wanneer één UUID of alle UUID's worden gekopieerd                                                                                                                                                                                                                                 | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql`, of `one`), `count` – gekopieerde UUID's                                                                                                                         |
  | `download`    | wanneer de UUID's worden gedownload                                                                                                                                                                                                                                               | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                                          |
  | `option`      | wanneer een instelling op het tabblad ‘Genereren’ wordt gewijzigd                                                                                                                                                                                                                 | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` – de nieuwe waarde: `true` of `false` bij een schakelaar, `none` `braces` `urn`, een kopieervorm, een bestandstype, of `dns` `url` `oid` `x500` `custom` |
  | `read`        | wanneer geplakte tekst wordt gelezen, zodra die 1,5 seconde hetzelfde is gebleven                                                                                                                                                                                                 | `count` – gevonden UUID's (`0` als er geen zijn), `version` – wat de eerste is (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant` of `none`)                                                                       |
  | `copy_form`   | wanneer een van de vormen van een gelezen UUID wordt gekopieerd                                                                                                                                                                                                                   | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                                                |
  | `tab`         | wanneer een tabblad wordt gekozen                                                                                                                                                                                                                                                 | `tab` (`generate` `read` `explain`)                                                                                                                                                                                             |
  | `explain`     | wanneer de pagina van een versie in de uitleg wordt opgevraagd                                                                                                                                                                                                                    | `version`                                                                                                                                                                                                                       |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` en de typen `UuidEvent` en `Language` worden geëxporteerd.

Een eigen build kan twee onderdelen aan de tool toevoegen. `buttonRowItem()` geeft een Svelte-component die aan het
eind van de rij tabbladen wordt getekend, en `footer()` een component die helemaal onderaan wordt getekend; elk krijgt
de getoonde taal mee (`{ language }`) en staat binnen de shadow root van de tool, in de kleuren ervan:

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

`src/app/index.ts` registreert niets, zodat de subklasse de naam `uuid-generator` kan aannemen. De broncode gebruikt
de padaliassen die in `vite.config.ts` zijn ingesteld (`$domain`, `$data`, `$presentation`, `$ui`); een build die de
broncode compileert, heeft dezelfde aliassen nodig.

## Structuur

```
src/
├── domain/         UUID's bit voor bit maken en lezen – de opbouw van elke versie, de tijden, de teller van versie 7, de naamruimten –, UUID's in tekst vinden, de kopieervormen en bestanden, de voorkeuren (geen invoer of uitvoer)
├── data/           de willekeurige getallen en de klok van de browser, MD5 en SHA-1 (hash-wasm), localStorage, het klembord, downloads, het adres en de taal van de pagina
├── presentation/   wat de interface tekent: het genereren, het lezen, de tabbladen, de pagina's en tekeningen van de uitleg, de events, de taal
├── ui/             de interface (Svelte), de teksten ervan in 22 talen (words/), de uitleg in 22 talen (explain/), de tekeningen (figures/)
└── app/            het element <uuid-generator> – index.ts is de publieke API en registreert niets, main.ts is het startpunt van de bundel
tests/              Vitest – de voorbeelden uit de standaard, maken en terug lezen, UUID's in tekst vinden, de voorkeuren en het adres, de teksten, de uitleg en de tekeningen
scripts/            de controle dat elke import naar binnen wijst: ui → presentation → domain ← data
licenses/           de licentie van het pictogram bovenaan (CC BY-SA 4.0)
docs/               deze README's
index.html          de demopagina
```

Alleen `ui` en `app` importeren Svelte; `npm run check` controleert dat. De teksten van elke taal hebben dezelfde
sleutels en placeholders als het Engels; ook dat controleren de typechecker en de tests.

## Beperkingen

- Versie 2 (DCE Security) valt buiten de standaard en wordt niet gemaakt; bij het lezen wordt hij benoemd, maar niet
  ontleed.
- Versie 7, 1 en 6 nemen de tijd van de klok van het apparaat: een klok die verkeerd staat, geeft een verkeerde tijd.
- Het lezen van een UUID van versie 5 of 3 geeft de versie, niet de naamruimte en de naam waaruit hij is gemaakt; een
  UUID controleren aan de hand van een naam wordt niet aangeboden.
- De bytevolgorde van de GUID-structuur van Microsoft wordt niet teruggedraaid: een GUID die in die volgorde uit zijn
  bytes is gekopieerd, wordt gelezen als een andere UUID.
- Binnen een tekst worden alleen UUID's gevonden die met streepjes zijn geschreven; een UUID zonder streepjes wordt
  alleen gelezen als hij de hele invoer is. Een UUID die in Base64 of als decimaal getal is geschreven, kan niet
  worden geplakt om te worden gelezen.
- Er worden tot 1.000 UUID's tegelijk gemaakt, en tot 1.000 gevonden UUID's in een lijst gezet.
- ID's die geen UUID's zijn – ULID, NanoID, KSUID, Snowflake en dergelijke – worden niet gemaakt of gelezen.

## Licentie

MIT – zie [LICENSE](../LICENSE). De licenties van Svelte en hash-wasm staan in `THIRD_PARTY_LICENSES.txt`, dat door de
build wordt geschreven. Het pictogram bovenaan: CC BY-SA 4.0 – zie
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
