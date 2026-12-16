import type { Explanation } from "./table";

export const id: Explanation = {
    overview: {
        title: "Apa itu UUID",
        intro: [
            "UUID adalah pengenal 128 bit (16 byte), biasanya ditulis sebagai 32 digit heksadesimal dalam kelompok 8-4-4-4-12. UUID dirancang agar nilai yang dibuat secara terpisah — tanpa bertanya atau mendaftar di mana pun — tidak bertabrakan. Karena itu UUID dipakai untuk ID yang dibuat di banyak tempat sekaligus: kunci basis data, serta ID file, pesan, dan permintaan.",
            "Cara membuat dan membaca UUID ditetapkan oleh standar RFC 9562. GUID adalah hal yang sama. Alat ini membuat dan membaca setiap versi dalam standar.",
        ],
        anatomyTitle: "Bentuknya",
        anatomyCaption:
            "Contoh v4 dari standar (lampiran A). Digit ke-13, 4, adalah versinya; dua bit pertama, 10, dari digit ke-17, 9 (biner 1001), adalah varian standar ini. Isi digit lainnya bergantung pada versinya — pilih salah satu dari daftar.",
        versionDigit: "Versi",
        variantDigit: "Varian",
        glanceTitle: "Sekilas tentang semua versi",
        glanceHead: {
            kind: "Versi",
            made: "Dibuat dari",
            sorted: "Terurut sesuai urutan pembuatan",
            shows: "Yang diungkap nilainya",
        },
        glance: {
            v4: { made: "Bit acak", sorted: "Tidak", shows: "Tidak ada" },
            v7: { made: "Waktu Unix + bit acak", sorted: "Ya", shows: "Kapan dibuat" },
            v1: { made: "Waktu + urutan jam + node", sorted: "Tidak", shows: "Kapan dibuat, node" },
            v6: { made: "Sama seperti v1 — waktu dari ujung atasnya", sorted: "Ya", shows: "Kapan dibuat, node" },
            v5: { made: "SHA-1 dari namespace dan nama", sorted: "Tidak", shows: "Tidak ada" },
            v3: { made: "MD5 dari namespace dan nama", sorted: "Tidak", shows: "Tidak ada" },
            v8: {
                made: "Apa pun yang dipilih pembuatnya",
                sorted: "Bergantung pada tata letak",
                shows: "Bergantung pada tata letak",
            },
            nil: { made: "Semua bit 0", sorted: "Paling kecil", shows: "—" },
            max: { made: "Semua bit 1", sorted: "Paling besar", shows: "—" },
        },
        adviceTitle: "Mana yang dipilih",
        advice: {
            default: {
                title: "Tanpa alasan khusus",
                text: "Gunakan v4. Dengan 122 bit acak, tidak perlu khawatir soal tabrakan, dan nilainya tidak mengungkap apa pun.",
            },
            sorted: {
                title: "Untuk kunci yang terus bertambah dan diurutkan",
                text: "Gunakan v7. Terurut sesuai urutan pembuatan, jadi nilai baru masuk di akhir indeks. Namun v7 mengungkap kapan ia dibuat.",
            },
            named: {
                title: "Saat nama yang sama harus selalu menghasilkan ID yang sama",
                text: "Gunakan v5. v3 adalah cara lama dengan MD5, dan standar menyarankan v5 daripada v3.",
            },
            legacy: {
                title: "Untuk menyesuaikan dengan sistem yang sudah ada",
                text: "Gunakan v1 atau v6 hanya untuk menyesuaikan dengan sistem yang memakainya. Standar menyarankan v7 jika memungkinkan.",
            },
        },
        cautionsTitle: "Perhatikan",
        cautions: [
            "UUID bukan rahasia. Jangan gunakan sebagai kata sandi, token sesi, atau kunci akses — apa pun yang membuka akses bagi siapa saja yang mengetahuinya. Standar (bagian 8) mengatakan hal yang sama.",
            "v1, v6, dan v7 membawa waktu pembuatannya, yang dapat dibaca siapa saja (tab Baca). Jika waktu itu tidak boleh terlihat, gunakan v4.",
            "Beberapa program memasukkan alamat MAC perangkat ke node v1 dan v6. UUID seperti itu dapat mengidentifikasi perangkat yang membuatnya.",
            "v3 dan v5 berasal dari sebuah nama. Siapa pun yang dapat menebak namanya dapat menghitung UUID-nya.",
        ],
    },
    labels: {
        list: "Halaman panduan",
        groups: {
            random: "Acak",
            time: "Waktu",
            name: "Nama",
            custom: "Buatan sendiri",
            special: "Nilai khusus",
        },
        facts: "Ringkasan",
        layout: "Isi setiap digit",
        layoutCaption: "Contoh dari standar. Warna di bawah setiap digit adalah field-nya dalam tabel di bawah.",
        head: { field: "Field", bits: "Bit", value: "Nilai", meaning: "Arti" },
        bitsCount: "{bits} bit",
        fields: {
            time_low: "Waktu, bagian bawah",
            time_mid: "Waktu, bagian tengah",
            time_high: "Waktu, bagian atas",
            unix_ts_ms: "Waktu Unix (milidetik)",
            ver: "Versi",
            var: "Varian — 10: standar ini",
            clock_seq: "Urutan jam",
            node: "Node",
            rand_a: "Acak — penghitung bila dibuat di sini",
            rand_b: "Acak",
            random_a: "Acak",
            random_b: "Acak",
            random_c: "Acak",
            md5_high: "Hash MD5",
            md5_mid: "Hash MD5",
            md5_low: "Hash MD5",
            sha1_high: "Hash SHA-1",
            sha1_mid: "Hash SHA-1",
            sha1_low: "Hash SHA-1",
            custom_a: "Dipilih pembuatnya",
            custom_b: "Dipilih pembuatnya",
            custom_c: "Dipilih pembuatnya",
        },
        timeRead: "Waktu yang tertulis",
        nodeRandom: "Bit multicast node bernilai 1 — node yang dibuat secara acak.",
        nodeMac: "Bit multicast node bernilai 0 — mungkin alamat MAC sebuah perangkat.",
        how: "Cara pembuatannya",
        when: "Kapan digunakan",
        cautions: "Perhatikan",
        related: "Lihat juga",
        collision: {
            title: "Peluang tabrakan",
            caption:
                "Berapa banyak UUID v4 yang dibuat sampai dua di antaranya sama? Inilah peluangnya, dihitung dari 122 bit acak. Diperlukan sekitar 2,7×10¹⁸ — satu miliar per detik selama sekitar 86 tahun — untuk mencapai 50%.",
            x: "UUID yang dibuat",
            y: "Peluang ada dua yang sama",
            count: "Dibuat",
            chance: "Peluang",
            half: "50%",
        },
        sorting: {
            title: "Setelah diurutkan",
            caption:
                "32 UUID v4 dan 32 UUID v7 yang baru saja dibuat di perangkat ini, lalu diurutkan. Mendatar: urutan pembuatan; tegak: posisi setelah diurutkan. v7 berada di garis diagonal — setiap nilai baru masuk paling akhir. v4 tersebar — setiap nilai baru bisa masuk di mana saja.",
            made: "Urutan pembuatan",
            rank: "Posisi setelah diurutkan",
            again: "Buat lagi",
            appended: "Masuk di akhir: {appended}/{count}",
            point: "Dibuat ke-{made} → urutan ke-{rank}",
        },
        reorder: {
            title: "v1 dan v6",
            caption:
                "Contoh v1 dan v6 dari standar dibuat dari waktu, urutan jam, dan node yang sama. v1 menulis bagian bawah waktu lebih dulu; v6 menulisnya dari ujung atas ke bawah. Jadi v6 yang diurutkan sebagai teks berada dalam urutan waktu, sedangkan v1 tidak.",
            time: "Waktu (60 bit)",
            high: "Bagian atas",
            mid: "Bagian tengah",
            low: "Bagian bawah",
        },
        hash: {
            title: "Dari nama ke UUID",
            caption: "Contoh dari standar (lampiran A). Dua digit yang berubah adalah versi dan varian.",
            namespace: "Namespace (DNS)",
            name: "Nama (UTF-8)",
            digest: "Hash {algorithm} — {bits} bit",
            dropped: "Sisa {bits} bit dibuang",
            stamped: "UUID, dengan versi dan varian yang sudah ditulis",
        },
        stamp: {
            title: "Menulis versi dan varian di atas digit Anda",
            caption:
                "Contoh dari standar di lampiran B.2 — 32 digit pertama SHA-256 dari sebuah nama. Digit ke-13 menjadi 8; digit ke-17, 9 (1001), sudah diawali 10, jadi tetap.",
            input: "32 digit masukan",
            output: "v8",
        },
        order: {
            title: "Setelah diurutkan",
            caption: "Contoh-contoh di halaman ini, dari yang terkecil. Nil selalu pertama dan Max selalu terakhir.",
        },
    },
    kinds: {
        v4: {
            summary: [
                "UUID acak. Dari 128 bitnya, semua 122 bit selain versi (4 bit) dan varian (2 bit) bersifat acak.",
                "Nilainya tidak bermakna: tidak menunjukkan kapan atau di mana ia dibuat.",
            ],
            facts: [
                { label: "Dibuat dari", value: "122 bit acak" },
                { label: "Pengurutan", value: "Tidak terurut" },
                { label: "Mengungkap", value: "Tidak ada" },
                { label: "Peluang tabrakan 50%", value: "Setelah sekitar 2,7×10¹⁸ dibuat" },
                { label: "Standar", value: "RFC 9562, bagian 5.4" },
            ],
            how: [
                {
                    title: "Bit acak",
                    text: "128 bit dari sumber acak yang aman secara kriptografis — di sini, crypto.getRandomValues milik browser.",
                },
                { title: "Versi", text: "Digit ke-13 diatur menjadi 4." },
                { title: "Varian", text: "Dua bit pertama digit ke-17 diatur menjadi 10. Sisanya tetap acak." },
            ],
            when: "Tanpa alasan khusus — sebagian besar pengenal. Bisa dipakai sebagai kunci basis data, tetapi setiap nilai baru bisa masuk di mana saja dalam indeks, jadi untuk tabel yang sangat besar v7 lebih baik (standar, bagian 2.1).",
            cautions: [
                "Acak bukan berarti rahasia. Standar (bagian 8) mengatakan jangan menganggap UUID sulit ditebak.",
                "Peluang di atas berlaku untuk bit yang acak secara merata. Standar mengatakan untuk memakai sumber acak yang aman secara kriptografis (bagian 6.9).",
            ],
        },
        v7: {
            summary: [
                "48 bit pertama berisi waktu Unix (milidetik sejak 1970); sisanya bit acak. Jadi v7 terurut sesuai urutan pembuatan, dan waktu pembuatannya dapat dibaca darinya.",
                "Beberapa nilai yang dibuat dalam milidetik yang sama tidak terurut oleh waktu saja. Di sini 12 bit tepat setelah waktu (rand_a) menjadi penghitung, yang menjaga urutan pembuatan bahkan di dalam satu milidetik (metode pertama di bagian 6.2).",
            ],
            facts: [
                {
                    label: "Dibuat dari",
                    value: "48 bit waktu Unix + penghitung 12 bit + 62 bit acak (seperti dibuat di sini)",
                },
                { label: "Pengurutan", value: "Sesuai urutan pembuatan" },
                { label: "Mengungkap", value: "Kapan dibuat (hingga milidetik)" },
                { label: "Rentang waktu", value: "1970 sampai tahun 10889" },
                { label: "Standar", value: "RFC 9562, bagian 5.7 dan 6.2" },
            ],
            how: [
                {
                    title: "Waktu",
                    text: "Waktu saat ini, sebagai milidetik sejak 1970-01-01 00:00 UTC, masuk ke 48 bit pertama.",
                },
                { title: "Versi", text: "Digit ke-13 diatur menjadi 7." },
                {
                    title: "Penghitung",
                    text: "Nilai pertama dalam milidetik baru memulai 12 bit itu secara acak (bit teratasnya 0, agar tidak meluap); setiap nilai berikutnya dalam milidetik yang sama menambah satu. Jam yang mundur tidak pernah menghasilkan nilai yang lebih kecil dari sebelumnya.",
                },
                { title: "Varian dan sisanya", text: "Varian diatur menjadi 10; 62 bit sisanya acak." },
            ],
            when: "Kunci basis data, serta catatan, peristiwa, dan log yang menumpuk menurut urutan waktu. Standar pun menyarankan v7 sebagai pengganti v1 dan v6 jika memungkinkan (bagian 5.7).",
            cautions: [
                "Mengungkap kapan dibuat, hingga milidetik. Jika hal itu tidak boleh diketahui, gunakan v4.",
                "Jika jam perangkat salah, waktu yang tertulis juga salah.",
            ],
        },
        v1: {
            summary: [
                "Terdiri dari waktu 60 bit (interval 100 nanodetik sejak 15 Oktober 1582), urutan jam 14 bit, dan node 48 bit.",
                "Waktu ditulis mulai dari bagian bawahnya, jadi mengurutkan teksnya tidak menghasilkan urutan waktu — lihat gambar di bawah.",
                "Node semula dimaksudkan sebagai alamat MAC perangkat; di sini node bersifat acak (standar, bagian 6.10 — dengan bit multicast diatur menjadi 1).",
            ],
            facts: [
                { label: "Dibuat dari", value: "60 bit waktu + urutan jam 14 bit + node 48 bit" },
                {
                    label: "Pengurutan",
                    value: "Tidak terurut — 32 bit waktu di depan berulang kira-kira setiap 7 menit (429 detik)",
                },
                { label: "Mengungkap", value: "Kapan dibuat (hingga 100 nanodetik), node" },
                { label: "Rentang waktu", value: "1582 sampai tahun 5236" },
                { label: "Standar", value: "RFC 9562, bagian 5.1" },
            ],
            how: [
                {
                    title: "Waktu",
                    text: "Waktu saat ini, dalam interval 100 nanodetik sejak 1582-10-15 00:00 UTC. Beberapa nilai yang dibuat dalam milidetik yang sama masing-masing menambah satu, sehingga tidak ada yang sama.",
                },
                {
                    title: "Pemisahan",
                    text: "60 bit dipisah menjadi 32 bit bawah (time_low), 16 bit tengah (time_mid), dan 12 bit atas (time_high), lalu ditulis dalam urutan itu, dengan versi 1 sebelum time_high.",
                },
                {
                    title: "Urutan jam dan node",
                    text: "Dipilih secara acak sekali selama halaman ini terbuka, lalu dipertahankan. Bit multicast node diatur menjadi 1.",
                },
            ],
            when: "Untuk menyesuaikan dengan sistem yang memakai v1. Untuk hal baru, v7.",
            cautions: [
                "Mengungkap kapan dibuat, hingga 100 nanodetik.",
                "v1 yang dibuat oleh program lain mungkin berisi alamat MAC perangkat di node-nya, yang dapat mengidentifikasi perangkat itu. Standar mengatakan jangan memasukkan alamat MAC ke UUID (bagian 8).",
            ],
        },
        v6: {
            summary: [
                "Waktu, urutan jam, dan node yang sama dengan v1, dengan waktu ditulis dari ujung atas ke bawah. Jadi v6 terurut sesuai urutan pembuatan.",
                "Di sini, seperti yang disarankan standar, setiap UUID mendapat urutan jam dan node acak yang baru (bagian 5.6).",
            ],
            facts: [
                { label: "Dibuat dari", value: "Sama seperti v1 — 60 bit waktu + urutan jam 14 bit + node 48 bit" },
                { label: "Pengurutan", value: "Sesuai urutan pembuatan" },
                { label: "Mengungkap", value: "Kapan dibuat (hingga 100 nanodetik), node" },
                { label: "Rentang waktu", value: "1582 sampai tahun 5236" },
                { label: "Standar", value: "RFC 9562, bagian 5.6" },
            ],
            how: [
                { title: "Waktu", text: "Seperti v1, interval 100 nanodetik sejak 1582-10-15 00:00 UTC." },
                {
                    title: "Pemisahan",
                    text: "60 bit ditulis dari ujung atas: 32 bit, 16 bit, versi 6, lalu 12 bit terakhir.",
                },
                {
                    title: "Urutan jam dan node",
                    text: "Dipilih secara acak untuk setiap UUID. Bit multicast node diatur menjadi 1.",
                },
            ],
            when: "Saat sistem yang memakai v1 memerlukan pengurutan. Sistem yang tidak memakai v1 sebaiknya memakai v7, kata standar (bagian 5.6).",
            cautions: ["Seperti v1, mengungkap kapan dibuat, hingga 100 nanodetik."],
        },
        v5: {
            summary: [
                "Dibuat dengan meng-hash UUID namespace dan sebuah nama dengan SHA-1. Namespace dan nama yang sama menghasilkan UUID yang sama, kapan pun dan di mana pun dibuat.",
                "Standar menyebut empat namespace — DNS (nama domain), URL, OID, dan X.500 DN — dan UUID lain apa pun dapat menjadi namespace. Standar tidak menyebutkan bagaimana nama diubah menjadi byte; di sini dipakai UTF-8, termasuk spasi di kedua ujungnya.",
            ],
            facts: [
                { label: "Dibuat dari", value: "UUID namespace + nama → 128 bit pertama SHA-1 (160 bit)" },
                { label: "Pengurutan", value: "Tidak terurut" },
                {
                    label: "Mengungkap",
                    value: "Tidak ada — tetapi siapa pun yang menebak namanya dapat membuatnya lagi dan membandingkan",
                },
                { label: "Masukan yang sama", value: "Selalu UUID yang sama" },
                { label: "Standar", value: "RFC 9562, bagian 5.5" },
            ],
            how: [
                { title: "Gabungkan", text: "Byte nama diletakkan setelah 16 byte UUID namespace." },
                { title: "Hash", text: "SHA-1 menghasilkan 160 bit; hanya 128 bit pertama yang dipakai." },
                {
                    title: "Versi dan varian",
                    text: "Digit ke-13 diatur menjadi 5, dan dua bit pertama digit ke-17 menjadi 10.",
                },
            ],
            when: "Saat sebuah nama harus selalu menghasilkan ID yang sama — satu ID per URL, misalnya, atau kunci yang tetap sama saat dibuat lagi.",
            cautions: [
                "Siapa pun yang dapat menebak namanya dapat menghitung UUID-nya.",
                "SHA-1 tidak lagi dipakai untuk keamanan. Jangan gunakan v5 sebagai rahasia atau tanda tangan.",
            ],
        },
        v3: {
            summary: [
                "Dibuat dengan cara yang sama seperti v5, tetapi hash-nya MD5. MD5 menghasilkan 128 bit, dan semuanya dipakai.",
                "Namespace dan nama yang sama menghasilkan UUID yang berbeda di v3 dan di v5.",
            ],
            facts: [
                { label: "Dibuat dari", value: "UUID namespace + nama → MD5 (128 bit)" },
                { label: "Pengurutan", value: "Tidak terurut" },
                {
                    label: "Mengungkap",
                    value: "Tidak ada — tetapi siapa pun yang menebak namanya dapat membuatnya lagi dan membandingkan",
                },
                { label: "Masukan yang sama", value: "Selalu UUID yang sama" },
                { label: "Standar", value: "RFC 9562, bagian 5.3" },
            ],
            how: [
                { title: "Gabungkan", text: "Byte nama diletakkan setelah 16 byte UUID namespace." },
                { title: "Hash", text: "MD5 menghasilkan 128 bit." },
                {
                    title: "Versi dan varian",
                    text: "Digit ke-13 diatur menjadi 3, dan dua bit pertama digit ke-17 menjadi 10.",
                },
            ],
            when: "Hanya untuk menyesuaikan dengan sistem yang memakai v3. Untuk hal baru, v5 — standar pun menyarankan v5 daripada v3.",
            cautions: [
                "Siapa pun yang dapat menebak namanya dapat menghitung UUID-nya.",
                "MD5 tidak lagi dipakai untuk keamanan. Jangan gunakan v3 sebagai rahasia atau tanda tangan.",
            ],
        },
        v8: {
            summary: [
                "Hanya versi (8) dan varian yang diatur; 122 bit lainnya terserah pembuatnya. Isinya apa pun yang diputuskan pembuatnya — tata letak waktu yang tidak dimiliki versi lain, hash lain, atau nomor milik suatu sistem.",
                "UUID berbasis nama yang dibuat dengan hash yang lebih baru dari SHA-1, seperti SHA-256, juga harus menjadi v8, bukan v5, kata standar (bagian 5.5) — gambar di bawah adalah salah satunya.",
                "Di sini, bit versi dan varian ditulis di atas 32 digit heksadesimal yang Anda berikan.",
            ],
            facts: [
                { label: "Dibuat dari", value: "122 bit yang dipilih pembuatnya" },
                { label: "Pengurutan", value: "Bergantung pada tata letak" },
                { label: "Mengungkap", value: "Bergantung pada tata letak" },
                { label: "Keunikan", value: "Tidak dijamin — terserah pembuatnya" },
                { label: "Standar", value: "RFC 9562, bagian 5.8; contoh di lampiran B" },
            ],
            layoutNote:
                "Contoh di lampiran B.1 (tata letak yang berisi waktu). Hanya pembuatnya yang tahu apa ada di mana.",
            how: [
                { title: "Isi", text: "Tentukan isi 122 bit itu — di sini, Anda mengetik 32 digitnya." },
                { title: "Versi", text: "Digit ke-13 diatur menjadi 8." },
                {
                    title: "Varian",
                    text: "Dua bit pertama digit ke-17 diatur menjadi 10. Sisanya tetap seperti yang diberikan.",
                },
            ],
            when: "Saat sebuah sistem memerlukan tata letaknya sendiri. Tidak ada yang menjamin pihak lain membacanya dengan cara yang sama.",
            cautions: [
                "Standar mengatakan jangan menganggap v8 unik (bagian 5.8). Menjaga agar nilai tidak sama adalah tanggung jawab pembuatnya.",
                "Membaca v8 hanya memberi tahu versi dan variannya — tab Baca juga tidak menguraikan sisanya.",
            ],
        },
        nil: {
            summary: [
                "UUID yang seluruh 128 bitnya bernilai 0.",
                "Bit versi dan variannya juga 0, jadi bukan varian standar ini. Tab Baca menampilkannya sebagai Nil, bukan sebagai versi.",
            ],
            facts: [
                { label: "Nilai", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Pengurutan", value: "UUID terkecil" },
                { label: "Standar", value: "RFC 9562, bagian 5.9" },
            ],
            layoutNote: "Tidak ada field — seluruh 128 bit bernilai 0.",
            how: [],
            when: "Untuk menyatakan “tidak ada nilai” di tempat yang memerlukan UUID.",
            cautions: ["Nil sama untuk semua orang. Jangan gunakan sebagai ID apa pun."],
        },
        max: {
            summary: [
                "UUID yang seluruh 128 bitnya bernilai 1.",
                "Bit variannya 111, yang bukan milik standar ini (dicadangkan untuk masa depan). Tab Baca menampilkannya sebagai Max.",
            ],
            facts: [
                { label: "Nilai", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Pengurutan", value: "UUID terbesar" },
                { label: "Standar", value: "RFC 9562, bagian 5.10" },
            ],
            layoutNote: "Tidak ada field — seluruh 128 bit bernilai 1.",
            how: [],
            when: "Untuk mengisi tempat yang memerlukan nilai terbesar, seperti akhir daftar.",
            cautions: ["Max sama untuk semua orang. Jangan gunakan sebagai ID apa pun."],
        },
    },
    privacy: "UUID yang dibuat dan teks yang ditempel tidak pernah meninggalkan perangkat ini.",
};
