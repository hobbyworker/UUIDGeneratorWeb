import type { Explanation } from "./table";

export const vi: Explanation = {
    overview: {
        title: "UUID là gì",
        intro: [
            "UUID là mã định danh 128 bit (16 byte), thường được viết thành 32 chữ số thập lục phân theo nhóm 8-4-4-4-12. UUID được thiết kế để các giá trị tạo ra riêng rẽ — không cần hỏi hay đăng ký ở đâu — không trùng nhau, vì vậy nó được dùng cho các ID được tạo ở nhiều nơi cùng lúc: khóa cơ sở dữ liệu, và ID của tệp, tin nhắn, yêu cầu.",
            "Cách tạo và đọc UUID do tiêu chuẩn RFC 9562 quy định. GUID cũng chính là UUID. Công cụ này tạo và đọc được mọi phiên bản trong tiêu chuẩn.",
        ],
        anatomyTitle: "Hình dạng của UUID",
        anatomyCaption:
            "Ví dụ v4 của tiêu chuẩn (phụ lục A). Chữ số thứ 13, 4, là phiên bản; hai bit đầu, 10, của chữ số thứ 17, 9 (nhị phân 1001), là biến thể của tiêu chuẩn này. Các chữ số còn lại chứa gì tùy theo phiên bản — hãy chọn một phiên bản trong danh sách.",
        versionDigit: "Phiên bản",
        variantDigit: "Biến thể",
        glanceTitle: "Tổng quan các phiên bản",
        glanceHead: {
            kind: "Phiên bản",
            made: "Tạo từ",
            sorted: "Sắp xếp theo thứ tự tạo",
            shows: "Giá trị để lộ gì",
        },
        glance: {
            v4: { made: "Các bit ngẫu nhiên", sorted: "Không", shows: "Không gì cả" },
            v7: { made: "Thời gian Unix + các bit ngẫu nhiên", sorted: "Có", shows: "Thời điểm tạo" },
            v1: { made: "Thời gian + chuỗi đồng hồ + nút", sorted: "Không", shows: "Thời điểm tạo, nút" },
            v6: { made: "Giống v1 — thời gian từ phần cao", sorted: "Có", shows: "Thời điểm tạo, nút" },
            v5: { made: "SHA-1 của không gian tên và tên", sorted: "Không", shows: "Không gì cả" },
            v3: { made: "MD5 của không gian tên và tên", sorted: "Không", shows: "Không gì cả" },
            v8: { made: "Tùy bên tạo quyết định", sorted: "Tùy cấu trúc", shows: "Tùy cấu trúc" },
            nil: { made: "Mọi bit là 0", sorted: "Nhỏ nhất", shows: "—" },
            max: { made: "Mọi bit là 1", sorted: "Lớn nhất", shows: "—" },
        },
        adviceTitle: "Nên chọn phiên bản nào",
        advice: {
            default: {
                title: "Khi không có lý do đặc biệt",
                text: "Dùng v4. 122 bit ngẫu nhiên giúp bạn không phải lo trùng lặp, và giá trị không để lộ điều gì.",
            },
            sorted: {
                title: "Cho các khóa tích lũy dần và được sắp xếp",
                text: "Dùng v7. Nó sắp xếp theo thứ tự tạo, nên giá trị mới được thêm vào cuối chỉ mục. Tuy vậy, nó để lộ thời điểm tạo.",
            },
            named: {
                title: "Khi cùng một tên phải luôn cho cùng một ID",
                text: "Dùng v5. v3 là cách cũ hơn dùng MD5, và tiêu chuẩn khuyên dùng v5 thay cho v3.",
            },
            legacy: {
                title: "Để khớp với hệ thống đang dùng",
                text: "Chỉ dùng v1 hoặc v6 để khớp với hệ thống đang dùng chúng. Tiêu chuẩn khuyên dùng v7 khi có thể.",
            },
        },
        cautionsTitle: "Lưu ý",
        cautions: [
            "UUID không phải là bí mật. Đừng dùng nó làm mật khẩu, token phiên hay khóa truy cập — bất cứ thứ gì cho phép ai biết nó cũng vào được. Tiêu chuẩn (mục 8) cũng nói như vậy.",
            "v1, v6 và v7 chứa thời điểm tạo, ai cũng đọc được (thẻ “Đọc”). Ở nơi không được để lộ thời điểm đó, hãy dùng v4.",
            "Một số chương trình đặt địa chỉ MAC của thiết bị vào nút của v1 và v6. UUID như vậy có thể cho biết thiết bị đã tạo ra nó.",
            "v3 và v5 được tạo từ một tên. Ai đoán được tên thì có thể suy ra UUID.",
        ],
    },
    labels: {
        list: "Danh sách giải thích",
        groups: {
            random: "Ngẫu nhiên",
            time: "Thời gian",
            name: "Tên",
            custom: "Tùy chỉnh",
            special: "Giá trị đặc biệt",
        },
        facts: "Tóm tắt",
        layout: "Cấu trúc của giá trị",
        layoutCaption: "Ví dụ của tiêu chuẩn. Màu dưới mỗi chữ số là trường của nó trong bảng bên dưới.",
        head: { field: "Trường", bits: "Bit", value: "Giá trị", meaning: "Ý nghĩa" },
        bitsCount: "{bits} bit",
        fields: {
            time_low: "Thời gian, phần thấp",
            time_mid: "Thời gian, phần giữa",
            time_high: "Thời gian, phần cao",
            unix_ts_ms: "Thời gian Unix (mili giây)",
            ver: "Phiên bản",
            var: "Biến thể — 10: tiêu chuẩn này",
            clock_seq: "Chuỗi đồng hồ",
            node: "Nút",
            rand_a: "Ngẫu nhiên — là bộ đếm khi tạo ở đây",
            rand_b: "Ngẫu nhiên",
            random_a: "Ngẫu nhiên",
            random_b: "Ngẫu nhiên",
            random_c: "Ngẫu nhiên",
            md5_high: "Mã băm MD5",
            md5_mid: "Mã băm MD5",
            md5_low: "Mã băm MD5",
            sha1_high: "Mã băm SHA-1",
            sha1_mid: "Mã băm SHA-1",
            sha1_low: "Mã băm SHA-1",
            custom_a: "Do bên tạo chọn",
            custom_b: "Do bên tạo chọn",
            custom_c: "Do bên tạo chọn",
        },
        timeRead: "Thời gian được ghi",
        nodeRandom: "Bit multicast của nút là 1 — nút được tạo ngẫu nhiên.",
        nodeMac: "Bit multicast của nút là 0 — có thể là địa chỉ MAC của một thiết bị.",
        how: "Cách tạo",
        when: "Khi nào nên dùng",
        cautions: "Lưu ý",
        related: "Xem thêm",
        collision: {
            title: "Xác suất trùng lặp",
            caption:
                "Phải tạo bao nhiêu UUID v4 thì sẽ có hai cái trùng nhau? Đây là xác suất tính từ 122 bit ngẫu nhiên. Cần khoảng 2,7×10¹⁸ UUID — một tỷ mỗi giây trong khoảng 86 năm — để đạt 50%.",
            x: "Số UUID đã tạo",
            y: "Xác suất có hai cái bất kỳ trùng nhau",
            count: "Đã tạo",
            chance: "Xác suất",
            half: "50%",
        },
        sorting: {
            title: "Khi sắp xếp",
            caption:
                "32 UUID v4 và 32 UUID v7 vừa được tạo trên thiết bị này, rồi được sắp xếp. Trục ngang: thứ tự tạo; trục dọc: vị trí sau khi sắp xếp. v7 nằm trên đường chéo — mỗi giá trị mới đứng ở cuối cùng. v4 nằm rải rác — mỗi giá trị mới rơi vào bất kỳ chỗ nào.",
            made: "Thứ tự tạo",
            rank: "Vị trí sau khi sắp xếp",
            again: "Tạo lại",
            appended: "Đứng ở cuối: {appended}/{count}",
            point: "Tạo thứ {made} → sau khi sắp xếp: thứ {rank}",
        },
        reorder: {
            title: "v1 và v6",
            caption:
                "Ví dụ v1 và v6 của tiêu chuẩn được tạo từ cùng thời gian, chuỗi đồng hồ và nút. v1 ghi phần thấp của thời gian trước; v6 ghi từ phần cao xuống. Vì vậy, sắp xếp v6 như văn bản sẽ theo thứ tự thời gian, còn v1 thì không.",
            time: "Thời gian (60 bit)",
            high: "Phần cao",
            mid: "Phần giữa",
            low: "Phần thấp",
        },
        hash: {
            title: "Từ tên đến UUID",
            caption: "Ví dụ của tiêu chuẩn (phụ lục A). Hai chữ số thay đổi là phiên bản và biến thể.",
            namespace: "Không gian tên (DNS)",
            name: "Tên (UTF-8)",
            digest: "Mã băm {algorithm} — {bits} bit",
            dropped: "{bits} bit còn thừa bị bỏ đi",
            stamped: "UUID, với phiên bản và biến thể được ghi vào",
        },
        stamp: {
            title: "Ghi phiên bản và biến thể đè lên các chữ số của bạn",
            caption:
                "Ví dụ trong phụ lục B.2 của tiêu chuẩn — 32 chữ số đầu của mã băm SHA-256 của một tên. Chữ số thứ 13 thành 8; chữ số thứ 17, 9 (1001), vốn đã bắt đầu bằng 10, nên giữ nguyên.",
            input: "32 chữ số đầu vào",
            output: "v8",
        },
        order: {
            title: "Khi sắp xếp",
            caption: "Các ví dụ trong những trang này, từ nhỏ đến lớn. Nil luôn đứng đầu và Max luôn đứng cuối.",
        },
    },
    kinds: {
        v4: {
            summary: [
                "UUID ngẫu nhiên. Trong 128 bit, tất cả 122 bit trừ phiên bản (4 bit) và biến thể (2 bit) đều ngẫu nhiên.",
                "Giá trị không mang ý nghĩa gì: không cho biết nó được tạo khi nào hay ở đâu.",
            ],
            facts: [
                { label: "Tạo từ", value: "122 bit ngẫu nhiên" },
                { label: "Sắp xếp", value: "Không theo thứ tự tạo" },
                { label: "Để lộ", value: "Không gì cả" },
                { label: "Xác suất trùng 50%", value: "Khi đã tạo khoảng 2,7×10¹⁸ UUID" },
                { label: "Tiêu chuẩn", value: "RFC 9562, mục 5.4" },
            ],
            how: [
                {
                    title: "Các bit ngẫu nhiên",
                    text: "128 bit từ một nguồn ngẫu nhiên an toàn về mật mã — ở đây là crypto.getRandomValues của trình duyệt.",
                },
                { title: "Phiên bản", text: "Chữ số thứ 13 được đặt là 4." },
                {
                    title: "Biến thể",
                    text: "Hai bit đầu của chữ số thứ 17 được đặt là 10. Phần còn lại vẫn ngẫu nhiên.",
                },
            ],
            when: "Khi không có lý do đặc biệt — phần lớn các mã định danh. Có thể dùng làm khóa cơ sở dữ liệu, nhưng mỗi giá trị mới rơi vào chỗ bất kỳ trong chỉ mục, nên với bảng rất lớn thì v7 tốt hơn (tiêu chuẩn, mục 2.1).",
            cautions: [
                "Ngẫu nhiên không có nghĩa là bí mật. Tiêu chuẩn (mục 8) nói không nên cho rằng UUID khó đoán.",
                "Xác suất ở trên đúng với các bit ngẫu nhiên đều. Tiêu chuẩn yêu cầu dùng nguồn ngẫu nhiên an toàn về mật mã (mục 6.9).",
            ],
        },
        v7: {
            summary: [
                "48 bit đầu chứa thời gian Unix (số mili giây kể từ năm 1970); phần còn lại là các bit ngẫu nhiên. Vì vậy nó sắp xếp theo thứ tự tạo, và có thể đọc được thời điểm tạo từ nó.",
                "Nhiều UUID tạo trong cùng một mili giây không thể xếp thứ tự chỉ bằng thời gian. Ở đây, 12 bit ngay sau thời gian (rand_a) là một bộ đếm, giúp giữ thứ tự tạo cả trong cùng một mili giây (phương pháp thứ nhất của mục 6.2).",
            ],
            facts: [
                {
                    label: "Tạo từ",
                    value: "48 bit thời gian Unix + bộ đếm 12 bit + 62 bit ngẫu nhiên (theo cách tạo ở đây)",
                },
                { label: "Sắp xếp", value: "Theo thứ tự tạo" },
                { label: "Để lộ", value: "Thời điểm tạo (đến mili giây)" },
                { label: "Phạm vi thời gian", value: "Từ 1970 đến năm 10889" },
                { label: "Tiêu chuẩn", value: "RFC 9562, mục 5.7 và 6.2" },
            ],
            how: [
                {
                    title: "Thời gian",
                    text: "Thời gian hiện tại, tính bằng mili giây kể từ 1970-01-01 00:00 UTC, được ghi vào 48 bit đầu.",
                },
                { title: "Phiên bản", text: "Chữ số thứ 13 được đặt là 7." },
                {
                    title: "Bộ đếm",
                    text: "Giá trị đầu tiên trong một mili giây mới đặt 12 bit thành một số ngẫu nhiên (bit cao nhất là 0 để không bị tràn); mỗi giá trị tiếp theo trong cùng mili giây cộng thêm một. Dù đồng hồ lùi lại, giá trị tạo ra cũng không bao giờ nhỏ hơn giá trị trước.",
                },
                {
                    title: "Biến thể và phần còn lại",
                    text: "Biến thể được đặt là 10; 62 bit còn lại là ngẫu nhiên.",
                },
            ],
            when: "Khóa cơ sở dữ liệu, và các bản ghi, sự kiện, nhật ký tích lũy theo thứ tự thời gian. Tiêu chuẩn cũng khuyên dùng v7 thay cho v1 và v6 khi có thể (mục 5.7).",
            cautions: [
                "Nó để lộ thời điểm tạo, đến mili giây. Ở nơi không được để người khác biết thời điểm đó, hãy dùng v4.",
                "Nếu đồng hồ của thiết bị sai thì thời gian được ghi cũng sai.",
            ],
        },
        v1: {
            summary: [
                "Gồm thời gian 60 bit (số khoảng 100 nano giây kể từ ngày 15 tháng 10 năm 1582), chuỗi đồng hồ 14 bit và nút 48 bit.",
                "Thời gian được ghi từ phần thấp trước, nên sắp xếp như văn bản sẽ không theo thứ tự thời gian — xem hình bên dưới.",
                "Nút vốn được dự định là địa chỉ MAC của thiết bị; ở đây nó là ngẫu nhiên (tiêu chuẩn, mục 6.10 — với bit multicast đặt là 1).",
            ],
            facts: [
                { label: "Tạo từ", value: "60 bit thời gian + chuỗi đồng hồ 14 bit + nút 48 bit" },
                {
                    label: "Sắp xếp",
                    value: "Không theo thứ tự tạo — 32 bit thời gian ở đầu quay vòng lại khoảng mỗi 7 phút (429 giây)",
                },
                { label: "Để lộ", value: "Thời điểm tạo (đến 100 nano giây), nút" },
                { label: "Phạm vi thời gian", value: "Từ 1582 đến năm 5236" },
                { label: "Tiêu chuẩn", value: "RFC 9562, mục 5.1" },
            ],
            how: [
                {
                    title: "Thời gian",
                    text: "Thời gian hiện tại, tính bằng số khoảng 100 nano giây kể từ 1582-10-15 00:00 UTC. Nhiều UUID tạo trong cùng một mili giây sẽ lần lượt cộng thêm một, nên không cái nào trùng nhau.",
                },
                {
                    title: "Chia tách",
                    text: "60 bit được chia thành 32 bit thấp (time_low), 16 bit giữa (time_mid) và 12 bit cao (time_high), ghi theo thứ tự đó, với phiên bản 1 đứng trước time_high.",
                },
                {
                    title: "Chuỗi đồng hồ và nút",
                    text: "Được chọn ngẫu nhiên một lần khi trang này đang mở, rồi giữ nguyên. Bit multicast của nút được đặt là 1.",
                },
            ],
            when: "Để khớp với hệ thống dùng v1. Với hệ thống mới, hãy dùng v7.",
            cautions: [
                "Nó để lộ thời điểm tạo, đến 100 nano giây.",
                "v1 do chương trình khác tạo có thể chứa địa chỉ MAC của thiết bị trong nút, từ đó có thể nhận ra thiết bị đó. Tiêu chuẩn nói không nên đưa địa chỉ MAC vào UUID (mục 8).",
            ],
        },
        v6: {
            summary: [
                "Cùng thời gian, chuỗi đồng hồ và nút như v1, nhưng thời gian được ghi từ phần cao xuống. Vì vậy nó sắp xếp theo thứ tự tạo.",
                "Ở đây, theo khuyến nghị của tiêu chuẩn, mỗi UUID có chuỗi đồng hồ và nút ngẫu nhiên mới (mục 5.6).",
            ],
            facts: [
                { label: "Tạo từ", value: "Giống v1 — 60 bit thời gian + chuỗi đồng hồ 14 bit + nút 48 bit" },
                { label: "Sắp xếp", value: "Theo thứ tự tạo" },
                { label: "Để lộ", value: "Thời điểm tạo (đến 100 nano giây), nút" },
                { label: "Phạm vi thời gian", value: "Từ 1582 đến năm 5236" },
                { label: "Tiêu chuẩn", value: "RFC 9562, mục 5.6" },
            ],
            how: [
                { title: "Thời gian", text: "Như v1, số khoảng 100 nano giây kể từ 1582-10-15 00:00 UTC." },
                {
                    title: "Chia tách",
                    text: "60 bit được ghi từ phần cao: 32 bit, 16 bit, phiên bản 6, rồi 12 bit cuối.",
                },
                {
                    title: "Chuỗi đồng hồ và nút",
                    text: "Được chọn ngẫu nhiên cho mỗi UUID. Bit multicast của nút được đặt là 1.",
                },
            ],
            when: "Khi hệ thống dùng v1 cần sắp xếp. Tiêu chuẩn nói các hệ thống không dùng v1 nên dùng v7 (mục 5.6).",
            cautions: ["Giống v1, nó để lộ thời điểm tạo, đến 100 nano giây."],
        },
        v5: {
            summary: [
                "Được tạo bằng cách băm một UUID không gian tên và một tên bằng SHA-1. Cùng không gian tên và tên sẽ cho cùng một UUID, bất kể tạo lúc nào và ở đâu.",
                "Tiêu chuẩn nêu tên bốn không gian tên — DNS (tên miền), URL, OID và X.500 DN — và bất kỳ UUID nào khác cũng có thể dùng làm không gian tên. Tiêu chuẩn không quy định cách chuyển tên thành byte; ở đây dùng UTF-8, kể cả dấu cách ở hai đầu.",
            ],
            facts: [
                { label: "Tạo từ", value: "UUID không gian tên + tên → 128 bit đầu của SHA-1 (160 bit)" },
                { label: "Sắp xếp", value: "Không theo thứ tự tạo" },
                { label: "Để lộ", value: "Không gì cả — nhưng ai đoán được tên có thể tạo lại và so sánh" },
                { label: "Cùng đầu vào", value: "Luôn cùng một UUID" },
                { label: "Tiêu chuẩn", value: "RFC 9562, mục 5.5" },
            ],
            how: [
                { title: "Ghép", text: "Các byte của tên được đặt sau 16 byte của UUID không gian tên." },
                { title: "Băm", text: "SHA-1 cho ra 160 bit; chỉ dùng 128 bit đầu." },
                {
                    title: "Phiên bản và biến thể",
                    text: "Chữ số thứ 13 được đặt là 5, và hai bit đầu của chữ số thứ 17 là 10.",
                },
            ],
            when: "Khi một tên phải luôn cho cùng một ID — chẳng hạn mỗi URL một ID, hoặc một khóa vẫn giống hệt khi được tạo lại.",
            cautions: [
                "Ai đoán được tên thì có thể suy ra UUID.",
                "SHA-1 không còn được dùng cho mục đích bảo mật. Đừng dùng v5 làm bí mật hay chữ ký.",
            ],
        },
        v3: {
            summary: [
                "Được tạo theo cùng cách như v5, nhưng hàm băm là MD5. MD5 cho ra 128 bit, tất cả đều được dùng.",
                "Cùng không gian tên và tên sẽ cho ra UUID khác nhau ở v3 và v5.",
            ],
            facts: [
                { label: "Tạo từ", value: "UUID không gian tên + tên → MD5 (128 bit)" },
                { label: "Sắp xếp", value: "Không theo thứ tự tạo" },
                { label: "Để lộ", value: "Không gì cả — nhưng ai đoán được tên có thể tạo lại và so sánh" },
                { label: "Cùng đầu vào", value: "Luôn cùng một UUID" },
                { label: "Tiêu chuẩn", value: "RFC 9562, mục 5.3" },
            ],
            how: [
                { title: "Ghép", text: "Các byte của tên được đặt sau 16 byte của UUID không gian tên." },
                { title: "Băm", text: "MD5 cho ra 128 bit." },
                {
                    title: "Phiên bản và biến thể",
                    text: "Chữ số thứ 13 được đặt là 3, và hai bit đầu của chữ số thứ 17 là 10.",
                },
            ],
            when: "Chỉ để khớp với hệ thống dùng v3. Với hệ thống mới, hãy dùng v5 — tiêu chuẩn cũng khuyên dùng v5 thay cho v3.",
            cautions: [
                "Ai đoán được tên thì có thể suy ra UUID.",
                "MD5 không còn được dùng cho mục đích bảo mật. Đừng dùng v3 làm bí mật hay chữ ký.",
            ],
        },
        v8: {
            summary: [
                "Chỉ có phiên bản (8) và biến thể được đặt; 122 bit còn lại tùy bên tạo. Nó chứa những gì bên tạo quyết định — một cấu trúc thời gian mà không phiên bản nào khác có, một hàm băm khác, các con số riêng của một hệ thống.",
                "Theo tiêu chuẩn (mục 5.5), UUID dựa trên tên được tạo bằng hàm băm mới hơn SHA-1, chẳng hạn SHA-256, cũng phải là v8 chứ không phải v5 — hình bên dưới là một ví dụ.",
                "Ở đây, các bit phiên bản và biến thể được ghi đè lên 32 chữ số thập lục phân bạn nhập.",
            ],
            facts: [
                { label: "Tạo từ", value: "122 bit do bên tạo chọn" },
                { label: "Sắp xếp", value: "Tùy cấu trúc" },
                { label: "Để lộ", value: "Tùy cấu trúc" },
                { label: "Tính duy nhất", value: "Không được đảm bảo — tùy bên tạo" },
                { label: "Tiêu chuẩn", value: "RFC 9562, mục 5.8; ví dụ trong phụ lục B" },
            ],
            layoutNote:
                "Ví dụ trong phụ lục B.1 (một cấu trúc có chứa thời gian). Chỉ bên tạo mới biết chỗ nào chứa gì.",
            how: [
                { title: "Nội dung", text: "Quyết định 122 bit chứa gì — ở đây, bạn nhập 32 chữ số." },
                { title: "Phiên bản", text: "Chữ số thứ 13 được đặt là 8." },
                {
                    title: "Biến thể",
                    text: "Hai bit đầu của chữ số thứ 17 được đặt là 10. Phần còn lại giữ nguyên như đã nhập.",
                },
            ],
            when: "Khi hệ thống cần một cấu trúc riêng. Không có gì đảm bảo nơi khác sẽ đọc nó theo cùng cách.",
            cautions: [
                "Tiêu chuẩn nói không nên cho rằng v8 là duy nhất (mục 5.8). Giữ cho các giá trị không trùng nhau là việc của bên tạo.",
                "Đọc một v8 chỉ cho biết phiên bản và biến thể của nó — thẻ “Đọc” cũng không phân tích phần còn lại.",
            ],
        },
        nil: {
            summary: [
                "UUID có cả 128 bit đều là 0.",
                "Các bit phiên bản và biến thể của nó cũng là 0, nên nó không phải biến thể của tiêu chuẩn này. Thẻ “Đọc” hiển thị nó là Nil, không phải một phiên bản.",
            ],
            facts: [
                { label: "Giá trị", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Sắp xếp", value: "UUID nhỏ nhất" },
                { label: "Tiêu chuẩn", value: "RFC 9562, mục 5.9" },
            ],
            layoutNote: "Không có trường nào — cả 128 bit đều là 0.",
            how: [],
            when: "Để biểu thị “không có giá trị” ở chỗ cần một UUID.",
            cautions: ["Nil giống nhau với mọi người. Đừng dùng nó làm ID cho bất cứ thứ gì."],
        },
        max: {
            summary: [
                "UUID có cả 128 bit đều là 1.",
                "Các bit biến thể của nó là 111, không thuộc tiêu chuẩn này (được dành riêng cho tương lai). Thẻ “Đọc” hiển thị nó là Max.",
            ],
            facts: [
                { label: "Giá trị", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Sắp xếp", value: "UUID lớn nhất" },
                { label: "Tiêu chuẩn", value: "RFC 9562, mục 5.10" },
            ],
            layoutNote: "Không có trường nào — cả 128 bit đều là 1.",
            how: [],
            when: "Để lấp chỗ cần giá trị lớn nhất, chẳng hạn cuối một danh sách.",
            cautions: ["Max giống nhau với mọi người. Đừng dùng nó làm ID cho bất cứ thứ gì."],
        },
    },
    privacy: "Các UUID đã tạo và văn bản đã dán không bao giờ rời khỏi thiết bị này.",
};
