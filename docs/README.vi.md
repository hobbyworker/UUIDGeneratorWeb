<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Biểu tượng ứng dụng"></p>

<h1 align="center">Trình tạo UUID cho web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/vi/services/uuid-generator/">Trang web</a> · <a href="https://hobbyworker.me/vi/projects/uuid-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Liên hệ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <b>Tiếng Việt</b> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Một web component tạo UUID thuộc mọi phiên bản trong RFC 9562 — các phiên bản 4, 7, 1, 6, 5, 3 và 8, cùng UUID Nil và
UUID Max — và đọc các UUID được dán vào: UUID thuộc phiên bản và biến thể nào, thời gian được ghi trong đó, và cùng
giá trị đó ở các dạng khác. Dán một đoạn nhật ký (log) hay bất kỳ văn bản nào khác, mọi UUID trong đó đều được tìm ra.
Mọi thứ diễn ra trong trình duyệt: các UUID đã tạo và văn bản đã dán không bao giờ được gửi đi đâu.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Trình tạo UUID ở thẻ “Tạo” với phiên bản 7 được chọn và Số lượng đặt là 5: năm UUID phiên bản 7 có chung các chữ số đầu và tăng dần, mỗi UUID có một nút sao chép, nằm trên Sao chép tất cả và Tải xuống">
  </picture>
</p>

| Phiên bản | Cách tạo                                                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------------------- |
| 4         | 122 bit ngẫu nhiên                                                                                                  |
| 7         | thời gian Unix tính bằng mili giây, một bộ đếm 12 bit và các bit ngẫu nhiên — sắp xếp theo thứ tự các UUID được tạo |
| 1         | thời gian tính theo bước 100 nano giây kể từ năm 1582, một chuỗi đồng hồ và một nút                                 |
| 6         | cùng các trường như phiên bản 1, được bố trí để các UUID sắp xếp theo thời gian                                     |
| 5         | mã băm SHA-1 của một không gian tên và một tên                                                                      |
| 3         | mã băm MD5 của một không gian tên và một tên                                                                        |
| 8         | 32 chữ số thập lục phân của riêng bạn, chỉ đặt các bit phiên bản và biến thể                                        |
| Nil · Max | cả 128 bit đều là 0 · cả 128 bit đều là 1                                                                           |

- **Tạo** — tối đa 1.000 UUID mỗi lần. Các UUID phiên bản 7 giữ đúng thứ tự được tạo ngay cả trong cùng một mili giây:
  12 bit sau phần thời gian là một bộ đếm bắt đầu từ một giá trị ngẫu nhiên (phương pháp thứ nhất trong mục 6.2 của
  tiêu chuẩn). Phiên bản 1 và 6 lấy thời gian hiện tại, một chuỗi đồng hồ ngẫu nhiên và một nút ngẫu nhiên — không
  phải địa chỉ MAC của thiết bị — với bit multicast được đặt, đúng như mục 6.10 quy định. Phiên bản 5 và 3 nhận một
  không gian tên — DNS, URL, OID, X.500 hoặc một UUID của riêng bạn — và một tên, và cùng một tên luôn cho ra cùng một
  UUID.
- **Dạng viết** — chữ thường hoặc chữ hoa, có hoặc không có dấu gạch nối, để trần, bao trong dấu ngoặc nhọn hoặc dưới
  dạng URN.
- **Sao chép và tải xuống** — sao chép một UUID, hoặc tất cả: mỗi dòng một giá trị, trong dấu nháy và phân cách bằng
  dấu phẩy, dưới dạng mảng JSON hoặc dạng SQL `IN (…)`; tải xuống dưới dạng tệp .txt, .csv hoặc .json.
- **Đọc** — dán một UUID, viết hoa hay viết thường đều được, có hoặc không có dấu gạch nối, trong dấu ngoặc nhọn hoặc
  dạng `urn:uuid:…`, rồi xem phiên bản, biến thể, thời gian được ghi trong đó (phiên bản 1, 6 và 7, theo UTC và theo
  giờ địa phương), chuỗi đồng hồ và nút, hoặc việc đó là UUID Nil hay UUID Max. Cùng giá trị đó được hiển thị ở bảy
  dạng, mỗi dạng có một nút sao chép: chữ thường, chữ hoa, dấu ngoặc nhọn, URN, không có dấu gạch nối, Base64 và thập
  phân.
- **Tìm trong văn bản** — dán nhiều dòng hoặc một đoạn nhật ký, mọi UUID viết có dấu gạch nối trong đó đều được tìm ra
  và liệt kê kèm phiên bản; 1.000 UUID đầu tiên được liệt kê, phần còn lại được đếm. Chọn một UUID để đọc.
- **Giải thích** — thẻ thứ ba giải thích về UUID: UUID là gì, được bố trí ra sao, tổng quan các phiên bản, nên chọn
  phiên bản nào và cần lưu ý gì, rồi mỗi phiên bản một trang — đó là gì và khi nào dùng, được tạo ra sao, cần lưu ý
  gì, ví dụ của tiêu chuẩn với mỗi chữ số được tô màu theo trường của nó, và một hình minh họa riêng (khả năng phiên
  bản 4 bị trùng, cách phiên bản 7 được sắp xếp, phiên bản 1 và 6 đặt cạnh nhau, quá trình băm của phiên bản 5 và 3,
  các bit của phiên bản 8 được đặt lên các chữ số của bạn, và vị trí của UUID Nil và Max khi sắp xếp).

<p align="center"><img src="../.github/read.png" width="720" alt="Thẻ “Đọc” với ba dòng nhật ký đã được dán vào: ba UUID tìm thấy, được đánh dấu v7, v6 và v1, và UUID đầu tiên được đọc — phiên bản 7, Thời gian Unix; biến thể RFC 9562; thời gian được ghi, theo UTC và theo giờ địa phương — nằm trên bảy dạng của nó: chữ thường, chữ hoa, dấu ngoặc nhọn, URN, không có dấu gạch nối, Base64 và thập phân"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Thẻ “Giải thích” đang mở ở phiên bản 7: danh sách các trang ở bên trái, chia thành các nhóm Ngẫu nhiên, Thời gian, Tên, Tùy chỉnh và Giá trị đặc biệt, còn bên phải là bảng thông tin cơ bản — 48 bit thời gian Unix, một bộ đếm 12 bit và 62 bit ngẫu nhiên; theo thứ tự tạo; RFC 9562, mục 5.7 và 6.2 — nằm trên ví dụ của tiêu chuẩn với một đường màu dưới mỗi trường và bảng các trường của nó"></p>

Mọi phiên bản đều được tạo và đọc tại đây bằng TypeScript dựa theo RFC 9562, và được kiểm thử với chính các ví dụ của
tiêu chuẩn (Phụ lục A) cũng như bằng cách đọc lại những gì đã tạo — phiên bản, biến thể và thời gian. Số ngẫu nhiên
chỉ lấy từ `crypto.getRandomValues`. MD5 và SHA-1 của phiên bản 3 và 5 là của
[hash-wasm](https://github.com/Daninet/hash-wasm).

Công cụ hỗ trợ 22 ngôn ngữ — tiếng Anh, tiếng Hàn, tiếng Nhật, tiếng Trung (Giản thể và Phồn thể), tiếng Đức, tiếng
Tây Ban Nha (Tây Ban Nha và Mỹ Latinh), tiếng Pháp, tiếng Ý, tiếng Bồ Đào Nha (Bồ Đào Nha và Brazil), tiếng Hà Lan,
tiếng Thụy Điển, tiếng Ba Lan, tiếng Nga, tiếng Thổ Nhĩ Kỳ, tiếng Ả Rập, tiếng Hindi, tiếng Thái, tiếng Indonesia và
tiếng Việt — và hiển thị theo ngôn ngữ của trang chứa nó. Với các ngôn ngữ khác, công cụ hiển thị bằng tiếng Anh. Màu
sắc theo thiết lập sáng hoặc tối của thiết bị, hoặc theo thiết lập của chính trang khi trang truyền thiết lập đó cho
công cụ.

Mã nguồn trong kho này được cấp phép MIT. Biểu tượng ở đầu trang chỉ để minh họa: biểu tượng này không thuộc phạm vi
giấy phép MIT mà được cấp phép CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), và không
có trong các bản build từ kho này.

## Dùng thử

Trình tạo UUID chạy trên [hobbyworker.me](https://hobbyworker.me/vi/services/uuid-generator/), với đủ 22 ngôn ngữ.

## Yêu cầu

- Trình duyệt phiên bản mới: Chrome hoặc Edge 111 trở lên, Safari 16.4 trở lên, Firefox 121 trở lên.
- Không kết nối tới đâu cả: công cụ không gửi yêu cầu nào ngoài việc tải các tệp của chính nó. Content Security Policy
  phải cho phép các tệp đó và WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`) cùng các style mà phần tử đặt vào
  shadow root của chính nó (`style-src 'unsafe-inline'`). Khi không có WebAssembly, phiên bản 5 và 3 sẽ báo rằng không
  thể tính mã băm trên trang; mọi thứ khác vẫn hoạt động.
- Việc sao chép dùng clipboard của trình duyệt, thứ mà trang chỉ có được qua HTTPS (hoặc trên `localhost`). Ở nơi
  khác, nút sao chép sẽ báo không sao chép được, và có thể tự chọn giá trị rồi sao chép thủ công.

## Build

```sh
npm install
npm run dev     # trang demo ở cổng 5194, có nút chuyển ngôn ngữ, chủ đề và chiều rộng
npm test        # kiểm thử đơn vị (Vitest)
npm run build   # dist/uuid-generator.js, các chunk của nó và THIRD_PARTY_LICENSES.txt
```

Việc build và kiểm thử đã được kiểm tra với Node.js 24.

`dist/uuid-generator.js` là một ES module có kèm Svelte và hash-wasm và đăng ký `<uuid-generator>` khi được tải. Bên
cạnh nó là các chunk, được tải khi cần: phần giải thích bằng tiếng Anh (`uuid-generator-en-….js`), và với mỗi ngôn
ngữ khác là chuỗi giao diện cùng phần giải thích của ngôn ngữ đó (hai tệp có tên `uuid-generator-ko-….js`). Hãy để
tất cả trong cùng một thư mục, và phát hành `THIRD_PARTY_LICENSES.txt` cùng với chúng.

## Cách dùng

1. **Tạo**, thẻ đầu tiên: khi mở công cụ, một UUID phiên bản 4 đã có sẵn. Chọn một **Phiên bản**; dòng bên dưới các
   phiên bản cho biết phiên bản đó được tạo ra sao, và ⓘ bên cạnh mở trang của phiên bản đó trong phần giải thích.
2. Phiên bản 4, 7, 1 và 6 có thể tạo hàng loạt: **Số lượng** nhận tối đa 1.000, và **Tạo lại** tạo một loạt mới.
   **Chữ hoa**, **Bỏ dấu gạch nối** và **Bao quanh** — không, dấu ngoặc nhọn `{…}` hoặc URN `urn:uuid:…` — thay đổi
   cách viết các UUID (URN luôn có dấu gạch nối).
3. Phiên bản 5 và 3: chọn một **Không gian tên** — DNS (tên miền), URL, OID, X.500 DN, hoặc **Tự nhập** để đưa vào
   một UUID làm không gian tên — và nhập một **Tên**; UUID hiện ra ngay khi bạn nhập. Phiên bản 8: nhập 32 chữ số
   thập lục phân vào **Nội dung**, chúng sẽ hiện ra với các bit phiên bản và biến thể đã được đặt. Nil và Max luôn là
   cùng một giá trị.
4. Mỗi UUID có một nút sao chép. **Sao chép tất cả** sao chép chúng theo dạng được chọn bên cạnh —
   **Mỗi dòng một giá trị**, **Trong dấu nháy, phân cách bằng dấu phẩy**, **Mảng JSON** hoặc **SQL IN (…)** — và
   **Tải xuống** lưu chúng theo loại tệp được chọn bên cạnh: .txt, .csv hoặc .json.
5. **Đọc**, thẻ thứ hai: dán một UUID, hoặc văn bản có chứa UUID. Một giá trị đơn lẻ có thể viết hoa hay viết thường,
   có hoặc không có dấu gạch nối, trong dấu ngoặc nhọn hoặc dạng `urn:uuid:…`; trong văn bản, các UUID viết có dấu
   gạch nối sẽ được tìm ra. Khi có nhiều UUID, chúng được liệt kê kèm phiên bản và UUID đầu tiên được đọc; chọn UUID
   khác để đọc.
6. Những gì được đọc: **Phiên bản** và **Biến thể**, **Thời gian được ghi** trong phiên bản 1, 6 và 7 — theo UTC và
   theo giờ địa phương —, **Chuỗi đồng hồ** và **Nút** của phiên bản 1 và 6 (kèm cho biết nút được tạo ngẫu nhiên hay
   có thể là địa chỉ MAC), và **Dạng khác**: cùng UUID đó ở dạng chữ thường, chữ hoa, dấu ngoặc nhọn, URN, không có
   dấu gạch nối, Base64 và thập phân, mỗi dạng có một nút sao chép.
7. **Giải thích**, thẻ thứ ba, liệt kê các trang — **UUID là gì** nằm đầu tiên, sau đó là các phiên bản — và hiển thị
   trang được chọn. ⓘ ở thẻ “Tạo” mở trang của phiên bản đang chọn.

## Dùng trong trang web

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

Phần tử không có thuộc tính riêng nào.

- Ngôn ngữ là `lang` của phần tử hoặc của phần tử tổ tiên gần nhất — thường là `<html lang>` — và thay đổi theo nó.
  Chỉ khi không phần tử nào khai báo ngôn ngữ thì ngôn ngữ của trình duyệt mới được dùng. Các ngôn ngữ là `en` `ko`
  `ja` `zh-hans` `zh-hant` `id` `es` (Tây Ban Nha) `es-419` (Mỹ Latinh) `fr` `pt` (Bồ Đào Nha) `pt-br` (Brazil) `vi`
  `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; các thẻ ngôn ngữ như `zh-TW` hay `pt-BR` được ánh xạ sang ngôn
  ngữ tương ứng. Với tiếng Ả Rập, công cụ được bố trí từ phải sang trái, còn UUID, chữ số và code vẫn giữ chiều từ
  trái sang phải; các biểu đồ trong phần giải thích không bị đảo chiều.
- Sáng hay tối là do `color-scheme` của CSS quyết định, mặc định theo thiết lập của thiết bị. Để theo chế độ tối của
  trang, hãy đặt `color-scheme` cho phần tử: `uuid-generator { color-scheme: inherit; }` lấy giá trị của trang, hoặc
  `uuid-generator { color-scheme: dark; }` trong lúc trang đang ở chế độ tối. Các trình duyệt không có `light-dark()`
  (Chrome và Edge trước 123, Firefox trước 120, Safari trước 17.5) hiển thị màu sáng.
- Phần tử lấp đầy chiều rộng mà phần tử chứa nó cấp cho và tự sắp xếp lại khi chiều rộng đó hẹp.
- `localStorage` lưu một mục duy nhất, `uuid-generator:preferences`: phiên bản, số lượng, chữ hoa, bỏ dấu gạch nối,
  kiểu bao quanh, dạng sao chép, loại tệp, loại không gian tên và thẻ được dùng lần cuối. Các UUID đã tạo hoặc đã dán,
  các tên, UUID không gian tên được nhập và các chữ số của phiên bản 8 không bao giờ được lưu. Khi mở lại, công cụ tạo
  ngay phiên bản đó với số lượng đó (phiên bản 5, 3 và 8 chờ nội dung được nhập).
- Địa chỉ trang cho biết thẻ nào đang mở — `?tab=generate`, `?tab=read` hoặc `?tab=explain` — và `&version=v7` (`v4`
  `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) chọn một phiên bản ở thẻ “Tạo”, hoặc mở trang của phiên bản đó trong
  phần giải thích, nhờ đó có thể liên kết tới cả hai. Khi không có `tab`, thẻ được dùng lần cuối sẽ mở. Phần tử ghi
  hai tham số này bằng `history.replaceState` và giữ nguyên mọi tham số khác. Nội dung được nhập hoặc dán không bao
  giờ được đưa vào địa chỉ.
- Thao tác của người dùng được phát ra dưới dạng sự kiện `uuid-generator` có bubbling và composed. `detail` của nó chứa
  loại và con số, không bao giờ chứa UUID đã tạo hoặc đã dán, tên, không gian tên được nhập hay các chữ số của phiên
  bản 8:

  | `detail.type` | Được gửi                                                                                                                                                                                                                       | Các trường khác                                                                                                                                                                                                        |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `generate`    | khi UUID được tạo do thao tác của người dùng — chọn một phiên bản, đổi số lượng, nhấn **Tạo lại**; với phiên bản 5, 3 và 8 là sau khi nội dung được nhập giữ nguyên trong 1,5 giây. Không gửi cho UUID được tạo khi công cụ mở | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` — số UUID đã tạo                                                                                                                                   |
  | `copy`        | khi một UUID hoặc tất cả được sao chép                                                                                                                                                                                         | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql`, hoặc `one`), `count` — số UUID đã sao chép                                                                                                             |
  | `download`    | khi các UUID được tải xuống                                                                                                                                                                                                    | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                                 |
  | `option`      | khi một thiết lập ở thẻ “Tạo” được thay đổi                                                                                                                                                                                    | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` — giá trị mới: `true` hoặc `false` với công tắc, `none` `braces` `urn`, một dạng sao chép, một loại tệp, hoặc `dns` `url` `oid` `x500` `custom` |
  | `read`        | khi văn bản đã dán được đọc, sau khi văn bản giữ nguyên trong 1,5 giây                                                                                                                                                         | `count` — số UUID tìm thấy (`0` nếu không có), `version` — UUID đầu tiên là gì (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant`, hoặc `none`)                                                           |
  | `copy_form`   | khi một trong các dạng của UUID đã đọc được sao chép                                                                                                                                                                           | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                                       |
  | `tab`         | khi một thẻ được chọn                                                                                                                                                                                                          | `tab` (`generate` `read` `explain`)                                                                                                                                                                                    |
  | `explain`     | khi trang của một phiên bản trong phần giải thích được yêu cầu                                                                                                                                                                 | `version`                                                                                                                                                                                                              |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` cùng các kiểu `UuidEvent` và `Language` được export.

Một bản build riêng có thể thêm hai phần vào công cụ. `buttonRowItem()` trả về một component Svelte được vẽ ở cuối hàng
thẻ, còn `footer()` trả về một component được vẽ ở dưới cùng; mỗi component nhận ngôn ngữ đang hiển thị
(`{ language }`) và nằm bên trong shadow root của công cụ, dùng màu của công cụ:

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

`src/app/index.ts` không đăng ký gì, nên lớp con có thể lấy tên `uuid-generator`. Mã nguồn được viết với các alias
đường dẫn đặt trong `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); bản build biên dịch mã nguồn này
cũng cần các alias đó.

## Cấu trúc

```
src/
├── domain/         tạo và đọc UUID theo từng bit — cách bố trí của mỗi phiên bản, thời gian, bộ đếm của phiên bản 7, các không gian tên —, tìm UUID trong văn bản, các dạng sao chép và tệp, thiết lập (không có nhập xuất)
├── data/           số ngẫu nhiên và đồng hồ của trình duyệt, MD5 và SHA-1 (hash-wasm), localStorage, clipboard, tải xuống, địa chỉ và ngôn ngữ của trang
├── presentation/   những gì giao diện vẽ: phần tạo, phần đọc, các thẻ, các trang và hình minh họa của phần giải thích, các sự kiện, ngôn ngữ
├── ui/             giao diện (Svelte), chuỗi giao diện bằng 22 ngôn ngữ (words/), phần giải thích bằng 22 ngôn ngữ (explain/), các hình minh họa (figures/)
└── app/            phần tử <uuid-generator> — index.ts là API công khai và không đăng ký gì, main.ts là điểm vào của bundle
tests/              Vitest — các ví dụ của tiêu chuẩn, tạo rồi đọc lại, tìm UUID trong văn bản, thiết lập và địa chỉ, chuỗi giao diện, phần giải thích và các hình minh họa
scripts/            kiểm tra rằng mọi import đều hướng vào trong: ui → presentation → domain ← data
licenses/           giấy phép của biểu tượng ở đầu trang (CC BY-SA 4.0)
docs/               các README này
index.html          trang demo
```

Chỉ `ui` và `app` import Svelte; `npm run check` đảm bảo điều đó. Chuỗi giao diện của mọi ngôn ngữ có cùng khóa và
placeholder với tiếng Anh; trình kiểm tra kiểu và các bài kiểm thử cũng đảm bảo điều này.

## Hạn chế

- Phiên bản 2 (DCE Security) nằm ngoài tiêu chuẩn và không được tạo; khi đọc, nó được gọi tên nhưng không được tách
  thành các trường.
- Phiên bản 7, 1 và 6 lấy thời gian từ đồng hồ của thiết bị: đồng hồ sai thì thời gian sai.
- Đọc một UUID phiên bản 5 hoặc 3 cho biết phiên bản của nó, không cho biết không gian tên và tên đã dùng để tạo ra
  nó; không có chức năng đối chiếu UUID với một tên.
- Thứ tự byte của cấu trúc GUID của Microsoft không được đảo lại: GUID được sao chép từ các byte theo thứ tự đó sẽ được
  đọc thành một UUID khác.
- Trong văn bản, chỉ các UUID viết có dấu gạch nối mới được tìm ra; UUID không có dấu gạch nối chỉ được đọc khi nó là
  toàn bộ đầu vào. Không thể dán UUID viết dưới dạng Base64 hoặc số thập phân để đọc.
- Mỗi lần tạo tối đa 1.000 UUID, và liệt kê tối đa 1.000 UUID tìm thấy.
- Các ID không phải UUID — ULID, NanoID, KSUID, Snowflake và các loại tương tự — không được tạo hay đọc.

## Giấy phép

MIT — xem [LICENSE](../LICENSE). Giấy phép của Svelte và hash-wasm nằm trong `THIRD_PARTY_LICENSES.txt`, do quá trình
build ghi ra. Biểu tượng ở đầu trang: CC BY-SA 4.0 — xem [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
