<p align="center"><img src=".github/icon.png" width="128" height="128" alt="App icon"></p>

<h1 align="center">UUID Generator for the web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/en/services/uuid-generator/">Website</a> · <a href="https://hobbyworker.me/en/projects/uuid-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><b>English</b> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.ar.md">العربية</a> · <a href="docs/README.de.md">Deutsch</a> · <a href="docs/README.es.md">Español (España)</a> · <a href="docs/README.es-419.md">Español (Latinoamérica)</a> · <a href="docs/README.fr.md">Français</a> · <a href="docs/README.hi.md">हिन्दी</a> · <a href="docs/README.id.md">Bahasa Indonesia</a> · <a href="docs/README.it.md">Italiano</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.nl.md">Nederlands</a> · <a href="docs/README.pl.md">Polski</a> · <a href="docs/README.pt-BR.md">Português (Brasil)</a> · <a href="docs/README.pt-PT.md">Português (Portugal)</a> · <a href="docs/README.ru.md">Русский</a> · <a href="docs/README.sv.md">Svenska</a> · <a href="docs/README.th.md">ไทย</a> · <a href="docs/README.tr.md">Türkçe</a> · <a href="docs/README.vi.md">Tiếng Việt</a> · <a href="docs/README.zh-Hans.md">简体中文</a> · <a href="docs/README.zh-Hant.md">繁體中文</a></p>

A web component that makes UUIDs of every version in RFC 9562 — versions 4, 7, 1, 6, 5, 3 and 8, and the Nil and
Max UUIDs — and reads the ones pasted into it: which version and variant a UUID is, the time written in it, and the
same value in other forms. Paste a log or any other text, and every UUID in it is found. Everything happens in the
browser: the UUIDs made and the text pasted are never sent anywhere.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/screenshot-dark.png">
    <img src=".github/screenshot.png" width="720" alt="UUID Generator on the Generate tab with version 7 chosen and How many set to 5: five version-7 UUIDs that share their first digits and count up, each with a copy button, above Copy all and Download">
  </picture>
</p>

| Version   | How it is made                                                                                      |
| --------- | --------------------------------------------------------------------------------------------------- |
| 4         | 122 random bits                                                                                     |
| 7         | Unix time in milliseconds, a 12-bit counter and random bits — sorts in the order the UUIDs are made |
| 1         | the time in 100-nanosecond steps since 1582, a clock sequence and a node                            |
| 6         | the same fields as version 1, laid out so that the UUIDs sort by time                               |
| 5         | a SHA-1 hash of a namespace and a name                                                              |
| 3         | an MD5 hash of a namespace and a name                                                               |
| 8         | 32 hexadecimal digits of your own, with only the version and variant bits set                       |
| Nil · Max | all 128 bits 0 · all 128 bits 1                                                                     |

- **Generate** — up to 1,000 at a time. Version 7's UUIDs keep the order they were made in even within one
  millisecond: the 12 bits after the time are a counter that starts at a random value (the first method of the
  standard's section 6.2). Versions 1 and 6 take the current time, a random clock sequence and a random node — not
  the device's MAC address — with the multicast bit set, as section 6.10 says. Versions 5 and 3 take a namespace —
  DNS, URL, OID, X.500 or a UUID of your own — and a name, and the same name always gives the same UUID.
- **Forms** — lowercase or uppercase, with or without hyphens, bare, in braces or as a URN.
- **Copy and download** — copy one UUID, or all of them one per line, quoted and comma-separated, as a JSON array or
  as SQL `IN (…)`; download them as a .txt, .csv or .json file.
- **Read** — paste a UUID in any case, with or without hyphens, in braces or as `urn:uuid:…`, and see its version,
  its variant, the time written in it (versions 1, 6 and 7, in UTC and in local time), its clock sequence and node,
  or that it is the Nil or the Max UUID. The same value is shown in seven forms, each with a copy button: lowercase,
  uppercase, braces, URN, no hyphens, Base64 and decimal.
- **Find in text** — paste several lines or a log, and every UUID written with hyphens in it is found and listed,
  with its version; the first 1,000 are listed and the rest are counted. Choose one to read it.
- **Guide** — a third tab explains UUIDs: what a UUID is, how it is laid out, the versions at a glance, which to
  choose and what to watch out for, then a page for each version — what it is and when to use it, how it is made,
  what to watch out for, the standard's example with each digit coloured by its field, and a drawing of its own
  (how likely version 4 is to repeat, how version 7 sorts, versions 1 and 6 side by side, the hashing of versions 5
  and 3, version 8's bits laid over your digits, and where the Nil and Max UUIDs sort).

<p align="center"><img src=".github/read.png" width="720" alt="The Read tab with three log lines pasted in: the three UUIDs found, marked v7, v6 and v1, and the first one read — version 7, Unix time; variant RFC 9562; the time written, in UTC and in local time — above its seven forms: lowercase, uppercase, braces, URN, no hyphens, Base64 and decimal"></p>

<p align="center"><img src=".github/guide.png" width="720" alt="The Guide tab open on version 7: the list of pages on the left, grouped as random, time, name, your own and special values, and on the right a table of facts — 48 bits of Unix time, a 12-bit counter and 62 random bits; in the order made; RFC 9562, sections 5.7 and 6.2 — above the standard's example with a coloured line under each field and a table of its fields"></p>

Every version is made and read here in TypeScript from RFC 9562, and is tested against the standard's own examples
(Appendix A) and by reading back what was made — the version, the variant and the time. Random numbers come only
from `crypto.getRandomValues`. The MD5 and SHA-1 of versions 3 and 5 are those of
[hash-wasm](https://github.com/Daninet/hash-wasm).

The tool is available in 22 languages — English, Korean, Japanese, Chinese (Simplified and Traditional), German,
Spanish (Spain and Latin America), French, Italian, Portuguese (Portugal and Brazil), Dutch, Swedish, Polish,
Russian, Turkish, Arabic, Hindi, Thai, Indonesian and Vietnamese — and follows the language of the page it sits in.
Other languages get English. Its colours follow the device's light or dark setting, or the page's own when the page
passes it on.

The source in this repository is MIT licensed. The icon at the top is shown for reference: it is not covered by the
MIT license but by CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](licenses/CC-BY-SA-4.0.txt)), and builds from this
repository don't include it.

## Try it

UUID Generator runs on [hobbyworker.me](https://hobbyworker.me/en/services/uuid-generator/), in all 22 languages.

## Requirements

- A current browser: Chrome or Edge 111 or later, Safari 16.4 or later, Firefox 121 or later.
- Nothing is contacted: the tool makes no requests besides loading its own files. A Content Security Policy has to
  allow those files and WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`) and the styles the element puts in its
  own shadow root (`style-src 'unsafe-inline'`). Without WebAssembly, versions 5 and 3 say that the hash can't be
  computed on the page; everything else works.
- Copying uses the browser's clipboard, which a page has only over HTTPS (or on `localhost`). Elsewhere a copy
  button says that it couldn't copy, and the value can be selected and copied by hand.

## Building

```sh
npm install
npm run dev     # the demo page on port 5194, with language, theme and width switches
npm test        # unit tests (Vitest)
npm run build   # dist/uuid-generator.js, its chunks and THIRD_PARTY_LICENSES.txt
```

Building and testing have been checked with Node.js 24.

`dist/uuid-generator.js` is an ES module that includes Svelte and hash-wasm and registers `<uuid-generator>` when it
loads. Beside it are its chunks, loaded when needed: the guide in English (`uuid-generator-en-….js`), and for each
other language its words and its guide (two files named `uuid-generator-ko-….js`). Keep them in one folder, and
ship `THIRD_PARTY_LICENSES.txt` with them.

## Using it

1. **Generate**, the first tab: a version-4 UUID is already there when the tool opens. Choose a **Version**; the line
   under the versions says how that version is made, and the ⓘ beside it opens the version's page in the guide.
2. Versions 4, 7, 1 and 6 can be made in bulk: **How many** takes up to 1,000, and **Generate again** makes a new
   set. **Uppercase**, **No hyphens** and **Wrap** — none, braces `{…}` or a URN `urn:uuid:…` — change how they are
   written (a URN always has hyphens).
3. Versions 5 and 3: choose a **Namespace** — DNS (domain name), URL, OID, X.500 DN, or **Enter my own** to give a
   namespace UUID — and type a **Name**; the UUID appears as you type. Version 8: type 32 hexadecimal digits into
   **Contents**, and they appear with the version and variant bits set. Nil and Max are always the same value.
4. Each UUID has a copy button. **Copy all** copies them in the form chosen beside it — **One per line**, **Quoted,
   comma-separated**, **JSON array** or **SQL IN (…)** — and **Download** saves them in the file type chosen beside
   it: .txt, .csv or .json.
5. **Read**, the second tab: paste a UUID, or text with UUIDs in it. A single value may be written in any case, with
   or without hyphens, in braces or as `urn:uuid:…`; within text, the UUIDs written with hyphens are found. When
   there are several, they are listed with their versions and the first is read; choose another to read it.
6. What is read: the **Version** and **Variant**, the **Time written** in versions 1, 6 and 7 — in UTC, and in local
   time — the **Clock sequence** and **Node** of versions 1 and 6 (with whether the node was made at random or may
   be a MAC address), and **Other forms**: the same UUID in lowercase, uppercase, braces, URN, no hyphens, Base64
   and decimal, each with a copy button.
7. **Guide**, the third tab, lists the pages — **What is a UUID** first, then the versions — and shows the one
   chosen. The ⓘ on the Generate tab opens the chosen version's page.

## Using it in a page

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

The element takes no attributes of its own.

- The language is the element's `lang` or the nearest ancestor's — usually `<html lang>` — and changes with it. Only
  when no element declares one is the browser's language used. The languages are `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (Spain) `es-419` (Latin America) `fr` `pt` (Portugal) `pt-br` (Brazil) `vi` `de` `it` `pl` `ru` `th`
  `ar` `nl` `sv` `tr` `hi`; tags such as `zh-TW` or `pt-BR` are mapped. In Arabic the tool is laid out right to
  left, with UUIDs, digits and code kept left to right; the guide's charts are not mirrored.
- Light or dark comes from CSS `color-scheme`, the device's setting by default. To follow the page's dark mode, give
  the element one: `uuid-generator { color-scheme: inherit; }` takes the page's, or
  `uuid-generator { color-scheme: dark; }` while the page is dark. Browsers without `light-dark()` (Chrome and Edge
  before 123, Firefox before 120, Safari before 17.5) show the light colours.
- The element fills the width its container gives it and rearranges itself when that is narrow.
- `localStorage` keeps one item, `uuid-generator:preferences`: the version, how many, uppercase, no hyphens, the
  wrap, the copy form, the file type, the kind of namespace and the tab used last. The UUIDs made or pasted, the
  names, a namespace UUID typed in and version 8's digits are never kept. When the tool opens again it makes that
  version, that many, at once (versions 5, 3 and 8 wait for what is typed).
- The page's address says which tab is open — `?tab=generate`, `?tab=read` or `?tab=explain` — and `&version=v7`
  (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) chooses a version on the Generate tab, or opens its page of the
  guide, so both can be linked to. With no `tab` the tab used last opens. The element writes the two parameters with
  `history.replaceState` and leaves every other parameter as it is. What is typed or pasted is never put in the
  address.
- What the reader does goes out as a bubbling, composed `uuid-generator` event. Its `detail` holds kinds and numbers,
  never a UUID made or pasted, a name, a namespace typed in or version 8's digits:

  | `detail.type` | Sent                                                                                                                                                                                                                                  | Other fields                                                                                                                                                                                                   |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `generate`    | when UUIDs are made by the reader's doing — a version chosen, the count changed, **Generate again** pressed; for versions 5, 3 and 8 once what is typed has stayed the same for 1.5 seconds. Not for the one made when the tool opens | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` — UUIDs made                                                                                                                               |
  | `copy`        | when one UUID or all of them are copied                                                                                                                                                                                               | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql`, or `one`), `count` — UUIDs copied                                                                                                              |
  | `download`    | when the UUIDs are downloaded                                                                                                                                                                                                         | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                         |
  | `option`      | when a setting on the Generate tab is changed                                                                                                                                                                                         | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` — what it became: `true` or `false` for a switch, `none` `braces` `urn`, a copy form, a file type, or `dns` `url` `oid` `x500` `custom` |
  | `read`        | when pasted text is read, once it has stayed the same for 1.5 seconds                                                                                                                                                                 | `count` — UUIDs found (`0` for none), `version` — what the first one is (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant`, or `none`)                                                            |
  | `copy_form`   | when one of a read UUID's forms is copied                                                                                                                                                                                             | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                               |
  | `tab`         | when a tab is chosen                                                                                                                                                                                                                  | `tab` (`generate` `read` `explain`)                                                                                                                                                                            |
  | `explain`     | when a version's page of the guide is asked for                                                                                                                                                                                       | `version`                                                                                                                                                                                                      |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` and the `UuidEvent` and `Language` types are exported.

A build of its own can add two parts to the tool. `buttonRowItem()` gives a Svelte component drawn at the end of the
row of tabs, and `footer()` one drawn at the bottom; each is given the language being shown (`{ language }`) and sits
inside the tool's shadow root, in its colours:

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

`src/app/index.ts` registers nothing, so the subclass can take the `uuid-generator` name. The source is written with
the path aliases set in `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); a build that compiles it needs
the same ones.

## Structure

```
src/
├── domain/         making and reading UUIDs bit by bit — every version's layout, the times, version 7's counter, the namespaces — finding UUIDs in text, the copy forms and files, the preferences (no input or output)
├── data/           the browser's random numbers and clock, MD5 and SHA-1 (hash-wasm), localStorage, the clipboard, downloads, the page's address and language
├── presentation/   what the interface draws: the generator, the reader, the tabs, the guide's pages and drawings, the events, the language
├── ui/             the interface (Svelte), its words in 22 languages (words/), the guide in 22 languages (explain/), the drawings (figures/)
└── app/            the <uuid-generator> element — index.ts is the public API and registers nothing, main.ts is the bundle's entry point
tests/              Vitest — the standard's examples, making and reading back, finding UUIDs in text, the preferences and the address, the words, the guide and the drawings
scripts/            the check that every import points inward: ui → presentation → domain ← data
licenses/           the license of the icon at the top (CC BY-SA 4.0)
docs/               these READMEs
index.html          the demo page
```

Only `ui` and `app` import Svelte; `npm run check` makes sure of it. Every language's words have the same keys and
placeholders as English; the type checker and the tests make sure of that too.

## Limitations

- Version 2 (DCE Security) is outside the standard and is not made; when read, it is named but not taken apart.
- Versions 7, 1 and 6 take the time from the device's clock: a clock that is wrong gives a wrong time.
- Reading a version 5 or 3 UUID tells its version, not the namespace and name it was made from; checking a UUID
  against a name is not offered.
- The byte order of Microsoft's GUID structure is not undone: a GUID copied from its bytes in that order reads as a
  different UUID.
- Within text, only UUIDs written with hyphens are found; one without hyphens is read only when it is the whole
  input. A UUID written in Base64 or as a decimal number can't be pasted to be read.
- Up to 1,000 UUIDs are made at a time, and up to 1,000 found ones are listed.
- IDs that are not UUIDs — ULID, NanoID, KSUID, Snowflake and the like — are not made or read.

## License

MIT — see [LICENSE](LICENSE). The licenses of Svelte and hash-wasm are in `THIRD_PARTY_LICENSES.txt`, written by the
build. The icon at the top: CC BY-SA 4.0 — see [licenses/CC-BY-SA-4.0.txt](licenses/CC-BY-SA-4.0.txt).
