<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="アプリアイコン"></p>

<h1 align="center">Web向けUUID生成ツール</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ja/services/uuid-generator/">Webサイト</a> · <a href="https://hobbyworker.me/ja/projects/uuid-generator/">ブログ</a> · <a href="mailto:support@hobbyworker.me">お問い合わせ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <b>日本語</b> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

RFC 9562にあるすべてのバージョンのUUID（バージョン4、7、1、6、5、3、8と、Nil UUID・Max UUID）を生成し、
貼り付けたUUIDを読み取るWebコンポーネントです。読み取ると、どのバージョン・バリアントか、記録された時刻、
同じ値のほかの形式がわかります。ログなどのテキストを貼り付けると、その中にあるUUIDをすべて見つけます。
すべての処理はブラウザー内で行われ、生成したUUIDや貼り付けたテキストがどこかへ送信されることはありません。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="バージョン7を選び、個数を5にしたUUID生成ツールの「生成」タブ。先頭の桁が共通で順に大きくなるバージョン7のUUIDが5つ並び、それぞれにコピーボタンがあり、その下に「すべてコピー」と「ダウンロード」がある">
  </picture>
</p>

| バージョン | 生成方法                                                                               |
| ---------- | -------------------------------------------------------------------------------------- |
| 4          | ランダムな122ビット                                                                    |
| 7          | ミリ秒単位のUnix時間、12ビットのカウンター、ランダムなビット。生成した順にソートされる |
| 1          | 1582年からの100ナノ秒単位の時刻、クロックシーケンス、ノード                            |
| 6          | バージョン1と同じフィールドを、時刻順にソートされるように並べたもの                    |
| 5          | 名前空間と名前のSHA-1ハッシュ                                                          |
| 3          | 名前空間と名前のMD5ハッシュ                                                            |
| 8          | 自分で決めた16進数32桁に、バージョンとバリアントのビットだけを設定したもの             |
| Nil · Max  | 128ビットすべてが0 · 128ビットすべてが1                                                |

- **生成**：一度に1,000個まで生成できます。バージョン7のUUIDは、同じミリ秒の中でも生成した順序を保ちます。
  時刻の後ろの12ビットが、ランダムな値から始まるカウンターになっているためです（規格の6.2節にある1つ目の方法）。
  バージョン1と6は、現在時刻、ランダムなクロックシーケンス、ランダムなノードから生成します。
  ノードはデバイスのMACアドレスではなく、6.10節のとおりマルチキャストビットを1にしています。バージョン5と3は、
  名前空間（DNS、URL、OID、X.500、または自分で指定したUUID）と名前から生成し、同じ名前からは常に同じUUIDが得られます。
- **形式**：小文字か大文字か、ハイフンの有無、そのまま・波括弧で囲む・URNの形を選べます。
- **コピーとダウンロード**：UUIDを1つだけ、またはすべてを、1行に1つずつ、引用符付きのカンマ区切り、JSON配列、
  SQLの`IN (…)`のいずれかの形でコピーできます。.txt、.csv、.jsonのファイルとしてダウンロードすることもできます。
- **読み取り**：UUIDを、大文字・小文字やハイフンの有無を問わず、波括弧で囲んだ形や`urn:uuid:…`の形でも貼り付けると、
  そのバージョン、バリアント、記録された時刻（バージョン1、6、7。UTCと現地時刻）、
  クロックシーケンスとノードを表示します。Nil UUIDやMax UUIDであれば、そう示します。同じ値は7つの形式（小文字、大文字、
  波括弧、URN、ハイフンなし、Base64、10進数）でも表示し、それぞれにコピーボタンがあります。
- **テキストから検出**：複数行のテキストやログを貼り付けると、その中にハイフン付きで書かれたUUIDをすべて見つけ、
  バージョンとともに一覧にします。一覧に出すのは最初の1,000個までで、残りは数だけを示します。1つを選ぶと、
  それを読み取ります。
- **解説**：3つ目のタブでUUIDを解説します。UUIDとは何か、値の構成、バージョンの一覧、どれを選ぶか、注意点に続いて、
  バージョンごとに1ページずつ、どんなものでいつ使うか、生成のしくみ、注意点、各桁をフィールドごとに色分けした規格の例、
  そしてそのバージョン独自の図（バージョン4が重複する確率、バージョン7のソートのされ方、バージョン1と6の比較、
  バージョン5と3のハッシュの流れ、入力した桁に重ねるバージョン8のビット、
  Nil UUIDとMax UUIDがソートされる位置）を載せています。

<p align="center"><img src="../.github/read.png" width="720" alt="ログを3行貼り付けた「読み取り」タブ。見つかった3つのUUIDにv7、v6、v1の印が付き、最初のUUIDの読み取り結果（バージョン7 — Unix時間、バリアントRFC 9562、UTCと現地時刻で示した記録された時刻）の下に、小文字、大文字、波括弧、URN、ハイフンなし、Base64、10進数の7つの形式が並んでいる"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="バージョン7を開いた「解説」タブ。左に、ランダム、時刻、名前、カスタム、特別な値に分けたページの一覧、右に要点の表（Unix時間48ビット + カウンター12ビット + ランダムな62ビット、生成順、RFC 9562 5.7節・6.2節）があり、その下に、フィールドごとに色の線を引いた規格の例と、そのフィールドの表がある"></p>

すべてのバージョンの生成と読み取りは、RFC 9562をもとに、このリポジトリにTypeScriptで実装しています。テストには、
規格自身に載っている例（付録A）を使い、生成したものを読み取ってバージョン、バリアント、
時刻が元のとおりになることも確かめています。乱数は`crypto.getRandomValues`だけから得ています。
バージョン3と5のMD5とSHA-1は、[hash-wasm](https://github.com/Daninet/hash-wasm)のものです。

このツールは22言語に対応しています。英語、韓国語、日本語、中国語（簡体字・繁体字）、ドイツ語、
スペイン語（スペイン・ラテンアメリカ）、フランス語、イタリア語、ポルトガル語（ポルトガル・ブラジル）、オランダ語、
スウェーデン語、ポーランド語、ロシア語、トルコ語、アラビア語、ヒンディー語、タイ語、インドネシア語、ベトナム語です。
表示言語は、置かれたページの言語に従います。それ以外の言語では英語で表示されます。
配色はデバイスのライト／ダーク設定に従い、ページが自身の設定を渡した場合はページの設定に従います。

このリポジトリのソースはMITライセンスです。冒頭のアイコンは紹介のために置いた画像で、
MITライセンスではなくCC BY-SA 4.0です（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)）。
このリポジトリからビルドしたものには含まれません。

## 試してみる

UUID生成ツールは[hobbyworker.me](https://hobbyworker.me/ja/services/uuid-generator/)で公開しており、
22言語すべてで使えます。

## 動作要件

- 最新のブラウザー：ChromeまたはEdge 111以降、Safari 16.4以降、Firefox 121以降。
- 外部への通信はありません。ツールは、自身のファイルを読み込む以外のリクエストを送りません。
  Content Security Policyでは、これらのファイルとWebAssembly（`script-src 'self' 'wasm-unsafe-eval'`）、
  要素が自身のシャドウルートに入れるスタイル（`style-src 'unsafe-inline'`）を許可する必要があります。
  WebAssemblyが使えない場合、バージョン5と3はこのページではハッシュを計算できないと表示しますが、
  それ以外はすべて動作します。
- コピーにはブラウザーのクリップボードを使います。ページがクリップボードを使えるのは、
  HTTPS（または`localhost`）の場合だけです。それ以外では、コピーボタンはコピーできなかったことを表示します。その場合は、
  値を選択して手動でコピーできます。

## ビルド

```sh
npm install
npm run dev     # デモページ（ポート5194）。言語、テーマ、幅を切り替えられる
npm test        # 単体テスト（Vitest）
npm run build   # dist/uuid-generator.js、そのチャンク、THIRD_PARTY_LICENSES.txt
```

ビルドとテストはNode.js 24で確認しています。

`dist/uuid-generator.js`はSvelteとhash-wasmを含むESモジュールで、読み込まれると`<uuid-generator>`を登録します。
その隣に、必要になったときに読み込まれるチャンクがあります。英語の解説（`uuid-generator-en-….js`）と、
英語以外の各言語の文言と解説（`uuid-generator-ko-….js`という名前のファイルが2つ）です。
これらを1つのフォルダーにまとめて置き、`THIRD_PARTY_LICENSES.txt`も一緒に配布してください。

## 使い方

1. 1つ目のタブ「**生成**」：ツールを開いた時点で、バージョン4のUUIDが1つ生成されています。「**バージョン**」を選ぶと、
   バージョンの下の行にそのバージョンの生成方法が表示され、その横のⓘを押すと、
   解説にあるそのバージョンのページが開きます。
2. バージョン4、7、1、6は、まとめて生成できます。「**個数**」には1,000まで指定でき、
   「**もう一度生成**」を押すと新しい組を生成します。「**大文字**」、「**ハイフンなし**」、「**囲み**」（なし、
   波括弧`{…}`、URN `urn:uuid:…`）で書き方を変えられます（URNには常にハイフンが入ります）。
3. バージョン5と3：「**名前空間**」を選び（DNS（ドメイン名）、URL、OID、X.500 DN、
   または名前空間UUIDを指定する「**直接入力**」）、「**名前**」を入力すると、入力に合わせてUUIDが表示されます。
   バージョン8：「**内容**」に16進数32桁を入力すると、バージョンとバリアントのビットを設定して表示します。
   NilとMaxは常に同じ値です。
4. UUIDごとにコピーボタンがあります。「**すべてコピー**」は、その横で選んだ形式（「**1行に1つ**」、
   「**引用符付き・カンマ区切り**」、「**JSON配列**」、「**SQL IN (…)**」）でコピーし、「**ダウンロード**」は、
   その横で選んだファイル形式（.txt、.csv、.json）で保存します。
5. 2つ目のタブ「**読み取り**」：UUID、またはUUIDを含むテキストを貼り付けます。値が1つだけなら、
   大文字・小文字やハイフンの有無を問わず、波括弧で囲んだ形でも`urn:uuid:…`の形でもかまいません。テキストの中からは、
   ハイフン付きで書かれたUUIDを見つけます。複数ある場合は、バージョンとともに一覧にし、最初のものを読み取ります。
   別のものを選ぶと、それを読み取ります。
6. 読み取る内容：「**バージョン**」と「**バリアント**」、バージョン1、6、7の「**記録された時刻**」（UTCと現地時刻）、
   バージョン1と6の「**クロックシーケンス**」と「**ノード**」（ノードがランダムに生成されたものか、
   MACアドレスの可能性があるかも示します）、そして「**ほかの形式**」です。「ほかの形式」は、同じUUIDを小文字、大文字、
   波括弧、URN、ハイフンなし、Base64、10進数で表したもので、それぞれにコピーボタンがあります。
7. 3つ目のタブ「**解説**」は、ページの一覧（先頭は「**UUIDとは**」、続いて各バージョン）と、選んだページを表示します。
   「生成」タブのⓘは、選んでいるバージョンのページを開きます。

## ページに組み込む

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

この要素に独自の属性はありません。

- 言語は、要素の`lang`、なければ最も近い祖先の`lang`（通常は`<html lang>`）で決まり、その値が変われば切り替わります。
  どの要素にも指定がない場合に限り、ブラウザーの言語を使います。対応する言語は`en` `ko` `ja` `zh-hans` `zh-hant` `id`
  `es`（スペイン）`es-419`（ラテンアメリカ）`fr` `pt`（ポルトガル）`pt-br`（ブラジル）`vi` `de` `it` `pl` `ru` `th` `ar`
  `nl` `sv` `tr` `hi`で、`zh-TW`や`pt-BR`のようなタグは対応する言語に読み替えます。アラビア語では、
  ツールは右から左へ配置され、UUID、数字、コードは左から右のままです。解説のグラフは左右反転しません。
- ライトかダークかはCSSの`color-scheme`で決まり、既定ではデバイスの設定に従います。ページのダークモードに合わせるには、
  要素に`color-scheme`を指定します。`uuid-generator { color-scheme: inherit; }`ならページの値を引き継ぎます。
  ページがダークの間だけ`uuid-generator { color-scheme: dark; }`を指定する方法もあります。
  `light-dark()`に対応していないブラウザー（123より前のChromeとEdge、120より前のFirefox、17.5より前のSafari）では、
  ライトの配色で表示されます。
- 要素はコンテナーから与えられた幅いっぱいに広がり、幅が狭いときは配置を変えます。
- `localStorage`に保存する項目は`uuid-generator:preferences`の1つだけです。中身は、バージョン、個数、大文字、
  ハイフンなし、囲み、コピーの形式、ファイル形式、名前空間の種類、最後に使ったタブです。生成したUUIDや貼り付けたUUID、
  名前、入力した名前空間UUID、バージョン8の16進数は保存しません。ツールを再び開くと、そのバージョンで、
  その個数のUUIDをすぐに生成します（バージョン5、3、8は入力を待ちます）。
- どのタブを開いているかは、ページのURLに表れます。`?tab=generate`、`?tab=read`、`?tab=explain`です。`&version=v7`（`v4`
  `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`）は、「生成」タブではそのバージョンを選び、
  解説ではそのバージョンのページを開くので、どちらにもリンクできます。`tab`がなければ、最後に使ったタブが開きます。
  要素はこの2つのパラメーターを`history.replaceState`で書き込み、ほかのパラメーターはそのままにします。
  入力した内容や貼り付けた内容をURLに入れることはありません。
- 利用者が行った操作は、バブリングするcomposedな`uuid-generator`イベントとして通知されます。
  `detail`に入るのは種別と数値だけで、生成したUUIDや貼り付けたUUID、名前、入力した名前空間、
  バージョン8の16進数が入ることはありません。

  | `detail.type` | 送信されるタイミング                                                                                                                                                                                             | そのほかのフィールド                                                                                                                                                                                               |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `generate`    | 利用者の操作でUUIDが生成されたとき（バージョンを選んだ、個数を変えた、「**もう一度生成**」を押した）。バージョン5、3、8では、入力内容が1.5秒間変わらなかったとき。ツールを開いたときに生成されるものでは送らない | `version`（`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`）、`count`（生成したUUIDの数）                                                                                                                           |
  | `copy`        | UUIDを1つ、またはすべてコピーしたとき                                                                                                                                                                            | `target`（`one` `all`）、`shape`（`lines` `quoted` `json` `sql`、または`one`）、`count`（コピーしたUUIDの数）                                                                                                      |
  | `download`    | UUIDをダウンロードしたとき                                                                                                                                                                                       | `format`（`txt` `csv` `json`）、`count`                                                                                                                                                                            |
  | `option`      | 「生成」タブの設定を変更したとき                                                                                                                                                                                 | `option`（`upper` `hyphens` `wrap` `list` `file` `namespace`）、`value`（変更後の値。スイッチの場合は`true`か`false`、または`none` `braces` `urn`、コピーの形式、ファイル形式、`dns` `url` `oid` `x500` `custom`） |
  | `read`        | 貼り付けたテキストを読み取ったとき。1.5秒間変更がなかった時点で送信                                                                                                                                              | `count`（見つかったUUIDの数。なければ`0`）、`version`（最初のUUIDの種類。`v1` … `v8`、`v0`、`v9` … `v15`、`nil`、`max`、`other-variant`、または`none`）                                                            |
  | `copy_form`   | 読み取ったUUIDの形式の1つをコピーしたとき                                                                                                                                                                        | `form`（`lower` `upper` `braces` `urn` `hex` `base64` `decimal`）                                                                                                                                                  |
  | `tab`         | タブを選択したとき                                                                                                                                                                                               | `tab`（`generate` `read` `explain`）                                                                                                                                                                               |
  | `explain`     | 解説で、あるバージョンのページが求められたとき                                                                                                                                                                   | `version`                                                                                                                                                                                                          |

  `EVENT`、`TAG`、`LANGUAGES`、`isRightToLeft`と、`UuidEvent`型、`Language`型をエクスポートしています。

独自のビルドを作れば、ツールに2つの部品を追加できます。`buttonRowItem()`はタブの並びの末尾に、
`footer()`は最下部に描画するSvelteコンポーネントを返します。
どちらのコンポーネントも表示中の言語（`{ language }`）を受け取り、ツールのシャドウルートの中に、
ツールの配色で描画されます。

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

`src/app/index.ts`は何も登録しないので、サブクラスが`uuid-generator`という名前を使えます。
ソースは`vite.config.ts`で設定したパスエイリアス（`$domain`、`$data`、`$presentation`、`$ui`）を使って書かれているため、
これをコンパイルするビルドにも同じエイリアスが必要です。

## 構成

```
src/
├── domain/         UUIDのビット単位での生成と読み取り（各バージョンの構成、時刻、バージョン7のカウンター、名前空間）、テキスト中のUUIDの検出、コピーの形式とファイル、設定（入出力なし）
├── data/           ブラウザーの乱数と時計、MD5とSHA-1（hash-wasm）、localStorage、クリップボード、ダウンロード、ページのURLと言語
├── presentation/   UIが描画する内容：生成、読み取り、タブ、解説のページと図、イベント、言語
├── ui/             UI（Svelte）、22言語の文言（words/）、22言語の解説（explain/）、図（figures/）
└── app/            <uuid-generator>要素。index.tsは公開APIで何も登録しない。main.tsはバンドルのエントリーポイント
tests/              Vitest：規格の例、生成と読み取り直し、テキスト中のUUIDの検出、設定とURL、文言、解説、図
scripts/            すべてのimportが内側を向いていることの検査：ui → presentation → domain ← data
licenses/           冒頭のアイコンのライセンス（CC BY-SA 4.0）
docs/               これらのREADME
index.html          デモページ
```

Svelteをimportするのは`ui`と`app`だけで、`npm run check`がこれを検査します。各言語の文言は、
英語と同じキーとプレースホルダーを持ちます。こちらも型チェックとテストが検査します。

## 制限事項

- バージョン2（DCEセキュリティ）は規格の対象外のため、生成しません。読み取った場合は、その名前は示しますが、
  中身は分解しません。
- バージョン7、1、6は、デバイスの時計から時刻を取得します。時計がずれていると、時刻もずれます。
- バージョン5や3のUUIDを読み取ってわかるのはバージョンで、生成元の名前空間と名前はわかりません。
  UUIDを名前と照合する機能はありません。
- MicrosoftのGUID構造のバイト順は元に戻しません。その順序のバイト列からコピーしたGUIDは、別のUUIDとして読み取られます。
- テキストの中から見つけるのは、ハイフン付きで書かれたUUIDだけです。ハイフンのないUUIDは、
  入力全体がそのUUIDだけの場合に限り読み取ります。Base64や10進数で書かれたUUIDを貼り付けて読み取ることはできません。
- 一度に生成できるのは1,000個までで、見つかったUUIDも1,000個まで一覧に表示します。
- UUIDではないID（ULID、NanoID、KSUID、Snowflakeなど）は、生成も読み取りもしません。

## ライセンス

MITライセンスです。[LICENSE](../LICENSE)を参照してください。Svelteとhash-wasmのライセンスは、
ビルド時に生成される`THIRD_PARTY_LICENSES.txt`にあります。冒頭のアイコンはCC BY-SA 4.0 —
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)を参照してください。
