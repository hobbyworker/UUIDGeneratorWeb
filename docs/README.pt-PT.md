<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícone da aplicação"></p>

<h1 align="center">Gerador de UUID para a web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pt/services/uuid-generator/">Site</a> · <a href="https://hobbyworker.me/pt/projects/uuid-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contacto</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <b>Português (Portugal)</b> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Um componente web que gera UUIDs de todas as versões da RFC 9562 — as versões 4, 7, 1, 6, 5, 3 e 8, e os UUIDs Nil
e Max — e lê os que nele são colados: que versão e que variante tem um UUID, a data e hora nele registadas e o mesmo
valor noutras formas. Cole um log ou qualquer outro texto, e todos os UUIDs que contém são encontrados. Tudo
acontece no browser: os UUIDs gerados e o texto colado nunca são enviados para lado nenhum.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="O Gerador de UUID na secção Gerar com a versão 7 escolhida e a Quantidade a 5: cinco UUIDs da versão 7 que partilham os primeiros dígitos e vão aumentando, cada um com um botão de copiar, por cima de Copiar tudo e Transferir">
  </picture>
</p>

| Versão    | Como é gerado                                                                                                                              |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 4         | 122 bits aleatórios                                                                                                                        |
| 7         | o tempo Unix em milissegundos, um contador de 12 bits e bits aleatórios — quando ordenados, ficam pela ordem em que os UUIDs foram gerados |
| 1         | o tempo em passos de 100 nanossegundos desde 1582, uma sequência de relógio e um nó                                                        |
| 6         | os mesmos campos da versão 1, dispostos de forma a que os UUIDs fiquem por ordem cronológica quando ordenados                              |
| 5         | um hash SHA-1 de um espaço de nomes e de um nome                                                                                           |
| 3         | um hash MD5 de um espaço de nomes e de um nome                                                                                             |
| 8         | 32 dígitos hexadecimais à sua escolha, apenas com os bits de versão e variante definidos                                                   |
| Nil · Max | os 128 bits todos a 0 · os 128 bits todos a 1                                                                                              |

- **Gerar** — até 1000 de cada vez. Os UUIDs da versão 7 mantêm a ordem em que foram gerados mesmo dentro do mesmo
  milissegundo: os 12 bits a seguir ao tempo são um contador que começa num valor aleatório (o primeiro método da
  secção 6.2 da norma). As versões 1 e 6 usam a hora atual, uma sequência de relógio aleatória e um nó aleatório —
  não o endereço MAC do dispositivo — com o bit multicast definido, como indica a secção 6.10. As versões 5 e 3 usam
  um espaço de nomes — DNS, URL, OID, X.500 ou um UUID à sua escolha — e um nome, e o mesmo nome dá sempre o mesmo
  UUID.
- **Formas** — minúsculas ou maiúsculas, com ou sem hífenes, sem nada à volta, entre chavetas ou como URN.
- **Copiar e transferir** — copie um UUID, ou todos, um por linha, entre aspas e separados por vírgulas, como array
  JSON ou como SQL `IN (…)`; transfira-os como ficheiro .txt, .csv ou .json.
- **Ler** — cole um UUID em maiúsculas ou minúsculas, com ou sem hífenes, entre chavetas ou como `urn:uuid:…`, e veja
  a versão, a variante, a data e hora nele registadas (versões 1, 6 e 7, em UTC e na hora local), a sequência de
  relógio e o nó, ou que se trata do UUID Nil ou do Max. O mesmo valor é mostrado em sete formas, cada uma com um
  botão de copiar: minúsculas, maiúsculas, chavetas, URN, sem hífenes, Base64 e decimal.
- **Encontrar num texto** — cole várias linhas ou um log, e todos os UUIDs escritos com hífenes que contém são
  encontrados e listados, com a versão de cada um; os primeiros 1000 são listados e os restantes são contados.
  Escolha um para o ler.
- **Guia** — uma terceira secção explica os UUIDs: o que é um UUID, como está organizado, as versões em resumo, qual
  escolher e que cuidados ter; depois, uma página para cada versão — o que é e quando a usar, como é gerada, que
  cuidados ter, o exemplo da norma com cada dígito colorido de acordo com o respetivo campo, e uma figura própria (a
  probabilidade de a versão 4 se repetir, como a versão 7 fica ordenada, as versões 1 e 6 lado a lado, o hash das
  versões 5 e 3, os bits da versão 8 escritos por cima dos seus dígitos, e onde ficam os UUIDs Nil e Max na
  ordenação).

<p align="center"><img src="../.github/read.png" width="720" alt="A secção Ler com três linhas de log coladas: os três UUIDs encontrados, assinalados como v7, v6 e v1, e o primeiro lido — versão 7, Tempo Unix; variante RFC 9562; a data e hora registadas, em UTC e na hora local — por cima das suas sete formas: minúsculas, maiúsculas, chavetas, URN, sem hífenes, Base64 e decimal"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="A secção Guia aberta na versão 7: a lista de páginas à esquerda, agrupadas em Aleatório, Tempo, Nome, Personalizado e Valores especiais, e, à direita, uma tabela de características — 48 bits de tempo Unix, um contador de 12 bits e 62 bits aleatórios; pela ordem em que foram gerados; RFC 9562, secções 5.7 e 6.2 — por cima do exemplo da norma com uma linha colorida sob cada campo e uma tabela dos respetivos campos"></p>

Todas as versões são geradas e lidas aqui em TypeScript a partir da RFC 9562, e são testadas com os exemplos da
própria norma (Apêndice A) e voltando a ler o que foi gerado — a versão, a variante e o tempo. Os números aleatórios
vêm apenas de `crypto.getRandomValues`. O MD5 e o SHA-1 das versões 3 e 5 são os do
[hash-wasm](https://github.com/Daninet/hash-wasm).

A ferramenta está disponível em 22 idiomas — inglês, coreano, japonês, chinês (simplificado e tradicional), alemão,
espanhol (de Espanha e da América Latina), francês, italiano, português (de Portugal e do Brasil), neerlandês, sueco,
polaco, russo, turco, árabe, hindi, tailandês, indonésio e vietnamita — e segue o idioma da página em que está
inserida. Nos outros idiomas, aparece em inglês. As cores seguem a definição de modo claro ou escuro do dispositivo,
ou a da própria página, quando esta a transmite.

O código-fonte deste repositório está sob a licença MIT. O ícone no topo é mostrado apenas como referência: não está
abrangido pela licença MIT, mas pela CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e
as compilações deste repositório não o incluem.

## Experimentar

O Gerador de UUID funciona em [hobbyworker.me](https://hobbyworker.me/pt/services/uuid-generator/), em todos os 22
idiomas.

## Requisitos

- Um browser atual: Chrome ou Edge 111 ou posterior, Safari 16.4 ou posterior, Firefox 121 ou posterior.
- Não é contactado nenhum endereço: a ferramenta não faz pedidos além do carregamento dos seus próprios ficheiros.
  Uma Content Security Policy tem de permitir esses ficheiros e o WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`)
  e os estilos que o elemento coloca na sua própria shadow root (`style-src 'unsafe-inline'`). Sem WebAssembly, as
  versões 5 e 3 indicam que não é possível calcular o hash na página; tudo o resto funciona.
- A cópia usa a área de transferência do browser, à qual uma página só tem acesso por HTTPS (ou em `localhost`). Nos
  outros casos, um botão de copiar indica que não foi possível copiar, e o valor pode ser selecionado e copiado
  manualmente.

## Compilação

```sh
npm install
npm run dev     # a página de demonstração na porta 5194, com seletores de idioma, tema e largura
npm test        # testes unitários (Vitest)
npm run build   # dist/uuid-generator.js, os respetivos chunks e THIRD_PARTY_LICENSES.txt
```

A compilação e os testes foram verificados com o Node.js 24.

`dist/uuid-generator.js` é um módulo ES que inclui o Svelte e o hash-wasm e regista `<uuid-generator>` ao ser
carregado. Ao lado dele ficam os respetivos chunks, carregados quando são necessários: o guia em inglês
(`uuid-generator-en-….js`) e, para cada um dos outros idiomas, os seus textos e o seu guia (dois ficheiros com o nome
`uuid-generator-ko-….js`). Mantenha-os na mesma pasta e distribua o `THIRD_PARTY_LICENSES.txt` juntamente com eles.

## Como utilizar

1. **Gerar**, a primeira secção: quando a ferramenta abre, já lá está um UUID da versão 4. Escolha uma **Versão**; a
   linha por baixo das versões indica como essa versão é gerada, e o ⓘ ao lado abre a página da versão no guia.
2. As versões 4, 7, 1 e 6 podem ser geradas em lote: **Quantidade** aceita até 1000, e **Gerar novamente** gera um
   novo conjunto. **Maiúsculas**, **Sem hífenes** e **Envolver** — sem nada, entre chavetas `{…}` ou como URN
   `urn:uuid:…` — mudam a forma como são escritos (o formato URN tem sempre hífenes).
3. Versões 5 e 3: escolha um **Espaço de nomes** — DNS (nome de domínio), URL, OID, X.500 DN, ou **Introduzir outro**
   para indicar um UUID de espaço de nomes — e escreva um **Nome**; o UUID aparece à medida que escreve. Versão 8:
   escreva 32 dígitos hexadecimais em **Conteúdo**, e estes aparecem com os bits de versão e variante definidos. Nil
   e Max são sempre o mesmo valor.
4. Cada UUID tem um botão de copiar. **Copiar tudo** copia-os a todos na forma escolhida ao lado — **Um por linha**,
   **Entre aspas, separados por vírgulas**, **Array JSON** ou **SQL IN (…)** — e **Transferir** guarda-os no tipo de
   ficheiro escolhido ao lado: .txt, .csv ou .json.
5. **Ler**, a segunda secção: cole um UUID, ou um texto com UUIDs. Um valor isolado pode estar escrito em maiúsculas
   ou minúsculas, com ou sem hífenes, entre chavetas ou como `urn:uuid:…`; dentro de um texto, são encontrados os
   UUIDs escritos com hífenes. Quando há vários, são listados com as respetivas versões e o primeiro é lido; escolha
   outro para o ler.
6. O que é lido: a **Versão** e a **Variante**, a **Data e hora registadas** nas versões 1, 6 e 7 — em UTC e na hora
   local —, a **Sequência de relógio** e o **Nó** das versões 1 e 6 (com a indicação de se o nó foi gerado
   aleatoriamente ou se pode ser um endereço MAC), e **Outras formas**: o mesmo UUID em minúsculas, maiúsculas,
   chavetas, URN, sem hífenes, Base64 e decimal, cada uma com um botão de copiar.
7. **Guia**, a terceira secção, lista as páginas — **O que é um UUID** em primeiro lugar, depois as versões — e
   mostra a que for escolhida. O ⓘ na secção Gerar abre a página da versão escolhida.

## Como utilizar numa página

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

O elemento não tem atributos próprios.

- O idioma é o do `lang` do elemento ou do ascendente mais próximo — normalmente `<html lang>` — e muda com ele. Só
  quando nenhum elemento declara um idioma é que se usa o do browser. Os idiomas são `en` `ko` `ja` `zh-hans`
  `zh-hant` `id` `es` (Espanha) `es-419` (América Latina) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl`
  `ru` `th` `ar` `nl` `sv` `tr` `hi`; etiquetas como `zh-TW` ou `pt-BR` são convertidas para o idioma
  correspondente. Em árabe, a ferramenta é disposta da direita para a esquerda, e os UUIDs, os dígitos e o código
  mantêm-se da esquerda para a direita; os gráficos do guia não são espelhados.
- O modo claro ou escuro vem do `color-scheme` do CSS; por predefinição, é o do dispositivo. Para seguir o modo
  escuro da página, atribua ao elemento um `color-scheme`: `uuid-generator { color-scheme: inherit; }` herda o da
  página, ou use `uuid-generator { color-scheme: dark; }` enquanto a página estiver escura. Os browsers sem
  `light-dark()` (Chrome e Edge antes da versão 123, Firefox antes da 120, Safari antes da 17.5) mostram as cores
  claras.
- O elemento ocupa toda a largura que o contentor lhe dá e reorganiza-se quando esta é estreita.
- O `localStorage` guarda um único item, `uuid-generator:preferences`: a versão, a quantidade, as maiúsculas, a opção
  sem hífenes, o envolvimento, a forma de cópia, o tipo de ficheiro, o tipo de espaço de nomes e a secção usada por
  último. Os UUIDs gerados ou colados, os nomes, um UUID de espaço de nomes escrito e os dígitos da versão 8 nunca são
  guardados. Quando a ferramenta volta a abrir, gera de imediato essa versão, nessa quantidade (as versões 5, 3 e 8
  esperam pelo que for escrito).
- O endereço da página indica a secção que está aberta — `?tab=generate`, `?tab=read` ou `?tab=explain` — e
  `&version=v7` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) escolhe uma versão na secção Gerar, ou abre a
  respetiva página do guia, pelo que é possível criar uma ligação para ambas. Sem `tab`, abre-se a secção usada por
  último. O elemento escreve os dois parâmetros com `history.replaceState` e deixa todos os outros como estão. O que é
  escrito ou colado nunca é posto no endereço.
- O que o utilizador faz é emitido como um evento `uuid-generator`, composed e com bubbling. O respetivo `detail`
  contém tipos e números, nunca um UUID gerado ou colado, um nome, um espaço de nomes escrito ou os dígitos da
  versão 8:

  | `detail.type` | Enviado                                                                                                                                                                                                                                                               | Outros campos                                                                                                                                                                                                                      |
  | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `generate`    | quando são gerados UUIDs por ação do utilizador — uma versão escolhida, a quantidade alterada, um clique em **Gerar novamente**; para as versões 5, 3 e 8, depois de o que foi escrito se manter igual durante 1,5 s. Não para o UUID gerado quando a ferramenta abre | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` — UUIDs gerados                                                                                                                                                |
  | `copy`        | quando um UUID ou todos são copiados                                                                                                                                                                                                                                  | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql`, ou `one`), `count` — UUIDs copiados                                                                                                                                |
  | `download`    | quando os UUIDs são transferidos                                                                                                                                                                                                                                      | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                                             |
  | `option`      | quando uma definição da secção Gerar é alterada                                                                                                                                                                                                                       | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` — o novo valor: `true` ou `false` para um interruptor, `none` `braces` `urn`, uma forma de cópia, um tipo de ficheiro, ou `dns` `url` `oid` `x500` `custom` |
  | `read`        | quando um texto colado é lido, depois de este se manter igual durante 1,5 s                                                                                                                                                                                           | `count` — UUIDs encontrados (`0` quando não há nenhum), `version` — o que é o primeiro (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant` ou `none`)                                                                  |
  | `copy_form`   | quando uma das formas de um UUID lido é copiada                                                                                                                                                                                                                       | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                                                   |
  | `tab`         | quando é escolhida uma secção                                                                                                                                                                                                                                         | `tab` (`generate` `read` `explain`)                                                                                                                                                                                                |
  | `explain`     | quando é pedida a página de uma versão no guia                                                                                                                                                                                                                        | `version`                                                                                                                                                                                                                          |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` e os tipos `UuidEvent` e `Language` são exportados.

Quem fizer a sua própria compilação pode acrescentar duas partes à ferramenta. `buttonRowItem()` devolve um
componente Svelte desenhado no fim da linha das secções, e `footer()` devolve um desenhado no fundo; cada um recebe o
idioma que está a ser mostrado (`{ language }`) e fica dentro da shadow root da ferramenta, com as cores desta:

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

`src/app/index.ts` não regista nada, pelo que a subclasse pode ficar com o nome `uuid-generator`. O código-fonte está
escrito com os aliases de caminho definidos em `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); quem o
compilar tem de definir os mesmos.

## Estrutura

```
src/
├── domain/         a geração e a leitura de UUIDs bit a bit — a disposição de cada versão, os tempos, o contador da versão 7, os espaços de nomes —, a procura de UUIDs num texto, as formas de cópia e os ficheiros, as preferências (sem entrada nem saída)
├── data/           os números aleatórios e o relógio do browser, MD5 e SHA-1 (hash-wasm), o localStorage, a área de transferência, as transferências, o endereço e o idioma da página
├── presentation/   o que a interface desenha: o gerador, o leitor, as secções, as páginas e as figuras do guia, os eventos, o idioma
├── ui/             a interface (Svelte), os seus textos em 22 idiomas (words/), o guia em 22 idiomas (explain/), as figuras (figures/)
└── app/            o elemento <uuid-generator> — index.ts é a API pública e não regista nada, main.ts é o ponto de entrada do bundle
tests/              Vitest — os exemplos da norma, gerar e voltar a ler, a procura de UUIDs num texto, as preferências e o endereço, os textos, o guia e as figuras
scripts/            a verificação de que todos os imports apontam para dentro: ui → presentation → domain ← data
licenses/           a licença do ícone no topo (CC BY-SA 4.0)
docs/               estes READMEs
index.html          a página de demonstração
```

Só `ui` e `app` importam o Svelte; `npm run check` garante-o. Os textos de cada idioma têm as mesmas chaves e os
mesmos marcadores de posição que o inglês; o verificador de tipos e os testes também o garantem.

## Limitações

- A versão 2 (DCE Security) está fora da norma e não é gerada; quando lida, é identificada, mas não é decomposta.
- As versões 7, 1 e 6 obtêm a hora do relógio do dispositivo: um relógio errado dá uma hora errada.
- Ler um UUID da versão 5 ou 3 indica a sua versão, não o espaço de nomes e o nome a partir dos quais foi gerado; não
  é possível verificar um UUID em relação a um nome.
- A ordem dos bytes da estrutura GUID da Microsoft não é revertida: um GUID copiado dos seus bytes nessa ordem é lido
  como um UUID diferente.
- Dentro de um texto, só são encontrados os UUIDs escritos com hífenes; um UUID sem hífenes só é lido quando é toda a
  entrada. Um UUID escrito em Base64 ou como número decimal não pode ser colado para ser lido.
- São gerados até 1000 UUIDs de cada vez, e são listados até 1000 UUIDs encontrados.
- Os IDs que não são UUIDs — ULID, NanoID, KSUID, Snowflake e afins — não são gerados nem lidos.

## Licença

MIT — consulte [LICENSE](../LICENSE). As licenças do Svelte e do hash-wasm estão em `THIRD_PARTY_LICENSES.txt`,
gerado pela compilação. O ícone no topo: CC BY-SA 4.0 — consulte
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
