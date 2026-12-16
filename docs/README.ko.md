<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="앱 아이콘"></p>

<h1 align="center">웹에서 쓰는 UUID 생성기</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ko/services/uuid-generator/">웹사이트</a> · <a href="https://hobbyworker.me/ko/projects/uuid-generator/">블로그</a> · <a href="mailto:support@hobbyworker.me">문의</a></p>

<p align="center"><a href="../README.md">English</a> · <b>한국어</b> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

RFC 9562 의 모든 버전으로 UUID 를 만들고 — 버전 4 · 7 · 1 · 6 · 5 · 3 · 8 과 Nil · Max UUID — 붙여 넣은 UUID 를 읽어
주는 웹 컴포넌트입니다. 읽으면 어느 버전 · 변형인지, 그 안에 적힌 시각, 같은 값의 다른 꼴이 나옵니다. 로그든 다른 어떤
글이든 붙여 넣으면 그 속의 UUID 를 모두 찾습니다. 모든 일이 브라우저 안에서 끝납니다 — 만든 UUID 와 붙여 넣은 글은
어디로도 보내지 않습니다.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="버전 7 을 고르고 개수를 5 로 둔 UUID 생성기의 만들기 탭 — 앞자리가 같고 차례로 커지는 버전 7 UUID 다섯 개와 줄마다 달린 복사 버튼, 그 아래 모두 복사와 내려받기">
  </picture>
</p>

| 버전      | 만드는 법                                                                        |
| --------- | -------------------------------------------------------------------------------- |
| 4         | 무작위 122비트                                                                   |
| 7         | 1/1000초 단위의 Unix 시각, 12비트 카운터, 무작위 비트 — 만든 순서대로 정렬됩니다 |
| 1         | 1582년부터 100나노초 단위로 센 시각, 클록 시퀀스, 노드                           |
| 6         | 버전 1 과 같은 필드를 시각 순으로 정렬되게 놓은 것                               |
| 5         | 네임스페이스와 이름의 SHA-1 해시                                                 |
| 3         | 네임스페이스와 이름의 MD5 해시                                                   |
| 8         | 직접 정한 16진수 32자리에 버전 · 변형 비트만 씌운 것                             |
| Nil · Max | 128비트가 모두 0 · 128비트가 모두 1                                              |

- **만들기** — 한 번에 1,000개까지 만듭니다. 버전 7 의 UUID 는 같은 1/1000초 안에서도 만든 순서를 지킵니다. 시각 뒤의
  12비트가 무작위 값에서 시작하는 카운터이기 때문입니다(표준 6.2절의 첫째 방법). 버전 1 과 6 은 지금 시각, 무작위 클록
  시퀀스, 무작위 노드로 만듭니다. 노드는 기기의 MAC 주소가 아니고, 6.10절대로 멀티캐스트 비트를 1 로 둡니다. 버전 5 와
  3 은 네임스페이스 — DNS · URL · OID · X.500, 또는 직접 넣은 UUID — 와 이름으로 만들고, 같은 이름에서는 늘 같은 UUID 가
  나옵니다.
- **꼴** — 소문자나 대문자, 하이픈을 넣거나 빼고, 그대로 · 중괄호 · URN 으로 적습니다.
- **복사와 내려받기** — UUID 하나를 복사하거나, 모두를 한 줄에 하나씩 · 따옴표와 쉼표로 · JSON 배열로 · SQL
  `IN (…)` 으로 복사합니다. .txt · .csv · .json 파일로 내려받을 수도 있습니다.
- **읽기** — UUID 를 대소문자 상관없이, 하이픈이 있든 없든, 중괄호로 감싸거나 `urn:uuid:…` 꼴로 붙여 넣으면 버전, 변형,
  그 안에 적힌 시각(버전 1 · 6 · 7, UTC 와 현지 시각), 클록 시퀀스와 노드를 보여 주고, Nil · Max UUID 이면 그렇다고 알려
  줍니다. 같은 값을 일곱 가지 꼴로도 보이고, 꼴마다 복사 버튼이 있습니다 — 소문자, 대문자, 중괄호, URN, 하이픈 없이,
  Base64, 10진수.
- **글 속에서 찾기** — 여러 줄이나 로그를 붙여 넣으면 그 속에 하이픈을 넣어 적은 UUID 를 모두 찾아, 버전과 함께 목록으로
  보입니다. 앞의 1,000개까지 보이고 나머지는 개수만 알립니다. 하나를 고르면 그것을 읽습니다.
- **설명** — 셋째 탭이 UUID 를 설명합니다. UUID 란 무엇인지, 생김새, 버전 한눈에, 무엇을 고를지, 조심할 것을 먼저
  다루고, 이어서 버전마다 한 쪽씩 — 무엇이고 언제 쓰나, 어떻게 만드나, 조심할 것, 표준의 예를 자리마다 필드 색으로 칠한
  그림, 그리고 그 버전만의 그림(버전 4 가 겹칠 확률, 버전 7 이 정렬되는 모습, 나란히 놓은 버전 1 과 6, 버전 5 · 3 의
  해시 흐름, 넣은 자리에 씌우는 버전 8 의 비트, Nil · Max UUID 가 정렬되는 자리)이 있습니다.

<p align="center"><img src="../.github/read.png" width="720" alt="로그 세 줄을 붙여 넣은 읽기 탭 — v7 · v6 · v1 표시가 붙은, 찾은 UUID 셋과 그중 첫째를 읽은 결과(버전 7 — Unix 시각, 변형 RFC 9562, UTC 와 현지 시각으로 보인 적힌 시각), 그 아래 일곱 가지 꼴: 소문자 · 대문자 · 중괄호 · URN · 하이픈 없이 · Base64 · 10진수"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="버전 7 을 연 설명 탭 — 왼쪽에 무작위 · 시각 · 이름 · 직접 정하는 값 · 특별한 값으로 묶은 쪽 목록, 오른쪽에 요약 표(Unix 시각 48비트 · 카운터 12비트 · 난수 62비트, 만든 순서, RFC 9562 5.7절 · 6.2절)와 그 아래 필드마다 색 줄을 그은 표준의 예와 그 필드의 표"></p>

모든 버전을 만들고 읽는 일은 RFC 9562 를 보고 여기서 TypeScript 로 짰고, 표준에 실린 예(부록 A)로, 그리고 만든 것을 다시
읽어 버전 · 변형 · 시각이 그대로 나오는지 보는 것으로 테스트합니다. 난수는 `crypto.getRandomValues` 에서만 얻습니다.
버전 3 과 5 의 MD5 와 SHA-1 은 [hash-wasm](https://github.com/Daninet/hash-wasm) 의 것입니다.

도구는 22개 언어로 쓸 수 있습니다 — 영어, 한국어, 일본어, 중국어(간체 · 번체), 독일어, 스페인어(스페인 · 중남미),
프랑스어, 이탈리아어, 포르투갈어(포르투갈 · 브라질), 네덜란드어, 스웨덴어, 폴란드어, 러시아어, 터키어, 아랍어, 힌디어,
태국어, 인도네시아어, 베트남어. 놓인 페이지의 언어를 따르고, 그 밖의 언어에서는 영어로 나옵니다. 색은 기기의 라이트 ·
다크 설정을 따르고, 페이지가 넘겨주면 페이지의 것을 따릅니다.

이 저장소의 소스는 MIT 라이선스입니다. 맨 위의 아이콘은 보여 주려고 둔 것으로 MIT 가 아니라 CC BY-SA 4.0 이고
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), 이 저장소의 빌드에는 들어가지 않습니다.

## 써 보기

UUID 생성기는 [hobbyworker.me](https://hobbyworker.me/ko/services/uuid-generator/) 에서 22개 언어로 쓸 수 있습니다.

## 요구 사항

- 최신 브라우저 — Chrome · Edge 111 이상, Safari 16.4 이상, Firefox 121 이상
- 아무 곳에도 접속하지 않습니다. 도구는 자기 파일을 불러오는 것 말고는 요청을 보내지 않습니다.
  Content Security Policy 는 그 파일들과 WebAssembly(`script-src 'self' 'wasm-unsafe-eval'`), 그리고 요소가 자기 섀도
  루트에 넣는 스타일(`style-src 'unsafe-inline'`)을 허용해야 합니다. WebAssembly 가 없으면 버전 5 와 3 은 이 페이지에서
  해시를 계산하지 못한다고 알리고, 나머지는 모두 됩니다.
- 복사에는 브라우저의 클립보드를 쓰는데, 페이지가 클립보드를 쓸 수 있는 것은 HTTPS(또는 `localhost`)에서뿐입니다. 그
  밖의 곳에서는 복사 버튼이 복사하지 못했다고 알리고, 값을 선택해 직접 복사할 수 있습니다.

## 빌드

```sh
npm install
npm run dev     # 데모 페이지(포트 5194) — 언어 · 테마 · 너비 전환
npm test        # 단위 테스트 (Vitest)
npm run build   # dist/uuid-generator.js, 그 조각들, THIRD_PARTY_LICENSES.txt
```

Node.js 24 에서 빌드와 테스트를 확인했습니다.

`dist/uuid-generator.js` 는 Svelte 와 hash-wasm 을 담은 ES 모듈이고, 불러오면 `<uuid-generator>` 를 등록합니다. 그 옆에
필요할 때 불러오는 조각들이 있습니다 — 영어 설명(`uuid-generator-en-….js`), 그리고 영어가 아닌 언어마다 문구와
설명(`uuid-generator-ko-….js` 라는 이름의 파일 둘). 모두 한 폴더에 두고, 배포할 때는 `THIRD_PARTY_LICENSES.txt` 를 함께
둡니다.

## 쓰는 법

1. 첫째 탭 **만들기** — 도구를 열면 버전 4 UUID 하나가 이미 만들어져 있습니다. **버전** 을 고르면 버전들 아래 줄이 그
   버전을 어떻게 만드는지 알려 주고, 그 옆의 ⓘ 는 설명 탭의 그 버전 쪽을 엽니다.
2. 버전 4 · 7 · 1 · 6 은 여러 개를 한꺼번에 만들 수 있습니다. **개수** 는 1,000까지 받고, **다시 만들기** 는 새로 한
   벌을 만듭니다. **대문자**, **하이픈 빼기**, **감싸기** — 없음, 중괄호 `{…}`, URN `urn:uuid:…` — 는 적는 꼴을
   바꿉니다(URN 에는 하이픈이 늘 들어갑니다).
3. 버전 5 와 3 은 **네임스페이스** 를 고르고 **이름** 을 입력합니다. 네임스페이스는 DNS (도메인 이름), URL, OID,
   X.500 DN 가운데 하나이거나, **직접 넣기** 로 넣은 네임스페이스 UUID 입니다. UUID 는 입력하는 대로 나옵니다. 버전 8 은
   **내용** 에 16진수 32자리를 넣으면, 버전과 변형 비트를 씌워 보여 줍니다. Nil 과 Max 는 늘 같은 값입니다.
4. UUID 마다 복사 버튼이 있습니다. **모두 복사** 는 옆에서 고른 꼴 — **한 줄에 하나**, **따옴표와 쉼표**, **JSON 배열**,
   **SQL IN (…)** — 로 복사하고, **내려받기** 는 옆에서 고른 파일 형식 — .txt, .csv, .json — 으로 저장합니다.
5. 둘째 탭 **읽기** — UUID 하나, 또는 UUID 가 든 글을 붙여 넣습니다. 값 하나는 대소문자 상관없이, 하이픈이 있든 없든,
   중괄호로 감싸거나 `urn:uuid:…` 꼴로 적어도 됩니다. 글 속에서는 하이픈을 넣어 적은 UUID 를 찾습니다. 여럿이면 버전과
   함께 목록으로 보이고 첫째를 읽습니다. 다른 것을 고르면 그것을 읽습니다.
6. 읽는 것 — **버전** 과 **변형**, 버전 1 · 6 · 7 의 **적힌 시각**(UTC 와 현지 시각), 버전 1 · 6 의 **클록 시퀀스** 와
   **노드**(노드가 무작위로 만든 것인지, MAC 주소일 수 있는지와 함께), 그리고 **다른 꼴** — 같은 UUID 를 소문자, 대문자,
   중괄호, URN, 하이픈 없이, Base64, 10진수로 적은 것으로, 꼴마다 복사 버튼이 있습니다.
7. 셋째 탭 **설명** 은 쪽 목록 — 맨 앞이 **UUID 란**, 그다음이 버전들 — 과 거기서 고른 쪽을 보여 줍니다. 만들기 탭의
   ⓘ 는 고른 버전의 쪽을 엽니다.

## 페이지에 넣기

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

요소에는 자기만의 속성이 없습니다.

- 언어는 요소의 `lang`, 없으면 가장 가까운 조상의 `lang` — 보통 `<html lang>` — 이고, 그것이 바뀌면 따라 바뀝니다. 어느
  요소도 언어를 밝히지 않았을 때만 브라우저의 언어를 씁니다. 언어는 `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`(스페인)
  `es-419`(중남미) `fr` `pt`(포르투갈) `pt-br`(브라질) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi` 이고,
  `zh-TW` · `pt-BR` 같은 태그는 알맞은 것으로 맞춥니다. 아랍어에서는 도구가 오른쪽에서 왼쪽으로 놓이고, UUID · 숫자 ·
  코드는 왼쪽에서 오른쪽 그대로입니다. 설명의 그래프는 좌우로 뒤집지 않습니다.
- 라이트 · 다크는 CSS `color-scheme` 에서 오고, 기본은 기기의 설정입니다. 페이지의 다크 모드를 따르게 하려면 요소에
  `color-scheme` 을 줍니다 — `uuid-generator { color-scheme: inherit; }` 는 페이지의 것을 받고, 페이지가 어두운 동안에는
  `uuid-generator { color-scheme: dark; }` 도 됩니다. `light-dark()` 가 없는 브라우저(Chrome · Edge 123 미만, Firefox
  120 미만, Safari 17.5 미만)는 밝은 색으로 나옵니다.
- 요소는 담긴 곳이 주는 너비를 채우고, 좁으면 배치를 바꿉니다.
- `localStorage` 에는 `uuid-generator:preferences` 하나만 남습니다 — 버전, 개수, 대문자, 하이픈 빼기, 감싸기, 복사할 꼴,
  파일 형식, 네임스페이스의 종류, 마지막에 쓴 탭. 만들거나 붙여 넣은 UUID, 이름, 입력한 네임스페이스 UUID, 버전 8 의
  16진수는 남기지 않습니다. 도구를 다시 열면 그 버전으로 그 개수만큼 바로 만듭니다(버전 5 · 3 · 8 은 입력을 기다립니다).
- 어느 탭이 열렸는지는 페이지 주소에 있습니다 — `?tab=generate`, `?tab=read`, `?tab=explain`. `&version=v7`(`v4` `v7`
  `v1` `v6` `v5` `v3` `v8` `nil` `max`)은 만들기 탭에서 그 버전을 고르거나 설명 탭의 그 버전 쪽을 열어, 둘 다 링크할 수
  있습니다. `tab` 이 없으면 마지막에 쓴 탭이 열립니다. 요소는 이 두 파라미터를 `history.replaceState` 로 쓰고, 다른
  파라미터는 그대로 둡니다. 입력하거나 붙여 넣은 것은 주소에 싣지 않습니다.
- 사용자가 한 일은 버블링하는 composed 이벤트 `uuid-generator` 로 나갑니다. `detail` 에는 종류와 숫자만 있고, 만들거나
  붙여 넣은 UUID · 이름 · 입력한 네임스페이스 · 버전 8 의 16진수는 들어가지 않습니다.

  | `detail.type` | 보내는 때                                                                                                                                                                                               | 다른 필드                                                                                                                                                                                           |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `generate`    | 사용자가 한 일로 UUID 를 만들었을 때 — 버전을 고르거나, 개수를 바꾸거나, **다시 만들기** 를 눌렀을 때. 버전 5 · 3 · 8 은 입력한 것이 1.5초 동안 그대로일 때. 도구를 열 때 만드는 것에는 보내지 않습니다 | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` — 만든 UUID 의 수                                                                                                               |
  | `copy`        | UUID 하나나 모두를 복사했을 때                                                                                                                                                                          | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql`, 또는 `one`), `count` — 복사한 UUID 의 수                                                                                            |
  | `download`    | UUID 를 내려받았을 때                                                                                                                                                                                   | `format` (`txt` `csv` `json`), `count`                                                                                                                                                              |
  | `option`      | 만들기 탭의 설정을 바꾸었을 때                                                                                                                                                                          | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` — 바뀐 값: 스위치이면 `true` 나 `false`, `none` `braces` `urn`, 복사할 꼴, 파일 형식, 또는 `dns` `url` `oid` `x500` `custom` |
  | `read`        | 붙여 넣은 글을 읽었을 때 — 글이 1.5초 동안 그대로이면                                                                                                                                                   | `count` — 찾은 UUID 의 수 (없으면 `0`), `version` — 첫째가 무엇인지 (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant`, 또는 `none`)                                                   |
  | `copy_form`   | 읽은 UUID 의 꼴 하나를 복사했을 때                                                                                                                                                                      | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                    |
  | `tab`         | 탭을 골랐을 때                                                                                                                                                                                          | `tab` (`generate` `read` `explain`)                                                                                                                                                                 |
  | `explain`     | 설명에서 어느 버전의 쪽을 열었을 때                                                                                                                                                                     | `version`                                                                                                                                                                                           |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` 와 `UuidEvent` · `Language` 타입을 내보냅니다.

자기 빌드를 만들면 도구에 두 부분을 더할 수 있습니다. `buttonRowItem()` 은 탭 줄의 끝에 그릴 Svelte 컴포넌트를,
`footer()` 는 맨 아래에 그릴 컴포넌트를 돌려줍니다. 둘 다 지금 보이는 언어(`{ language }`)를 받고, 도구의 섀도 루트
안에서 도구의 색으로 그려집니다.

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

`src/app/index.ts` 는 아무것도 등록하지 않으므로, 하위 클래스가 `uuid-generator` 라는 이름을 가질 수 있습니다. 소스는
`vite.config.ts` 에 둔 경로 별칭(`$domain`, `$data`, `$presentation`, `$ui`)으로 쓰여 있어, 이를 컴파일하는 빌드에도
같은 별칭이 있어야 합니다.

## 구조

```
src/
├── domain/         UUID 를 비트 단위로 만들고 읽기(버전마다의 짜임 · 시각 · 버전 7 의 카운터 · 네임스페이스) · 글 속의 UUID 찾기 · 복사할 꼴과 파일 · 설정 (입출력 없음)
├── data/           브라우저의 난수와 시계 · MD5 와 SHA-1 (hash-wasm) · localStorage · 클립보드 · 내려받기 · 페이지의 주소와 언어
├── presentation/   화면이 그리는 것 — 만들기 · 읽기 · 탭 · 설명의 쪽과 그림 · 이벤트 · 언어
├── ui/             화면 (Svelte) · 22개 언어의 문구 (words/) · 22개 언어의 설명 (explain/) · 그림 (figures/)
└── app/            <uuid-generator> 요소 — index.ts 는 공개 API 이고 아무것도 등록하지 않음, main.ts 는 번들의 진입점
tests/              Vitest — 표준의 예 · 만들고 다시 읽기 · 글 속의 UUID 찾기 · 설정과 주소 · 문구 · 설명 · 그림
scripts/            모든 import 가 안쪽을 향하는지 검사 — ui → presentation → domain ← data
licenses/           맨 위 아이콘의 라이선스 (CC BY-SA 4.0)
docs/               이 README 들
index.html          데모 페이지
```

Svelte 는 `ui` 와 `app` 만 import 합니다. `npm run check` 가 이를 지킵니다. 모든 언어의 문구는 영어와 키 · 자리표시자가
같아야 하고, 타입 검사와 테스트가 이것도 지킵니다.

## 한계

- 버전 2 (DCE 보안)는 표준 밖이라 만들지 않습니다. 읽으면 무엇인지 이름은 알려 주지만, 풀어 보이지는 않습니다.
- 버전 7 · 1 · 6 은 기기의 시계에서 시각을 얻습니다. 시계가 틀리면 시각도 틀립니다.
- 버전 5 · 3 UUID 를 읽으면 버전은 알 수 있지만, 어떤 네임스페이스와 이름으로 만들었는지는 알 수 없습니다. UUID 를
  이름과 맞춰 보는 기능은 없습니다.
- Microsoft GUID 구조의 바이트 순서는 되돌리지 않습니다. 그 순서의 바이트에서 옮긴 GUID 는 다른 UUID 로 읽힙니다.
- 글 속에서는 하이픈을 넣어 적은 UUID 만 찾습니다. 하이픈이 없는 UUID 는 입력 전체가 그것 하나일 때만 읽습니다.
  Base64 나 10진수로 적은 UUID 는 붙여 넣어 읽을 수 없습니다.
- 한 번에 1,000개까지 만들고, 찾은 것은 1,000개까지 목록에 보입니다.
- UUID 가 아닌 ID — ULID, NanoID, KSUID, Snowflake 등 — 는 만들지도 읽지도 않습니다.

## 라이선스

MIT — [LICENSE](../LICENSE) 를 보세요. Svelte 와 hash-wasm 의 라이선스는 빌드가 만드는 `THIRD_PARTY_LICENSES.txt` 에
있습니다. 맨 위의 아이콘은 CC BY-SA 4.0 — [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt) 를 보세요.
