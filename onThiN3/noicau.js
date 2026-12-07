// Từ nối câu (接続詞) – N3
window.N3_TOPIC = {
  key: "noicau",
  short: "Từ nối câu",
  title: "接続詞 Từ nối câu",
  kind: "vocab",
  intro: "Từ nối xuất hiện ở **文法 (chọn từ nối)**, **文章の文法** (điền vào đoạn văn) và là chìa khóa đọc hiểu. Bước đầu tiên luôn là xác định **quan hệ giữa 2 câu**: nguyên nhân–kết quả? trái ngược? thêm vào? giải thích? đổi chủ đề?",
  groups: [
    {
      title: "順接 – Nguyên nhân → kết quả",
      desc: "Câu trước là **lý do / tình huống**, câu sau là **kết quả / hành động**.",
      compare: [
        ["だから / ですから", "vì vậy (khẩu ngữ, sau được ý chí, mệnh lệnh)", "だから、早く寝なさい"],
        ["それで", "vì thế nên (kết quả **đã xảy ra**; không theo sau mệnh lệnh/ý chí)", "それで、学校を休んだ"],
        ["そこで", "vì vậy (nên đã làm gì để giải quyết) – sau là **hành động có chủ ý**", "そこで、〜することにした"],
        ["したがって", "do đó (văn viết, logic, toán học)", "したがって、A＞C"],
        ["すると", "thế rồi thì (làm A thì B xảy ra ngay / phát hiện)", "ボタンを押した。すると…"],
        ["その結果[けっか]", "kết quả là", "その結果、合格できた"],
        ["そのため", "vì lý do đó (văn viết, tin tức – trung tính)", "そのため、欠航になった"]
      ],
      tips: [
        "**それで vs そこで**: \"困った → そこで, 〜した\" (giải pháp chủ động); \"熱があった → それで, 休んだ\" (hệ quả tự nhiên).",
        "**すると** không dùng cho ý chí của người nói ở vế sau; vế sau là điều **xảy ra / phát hiện** (ドアが開いた, 〜がいた).",
        "Câu sau là **mệnh lệnh / rủ rê** → chỉ dùng **だから** (không dùng それで / したがって)."
      ],
      items: [
        { w: "だから", pos: "conj", lv: "N5", m: "vì vậy, cho nên", syn: "therefore", ex: "外[そと]は雨[あめ]が強[つよ]い。｛だから｝、今日[きょう]の試合[しあい]は中止[ちゅうし]だ。", vi: "Ngoài trời mưa to. Vì vậy trận đấu hôm nay bị hủy.", dis: ["しかし", "ところで", "または"] },
        { w: "それで", pos: "conj", lv: "N4", m: "vì thế nên (hệ quả đã xảy ra); rồi sao nữa?", syn: "therefore", ex: "昨日[きのう]は熱[ねつ]があった。｛それで｝、学校[がっこう]を休[やす]んだ。", vi: "Hôm qua tôi bị sốt. Vì thế nên đã nghỉ học.", dis: ["ところが", "さて", "しかも"] },
        { w: "そこで", pos: "conj", lv: "N3", m: "vì vậy (nên đã làm gì để giải quyết)", ex: "駅前[えきまえ]に駐車場[ちゅうしゃじょう]がなくて、住民[じゅうみん]が困[こま]っていた。｛そこで｝、市[し]は新[あたら]しい駐車場[ちゅうしゃじょう]を作[つく]ることにした。", vi: "Trước ga không có bãi đỗ xe, người dân gặp khó khăn. Vì vậy thành phố quyết định xây bãi đỗ mới.", dis: ["ところが", "なぜなら", "または"] },
        { w: "したがって", pos: "conj", lv: "N3", m: "do đó, bởi vậy (văn viết)", syn: "therefore", ex: "AはBより大[おお]きい。BはCより大[おお]きい。｛したがって｝、AはCより大[おお]きい。", vi: "A lớn hơn B. B lớn hơn C. Do đó A lớn hơn C.", dis: ["ところが", "ところで", "それとも"] },
        { w: "すると", pos: "conj", lv: "N3", m: "thế rồi thì, liền đó", ex: "ボタンを押[お]した。｛すると｝、ドアがゆっくり開[ひら]いた。", vi: "Tôi bấm nút. Thế là cánh cửa từ từ mở ra.", dis: ["ところで", "なぜなら", "または"] },
        { w: "その結果[けっか]", pos: "conj", lv: "N3", m: "kết quả là", syn: "therefore", ex: "毎日[まいにち]三時間[さんじかん]勉強[べんきょう]した。｛その結果[けっか]｝、N3に合格[ごうかく]できた。", vi: "Tôi học 3 tiếng mỗi ngày. Kết quả là đã đỗ N3.", dis: ["ところが", "たとえば", "それとも"] },
        { w: "そのため", pos: "conj", lv: "N3", m: "vì lý do đó, do đó (văn viết)", syn: "therefore", ex: "台風[たいふう]が近[ちか]づいている。｛そのため｝、明日[あした]の飛行機[ひこうき]はすべて欠航[けっこう]になった。", vi: "Bão đang đến gần. Vì lý do đó, toàn bộ chuyến bay ngày mai đã bị hủy.", dis: ["ところが", "たとえば", "それとも"], note: "**そのため** = それが原因で (hay gặp trong tin tức, bài đọc). Dạng **そのために** còn có nghĩa mục đích: \"để làm việc đó\"." }
      ]
    },
    {
      title: "逆接 – Trái ngược",
      desc: "Câu sau **trái với điều mong đợi** từ câu trước.",
      compare: [
        ["しかし / けれども / でも", "nhưng (しかし: văn viết; でも: khẩu ngữ)", "trung tính"],
        ["ところが", "thế nhưng (kết quả **bất ngờ**, trái dự đoán) – vế sau là sự thật, không dùng ý chí", "〜と思っていた。ところが…"],
        ["それなのに", "vậy mà (kèm **bất mãn, tiếc nuối**)", "あんなに頑張った。それなのに…"],
        ["それでも", "dù vậy vẫn (giữ nguyên hành động/ý định)", "止められた。それでも…"],
        ["それにもかかわらず", "mặc dù vậy (văn viết, khách quan, không kèm cảm xúc)", "反対された。それにもかかわらず…"],
        ["だが", "nhưng (văn viết, bài luận thể だ・である)", "〜。だが、〜"]
      ],
      tips: [
        "**ところが**: người nói **bất ngờ** – vế trước hay có 〜と思った / 〜はずだった / 予報では〜.",
        "**それなのに** mang cảm xúc bất mãn: \"vậy mà…!\". **それでも** = dù thế vẫn (ý chí kiên trì).",
        "Đáp án nhiễu kinh điển của nhóm này là **だから / そのうえ** – kiểm tra chiều nghĩa của 2 câu.",
        "**それにもかかわらず** = phiên bản văn viết của それなのに; gốc là ngữ pháp **N／普通形 + にもかかわらず** (mặc dù)."
      ],
      items: [
        { w: "しかし", pos: "conj", lv: "N4", m: "nhưng, tuy nhiên", syn: "but", ex: "この店[みせ]の料理[りょうり]はおいしい。｛しかし｝、値段[ねだん]が高[たか]すぎる。", vi: "Đồ ăn quán này ngon. Nhưng giá đắt quá.", dis: ["だから", "そのうえ", "すると"] },
        { w: "でも", pos: "conj", lv: "N5", m: "nhưng (khẩu ngữ)", syn: "but", ex: "旅行[りょこう]に行[い]きたい。｛でも｝、休[やす]みが取[と]れない。", vi: "Muốn đi du lịch. Nhưng không xin nghỉ được.", dis: ["だから", "それに", "すると"] },
        { w: "ところが", pos: "conj", lv: "N3", m: "thế nhưng (bất ngờ, trái dự đoán)", ex: "天気予報[てんきよほう]では晴[は]れだと言[い]っていた。｛ところが｝、午後[ごご]から大雨[おおあめ]になった。", vi: "Dự báo nói trời nắng. Thế nhưng từ chiều lại mưa to.", dis: ["だから", "そこで", "それに"] },
        { w: "それなのに", pos: "conj", lv: "N3", m: "vậy mà (bất mãn)", syn: "despite", ex: "あんなに一生懸命[いっしょうけんめい]練習[れんしゅう]した。｛それなのに｝、試合[しあい]に負[ま]けてしまった。", vi: "Đã luyện tập chăm chỉ đến thế. Vậy mà vẫn thua.", dis: ["だから", "そのうえ", "すると"] },
        { w: "それでも", pos: "conj", lv: "N3", m: "dù vậy vẫn", syn: "despite", ex: "医者[いしゃ]に何度[なんど]も注意[ちゅうい]された。｛それでも｝、彼[かれ]はたばこをやめなかった。", vi: "Bị bác sĩ nhắc nhiều lần. Dù vậy anh ta vẫn không bỏ thuốc.", dis: ["だから", "そこで", "すると"] },
        { w: "けれども", pos: "conj", lv: "N4", m: "nhưng, tuy nhiên", syn: "but", ex: "この靴[くつ]はデザインがいい。｛けれども｝、長[なが]く歩[ある]くと足[あし]が痛[いた]くなる。", vi: "Đôi giày này kiểu dáng đẹp. Nhưng đi bộ lâu thì bị đau chân.", dis: ["だから", "そのうえ", "そこで"] },
        { w: "だが", pos: "conj", lv: "N3", m: "nhưng (văn viết, bài luận)", syn: "but", ex: "科学[かがく]技術[ぎじゅつ]の発達[はったつ]で、生活[せいかつ]は便利[べんり]になった。｛だが｝、失[うしな]ったものも少[すく]なくない。", vi: "Nhờ khoa học kỹ thuật phát triển, cuộc sống đã tiện lợi hơn. Nhưng những thứ đã mất đi cũng không ít.", dis: ["そのうえ", "たとえば", "なぜなら"], note: "**だが** = しかし, dùng trong bài luận / tùy bút viết thể **〜だ・〜である** → gặp rất nhiều ở 読解." },
        { w: "それにもかかわらず", pos: "conj", lv: "N3", m: "mặc dù vậy, bất chấp điều đó (văn viết)", syn: "despite", ex: "このダムの計画[けいかく]には多[おお]くの住民[じゅうみん]が反対[はんたい]した。｛それにもかかわらず｝、工事[こうじ]は予定[よてい]どおり始[はじ]められた。", vi: "Nhiều người dân phản đối kế hoạch xây đập này. Mặc dù vậy, công trình vẫn được khởi công đúng dự định.", dis: ["そのため", "そのうえ", "たとえば"], note: "Đầu câu có thể viết **それにもかかわらず** hoặc chỉ **にもかかわらず**. Giữa câu: 雨**にもかかわらず**、試合は行われた (mặc dù mưa)." }
      ]
    },
    {
      title: "添加 – Thêm vào (cùng chiều)",
      desc: "Câu sau **bổ sung thêm** thông tin **cùng chiều** (tốt + tốt, xấu + xấu).",
      tips: [
        "**そのうえ / しかも / それに** đều = \"hơn nữa\". **しかも** nhấn mạnh điều bất ngờ hơn; **それに** khẩu ngữ, hay đi với 〜し.",
        "Nếu 2 câu **trái chiều** (tốt + xấu) thì KHÔNG dùng nhóm này → dùng しかし / ただし.",
        "**さらに** = hơn nữa, thêm nữa (mức độ tăng); **また** = ngoài ra, đồng thời (liệt kê ngang hàng).",
        "**おまけに** hay dùng khi **chuyện xấu chồng thêm chuyện xấu** (khẩu ngữ); **それに加えて** là cách nói văn viết."
      ],
      items: [
        { w: "そのうえ", pos: "conj", lv: "N3", m: "hơn nữa, thêm vào đó", syn: "moreover", ex: "この部屋[へや]は広[ひろ]くて明[あか]るい。｛そのうえ｝、家賃[やちん]も安[やす]い。", vi: "Phòng này rộng và sáng. Hơn nữa tiền thuê còn rẻ.", dis: ["しかし", "ところが", "それとも"] },
        { w: "それに", pos: "conj", lv: "N4", m: "thêm nữa, vả lại (khẩu ngữ)", syn: "moreover", ex: "今日[きょう]は雨[あめ]だし、｛それに｝風[かぜ]も強[つよ]い。出[で]かけるのはやめよう。", vi: "Hôm nay mưa, vả lại gió cũng mạnh. Thôi đừng đi ra ngoài.", dis: ["ところが", "それとも", "なぜなら"] },
        { w: "しかも", pos: "conj", lv: "N3", m: "hơn thế nữa, mà lại còn", syn: "moreover", ex: "彼女[かのじょ]は頭[あたま]がいい。｛しかも｝、スポーツも得意[とくい]だ。", vi: "Cô ấy thông minh. Mà lại còn giỏi thể thao.", dis: ["ところが", "それとも", "そこで"] },
        { w: "さらに", pos: "conj", lv: "N3", m: "hơn nữa, thêm nữa", syn: "moreover", ex: "雨[あめ]が強[つよ]くなってきた。｛さらに｝、雷[かみなり]も鳴[な]り始[はじ]めた。", vi: "Mưa nặng hạt hơn. Thêm nữa sấm cũng bắt đầu rền.", dis: ["ところで", "それとも", "なぜなら"] },
        { w: "また", pos: "conj", lv: "N4", m: "ngoài ra, đồng thời", ex: "この町[まち]は自然[しぜん]が豊[ゆた]かだ。｛また｝、歴史[れきし]のある建物[たてもの]も多[おお]い。", vi: "Thị trấn này thiên nhiên phong phú. Ngoài ra còn nhiều công trình lịch sử.", dis: ["ところが", "それとも", "すると"] },
        { w: "おまけに", pos: "conj", lv: "N3", m: "lại còn, thêm vào đó (khẩu ngữ, hay dùng cho chuyện xấu chồng chất)", syn: "moreover", ex: "道[みち]に迷[まよ]ってしまった。｛おまけに｝、雨[あめ]まで降[ふ]ってきた。", vi: "Tôi bị lạc đường. Lại còn thêm trời đổ mưa nữa.", dis: ["ところが", "それとも", "なぜなら"] },
        { w: "それに加[くわ]えて", pos: "conj", lv: "N3", m: "thêm vào đó, cộng thêm (văn viết)", syn: "moreover", ex: "この仕事[しごと]は給料[きゅうりょう]がいい。｛それに加[くわ]えて｝、休[やす]みも多[おお]い。", vi: "Công việc này lương tốt. Thêm vào đó, ngày nghỉ cũng nhiều.", dis: ["しかし", "それとも", "そこで"], note: "Gốc là ngữ pháp N3 **N + に加えて** (thêm vào N): 雨に加えて風も強くなった." }
      ]
    },
    {
      title: "対比・選択 – Đối chiếu, lựa chọn",
      desc: "So sánh 2 mặt (**一方 / それに対して**) hoặc chọn 1 trong 2 (**または / それとも / あるいは**).",
      tips: [
        "**それとも** chỉ dùng trong **câu hỏi** lựa chọn: 〜ますか。それとも〜ますか。",
        "**または / あるいは** dùng trong câu trần thuật, hướng dẫn: 郵送またはメールで.",
        "**一方** cũng là ngữ pháp: 〜一方だ (ngày càng) – đừng nhầm với 一方 (mặt khác).",
        "**もしくは** = または (trang trọng hơn) – cũng **không** dùng trong câu hỏi như それとも."
      ],
      items: [
        { w: "一方[いっぽう]", pos: "conj", lv: "N3", m: "mặt khác, trong khi đó", syn: "contrast", ex: "都会[とかい]は便利[べんり]だ。｛一方[いっぽう]｝、田舎[いなか]は自然[しぜん]が豊[ゆた]かだ。", vi: "Thành phố thì tiện lợi. Mặt khác nông thôn thiên nhiên phong phú.", dis: ["だから", "すると", "それとも"] },
        { w: "それに対[たい]して", pos: "conj", lv: "N3", m: "trái lại, ngược lại", syn: "contrast", ex: "兄[あに]は外[そと]で遊[あそ]ぶのが好[す]きだ。｛それに対[たい]して｝、弟[おとうと]は家[いえ]で本[ほん]を読[よ]むのが好[す]きだ。", vi: "Anh thích chơi ngoài trời. Trái lại em thích ở nhà đọc sách.", dis: ["だから", "すると", "そこで"] },
        { w: "または", pos: "conj", lv: "N3", m: "hoặc (văn viết)", syn: "or", ex: "申込書[もうしこみしょ]は、郵送[ゆうそう]｛または｝メールで送[おく]ってください。", vi: "Đơn đăng ký hãy gửi qua bưu điện hoặc email.", dis: ["しかし", "だから", "すると"] },
        { w: "それとも", pos: "conj", lv: "N4", m: "hay là (câu hỏi lựa chọn)", ex: "コーヒーにしますか。｛それとも｝、紅茶[こうちゃ]にしますか。", vi: "Anh dùng cà phê? Hay là trà?", dis: ["しかも", "だから", "すると"] },
        { w: "あるいは", pos: "conj", lv: "N3", m: "hoặc là (văn viết)", syn: "or", ex: "雨[あめ]の日[ひ]は、バス｛あるいは｝タクシーで来[き]てください。", vi: "Ngày mưa hãy đến bằng xe buýt hoặc taxi.", dis: ["しかし", "だから", "すると"] },
        { w: "もしくは", pos: "conj", lv: "N3", m: "hoặc (văn viết, trang trọng)", syn: "or", ex: "お問[と]い合[あ]わせは、電話[でんわ]｛もしくは｝メールでお願[ねが]いします。", vi: "Mọi thắc mắc xin liên hệ qua điện thoại hoặc email.", dis: ["それとも", "しかし", "だから"] },
        { w: "逆[ぎゃく]に", pos: "conj", lv: "N3", m: "ngược lại", syn: "contrast", ex: "日本[にほん]では、そばを食[た]べるとき音[おと]を立[た]ててもいい。｛逆[ぎゃく]に｝、多[おお]くの国[くに]では、音[おと]を立[た]てて食[た]べるのは失礼[しつれい]だとされている。", vi: "Ở Nhật, khi ăn mì soba có thể húp thành tiếng. Ngược lại, ở nhiều nước, ăn phát ra tiếng bị coi là bất lịch sự.", dis: ["だから", "そのうえ", "すると"], note: "Còn dùng như phó từ: 薬を飲んだら**逆に**悪くなった (ngược lại với mong đợi)." },
        { w: "その代[か]わり", pos: "conj", lv: "N3", m: "đổi lại, bù lại", ex: "今日[きょう]は私[わたし]が晩[ばん]ご飯[はん]を作[つく]るよ。｛その代[か]わり｝、明日[あした]はあなたが作[つく]ってね。", vi: "Hôm nay tớ nấu bữa tối. Đổi lại, mai cậu nấu nhé.", dis: ["すると", "なぜなら", "たとえば"], note: "**その代わり(に)** = đổi lại (2 việc trao đổi ngang nhau). Khác ngữ pháp **N の代わりに** (thay cho N)." }
      ]
    },
    {
      title: "説明・補足 – Giải thích, ví dụ, bổ sung",
      desc: "Câu sau **giải thích lý do** (なぜなら), **nói lại** (つまり), **ví dụ** (たとえば) hoặc **thêm điều kiện / lưu ý** (ただし, なお).",
      compare: [
        ["なぜなら / というのは", "bởi vì (đuôi câu sau: **〜からだ / 〜のだ**)", "なぜなら〜からだ"],
        ["つまり", "tức là, nói cách khác", "母の兄、つまりおじ"],
        ["たとえば", "ví dụ như", "たとえば〜など"],
        ["ただし", "tuy nhiên (điều kiện, ngoại lệ cho câu trước)", "〜てもいい。ただし〜"],
        ["なお", "ngoài ra, xin lưu ý thêm (thông báo)", "なお、〜てください"]
      ],
      tips: [
        "Thấy cuối câu sau có **〜からだ / 〜からです** → gần như chắc chắn là **なぜなら / というのは**.",
        "**ただし** giới hạn lại điều vừa cho phép (\"được, nhưng…\"); **なお** chỉ thêm thông tin phụ, không giới hạn.",
        "**つまり / すなわち / 要するに**: nói lại cùng nội dung (すなわち văn viết; 要するに tóm gọn ý dài). **このように** tổng kết cả đoạn → ý chính.",
        "**ちなみに** = thêm thông tin phụ có liên quan (khẩu ngữ + văn viết); **なお** trang trọng, hay dùng trong thông báo."
      ],
      items: [
        { w: "なぜなら", pos: "conj", lv: "N3", m: "bởi vì (〜からだ)", syn: "because", ex: "今日[きょう]は早[はや]く帰[かえ]ります。｛なぜなら｝、子供[こども]の誕生日[たんじょうび]だからです。", vi: "Hôm nay tôi về sớm. Bởi vì là sinh nhật con tôi.", dis: ["だから", "すると", "それとも"] },
        { w: "というのは", pos: "conj", lv: "N3", m: "lý do là (〜からだ / 〜のだ)", syn: "because", ex: "明日[あした]の会議[かいぎ]には出[で]られません。｛というのは｝、急[きゅう]に出張[しゅっちょう]が入[はい]ってしまったんです。", vi: "Tôi không dự cuộc họp ngày mai được. Lý do là đột nhiên có chuyến công tác.", dis: ["したがって", "すると", "それとも"] },
        { w: "つまり", pos: "conj", lv: "N3", m: "tức là, nói cách khác", syn: "namely", ex: "彼[かれ]は母[はは]の兄[あに]、｛つまり｝私[わたし]のおじです。", vi: "Ông ấy là anh trai của mẹ tôi, tức là cậu tôi.", dis: ["しかし", "それとも", "ところで"] },
        { w: "たとえば", pos: "conj", lv: "N4", m: "ví dụ như", ex: "日本[にほん]には、｛たとえば｝すしや天[てん]ぷらなど、有名[ゆうめい]な料理[りょうり]がたくさんある。", vi: "Nhật Bản có nhiều món nổi tiếng, ví dụ như sushi, tempura.", dis: ["しかし", "それとも", "すると"] },
        { w: "ただし", pos: "conj", lv: "N3", m: "tuy nhiên, có điều (điều kiện kèm theo)", syn: "proviso", ex: "この部屋[へや]は自由[じゆう]に使[つか]ってもいいです。｛ただし｝、たばこは吸[す]わないでください。", vi: "Phòng này dùng thoải mái. Có điều đừng hút thuốc.", dis: ["だから", "そのうえ", "すると"] },
        { w: "なお", pos: "conj", lv: "N3", m: "ngoài ra, xin lưu ý (thông báo)", syn: "addinfo", ex: "会議[かいぎ]は三時[さんじ]からです。｛なお｝、資料[しりょう]は各自[かくじ]で印刷[いんさつ]してきてください。", vi: "Cuộc họp bắt đầu từ 3 giờ. Ngoài ra, tài liệu xin mọi người tự in mang theo.", dis: ["ところが", "それとも", "すると"] },
        { w: "要[よう]するに", pos: "conj", lv: "N3", m: "tóm lại, nói gọn lại là", syn: "namely", ex: "彼[かれ]はいろいろ理由[りゆう]を言[い]っていたが、｛要[よう]するに｝行[い]きたくないということだ。", vi: "Anh ta nói đủ thứ lý do, nhưng tóm lại là không muốn đi.", dis: ["ところが", "なぜなら", "それとも"] },
        { w: "すなわち", pos: "conj", lv: "N3", m: "tức là, chính là (văn viết, trang trọng)", syn: "namely", ex: "日本[にほん]の首都[しゅと]、｛すなわち｝東京[とうきょう]には、多[おお]くの人[ひと]が集[あつ]まる。", vi: "Thủ đô của Nhật Bản, tức là Tokyo, tập trung rất nhiều người.", dis: ["しかし", "そのうえ", "それとも"] },
        { w: "このように", pos: "conj", lv: "N3", m: "như vậy, như trên (tổng kết các ý đã nêu)", syn: "namely", ex: "スマホがあれば、買[か]い物[もの]も勉強[べんきょう]も仕事[しごと]もできる。｛このように｝、スマホは生活[せいかつ]に欠[か]かせないものになった。", vi: "Có smartphone thì mua sắm, học tập, làm việc đều được. Như vậy, smartphone đã trở thành thứ không thể thiếu trong cuộc sống.", dis: ["ところが", "なぜなら", "それとも"], note: "Hay đứng ở **đoạn cuối** bài đọc → câu sau là **kết luận / ý chính** của tác giả." },
        { w: "ちなみに", pos: "conj", lv: "N3", m: "tiện thể nói thêm (thông tin phụ cho câu trước)", syn: "addinfo", ex: "来週[らいしゅう]の旅行[りょこう]は京都[きょうと]に行[い]きます。｛ちなみに｝、京都[きょうと]は私[わたし]が生[う]まれた町[まち]です。", vi: "Chuyến du lịch tuần sau sẽ đi Kyoto. Tiện thể nói thêm, Kyoto là thành phố tôi sinh ra.", dis: ["ところが", "したがって", "それとも"] },
        { w: "もっとも", pos: "conj", lv: "N2", m: "nói vậy chứ, tuy nhiên (sửa nhẹ / thêm ngoại lệ cho câu trước)", syn: "proviso", ex: "この店[みせ]の料理[りょうり]はどれもおいしい。｛もっとも｝、値段[ねだん]は少[すこ]し高[たか]いが。", vi: "Món nào ở quán này cũng ngon. Nói vậy chứ giá hơi đắt.", dis: ["それとも", "そのうえ", "たとえば"], note: "Từ nối **もっとも** ≠ **最も** (nhất). Cuối câu hay có **〜が / 〜けど**. Khác ただし: ただし hay đi với quy định, yêu cầu." }
      ]
    },
    {
      title: "転換 – Chuyển chủ đề",
      desc: "Chuyển sang **chủ đề mới** (ところで) hoặc **bước tiếp theo** (さて, では).",
      tips: [
        "**ところで** = nhân tiện, à này (chủ đề khác hẳn). Khác **ところが** (thế nhưng – trái ngược)! Cặp này hay bị đánh tráo.",
        "**さて / では / それでは** dùng khi chuyển sang phần tiếp theo của bài nói, cuộc họp.",
        "**そういえば** = \"nhắc mới nhớ\": chủ đề mới **có liên quan** đến điều vừa nói (khác ところで)."
      ],
      items: [
        { w: "ところで", pos: "conj", lv: "N4", m: "nhân tiện, à này (đổi chủ đề)", syn: "bytheway", ex: "今日[きょう]は暑[あつ]いですね。｛ところで｝、来週[らいしゅう]の旅行[りょこう]の件[けん]ですが…", vi: "Hôm nay nóng nhỉ. À này, về chuyến du lịch tuần sau thì…", dis: ["だから", "それとも", "しかも"] },
        { w: "さて", pos: "conj", lv: "N3", m: "nào, thế thì (chuyển sang việc tiếp theo)", syn: "now", ex: "皆[みな]さん、そろったようですね。｛さて｝、そろそろ会議[かいぎ]を始[はじ]めましょう。", vi: "Mọi người đã đủ rồi nhỉ. Nào, chúng ta bắt đầu họp thôi.", dis: ["しかし", "それとも", "なぜなら"] },
        { w: "では", pos: "conj", lv: "N5", m: "vậy thì, thế thì", syn: "now", ex: "時間[じかん]になりました。｛では｝、試験[しけん]を始[はじ]めてください。", vi: "Đã đến giờ. Vậy thì, mời các bạn bắt đầu làm bài.", dis: ["しかし", "それとも", "なぜなら"] },
        { w: "それでは", pos: "conj", lv: "N4", m: "vậy thì, thế thì (lịch sự hơn では)", syn: "now", ex: "以上[いじょう]で説明[せつめい]を終[お]わります。｛それでは｝、質問[しつもん]のある方[かた]は手[て]を挙[あ]げてください。", vi: "Phần giải thích xin kết thúc tại đây. Vậy thì, ai có câu hỏi xin giơ tay.", dis: ["しかし", "なぜなら", "それとも"] },
        { w: "そういえば", pos: "conj", lv: "N3", m: "nhắc mới nhớ, nói đến đó thì", syn: "bytheway", ex: "A：昨日[きのう]、駅[えき]で田中[たなか]さんに会[あ]ったよ。B：｛そういえば｝、田中[たなか]さん、来月[らいげつ]結婚[けっこん]するんだって。", vi: "A: Hôm qua tớ gặp anh Tanaka ở ga đấy. B: Nhắc mới nhớ, nghe nói tháng sau anh Tanaka cưới đấy.", dis: ["したがって", "ところが", "それとも"], note: "**そういえば**: điều vừa nghe **gợi nhớ** chuyện liên quan. **ところで**: chuyển sang chủ đề **không liên quan**." }
      ]
    },
    {
      title: "仮定・条件 – Nếu vậy thì / nếu không thì",
      desc: "Câu trước là **tình huống / lời khuyên**, câu sau nói **nếu vậy thì** (それなら, だったら, そうすれば) hoặc **nếu không thì** (でないと).",
      compare: [
        ["それなら / だったら", "nếu vậy thì (dựa vào điều người kia vừa nói; だったら khẩu ngữ)", "A：雨だって。B：それなら…"],
        ["そうすれば", "làm như vậy thì → kết quả **tốt**", "〜しましょう。そうすれば…"],
        ["でないと / そうしないと", "nếu không thì → hậu quả **xấu**", "〜たほうがいい。でないと…"]
      ],
      tips: [
        "**そうすれば ↔ でないと** là cặp ngược nghĩa: vế sau tốt → そうすれば; vế sau xấu (間に合わない, 遅れる…) → でないと.",
        "**それなら / だったら** thường đứng đầu **lời đáp** trong hội thoại, sau đó là đề nghị / quyết định (〜しよう, 〜ばいい)."
      ],
      items: [
        { w: "それなら", pos: "conj", lv: "N4", m: "nếu vậy thì (dựa vào lời người kia)", syn: "now", ex: "A：明日[あした]は朝[あさ]から雨[あめ]らしいよ。B：｛それなら｝、ハイキングは来週[らいしゅう]にしよう。", vi: "A: Nghe nói mai mưa từ sáng đấy. B: Nếu vậy thì để tuần sau hẵng đi leo núi nhé.", dis: ["ところが", "しかも", "なぜなら"] },
        { w: "だったら", pos: "conj", lv: "N3", m: "nếu thế thì (khẩu ngữ)", syn: "now", ex: "A：この服[ふく]、サイズが合[あ]わないんだ。B：｛だったら｝、お店[みせ]で交換[こうかん]してもらえばいいよ。", vi: "A: Bộ đồ này không vừa cỡ. B: Nếu thế thì nhờ cửa hàng đổi cho là được.", dis: ["なぜなら", "ところが", "そのうえ"] },
        { w: "そうすれば", pos: "conj", lv: "N3", m: "làm như vậy thì (sẽ có kết quả tốt)", syn: "ifdo", ex: "毎日[まいにち]少[すこ]しずつ単語[たんご]を覚[おぼ]えましょう。｛そうすれば｝、三[さん]か月後[げつご]には読解[どっかい]が楽[らく]になりますよ。", vi: "Hãy nhớ từ vựng mỗi ngày một ít. Làm vậy thì 3 tháng sau đọc hiểu sẽ nhẹ nhàng hơn.", dis: ["でないと", "ところが", "それとも"] },
        { w: "でないと", pos: "conj", lv: "N3", m: "nếu không thì (hậu quả xấu)", syn: "ifnot", ex: "早[はや]く家[いえ]を出[で]たほうがいいよ。｛でないと｝、電車[でんしゃ]に間[ま]に合[あ]わないよ。", vi: "Nên ra khỏi nhà sớm đi. Nếu không thì sẽ không kịp tàu đấy.", dis: ["そうすれば", "それなら", "そのうえ"], note: "Cùng nghĩa: **そうしないと / そうでないと**. Vế sau luôn là **hậu quả xấu** (thường kèm よ)." }
      ]
    }
  ],
  tips: [
    { h: "Quy trình 3 bước chọn từ nối", li: [
      "**1. Đọc câu trước và câu sau, bỏ qua chỗ trống** → xác định quan hệ: kết quả / trái ngược / thêm / giải thích / đổi chủ đề.",
      "**2. Loại các nhóm sai quan hệ** – thường loại được 2 đáp án ngay.",
      "**3. Phân biệt trong nhóm bằng đuôi câu**: mệnh lệnh → だから; 〜からだ → なぜなら; câu hỏi → それとも; kết quả bất ngờ → ところが; giải pháp chủ động → そこで."
    ] },
    { h: "Các cặp hay bị đánh tráo", li: [
      "**ところが (thế nhưng) ↔ ところで (à này)** – chỉ khác 1 chữ!",
      "**それで (hệ quả) ↔ そこで (giải pháp)**.",
      "**それとも (câu hỏi) ↔ または (trần thuật)**.",
      "**ただし (giới hạn) ↔ なお (bổ sung)**.",
      "**それなのに (bất mãn) ↔ それでも (vẫn kiên trì)**.",
      "**そうすれば (kết quả tốt) ↔ でないと (hậu quả xấu)**.",
      "**そういえば (nhắc mới nhớ, có liên quan) ↔ ところで (chủ đề khác hẳn)**."
    ] },
    { h: "Mẹo đọc hiểu", li: [
      "Sau **しかし / ところが / つまり** thường là **ý chính** của tác giả → câu hỏi \"筆者の言いたいことは？\" hay nằm ở đây.",
      "**たとえば** mở ra ví dụ – ý chính nằm **trước** nó."
    ] }
  ]
};
