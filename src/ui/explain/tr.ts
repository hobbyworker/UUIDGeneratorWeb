import type { Explanation } from "./table";

export const tr: Explanation = {
    overview: {
        title: "UUID nedir",
        intro: [
            "UUID, 128 bitlik (16 baytlık) bir tanımlayıcıdır ve genellikle 8-4-4-4-12 gruplarına ayrılmış 32 onaltılık basamak olarak yazılır. Ayrı ayrı — hiçbir yere sormadan veya kaydetmeden — oluşturulan değerler çakışmayacak şekilde tasarlanmıştır; bu yüzden aynı anda birçok yerde oluşturulan kimlikler için kullanılır: veritabanı anahtarları ile dosyaların, mesajların ve isteklerin kimlikleri.",
            "UUID'lerin nasıl oluşturulup okunacağını RFC 9562 standardı belirler. GUID de aynı şeydir. Bu araç, standarttaki her sürümü oluşturur ve okur.",
        ],
        anatomyTitle: "Nasıl görünür",
        anatomyCaption:
            "Standardın v4 örneği (Ek A). 13. basamak olan 4 sürümdür; 17. basamak olan 9'un (ikili 1001) ilk iki biti olan 10, bu standardın varyantıdır. Diğer basamakların ne tuttuğu sürüme bağlıdır — listeden birini seçin.",
        versionDigit: "Sürüm",
        variantDigit: "Varyant",
        glanceTitle: "Sürümlere genel bakış",
        glanceHead: {
            kind: "Sürüm",
            made: "Neyden oluşturulur",
            sorted: "Oluşturulma sırasına göre sıralanır",
            shows: "Değerin ele verdiği",
        },
        glance: {
            v4: { made: "Rastgele bitler", sorted: "Hayır", shows: "Hiçbir şey" },
            v7: { made: "Unix zamanı + rastgele bitler", sorted: "Evet", shows: "Ne zaman oluşturulduğu" },
            v1: { made: "Zaman + saat dizisi + düğüm", sorted: "Hayır", shows: "Ne zaman oluşturulduğu, düğüm" },
            v6: {
                made: "v1 ile aynı — zaman yüksek ucundan başlar",
                sorted: "Evet",
                shows: "Ne zaman oluşturulduğu, düğüm",
            },
            v5: { made: "Ad alanının ve adın SHA-1'i", sorted: "Hayır", shows: "Hiçbir şey" },
            v3: { made: "Ad alanının ve adın MD5'i", sorted: "Hayır", shows: "Hiçbir şey" },
            v8: { made: "Oluşturan ne seçerse", sorted: "Düzene bağlı", shows: "Düzene bağlı" },
            nil: { made: "Tüm bitler 0", sorted: "En küçük", shows: "—" },
            max: { made: "Tüm bitler 1", sorted: "En büyük", shows: "—" },
        },
        adviceTitle: "Hangisini seçmeli",
        advice: {
            default: {
                title: "Özel bir neden yoksa",
                text: "v4 kullanın. 122 rastgele bit sayesinde çakışma endişesi yoktur ve değer hiçbir şeyi ele vermez.",
            },
            sorted: {
                title: "Biriken ve sıralanan anahtarlar için",
                text: "v7 kullanın. Oluşturulma sırasına göre sıralanır, bu yüzden yeni değerler dizinin sonuna eklenir. Ancak ne zaman oluşturulduğunu ele verir.",
            },
            named: {
                title: "Aynı ad her zaman aynı kimliği vermeliyse",
                text: "v5 kullanın. v3, MD5 kullanan eski yoldur ve standart onun yerine v5'i önerir.",
            },
            legacy: {
                title: "Hâlihazırda kullanılan bir sisteme uymak için",
                text: "v1 veya v6'yı yalnızca onları kullanan bir sisteme uymak için kullanın. Standart, mümkün olduğunda v7 kullanılmasını söyler.",
            },
        },
        cautionsTitle: "Dikkat edilecekler",
        cautions: [
            "UUID bir sır değildir. Onu bir parola, oturum token'ı veya erişim anahtarı olarak — onu bilen herkesi içeri alan herhangi bir şey olarak — kullanmayın. Standart (Bölüm 8) da aynısını söyler.",
            "v1, v6 ve v7, oluşturuldukları zamanı herkesin okuyabileceği şekilde taşır (“Oku” sekmesi). Bu zamanın görünmemesi gereken yerde v4 kullanın.",
            "Bazı programlar v1 ve v6'nın düğümüne cihazın MAC adresini koyar. Böyle bir UUID, onu oluşturan cihazı tanımlayabilir.",
            "v3 ve v5 bir addan oluşturulur. Adı tahmin edebilen herkes UUID'yi hesaplayabilir.",
        ],
    },
    labels: {
        list: "Rehber sayfaları",
        groups: {
            random: "Rastgele",
            time: "Zamana dayalı",
            name: "Ada dayalı",
            custom: "Kendi düzeniniz",
            special: "Özel değerler",
        },
        facts: "Bir bakışta",
        layout: "Basamakların tuttuğu",
        layoutCaption: "Standardın örneği. Her basamağın altındaki renk, aşağıdaki tablodaki alanını gösterir.",
        head: { field: "Alan", bits: "Bit", value: "Değer", meaning: "Anlamı" },
        bitsCount: "{bits} bit",
        fields: {
            time_low: "Zaman, düşük kısım",
            time_mid: "Zaman, orta kısım",
            time_high: "Zaman, yüksek kısım",
            unix_ts_ms: "Unix zamanı (milisaniye)",
            ver: "Sürüm",
            var: "Varyant — 10: bu standart",
            clock_seq: "Saat dizisi",
            node: "Düğüm",
            rand_a: "Rastgele — burada bir sayaç",
            rand_b: "Rastgele",
            random_a: "Rastgele",
            random_b: "Rastgele",
            random_c: "Rastgele",
            md5_high: "MD5 hash'i",
            md5_mid: "MD5 hash'i",
            md5_low: "MD5 hash'i",
            sha1_high: "SHA-1 hash'i",
            sha1_mid: "SHA-1 hash'i",
            sha1_low: "SHA-1 hash'i",
            custom_a: "Oluşturanın seçtiği",
            custom_b: "Oluşturanın seçtiği",
            custom_c: "Oluşturanın seçtiği",
        },
        timeRead: "Yazılı zaman",
        nodeRandom: "Düğümün multicast biti 1 — rastgele oluşturulmuş bir düğüm.",
        nodeMac: "Düğümün multicast biti 0 — bir cihazın MAC adresi olabilir.",
        how: "Nasıl oluşturulur",
        when: "Ne zaman kullanılır",
        cautions: "Dikkat edilecekler",
        related: "Ayrıca bakın",
        collision: {
            title: "Çakışma olasılığı",
            caption:
                "İkisi aynı çıkana kadar kaç v4 UUID oluşturmak gerekir? 122 rastgele bitten hesaplanan olasılık. %50'ye ulaşmak için yaklaşık 2,7×10¹⁸ tane — saniyede bir milyar olmak üzere yaklaşık 86 yıl — gerekir.",
            x: "Oluşturulan UUID'ler",
            y: "Herhangi ikisinin aynı olma olasılığı",
            count: "Oluşturulan",
            chance: "Olasılık",
            half: "%50",
        },
        sorting: {
            title: "Sıralanmış",
            caption:
                "Bu cihazda az önce oluşturulup sıralanan 32 v4 ve 32 v7 UUID. Yatay: oluşturulma sırası; dikey: sıralandıktan sonraki yeri. v7 köşegen üzerinde durur — her yeni değer en sona gider. v4 dağınıktır — her yeni değer herhangi bir yere düşer.",
            made: "Oluşturulma sırası",
            rank: "Sıralamadaki yeri",
            again: "Yeniden oluştur",
            appended: "Sona eklenen: {appended}/{count}",
            point: "{made}. oluşturulan → sıralamada {rank}.",
        },
        reorder: {
            title: "v1 ve v6",
            caption:
                "Standardın v1 ve v6 örnekleri aynı zaman, saat dizisi ve düğümden oluşur. v1 zamanın düşük kısmını önce yazar; v6 ise yüksek ucundan aşağıya doğru yazar. Bu yüzden metin olarak sıralanan v6 zaman sırasındadır, v1 ise değildir.",
            time: "Zaman (60 bit)",
            high: "Yüksek kısım",
            mid: "Orta kısım",
            low: "Düşük kısım",
        },
        hash: {
            title: "Addan UUID'ye",
            caption: "Standardın örneği (Ek A). Değişen iki basamak sürüm ve varyanttır.",
            namespace: "Ad alanı (DNS)",
            name: "Ad (UTF-8)",
            digest: "{algorithm} hash'i — {bits} bit",
            dropped: "Artan {bits} bit atılır",
            stamped: "Sürüm ve varyant yazılmış UUID",
        },
        stamp: {
            title: "Sürüm ve varyantı basamaklarınızın üzerine yazmak",
            caption:
                "Standardın Ek B.2'deki örneği — bir adın SHA-256'sının ilk 32 basamağı. 13. basamak 8 olur; 17. basamak olan 9 (1001) zaten 10 ile başladığı için değişmez.",
            input: "Giren 32 basamak",
            output: "v8",
        },
        order: {
            title: "Sıralanmış",
            caption: "Bu sayfalardaki örnekler, en küçükten başlayarak. Nil her zaman ilk, Max her zaman sondadır.",
        },
    },
    kinds: {
        v4: {
            summary: [
                "Rastgele UUID. 128 bitinden sürüm (4 bit) ve varyant (2 bit) dışındaki 122 bitin tümü rastgeledir.",
                "Değerin bir anlamı yoktur: ne zaman veya nerede oluşturulduğunu göstermez.",
            ],
            facts: [
                { label: "Neyden oluşturulur", value: "122 rastgele bit" },
                { label: "Sıralama", value: "Sıralanmaz" },
                { label: "Ele verdiği", value: "Hiçbir şey" },
                { label: "%50 çakışma olasılığı", value: "Yaklaşık 2,7×10¹⁸ tane oluşturulduğunda" },
                { label: "Standart", value: "RFC 9562, Bölüm 5.4" },
            ],
            how: [
                {
                    title: "Rastgele bitler",
                    text: "Kriptografik olarak güvenli bir rastgelelik kaynağından 128 bit — burada tarayıcının crypto.getRandomValues işlevi.",
                },
                { title: "Sürüm", text: "13. basamak 4 yapılır." },
                { title: "Varyant", text: "17. basamağın ilk iki biti 10 yapılır. Gerisi rastgele kalır." },
            ],
            when: "Özel bir neden yoksa — çoğu tanımlayıcı için. Veritabanı anahtarı olarak işe yarar, ancak her yeni değer dizinde herhangi bir yere düşer; bu yüzden çok büyük tablolar için v7 daha iyidir (standart, Bölüm 2.1).",
            cautions: [
                "Rastgele, gizli demek değildir. Standart (Bölüm 8), bir UUID'nin tahmin edilmesinin zor olduğunun varsayılmamasını söyler.",
                "Yukarıdaki olasılık, eşit dağılımlı rastgele bitler için geçerlidir. Standart, kriptografik olarak güvenli bir rastgelelik kaynağı kullanılmasını söyler (Bölüm 6.9).",
            ],
        },
        v7: {
            summary: [
                "İlk 48 bit Unix zamanını (1970'ten bu yana geçen milisaniye) tutar; geri kalanı rastgele bitlerdir. Bu yüzden oluşturulma sırasına göre sıralanır ve ne zaman oluşturulduğu içinden okunabilir.",
                "Aynı milisaniyede oluşturulan birkaç değer yalnızca zamanla sıraya girmez. Burada zamanın hemen ardından gelen 12 bit (rand_a) bir sayaçtır ve bir milisaniye içinde de oluşturulma sırasını korur (Bölüm 6.2'deki ilk yöntem).",
            ],
            facts: [
                {
                    label: "Neyden oluşturulur",
                    value: "48 bit Unix zamanı + 12 bitlik sayaç + 62 rastgele bit (burada oluşturulduğu şekliyle)",
                },
                { label: "Sıralama", value: "Oluşturulma sırasına göre" },
                { label: "Ele verdiği", value: "Ne zaman oluşturulduğu (milisaniye hassasiyetinde)" },
                { label: "Zaman aralığı", value: "1970'ten 10889 yılına kadar" },
                { label: "Standart", value: "RFC 9562, Bölüm 5.7 ve 6.2" },
            ],
            how: [
                {
                    title: "Zaman",
                    text: "Şu anki zaman, 1970-01-01 00:00 UTC'den bu yana geçen milisaniye olarak ilk 48 bite yazılır.",
                },
                { title: "Sürüm", text: "13. basamak 7 yapılır." },
                {
                    title: "Sayaç",
                    text: "Yeni bir milisaniyedeki ilk değer 12 biti rastgele başlatır (taşmaması için en üst biti 0); aynı milisaniyedeki her sonraki değer bir ekler. Saat geri gitse bile hiçbir zaman öncekinden küçük bir değer oluşmaz.",
                },
                { title: "Varyant ve gerisi", text: "Varyant 10 yapılır; kalan 62 bit rastgeledir." },
            ],
            when: "Veritabanı anahtarları ve zaman sırasıyla biriken kayıtlar, olaylar ve günlükler. Standart da mümkün olduğunda v1 ve v6 yerine v7 kullanılmasını söyler (Bölüm 5.7).",
            cautions: [
                "Ne zaman oluşturulduğunu milisaniye hassasiyetinde ele verir. Bunun bilinmemesi gereken yerde v4 kullanın.",
                "Cihazın saati yanlışsa yazılan zaman da yanlış olur.",
            ],
        },
        v1: {
            summary: [
                "60 bitlik bir zamandan (15 Ekim 1582'den bu yana 100 nanosaniyelik aralıklar), 14 bitlik bir saat dizisinden ve 48 bitlik bir düğümden oluşur.",
                "Zaman, düşük kısmı önce gelecek şekilde yazılır; bu yüzden metni sıralamak onu zaman sırasına koymaz — aşağıdaki çizime bakın.",
                "Düğümün cihazın MAC adresi olması amaçlanmıştı; burada rastgeledir (standart, Bölüm 6.10 — multicast biti 1 yapılarak).",
            ],
            facts: [
                { label: "Neyden oluşturulur", value: "60 bit zaman + 14 bitlik saat dizisi + 48 bitlik düğüm" },
                {
                    label: "Sıralama",
                    value: "Sıralanmaz — baştaki 32 zaman biti yaklaşık her 7 dakikada (429 saniye) bir başa döner",
                },
                { label: "Ele verdiği", value: "Ne zaman oluşturulduğu (100 nanosaniye hassasiyetinde), düğüm" },
                { label: "Zaman aralığı", value: "1582'den 5236 yılına kadar" },
                { label: "Standart", value: "RFC 9562, Bölüm 5.1" },
            ],
            how: [
                {
                    title: "Zaman",
                    text: "Şu anki zaman, 1582-10-15 00:00 UTC'den bu yana 100 nanosaniyelik aralıklarla. Aynı milisaniyede birkaç tane oluşturulursa her biri bir ekler, böylece hiçbiri aynı olmaz.",
                },
                {
                    title: "Bölme",
                    text: "60 bit düşük 32 (time_low), orta 16 (time_mid) ve yüksek 12 (time_high) olarak bölünür ve bu sırayla yazılır; sürüm 1, time_high'ın önüne gelir.",
                },
                {
                    title: "Saat dizisi ve düğüm",
                    text: "Bu sayfa açıkken bir kez rastgele seçilir ve sonra korunur. Düğümün multicast biti 1 yapılır.",
                },
            ],
            when: "v1 kullanan bir sisteme uymak için. Yeni bir şey için v7.",
            cautions: [
                "Ne zaman oluşturulduğunu 100 nanosaniye hassasiyetinde ele verir.",
                "Başka bir programın oluşturduğu v1, düğümünde cihazın MAC adresini tutabilir; bu da o cihazı tanımlayabilir. Standart, UUID'lere MAC adresi konmamasını söyler (Bölüm 8).",
            ],
        },
        v6: {
            summary: [
                "v1 ile aynı zaman, saat dizisi ve düğüm; ancak zaman yüksek ucundan aşağıya doğru yazılır. Bu yüzden oluşturulma sırasına göre sıralanır.",
                "Burada, standardın önerdiği gibi, her UUID yeni bir rastgele saat dizisi ve düğüm alır (Bölüm 5.6).",
            ],
            facts: [
                {
                    label: "Neyden oluşturulur",
                    value: "v1 ile aynı — 60 bit zaman + 14 bitlik saat dizisi + 48 bitlik düğüm",
                },
                { label: "Sıralama", value: "Oluşturulma sırasına göre" },
                { label: "Ele verdiği", value: "Ne zaman oluşturulduğu (100 nanosaniye hassasiyetinde), düğüm" },
                { label: "Zaman aralığı", value: "1582'den 5236 yılına kadar" },
                { label: "Standart", value: "RFC 9562, Bölüm 5.6" },
            ],
            how: [
                { title: "Zaman", text: "v1'deki gibi, 1582-10-15 00:00 UTC'den bu yana 100 nanosaniyelik aralıklar." },
                {
                    title: "Bölme",
                    text: "60 bit yüksek ucundan başlayarak yazılır: 32 bit, 16 bit, sürüm 6, ardından son 12 bit.",
                },
                {
                    title: "Saat dizisi ve düğüm",
                    text: "Her UUID için rastgele seçilir. Düğümün multicast biti 1 yapılır.",
                },
            ],
            when: "v1 kullanan bir sistemin sıralamaya ihtiyacı olduğunda. Standarda göre v1 kullanmayan sistemler v7 kullanmalıdır (Bölüm 5.6).",
            cautions: ["v1 gibi, ne zaman oluşturulduğunu 100 nanosaniye hassasiyetinde ele verir."],
        },
        v5: {
            summary: [
                "Bir ad alanı UUID'si ile bir adın SHA-1 ile hash'lenmesiyle oluşturulur. Aynı ad alanı ve ad, ne zaman ve nerede oluşturulursa oluşturulsun aynı UUID'yi verir.",
                "Standart dört ad alanı belirtir — DNS (alan adları), URL, OID ve X.500 DN — ve başka herhangi bir UUID de ad alanı olarak kullanılabilir. Standart, bir adın nasıl bayta dönüştürüleceğini söylemez; burada UTF-8 kullanılır ve baştaki ve sondaki boşluklar da dahildir.",
            ],
            facts: [
                { label: "Neyden oluşturulur", value: "Ad alanı UUID'si + ad → SHA-1'in (160 bit) ilk 128 biti" },
                { label: "Sıralama", value: "Sıralanmaz" },
                {
                    label: "Ele verdiği",
                    value: "Hiçbir şey — ancak adı tahmin eden onu yeniden oluşturup karşılaştırabilir",
                },
                { label: "Aynı girdi", value: "Her zaman aynı UUID" },
                { label: "Standart", value: "RFC 9562, Bölüm 5.5" },
            ],
            how: [
                { title: "Birleştirme", text: "Adın baytları, ad alanı UUID'sinin 16 baytının arkasına eklenir." },
                { title: "Hash", text: "SHA-1 160 bit verir; yalnızca ilk 128'i kullanılır." },
                {
                    title: "Sürüm ve varyant",
                    text: "13. basamak 5, 17. basamağın ilk iki biti 10 yapılır.",
                },
            ],
            when: "Bir ad her zaman aynı kimliği vermeliyse — örneğin URL başına bir kimlik ya da yeniden oluşturulduğunda aynı çıkan bir anahtar.",
            cautions: [
                "Adı tahmin edebilen herkes UUID'yi hesaplayabilir.",
                "SHA-1 artık güvenlik için kullanılmıyor. v5'i bir sır veya imza olarak kullanmayın.",
            ],
        },
        v3: {
            summary: [
                "v5 ile aynı şekilde oluşturulur, ancak hash MD5'tir. MD5 128 bit verir ve hepsi kullanılır.",
                "Aynı ad alanı ve ad, v3'te ve v5'te farklı UUID'ler verir.",
            ],
            facts: [
                { label: "Neyden oluşturulur", value: "Ad alanı UUID'si + ad → MD5 (128 bit)" },
                { label: "Sıralama", value: "Sıralanmaz" },
                {
                    label: "Ele verdiği",
                    value: "Hiçbir şey — ancak adı tahmin eden onu yeniden oluşturup karşılaştırabilir",
                },
                { label: "Aynı girdi", value: "Her zaman aynı UUID" },
                { label: "Standart", value: "RFC 9562, Bölüm 5.3" },
            ],
            how: [
                { title: "Birleştirme", text: "Adın baytları, ad alanı UUID'sinin 16 baytının arkasına eklenir." },
                { title: "Hash", text: "MD5 128 bit verir." },
                {
                    title: "Sürüm ve varyant",
                    text: "13. basamak 3, 17. basamağın ilk iki biti 10 yapılır.",
                },
            ],
            when: "Yalnızca v3 kullanan bir sisteme uymak için. Yeni bir şey için v5 — standart da v3 yerine v5'i önerir.",
            cautions: [
                "Adı tahmin edebilen herkes UUID'yi hesaplayabilir.",
                "MD5 artık güvenlik için kullanılmıyor. v3'ü bir sır veya imza olarak kullanmayın.",
            ],
        },
        v8: {
            summary: [
                "Yalnızca sürüm (8) ve varyant ayarlanır; diğer 122 bit onu oluşturana kalmıştır. Oluşturanın karar verdiği şeyi tutar — başka hiçbir sürümde olmayan bir zaman düzeni, başka bir hash, bir sistemin kendi numaraları.",
                "Standarda göre SHA-256 gibi SHA-1'den yeni bir hash ile oluşturulan ada dayalı bir UUID de v5 değil v8 olmalıdır (Bölüm 5.5) — aşağıdaki çizim böyle bir UUID'dir.",
                "Burada sürüm ve varyant bitleri, girdiğiniz 32 onaltılık basamağın üzerine yazılır.",
            ],
            facts: [
                { label: "Neyden oluşturulur", value: "Oluşturanın seçtiği 122 bit" },
                { label: "Sıralama", value: "Düzene bağlı" },
                { label: "Ele verdiği", value: "Düzene bağlı" },
                { label: "Benzersizlik", value: "Garanti edilmez — oluşturana kalmıştır" },
                { label: "Standart", value: "RFC 9562, Bölüm 5.8; örnekler Ek B'de" },
            ],
            layoutNote: "Ek B.1'deki örnek (zaman tutan bir düzen). Neyin nerede olduğunu yalnızca oluşturan bilir.",
            how: [
                {
                    title: "İçerik",
                    text: "122 bitin ne tutacağına karar verin — burada 32 basamağı siz yazarsınız.",
                },
                { title: "Sürüm", text: "13. basamak 8 yapılır." },
                { title: "Varyant", text: "17. basamağın ilk iki biti 10 yapılır. Gerisi verildiği gibi kalır." },
            ],
            when: "Bir sistemin kendine ait bir düzene ihtiyacı olduğunda. Başkalarının onu aynı şekilde okuyacağının hiçbir güvencesi yoktur.",
            cautions: [
                "Standart, bir v8'in benzersiz olduğunun varsayılmamasını söyler (Bölüm 5.8). Değerleri birbirinden ayrı tutmak oluşturana kalmıştır.",
                "Bir v8'i okumak, sürümü ve varyantı dışında hiçbir şey söylemez — “Oku” sekmesi de gerisini ayrıştırmaz.",
            ],
        },
        nil: {
            summary: [
                "128 bitinin tümü 0 olan UUID.",
                "Sürüm ve varyant bitleri de 0'dır, bu yüzden bu standardın varyantı değildir. “Oku” sekmesi onu bir sürüm olarak değil, Nil olarak gösterir.",
            ],
            facts: [
                { label: "Değer", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Sıralama", value: "En küçük UUID" },
                { label: "Standart", value: "RFC 9562, Bölüm 5.9" },
            ],
            layoutNote: "Alan yok — 128 bitin tümü 0.",
            how: [],
            when: "UUID gelmesi gereken bir yerde “değer yok” demek için.",
            cautions: ["Nil herkes için aynıdır. Onu hiçbir şeyin kimliği olarak kullanmayın."],
        },
        max: {
            summary: [
                "128 bitinin tümü 1 olan UUID.",
                "Varyant bitleri 111'dir; bu, bu standardın varyantı değildir (gelecek için ayrılmıştır). “Oku” sekmesi onu Max olarak gösterir.",
            ],
            facts: [
                { label: "Değer", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Sıralama", value: "En büyük UUID" },
                { label: "Standart", value: "RFC 9562, Bölüm 5.10" },
            ],
            layoutNote: "Alan yok — 128 bitin tümü 1.",
            how: [],
            when: "Bir listenin sonu gibi, en büyük değeri gerektiren bir yeri doldurmak için.",
            cautions: ["Max herkes için aynıdır. Onu hiçbir şeyin kimliği olarak kullanmayın."],
        },
    },
    privacy: "Oluşturulan UUID'ler ve yapıştırılan metin bu cihazdan hiçbir zaman çıkmaz.",
};
