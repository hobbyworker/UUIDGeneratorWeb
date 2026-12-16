<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícono de la app"></p>

<h1 align="center">Generador de UUID para la web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/es-419/services/uuid-generator/">Sitio web</a> · <a href="https://hobbyworker.me/es-419/projects/uuid-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contacto</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <b>Español (Latinoamérica)</b> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un componente web que genera UUID de todas las versiones del estándar RFC 9562 —las versiones 4, 7, 1, 6, 5, 3 y 8, y
los UUID Nil y Max— y lee los que se pegan en él: qué versión y qué variante es un UUID, la fecha y hora registradas en
él y el mismo valor en otras formas. Pega un log o cualquier otro texto y se encuentran todos los UUID que contiene.
Todo ocurre en el navegador: los UUID generados y el texto pegado no se envían nunca a ningún lugar.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Generador de UUID en la pestaña Generar con la versión 7 seleccionada y Cantidad en 5: cinco UUID de versión 7 que comparten los primeros dígitos y van en orden creciente, cada uno con un botón de copiar, arriba de Copiar todo y Descargar">
  </picture>
</p>

| Versión   | Cómo se genera                                                                                                     |
| --------- | ------------------------------------------------------------------------------------------------------------------ |
| 4         | 122 bits aleatorios                                                                                                |
| 7         | el tiempo Unix en milisegundos, un contador de 12 bits y bits aleatorios; se ordenan en el orden en que se generan |
| 1         | el tiempo en pasos de 100 nanosegundos desde 1582, una secuencia de reloj y un nodo                                |
| 6         | los mismos campos que la versión 1, dispuestos para que los UUID se ordenen cronológicamente                       |
| 5         | un hash SHA-1 de un espacio de nombres y un nombre                                                                 |
| 3         | un hash MD5 de un espacio de nombres y un nombre                                                                   |
| 8         | 32 dígitos hexadecimales tuyos, con solo los bits de versión y variante establecidos                               |
| Nil · Max | los 128 bits en 0 · los 128 bits en 1                                                                              |

- **Generar**: hasta 1,000 a la vez. Los UUID de la versión 7 mantienen el orden en que se generaron incluso dentro de
  un mismo milisegundo: los 12 bits que siguen al tiempo son un contador que empieza en un valor aleatorio (el primer
  método de la sección 6.2 del estándar). Las versiones 1 y 6 toman la hora actual, una secuencia de reloj aleatoria y
  un nodo aleatorio —no la dirección MAC del dispositivo— con el bit multicast en 1, como indica la sección 6.10. Las
  versiones 5 y 3 toman un espacio de nombres —DNS, URL, OID, X.500 o un UUID propio— y un nombre, y el mismo nombre
  siempre da el mismo UUID.
- **Formas**: minúsculas o mayúsculas, con o sin guiones, sin envolver, entre llaves o como URN.
- **Copiar y descargar**: copia un UUID o todos, uno por línea, entre comillas y separados por comas, como arreglo JSON
  o como SQL `IN (…)`; descárgalos como archivo .txt, .csv o .json.
- **Leer**: pega un UUID en mayúsculas o minúsculas, con o sin guiones, entre llaves o como `urn:uuid:…`, y verás su
  versión, su variante, la fecha y hora registradas en él (versiones 1, 6 y 7, en UTC y en hora local), su secuencia de
  reloj y su nodo, o que es el UUID Nil o el Max. El mismo valor se muestra en siete formas, cada una con un botón de
  copiar: minúsculas, mayúsculas, llaves, URN, sin guiones, Base64 y decimal.
- **Buscar en un texto**: pega varias líneas o un log y se encuentran y se listan todos los UUID escritos con guiones
  que contiene, con su versión; se listan los primeros 1,000 y el resto se cuenta. Selecciona uno para leerlo.
- **Guía**: una tercera pestaña explica los UUID: qué es un UUID, cómo es, las versiones de un vistazo, cuál elegir y
  qué precauciones tomar. Después viene una página para cada versión, con qué es y cuándo usarla, cómo se genera, qué
  precauciones tomar, el ejemplo del estándar con cada dígito coloreado según su campo y un dibujo propio (la
  probabilidad de que la versión 4 se repita, cómo se ordena la versión 7, las versiones 1 y 6 una al lado de la otra,
  el hash de las versiones 5 y 3, los bits de la versión 8 colocados sobre tus dígitos y dónde quedan los UUID Nil y Max
  al ordenar).

<p align="center"><img src="../.github/read.png" width="720" alt="La pestaña Leer con tres líneas de log pegadas: los tres UUID encontrados, marcados v7, v6 y v1, y el primero leído (versión 7, Tiempo Unix; variante RFC 9562; la fecha y hora registradas, en UTC y en hora local) arriba de sus siete formas: minúsculas, mayúsculas, llaves, URN, sin guiones, Base64 y decimal"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="La pestaña Guía abierta en la versión 7: a la izquierda, la lista de páginas, agrupadas en Aleatorio, Tiempo, Nombre, Personalizado y Valores especiales, y, a la derecha, una tabla de datos (48 bits de tiempo Unix, un contador de 12 bits y 62 bits aleatorios; en el orden de generación; RFC 9562, secciones 5.7 y 6.2) arriba del ejemplo del estándar, con una línea de color debajo de cada campo, y de una tabla de sus campos"></p>

Todas las versiones se generan y se leen aquí en TypeScript a partir del RFC 9562, y se verifican con los ejemplos del
propio estándar (apéndice A) y volviendo a leer lo generado: la versión, la variante y el tiempo. Los números aleatorios
provienen solo de `crypto.getRandomValues`. El MD5 y el SHA-1 de las versiones 3 y 5 son los de
[hash-wasm](https://github.com/Daninet/hash-wasm).

La herramienta está disponible en 22 idiomas —inglés, coreano, japonés, chino (simplificado y tradicional), alemán,
español (España y Latinoamérica), francés, italiano, portugués (Portugal y Brasil), neerlandés, sueco, polaco, ruso,
turco, árabe, hindi, tailandés, indonesio y vietnamita— y sigue el idioma de la página en la que está. En los demás
idiomas se muestra en inglés. Sus colores siguen la configuración de modo claro u oscuro del dispositivo, o la de la
propia página cuando esta se la pasa.

El código fuente de este repositorio tiene licencia MIT. El icono de arriba se muestra solo como referencia: no está
cubierto por la licencia MIT, sino por CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), y las
compilaciones de este repositorio no lo incluyen.

## Pruébalo

El Generador de UUID funciona en [hobbyworker.me](https://hobbyworker.me/es-419/services/uuid-generator/), en los 22
idiomas.

## Requisitos

- Un navegador actual: Chrome o Edge 111 o posterior, Safari 16.4 o posterior, Firefox 121 o posterior.
- No se conecta a ningún lugar: la herramienta no hace ninguna solicitud aparte de cargar sus propios archivos. Una
  Content Security Policy tiene que permitir esos archivos y WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`) y los
  estilos que el elemento pone en su propio shadow root (`style-src 'unsafe-inline'`). Sin WebAssembly, las versiones 5
  y 3 indican que el hash no se puede calcular en la página; todo lo demás funciona.
- Para copiar se usa el portapapeles del navegador, al que una página solo tiene acceso por HTTPS (o en `localhost`). En
  otros casos, el botón de copiar indica que no pudo copiar, y el valor se puede seleccionar y copiar manualmente.

## Compilación

```sh
npm install
npm run dev     # la página de demostración en el puerto 5194, con selectores de idioma, tema y ancho
npm test        # pruebas unitarias (Vitest)
npm run build   # dist/uuid-generator.js, sus fragmentos y THIRD_PARTY_LICENSES.txt
```

La compilación y las pruebas se verificaron con Node.js 24.

`dist/uuid-generator.js` es un módulo ES que incluye Svelte y hash-wasm y registra `<uuid-generator>` al cargarse. Junto
a él están sus fragmentos (chunks), que se cargan cuando hacen falta: la guía en inglés (`uuid-generator-en-….js`) y,
para cada uno de los demás idiomas, sus textos y su guía (dos archivos llamados `uuid-generator-ko-….js`). Mantenlos en
una misma carpeta y distribuye `THIRD_PARTY_LICENSES.txt` con ellos.

## Uso

1. **Generar**, la primera pestaña: al abrir la herramienta ya hay un UUID de versión 4. Selecciona una **Versión**; la
   línea que está debajo de las versiones explica cómo se genera esa versión, y la ⓘ que está a su lado abre la página
   de la versión en la guía.
2. Las versiones 4, 7, 1 y 6 se pueden generar en lote: **Cantidad** admite hasta 1,000, y **Generar de nuevo** genera
   un lote nuevo. **Mayúsculas**, **Sin guiones** y **Envolver** —nada, llaves `{…}` o un URN `urn:uuid:…`— cambian cómo
   se escriben (un URN siempre lleva guiones).
3. Versiones 5 y 3: selecciona un **Espacio de nombres** —DNS (nombre de dominio), URL, OID, X.500 DN o
   **Ingresar otro** para indicar un UUID de espacio de nombres— y escribe un **Nombre**; el UUID aparece a medida que
   escribes. Versión 8: escribe 32 dígitos hexadecimales en **Contenido** y aparecen con los bits de versión y variante
   establecidos. Nil y Max son siempre el mismo valor.
4. Cada UUID tiene un botón de copiar. **Copiar todo** los copia en la forma seleccionada a su lado (**Uno por línea**,
   **Entre comillas, separados por comas**, **Arreglo JSON** o **SQL IN (…)**), y **Descargar** los guarda en el tipo de
   archivo seleccionado a su lado: .txt, .csv o .json.
5. **Leer**, la segunda pestaña: pega un UUID o un texto que contenga UUID. Un valor suelto puede estar en mayúsculas o
   minúsculas, con o sin guiones, entre llaves o como `urn:uuid:…`; dentro de un texto se encuentran los UUID escritos
   con guiones. Cuando hay varios, se listan con sus versiones y se lee el primero; selecciona otro para leerlo.
6. Lo que se lee: la **Versión** y la **Variante**, la **Fecha y hora registradas** en las versiones 1, 6 y 7 —en UTC y
   en hora local—, la **Secuencia de reloj** y el **Nodo** de las versiones 1 y 6 (indicando si el nodo se generó al
   azar o puede ser una dirección MAC) y **Otras formas**: el mismo UUID en minúsculas, mayúsculas, llaves, URN, sin
   guiones, Base64 y decimal, cada una con un botón de copiar.
7. **Guía**, la tercera pestaña, enumera las páginas —primero **Qué es un UUID** y después las versiones— y muestra la
   seleccionada. La ⓘ de la pestaña Generar abre la página de la versión seleccionada.

## Uso en una página

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

El elemento no tiene atributos propios.

- El idioma es el `lang` del elemento o el del ancestro más cercano —normalmente `<html lang>`— y cambia con él. Solo
  cuando ningún elemento declara un idioma se usa el del navegador. Los idiomas son `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (España) `es-419` (Latinoamérica) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl` `ru` `th` `ar`
  `nl` `sv` `tr` `hi`; las etiquetas como `zh-TW` o `pt-BR` se asignan al que corresponde. En árabe, la herramienta se
  dispone de derecha a izquierda, y los UUID, los dígitos y el código se mantienen de izquierda a derecha; los gráficos
  de la guía no se invierten.
- El modo claro u oscuro viene del `color-scheme` de CSS, que de forma predeterminada es la configuración del
  dispositivo. Para que siga el modo oscuro de la página, asígnale uno al elemento:
  `uuid-generator { color-scheme: inherit; }` toma el de la página, o bien `uuid-generator { color-scheme: dark; }`
  mientras la página esté en modo oscuro. Los navegadores sin `light-dark()` (Chrome y Edge anteriores a la versión 123,
  Firefox anterior a la 120, Safari anterior a la 17.5) muestran los colores claros.
- El elemento ocupa el ancho que le da su contenedor y se reorganiza cuando este es angosto.
- `localStorage` guarda una sola entrada, `uuid-generator:preferences`: la versión, la cantidad, las opciones de
  mayúsculas y sin guiones, el envoltorio, la forma de copiar, el tipo de archivo, el tipo de espacio de nombres y la
  última pestaña usada. Los UUID generados o pegados, los nombres, un UUID de espacio de nombres ingresado y los dígitos
  de la versión 8 no se guardan nunca. Cuando la herramienta se vuelve a abrir, genera de inmediato esa versión, en esa
  cantidad (las versiones 5, 3 y 8 esperan a que se escriba algo).
- La dirección de la página indica qué pestaña está abierta (`?tab=generate`, `?tab=read` o `?tab=explain`), y
  `&version=v7` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) selecciona una versión en la pestaña Generar o abre su
  página de la guía, de modo que se puede enlazar a ambas. Sin `tab`, se abre la última pestaña usada. El elemento
  escribe los dos parámetros con `history.replaceState` y deja los demás como están. Lo que se escribe o se pega no se
  pone nunca en la dirección.
- Lo que hace el usuario se emite como un evento `uuid-generator` que burbujea y es composed. Su `detail` contiene tipos
  y números, nunca un UUID generado o pegado, un nombre, un espacio de nombres ingresado ni los dígitos de la versión 8:

  | `detail.type` | Se envía                                                                                                                                                                                                                                                                         | Otros campos                                                                                                                                                                                                                        |
  | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `generate`    | cuando se generan UUID por acción del usuario: al seleccionar una versión, al cambiar la cantidad o al hacer clic en **Generar de nuevo**; en las versiones 5, 3 y 8, cuando lo escrito lleva 1.5 segundos sin cambiar. No se envía por el que se genera al abrir la herramienta | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` (número de UUID generados)                                                                                                                                      |
  | `copy`        | cuando se copia un UUID o todos                                                                                                                                                                                                                                                  | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql`, o `one`), `count` (número de UUID copiados)                                                                                                                         |
  | `download`    | cuando se descargan los UUID                                                                                                                                                                                                                                                     | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                                              |
  | `option`      | cuando se cambia una opción de la pestaña Generar                                                                                                                                                                                                                                | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` (el nuevo valor: `true` o `false` si es un interruptor, `none` `braces` `urn`, una forma de copiar, un tipo de archivo, o `dns` `url` `oid` `x500` `custom`) |
  | `read`        | cuando se lee un texto pegado, una vez que lleva 1.5 segundos sin cambiar                                                                                                                                                                                                        | `count` (número de UUID encontrados, `0` si no hay ninguno), `version` (qué es el primero: `v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant` o `none`)                                                                 |
  | `copy_form`   | cuando se copia una de las formas de un UUID leído                                                                                                                                                                                                                               | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                                                    |
  | `tab`         | cuando se selecciona una pestaña                                                                                                                                                                                                                                                 | `tab` (`generate` `read` `explain`)                                                                                                                                                                                                 |
  | `explain`     | cuando se solicita la página de una versión en la guía                                                                                                                                                                                                                           | `version`                                                                                                                                                                                                                           |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` y los tipos `UuidEvent` y `Language` se exportan.

Una compilación propia puede agregar dos partes a la herramienta. `buttonRowItem()` devuelve un componente de Svelte que
se dibuja al final de la fila de pestañas, y `footer()`, uno que se dibuja en la parte inferior; cada uno recibe el
idioma que se está mostrando (`{ language }`) y queda dentro del shadow root de la herramienta, con sus colores:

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

`src/app/index.ts` no registra nada, así que la subclase puede quedarse con el nombre `uuid-generator`. El código fuente
está escrito con los alias de ruta definidos en `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); para
compilarlo se necesitan los mismos.

## Estructura

```
src/
├── domain/         la generación y la lectura de UUID bit a bit (la estructura de cada versión, los tiempos, el contador de la versión 7, los espacios de nombres), la búsqueda de UUID en un texto, las formas de copiar y los archivos, las preferencias (sin entrada ni salida)
├── data/           los números aleatorios y el reloj del navegador, MD5 y SHA-1 (hash-wasm), localStorage, el portapapeles, las descargas, la dirección y el idioma de la página
├── presentation/   lo que dibuja la interfaz: el generador, el lector, las pestañas, las páginas y los dibujos de la guía, los eventos, el idioma
├── ui/             la interfaz (Svelte), sus textos en 22 idiomas (words/), la guía en 22 idiomas (explain/), los dibujos (figures/)
└── app/            el elemento <uuid-generator>: index.ts es la API pública y no registra nada, main.ts es el punto de entrada del bundle
tests/              Vitest: los ejemplos del estándar, generar y volver a leer, la búsqueda de UUID en un texto, las preferencias y la dirección, los textos, la guía y los dibujos
scripts/            la verificación de que todos los import apuntan hacia adentro: ui → presentation → domain ← data
licenses/           la licencia del icono de arriba (CC BY-SA 4.0)
docs/               estos README
index.html          la página de demostración
```

Solo `ui` y `app` importan Svelte; `npm run check` se asegura de ello. Los textos de cada idioma tienen las mismas
claves y los mismos marcadores de posición que los del inglés; el verificador de tipos y las pruebas se aseguran también
de eso.

## Limitaciones

- La versión 2 (Seguridad DCE) queda fuera del estándar y no se genera; al leerla, se nombra, pero no se desglosa.
- Las versiones 7, 1 y 6 toman la hora del reloj del dispositivo: un reloj que está mal da una hora equivocada.
- Al leer un UUID de versión 5 o 3 se sabe su versión, pero no el espacio de nombres ni el nombre con los que se generó;
  no se ofrece verificar un UUID contra un nombre.
- El orden de bytes de la estructura GUID de Microsoft no se revierte: un GUID copiado de sus bytes en ese orden se lee
  como un UUID distinto.
- Dentro de un texto solo se encuentran los UUID escritos con guiones; uno sin guiones solo se lee cuando es toda la
  entrada. Un UUID escrito en Base64 o como número decimal no se puede pegar para leerlo.
- Se generan hasta 1,000 UUID a la vez, y se listan hasta 1,000 de los encontrados.
- Los ID que no son UUID —ULID, NanoID, KSUID, Snowflake y similares— no se generan ni se leen.

## Licencia

MIT (véase [LICENSE](../LICENSE)). Las licencias de Svelte y hash-wasm están en `THIRD_PARTY_LICENSES.txt`, que genera
la compilación. El icono de arriba: CC BY-SA 4.0 — consulta [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
