<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ikon aplikasi"></p>

<h1 align="center">Generator UUID untuk web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/id/services/uuid-generator/">Situs web</a> · <a href="https://hobbyworker.me/id/projects/uuid-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontak</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <b>Bahasa Indonesia</b> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Komponen web yang membuat UUID dari setiap versi dalam RFC 9562 — versi 4, 7, 1, 6, 5, 3, dan 8, serta UUID Nil dan Max
— dan membaca UUID yang ditempelkan ke dalamnya: versi dan varian UUID itu, waktu yang tertulis di dalamnya, dan nilai
yang sama dalam bentuk lain. Tempel log atau teks apa pun, dan setiap UUID di dalamnya akan ditemukan. Semuanya
berlangsung di browser: UUID yang dibuat dan teks yang ditempel tidak pernah dikirim ke mana pun.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Generator UUID pada tab Buat dengan versi 7 dipilih dan Jumlah diatur ke 5: lima UUID versi 7 yang digit awalnya sama dan nilainya terus naik, masing-masing dengan tombol salin, di atas Salin semua dan Unduh">
  </picture>
</p>

| Versi     | Cara pembuatannya                                                                                  |
| --------- | -------------------------------------------------------------------------------------------------- |
| 4         | 122 bit acak                                                                                       |
| 7         | waktu Unix dalam milidetik, penghitung 12 bit, dan bit acak — terurut sesuai urutan pembuatan UUID |
| 1         | waktu dalam satuan 100 nanodetik sejak 1582, urutan jam, dan node                                  |
| 6         | field yang sama dengan versi 1, disusun agar UUID terurut menurut waktu                            |
| 5         | hash SHA-1 dari namespace dan nama                                                                 |
| 3         | hash MD5 dari namespace dan nama                                                                   |
| 8         | 32 digit heksadesimal milik Anda sendiri, dengan hanya bit versi dan varian yang diatur            |
| Nil · Max | semua 128 bit bernilai 0 · semua 128 bit bernilai 1                                                |

- **Buat** — hingga 1.000 sekaligus. UUID versi 7 tetap mengikuti urutan pembuatannya bahkan di dalam satu milidetik: 12
  bit setelah waktu adalah penghitung yang dimulai dari nilai acak (metode pertama di bagian 6.2 standar). Versi 1 dan 6
  memakai waktu saat ini, urutan jam acak, dan node acak — bukan alamat MAC perangkat — dengan bit multicast diatur,
  sesuai bagian 6.10. Versi 5 dan 3 memakai namespace — DNS, URL, OID, X.500, atau UUID Anda sendiri — dan sebuah nama,
  dan nama yang sama selalu menghasilkan UUID yang sama.
- **Bentuk** — huruf kecil atau huruf besar, dengan atau tanpa tanda hubung, polos, diapit kurung kurawal, atau sebagai
  URN.
- **Salin dan unduh** — salin satu UUID, atau semuanya satu per baris, diapit tanda kutip dan dipisah koma, sebagai
  array JSON, atau sebagai SQL `IN (…)`; unduh sebagai file .txt, .csv, atau .json.
- **Baca** — tempel UUID dalam huruf besar atau kecil, dengan atau tanpa tanda hubung, diapit kurung kurawal atau
  sebagai `urn:uuid:…`, lalu lihat versinya, variannya, waktu yang tertulis di dalamnya (versi 1, 6, dan 7, dalam UTC
  dan waktu lokal), urutan jam dan node-nya, atau bahwa itu UUID Nil atau Max. Nilai yang sama ditampilkan dalam tujuh
  bentuk, masing-masing dengan tombol salin: huruf kecil, huruf besar, kurung kurawal, URN, tanpa tanda hubung, Base64,
  dan desimal.
- **Cari dalam teks** — tempel beberapa baris atau sebuah log, dan setiap UUID bertanda hubung di dalamnya ditemukan dan
  didaftar beserta versinya; 1.000 yang pertama didaftar dan sisanya dihitung. Pilih salah satu untuk membacanya.
- **Panduan** — tab ketiga menjelaskan UUID: apa itu UUID, bagaimana susunannya, sekilas semua versi, mana yang dipilih
  dan apa yang perlu diwaspadai, lalu satu halaman untuk tiap versi — apa itu dan kapan digunakan, cara pembuatannya,
  apa yang perlu diwaspadai, contoh dari standar dengan setiap digit diwarnai menurut field-nya, dan gambar khusus versi
  itu (seberapa mungkin versi 4 berulang, cara versi 7 terurut, versi 1 dan 6 berdampingan, proses hash versi 5 dan 3,
  bit versi 8 yang dipasang di atas digit Anda, dan posisi UUID Nil dan Max dalam pengurutan).

<p align="center"><img src="../.github/read.png" width="720" alt="Tab Baca dengan tiga baris log yang sudah ditempel: tiga UUID yang ditemukan, bertanda v7, v6, dan v1, dan UUID pertama yang dibaca — versi 7, waktu Unix; varian RFC 9562; waktu yang tertulis, dalam UTC dan waktu lokal — di atas tujuh bentuknya: huruf kecil, huruf besar, kurung kurawal, URN, tanpa tanda hubung, Base64, dan desimal"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Tab Panduan yang terbuka pada versi 7: daftar halaman di kiri, dikelompokkan menjadi Acak, Waktu, Nama, Buatan sendiri, dan Nilai khusus, dan di kanan tabel fakta — 48 bit waktu Unix, penghitung 12 bit, dan 62 bit acak; sesuai urutan pembuatan; RFC 9562, bagian 5.7 dan 6.2 — di atas contoh dari standar dengan garis berwarna di bawah setiap field dan tabel field-nya"></p>

Setiap versi dibuat dan dibaca di sini dalam TypeScript berdasarkan RFC 9562, dan diuji dengan contoh dari standar itu
sendiri (lampiran A) serta dengan membaca kembali apa yang telah dibuat — versi, varian, dan waktunya. Bilangan acak
hanya berasal dari `crypto.getRandomValues`. MD5 dan SHA-1 untuk versi 3 dan 5 berasal dari
[hash-wasm](https://github.com/Daninet/hash-wasm).

Alat ini tersedia dalam 22 bahasa — Inggris, Korea, Jepang, Tionghoa (Sederhana dan Tradisional), Jerman, Spanyol
(Spanyol dan Amerika Latin), Prancis, Italia, Portugis (Portugal dan Brasil), Belanda, Swedia, Polandia, Rusia, Turki,
Arab, Hindi, Thai, Indonesia, dan Vietnam — dan mengikuti bahasa halaman tempatnya berada. Untuk bahasa lain, alat ini
tampil dalam bahasa Inggris. Warnanya mengikuti setelan terang atau gelap perangkat, atau setelan halaman jika halaman
meneruskannya.

Kode sumber di repositori ini berlisensi MIT. Ikon di bagian atas hanya ditampilkan sebagai gambaran: ikon itu tidak
dicakup lisensi MIT, melainkan berlisensi CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)),
dan tidak disertakan dalam hasil build dari repositori ini.

## Coba

Generator UUID dapat digunakan di [hobbyworker.me](https://hobbyworker.me/id/services/uuid-generator/), dalam ke-22
bahasa tersebut.

## Persyaratan

- Browser terkini: Chrome atau Edge 111 ke atas, Safari 16.4 ke atas, Firefox 121 ke atas.
- Tidak ada yang dihubungi: alat ini tidak mengirim permintaan apa pun selain memuat file-filenya sendiri. Content
  Security Policy harus mengizinkan file-file itu dan WebAssembly (`script-src 'self' 'wasm-unsafe-eval'`), serta gaya
  yang ditempatkan elemen di shadow root-nya sendiri (`style-src 'unsafe-inline'`). Tanpa WebAssembly, versi 5 dan 3
  memberi tahu bahwa hash tidak dapat dihitung di halaman ini; selebihnya tetap berfungsi.
- Penyalinan memakai clipboard browser, yang hanya tersedia bagi halaman melalui HTTPS (atau di `localhost`). Di tempat
  lain, tombol salin memberi tahu bahwa penyalinan gagal, dan nilainya dapat dipilih lalu disalin secara manual.

## Build

```sh
npm install
npm run dev     # halaman demo di port 5194, dengan pengalih bahasa, tema, dan lebar
npm test        # pengujian unit (Vitest)
npm run build   # dist/uuid-generator.js, chunk-nya, dan THIRD_PARTY_LICENSES.txt
```

Build dan pengujian telah diperiksa dengan Node.js 24.

`dist/uuid-generator.js` adalah modul ES yang menyertakan Svelte dan hash-wasm serta mendaftarkan `<uuid-generator>`
saat dimuat. Di sampingnya terdapat chunk-nya, yang dimuat saat diperlukan: panduan dalam bahasa Inggris
(`uuid-generator-en-….js`), dan untuk tiap bahasa lain teks antarmuka serta panduannya (dua file bernama
`uuid-generator-ko-….js`). Simpan semuanya dalam satu folder, dan sertakan `THIRD_PARTY_LICENSES.txt` bersamanya saat
didistribusikan.

## Cara menggunakan

1. **Buat**, tab pertama: sebuah UUID versi 4 sudah ada saat alat ini dibuka. Pilih **Versi**; baris di bawah daftar
   versi menjelaskan cara versi itu dibuat, dan ⓘ di sampingnya membuka halaman versi itu di panduan.
2. Versi 4, 7, 1, dan 6 dapat dibuat banyak sekaligus: **Jumlah** menerima hingga 1.000, dan **Buat lagi** membuat set
   baru. **Huruf besar**, **Tanpa tanda hubung**, dan **Apit** — tidak ada, kurung kurawal `{…}`, atau URN `urn:uuid:…`
   — mengubah cara penulisannya (URN selalu memakai tanda hubung).
3. Versi 5 dan 3: pilih **Namespace** — DNS (nama domain), URL, OID, X.500 DN, atau **Masukkan sendiri** untuk
   memberikan UUID namespace — lalu ketik **Nama**; UUID muncul selagi Anda mengetik. Versi 8: ketik 32 digit
   heksadesimal di **Isi**, dan digit itu muncul dengan bit versi dan varian sudah diatur. Nil dan Max selalu bernilai
   sama.
4. Setiap UUID memiliki tombol salin. **Salin semua** menyalinnya dalam bentuk yang dipilih di sampingnya — **Satu per
   baris**, **Diapit tanda kutip, dipisah koma**, **Array JSON**, atau **SQL IN (…)** — dan **Unduh** menyimpannya dalam
   jenis file yang dipilih di sampingnya: .txt, .csv, atau .json.
5. **Baca**, tab kedua: tempel sebuah UUID, atau teks yang berisi UUID. Satu nilai dapat ditulis dalam huruf besar atau
   kecil, dengan atau tanpa tanda hubung, diapit kurung kurawal atau sebagai `urn:uuid:…`; di dalam teks, UUID yang
   ditulis dengan tanda hubung akan ditemukan. Jika ada beberapa, semuanya didaftar beserta versinya dan yang pertama
   dibaca; pilih yang lain untuk membacanya.
6. Yang dibaca: **Versi** dan **Varian**, **Waktu yang tertulis** pada versi 1, 6, dan 7 — dalam UTC dan waktu lokal —
   **Urutan jam** dan **Node** versi 1 dan 6 (beserta apakah node itu dibuat secara acak atau mungkin alamat MAC), dan
   **Bentuk lain**: UUID yang sama dalam huruf kecil, huruf besar, kurung kurawal, URN, tanpa tanda hubung, Base64, dan
   desimal, masing-masing dengan tombol salin.
7. **Panduan**, tab ketiga, menampilkan daftar halaman — **Apa itu UUID** paling awal, lalu versi-versinya — dan
   menampilkan halaman yang dipilih. ⓘ di tab Buat membuka halaman versi yang dipilih.

## Menggunakannya di halaman

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

Elemen ini tidak memiliki atribut sendiri.

- Bahasanya adalah `lang` milik elemen atau milik leluhur terdekatnya — biasanya `<html lang>` — dan ikut berubah
  bersamanya. Bahasa browser hanya dipakai jika tidak ada elemen yang menyatakan bahasa. Bahasa yang tersedia adalah
  `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanyol) `es-419` (Amerika Latin) `fr` `pt` (Portugal) `pt-br` (Brasil)
  `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tag seperti `zh-TW` atau `pt-BR` dipetakan ke bahasa yang
  sesuai. Dalam bahasa Arab, alat ini ditata dari kanan ke kiri, sedangkan UUID, angka, dan kode tetap dari kiri ke
  kanan; diagram di panduan tidak dicerminkan.
- Terang atau gelap ditentukan oleh `color-scheme` CSS, yang secara default mengikuti setelan perangkat. Agar mengikuti
  mode gelap halaman, beri elemen itu `color-scheme`: `uuid-generator { color-scheme: inherit; }` mengambil milik
  halaman, atau `uuid-generator { color-scheme: dark; }` selama halaman dalam mode gelap. Browser tanpa `light-dark()`
  (Chrome dan Edge sebelum 123, Firefox sebelum 120, Safari sebelum 17.5) menampilkan warna terang.
- Elemen ini mengisi lebar yang diberikan wadahnya dan menata ulang dirinya saat lebar itu sempit.
- `localStorage` menyimpan satu item, `uuid-generator:preferences`: versi, jumlah, huruf besar, tanpa tanda hubung,
  pengapit, bentuk salinan, jenis file, jenis namespace, dan tab yang terakhir dipakai. UUID yang dibuat atau ditempel,
  nama, UUID namespace yang diketik, dan digit versi 8 tidak pernah disimpan. Saat dibuka lagi, alat ini langsung
  membuat versi itu sebanyak jumlah itu (versi 5, 3, dan 8 menunggu apa yang diketik).
- Alamat halaman menunjukkan tab mana yang terbuka — `?tab=generate`, `?tab=read`, atau `?tab=explain` — dan
  `&version=v7` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) memilih versi di tab Buat, atau membuka halamannya di
  panduan, sehingga keduanya dapat ditautkan. Tanpa `tab`, tab yang terakhir dipakai yang terbuka. Elemen ini menulis
  kedua parameter tersebut dengan `history.replaceState` dan membiarkan parameter lain apa adanya. Apa yang diketik atau
  ditempel tidak pernah dimasukkan ke alamat.
- Apa yang dilakukan pengguna dikirim keluar sebagai event `uuid-generator` yang bubbling dan composed. `detail`-nya
  berisi jenis dan angka, tidak pernah UUID yang dibuat atau ditempel, nama, namespace yang diketik, atau digit versi 8:

  | `detail.type` | Dikirim                                                                                                                                                                                                                                     | Field lain                                                                                                                                                                                                                         |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `generate`    | saat UUID dibuat karena tindakan pengguna — versi dipilih, jumlah diubah, **Buat lagi** ditekan; untuk versi 5, 3, dan 8 setelah apa yang diketik tidak berubah selama 1,5 detik. Tidak dikirim untuk UUID yang dibuat saat alat ini dibuka | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` — jumlah UUID yang dibuat                                                                                                                                      |
  | `copy`        | saat satu UUID atau semuanya disalin                                                                                                                                                                                                        | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql`, atau `one`), `count` — jumlah UUID yang disalin                                                                                                                    |
  | `download`    | saat UUID diunduh                                                                                                                                                                                                                           | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                                             |
  | `option`      | saat sebuah setelan di tab Buat diubah                                                                                                                                                                                                      | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` — nilai barunya: `true` atau `false` untuk sakelar, `none` `braces` `urn`, sebuah bentuk salinan, sebuah jenis file, atau `dns` `url` `oid` `x500` `custom` |
  | `read`        | saat teks yang ditempel dibaca, setelah teks itu tidak berubah selama 1,5 detik                                                                                                                                                             | `count` — jumlah UUID yang ditemukan (`0` jika tidak ada), `version` — jenis UUID pertama (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant`, atau `none`)                                                            |
  | `copy_form`   | saat salah satu bentuk UUID yang dibaca disalin                                                                                                                                                                                             | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                                                   |
  | `tab`         | saat sebuah tab dipilih                                                                                                                                                                                                                     | `tab` (`generate` `read` `explain`)                                                                                                                                                                                                |
  | `explain`     | saat halaman sebuah versi di panduan diminta                                                                                                                                                                                                | `version`                                                                                                                                                                                                                          |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft`, serta tipe `UuidEvent` dan `Language` diekspor.

Build buatan sendiri dapat menambahkan dua bagian ke alat ini. `buttonRowItem()` mengembalikan komponen Svelte yang
digambar di ujung deretan tab, dan `footer()` komponen yang digambar di bagian paling bawah; masing-masing menerima
bahasa yang sedang ditampilkan (`{ language }`) dan berada di dalam shadow root alat ini, dengan warna-warnanya:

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

`src/app/index.ts` tidak mendaftarkan apa pun, sehingga subkelas dapat memakai nama `uuid-generator`. Kode sumber
ditulis dengan alias path yang ditetapkan di `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); build yang
mengompilasinya memerlukan alias yang sama.

## Struktur

```
src/
├── domain/         membuat dan membaca UUID bit demi bit — susunan tiap versi, waktu, penghitung versi 7, namespace — mencari UUID dalam teks, bentuk salinan dan file, preferensi (tanpa input atau output)
├── data/           bilangan acak dan jam browser, MD5 dan SHA-1 (hash-wasm), localStorage, clipboard, unduhan, alamat dan bahasa halaman
├── presentation/   apa yang digambar antarmuka: generator, pembaca, tab, halaman dan gambar panduan, event, bahasa
├── ui/             antarmuka (Svelte), teksnya dalam 22 bahasa (words/), panduan dalam 22 bahasa (explain/), gambar (figures/)
└── app/            elemen <uuid-generator> — index.ts adalah API publik dan tidak mendaftarkan apa pun, main.ts adalah titik masuk bundle
tests/              Vitest — contoh dari standar, membuat lalu membaca kembali, mencari UUID dalam teks, preferensi dan alamat, teks antarmuka, panduan, dan gambar
scripts/            pemeriksaan bahwa setiap import mengarah ke dalam: ui → presentation → domain ← data
licenses/           lisensi ikon di bagian atas (CC BY-SA 4.0)
docs/               file-file README ini
index.html          halaman demo
```

Hanya `ui` dan `app` yang mengimpor Svelte; `npm run check` memastikannya. Teks antarmuka tiap bahasa memiliki kunci dan
placeholder yang sama dengan bahasa Inggris; pemeriksa tipe dan pengujian juga memastikan hal itu.

## Batasan

- Versi 2 (DCE Security) berada di luar standar dan tidak dibuat; saat dibaca, namanya disebutkan tetapi isinya tidak
  diuraikan.
- Versi 7, 1, dan 6 mengambil waktu dari jam perangkat: jam yang salah memberikan waktu yang salah.
- Membaca UUID versi 5 atau 3 menunjukkan versinya, bukan namespace dan nama yang dipakai untuk membuatnya; pencocokan
  UUID dengan sebuah nama tidak disediakan.
- Urutan byte struktur GUID Microsoft tidak dikembalikan: GUID yang disalin dari byte-nya dalam urutan itu terbaca
  sebagai UUID yang berbeda.
- Di dalam teks, hanya UUID yang ditulis dengan tanda hubung yang ditemukan; UUID tanpa tanda hubung hanya dibaca jika
  merupakan seluruh input. UUID yang ditulis dalam Base64 atau sebagai bilangan desimal tidak dapat ditempel untuk
  dibaca.
- Hingga 1.000 UUID dibuat sekaligus, dan hingga 1.000 UUID yang ditemukan didaftar.
- ID yang bukan UUID — ULID, NanoID, KSUID, Snowflake, dan sejenisnya — tidak dibuat maupun dibaca.

## Lisensi

MIT — lihat [LICENSE](../LICENSE). Lisensi Svelte dan hash-wasm ada di `THIRD_PARTY_LICENSES.txt`, yang ditulis oleh
proses build.
Ikon di bagian atas: CC BY-SA 4.0 — lihat [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
