<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icône de l’app"></p>

<h1 align="center">Générateur d’UUID pour le web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/fr/services/uuid-generator/">Site web</a> · <a href="https://hobbyworker.me/fr/projects/uuid-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <b>Français</b> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un composant web qui génère des UUID de toutes les versions de la norme RFC 9562 — les versions 4, 7, 1, 6, 5, 3 et 8,
ainsi que les UUID Nil et Max — et qui lit ceux qu’on y colle : la version et la variante d’un UUID, la date et l’heure
inscrites dedans, et la même valeur sous d’autres formes. Collez un journal ou n’importe quel autre texte, et tous les
UUID qu’il contient sont repérés. Tout se passe dans le navigateur : les UUID générés et le texte collé ne sont jamais
envoyés nulle part.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Le Générateur d’UUID sur l’onglet Générer, avec la version 7 choisie et Nombre réglé sur 5 : cinq UUID de version 7 qui partagent leurs premiers chiffres et se suivent en ordre croissant, chacun avec un bouton de copie, au-dessus de Tout copier et Télécharger">
  </picture>
</p>

| Version   | Mode de création                                                                                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------------ |
| 4         | 122 bits aléatoires                                                                                                      |
| 7         | l’heure Unix en millisecondes, un compteur de 12 bits et des bits aléatoires — se trie dans l’ordre de création des UUID |
| 1         | l’heure par pas de 100 nanosecondes depuis 1582, une séquence d’horloge et un nœud                                       |
| 6         | les mêmes champs que la version 1, disposés de façon que les UUID se trient dans l’ordre chronologique                   |
| 5         | un hachage SHA-1 d’un espace de noms et d’un nom                                                                         |
| 3         | un hachage MD5 d’un espace de noms et d’un nom                                                                           |
| 8         | 32 chiffres hexadécimaux de votre choix, avec seulement les bits de version et de variante fixés                         |
| Nil · Max | les 128 bits à 0 · les 128 bits à 1                                                                                      |

- **Générer** : jusqu’à 1 000 à la fois. Les UUID de la version 7 gardent leur ordre de création même au sein d’une même
  milliseconde : les 12 bits qui suivent l’heure forment un compteur qui part d’une valeur aléatoire (la première
  méthode de la section 6.2 de la norme). Les versions 1 et 6 prennent l’heure actuelle, une séquence d’horloge
  aléatoire et un nœud aléatoire — et non l’adresse MAC de l’appareil — dont le bit multicast vaut 1, comme le prévoit
  la section 6.10. Les versions 5 et 3 prennent un espace de noms — DNS, URL, OID, X.500 ou un UUID de votre choix — et
  un nom, et le même nom donne toujours le même UUID.
- **Formes** : minuscules ou majuscules, avec ou sans tirets, sans encadrement, entre accolades ou sous forme d’URN.
- **Copie et téléchargement** : copiez un UUID, ou tous, un par ligne, entre guillemets et séparés par des virgules,
  sous forme de tableau JSON ou de clause SQL `IN (…)` ; téléchargez-les dans un fichier .txt, .csv ou .json.
- **Lire** : collez un UUID en minuscules ou en majuscules, avec ou sans tirets, entre accolades ou sous la forme
  `urn:uuid:…`, et voyez sa version, sa variante, la date et l’heure inscrites dedans (versions 1, 6 et 7, en UTC et en
  heure locale), sa séquence d’horloge et son nœud, ou le fait qu’il s’agit de l’UUID Nil ou Max. La même valeur est
  affichée sous sept formes, chacune avec un bouton de copie : minuscules, majuscules, accolades, URN, sans tirets,
  Base64 et décimal.
- **Recherche dans un texte** : collez plusieurs lignes ou un journal, et tous les UUID écrits avec des tirets qu’il
  contient sont repérés et listés, avec leur version ; les 1 000 premiers sont listés et les autres sont comptés.
  Choisissez-en un pour le lire.
- **Guide** : un troisième onglet présente les UUID — ce qu’est un UUID, à quoi il ressemble, les versions en un coup
  d’œil, laquelle choisir et les précautions à prendre —, puis consacre une page à chaque version : ce qu’elle est et
  quand l’utiliser, comment elle est créée, les précautions à prendre, l’exemple de la norme avec chaque chiffre coloré
  selon son champ, et un schéma qui lui est propre (la probabilité qu’une version 4 se répète, la façon dont la version
  7 se trie, les versions 1 et 6 côte à côte, le hachage des versions 5 et 3, les bits de la version 8 posés sur vos
  chiffres, et la place des UUID Nil et Max dans un tri).

<p align="center"><img src="../.github/read.png" width="720" alt="L’onglet Lire avec trois lignes de journal collées : les trois UUID trouvés, marqués v7, v6 et v1, et le premier lu — version 7, Heure Unix ; variante RFC 9562 ; la date et l’heure inscrites, en UTC et en heure locale — au-dessus de ses sept formes : minuscules, majuscules, accolades, URN, sans tirets, Base64 et décimal"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="L’onglet Guide ouvert sur la version 7 : la liste des pages à gauche, regroupées en Aléatoire, Horodatage, Nom, Personnalisé et Valeurs spéciales, et, à droite, un tableau de caractéristiques — 48 bits d’heure Unix, un compteur de 12 bits et 62 bits aléatoires ; dans l’ordre de création ; RFC 9562, sections 5.7 et 6.2 — au-dessus de l’exemple de la norme, avec une ligne colorée sous chaque champ, et d’un tableau de ses champs"></p>

Chaque version est créée et lue ici en TypeScript à partir de la norme RFC 9562 ; elle est testée avec les exemples de
la norme elle-même (annexe A) et en relisant ce qui a été créé — la version, la variante et l’heure. Les nombres
aléatoires proviennent uniquement de `crypto.getRandomValues`. Le MD5 et le SHA-1 des versions 3 et 5 sont ceux de
[hash-wasm](https://github.com/Daninet/hash-wasm).

L’outil est disponible en 22 langues — anglais, coréen, japonais, chinois (simplifié et traditionnel), allemand,
espagnol (Espagne et Amérique latine), français, italien, portugais (Portugal et Brésil), néerlandais, suédois,
polonais, russe, turc, arabe, hindi, thaï, indonésien et vietnamien — et suit la langue de la page où il est placé. Pour
les autres langues, il s’affiche en anglais. Ses couleurs suivent le réglage clair ou sombre de l’appareil, ou celui de
la page lorsqu’elle le lui transmet.

Le code source de ce dépôt est sous licence MIT. L’icône en haut de la page n’est présentée qu’à titre d’illustration :
elle n’est pas couverte par la licence MIT mais par la licence CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), et n’est pas incluse dans les compilations issues de ce
dépôt.

## Essayer

Le Générateur d’UUID est en ligne sur [hobbyworker.me](https://hobbyworker.me/fr/services/uuid-generator/), dans les 22
langues.

## Prérequis

- Un navigateur récent : Chrome ou Edge 111 ou version ultérieure, Safari 16.4 ou version ultérieure, Firefox 121 ou
  version ultérieure.
- Aucun serveur n’est contacté : l’outil n’émet aucune requête en dehors du chargement de ses propres fichiers. Une
  Content Security Policy doit autoriser ces fichiers et WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`) ainsi que
  les styles que l’élément place dans son propre shadow root (`style-src 'unsafe-inline'`). Sans WebAssembly, les
  versions 5 et 3 indiquent que le hachage ne peut pas être calculé sur la page ; tout le reste fonctionne.
- La copie passe par le presse-papiers du navigateur, auquel une page n’a accès qu’en HTTPS (ou sur `localhost`).
  Ailleurs, un bouton de copie indique qu’il n’a pas pu copier, et la valeur peut être sélectionnée et copiée à la main.

## Compilation

```sh
npm install
npm run dev     # la page de démonstration sur le port 5194, avec sélecteurs de langue, de thème et de largeur
npm test        # tests unitaires (Vitest)
npm run build   # dist/uuid-generator.js, ses chunks et THIRD_PARTY_LICENSES.txt
```

La compilation et les tests ont été vérifiés avec Node.js 24.

`dist/uuid-generator.js` est un module ES qui embarque Svelte et hash-wasm et enregistre `<uuid-generator>` à son
chargement. À côté de lui se trouvent ses chunks, chargés à la demande : le guide en anglais (`uuid-generator-en-….js`)
et, pour chaque autre langue, ses textes et son guide (deux fichiers nommés `uuid-generator-ko-….js`). Gardez-les dans
un même dossier et distribuez `THIRD_PARTY_LICENSES.txt` avec eux.

## Utilisation

1. **Générer**, le premier onglet : un UUID de version 4 est déjà là à l’ouverture de l’outil. Choisissez une
   **Version** ; la ligne sous les versions indique comment cette version est créée, et le ⓘ à côté ouvre la page de la
   version dans le guide.
2. Les versions 4, 7, 1 et 6 peuvent être générées en série : **Nombre** va jusqu’à 1 000, et **Générer à nouveau** crée
   une nouvelle série. **Majuscules**, **Sans tirets** et **Encadrement** — aucun, accolades `{…}` ou URN `urn:uuid:…` —
   changent leur écriture (une URN a toujours des tirets).
3. Versions 5 et 3 : choisissez un **Espace de noms** — DNS (nom de domaine), URL, OID, X.500 DN, ou **Saisie manuelle**
   pour donner un UUID d’espace de noms — et saisissez un **Nom** ; l’UUID s’affiche au fil de la saisie. Version 8 :
   saisissez 32 chiffres hexadécimaux dans **Contenu**, et ils s’affichent avec les bits de version et de variante
   fixés. Nil et Max ont toujours la même valeur.
4. Chaque UUID a un bouton de copie. **Tout copier** les copie au format choisi à côté — **Un par ligne**,
   **Entre guillemets, séparés par des virgules**, **Tableau JSON** ou **SQL IN (…)** — et **Télécharger** les
   enregistre dans le type de fichier choisi à côté : .txt, .csv ou .json.
5. **Lire**, le deuxième onglet : collez un UUID, ou un texte qui contient des UUID. Une valeur seule peut être écrite
   en minuscules ou en majuscules, avec ou sans tirets, entre accolades ou sous la forme `urn:uuid:…` ; dans un texte,
   ce sont les UUID écrits avec des tirets qui sont repérés. S’il y en a plusieurs, ils sont listés avec leur version et
   le premier est lu ; choisissez-en un autre pour le lire.
6. Ce qui est lu : la **Version** et la **Variante**, les **Date et heure inscrites** dans les versions 1, 6 et 7 — en
   UTC et en heure locale —, la **Séquence d’horloge** et le **Nœud** des versions 1 et 6 (en précisant si le nœud a été
   généré aléatoirement ou s’il peut s’agir d’une adresse MAC), et **Autres formes** : le même UUID en minuscules,
   majuscules, accolades, URN, sans tirets, Base64 et décimal, chacune avec un bouton de copie.
7. **Guide**, le troisième onglet, liste les pages — **Qu’est-ce qu’un UUID** d’abord, puis les versions — et affiche
   celle qui est choisie. Le ⓘ de l’onglet Générer ouvre la page de la version choisie.

## Utilisation dans une page

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

L’élément n’a aucun attribut qui lui soit propre.

- La langue est celle de l’attribut `lang` de l’élément ou de son ancêtre le plus proche — en général `<html lang>` — et
  change avec lui. La langue du navigateur n’est utilisée que si aucun élément n’en déclare une. Les langues sont `en`
  `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Espagne) `es-419` (Amérique latine) `fr` `pt` (Portugal) `pt-br` (Brésil)
  `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi` ; les étiquettes telles que `zh-TW` ou `pt-BR` sont ramenées à
  la langue correspondante. En arabe, l’outil est disposé de droite à gauche, tandis que les UUID, les chiffres et le
  code restent de gauche à droite ; les graphiques du guide ne sont pas inversés.
- Le mode clair ou sombre vient de la propriété CSS `color-scheme`, qui reprend par défaut le réglage de l’appareil.
  Pour suivre le mode sombre de la page, définissez cette propriété sur l’élément :
  `uuid-generator { color-scheme: inherit; }` reprend celle de la page, ou `uuid-generator { color-scheme: dark; }` tant
  que la page est sombre. Les navigateurs sans `light-dark()` (Chrome et Edge avant la version 123, Firefox avant la
  120, Safari avant la 17.5) affichent les couleurs claires.
- L’élément occupe la largeur que lui donne son conteneur et se réorganise lorsqu’elle est étroite.
- `localStorage` conserve une seule entrée, `uuid-generator:preferences` : la version, le nombre, les majuscules,
  l’absence de tirets, l’encadrement, le format de copie, le type de fichier, le type d’espace de noms et l’onglet
  utilisé en dernier. Les UUID générés ou collés, les noms, un UUID d’espace de noms saisi et les chiffres de la version
  8 ne sont jamais conservés. À la réouverture, l’outil génère aussitôt cette version, en ce nombre (les versions 5, 3
  et 8 attendent une saisie).
- L’adresse de la page indique quel onglet est ouvert — `?tab=generate`, `?tab=read` ou `?tab=explain` — et
  `&version=v7` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) choisit une version dans l’onglet Générer ou ouvre sa
  page du guide, ce qui permet de faire un lien vers l’un comme vers l’autre. Sans `tab`, c’est l’onglet utilisé en
  dernier qui s’ouvre. L’élément écrit ces deux paramètres avec `history.replaceState` et laisse tous les autres tels
  quels. Ce qui est saisi ou collé n’est jamais placé dans l’adresse.
- Ce que fait l’utilisateur est émis sous la forme d’un événement `uuid-generator` qui remonte dans le DOM (bubbling) et
  franchit le shadow root (composed). Son `detail` contient des types et des nombres, jamais un UUID généré ou collé, un
  nom, un espace de noms saisi ou les chiffres de la version 8 :

  | `detail.type` | Émis                                                                                                                                                                                                                                                                                              | Autres champs                                                                                                                                                                                                                             |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `generate`    | lorsque des UUID sont générés par une action de l’utilisateur — choix d’une version, changement du nombre, appui sur **Générer à nouveau** ; pour les versions 5, 3 et 8, une fois que la saisie est restée inchangée pendant 1,5 seconde. Pas pour celui qui est généré à l’ouverture de l’outil | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` — nombre d’UUID générés                                                                                                                                               |
  | `copy`        | lorsqu’un UUID ou tous sont copiés                                                                                                                                                                                                                                                                | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql`, ou `one`), `count` — nombre d’UUID copiés                                                                                                                                 |
  | `download`    | lorsque les UUID sont téléchargés                                                                                                                                                                                                                                                                 | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                                                    |
  | `option`      | lorsqu’un réglage de l’onglet Générer est modifié                                                                                                                                                                                                                                                 | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` — la nouvelle valeur : `true` ou `false` pour un interrupteur, `none` `braces` `urn`, un format de copie, un type de fichier, ou `dns` `url` `oid` `x500` `custom` |
  | `read`        | lorsqu’un texte collé est lu, une fois qu’il est resté inchangé pendant 1,5 seconde                                                                                                                                                                                                               | `count` — nombre d’UUID trouvés (`0` s’il n’y en a aucun), `version` — ce qu’est le premier (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant` ou `none`)                                                                    |
  | `copy_form`   | lorsqu’une des formes d’un UUID lu est copiée                                                                                                                                                                                                                                                     | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                                                          |
  | `tab`         | lorsqu’un onglet est choisi                                                                                                                                                                                                                                                                       | `tab` (`generate` `read` `explain`)                                                                                                                                                                                                       |
  | `explain`     | lorsque la page d’une version du guide est demandée                                                                                                                                                                                                                                               | `version`                                                                                                                                                                                                                                 |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` ainsi que les types `UuidEvent` et `Language` sont exportés.

En compilant sa propre variante, on peut ajouter deux parties à l’outil. `buttonRowItem()` fournit un composant Svelte
affiché au bout de la rangée d’onglets, et `footer()` un composant affiché tout en bas ; chacun reçoit la langue
affichée (`{ language }`) et prend place dans le shadow root de l’outil, avec ses couleurs :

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

`src/app/index.ts` n’enregistre rien ; la sous-classe peut donc prendre le nom `uuid-generator`. Le code source utilise
les alias de chemin définis dans `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) ; toute variante qui le
compile a besoin des mêmes alias.

## Structure

```
src/
├── domain/         la création et la lecture des UUID bit par bit — la disposition de chaque version, les heures, le compteur de la version 7, les espaces de noms —, la recherche des UUID dans un texte, les formats de copie et les fichiers, les préférences (sans entrées-sorties)
├── data/           les nombres aléatoires et l’horloge du navigateur, MD5 et SHA-1 (hash-wasm), localStorage, le presse-papiers, les téléchargements, l’adresse et la langue de la page
├── presentation/   ce que l’interface affiche : le générateur, le lecteur, les onglets, les pages et les schémas du guide, les événements, la langue
├── ui/             l’interface (Svelte), ses textes en 22 langues (words/), le guide en 22 langues (explain/), les schémas (figures/)
└── app/            l’élément <uuid-generator> — index.ts est l’API publique et n’enregistre rien, main.ts est le point d’entrée du bundle
tests/              Vitest — les exemples de la norme, la création suivie de la relecture, la recherche des UUID dans un texte, les préférences et l’adresse, les textes, le guide et les schémas
scripts/            la vérification que chaque import pointe vers l’intérieur : ui → presentation → domain ← data
licenses/           la licence de l’icône en haut de la page (CC BY-SA 4.0)
docs/               ces README
index.html          la page de démonstration
```

Seuls `ui` et `app` importent Svelte ; `npm run check` s’en assure. Les textes de chaque langue ont les mêmes clés et
les mêmes espaces réservés que l’anglais ; le vérificateur de types et les tests s’en assurent aussi.

## Limites

- La version 2 (Sécurité DCE) est hors de la norme et n’est pas générée ; à la lecture, elle est nommée mais pas
  décomposée.
- Les versions 7, 1 et 6 prennent l’heure de l’horloge de l’appareil : une horloge qui n’est pas à l’heure donne une
  heure fausse.
- La lecture d’un UUID de version 5 ou 3 indique sa version, mais pas l’espace de noms ni le nom à partir desquels il a
  été créé ; la vérification d’un UUID par rapport à un nom n’est pas proposée.
- L’ordre des octets de la structure GUID de Microsoft n’est pas rétabli : un GUID copié à partir de ses octets dans cet
  ordre se lit comme un UUID différent.
- Dans un texte, seuls les UUID écrits avec des tirets sont repérés ; un UUID sans tirets n’est lu que s’il constitue
  toute la saisie. Un UUID écrit en Base64 ou sous forme de nombre décimal ne peut pas être collé pour être lu.
- Jusqu’à 1 000 UUID sont générés à la fois, et jusqu’à 1 000 UUID trouvés sont listés.
- Les identifiants qui ne sont pas des UUID — ULID, NanoID, KSUID, Snowflake et autres — ne sont ni générés ni lus.

## Licence

MIT — voir [LICENSE](../LICENSE). Les licences de Svelte et de hash-wasm se trouvent dans `THIRD_PARTY_LICENSES.txt`,
écrit lors de la compilation. L’icône en haut de la page : CC BY-SA 4.0 — voir
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
