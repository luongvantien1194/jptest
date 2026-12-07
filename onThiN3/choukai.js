// 聴解 – Ôn phần NGHE N3: cách nói tắt, từ khoá đổi đáp án, phát ngôn theo tình huống, 即時応答, kính ngữ hay nghe, phản ứng hội thoại, âm dễ nghe nhầm
// Các câu có nút 🔊 (đọc bằng giọng tiếng Nhật của máy). Câu hỏi 🎧 ẩn chữ, chỉ cho nghe.
window.N3_TOPIC = {
  key: "choukai",
  short: "Nghe hiểu",
  title: "聴解 Luyện nghe N3",
  kind: "vocab",
  listen: true,
  intro: "Phần nghe N3 rớt điểm thường **không phải vì thiếu từ**, mà vì: (1) không nhận ra **cách nói tắt** trong hội thoại thân mật (〜ちゃう, 〜とく, 〜なきゃ, 〜って…), (2) bỏ lỡ **từ khoá đổi đáp án** (でも, やっぱり, その前に…), (3) không quen **câu đáp tự nhiên** ở 即時応答 và **kính ngữ** trong thông báo. " +
    "Mỗi câu đều có nút **🔊** để nghe. Bấm **🎯 Kiểm tra** để làm câu hỏi **🎧 chỉ nghe, không nhìn chữ** – giống đề thật. Nên đeo tai nghe và thử nút **🐢 Chậm** trước, sau đó nghe tốc độ thường.",
  groups: [
    {
      title: "縮約形 Cách nói tắt trong hội thoại",
      desc: "Hội thoại bạn bè / gia đình trong đề (đặc biệt 問題1・2・5) dùng dạng nói tắt gần như **mọi câu**. Phải nghe ra ngay dạng gốc: **ちゃう = てしまう**, **とく = ておく**, **なきゃ = なければ**, **って = と言う / という**.",
      compare: [
        ["〜てる / 〜でる", "〜ている / 〜でいる", "食[た]べてる・読[よ]んでる"],
        ["〜とく / 〜どく", "〜ておく / 〜でおく", "買[か]っとく・読[よ]んどく"],
        ["〜ちゃう / 〜じゃう", "〜てしまう / 〜でしまう", "忘[わす]れちゃった・飲[の]んじゃった"],
        ["〜なきゃ / 〜なくちゃ", "〜なければ / 〜なくては（ならない）", "行[い]かなきゃ・やらなくちゃ"],
        ["〜ちゃ / 〜じゃ", "〜ては / 〜では", "触[さわ]っちゃだめ・そんなんじゃ"],
        ["〜って", "〜と言う／〜と言っていた／〜という／〜は", "休[やす]むって・山田[やまだ]さんって"],
        ["〜んない / 〜んだ", "〜らない / 〜のだ", "わかんない・行[い]くんだ"],
        ["〜たって / 〜だって", "〜ても / 〜でも", "走[はし]ったって間[ま]に合[あ]わない"]
      ],
      tips: [
        "**〜ちゃった** thường mang ý *lỡ / tiếc*: 忘れちゃった = lỡ quên mất. Nghe thấy là biết người nói đang **than** hoặc **xin lỗi**.",
        "**〜とく / 〜といて** = làm sẵn, chuẩn bị trước → trong 課題理解 hay là **việc phải làm ngay**: 「コピーしといて」 = hãy photo sẵn.",
        "**〜って** ở cuối câu = *nghe nói / bảo là* (truyền đạt lời người khác): 「田中さん、休むって」 = Tanaka bảo là nghỉ.",
        "**〜なきゃ / 〜なくちゃ** = phải làm. Đừng nhầm với **〜なくてもいい** (không cần làm) – hai câu này cho đáp án ngược nhau."
      ],
      items: [
        { w: "〜てる", ctx: "〜ている", full: true, pos: "exp", lv: "N4", m: "đang …, đã … (trạng thái)", ex: "今[いま]、何[なに]｛してる｝の？", vi: "Bây giờ cậu đang làm gì thế?", dis: ["しとく", "しちゃう", "しなきゃ"] },
        { w: "〜とく／〜といて", ctx: "〜ておく／〜ておいて", full: true, pos: "exp", lv: "N4", m: "làm sẵn, làm trước (chuẩn bị)", ex: "会議[かいぎ]の前[まえ]に、資料[しりょう]をコピー｛しといて｝くれる？", vi: "Trước cuộc họp, photo sẵn tài liệu giúp mình được không?", dis: ["しちゃって", "してって", "しなくて"], note: "Trong đề 課題理解, 「〜しといて」 thường chính là **việc người nghe phải làm**." },
        { w: "〜ちゃう／〜ちゃった", ctx: "〜てしまう／〜てしまった", full: true, pos: "exp", lv: "N4", m: "lỡ … mất, … hết (tiếc / xong hẳn)", ex: "あ、財布[さいふ]を家[いえ]に｛忘[わす]れちゃった｝。", vi: "A, mình lỡ để quên ví ở nhà mất rồi.", dis: ["忘[わす]れとった", "忘[わす]れなきゃ", "忘[わす]れりゃ"] },
        { w: "〜じゃう／〜じゃった", ctx: "〜でしまう／〜でしまった", full: true, pos: "exp", lv: "N4", m: "lỡ … mất (động từ đuôi む・ぶ・ぬ・ぐ)", ex: "このジュース、全部[ぜんぶ]｛飲[の]んじゃった｝の？", vi: "Cậu uống hết chỗ nước ép này rồi à?", dis: ["飲[の]んどいた", "飲[の]まなきゃ", "飲[の]んでった"] },
        { w: "〜なきゃ", ctx: "〜なければ（ならない）", full: true, pos: "exp", lv: "N4", m: "phải …", ex: "もう8時[はちじ]だ。早[はや]く｛行[い]かなきゃ｝。", vi: "8 giờ rồi. Phải đi nhanh thôi.", dis: ["行[い]っちゃ", "行[い]ってた", "行[い]っとく"] },
        { w: "〜なくちゃ", ctx: "〜なくては（ならない）", full: true, pos: "exp", lv: "N4", m: "phải …", ex: "この宿題[しゅくだい]、今日中[きょうじゅう]に｛やらなくちゃ｝。", vi: "Bài tập này phải làm xong trong hôm nay.", dis: ["やっちゃ", "やってた", "やりゃ"] },
        { w: "〜ちゃ（だめ）", ctx: "〜ては（いけない）", full: true, pos: "exp", lv: "N4", m: "không được …", ex: "ここでタバコを｛吸[す]っちゃ｝だめだよ。", vi: "Không được hút thuốc ở đây đâu.", dis: ["吸[す]っとく", "吸[す]っちゃう", "吸[す]ってる"] },
        { w: "〜じゃ", ctx: "〜では", full: true, pos: "exp", lv: "N4", m: "với …, nếu là … thì", ex: "そんな言[い]い方[かた]｛じゃ｝、誰[だれ]もわかってくれないよ。", vi: "Nói kiểu đó thì chẳng ai hiểu cho đâu.", dis: ["じゃん", "って", "なきゃ"] },
        { w: "〜って（伝聞）", ctx: "〜と言っていた", full: true, pos: "exp", lv: "N3", m: "(nghe) bảo là, nghe nói", ex: "田中[たなか]さん、今日[きょう]は休[やす]む｛って｝。", vi: "Anh Tanaka bảo là hôm nay nghỉ.", dis: ["とく", "ちゃう", "なきゃ"], note: "Câu kết thúc bằng **〜って** = truyền lại lời người khác. Đề hay hỏi \"ai sẽ làm gì\" → chú ý ai là người nói gốc." },
        { w: "〜っていう／〜って（話題）", ctx: "〜という／〜は", full: true, pos: "exp", lv: "N3", m: "tên là …; … ấy mà (nêu chủ đề)", ex: "「さくら」｛っていう｝店[みせ]、知[し]ってる？", vi: "Cậu có biết quán tên là \"Sakura\" không?", dis: ["っけ", "じゃん", "とく"] },
        { w: "〜んです／〜んだ", ctx: "〜のです／〜のだ", full: true, pos: "exp", lv: "N4", m: "(giải thích lý do / hỏi lý do)", ex: "どうして昨日[きのう]来[こ]なかった｛んですか｝？", vi: "Sao hôm qua anh không đến vậy?", dis: ["ってですか", "ちゃうですか", "とくですか"] },
        { w: "〜とこ", ctx: "〜ところ", full: true, pos: "exp", lv: "N3", m: "đúng lúc (sắp / đang / vừa) …", ex: "今[いま]ちょうど出[で]かける｛とこ｝なんだ。", vi: "Mình đang chuẩn bị đi ra ngoài đây.", dis: ["っけ", "ちゃう", "なきゃ"] },
        { w: "〜もん", ctx: "〜もの", full: true, pos: "exp", lv: "N3", m: "vì … mà (biện minh, nũng nịu)", ex: "だって、知[し]らなかった｛もん｝。", vi: "Thì tại em không biết mà.", dis: ["とこ", "ちゃ", "なきゃ"] },
        { w: "〜っけ", ctx: "〜（だった）か（hỏi lại）", full: true, pos: "exp", lv: "N3", m: "… nhỉ? (hỏi lại điều mình quên)", ex: "会議[かいぎ]って何時[なんじ]からだった｛っけ｝？", vi: "Cuộc họp bắt đầu từ mấy giờ ấy nhỉ?", dis: ["もん", "とこ", "ちゃう"] },
        { w: "〜じゃん", ctx: "〜じゃないか", full: true, pos: "exp", lv: "N3", m: "… còn gì, … đấy thôi (xác nhận, ngạc nhiên)", ex: "このかばん、かわいい｛じゃん｝。", vi: "Cái túi này dễ thương đấy chứ.", dis: ["っけ", "とこ", "なきゃ"] },
        { w: "〜んない", ctx: "〜らない", full: true, pos: "exp", lv: "N3", m: "(ら→ん) không …", ex: "この問題[もんだい]、全然[ぜんぜん]｛わかんない｝。", vi: "Bài này mình chẳng hiểu gì cả.", dis: ["わかっちゃ", "わかっとく", "わかりゃ"] },
        { w: "〜りゃ／〜きゃ", ctx: "〜れば／〜ければ", full: true, pos: "exp", lv: "N3", m: "nếu … (thể điều kiện nói tắt)", ex: "早[はや]く言[い]って｛くれりゃ｝よかったのに。", vi: "Phải chi cậu nói sớm cho mình thì tốt rồi.", dis: ["くれちゃ", "くれとけ", "くれてる"] },
        { w: "〜てく", ctx: "〜ていく", full: true, pos: "exp", lv: "N3", m: "… đi (rồi đi), đưa đi", ex: "車[くるま]で駅[えき]まで｛送[おく]ってく｝よ。", vi: "Mình đưa cậu ra ga bằng ô tô nhé.", dis: ["送[おく]らなきゃ", "送[おく]っちゃ", "送[おく]りゃ"] },
        { w: "〜たって／〜だって", ctx: "〜ても／〜でも", full: true, pos: "exp", lv: "N3", m: "dù có … đi nữa", ex: "今[いま]から｛走[はし]ったって｝、間[ま]に合[あ]わないよ。", vi: "Giờ có chạy thì cũng không kịp đâu.", dis: ["走[はし]っちゃ", "走[はし]っとく", "走[はし]んなきゃ"] },
        { w: "〜てない", ctx: "〜ていない", full: true, pos: "exp", lv: "N4", m: "chưa …, không (đang) …", ex: "まだ宿題[しゅくだい]｛やってない｝の？", vi: "Con vẫn chưa làm bài tập à?", dis: ["やっちゃう", "やりゃ", "やっとけ"] },
        { w: "やっぱ", ctx: "やはり", full: true, pos: "exp", lv: "N3", m: "quả nhiên; thôi thì (đổi ý)", ex: "｛やっぱ｝、行[い]くのやめとく。", vi: "Thôi, mình không đi nữa.", dis: ["やっと", "やっぱし", "さっぱり"], note: "「やめとく」 = やめておく: thôi không làm nữa. Câu này vừa có **やっぱ** (đổi ý) vừa có **〜とく**." }
      ]
    },
    {
      title: "Từ khoá làm ĐỔI đáp án (問題1・2)",
      desc: "Trong 課題理解 / ポイント理解, đáp án thường nằm **sau** các từ: **でも・けど・ただ・実は・やっぱり・結局・それより・その前に**. Nghe thấy những từ này → thông tin trước đó thường **bị phủ định**.",
      compare: [
        ["でも / けど / ただ", "nhưng / tuy nhiên", "ý chính ở **sau**"],
        ["やっぱり / やっぱ", "thôi thì, rốt cuộc vẫn", "người nói **đổi ý**"],
        ["結局[けっきょく]", "rốt cuộc", "kết quả **cuối cùng**"],
        ["それより / その前[まえ]に", "quan trọng hơn là / trước đó thì", "**thứ tự** việc làm thay đổi"],
        ["〜なくてもいい / 〜てからでいい", "không cần / để sau cũng được", "**loại** việc đó khỏi đáp án"]
      ],
      tips: [
        "Câu hỏi 問題1 thường là 「〜はこのあとまず何をしますか」 → chú ý **まず・その前に・先に・とりあえず**.",
        "Người nói hay đưa 2–3 phương án rồi chốt bằng **じゃ、〜にしよう / 〜でいいか**. Câu cuối cùng thường là đáp án."
      ],
      items: [
        { w: "でも／けど", pos: "exp", lv: "N5", m: "nhưng (ý chính nằm sau)", ex: "A案[あん]もいいね。｛でも｝、予算[よさん]を考[かんが]えるとB案[あん]かな。", vi: "Phương án A cũng hay. Nhưng tính đến ngân sách thì chắc là phương án B.", dis: ["だから", "それに", "つまり"] },
        { w: "やっぱり", pos: "adv", lv: "N4", m: "thôi thì (đổi ý) / quả nhiên", ex: "コーヒーにします。あ、｛やっぱり｝紅茶[こうちゃ]にします。", vi: "Cho tôi cà phê. À, thôi cho tôi trà.", dis: ["たとえば", "ところで", "それに"], note: "Gặp **やっぱり** sau một lựa chọn → lựa chọn trước **bị huỷ**." },
        { w: "結局[けっきょく]", pos: "adv", lv: "N3", m: "rốt cuộc, cuối cùng", ex: "いろいろ迷[まよ]ったけど、｛結局[けっきょく]｝何[なに]も買[か]わなかった。", vi: "Phân vân đủ thứ nhưng rốt cuộc chẳng mua gì.", dis: ["さっそく", "しばらく", "ついでに"] },
        { w: "実[じつ]は", pos: "adv", lv: "N4", m: "thật ra là (sắp nói điều quan trọng)", ex: "｛実[じつ]は｝、来週[らいしゅう]引[ひ]っ越[こ]すことになったんです。", vi: "Thật ra là tuần sau tôi chuyển nhà.", dis: ["ついでに", "さっそく", "それとも"] },
        { w: "それより", pos: "exp", lv: "N3", m: "quan trọng hơn là, thay vào đó", ex: "それもいいけど、｛それより｝先[さき]に部屋[へや]を片付[かたづ]けて。", vi: "Cái đó cũng được, nhưng trước hết hãy dọn phòng đã.", dis: ["それで", "それとも", "それに"] },
        { w: "その前[まえ]に", pos: "exp", lv: "N4", m: "trước đó thì (đổi thứ tự việc làm)", ex: "出[で]かけるのはいいけど、｛その前[まえ]に｝宿題[しゅくだい]を終[お]わらせなさい。", vi: "Đi chơi thì được, nhưng trước đó phải làm xong bài tập.", dis: ["そのうえ", "それとも", "そのうち"] },
        { w: "〜なくてもいい", pos: "exp", lv: "N4", m: "không cần …", ex: "資料[しりょう]はもう印刷[いんさつ]してあるから、｛しなくてもいい｝よ。", vi: "Tài liệu đã in sẵn rồi nên không cần làm đâu.", dis: ["しなくちゃ", "しとかなきゃ", "しなきゃ"], note: "Việc được nói **〜なくてもいい** → loại khỏi đáp án \"phải làm gì\"." },
        { w: "とりあえず", pos: "adv", lv: "N3", m: "trước mắt, tạm thời", ex: "｛とりあえず｝ビールを三[みっ]つお願[ねが]いします。", vi: "Trước mắt cho tôi 3 cốc bia.", dis: ["けっして", "めったに", "ちっとも"] },
        { w: "念[ねん]のため", pos: "exp", lv: "N3", m: "để cho chắc, phòng khi", ex: "｛念[ねん]のため｝、傘[かさ]を持[も]っていこう。", vi: "Mang theo ô cho chắc.", dis: ["せっかく", "まさか", "どうせ"] },
        { w: "ついでに", pos: "adv", lv: "N3", m: "nhân tiện", ex: "コンビニに行[い]くなら、｛ついでに｝牛乳[ぎゅうにゅう]も買[か]ってきて。", vi: "Nếu đi cửa hàng tiện lợi thì nhân tiện mua sữa về nhé.", dis: ["せっかく", "まさか", "決[けっ]して"], note: "Việc làm 「ついでに」 cũng là việc **phải làm** – đề hay hỏi \"mua gì\"." },
        { w: "〜かわりに", pos: "exp", lv: "N3", m: "thay cho …", ex: "今日[きょう]は私[わたし]が田中[たなか]さんの｛かわりに｝会議[かいぎ]に出[で]ます。", vi: "Hôm nay tôi dự họp thay anh Tanaka.", dis: ["ように", "ほど", "くせに"] },
        { w: "〜ことになった", pos: "exp", lv: "N3", m: "(đã) được quyết định là …", ex: "来月[らいげつ]から大阪[おおさか]に｛転勤[てんきん]することになった｝んだ。", vi: "Từ tháng sau mình được điều chuyển đến Osaka.", dis: ["転勤[てんきん]したことがある", "転勤[てんきん]するところだった", "転勤[てんきん]してばかりいる"] }
      ]
    },
    {
      title: "発話表現 Tình huống → nói gì? (問題4)",
      desc: "問題4: nhìn tranh, nghe tình huống, chọn câu nói phù hợp. Bẫy kinh điển là **ai làm hành động**: **〜てもらえませんか / 〜ていただけませんか** (nhờ NGƯỜI KHÁC làm) ↔ **〜させてもらえませんか / 〜させていただけませんか** (xin cho MÌNH làm) ↔ **〜ましょうか** (mình đề nghị làm giúp).",
      compare: [
        ["〜ていただけませんか", "nhờ **người kia** làm", "写真[しゃしん]を撮[と]っていただけませんか"],
        ["〜させていただけませんか", "xin phép cho **mình** làm", "明日[あした]休[やす]ませていただけませんか"],
        ["〜ましょうか / お〜しましょうか", "**mình** đề nghị giúp", "お持[も]ちしましょうか"],
        ["〜たらどう？", "khuyên người kia", "病院[びょういん]に行[い]ったらどう？"]
      ],
      tips: [
        "Trước khi nghe 3 lựa chọn, tự hỏi: **ai** sẽ làm hành động? Người nói (→ させて / ましょうか) hay người nghe (→ てください / ていただけませんか)?",
        "Câu chào theo tình huống hay ra: お邪魔します (vào nhà), お先に失礼します (về trước), お大事に (người ốm), ごちそうさまでした (ăn xong)."
      ],
      items: [
        { w: "〜させていただけませんか", pos: "exp", lv: "N3", m: "Tình huống: muốn xin cấp trên cho **mình** nghỉ ngày mai", ex: "すみません、明日[あした]｛休[やす]ませていただけませんか｝。", vi: "Xin lỗi, cho phép tôi nghỉ ngày mai được không ạ?", dis: ["休[やす]んでいただけませんか", "休[やす]ませてあげましょうか", "休[やす]んでもらえませんか"] },
        { w: "〜ていただけませんか", pos: "exp", lv: "N3", m: "Tình huống: nhờ **người lạ** chụp ảnh giúp mình", ex: "すみません、写真[しゃしん]を｛撮[と]っていただけませんか｝。", vi: "Xin lỗi, anh/chị chụp giúp tôi tấm ảnh được không?", dis: ["撮[と]らせていただけませんか", "撮[と]ってあげましょうか", "撮[と]りましょうか"] },
        { w: "お〜しましょうか", pos: "exp", lv: "N3", m: "Tình huống: thấy người khác mang đồ nặng, muốn **giúp**", ex: "重[おも]そうですね。荷物[にもつ]、｛お持[も]ちしましょうか｝。", vi: "Trông nặng quá. Để tôi xách hành lý giúp nhé?", dis: ["お持[も]ちになりませんか", "持[も]っていただけませんか", "持[も]ってくれませんか"] },
        { w: "〜てくれない？", pos: "exp", lv: "N4", m: "Tình huống: nhờ **bạn thân** giúp (thân mật)", ex: "これ重[おも]いから、ちょっと｛手伝[てつだ]ってくれない｝？", vi: "Cái này nặng quá, giúp mình một chút được không?", dis: ["手伝[てつだ]ってあげない", "手伝[てつだ]わせない", "手伝[てつだ]ってもらわない"] },
        { w: "〜たらどう？", pos: "exp", lv: "N3", m: "Tình huống: **khuyên** bạn đang đau nên đi khám", ex: "そんなに痛[いた]いなら、病院[びょういん]に｛行[い]ったらどう｝？", vi: "Đau thế thì đi bệnh viện xem sao?", dis: ["行[い]ったっけ", "行[い]ってみた", "行[い]っちゃった"] },
        { w: "〜てもいいですか", pos: "exp", lv: "N4", m: "Tình huống: phòng nóng, muốn **xin phép** mở cửa sổ", ex: "暑[あつ]いので、窓[まど]を｛開[あ]けてもいいですか｝。", vi: "Nóng quá, tôi mở cửa sổ được không?", dis: ["開[あ]けたことがありますか", "開[あ]けなければなりませんか", "開[あ]けたばかりですか"] },
        { w: "お邪魔[じゃま]します", pos: "exp", lv: "N4", m: "Tình huống: **bước vào** nhà người khác", ex: "こんにちは。｛お邪魔[じゃま]します｝。", vi: "Chào cô ạ. Cháu xin phép vào nhà.", dis: ["お邪魔[じゃま]しました", "ただいま", "いってきます"], note: "Ra về thì nói **お邪魔しました** (thì quá khứ)." },
        { w: "お大事[だいじ]に", pos: "exp", lv: "N4", m: "Tình huống: chào **người đang ốm**", ex: "風邪[かぜ]ですか。どうぞ｛お大事[だいじ]に｝。", vi: "Anh bị cảm à. Giữ gìn sức khoẻ nhé.", dis: ["お元気[げんき]で", "お疲[つか]れさま", "お先[さき]に"] },
        { w: "ごちそうさまでした", pos: "exp", lv: "N5", m: "Tình huống: **ăn xong** / được mời ăn xong", ex: "とてもおいしかったです。｛ごちそうさまでした｝。", vi: "Ngon lắm ạ. Cảm ơn vì bữa ăn.", dis: ["いただきます", "お邪魔[じゃま]します", "おかげさまで"] },
        { w: "お待[ま]たせしました", pos: "exp", lv: "N4", m: "Tình huống: đến muộn / để người khác **phải chờ**", ex: "｛お待[ま]たせしました｝。ご注文[ちゅうもん]のコーヒーです。", vi: "Xin lỗi đã để quý khách chờ. Cà phê quý khách gọi đây ạ.", dis: ["お待[ま]ちしております", "お待[ま]ちください", "お待[ま]ちになりますか"] },
        { w: "〜てもかまいませんか", pos: "exp", lv: "N3", m: "Tình huống: xin phép **lịch sự** (= てもいいですか)", ex: "ここに荷物[にもつ]を｛置[お]いてもかまいませんか｝。", vi: "Tôi để hành lý ở đây có được không?", dis: ["置[お]いておきませんか", "置[お]かせてあげませんか", "置[お]いたことがありますか"] }
      ]
    },
    {
      title: "即時応答 Nghe 1 câu → chọn câu đáp (問題5)",
      desc: "問題5: nghe **1 câu ngắn**, chọn câu đáp tự nhiên trong **3 lựa chọn**, không có chữ, không có tranh. Bẫy chính: lựa chọn **lặp lại từ** trong câu hỏi nhưng sai ngữ cảnh, và nhầm **ai làm hành động** (〜てもらう / 〜てあげる).",
      tips: [
        "Lựa chọn nào **lặp nguyên từ** của câu hỏi thường là **bẫy**. Câu đáp đúng hay dùng từ khác hẳn.",
        "Phân tích nhanh: câu là **lời nhờ** (→ いいよ / ごめん、ちょっと…), **xin lỗi** (→ いえいえ / 気にしないで), **khen** (→ そんなことないです), **mời** (→ いいね / ぜひ)?",
        "Nghe đuôi câu: **〜てもいい？** (xin phép) vs **〜てくれる？** (nhờ) vs **〜ようか？** (đề nghị) → câu đáp khác nhau hoàn toàn."
      ],
      items: [
        { w: "お先[さき]に失礼[しつれい]します", pos: "exp", lv: "N4", m: "Tôi xin phép về trước", ex: "じゃ、｛お先[さき]に失礼[しつれい]します｝。", vi: "Vậy tôi xin phép về trước.", res: "お疲[つか]れさまでした。", resVi: "Anh/chị vất vả rồi.", resDis: ["いいえ、どういたしまして。", "はい、失礼[しつれい]しました。"] },
        { w: "〜てもらえる？", pos: "exp", lv: "N4", m: "Nhờ người nghe làm giúp", ex: "ちょっとこれ、｛手伝[てつだ]ってもらえる｝？", vi: "Giúp mình cái này một chút được không?", res: "うん、いいよ。", resVi: "Ừ, được thôi.", resDis: ["うん、手伝[てつだ]ってもらうよ。", "ありがとう、助[たす]かった。"] },
        { w: "〜ておいてくれる？", pos: "exp", lv: "N4", m: "Nhờ làm sẵn việc gì", ex: "この資料[しりょう]、｛コピーしておいてくれる｝？", vi: "Photo sẵn tài liệu này giúp tôi được không?", res: "はい、何部[なんぶ]ですか。", resVi: "Vâng, bao nhiêu bản ạ?", resDis: ["はい、コピーしてもらいました。", "いいえ、コピーしてあげます。"] },
        { w: "遅[おく]れてすみません", pos: "exp", lv: "N4", m: "Xin lỗi vì đến muộn", ex: "｛遅[おく]れてすみません｝。", vi: "Xin lỗi tôi đến muộn.", res: "いえ、私[わたし]も今[いま]来[き]たところです。", resVi: "Không sao, tôi cũng vừa mới đến.", resDis: ["いえ、どういたしまして。", "はい、遅[おく]れてください。"] },
        { w: "せっかく〜のに", pos: "exp", lv: "N3", m: "Đã cất công … vậy mà (tiếc)", ex: "｛せっかく｝作[つく]ったのに、誰[だれ]も食[た]べてくれなかったよ。", vi: "Mất công nấu vậy mà chẳng ai ăn cả.", res: "それは残念[ざんねん]だったね。", resVi: "Tiếc thật nhỉ.", resDis: ["おいしく作[つく]ってくれたね。", "じゃ、食[た]べてあげなかったよ。"] },
        { w: "もう〜ちゃうの？", pos: "exp", lv: "N3", m: "Đã … rồi sao? (ngạc nhiên)", ex: "あれ、もう｛帰[かえ]っちゃう｝の？", vi: "Ơ, về luôn rồi à?", res: "うん、ちょっと用事[ようじ]があって。", resVi: "Ừ, mình có chút việc.", resDis: ["うん、もう帰[かえ]ってきたよ。", "ううん、帰[かえ]らなくてもいいよ。"] },
        { w: "〜なくてもいいですよ", pos: "exp", lv: "N4", m: "Không cần … đâu", ex: "明日[あした]の会議[かいぎ]、｛出[で]なくてもいい｝ですよ。", vi: "Cuộc họp ngày mai anh không cần dự đâu.", res: "そうですか。助[たす]かります。", resVi: "Vậy ạ. Thế thì đỡ quá.", resDis: ["はい、ぜひ出[で]てください。", "じゃ、出[で]なければなりませんね。"] },
        { w: "〜てみてもいい？", pos: "exp", lv: "N4", m: "Mình thử … được không?", ex: "このケーキ、｛食[た]べてみてもいい｝？", vi: "Mình ăn thử bánh này được không?", res: "うん、どうぞ。", resVi: "Ừ, cứ tự nhiên.", resDis: ["うん、食[た]べてみたよ。", "ううん、おいしかったよ。"] },
        { w: "〜なら、さっき…", pos: "exp", lv: "N3", m: "Nếu là … thì vừa nãy …", ex: "田中[たなか]さん｛なら｝、さっき帰[かえ]りましたけど。", vi: "Anh Tanaka thì vừa về lúc nãy rồi.", res: "あ、そうですか。じゃ、明日[あした]また来[き]ます。", resVi: "À vậy ạ. Thế mai tôi quay lại.", resDis: ["はい、帰[かえ]ってください。", "え、もう来[き]たんですか。"] },
        { w: "ゆっくり話[はな]していただけませんか", pos: "exp", lv: "N3", m: "Nhờ nói chậm lại (lịch sự)", ex: "もう少[すこ]しゆっくり｛話[はな]していただけませんか｝。", vi: "Anh nói chậm hơn một chút được không?", res: "あ、すみません。速[はや]すぎましたね。", resVi: "À, xin lỗi. Tôi nói nhanh quá nhỉ.", resDis: ["はい、ゆっくり休[やす]んでください。", "いいえ、話[はな]していません。"] },
        { w: "空[あ]いてますか", pos: "exp", lv: "N4", m: "Chỗ này còn trống không?", ex: "すみません、この席[せき]、｛空[あ]いてます｝か。", vi: "Xin lỗi, ghế này còn trống không ạ?", res: "ええ、どうぞ。", resVi: "Vâng, mời ngồi.", resDis: ["ええ、空[あ]けてみます。", "はい、ごちそうさまでした。"] },
        { w: "お見[み]えになりました", pos: "exp", lv: "N3", m: "(Khách) đã đến (tôn kính của 来る)", ex: "部長[ぶちょう]、お客様[きゃくさま]が｛お見[み]えになりました｝。", vi: "Thưa trưởng phòng, khách đã đến rồi ạ.", res: "わかった。すぐ行[い]くよ。", resVi: "Được rồi. Tôi ra ngay.", resDis: ["そう、よく見[み]えたね。", "じゃ、お客様[きゃくさま]に見[み]てもらって。"], note: "**お見えになる = 来る** (tôn kính), không liên quan đến 見る (nhìn)." },
        { w: "〜んだっけ？", pos: "exp", lv: "N3", m: "… phải không nhỉ? (hỏi lại)", ex: "このレポート、明日[あした]までに出[だ]さなきゃいけない｛んだっけ｝？", vi: "Báo cáo này phải nộp trước ngày mai phải không nhỉ?", res: "ううん、あさってまでだよ。", resVi: "Không, hạn là ngày kia.", resDis: ["うん、もう出[だ]しといたっけ。", "ううん、明日[あした]までに出[だ]したよ。"] },
        { w: "〜ちゃって、ごめんね", pos: "exp", lv: "N3", m: "Xin lỗi vì đã (lỡ) …", ex: "昨日[きのう]は遅[おそ]くまで｛付[つ]き合[あ]わせちゃって｝、ごめんね。", vi: "Hôm qua bắt cậu ở cùng đến khuya, xin lỗi nhé.", res: "ううん、楽[たの]しかったよ。", resVi: "Không sao, vui mà.", resDis: ["うん、また付[つ]き合[あ]わせてね。", "ううん、遅[おそ]くまで待[ま]ってたよ。"] },
        { w: "〜あげようか", pos: "exp", lv: "N3", m: "Đề nghị làm giúp", ex: "このパソコン、使[つか]い方[かた]が｛よくわからない｝んだけど。", vi: "Mình không rành cách dùng cái máy tính này lắm.", res: "じゃ、教[おし]えてあげようか。", resVi: "Vậy để mình chỉ cho nhé?", resDis: ["じゃ、教[おし]えてもらおうか。", "うん、よくわかったね。"] },
        { w: "〜でもどう？", pos: "exp", lv: "N4", m: "Rủ rê: … thì sao?", ex: "今度[こんど]の土曜日[どようび]、よかったら一緒[いっしょ]に｛映画[えいが]でもどう｝？", vi: "Thứ bảy này, nếu rảnh thì đi xem phim không?", res: "いいね。何[なに]を見[み]る？", resVi: "Hay đấy. Xem phim gì?", resDis: ["うん、一緒[いっしょ]に見[み]たね。", "ええ、映画[えいが]が好[す]きでしたよ。"] },
        { w: "大[おお]きくなりましたね", pos: "exp", lv: "N4", m: "Lớn quá rồi nhỉ (khen con người khác)", ex: "お子[こ]さん、｛大[おお]きくなりました｝ね。", vi: "Cháu nhà chị lớn quá rồi nhỉ.", res: "ええ、もう小学生[しょうがくせい]なんですよ。", resVi: "Vâng, cháu học tiểu học rồi đấy.", resDis: ["ええ、大[おお]きくしてください。", "いえ、大[おお]きくなりませんでした。"] },
        { w: "閉店[へいてん]いたしました", pos: "exp", lv: "N3", m: "(Cửa hàng) đã đóng cửa", ex: "申[もう]し訳[わけ]ありませんが、本日[ほんじつ]はもう｛閉店[へいてん]いたしました｝。", vi: "Thành thật xin lỗi, hôm nay cửa hàng đã đóng cửa rồi.", res: "あ、そうですか。じゃ、また来[き]ます。", resVi: "À vậy ạ. Thế tôi sẽ quay lại sau.", resDis: ["はい、いらっしゃいませ。", "じゃ、閉[し]めていただけますか。"] },
        { w: "〜すぎないかな？", pos: "exp", lv: "N3", m: "Có … quá không nhỉ? (hỏi ý kiến)", ex: "この服[ふく]、ちょっと｛派手[はで]すぎない｝かな？", vi: "Bộ đồ này có hơi loè loẹt quá không nhỉ?", res: "そんなことないよ。よく似合[にあ]ってる。", resVi: "Đâu có. Hợp với cậu lắm.", resDis: ["うん、派手[はで]な服[ふく]を着[き]たことがない。", "じゃ、派手[はで]にしてあげようか。"] },
        { w: "お待[ま]ちください", pos: "exp", lv: "N4", m: "Xin vui lòng chờ", ex: "よろしければ、こちらで｛お待[ま]ちください｝。", vi: "Nếu được, xin mời chờ ở đây.", res: "はい、ありがとうございます。", resVi: "Vâng, cảm ơn.", resDis: ["はい、お待[ま]たせしました。", "いいえ、お待[ま]ちしております。"] }
      ]
    },
    {
      title: "敬語 Kính ngữ hay nghe (thông báo · cửa hàng · điện thoại)",
      desc: "Thông báo ở ga, cửa hàng, công ty, điện thoại trong đề dùng **kính ngữ**. Chỉ cần nghe ra **từ thường tương đương**: ご遠慮ください = đừng làm; ただいま = bây giờ; 伺う = đến / hỏi; お越しください = hãy đến.",
      compare: [
        ["いらっしゃる / お見[み]えになる / お越[こ]しになる", "来[く]る (tôn kính)", "お客様[きゃくさま]がお見[み]えになりました"],
        ["伺[うかが]う / 参[まい]る", "行[い]く・来[く]る (khiêm nhường); 伺う còn = 聞く", "明日[あした]伺[うかが]います"],
        ["おっしゃる / 申[もう]す", "言[い]う (tôn kính / khiêm nhường)", "山田[やまだ]と申[もう]します"],
        ["召[め]し上[あ]がる / いただく", "食[た]べる・飲[の]む (tôn kính / khiêm nhường)", "どうぞ召[め]し上[あ]がってください"],
        ["ご覧[らん]になる / 拝見[はいけん]する", "見[み]る (tôn kính / khiêm nhường)", "資料[しりょう]を拝見[はいけん]しました"]
      ],
      tips: [
        "**ご遠慮ください** = xin đừng làm (cấm). Trong thông báo: 「写真撮影はご遠慮ください」 = không được chụp ảnh.",
        "**ただいま** trong thông báo = **bây giờ** (今), không phải \"tôi về rồi\".",
        "**〜させていただきます** = (tôi / chúng tôi) sẽ làm → ví dụ 「本日は5時で閉店させていただきます」 = hôm nay đóng cửa lúc 5 giờ."
      ],
      items: [
        { w: "ご遠慮[えんりょ]ください", ctx: "しないでください", pos: "exp", lv: "N3", m: "xin đừng … (lời cấm lịch sự)", ex: "館内[かんない]での写真撮影[しゃしんさつえい]は｛ご遠慮[えんりょ]ください｝。", vi: "Xin quý khách không chụp ảnh trong toà nhà.", dis: ["ご覧[らん]ください", "ご用意[ようい]ください", "ご注意[ちゅうい]ください"] },
        { w: "ただいま", ctx: "今", pos: "exp", lv: "N3", m: "bây giờ, hiện tại (trong thông báo)", ex: "｛ただいま｝、電話[でんわ]が大変[たいへん]混[こ]み合[あ]っております。", vi: "Hiện giờ tổng đài đang rất đông máy gọi.", dis: ["ただし", "たまに", "さきほど"] },
        { w: "少々[しょうしょう]お待[ま]ちください", ctx: "ちょっと待ってください", pos: "exp", lv: "N4", m: "xin vui lòng chờ một chút", ex: "担当者[たんとうしゃ]を呼[よ]んでまいりますので、｛少々[しょうしょう]お待[ま]ちください｝。", vi: "Tôi đi gọi người phụ trách, xin vui lòng chờ một chút.", dis: ["少々[しょうしょう]お待[ま]たせしました", "少々[しょうしょう]お待[ま]ちしております", "少々[しょうしょう]お持[も]ちください"] },
        { w: "かしこまりました", ctx: "わかりました", pos: "exp", lv: "N4", m: "vâng, tôi hiểu rồi (nhân viên nói với khách)", ex: "「コーヒーを二[ふた]つお願[ねが]いします。」「｛かしこまりました｝。」", vi: "\"Cho tôi hai cà phê.\" \"Vâng, thưa quý khách.\"", dis: ["かしこまっていました", "おそれいりました", "おまたせしました"] },
        { w: "恐[おそ]れ入[い]りますが", ctx: "すみませんが", pos: "exp", lv: "N3", m: "xin lỗi đã làm phiền, nhưng …", ex: "｛恐[おそ]れ入[い]りますが｝、もう一度[いちど]お名前[なまえ]をお願[ねが]いできますか。", vi: "Xin lỗi, anh/chị có thể cho biết lại tên một lần nữa được không?", dis: ["申[もう]し上[あ]げますが", "おかげさまで", "お邪魔[じゃま]しますが"] },
        { w: "〜でございます", ctx: "〜です", pos: "exp", lv: "N4", m: "là … (lịch sự)", ex: "お手洗[てあら]いは二階[にかい]｛でございます｝。", vi: "Nhà vệ sinh ở tầng hai ạ.", dis: ["でいらっしゃいます", "でまいります", "でうかがいます"] },
        { w: "〜させていただきます", ctx: "〜します", pos: "exp", lv: "N3", m: "(chúng tôi) xin phép làm …", ex: "本日[ほんじつ]は午後[ごご]5時[ごじ]で｛閉店[へいてん]させていただきます｝。", vi: "Hôm nay chúng tôi xin phép đóng cửa lúc 5 giờ chiều.", dis: ["閉店[へいてん]していただきます", "閉店[へいてん]なさいます", "閉店[へいてん]してくださいます"] },
        { w: "お越[こ]しください", ctx: "来てください", pos: "exp", lv: "N3", m: "xin mời đến …", ex: "明日[あした]は10時[じゅうじ]までに受付[うけつけ]に｛お越[こ]しください｝。", vi: "Ngày mai xin hãy đến quầy lễ tân trước 10 giờ.", dis: ["お話[はな]しください", "お残[のこ]しください", "お越[こ]しでした"] },
        { w: "お掛[か]けください", ctx: "座ってください", pos: "exp", lv: "N4", m: "xin mời ngồi", ex: "どうぞ、こちらに｛お掛[か]けください｝。", vi: "Xin mời ngồi đây.", dis: ["お書[か]きください", "お貸[か]しください", "お掛[か]けしました"] },
        { w: "伺[うかが]う", ctx: "行く・訪ねる・聞く", pos: "v", lv: "N3", m: "đến thăm / hỏi (khiêm nhường)", ex: "では、明日[あした]の3時[さんじ]に｛伺[うかが]います｝。", vi: "Vậy 3 giờ chiều mai tôi sẽ đến ạ.", dis: ["伺[うかが]いました", "いらっしゃいます", "うかがえます"] },
        { w: "参[まい]る", ctx: "行く・来る", pos: "v", lv: "N3", m: "đi / đến (khiêm nhường)", ex: "すぐに係[かかり]の者[もの]が｛参[まい]ります｝。", vi: "Nhân viên phụ trách sẽ đến ngay ạ.", dis: ["参[まい]りました", "申[もう]します", "いたします"] },
        { w: "おっしゃる", ctx: "言う", pos: "v", lv: "N3", m: "nói (tôn kính)", ex: "先生[せんせい]が｛おっしゃった｝とおりに書[か]きました。", vi: "Tôi đã viết đúng như thầy nói.", dis: ["申[もう]した", "いらっしゃった", "なさった"] },
        { w: "召[め]し上[あ]がる", ctx: "食べる・飲む", pos: "v", lv: "N3", m: "ăn / uống (tôn kính)", ex: "冷[さ]めないうちに｛召[め]し上[あ]がって｝ください。", vi: "Xin mời dùng khi còn nóng.", dis: ["いただいて", "差[さ]し上[あ]げて", "召[め]して"] },
        { w: "いらっしゃる", ctx: "いる・行く・来る", pos: "v", lv: "N4", m: "ở / đi / đến (tôn kính)", ex: "社長[しゃちょう]は今[いま]、会議室[かいぎしつ]に｛いらっしゃいます｝。", vi: "Giám đốc hiện đang ở phòng họp.", dis: ["おります", "まいります", "ございます"] },
        { w: "ご存[ぞん]じ", ctx: "知っている", pos: "exp", lv: "N3", m: "biết (tôn kính)", ex: "この件[けん]について、｛ご存[ぞん]じ｝ですか。", vi: "Anh/chị có biết về việc này không?", dis: ["ご覧[らん]", "ご遠慮[えんりょ]", "ご案内[あんない]"] },
        { w: "拝見[はいけん]する", ctx: "見る", pos: "v", lv: "N3", m: "xem (khiêm nhường)", ex: "お送[おく]りいただいた資料[しりょう]、｛拝見[はいけん]しました｝。", vi: "Tôi đã xem tài liệu anh/chị gửi.", dis: ["拝借[はいしゃく]しました", "ご覧[らん]になりました", "お目[め]にかかりました"] },
        { w: "申[もう]す", ctx: "言う", pos: "v", lv: "N4", m: "nói, tên là (khiêm nhường)", ex: "はじめまして。わたくし、山田[やまだ]と｛申[もう]します｝。", vi: "Rất hân hạnh. Tôi tên là Yamada.", dis: ["おっしゃいます", "申[もう]し込[こ]みます", "参[まい]ります"] },
        { w: "後[のち]ほど", ctx: "あとで", pos: "exp", lv: "N3", m: "lát nữa, sau (lịch sự)", ex: "｛後[のち]ほど｝こちらからお電話[でんわ]いたします。", vi: "Lát nữa chúng tôi sẽ gọi lại cho anh/chị.", dis: ["先[さき]ほど", "ただいま", "のちのち"], note: "**先ほど** = lúc nãy (quá khứ) ↔ **後ほど** = lát nữa (tương lai) – nghe nhầm là sai thứ tự sự việc." },
        { w: "本日[ほんじつ]", ctx: "今日", pos: "n", lv: "N3", m: "hôm nay (trang trọng)", ex: "｛本日[ほんじつ]｝はご来店[らいてん]いただき、ありがとうございます。", vi: "Cảm ơn quý khách đã đến cửa hàng hôm nay.", dis: ["翌日[よくじつ]", "先日[せんじつ]", "後日[ごじつ]"] }
      ]
    },
    {
      title: "Phản ứng & câu đệm trong hội thoại (相づち)",
      desc: "Một tiếng ngắn quyết định đáp án: **うん** (có) ↔ **ううん** (không); **いいです / 結構です / 大丈夫です** khi được mời thường là **TỪ CHỐI**; **うーん…** / **ちょっと…** = khó, ngại → từ chối khéo.",
      compare: [
        ["うん", "ừ, có (= はい)", "1 âm, ngữ điệu xuống"],
        ["ううん", "không (= いいえ)", "2 âm, lên–xuống"],
        ["いいです / 結構[けっこう]です", "thôi, không cần (từ chối)", "khi được mời / hỏi có cần không"],
        ["ちょっと… / うーん…", "hơi khó… (từ chối khéo)", "câu bỏ lửng"]
      ],
      tips: [
        "Câu bỏ lửng **〜はちょっと…** gần như luôn là **từ chối**.",
        "**さあ** (đầu câu, giọng kéo dài) = *không biết*; **さて** = *nào, giờ thì*; đừng nhầm.",
        "**まあまあ** = tàm tạm; **まあ** đầu câu = *thôi thì, cũng được*."
      ],
      items: [
        { w: "ううん", pos: "exp", lv: "N4", m: "không (phủ định, thân mật)", ex: "「お腹[なか]すいた？」「｛ううん｝、さっき食[た]べたから。」", vi: "\"Đói chưa?\" \"Chưa, mình vừa ăn xong.\"", dis: ["うん", "ふうん", "うーん"], note: "**うん** = có / **ううん** = không. Nghe kỹ số âm và ngữ điệu." },
        { w: "うーん", pos: "exp", lv: "N4", m: "ừm… (phân vân → thường là từ chối)", ex: "「明日[あした]、行[い]ける？」「｛うーん｝、ちょっと難[むずか]しいかな。」", vi: "\"Mai đi được không?\" \"Ừm… chắc hơi khó.\"", dis: ["うん", "ううん", "ふうん"] },
        { w: "いいです", pos: "exp", lv: "N4", m: "thôi, không cần ạ (từ chối)", ex: "「袋[ふくろ]にお入[い]れしますか。」「あ、｛いいです｝。」", vi: "\"Tôi bỏ vào túi cho quý khách nhé?\" \"À, khỏi cần ạ.\"", dis: ["いいですね", "いいですか", "いいでしょう"], note: "Khi được **mời / hỏi có cần không**, 「いいです」 = **không cần**. Đề hay hỏi \"người này có lấy túi không\"." },
        { w: "結構[けっこう]です", pos: "exp", lv: "N3", m: "thôi, đủ rồi ạ (từ chối lịch sự)", ex: "「もう一杯[いっぱい]いかがですか。」「いえ、もう｛結構[けっこう]です｝。」", vi: "\"Thêm một ly nữa nhé?\" \"Thôi, đủ rồi ạ.\"", dis: ["結構[けっこう]でした", "けっこう高[たか]いです", "結構[けっこう]ですね"] },
        { w: "大丈夫[だいじょうぶ]です", pos: "exp", lv: "N4", m: "không sao / không cần đâu (từ chối)", ex: "「傘[かさ]、貸[か]しましょうか。」「あ、｛大丈夫[だいじょうぶ]です｝。持[も]ってますから。」", vi: "\"Tôi cho mượn ô nhé?\" \"À không cần đâu, tôi có mang rồi.\"", dis: ["大丈夫[だいじょうぶ]ですか", "大事[だいじ]です", "大変[たいへん]です"] },
        { w: "〜はちょっと…", pos: "exp", lv: "N4", m: "… thì hơi … (từ chối khéo)", ex: "「今夜[こんや]、飲[の]みに行[い]かない？」「今夜[こんや]は｛ちょっと｝…。」", vi: "\"Tối nay đi nhậu không?\" \"Tối nay thì hơi…\"", dis: ["きっと", "ぜひ", "もちろん"] },
        { w: "さあ", pos: "exp", lv: "N4", m: "không biết nữa (đáp khi không rõ)", ex: "「田中[たなか]さんはどこ？」「｛さあ｝、わからない。」", vi: "\"Anh Tanaka đâu rồi?\" \"Ai biết, mình không rõ.\"", dis: ["さて", "さっき", "ああ"] },
        { w: "へえ", pos: "exp", lv: "N4", m: "ồ, thế à (ngạc nhiên, quan tâm)", ex: "「来月[らいげつ]、結婚[けっこん]するんだ。」「｛へえ｝、おめでとう！」", vi: "\"Tháng sau mình cưới đấy.\" \"Ồ, chúc mừng nhé!\"", dis: ["ねえ", "ええ", "はあ"] },
        { w: "なるほど", pos: "exp", lv: "N3", m: "ra là vậy, hiểu rồi", ex: "｛なるほど｝、そういうことだったんですね。", vi: "Ra là vậy, hoá ra là chuyện đó.", dis: ["なかなか", "なにしろ", "なおさら"] },
        { w: "まさか", pos: "adv", lv: "N3", m: "không lẽ nào, làm gì có chuyện", ex: "｛まさか｝、あの人[ひと]が会社[かいしゃ]を辞[や]めるなんて。", vi: "Không thể tin được người đó lại nghỉ việc.", dis: ["まったく", "まるで", "まだまだ"] },
        { w: "別[べつ]に", pos: "adv", lv: "N3", m: "không có gì đặc biệt (thường + ない)", ex: "「どうしたの？」「｛別[べつ]に｝。何[なに]でもないよ。」", vi: "\"Sao thế?\" \"Không có gì. Chẳng sao cả.\"", dis: ["特[とく]に", "べつべつに", "ベストに"] },
        { w: "まあまあ", pos: "exp", lv: "N4", m: "tàm tạm, cũng được", ex: "「テスト、どうだった？」「｛まあまあ｝かな。」", vi: "\"Bài kiểm tra thế nào?\" \"Cũng tàm tạm.\"", dis: ["ままま", "まだまだ", "まあね"] },
        { w: "〜よね？", pos: "exp", lv: "N4", m: "… phải không? (xác nhận)", ex: "このお店[みせ]、前[まえ]にも来[き]た｛よね｝？", vi: "Quán này trước đây mình đến rồi phải không?", dis: ["もん", "っけ", "とこ"] },
        { w: "〜かな", pos: "exp", lv: "N4", m: "… nhỉ (tự hỏi, phỏng đoán nhẹ)", ex: "明日[あした]は雨[あめ]｛かな｝。", vi: "Mai trời mưa nhỉ.", dis: ["かも", "から", "がな"] }
      ]
    },
    {
      title: "聞き分け Âm dễ nghe nhầm (trường âm · âm ngắt · số đếm)",
      desc: "Nhiều câu hỏi chỉ khác **1 âm**: trường âm (おばさん/おばあさん), âm ngắt っ (きて/きって), âm đục (てんき/でんき), âm ghép (じゆう/じゅう), và **số – ngày – giờ** (4時 よじ, 7時 しちじ, 1日 ついたち, 20日 はつか).",
      compare: [
        ["おばさん / おばあさん", "cô, dì / bà", "trường âm ば→ばあ"],
        ["びょういん / びよういん", "bệnh viện / tiệm làm tóc", "ょ (ghép) / よ (tách)"],
        ["きて / きって", "đến / tem", "âm ngắt っ"],
        ["4時[よじ] / 7時[しちじ] / 1時[いちじ]", "4 giờ / 7 giờ / 1 giờ", "しち và いち rất giống"],
        ["4日[よっか] / 8日[ようか]", "mùng 4 / mùng 8", "っ (ngắt) / う (dài)"],
        ["1日[ついたち] / 20日[はつか]", "mùng 1 / ngày 20", "cách đọc đặc biệt"]
      ],
      tips: [
        "Khi nghe số và giờ, **ghi ngay ra giấy nháp** – đề hay đổi giờ hẹn giữa chừng (「3時に…あ、やっぱり4時にしよう」).",
        "Người Nhật hay nói **ななじ** thay cho しちじ để tránh nhầm với いちじ – nghe cả hai cách."
      ],
      items: [
        { w: "おばあさん", ctx: "おばさん", pos: "n", lv: "N5", m: "bà (khác おばさん = cô, dì)", ex: "隣[となり]の｛おばあさん｝はもう90歳[きゅうじゅっさい]だそうだ。", vi: "Nghe nói bà nhà bên cạnh đã 90 tuổi rồi.", dis: ["おばさん", "おじさん", "おじいさん"] },
        { w: "美容院[びよういん]", ctx: "病院（びょういん）", pos: "n", lv: "N4", m: "tiệm làm tóc (khác 病院 = bệnh viện)", ex: "髪[かみ]を切[き]りに｛美容院[びよういん]｝へ行[い]った。", vi: "Tôi đã đi tiệm làm tóc để cắt tóc.", dis: ["病院[びょういん]", "病人[びょうにん]", "美術館[びじゅつかん]"] },
        { w: "切手[きって]", ctx: "来て", pos: "n", lv: "N5", m: "tem (âm ngắt っ)", ex: "郵便局[ゆうびんきょく]で｛切手[きって]｝を3枚[さんまい]買[か]った。", vi: "Tôi đã mua 3 con tem ở bưu điện.", dis: ["切符[きっぷ]", "汽笛[きてき]", "記事[きじ]"] },
        { w: "4時[よじ]", pos: "n", lv: "N5", m: "4 giờ (よじ, không phải よんじ)", ex: "会議[かいぎ]は｛4時[よじ]｝から始[はじ]まります。", vi: "Cuộc họp bắt đầu từ 4 giờ.", dis: ["7時[しちじ]", "1時[いちじ]", "8時[はちじ]"] },
        { w: "7時[しちじ]", pos: "n", lv: "N5", m: "7 giờ (しちじ / ななじ – dễ nhầm với いちじ)", ex: "明日[あした]の朝[あさ]は｛7時[しちじ]｝に駅[えき]で会[あ]いましょう。", vi: "Sáng mai gặp nhau ở ga lúc 7 giờ nhé.", dis: ["1時[いちじ]", "4時[よじ]", "8時[はちじ]"] },
        { w: "1日[ついたち]", pos: "n", lv: "N5", m: "ngày mùng 1", ex: "来月[らいげつ]の｛1日[ついたち]｝に引[ひ]っ越[こ]します。", vi: "Tôi chuyển nhà vào ngày mùng 1 tháng sau.", dis: ["8日[ようか]", "4日[よっか]", "20日[はつか]"] },
        { w: "8日[ようか]", pos: "n", lv: "N5", m: "ngày mùng 8 (ようか ↔ 4日 よっか)", ex: "試験[しけん]は来月[らいげつ]の｛8日[ようか]｝です。", vi: "Kỳ thi vào ngày mùng 8 tháng sau.", dis: ["4日[よっか]", "9日[ここのか]", "1日[ついたち]"] },
        { w: "20日[はつか]", pos: "n", lv: "N5", m: "ngày 20 (khác 二十歳 はたち = 20 tuổi)", ex: "母[はは]の誕生日[たんじょうび]は5月[ごがつ]｛20日[はつか]｝です。", vi: "Sinh nhật mẹ tôi là ngày 20 tháng 5.", dis: ["8日[ようか]", "4日[よっか]", "2日[ふつか]"] },
        { w: "10分[じゅっぷん]", pos: "n", lv: "N5", m: "10 phút (ぷん / ふん đổi theo số)", ex: "駅[えき]まで歩[ある]いて｛10分[じゅっぷん]｝ぐらいです。", vi: "Đi bộ đến ga khoảng 10 phút.", dis: ["15分[じゅうごふん]", "4分[よんぷん]", "7分[ななふん]"] },
        { w: "高校[こうこう]", ctx: "ここ", pos: "n", lv: "N5", m: "trường cấp 3 (2 trường âm こう・こう)", ex: "兄[あに]は｛高校[こうこう]｝の先生[せんせい]をしています。", vi: "Anh trai tôi làm giáo viên cấp 3.", dis: ["広告[こうこく]", "効果[こうか]", "学校[がっこう]"] },
        { w: "電気[でんき]", ctx: "天気（てんき）", pos: "n", lv: "N5", m: "điện, đèn (âm đục で ↔ て)", ex: "部屋[へや]が暗[くら]いから、｛電気[でんき]｝をつけて。", vi: "Phòng tối quá, bật đèn lên đi.", dis: ["天気[てんき]", "元気[げんき]", "電車[でんしゃ]"] },
        { w: "自由[じゆう]", ctx: "十（じゅう）", pos: "na", lv: "N4", m: "tự do (じ・ゆ tách, khác じゅう)", ex: "この部屋[へや]は｛自由[じゆう]｝に使[つか]っていいですよ。", vi: "Phòng này cứ sử dụng tự do nhé.", dis: ["十分[じゅうぶん]", "住所[じゅうしょ]", "自分[じぶん]"] },
        { w: "〜ませんか", ctx: "〜ません", pos: "exp", lv: "N5", m: "… không? (rủ rê) – khác 〜ません (không …)", ex: "明日[あした]、一緒[いっしょ]に｛行[い]きませんか｝。", vi: "Mai cùng đi không?", dis: ["行[い]きません", "行[い]きましたか", "行[い]きますか"], note: "Chỉ khác **か** cuối câu nhưng nghĩa ngược hẳn: rủ rê ↔ phủ định." }
      ]
    }
  ],
  tips: [
    { h: "Cấu trúc phần nghe N3 (khoảng 40 phút)", li: [
      "**問題1 課題理解** (6 câu): nghe hội thoại → người đó **làm gì tiếp theo**. Có câu hỏi + lựa chọn trước khi nghe → đọc nhanh lựa chọn.",
      "**問題2 ポイント理解** (6 câu): hỏi **lý do / điều quan trọng nhất**. Có thời gian đọc lựa chọn → gạch dưới từ khác nhau giữa các lựa chọn.",
      "**問題3 概要理解** (3 câu): không có chữ; nghe cả bài → **ý chính / thái độ** người nói. Ghi chú từ khoá + でも/しかし.",
      "**問題4 発話表現** (4 câu): nhìn tranh, chọn câu nói đúng tình huống (nhóm **発話表現** ở trên).",
      "**問題5 即時応答** (9 câu): nghe 1 câu → chọn câu đáp trong 3 lựa chọn (nhóm **即時応答** ở trên). Làm **nhanh**, không nghĩ lâu."
    ] },
    { h: "Cách luyện mỗi ngày (20–30 phút)", li: [
      "Mở 1 nhóm → bấm 🔊 từng câu, **nghe trước – nhìn chữ sau**. Nghe 🐢 chậm trước, rồi tốc độ thường.",
      "**Shadowing**: nghe 1 câu → dừng → nói lại y hệt (kể cả ngữ điệu). Làm với nhóm 縮約形 và 即時応答.",
      "Làm **🎯 Kiểm tra nhóm này**: câu hỏi 🎧 sẽ ẩn chữ – bắt buộc nghe. Câu sai → mở dòng đó, nghe lại 3 lần.",
      "Ngoài trang này: nghe đề thật (公式問題集), podcast NHK やさしい日本語, anime/drama đời thường có phụ đề Nhật."
    ] },
    { h: "Nếu không có tiếng / giọng đọc lạ", li: [
      "Tiếng đọc dùng **giọng tiếng Nhật có sẵn trên máy** (Web Speech API). Trên Android/Chrome và iPhone thường có sẵn.",
      "Không nghe được: kiểm tra âm lượng, tắt chế độ im lặng; trên máy tính cài thêm giọng tiếng Nhật trong Cài đặt → Ngôn ngữ → Giọng nói."
    ] }
  ]
};
