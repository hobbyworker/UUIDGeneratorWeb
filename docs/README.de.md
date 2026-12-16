<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-Symbol"></p>

<h1 align="center">UUID-Generator für das Web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/de/services/uuid-generator/">Website</a> · <a href="https://hobbyworker.me/de/projects/uuid-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <b>Deutsch</b> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Eine Webkomponente, die UUIDs aller Versionen aus RFC 9562 erzeugt – die Versionen 4, 7, 1, 6, 5, 3 und 8 sowie die
Nil- und die Max-UUID – und eingefügte UUIDs liest: welche Version und Variante eine UUID hat, welche Zeit in ihr
eingetragen ist, und denselben Wert in anderen Schreibweisen. Fügt man ein Log oder einen beliebigen anderen Text ein,
wird jede UUID darin gefunden. Alles geschieht im Browser: Die erzeugten UUIDs und der eingefügte Text werden nie
irgendwohin gesendet.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Der UUID-Generator im Tab „Erzeugen“ mit gewählter Version 7 und „Anzahl“ auf 5: fünf UUIDs der Version 7, die dieselben ersten Ziffern haben und aufwärts zählen, jede mit einer Schaltfläche zum Kopieren, über „Alles kopieren“ und „Herunterladen“">
  </picture>
</p>

| Version   | Wie sie erzeugt wird                                                                                                              |
| --------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 4         | 122 Zufallsbits                                                                                                                   |
| 7         | Unix-Zeit in Millisekunden, ein 12-Bit-Zähler und Zufallsbits – sortiert sich in der Reihenfolge, in der die UUIDs erzeugt werden |
| 1         | die Zeit in Schritten von 100 Nanosekunden seit 1582, eine Clock-Sequenz und ein Knoten                                           |
| 6         | dieselben Felder wie Version 1, so angeordnet, dass sich die UUIDs nach der Zeit sortieren                                        |
| 5         | ein SHA-1-Hash aus einem Namensraum und einem Namen                                                                               |
| 3         | ein MD5-Hash aus einem Namensraum und einem Namen                                                                                 |
| 8         | 32 eigene Hexadezimalziffern, bei denen nur die Versions- und Variantenbits gesetzt werden                                        |
| Nil · Max | alle 128 Bits 0 · alle 128 Bits 1                                                                                                 |

- **Erzeugen** – bis zu 1.000 auf einmal. Die UUIDs der Version 7 behalten die Reihenfolge ihrer Erzeugung selbst
  innerhalb einer Millisekunde: Die 12 Bits nach der Zeit sind ein Zähler, der bei einem zufälligen Wert beginnt (die
  erste Methode aus Abschnitt 6.2 des Standards). Die Versionen 1 und 6 nehmen die aktuelle Zeit, eine zufällige
  Clock-Sequenz und einen zufälligen Knoten – nicht die MAC-Adresse des Geräts – mit gesetztem Multicast-Bit, wie es
  Abschnitt 6.10 vorsieht. Die Versionen 5 und 3 nehmen einen Namensraum – DNS, URL, OID, X.500 oder eine eigene
  UUID – und einen Namen, und derselbe Name ergibt immer dieselbe UUID.
- **Schreibweisen** – Klein- oder Großbuchstaben, mit oder ohne Bindestriche, ohne Einfassung, in geschweiften
  Klammern oder als URN.
- **Kopieren und Herunterladen** – Kopiert wird eine UUID oder alle, eine pro Zeile, in Anführungszeichen und durch
  Kommas getrennt, als JSON-Array oder als SQL `IN (…)`; heruntergeladen werden sie als .txt-, .csv- oder .json-Datei.
- **Lesen** – Fügt man eine UUID ein – in beliebiger Groß- und Kleinschreibung, mit oder ohne Bindestriche, in
  geschweiften Klammern oder als `urn:uuid:…` –, zeigt das Tool ihre Version, ihre Variante, die in ihr eingetragene
  Zeit (Versionen 1, 6 und 7, in UTC und in Ortszeit), ihre Clock-Sequenz und ihren Knoten oder dass sie die Nil- oder
  die Max-UUID ist. Derselbe Wert wird in sieben Schreibweisen angezeigt, jede mit einer Schaltfläche zum Kopieren:
  Kleinbuchstaben, Großbuchstaben, geschweifte Klammern, URN, ohne Bindestriche, Base64 und dezimal.
- **In Text finden** – Fügt man mehrere Zeilen oder ein Log ein, wird jede darin mit Bindestrichen geschriebene UUID
  gefunden und mit ihrer Version aufgelistet; die ersten 1.000 werden aufgelistet, der Rest wird gezählt. Wählt man
  eine davon aus, wird sie gelesen.
- **Erklärungen** – Ein dritter Tab erklärt UUIDs: was eine UUID ist, wie sie aufgebaut ist, die Versionen auf einen
  Blick, welche man wählt und worauf man achten sollte, dann eine Seite für jede Version – was sie ist und wann man
  sie verwendet, wie sie erzeugt wird, worauf man achten sollte, das Beispiel des Standards, in dem jede Ziffer nach
  ihrem Feld eingefärbt ist, und eine eigene Zeichnung (wie wahrscheinlich sich Version 4 wiederholt, wie sich
  Version 7 sortiert, die Versionen 1 und 6 nebeneinander, das Hashen der Versionen 5 und 3, die Bits der Version 8,
  über die eigenen Ziffern gelegt, und wo sich die Nil- und die Max-UUID einsortieren).

<p align="center"><img src="../.github/read.png" width="720" alt="Der Tab „Lesen“ mit drei eingefügten Log-Zeilen: die drei gefundenen UUIDs, markiert mit v7, v6 und v1, und die erste davon gelesen – Version 7, Unix-Zeit; Variante RFC 9562; die eingetragene Zeit, in UTC und in Ortszeit – über ihren sieben Schreibweisen: Kleinbuchstaben, Großbuchstaben, geschweifte Klammern, URN, ohne Bindestriche, Base64 und dezimal"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Der Tab „Erklärungen“, geöffnet bei Version 7: links die Liste der Seiten, gruppiert nach Zufall, Zeit, Name, Benutzerdefiniert und Sonderwerte, rechts eine Tabelle mit Eckdaten – 48 Bit Unix-Zeit, ein 12-Bit-Zähler und 62 Zufallsbits; in Erzeugungsreihenfolge; RFC 9562, Abschnitte 5.7 und 6.2 – über dem Beispiel des Standards mit einer farbigen Linie unter jedem Feld und einer Tabelle seiner Felder"></p>

Jede Version wird hier in TypeScript nach RFC 9562 erzeugt und gelesen und mit den Beispielen des Standards selbst
(Anhang A) geprüft sowie dadurch, dass das Erzeugte wieder gelesen wird – die Version, die Variante und die Zeit.
Zufallszahlen kommen nur von `crypto.getRandomValues`. MD5 und SHA-1 für die Versionen 3 und 5 stammen aus
[hash-wasm](https://github.com/Daninet/hash-wasm).

Das Tool ist in 22 Sprachen verfügbar – Englisch, Koreanisch, Japanisch, Chinesisch (vereinfacht und traditionell),
Deutsch, Spanisch (Spanien und Lateinamerika), Französisch, Italienisch, Portugiesisch (Portugal und Brasilien),
Niederländisch, Schwedisch, Polnisch, Russisch, Türkisch, Arabisch, Hindi, Thai, Indonesisch und Vietnamesisch – und
richtet sich nach der Sprache der Seite, in der es steht. Bei anderen Sprachen erscheint es auf Englisch. Seine Farben
folgen der Hell- oder Dunkel-Einstellung des Geräts – oder der Einstellung der Seite, wenn die Seite sie weitergibt.

Der Quellcode in diesem Repository steht unter der MIT-Lizenz. Das Symbol ganz oben dient nur der Anschauung: Es fällt
nicht unter die MIT-Lizenz, sondern unter CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)),
und Builds aus diesem Repository enthalten es nicht.

## Ausprobieren

Der UUID-Generator läuft auf [hobbyworker.me](https://hobbyworker.me/de/services/uuid-generator/), in allen 22
Sprachen.

## Voraussetzungen

- Ein aktueller Browser: Chrome oder Edge ab Version 111, Safari ab 16.4, Firefox ab 121.
- Es gibt keine Verbindungen nach außen: Das Tool stellt keine Anfragen, außer um seine eigenen Dateien zu laden. Eine
  Content Security Policy muss diese Dateien und WebAssembly erlauben (`script-src 'self' 'wasm-unsafe-eval'`),
  außerdem die Styles, die das Element in seinen eigenen Shadow Root legt (`style-src 'unsafe-inline'`). Ohne
  WebAssembly melden die Versionen 5 und 3, dass der Hash auf der Seite nicht berechnet werden kann; alles andere
  funktioniert.
- Das Kopieren verwendet die Zwischenablage des Browsers, die eine Seite nur über HTTPS (oder auf `localhost`)
  bekommt. Anderswo meldet eine Schaltfläche zum Kopieren, dass das Kopieren nicht möglich war, und der Wert lässt
  sich von Hand markieren und kopieren.

## Bauen

```sh
npm install
npm run dev     # die Demoseite auf Port 5194, mit Umschaltern für Sprache, Theme und Breite
npm test        # Unit-Tests (Vitest)
npm run build   # dist/uuid-generator.js, seine Chunks und THIRD_PARTY_LICENSES.txt
```

Bauen und Testen wurden mit Node.js 24 geprüft.

`dist/uuid-generator.js` ist ein ES-Modul, das Svelte und hash-wasm enthält und beim Laden `<uuid-generator>`
registriert. Daneben liegen seine Chunks, die bei Bedarf geladen werden: die Erklärungen auf Englisch
(`uuid-generator-en-….js`) und für jede andere Sprache ihre Texte und ihre Erklärungen (zwei Dateien mit dem Namen
`uuid-generator-ko-….js`). Alle gehören in denselben Ordner, und `THIRD_PARTY_LICENSES.txt` wird mit ihnen
ausgeliefert.

## Verwendung

1. **Erzeugen**, der erste Tab: Beim Öffnen des Tools ist schon eine UUID der Version 4 da. Unter **Version** eine
   Version wählen; die Zeile unter den Versionen sagt, wie diese Version erzeugt wird, und das ⓘ daneben öffnet die
   Seite der Version in den Erklärungen.
2. Die Versionen 4, 7, 1 und 6 lassen sich in großer Zahl erzeugen: **Anzahl** nimmt bis zu 1.000, und
   **Neu erzeugen** erzeugt einen neuen Satz. **Großbuchstaben**, **Ohne Bindestriche** und **Einfassung** – keine,
   geschweifte Klammern `{…}` oder eine URN `urn:uuid:…` – ändern, wie sie geschrieben werden (eine URN hat immer
   Bindestriche).
3. Versionen 5 und 3: einen **Namensraum** wählen – DNS (Domainname), URL, OID, X.500 DN oder **Selbst eingeben**, um
   eine Namensraum-UUID anzugeben – und unter **Name** einen Namen eintippen; die UUID erscheint schon beim Tippen.
   Version 8: 32 Hexadezimalziffern in **Inhalt** eintippen, und sie erscheinen mit gesetzten Versions- und
   Variantenbits. Nil und Max sind immer derselbe Wert.
4. Jede UUID hat eine Schaltfläche zum Kopieren. **Alles kopieren** kopiert sie in der daneben gewählten Form –
   **Eine pro Zeile**, **In Anführungszeichen, durch Kommas getrennt**, **JSON-Array** oder **SQL IN (…)** –, und
   **Herunterladen** speichert sie im daneben gewählten Dateityp: .txt, .csv oder .json.
5. **Lesen**, der zweite Tab: eine UUID einfügen oder einen Text, in dem UUIDs stehen. Ein einzelner Wert darf in
   beliebiger Groß- und Kleinschreibung geschrieben sein, mit oder ohne Bindestriche, in geschweiften Klammern oder
   als `urn:uuid:…`; innerhalb von Text werden die mit Bindestrichen geschriebenen UUIDs gefunden. Sind es mehrere,
   werden sie mit ihren Versionen aufgelistet, und die erste wird gelesen; wählt man eine andere aus, wird diese
   gelesen.
6. Was gelesen wird: die **Version** und die **Variante**, die **Eingetragene Zeit** in den Versionen 1, 6 und 7 – in
   UTC und in Ortszeit –, die **Clock-Sequenz** und der **Knoten** der Versionen 1 und 6 (mit dem Hinweis, ob der
   Knoten zufällig erzeugt wurde oder eine MAC-Adresse sein kann) und **Andere Schreibweisen**: dieselbe UUID in
   Kleinbuchstaben, in Großbuchstaben, in geschweiften Klammern, als URN, ohne Bindestriche, in Base64 und dezimal,
   jede mit einer Schaltfläche zum Kopieren.
7. **Erklärungen**, der dritte Tab, listet die Seiten auf – zuerst **Was eine UUID ist**, dann die Versionen – und
   zeigt die ausgewählte. Das ⓘ im Tab „Erzeugen“ öffnet die Seite der gewählten Version.

## Einbinden in eine Seite

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

Das Element hat keine eigenen Attribute.

- Die Sprache ist das `lang` des Elements oder des nächsten Vorfahren – meist `<html lang>` – und ändert sich mit ihm.
  Nur wenn kein Element eine Sprache angibt, wird die Sprache des Browsers verwendet. Die Sprachen sind `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (Spanien) `es-419` (Lateinamerika) `fr` `pt` (Portugal) `pt-br` (Brasilien) `vi` `de`
  `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; Tags wie `zh-TW` oder `pt-BR` werden zugeordnet. Im Arabischen ist das
  Tool von rechts nach links angeordnet, wobei UUIDs, Ziffern und Code von links nach rechts bleiben; die Diagramme
  der Erklärungen werden nicht gespiegelt.
- Hell oder dunkel ergibt sich aus der CSS-Eigenschaft `color-scheme`, standardmäßig aus der Einstellung des Geräts.
  Soll das Element dem Dunkelmodus der Seite folgen, braucht es einen eigenen Wert:
  `uuid-generator { color-scheme: inherit; }` übernimmt den der Seite, oder `uuid-generator { color-scheme: dark; }`,
  solange die Seite dunkel ist. Browser ohne `light-dark()` (Chrome und Edge vor 123, Firefox vor 120, Safari
  vor 17.5) zeigen die hellen Farben.
- Das Element füllt die Breite, die sein Container ihm gibt, und ordnet sich neu an, wenn sie schmal ist.
- `localStorage` enthält einen einzigen Eintrag, `uuid-generator:preferences`: die Version, die Anzahl,
  Großbuchstaben, ohne Bindestriche, die Einfassung, die Form zum Kopieren, den Dateityp, die Art des Namensraums und
  den zuletzt verwendeten Tab. Die erzeugten oder eingefügten UUIDs, die Namen, eine eingetippte Namensraum-UUID und
  die Ziffern der Version 8 werden nie gespeichert. Öffnet sich das Tool wieder, erzeugt es sofort diese Version in
  dieser Anzahl (die Versionen 5, 3 und 8 warten auf eine Eingabe).
- Die Adresse der Seite gibt an, welcher Tab offen ist – `?tab=generate`, `?tab=read` oder `?tab=explain` –, und
  `&version=v7` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) wählt im Tab „Erzeugen“ eine Version oder öffnet
  deren Seite in den Erklärungen, sodass sich beides verlinken lässt. Ohne `tab` öffnet sich der zuletzt verwendete
  Tab. Das Element schreibt die beiden Parameter mit `history.replaceState` und lässt alle anderen Parameter, wie sie
  sind. Was getippt oder eingefügt wird, gelangt nie in die Adresse.
- Was Nutzerinnen und Nutzer tun, geht als `uuid-generator`-Event nach außen, das bubbelt und composed ist. Sein
  `detail` enthält Arten und Zahlen, nie eine erzeugte oder eingefügte UUID, einen Namen, einen eingetippten
  Namensraum oder die Ziffern der Version 8:

  | `detail.type` | Gesendet                                                                                                                                                                                                                                                                                                | Weitere Felder                                                                                                                                                                                                                     |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `generate`    | wenn UUIDs durch eine Handlung der Nutzerin oder des Nutzers erzeugt werden – eine Version gewählt, die Anzahl geändert, **Neu erzeugen** gedrückt; bei den Versionen 5, 3 und 8, sobald die Eingabe 1,5 Sekunden unverändert geblieben ist. Nicht für die UUID, die beim Öffnen des Tools erzeugt wird | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` – erzeugte UUIDs                                                                                                                                               |
  | `copy`        | wenn eine UUID oder alle kopiert werden                                                                                                                                                                                                                                                                 | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql`, oder `one`), `count` – kopierte UUIDs                                                                                                                              |
  | `download`    | wenn die UUIDs heruntergeladen werden                                                                                                                                                                                                                                                                   | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                                             |
  | `option`      | wenn eine Einstellung im Tab „Erzeugen“ geändert wird                                                                                                                                                                                                                                                   | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` – der neue Wert: `true` oder `false` bei einem Schalter, `none` `braces` `urn`, eine Form zum Kopieren, ein Dateityp oder `dns` `url` `oid` `x500` `custom` |
  | `read`        | wenn eingefügter Text gelesen wird, sobald er 1,5 Sekunden unverändert geblieben ist                                                                                                                                                                                                                    | `count` – gefundene UUIDs (`0`, wenn keine), `version` – was die erste ist (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant` oder `none`)                                                                            |
  | `copy_form`   | wenn eine der Schreibweisen einer gelesenen UUID kopiert wird                                                                                                                                                                                                                                           | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                                                   |
  | `tab`         | wenn ein Tab gewählt wird                                                                                                                                                                                                                                                                               | `tab` (`generate` `read` `explain`)                                                                                                                                                                                                |
  | `explain`     | wenn die Seite einer Version in den Erklärungen aufgerufen wird                                                                                                                                                                                                                                         | `version`                                                                                                                                                                                                                          |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` und die Typen `UuidEvent` und `Language` werden exportiert.

Ein eigener Build kann dem Tool zwei Teile hinzufügen. `buttonRowItem()` liefert eine Svelte-Komponente, die am Ende
der Reihe der Tabs gezeichnet wird, und `footer()` eine, die ganz unten gezeichnet wird; beide bekommen die gerade
angezeigte Sprache (`{ language }`) und liegen im Shadow Root des Tools, in dessen Farben:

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

`src/app/index.ts` registriert nichts, sodass die Unterklasse den Namen `uuid-generator` übernehmen kann. Der
Quelltext verwendet die Pfad-Aliase, die in `vite.config.ts` gesetzt sind (`$domain`, `$data`, `$presentation`,
`$ui`); ein Build, der ihn kompiliert, braucht dieselben.

## Aufbau

```
src/
├── domain/         UUIDs Bit für Bit erzeugen und lesen – der Aufbau jeder Version, die Zeiten, der Zähler der Version 7, die Namensräume –, UUIDs in Text finden, die Formen zum Kopieren und die Dateien, die Einstellungen (keine Ein- oder Ausgabe)
├── data/           Zufallszahlen und Uhr des Browsers, MD5 und SHA-1 (hash-wasm), localStorage, die Zwischenablage, Downloads, Adresse und Sprache der Seite
├── presentation/   was die Oberfläche zeichnet: das Erzeugen, das Lesen, die Tabs, die Seiten und Zeichnungen der Erklärungen, die Events, die Sprache
├── ui/             die Oberfläche (Svelte), ihre Texte in 22 Sprachen (words/), die Erklärungen in 22 Sprachen (explain/), die Zeichnungen (figures/)
└── app/            das Element <uuid-generator> – index.ts ist die öffentliche API und registriert nichts, main.ts ist der Einstiegspunkt des Bundles
tests/              Vitest – die Beispiele des Standards, Erzeugen und wieder Lesen, UUIDs in Text finden, die Einstellungen und die Adresse, die Texte, die Erklärungen und die Zeichnungen
scripts/            die Prüfung, dass jeder Import nach innen zeigt: ui → presentation → domain ← data
licenses/           die Lizenz des Symbols ganz oben (CC BY-SA 4.0)
docs/               diese READMEs
index.html          die Demoseite
```

Nur `ui` und `app` importieren Svelte; `npm run check` stellt das sicher. Die Texte jeder Sprache haben dieselben
Schlüssel und Platzhalter wie die englischen; auch das stellen die Typprüfung und die Tests sicher.

## Einschränkungen

- Version 2 (DCE Security) liegt außerhalb des Standards und wird nicht erzeugt; beim Lesen wird sie benannt, aber
  nicht zerlegt.
- Die Versionen 7, 1 und 6 nehmen die Zeit von der Uhr des Geräts: Eine falsch gehende Uhr ergibt eine falsche Zeit.
- Beim Lesen einer UUID der Version 5 oder 3 erfährt man ihre Version, nicht den Namensraum und den Namen, aus denen
  sie erzeugt wurde; eine UUID mit einem Namen abzugleichen, wird nicht angeboten.
- Die Bytereihenfolge der GUID-Struktur von Microsoft wird nicht rückgängig gemacht: Eine GUID, die aus ihren Bytes in
  dieser Reihenfolge kopiert wurde, wird als eine andere UUID gelesen.
- Innerhalb von Text werden nur UUIDs gefunden, die mit Bindestrichen geschrieben sind; eine ohne Bindestriche wird
  nur gelesen, wenn sie die ganze Eingabe ist. Eine UUID in Base64 oder als Dezimalzahl lässt sich nicht zum Lesen
  einfügen.
- Es werden bis zu 1.000 UUIDs auf einmal erzeugt und bis zu 1.000 gefundene aufgelistet.
- IDs, die keine UUIDs sind – ULID, NanoID, KSUID, Snowflake und Ähnliche –, werden weder erzeugt noch gelesen.

## Lizenz

MIT – siehe [LICENSE](../LICENSE). Die Lizenzen von Svelte und hash-wasm stehen in `THIRD_PARTY_LICENSES.txt`, das der
Build schreibt. Das Symbol ganz oben: CC BY-SA 4.0 – siehe [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
