<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="应用图标"></p>

<h1 align="center">用于网页的UUID生成器</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/zh-hans/services/uuid-generator/">网站</a> · <a href="https://hobbyworker.me/zh-hans/projects/uuid-generator/">博客</a> · <a href="mailto:support@hobbyworker.me">联系我们</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <b>简体中文</b> · <a href="README.zh-Hant.md">繁體中文</a></p>

这是一个Web组件，能生成RFC 9562中所有版本的UUID（版本4、7、1、6、5、3、8，以及Nil UUID和Max UUID），
也能解析粘贴进来的UUID：它是哪个版本和变体、其中记录的时间，以及同一个值的其他格式。粘贴一段日志或任何其他文本，
其中的每个UUID都会被找出来。一切都在浏览器中完成：生成的UUID和粘贴的文本都不会发送到任何地方。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="选择了版本7、数量设为5的UUID生成器，显示的是“生成”标签页：五个开头数字相同、依次递增的版本7 UUID，各带一个复制按钮，下方是“全部复制”和“下载”">
  </picture>
</p>

| 版本      | 生成方式                                                       |
| --------- | -------------------------------------------------------------- |
| 4         | 122个随机比特                                                  |
| 7         | 以毫秒为单位的Unix时间、12比特计数器和随机比特；按生成顺序排序 |
| 1         | 自1582年起以100纳秒为单位计的时间、时钟序列和节点              |
| 6         | 与版本1相同的字段，换成可按时间排序的排列方式                  |
| 5         | 命名空间和名称的SHA-1哈希                                      |
| 3         | 命名空间和名称的MD5哈希                                        |
| 8         | 你自己定的32个十六进制数字，只设置版本和变体比特               |
| Nil · Max | 128比特全为0 · 128比特全为1                                    |

- **生成**：一次最多1,000个。版本7的UUID即使在同一毫秒内也保持生成的顺序：
  时间之后的12比特是一个从随机值开始的计数器（标准第6.2节的第一种方法）。版本1和6使用当前时间、
  随机的时钟序列和随机的节点（而不是设备的MAC地址），并按照第6.10节的规定把多播位设为1。版本5和3使用一个命名空间（DNS、
  URL、OID、X.500或你自己的UUID）和一个名称，同一个名称总是得到同一个UUID。
- **格式**：小写或大写，带或不带连字符，不包裹、用花括号包裹或写成URN。
- **复制与下载**：可以复制单个UUID，也可以把全部UUID按每行一个、加引号并以逗号分隔、JSON数组或SQL `IN (…)`的形式复制；
  还可以下载为.txt、.csv或.json文件。
- **解析**：粘贴一个UUID（大小写均可，带不带连字符均可，也可以用花括号包裹或写成`urn:uuid:…`），即可看到它的版本、变体、
  其中记录的时间（版本1、6和7，以UTC和本地时间显示）、时钟序列和节点，或者得知它是Nil UUID还是Max UUID。
  同一个值还会以七种格式显示，每种都带有复制按钮：小写、大写、花括号、URN、无连字符、Base64和十进制。
- **在文本中查找**：粘贴多行文本或日志，其中所有带连字符写法的UUID都会被找出，并连同版本一起列出；只列出前1,000个，
  其余的只计数。选择其中一个即可解析它。
- **说明**：第三个标签页讲解UUID：什么是UUID、它的结构、各版本一览、该选哪个以及需要注意什么；然后每个版本一页：
  它是什么、何时使用、如何生成、注意事项、按字段给每位数字着色的标准示例，以及它独有的图解（版本4重复的概率、
  版本7如何排序、版本1和6的对照、版本5和3的哈希过程、版本8的比特如何覆盖在你的数字上，
  以及Nil UUID和Max UUID在排序中的位置）。

<p align="center"><img src="../.github/read.png" width="720" alt="粘贴了三行日志的“解析”标签页：找到的三个UUID分别标为v7、v6和v1，第一个的解析结果是版本7 — Unix时间、变体RFC 9562，以及以UTC和本地时间显示的记录的时间，下方是它的七种格式：小写、大写、花括号、URN、无连字符、Base64和十进制"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="打开了版本7的“说明”标签页：左侧是按随机、时间、名称、自定义和特殊值分组的页面列表，右侧是概要表（48比特Unix时间 + 12比特计数器 + 62个随机比特、按生成顺序、RFC 9562 第5.7节、第6.2节），下方是在每个字段下画了彩色线条的标准示例及其字段表"></p>

每个版本的生成和解析都是依据RFC 9562，在这里用TypeScript编写的，并用标准自带的示例（附录A）以及把生成的结果再解析回来、
核对版本、变体和时间的方式做了测试。随机数只来自`crypto.getRandomValues`。
版本3和5的MD5和SHA-1来自[hash-wasm](https://github.com/Daninet/hash-wasm)。

本工具提供22种语言：英语、韩语、日语、中文（简体和繁体）、德语、西班牙语（西班牙和拉丁美洲）、法语、意大利语、
葡萄牙语（葡萄牙和巴西）、荷兰语、瑞典语、波兰语、俄语、土耳其语、阿拉伯语、印地语、泰语、印度尼西亚语和越南语，
并跟随所在页面的语言。其他语言一律显示英语。配色跟随设备的浅色或深色设置；如果页面把自己的设置传给它，则跟随页面的设置。

本仓库的源代码采用 MIT 许可证。顶部的图标仅供展示，它不采用 MIT 许可证，
而是采用 CC BY-SA 4.0 许可证（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)），
用本仓库构建出的文件中也不包含它。

## 试用

UUID生成器在[hobbyworker.me](https://hobbyworker.me/zh-hans/services/uuid-generator/)上运行，22种语言均可使用。

## 运行要求

- 较新的浏览器：Chrome或Edge 111及以上版本、Safari 16.4及以上版本、Firefox 121及以上版本。
- 不与任何外部通信：除了加载自身的文件，工具不发出任何请求。
  Content Security Policy需要允许这些文件和WebAssembly（`script-src 'self' 'wasm-unsafe-eval'`），
  以及元素放进自身影子根（shadow root）的样式（`style-src 'unsafe-inline'`）。没有WebAssembly时，
  版本5和3会提示无法在此页面上计算哈希；其他功能都能正常使用。
- 复制使用浏览器的剪贴板，而页面只有在HTTPS下（或在`localhost`上）才能使用剪贴板。在其他情况下，复制按钮会提示无法复制，
  这时可以手动选中值并复制。

## 构建

```sh
npm install
npm run dev     # 演示页面，端口5194，可切换语言、主题和宽度
npm test        # 单元测试（Vitest）
npm run build   # dist/uuid-generator.js、它的分块（chunk）和THIRD_PARTY_LICENSES.txt
```

构建和测试已在Node.js 24上验证。

`dist/uuid-generator.js`是一个包含Svelte和hash-wasm的ES模块，加载时会注册`<uuid-generator>`。
与它放在一起的是按需加载的分块：英语的说明（`uuid-generator-en-….js`），
以及其他每种语言的界面文字和说明（两个名为`uuid-generator-ko-….js`的文件）。请把它们放在同一个文件夹中，
并随附`THIRD_PARTY_LICENSES.txt`一起发布。

## 使用方法

1. 第一个标签页“**生成**”：工具打开时，已经有一个版本4的UUID。选择“**版本**”后，版本下方的一行会说明该版本是如何生成的，
   旁边的ⓘ会打开说明中该版本的页面。
2. 版本4、7、1和6可以批量生成：“**数量**”最多可设为1,000，“**重新生成**”会生成一组新的UUID。
   “**大写**”“**去掉连字符**”和“**包裹**”（无、花括号`{…}`或URN `urn:uuid:…`）改变它们的写法（URN总是带连字符）。
3. 版本5和3：选择一个“**命名空间**”（DNS（域名）、URL、OID、X.500 DN，或用“**自行输入**”来指定一个命名空间UUID），
   再输入“**名称**”；UUID会随着输入即时显示。版本8：在“**内容**”中输入32个十六进制数字，
   它们会在设置好版本和变体比特后显示出来。Nil和Max始终是同一个值。
4. 每个UUID都有复制按钮。
   “**全部复制**”按旁边所选的格式复制（“**每行一个**”“**加引号、逗号分隔**”“**JSON数组**”或“**SQL IN (…)**”），
   “**下载**”则按旁边所选的文件类型保存：.txt、.csv或.json。
5. 第二个标签页“**解析**”：粘贴一个UUID，或含有UUID的文本。单个值可以是任意大小写，带不带连字符均可，
   也可以用花括号包裹或写成`urn:uuid:…`；在文本中，只查找带连字符写法的UUID。找到多个时，会连同版本一起列出，
   并解析第一个；选择另一个即可解析它。
6. 解析的内容：“**版本**”和“**变体**”，版本1、6和7的“**记录的时间**”（UTC和本地时间），
   版本1和6的“**时钟序列**”和“**节点**”（并说明节点是随机生成的，还是可能为MAC地址），以及“**其他格式**”：
   同一个UUID的小写、大写、花括号、URN、无连字符、Base64和十进制写法，每种都带有复制按钮。
7. 第三个标签页“**说明**”列出各个页面（最前面是“**什么是UUID**”，然后是各个版本），并显示所选的页面。
   “生成”标签页上的ⓘ会打开所选版本的页面。

## 在页面中使用

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

该元素没有自己特有的属性。

- 语言取自元素的`lang`，没有时取最近的祖先元素的`lang`（通常是`<html lang>`），并随之变化。
  只有在没有任何元素声明语言时，才使用浏览器的语言。支持的语言有`en` `ko` `ja` `zh-hans` `zh-hant` `id`
  `es`（西班牙）`es-419`（拉丁美洲）`fr` `pt`（葡萄牙）`pt-br`（巴西）`vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr`
  `hi`；`zh-TW`、`pt-BR`这样的标签会映射到对应的语言。在阿拉伯语中，工具从右到左排版，UUID、数字和代码则保持从左到右；
  说明中的图表不做镜像翻转。
- 浅色还是深色由CSS的`color-scheme`决定，默认跟随设备的设置。要跟随页面的深色模式，请为元素指定`color-scheme`：
  `uuid-generator { color-scheme: inherit; }`会沿用页面的值，
  也可以在页面处于深色时使用`uuid-generator { color-scheme: dark; }`。
  不支持`light-dark()`的浏览器（123之前的Chrome和Edge、120之前的Firefox、17.5之前的Safari）显示浅色配色。
- 元素会占满容器给它的宽度，宽度较窄时会重新排列。
- `localStorage`中只保存一项，即`uuid-generator:preferences`：版本、数量、大写、去掉连字符、包裹方式、复制格式、
  文件类型、命名空间的种类，以及上次使用的标签页。生成或粘贴的UUID、名称、输入的命名空间UUID和版本8的数字都不会保存。
  再次打开工具时，会立即按该版本生成该数量的UUID（版本5、3和8会等待输入）。
- 页面地址表明打开的是哪个标签页：`?tab=generate`、`?tab=read`或`?tab=explain`；`&version=v7`（`v4` `v7` `v1` `v6` `v5`
  `v3` `v8` `nil` `max`）会在“生成”标签页中选择该版本，或打开说明中该版本的页面，因此两者都可以被链接。没有`tab`时，
  打开上次使用的标签页。元素用`history.replaceState`写入这两个参数，其他参数保持原样。输入或粘贴的内容绝不会写入地址。
- 用户的操作会作为一个冒泡且composed的`uuid-generator`事件发出。它的`detail`中只有类型和数字，不会有生成或粘贴的UUID、
  名称、输入的命名空间或版本8的数字：

  | `detail.type` | 发送时机                                                                                                                                             | 其他字段                                                                                                                                                                                           |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `generate`    | 因用户的操作而生成UUID时：选择了版本、更改了数量、点击了“**重新生成**”；对于版本5、3和8，在输入内容保持1.5秒不变后发送。工具打开时生成的那一个不发送 | `version`（`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`）、`count`（生成的UUID数量）                                                                                                             |
  | `copy`        | 复制一个或全部UUID时                                                                                                                                 | `target`（`one` `all`）、`shape`（`lines` `quoted` `json` `sql`，或`one`）、`count`（复制的UUID数量）                                                                                              |
  | `download`    | 下载UUID时                                                                                                                                           | `format`（`txt` `csv` `json`）、`count`                                                                                                                                                            |
  | `option`      | 更改“生成”标签页上的设置时                                                                                                                           | `option`（`upper` `hyphens` `wrap` `list` `file` `namespace`）、`value`（更改后的值：开关为`true`或`false`，或者是`none` `braces` `urn`、复制格式、文件类型，或`dns` `url` `oid` `x500` `custom`） |
  | `read`        | 解析粘贴的文本时，在文本保持1.5秒不变后发送                                                                                                          | `count`（找到的UUID数量，没有则为`0`）、`version`（第一个UUID的类型：`v1` … `v8`、`v0`、`v9` … `v15`、`nil`、`max`、`other-variant`或`none`）                                                      |
  | `copy_form`   | 复制已解析UUID的某种格式时                                                                                                                           | `form`（`lower` `upper` `braces` `urn` `hex` `base64` `decimal`）                                                                                                                                  |
  | `tab`         | 选择标签页时                                                                                                                                         | `tab`（`generate` `read` `explain`）                                                                                                                                                               |
  | `explain`     | 请求打开说明中某个版本的页面时                                                                                                                       | `version`                                                                                                                                                                                          |

  `EVENT`、`TAG`、`LANGUAGES`、`isRightToLeft`以及`UuidEvent`和`Language`类型均已导出。

自行构建时，可以给工具加上两个部分。`buttonRowItem()`返回一个Svelte组件，绘制在标签页那一行的末尾；
`footer()`返回的组件绘制在最底部。两者都会收到当前显示的语言（`{ language }`），并位于工具的影子根之内，使用工具的配色：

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

`src/app/index.ts`不注册任何元素，因此子类可以使用`uuid-generator`这个名称。
源码使用了`vite.config.ts`中设置的路径别名（`$domain`、`$data`、`$presentation`、`$ui`）；
编译这些源码的构建也需要同样的别名。

## 结构

```
src/
├── domain/         逐比特生成和解析UUID（每个版本的结构、时间、版本7的计数器、命名空间）、在文本中查找UUID、复制格式和文件、偏好设置（无输入输出）
├── data/           浏览器的随机数和时钟、MD5和SHA-1（hash-wasm）、localStorage、剪贴板、下载、页面的地址和语言
├── presentation/   界面要绘制的内容：生成、解析、标签页、说明的页面和图解、事件、语言
├── ui/             界面（Svelte）、22种语言的界面文字（words/）、22种语言的说明（explain/）、图解（figures/）
└── app/            <uuid-generator>元素：index.ts是公开API，不注册任何元素；main.ts是打包入口
tests/              Vitest：标准的示例、生成后再解析、在文本中查找UUID、偏好设置和地址、界面文字、说明和图解
scripts/            检查所有import都指向内层：ui → presentation → domain ← data
licenses/           顶部图标的许可证（CC BY-SA 4.0）
docs/               这些README
index.html          演示页面
```

只有`ui`和`app`导入Svelte；`npm run check`负责检查这一点。每种语言的界面文字都与英语有相同的键和占位符；
这一点同样由类型检查和测试来保证。

## 限制

- 版本2（DCE安全）不在标准范围内，因此不生成；解析时会指出它是哪一种，但不拆解其内容。
- 版本7、1和6从设备的时钟获取时间：时钟不准，时间就不准。
- 解析版本5或3的UUID只能得知其版本，无法得知生成它所用的命名空间和名称；不提供用名称核对UUID的功能。
- 不还原Microsoft GUID结构的字节顺序：按该顺序从字节中复制出的GUID会被解析为另一个UUID。
- 在文本中只查找带连字符写法的UUID；不带连字符的UUID只有在它就是全部输入时才会被解析。
  以Base64或十进制数写成的UUID无法粘贴解析。
- 一次最多生成1,000个UUID，找到的UUID最多列出1,000个。
- 不生成也不解析不是UUID的ID，例如ULID、NanoID、KSUID、Snowflake等。

## 许可证

MIT，详见[LICENSE](../LICENSE)。Svelte和hash-wasm的许可证都在构建时生成的`THIRD_PARTY_LICENSES.txt`中。
顶部的图标采用 CC BY-SA 4.0 — 参见 [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)。
