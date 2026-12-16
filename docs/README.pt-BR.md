<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícone do app"></p>

<h1 align="center">Gerador de UUID para a web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pt-br/services/uuid-generator/">Site</a> · <a href="https://hobbyworker.me/pt-br/projects/uuid-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contato</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <b>Português (Brasil)</b> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Um componente web que gera UUIDs de todas as versões do RFC 9562 — as versões 4, 7, 1, 6, 5, 3 e 8, e os UUIDs Nil
e Max — e lê os que são colados nele: qual é a versão e a variante de um UUID, a data e hora registradas nele e o
mesmo valor em outras formas. Cole um log ou qualquer outro texto, e todos os UUIDs que estiverem nele são
encontrados. Tudo acontece no navegador: os UUIDs gerados e o texto colado nunca são enviados a lugar nenhum.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="O Gerador de UUID na aba Gerar com a versão 7 escolhida e Quantidade em 5: cinco UUIDs da versão 7 que compartilham os primeiros dígitos e vão aumentando, cada um com um botão de copiar, acima de Copiar tudo e Baixar">
  </picture>
</p>

| Versão    | Como é gerado                                                                                                                            |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 4         | 122 bits aleatórios                                                                                                                      |
| 7         | o tempo Unix em milissegundos, um contador de 12 bits e bits aleatórios — quando ordenados, ficam na ordem em que os UUIDs foram gerados |
| 1         | o tempo em passos de 100 nanossegundos desde 1582, uma sequência de relógio e um nó                                                      |
| 6         | os mesmos campos da versão 1, organizados para que os UUIDs fiquem em ordem cronológica quando ordenados                                 |
| 5         | um hash SHA-1 de um namespace e um nome                                                                                                  |
| 3         | um hash MD5 de um namespace e um nome                                                                                                    |
| 8         | 32 dígitos hexadecimais seus, só com os bits de versão e variante definidos                                                              |
| Nil · Max | todos os 128 bits em 0 · todos os 128 bits em 1                                                                                          |

- **Gerar** — até 1.000 por vez. Os UUIDs da versão 7 mantêm a ordem em que foram gerados mesmo dentro de um único
  milissegundo: os 12 bits depois do tempo são um contador que começa em um valor aleatório (o primeiro método da
  seção 6.2 do padrão). As versões 1 e 6 usam a hora atual, uma sequência de relógio aleatória e um nó aleatório —
  não o endereço MAC do dispositivo — com o bit multicast definido, como diz a seção 6.10. As versões 5 e 3 usam um
  namespace — DNS, URL, OID, X.500 ou um UUID seu — e um nome, e o mesmo nome sempre gera o mesmo UUID.
- **Formas** — minúsculas ou maiúsculas, com ou sem hifens, sem nada em volta, entre chaves ou como URN.
- **Copiar e baixar** — copie um UUID, ou todos eles, um por linha, entre aspas e separados por vírgula, como array
  JSON ou como SQL `IN (…)`; baixe-os como arquivo .txt, .csv ou .json.
- **Ler** — cole um UUID em maiúsculas ou minúsculas, com ou sem hifens, entre chaves ou como `urn:uuid:…`, e veja a
  versão, a variante, a data e hora registradas nele (versões 1, 6 e 7, em UTC e na hora local), a sequência de
  relógio e o nó, ou que se trata do UUID Nil ou do Max. O mesmo valor é mostrado em sete formas, cada uma com um
  botão de copiar: minúsculas, maiúsculas, chaves, URN, sem hifens, Base64 e decimal.
- **Encontrar em um texto** — cole várias linhas ou um log, e todos os UUIDs escritos com hifens que estiverem nele
  são encontrados e listados, com a versão de cada um; os primeiros 1.000 são listados e os demais são contados.
  Escolha um para lê-lo.
- **Guia** — uma terceira aba explica os UUIDs: o que é um UUID, como ele é organizado, as versões em resumo, qual
  escolher e quais cuidados tomar; depois, uma página para cada versão — o que é e quando usar, como é gerada, quais
  cuidados tomar, o exemplo do padrão com cada dígito colorido de acordo com o seu campo, e uma figura própria (a
  probabilidade de a versão 4 se repetir, como a versão 7 fica ordenada, as versões 1 e 6 lado a lado, o hash das
  versões 5 e 3, os bits da versão 8 gravados sobre os seus dígitos, e onde os UUIDs Nil e Max ficam na ordenação).

<p align="center"><img src="../.github/read.png" width="720" alt="A aba Ler com três linhas de log coladas: os três UUIDs encontrados, marcados como v7, v6 e v1, e o primeiro lido — versão 7, Tempo Unix; variante RFC 9562; a data e hora registradas, em UTC e na hora local — acima das suas sete formas: minúsculas, maiúsculas, chaves, URN, sem hifens, Base64 e decimal"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="A aba Guia aberta na versão 7: a lista de páginas à esquerda, agrupadas em Aleatório, Tempo, Nome, Personalizado e Valores especiais, e, à direita, uma tabela de características — 48 bits de tempo Unix, um contador de 12 bits e 62 bits aleatórios; na ordem em que foram gerados; RFC 9562, seções 5.7 e 6.2 — acima do exemplo do padrão com uma linha colorida sob cada campo e uma tabela dos seus campos"></p>

Todas as versões são geradas e lidas aqui em TypeScript a partir do RFC 9562, e são testadas com os exemplos do
próprio padrão (Apêndice A) e lendo de volta o que foi gerado — a versão, a variante e o tempo. Os números aleatórios
vêm só de `crypto.getRandomValues`. O MD5 e o SHA-1 das versões 3 e 5 são os do
[hash-wasm](https://github.com/Daninet/hash-wasm).

A ferramenta está disponível em 22 idiomas — inglês, coreano, japonês, chinês (simplificado e tradicional), alemão,
espanhol (da Espanha e da América Latina), francês, italiano, português (de Portugal e do Brasil), holandês, sueco,
polonês, russo, turco, árabe, hindi, tailandês, indonésio e vietnamita — e segue o idioma da página em que está
inserida. Nos outros idiomas, ela aparece em inglês. As cores seguem a configuração de modo claro ou escuro do
dispositivo, ou a da própria página, quando a página a repassa.

O código-fonte deste repositório está sob a licença MIT. O ícone no topo é mostrado apenas como referência: ele não
está coberto pela licença MIT, mas pela CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e
as compilações deste repositório não o incluem.

## Experimente

O Gerador de UUID roda em [hobbyworker.me](https://hobbyworker.me/pt-br/services/uuid-generator/), em todos os 22
idiomas.

## Requisitos

- Um navegador atual: Chrome ou Edge 111 ou posterior, Safari 16.4 ou posterior, Firefox 121 ou posterior.
- Nenhum endereço é acessado: a ferramenta não faz requisições além de carregar os próprios arquivos. Uma Content
  Security Policy precisa permitir esses arquivos e o WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`) e os
  estilos que o elemento coloca na própria shadow root (`style-src 'unsafe-inline'`). Sem WebAssembly, as versões 5
  e 3 avisam que não é possível calcular o hash na página; todo o resto funciona.
- A cópia usa a área de transferência do navegador, que uma página só tem por HTTPS (ou em `localhost`). Fora disso,
  um botão de copiar avisa que não conseguiu copiar, e o valor pode ser selecionado e copiado manualmente.

## Compilação

```sh
npm install
npm run dev     # a página de demonstração na porta 5194, com seletores de idioma, tema e largura
npm test        # testes unitários (Vitest)
npm run build   # dist/uuid-generator.js, os chunks dele e THIRD_PARTY_LICENSES.txt
```

A compilação e os testes foram verificados no Node.js 24.

`dist/uuid-generator.js` é um módulo ES que inclui o Svelte e o hash-wasm e registra `<uuid-generator>` ao ser
carregado. Ao lado dele ficam os seus chunks, carregados quando necessário: o guia em inglês
(`uuid-generator-en-….js`) e, para cada um dos outros idiomas, os textos e o guia dele (dois arquivos com o nome
`uuid-generator-ko-….js`). Mantenha todos na mesma pasta e distribua o `THIRD_PARTY_LICENSES.txt` junto com eles.

## Como usar

1. **Gerar**, a primeira aba: um UUID da versão 4 já está lá quando a ferramenta abre. Escolha uma **Versão**; a
   linha abaixo das versões diz como aquela versão é gerada, e o ⓘ ao lado dela abre a página da versão no guia.
2. As versões 4, 7, 1 e 6 podem ser geradas em lote: **Quantidade** aceita até 1.000, e **Gerar de novo** gera um
   novo conjunto. **Maiúsculas**, **Sem hifens** e **Envolver** — sem nada, entre chaves `{…}` ou como URN
   `urn:uuid:…` — mudam a forma como eles são escritos (o formato URN sempre tem hifens).
3. Versões 5 e 3: escolha um **Namespace** — DNS (nome de domínio), URL, OID, X.500 DN, ou **Digitar outro** para
   informar um UUID de namespace — e digite um **Nome**; o UUID aparece enquanto você digita. Versão 8: digite 32
   dígitos hexadecimais em **Conteúdo**, e eles aparecem com os bits de versão e variante definidos. Nil e Max são
   sempre o mesmo valor.
4. Cada UUID tem um botão de copiar. **Copiar tudo** copia todos na forma escolhida ao lado — **Um por linha**,
   **Entre aspas, separados por vírgula**, **Array JSON** ou **SQL IN (…)** — e **Baixar** salva todos no tipo de
   arquivo escolhido ao lado: .txt, .csv ou .json.
5. **Ler**, a segunda aba: cole um UUID, ou um texto com UUIDs. Um valor único pode estar escrito em maiúsculas ou
   minúsculas, com ou sem hifens, entre chaves ou como `urn:uuid:…`; dentro de um texto, são encontrados os UUIDs
   escritos com hifens. Quando há vários, eles são listados com as suas versões e o primeiro é lido; escolha outro
   para lê-lo.
6. O que é lido: a **Versão** e a **Variante**, a **Data e hora registradas** nas versões 1, 6 e 7 — em UTC e na hora
   local —, a **Sequência de relógio** e o **Nó** das versões 1 e 6 (com a indicação de se o nó foi gerado de forma
   aleatória ou se pode ser um endereço MAC), e **Outras formas**: o mesmo UUID em minúsculas, maiúsculas, chaves,
   URN, sem hifens, Base64 e decimal, cada uma com um botão de copiar.
7. **Guia**, a terceira aba, lista as páginas — **O que é um UUID** primeiro, depois as versões — e mostra a que for
   escolhida. O ⓘ na aba Gerar abre a página da versão escolhida.

## Como usar em uma página

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

O elemento não tem atributos próprios.

- O idioma é o do `lang` do elemento ou do ancestral mais próximo — normalmente `<html lang>` — e muda junto com ele.
  Só quando nenhum elemento declara um idioma é que o do navegador é usado. Os idiomas são `en` `ko` `ja` `zh-hans`
  `zh-hant` `id` `es` (Espanha) `es-419` (América Latina) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl`
  `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags como `zh-TW` ou `pt-BR` são mapeadas para o idioma correspondente. Em
  árabe, a ferramenta é disposta da direita para a esquerda, e os UUIDs, os dígitos e o código continuam da esquerda
  para a direita; os gráficos do guia não são espelhados.
- O modo claro ou escuro vem do `color-scheme` do CSS; por padrão, é o do dispositivo. Para seguir o modo escuro da
  página, dê ao elemento um `color-scheme`: `uuid-generator { color-scheme: inherit; }` herda o da página, ou use
  `uuid-generator { color-scheme: dark; }` enquanto a página estiver escura. Navegadores sem `light-dark()` (Chrome e
  Edge antes da versão 123, Firefox antes da 120, Safari antes da 17.5) mostram as cores claras.
- O elemento ocupa toda a largura que o contêiner lhe dá e se reorganiza quando ela é estreita.
- O `localStorage` guarda um único item, `uuid-generator:preferences`: a versão, a quantidade, maiúsculas, sem
  hifens, o envolvimento, a forma de cópia, o tipo de arquivo, o tipo de namespace e a aba usada por último. Os UUIDs
  gerados ou colados, os nomes, um UUID de namespace digitado e os dígitos da versão 8 nunca são guardados. Quando a
  ferramenta é aberta de novo, ela gera na hora aquela versão, naquela quantidade (as versões 5, 3 e 8 esperam o que
  for digitado).
- O endereço da página diz qual aba está aberta — `?tab=generate`, `?tab=read` ou `?tab=explain` — e `&version=v7`
  (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) escolhe uma versão na aba Gerar, ou abre a página dela no guia,
  de modo que é possível criar um link para as duas coisas. Sem `tab`, a aba usada por último é aberta. O elemento
  escreve os dois parâmetros com `history.replaceState` e deixa todos os outros como estão. O que é digitado ou
  colado nunca é colocado no endereço.
- O que o usuário faz sai como um evento `uuid-generator`, composed e com bubbling. O `detail` dele contém tipos e
  números, nunca um UUID gerado ou colado, um nome, um namespace digitado ou os dígitos da versão 8:

  | `detail.type` | Enviado                                                                                                                                                                                                                                                   | Outros campos                                                                                                                                                                                                                     |
  | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `generate`    | quando UUIDs são gerados por ação do usuário — uma versão escolhida, a quantidade alterada, um clique em **Gerar de novo**; para as versões 5, 3 e 8, depois que o que foi digitado fica igual por 1,5 s. Não para o UUID gerado quando a ferramenta abre | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` — UUIDs gerados                                                                                                                                               |
  | `copy`        | quando um UUID ou todos eles são copiados                                                                                                                                                                                                                 | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql`, ou `one`), `count` — UUIDs copiados                                                                                                                               |
  | `download`    | quando os UUIDs são baixados                                                                                                                                                                                                                              | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                                            |
  | `option`      | quando uma configuração da aba Gerar é alterada                                                                                                                                                                                                           | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` — o novo valor: `true` ou `false` para um interruptor, `none` `braces` `urn`, uma forma de cópia, um tipo de arquivo, ou `dns` `url` `oid` `x500` `custom` |
  | `read`        | quando um texto colado é lido, depois que ele fica igual por 1,5 s                                                                                                                                                                                        | `count` — UUIDs encontrados (`0` quando não há nenhum), `version` — o que é o primeiro (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant` ou `none`)                                                                 |
  | `copy_form`   | quando uma das formas de um UUID lido é copiada                                                                                                                                                                                                           | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                                                  |
  | `tab`         | quando uma aba é escolhida                                                                                                                                                                                                                                | `tab` (`generate` `read` `explain`)                                                                                                                                                                                               |
  | `explain`     | quando a página de uma versão no guia é solicitada                                                                                                                                                                                                        | `version`                                                                                                                                                                                                                         |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` e os tipos `UuidEvent` e `Language` são exportados.

Quem fizer a própria compilação pode acrescentar duas partes à ferramenta. `buttonRowItem()` retorna um componente
Svelte desenhado no fim da linha de abas, e `footer()` retorna um desenhado na parte de baixo; cada um recebe o idioma
que está sendo exibido (`{ language }`) e fica dentro da shadow root da ferramenta, com as cores dela:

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

`src/app/index.ts` não registra nada, então a subclasse pode ficar com o nome `uuid-generator`. O código-fonte foi
escrito com os aliases de caminho definidos em `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); quem
for compilá-lo precisa definir os mesmos.

## Estrutura

```
src/
├── domain/         a geração e a leitura de UUIDs bit a bit — a disposição de cada versão, os tempos, o contador da versão 7, os namespaces —, a busca de UUIDs em um texto, as formas de cópia e os arquivos, as preferências (sem entrada nem saída)
├── data/           os números aleatórios e o relógio do navegador, MD5 e SHA-1 (hash-wasm), o localStorage, a área de transferência, os downloads, o endereço e o idioma da página
├── presentation/   o que a interface desenha: o gerador, o leitor, as abas, as páginas e as figuras do guia, os eventos, o idioma
├── ui/             a interface (Svelte), seus textos em 22 idiomas (words/), o guia em 22 idiomas (explain/), as figuras (figures/)
└── app/            o elemento <uuid-generator> — index.ts é a API pública e não registra nada, main.ts é o ponto de entrada do bundle
tests/              Vitest — os exemplos do padrão, gerar e ler de volta, a busca de UUIDs em um texto, as preferências e o endereço, os textos, o guia e as figuras
scripts/            a verificação de que todo import aponta para dentro: ui → presentation → domain ← data
licenses/           a licença do ícone no topo (CC BY-SA 4.0)
docs/               estes READMEs
index.html          a página de demonstração
```

Só `ui` e `app` importam o Svelte; `npm run check` garante isso. Os textos de cada idioma têm as mesmas chaves e os
mesmos placeholders que o inglês; o verificador de tipos e os testes também garantem isso.

## Limitações

- A versão 2 (DCE Security) está fora do padrão e não é gerada; quando lida, ela é identificada, mas não é
  decomposta.
- As versões 7, 1 e 6 pegam a hora do relógio do dispositivo: um relógio errado dá uma hora errada.
- Ler um UUID da versão 5 ou 3 informa a versão dele, não o namespace e o nome a partir dos quais ele foi gerado; não
  há como conferir um UUID com um nome.
- A ordem de bytes da estrutura GUID da Microsoft não é desfeita: um GUID copiado dos seus bytes nessa ordem é lido
  como um UUID diferente.
- Dentro de um texto, só os UUIDs escritos com hifens são encontrados; um sem hifens só é lido quando é a entrada
  inteira. Um UUID escrito em Base64 ou como número decimal não pode ser colado para ser lido.
- São gerados até 1.000 UUIDs por vez, e até 1.000 UUIDs encontrados são listados.
- IDs que não são UUIDs — ULID, NanoID, KSUID, Snowflake e afins — não são gerados nem lidos.

## Licença

MIT — veja [LICENSE](../LICENSE). As licenças do Svelte e do hash-wasm estão em `THIRD_PARTY_LICENSES.txt`, gerado
pela compilação. O ícone no topo: CC BY-SA 4.0 — veja [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
