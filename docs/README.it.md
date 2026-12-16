<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icona dell’app"></p>

<h1 align="center">Generatore di UUID per il web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/it/services/uuid-generator/">Sito web</a> · <a href="https://hobbyworker.me/it/projects/uuid-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contatti</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <b>Italiano</b> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un componente web che genera UUID di tutte le versioni dello standard RFC 9562 — le versioni 4, 7, 1, 6, 5, 3 e 8, e gli
UUID Nil e Max — e legge quelli che vi si incollano: di quale versione e variante è un UUID, la data e l'ora registrate
al suo interno e lo stesso valore in altre forme. Incolla un log o qualsiasi altro testo, e vengono trovati tutti gli
UUID che contiene. Tutto avviene nel browser: gli UUID generati e il testo incollato non vengono mai inviati da nessuna
parte.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Generatore di UUID nella scheda «Genera» con la versione 7 scelta e «Quanti» impostato a 5: cinque UUID di versione 7 che condividono le prime cifre e procedono in ordine crescente, ciascuno con un pulsante di copia, sopra «Copia tutto» e «Scarica»">
  </picture>
</p>

| Versione  | Come viene generato                                                                                        |
| --------- | ---------------------------------------------------------------------------------------------------------- |
| 4         | 122 bit casuali                                                                                            |
| 7         | il tempo Unix in millisecondi, un contatore di 12 bit e bit casuali — si ordina nell'ordine di generazione |
| 1         | il tempo a passi di 100 nanosecondi dal 1582, una sequenza di clock e un nodo                              |
| 6         | gli stessi campi della versione 1, disposti in modo che gli UUID si ordinino per tempo                     |
| 5         | un hash SHA-1 di uno spazio dei nomi e di un nome                                                          |
| 3         | un hash MD5 di uno spazio dei nomi e di un nome                                                            |
| 8         | 32 cifre esadecimali scelte da te, con impostati solo i bit di versione e di variante                      |
| Nil · Max | tutti i 128 bit a 0 · tutti i 128 bit a 1                                                                  |

- **Genera**: fino a 1000 alla volta. Gli UUID della versione 7 mantengono l'ordine in cui sono stati generati anche
  all'interno dello stesso millisecondo: i 12 bit che seguono il tempo sono un contatore che parte da un valore casuale
  (il primo metodo della sezione 6.2 dello standard). Le versioni 1 e 6 prendono l'ora attuale, una sequenza di clock
  casuale e un nodo casuale — non l'indirizzo MAC del dispositivo — con il bit multicast a 1, come indica la sezione
  6.10. Le versioni 5 e 3 prendono uno spazio dei nomi — DNS, URL, OID, X.500 o un UUID scelto da te — e un nome, e lo
  stesso nome dà sempre lo stesso UUID.
- **Forme**: minuscole o maiuscole, con o senza trattini, senza nulla intorno, tra graffe o come URN.
- **Copia e download**: copia un UUID, oppure tutti, uno per riga, tra virgolette e separati da virgole, come array JSON
  o come SQL `IN (…)`; scaricali come file .txt, .csv o .json.
- **Leggi**: incolla un UUID in maiuscolo o minuscolo, con o senza trattini, tra graffe o come `urn:uuid:…`, e vedrai la
  sua versione, la sua variante, la data e l'ora registrate al suo interno (versioni 1, 6 e 7, in UTC e nell'ora
  locale), la sequenza di clock e il nodo, oppure che si tratta dell'UUID Nil o Max. Lo stesso valore è mostrato in
  sette forme, ciascuna con un pulsante di copia: minuscole, maiuscole, graffe, URN, senza trattini, Base64 e decimale.
- **Ricerca nel testo**: incolla più righe o un log, e tutti gli UUID scritti con i trattini che contiene vengono
  trovati ed elencati, con la loro versione; vengono elencati i primi 1000 e gli altri vengono contati. Scegline uno per
  leggerlo.
- **Guida**: una terza scheda spiega gli UUID — che cos'è un UUID, com'è fatto, le versioni in breve, quale scegliere e
  a cosa fare attenzione — e poi dedica una pagina a ogni versione: che cos'è e quando usarla, come viene generata, a
  cosa fare attenzione, l'esempio dello standard con ogni cifra colorata secondo il suo campo e uno schema tutto suo
  (quanto è probabile che la versione 4 si ripeta, come si ordina la versione 7, le versioni 1 e 6 a confronto, l'hash
  delle versioni 5 e 3, i bit della versione 8 sovrapposti alle tue cifre e dove si collocano gli UUID Nil e Max
  nell'ordinamento).

<p align="center"><img src="../.github/read.png" width="720" alt="La scheda «Leggi» con tre righe di log incollate: i tre UUID trovati, contrassegnati v7, v6 e v1, e il primo letto — versione 7, Tempo Unix; variante RFC 9562; la data e l'ora registrate, in UTC e nell'ora locale — sopra le sue sette forme: minuscole, maiuscole, graffe, URN, senza trattini, Base64 e decimale"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="La scheda «Guida» aperta sulla versione 7: a sinistra l'elenco delle pagine, raggruppate in Casuale, Tempo, Nome, Personalizzato e Valori speciali, e a destra una tabella delle caratteristiche — 48 bit di tempo Unix, un contatore di 12 bit e 62 bit casuali; nell'ordine di generazione; RFC 9562, sezioni 5.7 e 6.2 — sopra l'esempio dello standard, con una linea colorata sotto ogni campo, e una tabella dei suoi campi"></p>

Ogni versione è generata e letta qui in TypeScript a partire dallo standard RFC 9562, ed è verificata con gli esempi
dello standard stesso (appendice A) e rileggendo ciò che è stato generato: la versione, la variante e il tempo. I numeri
casuali provengono solo da `crypto.getRandomValues`. L'MD5 e lo SHA-1 delle versioni 3 e 5 sono quelli di
[hash-wasm](https://github.com/Daninet/hash-wasm).

Lo strumento è disponibile in 22 lingue — inglese, coreano, giapponese, cinese (semplificato e tradizionale), tedesco,
spagnolo (Spagna e America Latina), francese, italiano, portoghese (Portogallo e Brasile), olandese, svedese, polacco,
russo, turco, arabo, hindi, thailandese, indonesiano e vietnamita — e segue la lingua della pagina in cui si trova. Per
le altre lingue usa l'inglese. I suoi colori seguono l'impostazione chiara o scura del dispositivo, oppure quella della
pagina quando la pagina gliela passa.

Il codice sorgente di questo repository è distribuito con licenza MIT. L’icona in alto è mostrata solo a titolo
illustrativo: non è coperta dalla licenza MIT ma dalla licenza CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e non è inclusa nelle build ottenute da questo
repository.

## Provalo

Il Generatore di UUID è online su [hobbyworker.me](https://hobbyworker.me/it/services/uuid-generator/), in tutte le 22
lingue.

## Requisiti

- Un browser aggiornato: Chrome o Edge 111 o successivi, Safari 16.4 o successivi, Firefox 121 o successivi.
- Nessun server viene contattato: lo strumento non fa richieste oltre al caricamento dei propri file. Una Content
  Security Policy deve consentire quei file e WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`) e gli stili che
  l'elemento inserisce nel proprio shadow root (`style-src 'unsafe-inline'`). Senza WebAssembly, le versioni 5 e 3
  indicano che l'hash non si può calcolare nella pagina; tutto il resto funziona.
- La copia usa gli appunti del browser, a cui una pagina ha accesso solo tramite HTTPS (o su `localhost`). Altrove un
  pulsante di copia indica che non è riuscito a copiare, e il valore si può selezionare e copiare a mano.

## Compilazione

```sh
npm install
npm run dev     # la pagina demo sulla porta 5194, con i selettori di lingua, tema e larghezza
npm test        # test unitari (Vitest)
npm run build   # dist/uuid-generator.js, i suoi chunk e THIRD_PARTY_LICENSES.txt
```

La compilazione e i test sono stati verificati con Node.js 24.

`dist/uuid-generator.js` è un modulo ES che include Svelte e hash-wasm e registra `<uuid-generator>` al caricamento.
Accanto ci sono i suoi chunk, caricati quando servono: la guida in inglese (`uuid-generator-en-….js`) e, per ogni altra
lingua, i suoi testi e la sua guida (due file chiamati `uuid-generator-ko-….js`). Tienili nella stessa cartella e
distribuisci insieme a loro `THIRD_PARTY_LICENSES.txt`.

## Uso

1. **Genera**, la prima scheda: all'apertura dello strumento c'è già un UUID di versione 4. Scegli una **Versione**; la
   riga sotto le versioni dice come viene generata quella versione, e la ⓘ accanto apre la pagina della versione nella
   guida.
2. Le versioni 4, 7, 1 e 6 si possono generare in serie: **Quanti** accetta fino a 1000, e **Genera di nuovo** genera
   una nuova serie. **Maiuscole**, **Senza trattini** e **Racchiudi** — nessuno, graffe `{…}` o un URN `urn:uuid:…` —
   cambiano il modo in cui sono scritti (un URN ha sempre i trattini).
3. Versioni 5 e 3: scegli uno **Spazio dei nomi** — DNS (nome di dominio), URL, OID, X.500 DN, oppure
   **Inserisci il tuo** per indicare un UUID come spazio dei nomi — e scrivi un **Nome**; l'UUID compare mentre scrivi.
   Versione 8: scrivi 32 cifre esadecimali in **Contenuto**, e compaiono con i bit di versione e di variante impostati.
   Nil e Max hanno sempre lo stesso valore.
4. Ogni UUID ha un pulsante di copia. **Copia tutto** li copia nella forma scelta accanto — **Uno per riga**,
   **Tra virgolette, separati da virgole**, **Array JSON** o **SQL IN (…)** — e **Scarica** li salva nel tipo di file
   scelto accanto: .txt, .csv o .json.
5. **Leggi**, la seconda scheda: incolla un UUID, oppure un testo che contiene degli UUID. Un singolo valore può essere
   scritto in maiuscolo o minuscolo, con o senza trattini, tra graffe o come `urn:uuid:…`; in un testo vengono trovati
   gli UUID scritti con i trattini. Quando sono più di uno, vengono elencati con le loro versioni e viene letto il
   primo; scegline un altro per leggerlo.
6. Cosa viene letto: la **Versione** e la **Variante**, la **Data e ora registrate** nelle versioni 1, 6 e 7 — in UTC e
   nell'ora locale —, la **Sequenza di clock** e il **Nodo** delle versioni 1 e 6 (con l'indicazione se il nodo è stato
   generato in modo casuale o può essere un indirizzo MAC) e **Altre forme**: lo stesso UUID in minuscole, maiuscole,
   graffe, URN, senza trattini, Base64 e decimale, ciascuna con un pulsante di copia.
7. **Guida**, la terza scheda, elenca le pagine — prima **Che cos'è un UUID**, poi le versioni — e mostra quella scelta.
   La ⓘ nella scheda Genera apre la pagina della versione scelta.

## Uso in una pagina

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

L'elemento non ha attributi propri.

- La lingua è quella dell'attributo `lang` dell'elemento o dell'antenato più vicino — di solito `<html lang>` — e cambia
  insieme a esso. La lingua del browser viene usata solo quando nessun elemento ne dichiara una. Le lingue sono `en`
  `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spagna) `es-419` (America Latina) `fr` `pt` (Portogallo) `pt-br` (Brasile)
  `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tag come `zh-TW` o `pt-BR` vengono ricondotti a una di queste.
  In arabo lo strumento è disposto da destra a sinistra, mentre gli UUID, le cifre e il codice restano da sinistra a
  destra; i grafici della guida non vengono specchiati.
- La modalità chiara o scura dipende dalla proprietà CSS `color-scheme`, che per impostazione predefinita segue il
  dispositivo. Per seguire la modalità scura della pagina, impostala sull'elemento:
  `uuid-generator { color-scheme: inherit; }` prende quella della pagina, oppure
  `uuid-generator { color-scheme: dark; }` finché la pagina è scura. I browser senza `light-dark()` (Chrome ed Edge
  prima della versione 123, Firefox prima della 120, Safari prima della 17.5) mostrano i colori chiari.
- L'elemento occupa la larghezza che gli dà il contenitore e si ridispone quando è stretta.
- `localStorage` conserva una sola voce, `uuid-generator:preferences`: la versione, la quantità, le maiuscole, l'assenza
  di trattini, come racchiudere, la forma di copia, il tipo di file, il tipo di spazio dei nomi e la scheda usata per
  ultima. Gli UUID generati o incollati, i nomi, un UUID scritto come spazio dei nomi e le cifre della versione 8 non
  vengono mai conservati. Quando lo strumento viene riaperto, genera subito quella versione, in quella quantità (le
  versioni 5, 3 e 8 aspettano ciò che viene scritto).
- L'indirizzo della pagina dice quale scheda è aperta — `?tab=generate`, `?tab=read` oppure `?tab=explain` — e
  `&version=v7` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) sceglie una versione nella scheda Genera o apre la sua
  pagina della guida, così si può creare un link a entrambe. Senza `tab` si apre l'ultima scheda usata. L'elemento
  scrive i due parametri con `history.replaceState` e lascia invariati tutti gli altri. Ciò che viene scritto o
  incollato non finisce mai nell'indirizzo.
- Ciò che fa l'utente viene emesso come evento `uuid-generator`, che risale il DOM (bubbling) e attraversa lo shadow
  root (composed). Il suo `detail` contiene tipi e numeri, mai un UUID generato o incollato, un nome, uno spazio dei
  nomi scritto o le cifre della versione 8:

  | `detail.type` | Inviato                                                                                                                                                                                                                                                                                             | Altri campi                                                                                                                                                                                                                          |
  | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `generate`    | quando vengono generati UUID per un'azione dell'utente — la scelta di una versione, la modifica della quantità, la pressione di **Genera di nuovo**; per le versioni 5, 3 e 8, dopo che ciò che è scritto è rimasto invariato per 1,5 secondi. Non per quello generato all'apertura dello strumento | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` — il numero di UUID generati                                                                                                                                     |
  | `copy`        | quando vengono copiati un UUID o tutti                                                                                                                                                                                                                                                              | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql`, oppure `one`), `count` — il numero di UUID copiati                                                                                                                   |
  | `download`    | quando gli UUID vengono scaricati                                                                                                                                                                                                                                                                   | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                                               |
  | `option`      | quando viene modificata un'impostazione nella scheda Genera                                                                                                                                                                                                                                         | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` — il nuovo valore: `true` o `false` per un interruttore, `none` `braces` `urn`, una forma di copia, un tipo di file, oppure `dns` `url` `oid` `x500` `custom` |
  | `read`        | quando viene letto il testo incollato, dopo che è rimasto invariato per 1,5 secondi                                                                                                                                                                                                                 | `count` — il numero di UUID trovati (`0` se nessuno), `version` — che cos'è il primo (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant` oppure `none`)                                                                  |
  | `copy_form`   | quando viene copiata una delle forme di un UUID letto                                                                                                                                                                                                                                               | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                                                     |
  | `tab`         | quando viene scelta una scheda                                                                                                                                                                                                                                                                      | `tab` (`generate` `read` `explain`)                                                                                                                                                                                                  |
  | `explain`     | quando viene richiesta la pagina di una versione nella guida                                                                                                                                                                                                                                        | `version`                                                                                                                                                                                                                            |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` e i tipi `UuidEvent` e `Language` sono esportati.

Chi compila una propria variante può aggiungere due parti allo strumento. `buttonRowItem()` restituisce un componente
Svelte disegnato alla fine della riga delle schede, e `footer()` uno disegnato in fondo; ciascuno riceve la lingua
mostrata (`{ language }`) e si trova dentro lo shadow root dello strumento, con i suoi colori:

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

`src/app/index.ts` non registra nulla, quindi la sottoclasse può prendere il nome `uuid-generator`. Il codice sorgente
usa gli alias di percorso definiti in `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); chi lo compila ha
bisogno degli stessi alias.

## Struttura

```
src/
├── domain/         la generazione e la lettura degli UUID bit per bit — la struttura di ogni versione, i tempi, il contatore della versione 7, gli spazi dei nomi —, la ricerca degli UUID nel testo, le forme di copia e i file, le preferenze (nessun input/output)
├── data/           i numeri casuali e l'orologio del browser, MD5 e SHA-1 (hash-wasm), localStorage, gli appunti, i download, l'indirizzo e la lingua della pagina
├── presentation/   ciò che l'interfaccia disegna: il generatore, il lettore, le schede, le pagine e gli schemi della guida, gli eventi, la lingua
├── ui/             l'interfaccia (Svelte), i suoi testi in 22 lingue (words/), la guida in 22 lingue (explain/), gli schemi (figures/)
└── app/            l'elemento <uuid-generator> — index.ts è l'API pubblica e non registra nulla, main.ts è il punto di ingresso del bundle
tests/              Vitest — gli esempi dello standard, generazione e rilettura, la ricerca degli UUID nel testo, le preferenze e l'indirizzo, i testi, la guida e gli schemi
scripts/            il controllo che ogni import punti verso l'interno: ui → presentation → domain ← data
licenses/           la licenza dell’icona in alto (CC BY-SA 4.0)
docs/               questi README
index.html          la pagina demo
```

Solo `ui` e `app` importano Svelte; `npm run check` lo verifica. I testi di ogni lingua hanno le stesse chiavi e gli
stessi segnaposto dell'inglese; lo verificano anche il controllo dei tipi e i test.

## Limiti

- La versione 2 (DCE Security) è fuori dallo standard e non viene generata; in lettura viene nominata, ma non scomposta.
- Le versioni 7, 1 e 6 prendono l'ora dall'orologio del dispositivo: un orologio sbagliato dà un'ora sbagliata.
- Leggere un UUID di versione 5 o 3 ne indica la versione, non lo spazio dei nomi e il nome da cui è stato generato; non
  è possibile verificare un UUID rispetto a un nome.
- L'ordine dei byte della struttura GUID di Microsoft non viene ripristinato: un GUID copiato dai suoi byte in
  quell'ordine viene letto come un UUID diverso.
- In un testo vengono trovati solo gli UUID scritti con i trattini; uno senza trattini viene letto solo quando
  costituisce l'intero input. Un UUID scritto in Base64 o come numero decimale non può essere incollato per essere
  letto.
- Si generano fino a 1000 UUID alla volta, e vengono elencati fino a 1000 UUID trovati.
- Gli ID che non sono UUID — ULID, NanoID, KSUID, Snowflake e simili — non vengono generati né letti.

## Licenza

MIT — vedi [LICENSE](../LICENSE). Le licenze di Svelte e di hash-wasm si trovano in `THIRD_PARTY_LICENSES.txt`, scritto
durante la compilazione. L’icona in alto: CC BY-SA 4.0 – vedi [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
