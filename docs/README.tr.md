<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Uygulama simgesi"></p>

<h1 align="center">Web için UUID Oluşturucu</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="RFC 9562" src="https://img.shields.io/badge/RFC-9562-7448E0">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/tr/services/uuid-generator/">Web sitesi</a> · <a href="https://hobbyworker.me/tr/projects/uuid-generator/">Blog</a> · <a href="mailto:support@hobbyworker.me">İletişim</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <b>Türkçe</b> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

RFC 9562'deki tüm sürümlerin UUID'lerini (4, 7, 1, 6, 5, 3 ve 8 numaralı sürümler ile Nil ve Max UUID'leri) oluşturan
ve içine yapıştırılan UUID'leri okuyan bir web bileşeni: Bir UUID'nin hangi sürüm ve varyanta ait olduğunu, içine
yazılan zamanı ve aynı değerin başka biçimlerini gösterir. Bir günlük kaydı veya başka herhangi bir metin yapıştırın;
içindeki her UUID bulunur. Her şey tarayıcıda gerçekleşir: Oluşturulan UUID'ler ve yapıştırılan metin hiçbir yere
gönderilmez.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Sürüm 7 seçili ve “Adet” 5 olarak ayarlanmış “Oluştur” sekmesinde UUID Oluşturucu: ilk basamakları ortak olan ve artarak giden beş sürüm 7 UUID'si, her birinin yanında bir kopyalama düğmesi, altlarında da “Tümünü kopyala” ve “İndir”">
  </picture>
</p>

| Sürüm     | Nasıl oluşturulur                                                                                                       |
| --------- | ----------------------------------------------------------------------------------------------------------------------- |
| 4         | 122 rastgele bit                                                                                                        |
| 7         | milisaniye cinsinden Unix zamanı, 12 bitlik bir sayaç ve rastgele bitler — UUID'ler oluşturulma sırasına göre sıralanır |
| 1         | 1582'den bu yana 100 nanosaniyelik adımlarla geçen zaman, bir saat dizisi ve bir düğüm                                  |
| 6         | sürüm 1 ile aynı alanlar, UUID'ler zamana göre sıralanacak şekilde dizilmiş olarak                                      |
| 5         | bir ad alanının ve bir adın SHA-1 hash'i                                                                                |
| 3         | bir ad alanının ve bir adın MD5 hash'i                                                                                  |
| 8         | kendi belirlediğiniz 32 onaltılık basamak; yalnızca sürüm ve varyant bitleri ayarlanır                                  |
| Nil · Max | 128 bitin tümü 0 · 128 bitin tümü 1                                                                                     |

- **Oluştur** — bir seferde en fazla 1.000 tane. Sürüm 7 UUID'leri aynı milisaniye içinde bile oluşturuldukları sırayı
  korur: Zamandan sonraki 12 bit, rastgele bir değerden başlayan bir sayaçtır (standardın 6.2 bölümündeki ilk
  yöntem). Sürüm 1 ve 6; şu anki zamanı, rastgele bir saat dizisini ve rastgele bir düğümü (cihazın MAC adresini
  değil) 6.10 bölümünde belirtildiği gibi multicast biti ayarlanmış olarak kullanır. Sürüm 5 ve 3 bir ad alanı (DNS,
  URL, OID, X.500 veya kendi UUID'niz) ve bir ad alır; aynı ad her zaman aynı UUID'yi verir.
- **Biçimler** — küçük veya büyük harf, kısa çizgili veya kısa çizgisiz, çevrelemesiz, süslü parantez içinde veya URN
  olarak.
- **Kopyalama ve indirme** — bir UUID'yi ya da hepsini kopyalayın: her satıra bir tane, tırnak içinde ve virgülle
  ayrılmış, JSON dizisi olarak veya SQL `IN (…)` olarak; ya da .txt, .csv veya .json dosyası olarak indirin.
- **Oku** — bir UUID'yi büyük veya küçük harfle, kısa çizgili veya kısa çizgisiz, süslü parantez içinde ya da
  `urn:uuid:…` olarak yapıştırın; sürümünü, varyantını, içine yazılan zamanı (sürüm 1, 6 ve 7'de, UTC ve yerel
  saatle), saat dizisini ve düğümünü ya da Nil veya Max UUID olduğunu görün. Aynı değer, her birinin bir kopyalama
  düğmesi olan yedi biçimde gösterilir: küçük harf, büyük harf, süslü parantez, URN, kısa çizgi olmadan, Base64 ve
  ondalık.
- **Metinde bulma** — birkaç satır veya bir günlük kaydı yapıştırın; içinde kısa çizgiyle yazılmış her UUID bulunur ve
  sürümüyle birlikte listelenir; ilk 1.000 tanesi listelenir, geri kalanı sayılır. Okumak için birini seçin.
- **Rehber** — üçüncü bir sekme UUID'leri açıklar: UUID nedir, nasıl düzenlenmiştir, sürümlere genel bakış, hangisinin
  seçileceği ve nelere dikkat edileceği; ardından her sürüm için bir sayfa: ne olduğu ve ne zaman kullanılacağı, nasıl
  oluşturulduğu, nelere dikkat edileceği, her basamağı kendi alanının rengine boyanmış standart örneği ve sürüme özgü
  bir şekil (sürüm 4'ün tekrar etme olasılığı, sürüm 7'nin nasıl sıralandığı, yan yana sürüm 1 ve 6, sürüm 5 ve 3'ün
  hash'lenmesi, sürüm 8'in bitlerinin sizin basamaklarınızın üzerine yazılması ve Nil ile Max UUID'lerin sıralamada
  nereye düştüğü).

<p align="center"><img src="../.github/read.png" width="720" alt="Üç günlük kaydı satırı yapıştırılmış “Oku” sekmesi: v7, v6 ve v1 olarak işaretlenmiş, bulunan üç UUID ve okunan ilk UUID (sürüm 7, Unix zamanı; varyant RFC 9562; UTC ve yerel saatle yazılı zaman), altında da yedi biçimi: küçük harf, büyük harf, süslü parantez, URN, kısa çizgi olmadan, Base64 ve ondalık"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Sürüm 7 sayfası açık olan “Rehber” sekmesi: solda Rastgele, Zamana dayalı, Ada dayalı, Kendi düzeniniz ve Özel değerler olarak gruplanmış sayfa listesi, sağda bir bilgi tablosu (48 bit Unix zamanı, 12 bitlik bir sayaç ve 62 rastgele bit; oluşturulma sırasına göre; RFC 9562, 5.7 ve 6.2 bölümleri) ve onun altında her alanın altında renkli bir çizgi bulunan standart örneği ile alanlarının tablosu"></p>

Her sürüm burada RFC 9562'den yola çıkılarak TypeScript ile oluşturulur ve okunur; standardın kendi örnekleriyle
(Ek A) ve oluşturulanın geri okunmasıyla (sürüm, varyant ve zaman) sınanır. Rastgele sayılar yalnızca
`crypto.getRandomValues` kaynağından gelir. Sürüm 3 ve 5'in MD5 ve SHA-1'i
[hash-wasm](https://github.com/Daninet/hash-wasm) kütüphanesinindir.

Araç 22 dilde kullanılabilir: İngilizce, Korece, Japonca, Çince (Basitleştirilmiş ve Geleneksel), Almanca, İspanyolca
(İspanya ve Latin Amerika), Fransızca, İtalyanca, Portekizce (Portekiz ve Brezilya), Felemenkçe, İsveççe, Lehçe,
Rusça, Türkçe, Arapça, Hintçe, Tayca, Endonezce ve Vietnamca. Araç, içinde bulunduğu sayfanın dilini kullanır; diğer
dillerde İngilizce gösterilir. Renkleri cihazın açık veya koyu tema ayarına, sayfa kendi ayarını aktarıyorsa
sayfanınkine uyar.

Bu depodaki kaynak kod MIT lisanslıdır. En üstteki simge tanıtım amacıyla gösterilir: MIT lisansıyla değil
CC BY-SA 4.0 ile lisanslanmıştır ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)) ve bu depodan yapılan
derlemelerde bulunmaz.

## Deneyin

UUID Oluşturucu, [hobbyworker.me](https://hobbyworker.me/tr/services/uuid-generator/) adresinde 22 dilin tümünde
kullanılabilir.

## Gereksinimler

- Güncel bir tarayıcı: Chrome veya Edge 111 ve üzeri, Safari 16.4 ve üzeri, Firefox 121 ve üzeri.
- Hiçbir yerle bağlantı kurulmaz: Araç, kendi dosyalarını yüklemek dışında hiçbir istek göndermez. Content Security
  Policy; bu dosyalara ve WebAssembly'ye (`script-src 'self' 'wasm-unsafe-eval'`) ve öğenin kendi shadow root'una
  yerleştirdiği stillere (`style-src 'unsafe-inline'`) izin vermelidir. WebAssembly olmadan sürüm 5 ve 3, hash'in
  sayfada hesaplanamadığını bildirir; geri kalan her şey çalışır.
- Kopyalama tarayıcının panosunu kullanır; bir sayfa panoya yalnızca HTTPS üzerinden (veya `localhost` üzerinde)
  erişebilir. Diğer durumlarda kopyalama düğmesi kopyalayamadığını bildirir; değer seçilip elle kopyalanabilir.

## Derleme

```sh
npm install
npm run dev     # 5194 numaralı portta demo sayfası; dil, tema ve genişlik seçicileriyle
npm test        # birim testleri (Vitest)
npm run build   # dist/uuid-generator.js, chunk'ları ve THIRD_PARTY_LICENSES.txt
```

Derleme ve testler Node.js 24 ile doğrulanmıştır.

`dist/uuid-generator.js`, Svelte'i ve hash-wasm'ı içeren ve yüklendiğinde `<uuid-generator>` öğesini kaydeden bir ES
modülüdür. Yanında, gerektiğinde yüklenen chunk'ları bulunur: İngilizce rehber (`uuid-generator-en-….js`) ve diğer her
dil için o dilin metinleri ile rehberi (`uuid-generator-ko-….js` adlı iki dosya). Bunları tek bir klasörde tutun ve
`THIRD_PARTY_LICENSES.txt` dosyasını da onlarla birlikte dağıtın.

## Kullanım

1. İlk sekme olan **Oluştur**: Araç açıldığında bir sürüm 4 UUID'si zaten oradadır. Bir **Sürüm** seçin; sürümlerin
   altındaki satır o sürümün nasıl oluşturulduğunu söyler, yanındaki ⓘ ise sürümün rehberdeki sayfasını açar.
2. Sürüm 4, 7, 1 ve 6 toplu olarak oluşturulabilir: **Adet** en fazla 1.000 alır, **Yeniden oluştur** yeni bir küme
   oluşturur. **Büyük harf**, **Kısa çizgi olmadan** ve **Çevreleme** (yok, süslü parantez `{…}` veya URN
   `urn:uuid:…`) UUID'lerin nasıl yazıldığını değiştirir (URN'de kısa çizgiler her zaman bulunur).
3. Sürüm 5 ve 3: Bir **Ad alanı** seçin — DNS (alan adı), URL, OID, X.500 DN ya da bir ad alanı UUID'si girmek için
   **Kendim gireceğim** — ve bir **Ad** yazın; UUID siz yazdıkça görünür. Sürüm 8: **İçerik** alanına 32 onaltılık
   basamak yazın; basamaklar sürüm ve varyant bitleri ayarlanmış olarak görünür. Nil ve Max her zaman aynı değerdir.
4. Her UUID'nin bir kopyalama düğmesi vardır. **Tümünü kopyala**, UUID'leri yanında seçilen biçimde kopyalar
   (**Her satıra bir tane**, **Tırnak içinde, virgülle ayrılmış**, **JSON dizisi** veya **SQL IN (…)**); **İndir**
   ise onları yanında seçilen dosya türünde kaydeder: .txt, .csv veya .json.
5. İkinci sekme olan **Oku**: Bir UUID'yi ya da içinde UUID'ler bulunan bir metni yapıştırın. Tek bir değer büyük veya
   küçük harfle, kısa çizgili veya kısa çizgisiz, süslü parantez içinde ya da `urn:uuid:…` olarak yazılabilir; metin
   içinde ise kısa çizgiyle yazılmış UUID'ler bulunur. Birden fazla UUID varsa sürümleriyle birlikte listelenir ve
   ilki okunur; başka birini okumak için onu seçin.
6. Okunanlar: **Sürüm** ve **Varyant**, sürüm 1, 6 ve 7'deki **Yazılı zaman** (UTC ve yerel saatle), sürüm 1 ve 6'nın
   **Saat dizisi** ve **Düğüm** bilgisi (düğümün rastgele mi oluşturulduğu yoksa bir MAC adresi mi olabileceğiyle
   birlikte) ve **Diğer biçimler**: aynı UUID'nin küçük harf, büyük harf, süslü parantez, URN, kısa çizgi olmadan,
   Base64 ve ondalık hâlleri; her birinin bir kopyalama düğmesi vardır.
7. Üçüncü sekme olan **Rehber**, sayfaları listeler (ilk sırada **UUID nedir**, ardından sürümler) ve seçilen sayfayı
   gösterir. “Oluştur” sekmesindeki ⓘ, seçili sürümün sayfasını açar.

## Bir sayfada kullanım

```html
<script type="module" src="uuid-generator.js"></script>
<uuid-generator></uuid-generator>
```

Öğenin kendine ait bir özniteliği yoktur.

- Dil, öğenin kendi `lang` özniteliğinden veya en yakın üst öğeninkinden (genellikle `<html lang>`) alınır ve onunla
  birlikte değişir. Tarayıcının dili yalnızca hiçbir öğe bir dil belirtmediğinde kullanılır. Diller şunlardır: `en`
  `ko` `ja` `zh-hans` `zh-hant` `id` `es` (İspanya) `es-419` (Latin Amerika) `fr` `pt` (Portekiz) `pt-br` (Brezilya)
  `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; `zh-TW` veya `pt-BR` gibi etiketler bunlarla eşlenir.
  Arapçada araç sağdan sola düzenlenir; UUID'ler, rakamlar ve kod ise soldan sağa yazılı kalır. Rehberin grafikleri
  aynalanmaz.
- Açık veya koyu görünüm CSS `color-scheme` özelliğinden gelir; varsayılan olarak cihazın ayarıdır. Öğenin sayfanın
  koyu modunu izlemesi için ona bu özelliği verin: `uuid-generator { color-scheme: inherit; }` sayfanınkini alır;
  sayfa koyuyken `uuid-generator { color-scheme: dark; }` da kullanılabilir. `light-dark()` desteklemeyen tarayıcılar
  (123 öncesi Chrome ve Edge, 120 öncesi Firefox, 17.5 öncesi Safari) açık renkleri gösterir.
- Öğe, kapsayıcısının verdiği genişliği doldurur ve bu genişlik dar olduğunda kendini yeniden düzenler.
- `localStorage` tek bir kayıt tutar: `uuid-generator:preferences`. İçinde sürüm, adet, büyük harf, kısa çizgi olmadan,
  çevreleme, kopyalama biçimi, dosya türü, ad alanının türü ve en son kullanılan sekme bulunur. Oluşturulan veya
  yapıştırılan UUID'ler, adlar, yazılan bir ad alanı UUID'si ve sürüm 8'in basamakları hiçbir zaman saklanmaz. Araç
  yeniden açıldığında o sürümden o adet kadarını hemen oluşturur (sürüm 5, 3 ve 8 yazılacak içeriği bekler).
- Hangi sekmenin açık olduğu sayfanın adresinden anlaşılır: `?tab=generate`, `?tab=read` veya `?tab=explain`;
  `&version=v7` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`) ise “Oluştur” sekmesinde bir sürüm seçer veya
  rehberde o sürümün sayfasını açar; böylece ikisine de bağlantı verilebilir. `tab` yoksa en son kullanılan sekme
  açılır. Öğe bu iki parametreyi `history.replaceState` ile yazar ve diğer bütün parametreleri olduğu gibi bırakır.
  Yazılan veya yapıştırılan içerik hiçbir zaman adrese konmaz.
- Kullanıcının yaptıkları, yukarı doğru yayılan (bubbling) ve composed bir `uuid-generator` olayıyla dışarı bildirilir.
  Olayın `detail` alanında türler ve sayılar bulunur; oluşturulan veya yapıştırılan bir UUID, bir ad, yazılan bir ad
  alanı veya sürüm 8'in basamakları asla bulunmaz:

  | `detail.type` | Ne zaman gönderilir                                                                                                                                                                                                                                                       | Diğer alanlar                                                                                                                                                                                                                  |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `generate`    | UUID'ler kullanıcının bir işlemiyle oluşturulduğunda (bir sürüm seçildiğinde, adet değiştirildiğinde, **Yeniden oluştur** düğmesine basıldığında); sürüm 5, 3 ve 8'de yazılan içerik 1,5 saniye boyunca aynı kaldığında. Araç açılırken oluşturulan UUID için gönderilmez | `version` (`v4` `v7` `v1` `v6` `v5` `v3` `v8` `nil` `max`), `count` — oluşturulan UUID sayısı                                                                                                                                  |
  | `copy`        | bir UUID veya hepsi kopyalandığında                                                                                                                                                                                                                                       | `target` (`one` `all`), `shape` (`lines` `quoted` `json` `sql` veya `one`), `count` — kopyalanan UUID sayısı                                                                                                                   |
  | `download`    | UUID'ler indirildiğinde                                                                                                                                                                                                                                                   | `format` (`txt` `csv` `json`), `count`                                                                                                                                                                                         |
  | `option`      | “Oluştur” sekmesindeki bir ayar değiştirildiğinde                                                                                                                                                                                                                         | `option` (`upper` `hyphens` `wrap` `list` `file` `namespace`), `value` — yeni değer: bir anahtar için `true` veya `false`, `none` `braces` `urn`, bir kopyalama biçimi, bir dosya türü ya da `dns` `url` `oid` `x500` `custom` |
  | `read`        | yapıştırılan metin, 1,5 saniye boyunca aynı kaldıktan sonra okunduğunda                                                                                                                                                                                                   | `count` — bulunan UUID sayısı (hiç yoksa `0`), `version` — ilkinin ne olduğu (`v1` … `v8`, `v0`, `v9` … `v15`, `nil`, `max`, `other-variant` veya `none`)                                                                      |
  | `copy_form`   | okunan bir UUID'nin biçimlerinden biri kopyalandığında                                                                                                                                                                                                                    | `form` (`lower` `upper` `braces` `urn` `hex` `base64` `decimal`)                                                                                                                                                               |
  | `tab`         | bir sekme seçildiğinde                                                                                                                                                                                                                                                    | `tab` (`generate` `read` `explain`)                                                                                                                                                                                            |
  | `explain`     | rehberde bir sürümün sayfası istendiğinde                                                                                                                                                                                                                                 | `version`                                                                                                                                                                                                                      |

  `EVENT`, `TAG`, `LANGUAGES`, `isRightToLeft` ile `UuidEvent` ve `Language` türleri dışa aktarılır.

Kendi derlemesini yapan biri araca iki bölüm ekleyebilir. `buttonRowItem()`, sekme satırının sonuna çizilen bir Svelte
bileşeni; `footer()` ise en alta çizilen bir bileşen verir. Her birine o anda gösterilen dil (`{ language }`) iletilir
ve her biri aracın shadow root'unun içinde, aracın renkleriyle yer alır:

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

`src/app/index.ts` hiçbir şey kaydetmez; bu yüzden alt sınıf `uuid-generator` adını alabilir. Kaynak kod,
`vite.config.ts` içinde tanımlanan yol takma adlarıyla (`$domain`, `$data`, `$presentation`, `$ui`) yazılmıştır; onu
derleyen her derlemede de aynı takma adlar tanımlı olmalıdır.

## Yapı

```
src/
├── domain/         UUID'lerin bit bit oluşturulması ve okunması (her sürümün düzeni, zamanlar, sürüm 7'nin sayacı, ad alanları), metinde UUID bulma, kopyalama biçimleri ve dosyalar, tercihler (girdi-çıktı yok)
├── data/           tarayıcının rastgele sayıları ve saati, MD5 ve SHA-1 (hash-wasm), localStorage, pano, indirmeler, sayfanın adresi ve dili
├── presentation/   arayüzün çizdikleri: oluşturucu, okuyucu, sekmeler, rehberin sayfaları ve şekilleri, olaylar, dil
├── ui/             arayüz (Svelte), 22 dildeki metinleri (words/), 22 dildeki rehber (explain/), şekiller (figures/)
└── app/            <uuid-generator> öğesi: index.ts genel API'dir ve hiçbir şey kaydetmez, main.ts bundle'ın giriş noktasıdır
tests/              Vitest: standardın örnekleri, oluşturma ve geri okuma, metinde UUID bulma, tercihler ve adres, metinler, rehber ve şekiller
scripts/            her import'un içe doğru yöneldiğinin denetimi: ui → presentation → domain ← data
licenses/           en üstteki simgenin lisansı (CC BY-SA 4.0)
docs/               bu README dosyaları
index.html          demo sayfası
```

Yalnızca `ui` ile `app` Svelte'i içe aktarır; `npm run check` bunu denetler. Her dilin metinleri, İngilizcedekilerle
aynı anahtarlara ve yer tutuculara sahiptir; bunu da tür denetleyicisi ile testler denetler.

## Sınırlamalar

- Sürüm 2 (DCE Security) standardın dışındadır ve oluşturulmaz; okunduğunda adı verilir ama alanlarına ayrılmaz.
- Sürüm 7, 1 ve 6 zamanı cihazın saatinden alır: Yanlış bir saat yanlış bir zaman verir.
- Sürüm 5 veya 3 UUID'si okunduğunda sürümü söylenir, oluşturulduğu ad alanı ve ad söylenmez; bir UUID'yi bir adla
  karşılaştırarak doğrulama sunulmaz.
- Microsoft'un GUID yapısının bayt sırası geri çevrilmez: Baytlarından bu sırayla kopyalanmış bir GUID, farklı bir UUID
  olarak okunur.
- Metin içinde yalnızca kısa çizgiyle yazılmış UUID'ler bulunur; kısa çizgisiz bir UUID yalnızca girdinin tamamıysa
  okunur. Base64 veya ondalık sayı olarak yazılmış bir UUID, okunmak üzere yapıştırılamaz.
- Bir seferde en fazla 1.000 UUID oluşturulur ve bulunanlardan en fazla 1.000 tanesi listelenir.
- UUID olmayan kimlikler (ULID, NanoID, KSUID, Snowflake ve benzerleri) oluşturulmaz ve okunmaz.

## Lisans

MIT — bkz. [LICENSE](../LICENSE). Derleme sırasında yazılan `THIRD_PARTY_LICENSES.txt` dosyasında Svelte'in ve
hash-wasm'ın lisansları yer alır. En üstteki simge: CC BY-SA 4.0 —
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt) dosyasına bakın.
