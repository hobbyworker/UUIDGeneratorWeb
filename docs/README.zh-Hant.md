<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App 圖像"></p>

<h1 align="center">網頁版UUID產生器</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/zh-hant/services/uuid-generator/">網站</a> · <a href="https://hobbyworker.me/zh-hant/projects/uuid-generator/">部落格</a> · <a href="mailto:support@hobbyworker.me">聯絡</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <b>繁體中文</b></p>

這是一個Web Component，能產生RFC 9562中所有版本的UUID（版本4、7、1、6、5、3、8，以及Nil UUID和Max UUID），
也能解析貼上的UUID：它是哪一個版本和變體、其中記錄的時間，以及同一個值的其他格式。貼上一段日誌或任何其他文字，
其中的每個UUID都會被找出來。一切都在瀏覽器內完成：產生的UUID和貼上的文字都不會傳送到任何地方。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="選擇版本7、數量設為5、停在「產生」分頁的UUID產生器：五個開頭數字相同、依序遞增的版本7 UUID，各附有複製按鈕，下方是「全部複製」和「下載」">
  </picture>
</p>

| 版本      | 產生方式                                                       |
| --------- | -------------------------------------------------------------- |
| 4         | 122個隨機位元                                                  |
| 7         | 以毫秒為單位的Unix時間、12位元計數器和隨機位元；依產生順序排序 |
| 1         | 自1582年起以100奈秒為單位計算的時間、時鐘序列和節點            |
| 6         | 與版本1相同的欄位，改排成可依時間排序的方式                    |
| 5         | 命名空間和名稱的SHA-1雜湊                                      |
| 3         | 命名空間和名稱的MD5雜湊                                        |
| 8         | 你自己決定的32個十六進位數字，只設定版本和變體位元             |
| Nil · Max | 128位元全為0 · 128位元全為1                                    |

- **產生**：一次最多1,000個。版本7的UUID即使在同一毫秒內也會維持產生的順序：
  時間之後的12位元是一個從隨機值開始的計數器（標準第6.2節的第一種方法）。版本1和6使用目前時間、
  隨機的時鐘序列和隨機的節點（而不是裝置的MAC位址），並依照第6.10節的規定把群播位元設為1。
  版本5和3使用一個命名空間（DNS、URL、OID、X.500或你自己的UUID）和一個名稱，同一個名稱一定會得到同一個UUID。
- **格式**：小寫或大寫，有或沒有連字號，不包覆、以大括號包覆或寫成URN。
- **複製與下載**：可以複製單一UUID，也可以把全部UUID以每行一個、加引號並以逗號分隔、JSON陣列或SQL `IN (…)`的形式複製；
  也可以下載成.txt、.csv或.json檔案。
- **解析**：貼上一個UUID（大小寫皆可，有沒有連字號皆可，也可以用大括號包覆或寫成`urn:uuid:…`），就能看到它的版本、變體、
  其中記錄的時間（版本1、6和7，以UTC和當地時間顯示）、時鐘序列和節點，或得知它是Nil UUID還是Max UUID。
  同一個值也會以七種格式顯示，每一種都附有複製按鈕：小寫、大寫、大括號、URN、無連字號、Base64和十進位。
- **在文字中尋找**：貼上多行文字或日誌，其中所有含連字號寫法的UUID都會被找出，並連同版本一起列出；只列出前1,000個，
  其餘的只計算數量。選擇其中一個即可解析它。
- **說明**：第三個分頁會說明UUID：什麼是UUID、它的結構、各版本一覽、該選哪一個以及要注意什麼；接著每個版本一頁：
  它是什麼、何時使用、如何產生、注意事項、依欄位為每位數字上色的標準範例，以及它專屬的圖解（版本4重複的機率、
  版本7如何排序、版本1和6的對照、版本5和3的雜湊流程、版本8的位元如何覆蓋在你的數字上，
  以及Nil UUID和Max UUID在排序中的位置）。

<p align="center"><img src="../.github/read.png" width="720" alt="貼上三行日誌的「解析」分頁：找到的三個UUID分別標示v7、v6和v1，第一個的解析結果是版本7 — Unix時間、變體RFC 9562，以及以UTC和當地時間顯示的記錄的時間，下方是它的七種格式：小寫、大寫、大括號、URN、無連字號、Base64和十進位"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="開啟版本7的「說明」分頁：左側是依隨機、時間、名稱、自訂和特殊值分組的頁面清單，右側是概要表（48位元Unix時間 + 12位元計數器 + 62個隨機位元、依產生順序、RFC 9562 第5.7節、第6.2節），下方是在每個欄位下畫了彩色線條的標準範例及其欄位表"></p>

每個版本的產生和解析，都是依據RFC 9562在這裡以TypeScript撰寫的，並以標準本身的範例（附錄A），
以及把產生的結果再解析回來、核對版本、變體和時間的方式測試過。亂數只來自`crypto.getRandomValues`。
版本3和5的MD5和SHA-1來自[hash-wasm](https://github.com/Daninet/hash-wasm)。

本工具提供22種語言：英文、韓文、日文、中文（簡體和繁體）、德文、西班牙文（西班牙和拉丁美洲）、法文、義大利文、
葡萄牙文（葡萄牙和巴西）、荷蘭文、瑞典文、波蘭文、俄文、土耳其文、阿拉伯文、印地文、泰文、印尼文和越南文，
並會跟隨所在頁面的語言。其他語言則以英文顯示。配色會跟隨裝置的淺色或深色設定；如果頁面把自己的設定傳下來，
則跟隨頁面的設定。

本儲存庫的原始碼採用 MIT 授權條款。最上方的圖像僅供展示，它不採用 MIT 授權條款，
而是採用 CC BY-SA 4.0 授權條款（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)），
以本儲存庫建置出的檔案也不包含它。

## 試用

UUID產生器可在[hobbyworker.me](https://hobbyworker.me/zh-hant/services/uuid-generator/)上使用，22種語言都有提供。

## 需求

- 新版瀏覽器：Chrome或Edge 111以上、Safari 16.4以上、Firefox 121以上。
- 不會連線到任何地方：除了載入自己的檔案之外，本工具不會發出任何請求。
  Content Security Policy必須允許這些檔案和WebAssembly（`script-src 'self' 'wasm-unsafe-eval'`），
  以及元素放進自己shadow root的樣式（`style-src 'unsafe-inline'`）。沒有WebAssembly時，
  版本5和3會說明無法在此頁面上計算雜湊；其他功能都能正常使用。
- 複製會用到瀏覽器的剪貼簿，而頁面只有在HTTPS（或`localhost`）上才能使用剪貼簿。在其他地方，複製按鈕會說明無法複製，
  這時可以手動選取值並複製。

## 建置

```sh
npm install
npm run dev     # 示範頁面，連接埠5194，可切換語言、主題和寬度
npm test        # 單元測試（Vitest）
npm run build   # dist/uuid-generator.js、它的chunk，以及THIRD_PARTY_LICENSES.txt
```

建置和測試已在Node.js 24上確認過。

`dist/uuid-generator.js`是內含Svelte和hash-wasm的ES模組，載入時會註冊`<uuid-generator>`。旁邊是它的chunk，
需要時才會載入：英文的說明（`uuid-generator-en-….js`），
以及其他每種語言的介面文字和說明（兩個名為`uuid-generator-ko-….js`的檔案）。請將它們放在同一個資料夾，
並一併附上`THIRD_PARTY_LICENSES.txt`。

## 使用方式

1. 第一個分頁「**產生**」：開啟本工具時，就已經有一個版本4的UUID。選擇「**版本**」後，
   版本下方的一行會說明該版本如何產生，旁邊的ⓘ會開啟說明中該版本的頁面。
2. 版本4、7、1和6可以一次產生多個：「**數量**」最多可設為1,000，「**重新產生**」會產生一組新的UUID。「**大寫**」、
   「**去掉連字號**」和「**包覆**」（無、大括號`{…}`或URN `urn:uuid:…`）會改變寫法（URN一律帶有連字號）。
3. 版本5和3：選擇一個「**命名空間**」（DNS（網域名稱）、URL、OID、X.500 DN，或以「**自行輸入**」指定一個命名空間UUID），
   再輸入「**名稱**」；UUID會隨著輸入即時顯示。版本8：在「**內容**」中輸入32個十六進位數字，
   就會在設定好版本和變體位元後顯示出來。Nil和Max一律是同一個值。
4. 每個UUID都有複製按鈕。「**全部複製**」會以旁邊所選的格式複製（「**每行一個**」、「**加引號、以逗號分隔**」、
   「**JSON陣列**」或「**SQL IN (…)**」），「**下載**」則以旁邊所選的檔案類型儲存：.txt、.csv或.json。
5. 第二個分頁「**解析**」：貼上一個UUID，或含有UUID的文字。單一值可以是任意大小寫，有沒有連字號皆可，
   也可以用大括號包覆或寫成`urn:uuid:…`；在文字中，只會尋找含連字號寫法的UUID。找到多個時，會連同版本一起列出，
   並解析第一個；選擇另一個即可解析它。
6. 解析的內容：「**版本**」和「**變體**」，版本1、6和7的「**記錄的時間**」（UTC和當地時間），
   版本1和6的「**時鐘序列**」和「**節點**」（並說明節點是隨機產生的，還是可能為MAC位址），以及「**其他格式**」：
   同一個UUID的小寫、大寫、大括號、URN、無連字號、Base64和十進位寫法，每一種都附有複製按鈕。
7. 第三個分頁「**說明**」會列出各個頁面（最前面是「**什麼是UUID**」，接著是各個版本），並顯示所選的頁面。
   「產生」分頁上的ⓘ會開啟所選版本的頁面。

## 在頁面中使用

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

此元素沒有自己專屬的屬性。

- 語言取自元素的`lang`，沒有的話則取自最近的祖先元素（通常是`<html lang>`），並隨之改變。只有在沒有任何元素宣告語言時，
  才會使用瀏覽器的語言。支援的語言有`en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`（西班牙）`es-419`（拉丁美洲）`fr`
  `pt`（葡萄牙）`pt-br`（巴西）`vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`；
  `zh-TW`或`pt-BR`這類標籤會對應到相符的語言。在阿拉伯文中，本工具會由右至左排版，UUID、數字和程式碼則維持由左至右；
  說明中的圖表不會左右翻轉。
- 淺色或深色由CSS的`color-scheme`決定，預設跟隨裝置的設定。要跟隨頁面的深色模式，請為元素指定`color-scheme`：
  `uuid-generator { color-scheme: inherit; }`會沿用頁面的設定，
  也可以在頁面為深色時套用`uuid-generator { color-scheme: dark; }`。不支援`light-dark()`的瀏覽器（Chrome和Edge 123之前、
  Firefox 120之前、Safari 17.5之前的版本）會以淺色顯示。
- 元素會填滿容器給它的寬度，寬度較窄時會重新排列版面。
- `localStorage`只保存一個項目`uuid-generator:preferences`：版本、數量、大寫、去掉連字號、包覆方式、複製格式、檔案類型、
  命名空間的種類，以及上次使用的分頁。產生或貼上的UUID、名稱、輸入的命名空間UUID和版本8的數字都不會保存。
  再次開啟本工具時，會立即以該版本產生該數量的UUID（版本5、3和8會等待輸入）。
- 頁面的網址會標明目前開啟的分頁：`?tab=generate`、`?tab=read`或`?tab=explain`；`&version=v7`（`v4` `v7` `v1` `v6` `v5`
  `v3` `v8` `nil` `max`）會在「產生」分頁中選擇該版本，或開啟說明中該版本的頁面，因此兩者都可以直接連結。沒有`tab`時，
  會開啟上次使用的分頁。元素以`history.replaceState`寫入這兩個參數，其他參數則維持原狀。輸入或貼上的內容絕不會寫進網址。
- 使用者的操作會以`uuid-generator`事件送出，此事件會冒泡，而且是composed。它的`detail`只包含種類和數字，
  絕不包含產生或貼上的UUID、名稱、輸入的命名空間或版本8的數字：

  | `detail.type` | 送出時機                                                                                                                                               | 其他欄位                                                                                                                                                                                         |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `generate`    | 因使用者的操作而產生UUID時：選擇了版本、變更了數量、按了「**重新產生**」；版本5、3和8則在輸入內容維持不變1.5秒後送出。開啟本工具時產生的那一個不會送出 | `version`（`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`）、`count`（產生的UUID數量）                                                                                                           |
  | `copy`        | 複製一個或全部UUID時                                                                                                                                   | `target`（`one` `all`）、`shape`（`lines` `quoted` `json` `sql`，或`one`）、`count`（複製的UUID數量）                                                                                            |
  | `download`    | 下載UUID時                                                                                                                                             | `format`（`txt` `csv` `json`）、`count`                                                                                                                                                          |
  | `option`      | 變更「產生」分頁上的設定時                                                                                                                             | `option`（`upper` `hyphens` `wrap` `list` `file` `namespace`）、`value`（變更後的值：開關是`true`或`false`，或是`none` `braces` `urn`、複製格式、檔案類型，或`dns` `url` `oid` `x500` `custom`） |
  | `read`        | 解析貼上的文字時，在文字維持不變1.5秒後送出                                                                                                            | `count`（找到的UUID數量，沒有則為`0`）、`version`（第一個UUID的類型：`v1` … `v8`、`v0`、`v9` … `v15`、`nil`、`max`、`other-variant`或`none`）                                                    |
  | `copy_form`   | 複製已解析UUID的某一種格式時                                                                                                                           | `form`（`lower` `upper` `braces` `urn` `hex` `base64` `decimal`）                                                                                                                                |
  | `tab`         | 選擇分頁時                                                                                                                                             | `tab`（`generate` `read` `explain`）                                                                                                                                                             |
  | `explain`     | 要求開啟說明中某個版本的頁面時                                                                                                                         | `version`                                                                                                                                                                                        |

  `EVENT`、`TAG`、`LANGUAGES`、`isRightToLeft`以及`UuidEvent`和`Language`型別都有匯出。

自行建置的版本可以為本工具加上兩個部分。`buttonRowItem()`回傳的Svelte元件會繪製在分頁那一列的末端，
`footer()`回傳的元件則繪製在最底部；兩者都會收到目前顯示的語言（`{ language }`），並位於本工具的shadow root內，
套用本工具的配色：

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

`src/app/index.ts`不會註冊任何東西，因此子類別可以使用`uuid-generator`這個名稱。
原始碼使用了`vite.config.ts`中設定的路徑別名（`$domain`、`$data`、`$presentation`、`$ui`）；
要編譯這份原始碼的建置也需要相同的別名。

## 結構

```
src/
├── domain/         逐位元產生和解析UUID（每個版本的結構、時間、版本7的計數器、命名空間）、在文字中尋找UUID、複製格式和檔案、偏好設定（不涉及輸入輸出）
├── data/           瀏覽器的亂數和時鐘、MD5和SHA-1（hash-wasm）、localStorage、剪貼簿、下載、頁面的網址和語言
├── presentation/   介面要繪製的內容：產生、解析、分頁、說明的頁面和圖解、事件、語言
├── ui/             介面（Svelte）、22種語言的介面文字（words/）、22種語言的說明（explain/）、圖解（figures/）
└── app/            <uuid-generator>元素：index.ts是公開API，不註冊任何東西；main.ts是bundle的進入點
tests/              Vitest：標準的範例、產生後再解析、在文字中尋找UUID、偏好設定和網址、介面文字、說明與圖解
scripts/            檢查所有import都指向內層：ui → presentation → domain ← data
licenses/           最上方圖像的授權條款（CC BY-SA 4.0）
docs/               這些README
index.html          示範頁面
```

只有`ui`和`app`會匯入Svelte；`npm run check`會確認這一點。每種語言的介面文字，鍵和預留位置都與英文相同；
型別檢查和測試也會確認這一點。

## 限制

- 版本2（DCE安全性）不在標準範圍內，因此不會產生；解析時會指出它是哪一種，但不會拆解其內容。
- 版本7、1和6從裝置的時鐘取得時間：時鐘不準，時間就不準。
- 解析版本5或3的UUID只能得知其版本，無法得知產生它所用的命名空間和名稱；不提供以名稱核對UUID的功能。
- 不會還原Microsoft GUID結構的位元組順序：依該順序從位元組複製出的GUID會被解析成另一個UUID。
- 在文字中只會尋找含連字號寫法的UUID；沒有連字號的UUID只有在它就是全部輸入時才會被解析。
  以Base64或十進位數字寫成的UUID無法貼上解析。
- 一次最多產生1,000個UUID，找到的UUID最多列出1,000個。
- 不產生也不解析不是UUID的ID，例如ULID、NanoID、KSUID、Snowflake等。

## 授權條款

MIT，詳見[LICENSE](../LICENSE)。Svelte和hash-wasm的授權條款，都收錄在建置時產生的`THIRD_PARTY_LICENSES.txt`。
最上方的圖像採用 CC BY-SA 4.0 — 請參閱 [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)。
