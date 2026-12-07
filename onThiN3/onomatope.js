// Từ tượng thanh – tượng hình (擬音語・擬態語) – N3
window.N3_TOPIC = {
  key: "onomatope",
  short: "Từ tượng thanh/hình",
  title: "擬音語・擬態語 Từ tượng thanh – tượng hình",
  kind: "vocab",
  intro: "Đề N3 hầu như lần nào cũng có **1–2 câu 文脈規定 / 言い換え** hỏi từ tượng thanh – tượng hình (どきどき, ぐっすり, ぎりぎり, がらがら…), và phần **nghe hiểu** dùng chúng liên tục để tả cảm xúc, sức khoẻ. Đừng học nghĩa lẻ: hãy nhớ **cụm đi kèm** (胸が〜する, お腹が〜だ, 〜と笑う, 〜になる) vì đề chọn đáp án dựa vào chính cụm đó. Nhiều từ có **2–3 nghĩa** (ごろごろ, がらがら, ぺらぺら) – đọc cả câu rồi mới chọn.",
  groups: [
    {
      title: "Cảm xúc (hồi hộp, bực, nhẹ nhõm, thất vọng)",
      desc: "Nhóm ra đề nhiều nhất. Phần lớn dùng dạng **〜する** (どきどきする, いらいらする, がっかりする). Phân biệt theo **hoàn cảnh**: chờ việc vui → **わくわく**; lo cho người khác → **はらはら**; xong việc lo → **ほっと**; mong mà hỏng → **がっかり**.",
      compare: [
        ["どきどき", "tim đập thình thịch (hồi hộp, sợ, rung động)", "面接[めんせつ]の前[まえ]でどきどきする"],
        ["わくわく / うきうき", "háo hức chờ việc vui / vui phơi phới ra mặt", "旅行[りょこう]が楽[たの]しみでわくわくする"],
        ["はらはら", "thót tim, lo lắng khi **nhìn người khác** gặp nguy", "子供[こども]の木登[きのぼ]りにはらはらする"],
        ["そわそわ", "bồn chồn, không ngồi yên được", "発表[はっぴょう]を待[ま]ってそわそわする"],
        ["いらいら / むかむか", "sốt ruột, bực bội / tức tối (むかむか còn = buồn nôn)", "待[ま]たされていらいらする"],
        ["ほっと ↔ がっかり", "nhẹ nhõm (lo xong) ↔ thất vọng (mong mà hỏng)", "合格[ごうかく]してほっとした"],
        ["びっくり / ぞっと", "giật mình, ngạc nhiên / rợn người, sợ lạnh gáy", "怖[こわ]い話[はなし]にぞっとする"]
      ],
      tips: [
        "**ほっと** và **ぞっと** luôn đi với **する/した** (ほっとした, ぞっとした) – không dùng *ほっとだ*.",
        "**わくわく** = háo hức điều **sắp đến**; **うきうき** = niềm vui **thể hiện ra ngoài** (bước chân, nét mặt).",
        "**はらはら** chủ yếu khi **xem/nhìn người khác** làm việc nguy hiểm; còn bản thân hồi hộp thì dùng **どきどき**.",
        "Đề 言い換え hay ra: **がっかりする ≈ 残念[ざんねん]に思[おも]う / 失望[しつぼう]する**; **びっくりする ≈ 驚[おどろ]く**; **ほっとする ≈ 安心[あんしん]する**."
      ],
      items: [
        { w: "どきどき", pos: "adv", lv: "N4", m: "tim đập thình thịch, hồi hộp (〜する)", syn: "nervous", ex: "面接[めんせつ]の前[まえ]は、緊張[きんちょう]して胸[むね]が｛どきどき｝した。", vi: "Trước buổi phỏng vấn, tôi căng thẳng đến mức tim đập thình thịch.", dis: ["ぐっすり", "ぴかぴか", "ざあざあ"], note: "Dùng cả khi **sợ**, **hồi hộp**, **rung động** (好きな人の前でどきどきする), hoặc tim đập nhanh sau khi chạy." },
        { w: "いらいら", pos: "adv", lv: "N3", m: "sốt ruột, bực bội (〜する)", syn: "irritated", ex: "電車[でんしゃ]がなかなか来[こ]なくて、｛いらいら｝した。", vi: "Tàu mãi không đến nên tôi sốt ruột bực bội.", dis: ["わくわく", "ほっと", "にこにこ"], note: "Hay đi với hoàn cảnh **phải chờ, bị làm phiền, việc không suôn sẻ**. ≈ **腹[はら]が立[た]つ** (nhẹ hơn)." },
        { w: "わくわく", pos: "adv", lv: "N3", m: "háo hức, nôn nao chờ điều vui (〜する)", syn: "excited", ex: "明日[あした]から夏休[なつやす]みの旅行[りょこう]なので、｛わくわく｝している。", vi: "Từ mai là chuyến du lịch hè nên tôi háo hức lắm.", dis: ["がっかり", "ぐったり", "むかむか"] },
        { w: "ほっと", pos: "adv", lv: "N3", m: "thở phào, nhẹ nhõm (〜する)", ex: "試験[しけん]に合格[ごうかく]したと聞[き]いて、｛ほっと｝した。", vi: "Nghe tin đã đỗ kỳ thi, tôi thở phào nhẹ nhõm.", dis: ["がっかり", "ぞっと", "いらいら"], note: "**ほっとする ≈ 安心[あんしん]する** (言い換え rất hay ra). Cụm: **ほっと一息[ひといき]つく** = nghỉ xả hơi." },
        { w: "がっかり", pos: "adv", lv: "N3", m: "thất vọng, chán nản (〜する)", ex: "楽[たの]しみにしていたコンサートが中止[ちゅうし]になって、｛がっかり｝した。", vi: "Buổi hoà nhạc mong chờ bị huỷ nên tôi thất vọng.", dis: ["ほっと", "わくわく", "すっきり"], note: "Dấu hiệu: **楽しみにしていた / 期待[きたい]していた** + kết quả xấu. ≈ **残念[ざんねん]に思う**." },
        { w: "びっくり", pos: "adv", lv: "N4", m: "giật mình, ngạc nhiên (〜する)", ex: "夜中[よなか]に突然[とつぜん]電話[でんわ]が鳴[な]って、｛びっくり｝した。", vi: "Nửa đêm điện thoại đột nhiên reo khiến tôi giật mình.", dis: ["のんびり", "ぐっすり", "すっきり"], note: "**びっくりする = 驚[おどろ]く**." },
        { w: "はらはら", pos: "adv", lv: "N3", m: "thót tim, lo ngay ngáy (khi nhìn người khác) (〜する)", syn: "nervous", ex: "子供[こども]が高[たか]い木[き]に登[のぼ]っているのを見[み]て、｛はらはら｝した。", vi: "Thấy con trèo lên cây cao, tôi thót tim lo lắng.", dis: ["うきうき", "のんびり", "すっきり"], note: "Còn tả lá / nước mắt **rơi lả tả** (涙がはらはらと落ちる) – ít gặp ở N3." },
        { w: "ぞっと", pos: "adv", lv: "N3", m: "rợn người, sợ lạnh sống lưng (〜する)", ex: "夜道[よみち]で後[うし]ろから誰[だれ]かがついて来[く]るのに気[き]づいて、｛ぞっと｝した。", vi: "Đi đường đêm, nhận ra có ai đó bám theo sau, tôi rợn cả người.", dis: ["ほっと", "わくわく", "うきうき"], note: "Cũng dùng khi nghĩ lại việc suýt nguy hiểm: **考えただけでぞっとする** (mới nghĩ thôi đã rùng mình)." },
        { w: "うきうき", pos: "adv", lv: "N3", m: "vui phơi phới, hớn hở (〜する)", syn: "excited", ex: "彼女[かのじょ]は週末[しゅうまつ]のデートのことを考[かんが]えて、朝[あさ]から｛うきうき｝している。", vi: "Cô ấy nghĩ đến buổi hẹn hò cuối tuần nên từ sáng đã hớn hở.", dis: ["がっかり", "ぐったり", "むかむか"] },
        { w: "そわそわ", pos: "adv", lv: "N3", m: "bồn chồn, đứng ngồi không yên (〜する)", syn: "nervous", ex: "合格[ごうかく]発表[はっぴょう]の日[ひ]、朝[あさ]から｛そわそわ｝して落[お]ち着[つ]かなかった。", vi: "Ngày công bố kết quả, từ sáng tôi đã bồn chồn, không yên được.", dis: ["のんびり", "ぐっすり", "すっきり"], note: "Thường đi với **落ち着かない**." },
        { w: "むかむか", pos: "adv", lv: "N2", m: "tức tối, sôi máu; buồn nôn (〜する)", syn: "irritated", ex: "彼[かれ]の失礼[しつれい]な態度[たいど]を思[おも]い出[だ]すと、今[いま]でも｛むかむか｝する。", vi: "Nhớ lại thái độ vô lễ của anh ta, đến giờ tôi vẫn còn tức.", dis: ["わくわく", "うきうき", "ほっと"], note: "2 nghĩa: **tức giận** (腹が立つ) và **buồn nôn** (食べすぎて胸がむかむかする)." },
        { w: "すっきり", pos: "adv", lv: "N3", m: "sảng khoái, nhẹ người; gọn gàng (〜する)", ex: "シャワーを浴[あ]びたら、気分[きぶん]が｛すっきり｝した。", vi: "Tắm vòi sen xong, tôi thấy sảng khoái hẳn.", dis: ["がっかり", "いらいら", "むかむか"], note: "Còn nghĩa **gọn gàng** (部屋がすっきりした) và **rõ ràng, hết vướng mắc** (説明を聞いてすっきりした)." }
      ]
    },
    {
      title: "Cơ thể & sức khoẻ (đói, khát, mệt, đau)",
      desc: "Rất hay gặp ở **nghe hiểu** (bệnh viện, sau khi chạy, đi làm về). Học theo **bộ phận cơ thể đi kèm**: お腹が**ぺこぺこ**, のどが**からから**, 頭が**がんがん/ずきずき**, 肌が**ひりひり**, 声が**がらがら**.",
      compare: [
        ["ぺこぺこ / からから", "đói meo (お腹) / khát khô (のど)", "お腹[なか]がぺこぺこだ・のどがからからだ"],
        ["ぐったり / くたくた", "mệt rũ, không còn sức (cả hai ≈ とても疲[つか]れた)", "暑[あつ]さでぐったりする"],
        ["ふらふら ↔ ぶらぶら", "loạng choạng (mệt, sốt) ↔ đi dạo lang thang", "熱[ねつ]でふらふらする"],
        ["ずきずき / がんがん", "đau nhói từng cơn (vết thương, răng) / đau như búa bổ (đầu)", "頭[あたま]ががんがんする"],
        ["ひりひり", "rát (bỏng nắng, đồ cay)", "日焼[ひや]けでひりひりする"],
        ["がらがら (声)", "giọng khàn đặc", "風邪[かぜ]で声[こえ]ががらがらだ"]
      ],
      tips: [
        "**ぐっすり** chỉ đi với **眠[ねむ]る / 寝[ね]る** (ngủ say) – đề hay đặt nó làm nhiễu cho câu \"mệt\".",
        "**ぺこぺこ** còn nghĩa **cúi đầu lia lịa** (ぺこぺこ頭を下げる) – đọc cả câu.",
        "Dạng câu: **〜だ / 〜になる** (お腹がぺこぺこだ, 声ががらがらになった) hoặc **〜する** (頭がずきずきする)."
      ],
      items: [
        { w: "ぺこぺこ", pos: "na", lv: "N3", m: "đói meo (お腹が〜だ); cúi đầu lia lịa", ex: "朝[あさ]から何[なに]も食[た]べていないので、お腹[なか]が｛ぺこぺこ｝だ。", vi: "Từ sáng chưa ăn gì nên bụng đói meo.", dis: ["からから", "ぐっすり", "ぴかぴか"], note: "**お腹がぺこぺこ ≈ とてもお腹がすいている**. Nghĩa 2: **ぺこぺこ謝[あやま]る** (xin lỗi rối rít, khúm núm)." },
        { w: "ぐっすり", pos: "adv", lv: "N3", m: "(ngủ) say, ngon giấc", ex: "疲[つか]れていたので、昨日[きのう]は朝[あさ]まで｛ぐっすり｝眠[ねむ]った。", vi: "Vì mệt nên hôm qua tôi ngủ say một mạch tới sáng.", dis: ["いらいら", "ぺらぺら", "ざあざあ"], note: "Chỉ dùng với **眠る / 寝る**. ≈ **よく眠る**." },
        { w: "からから", pos: "na", lv: "N3", m: "khô khốc, khát khô (のどが〜)", ex: "走[はし]った後[あと]で、のどが｛からから｝になった。", vi: "Chạy xong, cổ họng tôi khô khốc.", dis: ["ぺこぺこ", "ぐっすり", "ふわふわ"], note: "Còn dùng cho **đất/không khí khô** (空気がからからだ) và **tiếng lạch cạch, cười khà khà** (からからと笑う). Khác **がらがら** (vắng; khàn giọng)." },
        { w: "ぐったり", pos: "adv", lv: "N3", m: "mệt rũ, lả người (〜する)", syn: "tired", ex: "長[なが]い時間[じかん]歩[ある]いたので、子供[こども]たちは｛ぐったり｝している。", vi: "Đi bộ lâu nên bọn trẻ mệt lả cả người.", dis: ["いきいき", "わくわく", "にこにこ"] },
        { w: "くたくた", pos: "na", lv: "N3", m: "mệt nhừ, kiệt sức (〜だ / 〜になる)", syn: "tired", ex: "残業[ざんぎょう]が続[つづ]いて、もう｛くたくた｝だ。", vi: "Tăng ca liên tục, tôi mệt nhừ rồi.", dis: ["ぴかぴか", "ぺらぺら", "わくわく"], note: "Còn nghĩa **(quần áo) nhàu nát, mềm oặt** (くたくたのシャツ)." },
        { w: "ふらふら", pos: "adv", lv: "N3", m: "loạng choạng, choáng váng (〜する)", ex: "熱[ねつ]が高[たか]くて、立[た]つと｛ふらふら｝する。", vi: "Sốt cao nên đứng lên là choáng váng.", dis: ["すっきり", "にこにこ", "ぐっすり"], note: "Bẫy kinh điển: **ふらふら** (loạng choạng) ≠ **ぶらぶら** (đi dạo lang thang)." },
        { w: "ずきずき", pos: "adv", lv: "N3", m: "đau nhói từng cơn, đau giật giật (〜する / 〜痛む)", syn: "ache", ex: "虫歯[むしば]が｛ずきずき｝痛[いた]む。", vi: "Cái răng sâu đau nhói từng cơn.", dis: ["ぺこぺこ", "ぐっすり", "つるつる"] },
        { w: "がんがん", pos: "adv", lv: "N3", m: "(đầu) đau như búa bổ; ầm ầm, dồn dập", syn: "ache", ex: "昨日[きのう]飲[の]みすぎて、頭[あたま]が｛がんがん｝する。", vi: "Hôm qua uống quá chén nên đầu đau như búa bổ.", dis: ["ぺこぺこ", "ぐっすり", "つるつる"], note: "Nghĩa khác: **音楽をがんがん鳴らす** (mở nhạc ầm ầm), **がんがん働く** (làm hùng hục)." },
        { w: "ひりひり", pos: "adv", lv: "N2", m: "rát (da bỏng nắng, đồ cay) (〜する)", ex: "日焼[ひや]けした背中[せなか]が｛ひりひり｝する。", vi: "Lưng bị cháy nắng rát bỏng.", dis: ["ぺこぺこ", "ぐっすり", "ふわふわ"] },
        { w: "ぶるぶる", pos: "adv", lv: "N3", m: "run lẩy bẩy (vì lạnh, sợ)", ex: "寒[さむ]くて、体[からだ]が｛ぶるぶる｝震[ふる]えた。", vi: "Lạnh quá, người tôi run lẩy bẩy.", dis: ["ぐっすり", "にこにこ", "ぴかぴか"], note: "Hay đi với **震[ふる]える**." },
        { w: "がらがら", ctx: "声[こえ]ががらがら", pos: "na", lv: "N3", m: "(giọng) khàn đặc", ex: "カラオケで歌[うた]いすぎて、声[こえ]が｛がらがら｝になった。", vi: "Hát karaoke nhiều quá nên giọng khàn đặc.", dis: ["ぴかぴか", "ふわふわ", "ぎっしり"], note: "がらがら còn nghĩa **vắng tanh** (電車ががらがらだ) – xem nhóm Thời tiết & quang cảnh." }
      ]
    },
    {
      title: "Cách hành động (lặng lẽ, lén, nhanh, chậm, sơ ý)",
      desc: "Phó từ tả **cách làm một hành động**: đứng yên (**じっと**), lén lút (**こっそり**), nhẹ nhàng (**そっと**), nhanh gọn (**さっさと**), lề mề (**ぐずぐず**), tất bật (**ばたばた**), sơ ý (**うっかり**).",
      compare: [
        ["じっと", "đứng/ngồi yên, nhìn chằm chằm, chịu đựng", "じっと見[み]る・じっと待[ま]つ"],
        ["こっそり / そっと", "lén lút (không cho ai biết) / nhẹ nhàng, khẽ khàng (không gây tiếng động)", "こっそり出[で]かける・そっと閉[し]める"],
        ["さっさと ↔ ぐずぐず", "nhanh gọn, mau lên ↔ lề mề, chần chừ", "さっさと帰[かえ]る"],
        ["ばたばた", "tất bật, bận túi bụi; tiếng chân chạy ầm ầm", "準備[じゅんび]でばたばたする"],
        ["うっかり", "sơ ý, lỡ (quên, làm sai)", "うっかり忘[わす]れる"]
      ],
      tips: [
        "**うっかり ≈ 不注意[ふちゅうい]で** – hay ra ở 言い換え; thường đi với **〜てしまう** (うっかり忘れてしまった).",
        "**さっさと** hay dùng trong câu **ra lệnh / thúc giục** (さっさとしなさい!).",
        "**こっそり** nhấn mạnh **giấu người khác**; **そっと** nhấn mạnh **nhẹ nhàng, khẽ**. Cả hai đôi khi thay được cho nhau."
      ],
      items: [
        { w: "じっと", pos: "adv", lv: "N3", m: "đứng/ngồi yên; (nhìn) chằm chằm; nhẫn nại", ex: "写真[しゃしん]を撮[と]るから、少[すこ]しの間[あいだ]｛じっと｝していてね。", vi: "Chụp ảnh đây, đứng yên một chút nhé.", dis: ["ぶらぶら", "ふらふら", "ぺらぺら"], note: "3 cách dùng hay gặp: **じっとしている** (yên), **じっと見る** (nhìn chằm chằm), **じっと我慢する** (cố chịu đựng)." },
        { w: "こっそり", pos: "adv", lv: "N3", m: "lén lút, vụng trộm", syn: "quietly", ex: "授業中[じゅぎょうちゅう]、先生[せんせい]に見[み]つからないように｛こっそり｝お菓子[かし]を食[た]べた。", vi: "Trong giờ học, tôi lén ăn bánh kẹo sao cho thầy không thấy.", dis: ["はっきり", "ぎっしり", "げらげら"], note: "Dấu hiệu: **見つからないように / 誰にも言わずに**." },
        { w: "さっさと", pos: "adv", lv: "N3", m: "nhanh nhanh, mau lẹ, gọn gàng", ex: "文句[もんく]ばかり言[い]っていないで、｛さっさと｝宿題[しゅくだい]をしなさい。", vi: "Đừng có chỉ cằn nhằn nữa, mau làm bài tập đi.", dis: ["のんびり", "ぼんやり", "ぐずぐず"] },
        { w: "うっかり", pos: "adv", lv: "N3", m: "sơ ý, lơ đễnh mà lỡ (〜する)", ex: "｛うっかり｝して、電車[でんしゃ]に傘[かさ]を忘[わす]れてしまった。", vi: "Tôi sơ ý để quên ô trên tàu mất rồi.", dis: ["しっかり", "きちんと", "はっきり"], note: "**うっかり ≈ 不注意で** (言い換え). Trái nghĩa: **しっかり**." },
        { w: "そっと", pos: "adv", lv: "N3", m: "nhẹ nhàng, khẽ khàng; lặng lẽ", syn: "quietly", ex: "赤[あか]ちゃんが寝[ね]ているので、｛そっと｝ドアを閉[し]めた。", vi: "Em bé đang ngủ nên tôi khẽ khàng đóng cửa.", dis: ["がんがん", "ぎっしり", "ぺらぺら"], note: "Cụm: **そっとしておく** = để yên cho (ai đó), đừng làm phiền." },
        { w: "ぐずぐず", pos: "adv", lv: "N3", m: "lề mề, chần chừ, chậm chạp (〜する)", ex: "いつまでも｛ぐずぐず｝していると、遅刻[ちこく]するよ。", vi: "Cứ lề mề mãi thế là muộn học đấy.", dis: ["さっさと", "きちんと", "はきはき"], note: "Trái nghĩa: **さっさと / てきぱき**. Còn nghĩa **sụt sịt mũi** (鼻がぐずぐずする)." },
        { w: "ばたばた", pos: "adv", lv: "N3", m: "tất bật, bận túi bụi; (chạy) huỳnh huỵch (〜する)", ex: "引[ひ]っ越[こ]しの準備[じゅんび]で、今週[こんしゅう]はずっと｛ばたばた｝している。", vi: "Chuẩn bị chuyển nhà nên cả tuần nay tôi bận túi bụi.", dis: ["のんびり", "ぐっすり", "ぴかぴか"], note: "Hay gặp ở nghe hiểu: **ばたばたしていて連絡できなかった** (bận quá nên không liên lạc được)." }
      ]
    },
    {
      title: "Thư thả, lơ mơ & rõ ràng, chắc chắn",
      desc: "Hai cực: **thư thả, không làm gì** (のんびり, ごろごろ, ぶらぶら, ぼんやり) ↔ **rõ ràng, chắc chắn, ngăn nắp** (はっきり, しっかり, きちんと).",
      compare: [
        ["のんびり", "thong thả, thư thái (nghĩa tốt)", "温泉[おんせん]でのんびりする"],
        ["ごろごろ (người)", "nằm ườn, ăn không ngồi rồi ở nhà", "休[やす]みは家[いえ]でごろごろする"],
        ["ぶらぶら", "đi dạo lang thang; ăn không ngồi rồi", "町[まち]をぶらぶら歩[ある]く"],
        ["ぼんやり", "lơ đãng, thẫn thờ; mờ mờ", "ぼんやり外[そと]を見[み]る"],
        ["はっきり", "rõ ràng (nói, nhìn, thái độ)", "はっきり言[い]う"],
        ["しっかり / きちんと", "chắc chắn, vững / đàng hoàng, ngăn nắp (≈ ちゃんと)", "しっかり持[も]つ・きちんと並[なら]べる"]
      ],
      tips: [
        "**ぼんやり** có 2 nghĩa: **lơ đãng** (ぼんやりしていて駅を乗り過ごした) và **mờ, không rõ** (山がぼんやり見える) – trái nghĩa với **はっきり**.",
        "**しっかりした人** = người chín chắn, đáng tin; **しっかり食べる / 寝る** = ăn/ngủ đầy đủ.",
        "**ぶらぶら** + **歩く / 散歩する**; **ごろごろ** + **寝る / している (ở nhà)**."
      ],
      items: [
        { w: "はっきり", pos: "adv", lv: "N3", m: "rõ ràng, minh bạch (〜する)", syn: "clear", ex: "声[こえ]が小[ちい]さくて聞[き]こえないので、もっと｛はっきり｝話[はな]してください。", vi: "Giọng nhỏ quá không nghe được, xin hãy nói rõ hơn.", dis: ["こっそり", "ぼんやり", "ぶつぶつ"], note: "**はっきりしない** = mập mờ, chưa rõ (天気がはっきりしない, 返事がはっきりしない)." },
        { w: "しっかり", pos: "adv", lv: "N3", m: "chắc chắn, chặt; chín chắn; đầy đủ (〜する)", syn: "properly", ex: "地震[じしん]のときは、机[つくえ]の脚[あし]を｛しっかり｝持[も]ってください。", vi: "Khi động đất, hãy giữ chặt chân bàn.", dis: ["ぼんやり", "ふらふら", "のんびり"], note: "**しっかりした人** = người chín chắn, đáng tin cậy." },
        { w: "きちんと", pos: "adv", lv: "N3", m: "ngăn nắp, đàng hoàng, đúng mực (≈ ちゃんと)", syn: "properly", ex: "使[つか]った道具[どうぐ]は、元[もと]の場所[ばしょ]に｛きちんと｝戻[もど]しなさい。", vi: "Đồ dùng xong thì hãy để lại ngay ngắn đúng chỗ cũ.", dis: ["ばらばら", "ぼんやり", "ごろごろ"], note: "**きちんとした服装** = ăn mặc chỉnh tề; **きちんと払う** = trả đầy đủ, đúng hạn." },
        { w: "のんびり", pos: "adv", lv: "N3", m: "thong thả, thư thái (〜する)", syn: "idle", ex: "休[やす]みの日[ひ]は、温泉[おんせん]で｛のんびり｝過[す]ごしたい。", vi: "Ngày nghỉ, tôi muốn thư thả nghỉ ngơi ở suối nước nóng.", dis: ["いらいら", "はらはら", "さっさと"] },
        { w: "ぼんやり", pos: "adv", lv: "N3", m: "lơ đãng, thẫn thờ; mờ mờ (〜する)", ex: "疲[つか]れていたので、何[なに]もしないで窓[まど]の外[そと]を｛ぼんやり｝眺[なが]めていた。", vi: "Vì mệt nên tôi chẳng làm gì, chỉ thẫn thờ nhìn ra ngoài cửa sổ.", dis: ["さっさと", "はっきり", "きちんと"], note: "Nghĩa 2: **mờ mờ, không rõ** (霧で山がぼんやり見える)." },
        { w: "ごろごろ", ctx: "家[いえ]でごろごろ", pos: "adv", lv: "N3", m: "nằm ườn, ăn không ngồi rồi (〜する)", syn: "idle", ex: "休[やす]みの日[ひ]は、一日中[いちにちじゅう]家[いえ]で｛ごろごろ｝している。", vi: "Ngày nghỉ tôi nằm ườn ở nhà cả ngày.", dis: ["さっさと", "はっきり", "ぴったり"], note: "ごろごろ có **3 nghĩa**: nằm ườn ở nhà / sấm **ùng ục** (雷がごろごろ) / lăn **lông lốc** (石がごろごろ転がる)." },
        { w: "ぶらぶら", pos: "adv", lv: "N3", m: "đi dạo lang thang; ăn không ngồi rồi (〜する)", ex: "日曜日[にちようび]は特[とく]に予定[よてい]もなかったので、駅前[えきまえ]を｛ぶらぶら｝歩[ある]いた。", vi: "Chủ nhật không có kế hoạch gì nên tôi đi dạo lang thang quanh ga.", dis: ["ぎっしり", "ぐっすり", "ぴったり"], note: "Bẫy: **ぶらぶら** (đi dạo) ≠ **ふらふら** (loạng choạng). Nghĩa 2: **仕事もしないでぶらぶらしている** (thất nghiệp, ăn không ngồi rồi)." }
      ]
    },
    {
      title: "Trạng thái đồ vật (bề mặt, kích cỡ, hư hỏng)",
      desc: "Tả **bề mặt** (ぴかぴか, つるつる, ざらざら, べたべた, ふわふわ), **mức độ vừa – sát** (ぴったり, ぎりぎり, ぎっしり) và **lộn xộn, hư hỏng** (ばらばら, ぼろぼろ, ぐちゃぐちゃ). Thường dùng **〜だ / 〜の + N / 〜になる / 〜している**.",
      compare: [
        ["ぴかぴか / つるつる", "sáng bóng loáng / trơn, nhẵn (dễ trượt)", "床[ゆか]がぴかぴか・道[みち]がつるつる"],
        ["ざらざら ↔ つるつる", "ráp, sạn ↔ trơn nhẵn", "砂[すな]で床[ゆか]がざらざら"],
        ["べたべた / ふわふわ", "dính nhớp nháp / mềm xốp, bồng bềnh", "手[て]がべたべた・ふわふわのパン"],
        ["ぴったり / ぎりぎり", "vừa khít, vừa đúng / sát nút, suýt soát", "ぎりぎり間[ま]に合[あ]う"],
        ["ぎっしり ↔ がらがら", "chật ních, kín đặc ↔ trống trơn, vắng tanh", "予定[よてい]がぎっしり"],
        ["ばらばら / ぼろぼろ / ぐちゃぐちゃ", "rời rạc, mỗi người một kiểu / rách nát, tả tơi / lộn xộn, nát bét", "ぼろぼろの靴[くつ]"]
      ],
      tips: [
        "**ぴったり** có 3 nghĩa: **vừa khít** (サイズがぴったり), **đúng chính xác** (9時ぴったり), **rất hợp** (この仕事は彼にぴったりだ).",
        "**ぎりぎり** = sát giới hạn: **ぎりぎり間に合う**, **締[し]め切[き]りぎりぎり**, **ぎりぎりの生活** (sống chật vật).",
        "**ばらばら** dùng cho người (意見がばらばら = mỗi người một ý) lẫn đồ vật (vỡ tan tành)."
      ],
      items: [
        { w: "ぴったり", pos: "adv", lv: "N3", m: "vừa khít; đúng chính xác; rất hợp", ex: "このくつは私[わたし]の足[あし]に｛ぴったり｝だ。", vi: "Đôi giày này vừa khít chân tôi.", dis: ["ばらばら", "ぼろぼろ", "がらがら"], note: "Còn: **9時ぴったりに始まる** (đúng 9 giờ), **あなたにぴったりの仕事** (công việc rất hợp với bạn)." },
        { w: "ぎりぎり", pos: "na", lv: "N3", m: "sát nút, suýt soát, sát giới hạn", ex: "寝坊[ねぼう]したが、駅[えき]まで走[はし]って｛ぎりぎり｝間[ま]に合[あ]った。", vi: "Tôi ngủ quên nhưng chạy ra ga nên vừa kịp sát nút.", dis: ["ばらばら", "ぴかぴか", "ぐっすり"], note: "Dạng: **ぎりぎり(で)間に合う**, **締め切りぎりぎりに出す**." },
        { w: "ぴかぴか", pos: "na", lv: "N3", m: "sáng bóng, sáng loáng; mới tinh", ex: "床[ゆか]をよく磨[みが]いたら、｛ぴかぴか｝になった。", vi: "Lau chùi kỹ xong, sàn nhà sáng bóng.", dis: ["ざらざら", "ぼろぼろ", "べたべた"], note: "**ぴかぴかの一年生** = học sinh lớp 1 mới tinh. Còn tả **lấp lánh** (星がぴかぴか光る)." },
        { w: "ばらばら", pos: "na", lv: "N3", m: "rời rạc, mỗi người một kiểu; vỡ tan", ex: "家族[かぞく]はみんな忙[いそが]しくて、夕食[ゆうしょく]の時間[じかん]が｛ばらばら｝だ。", vi: "Cả nhà ai cũng bận nên giờ ăn tối mỗi người một giờ.", dis: ["ぴかぴか", "ふわふわ", "つるつる"], note: "**意見がばらばら** = mỗi người một ý; **ばらばらに壊れる** = vỡ tan tành." },
        { w: "ぎっしり", pos: "adv", lv: "N3", m: "chật ních, kín đặc, chen chúc", ex: "箱[はこ]の中[なか]に、本[ほん]が｛ぎっしり｝詰[つ]まっている。", vi: "Trong hộp sách được xếp chật kín.", dis: ["がらがら", "ばらばら", "ふわふわ"], note: "Hay đi với **詰まる / 詰める**. **予定がぎっしりだ** = lịch kín mít." },
        { w: "ぼろぼろ", pos: "na", lv: "N3", m: "rách nát, tả tơi, sờn cũ; kiệt quệ", ex: "何年[なんねん]も履[は]いたので、このくつはもう｛ぼろぼろ｝だ。", vi: "Đi mấy năm rồi nên đôi giày này rách tả tơi.", dis: ["ぴかぴか", "ふわふわ", "ぎっしり"], note: "Dạng **ぼろぼろの + N** (ぼろぼろの服). Cũng dùng cho người: **心も体もぼろぼろだ** (kiệt quệ)." },
        { w: "つるつる", pos: "adv", lv: "N3", m: "trơn, nhẵn bóng (dễ trượt)", ex: "雪[ゆき]が凍[こお]って、道[みち]が｛つるつる｝滑[すべ]るので気[き]をつけてください。", vi: "Tuyết đóng băng làm đường trơn trượt, xin hãy cẩn thận.", dis: ["ざらざら", "ふわふわ", "ぎっしり"], note: "Còn: **肌がつるつる** (da mịn), **頭がつるつる** (đầu hói bóng)." },
        { w: "ざらざら", pos: "adv", lv: "N2", m: "ráp, sạn, lạo xạo (〜する)", ex: "砂[すな]が入[はい]って、床[ゆか]が｛ざらざら｝している。", vi: "Cát lọt vào nên sàn nhà lạo xạo sạn.", dis: ["つるつる", "ぴかぴか", "ふわふわ"] },
        { w: "べたべた", pos: "adv", lv: "N3", m: "dính nhớp nháp; bám dính lấy (〜する)", ex: "ジュースをこぼして、テーブルが｛べたべた｝になった。", vi: "Làm đổ nước ngọt nên bàn dính nhớp nháp.", dis: ["ぴかぴか", "ふわふわ", "からから"], note: "Nghĩa 2: **人前でべたべたする** (cặp đôi quấn quýt, dính lấy nhau nơi đông người)." },
        { w: "ふわふわ", pos: "adv", lv: "N3", m: "mềm xốp, bông xốp; bồng bềnh", ex: "焼[や]きたてのパンは｛ふわふわ｝で、とてもおいしい。", vi: "Bánh mì mới nướng mềm xốp, rất ngon.", dis: ["ざらざら", "べたべた", "ぼろぼろ"], note: "Còn: **雲がふわふわ浮かぶ** (mây bồng bềnh), **ふわふわの布団** (chăn êm xốp)." },
        { w: "ぐちゃぐちゃ", pos: "na", lv: "N2", m: "lộn xộn bừa bãi; nát bét (≈ めちゃくちゃ)", ex: "子供[こども]たちが遊[あそ]んだ後[あと]、部屋[へや]が｛ぐちゃぐちゃ｝になっていた。", vi: "Sau khi lũ trẻ chơi xong, căn phòng bừa bãi lộn xộn.", dis: ["ぴかぴか", "ぴったり", "ふわふわ"], note: "Còn: **ケーキがぐちゃぐちゃになった** (bánh nát bét)." }
      ]
    },
    {
      title: "Thời tiết, âm thanh & quang cảnh",
      desc: "Mưa có **3 mức**: **ざあざあ** (như trút) > **しとしと** (rả rích, êm) > **ぽつぽつ** (lác đác, mới bắt đầu). Thêm **ごろごろ** (sấm), **ぽかぽか** (ấm áp), **びしょびしょ** (ướt sũng), **がらがら** (vắng tanh).",
      compare: [
        ["ざあざあ", "mưa như trút nước", "雨[あめ]がざあざあ降[ふ]る"],
        ["しとしと", "mưa rả rích, nhẹ và đều (mùa mưa)", "梅雨[つゆ]の雨[あめ]がしとしと降[ふ]る"],
        ["ぽつぽつ", "lác đác từng hạt (vừa bắt đầu mưa); lưa thưa", "雨[あめ]がぽつぽつ降[ふ]り出[だ]す"],
        ["ごろごろ", "sấm ùng ục; lăn lông lốc; nằm ườn", "雷[かみなり]がごろごろ鳴[な]る"],
        ["がらがら", "vắng tanh (tàu, quán); giọng khàn", "電車[でんしゃ]ががらがらだ"],
        ["ぽかぽか / びしょびしょ", "ấm áp dễ chịu (nắng xuân) / ướt sũng", "服[ふく]がびしょびしょだ"]
      ],
      tips: [
        "Thấy **静かな雨 / 梅雨** → **しとしと**; thấy **降り出した** (mới bắt đầu) → **ぽつぽつ**; thấy **激しく / 傘も役に立たない** → **ざあざあ**.",
        "**がらがら ≈ すいている** (vắng) ↔ **混[こ]んでいる / ぎっしり**. Ở nghe hiểu hay gặp: 店ががらがらだ.",
        "**ぽつぽつ** còn dùng cho người/vật xuất hiện **lác đác** (客がぽつぽつ来始めた)."
      ],
      items: [
        { w: "ざあざあ", pos: "adv", lv: "N3", m: "(mưa) như trút nước, ào ào", ex: "バケツをひっくり返[かえ]したように、雨[あめ]が｛ざあざあ｝降[ふ]っている。", vi: "Mưa như trút nước, cứ như ai lật úp cái xô.", dis: ["しとしと", "ぽつぽつ", "からから"] },
        { w: "がらがら", ctx: "電車[でんしゃ]ががらがら", pos: "na", lv: "N3", m: "vắng tanh, trống trơn", ex: "平日[へいじつ]の昼間[ひるま]の電車[でんしゃ]は｛がらがら｝で、どこにでも座[すわ]れた。", vi: "Tàu buổi trưa ngày thường vắng tanh, ngồi chỗ nào cũng được.", dis: ["ぎっしり", "ぴかぴか", "ふわふわ"], note: "**がらがら ≈ すいている**. Nghĩa khác: **giọng khàn** (声ががらがら), tiếng **súc họng** (がらがらうがい), tiếng **cửa kéo lạch cạch**." },
        { w: "ごろごろ", ctx: "雷[かみなり]がごろごろ", pos: "adv", lv: "N3", m: "(sấm) ùng ục, ầm ì", ex: "遠[とお]くで雷[かみなり]が｛ごろごろ｝鳴[な]っている。", vi: "Đằng xa sấm đang rền ùng ục.", dis: ["しとしと", "ふわふわ", "ぽかぽか"], note: "Bụng sôi cũng nói **お腹がごろごろする**." },
        { w: "しとしと", pos: "adv", lv: "N2", m: "(mưa) rả rích, lâm thâm", ex: "梅雨[つゆ]に入[はい]って、毎日[まいにち]静[しず]かな雨[あめ]が｛しとしと｝降[ふ]り続[つづ]いている。", vi: "Vào mùa mưa, ngày nào cũng mưa lâm thâm rả rích.", dis: ["ざあざあ", "がらがら", "ぴかぴか"] },
        { w: "ぽつぽつ", pos: "adv", lv: "N3", m: "lác đác từng hạt; lưa thưa, lác đác", ex: "空[そら]が暗[くら]くなって、雨[あめ]が｛ぽつぽつ｝降[ふ]り出[だ]した。", vi: "Trời tối sầm lại, mưa bắt đầu rơi lác đác từng hạt.", dis: ["ぴかぴか", "ぎっしり", "からから"], note: "Nghĩa 2: **lác đác** (客がぽつぽつ来る). Còn chỉ **nốt mụn lấm tấm**." },
        { w: "びしょびしょ", pos: "na", lv: "N3", m: "ướt sũng, ướt như chuột lột", ex: "傘[かさ]を持[も]っていなかったので、服[ふく]が｛びしょびしょ｝になった。", vi: "Không mang ô nên quần áo ướt sũng.", dis: ["からから", "ぴかぴか", "ふわふわ"], note: "≈ **びしょぬれ** (ướt sũng)." },
        { w: "ぽかぽか", pos: "adv", lv: "N3", m: "ấm áp dễ chịu (nắng xuân, cơ thể) (〜する)", ex: "今日[きょう]は｛ぽかぽか｝と暖[あたた]かくて、散歩[さんぽ]にちょうどいい。", vi: "Hôm nay trời ấm áp dễ chịu, thật hợp để đi dạo.", dis: ["ざあざあ", "がらがら", "ひりひり"], note: "Cũng dùng cho người: **お風呂に入って体がぽかぽかする**." },
        { w: "ごろごろ", ctx: "石[いし]がごろごろ", pos: "adv", lv: "N3", m: "lăn lông lốc; (vật to) nằm ngổn ngang", ex: "山[やま]の上[うえ]から大[おお]きな石[いし]が｛ごろごろ｝転[ころ]がってきた。", vi: "Những hòn đá to từ trên núi lăn lông lốc xuống.", dis: ["しとしと", "ぽかぽか", "ふわふわ"] }
      ]
    },
    {
      title: "Cười, khóc & cách nói",
      desc: "Cười: **にこにこ** (tươi, thiện cảm) / **にやにや** (cười nhếch, cười một mình – khó chịu) / **くすくす** (khúc khích, nhỏ) / **げらげら** (cười ha hả, to). Khóc: **しくしく** (thút thít) ↔ **わあわあ** (oà to). Nói: **ぺらぺら** (lưu loát), **ぶつぶつ** (lẩm bẩm, càu nhàu), **はきはき** (rành mạch).",
      compare: [
        ["にこにこ ↔ にやにや", "mỉm cười tươi, thiện cảm ↔ cười nhếch mép, cười một mình (gây khó chịu)", "いつもにこにこしている"],
        ["くすくす ↔ げらげら", "cười khúc khích nhỏ ↔ cười ha hả to", "げらげら笑[わら]う"],
        ["しくしく ↔ わあわあ", "khóc thút thít ↔ khóc oà, khóc to", "しくしく泣[な]く"],
        ["ぺらぺら", "nói lưu loát (ngoại ngữ); nói luyên thuyên", "英語[えいご]がぺらぺらだ"],
        ["ぶつぶつ", "lẩm bẩm, càu nhàu (bất mãn)", "文句[もんく]をぶつぶつ言[い]う"],
        ["はきはき", "(nói, trả lời) rành mạch, dứt khoát", "はきはき答[こた]える"]
      ],
      tips: [
        "Nhìn **từ nối phía sau**: 笑う → にこにこ/にやにや/くすくす/げらげら; 泣く → しくしく/わあわあ; 言う → ぶつぶつ/ぺらぺら.",
        "Có **大きな声で** → げらげら / わあわあ; có **小さな声で / 声を出さずに** → くすくす / しくしく.",
        "**ぺらぺら** còn nghĩa xấu: **秘密をぺらぺら話す** (bô bô kể bí mật) và **mỏng dính** (ぺらぺらの紙)."
      ],
      items: [
        { w: "にこにこ", pos: "adv", lv: "N3", m: "tươi cười, mỉm cười (〜する / 〜と笑う)", ex: "彼女[かのじょ]はいつも｛にこにこ｝していて、感[かん]じがいい。", vi: "Cô ấy lúc nào cũng tươi cười, tạo cảm giác dễ chịu.", dis: ["にやにや", "いらいら", "ぶつぶつ"] },
        { w: "ぺらぺら", pos: "na", lv: "N3", m: "(ngoại ngữ) lưu loát; nói luyên thuyên", ex: "彼[かれ]は三年[さんねん]アメリカに住[す]んでいたので、英語[えいご]が｛ぺらぺら｝だ。", vi: "Anh ấy từng sống ở Mỹ 3 năm nên tiếng Anh rất lưu loát.", dis: ["ぶつぶつ", "くすくす", "ぴかぴか"], note: "Nghĩa xấu: **秘密をぺらぺら話す** (bô bô nói bí mật). **ぺらぺらの紙** = giấy mỏng dính." },
        { w: "ぶつぶつ", pos: "adv", lv: "N3", m: "lẩm bẩm, càu nhàu", ex: "兄[あに]は何[なに]か不満[ふまん]があるらしく、一人[ひとり]で｛ぶつぶつ｝言[い]っている。", vi: "Anh tôi hình như có gì bất mãn, cứ lẩm bẩm một mình.", dis: ["にこにこ", "くすくす", "ぐっすり"], note: "**文句をぶつぶつ言う** = càu nhàu phàn nàn. Còn nghĩa **nổi mẩn lấm tấm** (顔にぶつぶつができた)." },
        { w: "げらげら", pos: "adv", lv: "N3", m: "cười ha hả, cười sằng sặc", ex: "テレビのお笑[わら]い番組[ばんぐみ]を見[み]て、父[ちち]は大[おお]きな声[こえ]で｛げらげら｝笑[わら]った。", vi: "Xem chương trình hài trên TV, bố tôi cười ha hả thật to.", dis: ["くすくす", "しくしく", "ぶつぶつ"] },
        { w: "くすくす", pos: "adv", lv: "N3", m: "cười khúc khích (nhỏ, cố nén)", ex: "授業中[じゅぎょうちゅう]、後[うし]ろの席[せき]の学生[がくせい]たちが小[ちい]さな声[こえ]で｛くすくす｝笑[わら]っていた。", vi: "Trong giờ học, mấy bạn ngồi bàn sau cười khúc khích nho nhỏ.", dis: ["げらげら", "わあわあ", "ぶつぶつ"] },
        { w: "にやにや", pos: "adv", lv: "N3", m: "cười nhếch mép, cười tủm tỉm một mình (gây khó chịu)", ex: "一人[ひとり]で携帯[けいたい]を見[み]ながら｛にやにや｝していて、気持[きも]ち悪[わる]いよ。", vi: "Cứ vừa nhìn điện thoại vừa cười tủm tỉm một mình, trông ghê quá đấy.", dis: ["ぺこぺこ", "ぐったり", "ぴかぴか"], note: "Sắc thái **tiêu cực** (có ý đồ, đáng ngờ). Khen ai cười tươi thì dùng **にこにこ**." },
        { w: "しくしく", pos: "adv", lv: "N3", m: "khóc thút thít, sụt sùi", ex: "迷子[まいご]になった女[おんな]の子[こ]が、一人[ひとり]で｛しくしく｝泣[な]いていた。", vi: "Bé gái bị lạc đang khóc thút thít một mình.", dis: ["げらげら", "ぺらぺら", "にやにや"], note: "Còn: **お腹がしくしく痛む** (đau âm ỉ)." },
        { w: "わあわあ", pos: "adv", lv: "N3", m: "khóc oà, khóc ầm; ồn ào ầm ĩ", ex: "転[ころ]んだ子供[こども]が、大[おお]きな声[こえ]で｛わあわあ｝泣[な]いている。", vi: "Đứa bé bị ngã đang khóc oà lên thật to.", dis: ["しくしく", "くすくす", "ぺらぺら"], note: "Cũng nói **わんわん泣く**. Nghĩa 2: **わあわあ騒ぐ** (làm ầm ĩ)." },
        { w: "はきはき", pos: "adv", lv: "N3", m: "(nói, trả lời) rành mạch, dứt khoát (〜する)", syn: "clear", ex: "彼[かれ]は面接[めんせつ]で｛はきはき｝答[こた]えて、いい印象[いんしょう]を与[あた]えた。", vi: "Anh ấy trả lời rành mạch trong buổi phỏng vấn nên gây ấn tượng tốt.", dis: ["ぶつぶつ", "にやにや", "ぼんやり"], note: "Hay dùng để **khen** trẻ em, ứng viên: はきはきした子 (đứa trẻ ăn nói lanh lợi)." }
      ]
    }
  ],
  tips: [
    { h: "Cách làm câu từ tượng thanh/hình trong đề", li: [
      "**Bước 1 – tìm từ đi kèm**: お腹 → ぺこぺこ; のど → からから; 眠る → ぐっすり; 間に合う → ぎりぎり; 詰まる → ぎっしり; 笑う/泣く → nhóm cười/khóc.",
      "**Bước 2 – xem tốt hay xấu**: nhẹ nhõm (ほっと) ↔ thất vọng (がっかり); cười tươi (にこにこ) ↔ cười đáng ngờ (にやにや).",
      "**Bước 3 – xem mức độ**: 大きな声で → げらげら/わあわあ; 静かな雨 → しとしと; 降り出した → ぽつぽつ.",
      "**言い換え** hay ra: ほっとする = 安心する; びっくりする = 驚く; がっかりする = 残念に思う; うっかり = 不注意で; くたくた/ぐったり = とても疲れた; がらがら = すいている; ぎりぎり = 時間がほとんどない."
    ] },
    { h: "Cặp hay bị đánh tráo", li: [
      "**ふらふら (loạng choạng) ↔ ぶらぶら (đi dạo lang thang)** – chỉ khác 1 dấu nhưng nghĩa khác hẳn.",
      "**からから (khô khốc) ↔ がらがら (vắng; khàn giọng)**; **ぴかぴか (bóng loáng) ↔ ぴったり (vừa khít)**.",
      "**こっそり (lén) ↔ そっと (khẽ)**; **わくわく (háo hức) ↔ はらはら (lo thót tim)** ↔ **どきどき (tim đập)**.",
      "Từ nhiều nghĩa: **ごろごろ** (nằm ườn / sấm / lăn), **がらがら** (vắng / khàn), **ぺらぺら** (lưu loát / luyên thuyên / mỏng), **ぺこぺこ** (đói / cúi đầu)."
    ] },
    { h: "Mẹo nhớ", li: [
      "Âm **đục (゛)** thường **mạnh, to, nặng, tiêu cực** hơn âm trong: **ころころ** (lăn nhẹ) → **ごろごろ** (lăn ầm); **さらさら** (khô ráo dễ chịu) → **ざらざら** (ráp, sạn); **からから** → **がらがら**.",
      "Học kèm **dạng dùng**: 〜する (どきどき・いらいら・ほっと), 〜だ/〜になる (ぺこぺこ・ぼろぼろ・びしょびしょ), 〜と + động từ (にこにこ笑う・ぐっすり眠る).",
      "Luyện nghe: từ tượng thanh/hình ở bài nghe thường là **gợi ý về tình trạng** của nhân vật (頭ががんがんする → bị đau đầu → chọn đáp án đi khám / nghỉ)."
    ] }
  ]
};
