// Quán ngữ (慣用句) với bộ phận cơ thể & 気 – N3
// (Các quán ngữ chỉ tính cách như 気が短い・気が強い・気が利く… nằm ở tinhcach.js)
window.N3_TOPIC = {
  key: "kanyouku",
  short: "Quán ngữ",
  title: "慣用句 Quán ngữ thường gặp",
  kind: "vocab",
  intro: "Quán ngữ (慣用句) là cụm từ cố định có **nghĩa bóng**, phần lớn đi với **bộ phận cơ thể** (手・目・口・耳・頭・顔…) và **気**. Đề N3 hay hỏi ở **文脈規定** (chọn đúng bộ phận cơ thể / động từ), **言い換え類義** (顔が広い ≈ 知り合いが多い) và xuất hiện nhiều trong đọc hiểu, nghe hiểu. Học theo **cả cụm kèm trợ từ** (〜が気になる / 〜を気にする / 〜に目を通す) và nhớ một câu nói thường (≈) cho mỗi cụm.",
  groups: [
    {
      title: "Quán ngữ với 気[き] (cảm giác, chú ý)",
      desc: "Nhóm hay ra nhất. Phân biệt bằng **trợ từ**: **〜が気になる** (tự nảy sinh) / **〜を気にする** (chủ động bận tâm) / **〜に気がつく** (nhận ra) / **〜が気に入る** (ưng ý). Các cụm 気が + tính từ chỉ tính cách (気が短い, 気が強い…) xem ở chủ đề Tính cách.",
      compare: [
        ["〜が気[き]になる", "bận tâm, lo, tò mò (tự nhiên thấy)", "結果[けっか]が気[き]になる"],
        ["〜を気[き]にする", "để ý, bận tâm (chủ động)", "人[ひと]の目[め]を気[き]にする"],
        ["〜ような気[き]がする", "có cảm giác là…", "≈ 〜と感[かん]じる"],
        ["〜に気[き]がつく", "nhận ra (= 気づく)", "≠ 気[き]をつける (cẩn thận)"],
        ["〜が気[き]に入[い]る", "ưng, thích", "≈ 好[す]きになる"],
        ["気[き]が済[す]む / 気[き]が進[す]まない", "thấy thỏa / không muốn làm", "≈ 満足[まんぞく]する / やりたくない"]
      ],
      tips: [
        "**気がつく** (nhận ra) và **気をつける** (cẩn thận) chỉ khác が/を và つく/つける – bẫy kinh điển. Thấy **〜ことに / 〜に** → 気がつく; thấy **〜ように** → 気をつける.",
        "**気が済む** gần như luôn dùng ở dạng **〜ないと気が済まない** (không làm thì không yên).",
        "**気が進まない** luôn ở dạng phủ định, ≈ **気が乗らない** (không có hứng)."
      ],
      items: [
        { w: "気[き]になる", pos: "exp", lv: "N3", m: "bận tâm, cứ nghĩ mãi, lo lắng; thấy tò mò (cảm giác tự nảy sinh)", ex: "面接[めんせつ]の結果[けっか]が｛気[き]になって｝、なかなか眠[ねむ]れない。", vi: "Cứ thấp thỏm về kết quả phỏng vấn nên mãi không ngủ được.", dis: ["気にする", "気が済む", "気が利く"], note: "= 心配だ・知りたい. Trợ từ: **〜が気になる** (khác **〜を気にする**)." },
        { w: "気[き]にする", pos: "exp", lv: "N3", m: "để ý, bận tâm, lo nghĩ (chủ động)", ex: "小[ちい]さな失敗[しっぱい]なんか｛気[き]にし｝ないで、次[つぎ]は頑張[がんば]ろう。", vi: "Đừng bận tâm mấy lỗi nhỏ đó, lần sau cố gắng nhé.", dis: ["手にする", "気が済む", "気を失う"], note: "= 心配する. Hay gặp: **気にしないで** (đừng bận tâm), **人の目を気にする** (để ý ánh mắt người khác)." },
        { w: "気[き]がする", pos: "exp", lv: "N3", m: "có cảm giác (là), thấy như", ex: "誰[だれ]かに見[み]られているような｛気[き]がする｝。", vi: "Tôi có cảm giác như có ai đó đang nhìn mình.", dis: ["気にする", "気を使う", "気が済む"], note: "= 〜と感じる. Mẫu: **〜ような気がする / 〜気がする**." },
        { w: "気[き]をつける", pos: "exp", lv: "N4", m: "cẩn thận, chú ý", ex: "道[みち]が凍[こお]っているから、滑[すべ]らないように｛気[き]をつけて｝ね。", vi: "Đường đóng băng rồi, cẩn thận kẻo trượt nhé.", dis: ["気になる", "気がする", "気が済む"], note: "= 注意する. Mẫu: **〜ように気をつける**, **〜に気をつける** (車に気をつけて)." },
        { w: "気[き]に入[い]る", pos: "exp", lv: "N4", m: "ưng ý, thích", ex: "このかばんはデザインが｛気[き]に入[い]った｝ので、少[すこ]し高[たか]かったが買[か]った。", vi: "Tôi ưng thiết kế của cái túi này nên dù hơi đắt vẫn mua.", dis: ["気がつく", "気を使う", "気が済む"], note: "= 好きになる・満足する. **お気に入り** = món đồ yêu thích." },
        { w: "気[き]がつく", pos: "exp", lv: "N4", m: "nhận ra, để ý thấy", ex: "家[いえ]を出[で]てから、財布[さいふ]を忘[わす]れたことに｛気[き]がついた｝。", vi: "Ra khỏi nhà rồi tôi mới nhận ra là quên ví.", dis: ["気にする", "気に入る", "気をつける"], note: "= 気づく. Mẫu: **〜に気がつく** (còn nghĩa: tỉnh lại sau khi ngất)." },
        { w: "気[き]を使[つか]う", pos: "exp", lv: "N3", m: "để tâm lo cho người khác, ý tứ, giữ ý", ex: "彼女[かのじょ]はいつも周[まわ]りの人[ひと]に｛気[き]を使[つか]って｝いて、疲[つか]れないのかと思[おも]う。", vi: "Cô ấy lúc nào cũng giữ ý, lo cho người xung quanh, tôi tự hỏi cô ấy không mệt sao.", dis: ["気に入る", "気がする", "気が済む"], note: "Kanji chuẩn: **気を遣う** ≈ 気を配る. Khác **気が利く** (tinh ý – tính cách)." },
        { w: "気[き]が済[す]む", pos: "exp", lv: "N3", m: "thấy thỏa mãn, yên lòng (sau khi làm xong)", ex: "彼[かれ]は自分[じぶん]で確認[かくにん]しないと｛気[き]が済[す]まない｝性格[せいかく]だ。", vi: "Anh ấy là người không tự mình kiểm tra thì không yên tâm.", dis: ["手が済む", "気を失う", "気が利く"], note: "= 満足する. Gần như luôn ở mẫu **〜ないと気が済まない**." },
        { w: "気[き]が進[す]まない", pos: "exp", lv: "N3", m: "không muốn làm, không có hứng", ex: "雨[あめ]の日[ひ]に出[で]かけるのは、どうも｛気[き]が進[す]まない｝。", vi: "Ra ngoài vào ngày mưa thì tôi chẳng muốn chút nào.", dis: ["気が済まない", "気が利かない", "手が進まない"], note: "= やりたくない ≈ 気が乗らない." },
        { w: "気[き]を失[うしな]う", pos: "exp", lv: "N3", m: "ngất, bất tỉnh (nghĩa đen: mất ý thức)", ex: "暑[あつ]さのせいで、彼[かれ]は駅[えき]のホームで｛気[き]を失[うしな]って｝倒[たお]れた。", vi: "Vì nóng quá, anh ấy ngất xỉu ngã ở sân ga.", dis: ["気を使う", "気をつける", "気にする"], note: "= 意識がなくなる. Ngược lại: 気がつく (tỉnh lại)." }
      ]
    },
    {
      title: "Quán ngữ với 手[て] (công sức, sự giúp đỡ)",
      desc: "**手** trong quán ngữ thường là **sức lao động / người làm**. Cặp hay ra: **手が空く** (rảnh tay) ↔ **手が離せない** (bận, không dứt ra được).",
      compare: [
        ["手[て]が離[はな]せない", "bận tay, không dứt ra được", "↔ 手[て]が空[あ]く (rảnh tay)"],
        ["手[て]が足[た]りない", "thiếu người làm", "= 人手[ひとで]が足[た]りない"],
        ["手[て]を貸[か]す", "giúp một tay", "= 手伝[てつだ]う"],
        ["手[て]に入[い]れる", "có được, kiếm được", "自動詞[じどうし]: 手[て]に入[い]る"],
        ["手間[てま]がかかる", "tốn công", "≈ 手[て]がかかる"],
        ["手[て]を抜[ぬ]く", "làm ẩu, làm qua loa", "≈ いい加減[かげん]にする"]
      ],
      tips: [
        "**手が離せない** ≠ **目が離せない**: 手 = đang bận làm việc; 目 = phải trông chừng liên tục.",
        "**手に入れる** (tha động từ, を) / **手に入る** (tự động từ, が): チケットを手に入れる – チケットが手に入る.",
        "**手を抜く** mang nghĩa xấu (làm cẩu thả); đừng nhầm với **手を貸す** (giúp)."
      ],
      items: [
        { w: "手[て]が離[はな]せない", pos: "exp", lv: "N3", m: "đang bận tay, không dứt ra được", pair: "手[て]が空[あ]く", ex: "今[いま]料理[りょうり]をしていて｛手[て]が離[はな]せない｝から、電話[でんわ]に出[で]てくれる？", vi: "Tôi đang nấu ăn, không dứt tay ra được, nghe điện thoại giúp tôi nhé?", dis: ["足が離せない", "口が離せない", "耳が離せない"], note: "= 忙しくて他のことができない." },
        { w: "手[て]が空[あ]く", pos: "exp", lv: "N3", m: "rảnh tay, xong việc đang làm", pair: "手[て]が離[はな]せない", ex: "｛手[て]が空[あ]いたら｝、ちょっとこの資料[しりょう]のコピーを手伝[てつだ]ってくれない？", vi: "Khi nào rảnh tay thì giúp tôi photo tài liệu này một chút được không?", dis: ["目が空く", "口が空く", "足が空く"], note: "= 暇になる. Danh từ: **手が空いている人** (người đang rảnh)." },
        { w: "手[て]が足[た]りない", pos: "exp", lv: "N3", m: "thiếu người làm, thiếu nhân lực", ex: "年末[ねんまつ]は店[みせ]が忙[いそが]しくて｛手[て]が足[た]りない｝ので、アルバイトを募集[ぼしゅう]している。", vi: "Cuối năm cửa hàng bận, thiếu người làm nên đang tuyển nhân viên làm thêm.", dis: ["手が空く", "手を抜く", "口が足りない"], note: "= 人手が足りない (người làm việc quá ít)." },
        { w: "手[て]を貸[か]す", pos: "exp", lv: "N3", m: "giúp một tay (nghĩa đen: cho mượn tay)", ex: "重[おも]い荷物[にもつ]を運[はこ]ぶので、ちょっと｛手[て]を貸[か]して｝くれませんか。", vi: "Tôi phải chuyển đồ nặng, anh giúp tôi một tay được không?", dis: ["手を抜く", "耳を貸す", "口を貸す"], note: "= 手伝う. Người nhờ: **手を借りる**." },
        { w: "手[て]に入[い]れる", pos: "exp", lv: "N3", m: "có được, kiếm được, giành được", ex: "人気[にんき]のコンサートのチケットを、やっと｛手[て]に入[い]れた｝。", vi: "Cuối cùng tôi cũng kiếm được vé buổi hòa nhạc đang hot.", dis: ["手を入れる", "目に入れる", "手を貸す"], note: "= 自分のものにする・入手する. Tự động từ: **〜が手に入る**." },
        { w: "手間[てま]がかかる", pos: "exp", lv: "N3", m: "tốn công, mất nhiều công sức và thời gian", ex: "手作[てづく]りのケーキは｛手間[てま]がかかる｝が、家族[かぞく]が喜[よろこ]ぶので毎年[まいとし]作[つく]っている。", vi: "Bánh tự làm thì tốn công, nhưng cả nhà vui nên năm nào tôi cũng làm.", dis: ["手が空く", "手間が省ける", "手を貸す"], note: "= 時間や労力が必要だ ≈ 手がかかる (cũng dùng cho trẻ: 手がかかる子). Ngược lại: **手間が省ける**." },
        { w: "手[て]を抜[ぬ]く", pos: "exp", lv: "N3", m: "làm ẩu, làm qua loa, bớt công", ex: "彼[かれ]はいつも掃除[そうじ]の｛手[て]を抜[ぬ]く｝ので、部屋[へや]の隅[すみ]にほこりが残[のこ]っている。", vi: "Cậu ấy lúc nào cũng dọn dẹp qua loa nên góc phòng vẫn còn bụi.", dis: ["手を貸す", "手に入れる", "手が空く"], note: "= いい加減にする・サボる. Danh từ: **手抜き** (手抜き工事)." }
      ]
    },
    {
      title: "Quán ngữ với 目[め] (nhìn, chú ý)",
      desc: "**目** gắn với việc nhìn, đọc, trông chừng. Hay ra: **目を通す** (đọc lướt), **目にする** (bắt gặp), **目が回る** (bận tối mắt), **〜に目がない** (rất mê).",
      compare: [
        ["〜に目[め]を通[とお]す", "đọc qua, xem lướt", "= ざっと読[よ]む"],
        ["目[め]が覚[さ]める", "tỉnh giấc", "他動詞[たどうし]: 目[め]を覚[さ]ます"],
        ["目[め]が回[まわ]る", "bận tối mắt; chóng mặt", "目[め]が回[まわ]るほど忙[いそが]しい"],
        ["目[め]にする", "nhìn thấy, bắt gặp", "↔ 耳[みみ]にする (nghe thấy)"],
        ["目[め]が離[はな]せない", "phải trông chừng liên tục", "≠ 手[て]が離[はな]せない"],
        ["〜に目[め]がない", "cực kỳ mê, thích", "甘[あま]いものに目[め]がない"]
      ],
      tips: [
        "**目を通す** đi với trợ từ **に**: 書類に目を通す (không phải を).",
        "**〜に目がない** nghe như \"không có mắt\" nhưng nghĩa là **rất thích** – bẫy hay gặp ở 言い換え (≈ 大好きだ).",
        "**ひどい目に遭う** (gặp chuyện khổ) – chữ 遭う (gặp tai nạn), không phải 会う."
      ],
      items: [
        { w: "目[め]を通[とお]す", pos: "exp", lv: "N3", m: "đọc qua, xem lướt", ex: "会議[かいぎ]の前[まえ]に、この資料[しりょう]に｛目[め]を通[とお]して｝おいてください。", vi: "Trước cuộc họp, hãy đọc qua tài liệu này nhé.", dis: ["目にする", "目を離す", "耳を通す"], note: "= ざっと読む. Mẫu: **〜に目を通す**." },
        { w: "目[め]が覚[さ]める", pos: "exp", lv: "N4", m: "tỉnh giấc, thức dậy", ex: "今朝[けさ]は大[おお]きな地震[じしん]で五時[ごじ]に｛目[め]が覚[さ]めた｝。", vi: "Sáng nay tôi bị trận động đất lớn đánh thức lúc 5 giờ.", dis: ["目を通す", "耳が覚める", "目立つ"], note: "= 起きる (tỉnh giấc). Tha động từ: **目を覚ます**; **目覚まし時計** = đồng hồ báo thức." },
        { w: "目[め]が回[まわ]る", pos: "exp", lv: "N3", m: "bận tối mắt (nghĩa đen: chóng mặt)", ex: "引[ひ]っ越[こ]しと仕事[しごと]が重[かさ]なって、｛目[め]が回[まわ]る｝ほど忙[いそが]しい。", vi: "Chuyển nhà trùng với công việc nên bận tối mắt tối mũi.", dis: ["目が覚める", "手が回る", "目を通す"], note: "= とても忙しい. Mẫu: **目が回るほど忙しい**." },
        { w: "目[め]にする", pos: "exp", lv: "N3", m: "nhìn thấy, bắt gặp", ex: "最近[さいきん]、駅前[えきまえ]で外国人[がいこくじん]観光客[かんこうきゃく]をよく｛目[め]にする｝。", vi: "Dạo này tôi hay bắt gặp khách du lịch nước ngoài ở trước ga.", dis: ["耳にする", "目を通す", "手にする"], note: "= 見る・見かける. Cặp: **目にする** (thấy) / **耳にする** (nghe)." },
        { w: "目[め]が離[はな]せない", pos: "exp", lv: "N3", m: "phải trông chừng liên tục; hấp dẫn đến mức không rời mắt", ex: "二歳[にさい]の息子[むすこ]はすぐ危[あぶ]ないことをするので、一瞬[いっしゅん]も｛目[め]が離[はな]せない｝。", vi: "Con trai 2 tuổi của tôi hay nghịch dại nên không thể rời mắt dù chỉ một giây.", dis: ["耳が離せない", "口が離せない", "足が離せない"], note: "= 心配でずっと見ていなければならない. Cũng dùng cho trận đấu, phim hấp dẫn." },
        { w: "目立[めだ]つ", pos: "v", lv: "N3", m: "nổi bật, dễ thấy", ex: "彼女[かのじょ]は背[せ]が高[たか]いので、どこにいても｛目立[めだ]つ｝。", vi: "Cô ấy cao nên ở đâu cũng nổi bật.", dis: ["目が覚める", "目が回る", "目を通す"], note: "= よく見える・人の注意を引く. Hay gặp: **目立たない** (không nổi bật)." },
        { w: "ひどい目[め]に遭[あ]う", pos: "exp", lv: "N3", m: "gặp chuyện tồi tệ, khổ sở", ex: "旅行中[りょこうちゅう]に財布[さいふ]を盗[ぬす]まれて、｛ひどい目[め]に遭[あ]った｝。", vi: "Trong chuyến du lịch tôi bị lấy cắp ví, thật khổ sở.", dis: ["ひどい手に遭う", "ひどい顔に遭う", "ひどい目を通す"], note: "= つらい経験をする. Cũng nói **痛い目に遭う**." },
        { w: "目[め]がない", pos: "exp", lv: "N3", m: "cực kỳ mê, thích (nghĩa đen: không có mắt)", ex: "姉[あね]は甘[あま]いものに｛目[め]がなく｝て、毎日[まいにち]ケーキを食[た]べている。", vi: "Chị tôi mê đồ ngọt, ngày nào cũng ăn bánh ngọt.", dis: ["目がいい", "手がない", "耳がない"], note: "= 大好きだ. Mẫu: **〜に目がない**." }
      ]
    },
    {
      title: "Quán ngữ với 口[くち]・耳[みみ] (nói, nghe)",
      desc: "**口** = lời nói, khẩu vị; **耳** = việc nghe. Cặp trái nghĩa hay ra: **口が堅い** (kín miệng) ↔ **口が軽い** (bép xép).",
      compare: [
        ["口[くち]に合[あ]う", "hợp khẩu vị", "お口[くち]に合[あ]いますか"],
        ["口[くち]が堅[かた]い ↔ 口[くち]が軽[かる]い", "kín miệng ↔ bép xép", "秘密[ひみつ]を守[まも]る / すぐ話[はな]す"],
        ["口[くち]を出[だ]す", "xen vào, chõ miệng", "= 口出[くちだ]しする"],
        ["耳[みみ]にする", "nghe thấy (tình cờ)", "↔ 目[め]にする"],
        ["耳[みみ]が痛[いた]い", "nghe mà đau lòng (bị nói trúng điểm yếu)", "≠ 頭[あたま]が痛[いた]い (đau đầu, khổ tâm)"],
        ["〜に耳[みみ]を傾[かたむ]ける", "lắng nghe chăm chú", "≈ 熱心[ねっしん]に聞[き]く"]
      ],
      tips: [
        "**口が堅い** viết chữ **堅**, không phải 固/硬 – có thể ra ở phần 表記.",
        "**耳が痛い** thường dùng khi bị góp ý đúng chỗ yếu của mình (先生の言葉は耳が痛い).",
        "**お口に合うかどうかわかりませんが…** – câu khiêm tốn khi mời ăn, rất hay gặp ở nghe hiểu."
      ],
      items: [
        { w: "口[くち]に合[あ]う", pos: "exp", lv: "N3", m: "hợp khẩu vị", ex: "この店[みせ]の料理[りょうり]は、私[わたし]の｛口[くち]に合[あ]わない｝。", vi: "Món ăn ở quán này không hợp khẩu vị của tôi.", dis: ["気が合う", "口が堅い", "目に合う"], note: "= 味が好みだ. Câu lịch sự: **お口に合いますか**." },
        { w: "口[くち]が堅[かた]い", pos: "exp", lv: "N3", m: "kín miệng, giữ bí mật tốt", pair: "口[くち]が軽[かる]い", ex: "彼[かれ]は｛口[くち]が堅[かた]い｝から、秘密[ひみつ]を話[はな]しても大丈夫[だいじょうぶ]だ。", vi: "Anh ấy kín miệng nên kể bí mật cũng không sao.", dis: ["口が軽い", "頭が堅い", "耳が堅い"], note: "= 秘密を守る. Lưu ý **頭が堅い** = cứng nhắc, bảo thủ." },
        { w: "口[くち]が軽[かる]い", pos: "exp", lv: "N3", m: "bép xép, không giữ được bí mật", pair: "口[くち]が堅[かた]い", ex: "田中[たなか]さんは｛口[くち]が軽[かる]い｝から、大事[だいじ]な話[はなし]はしないほうがいい。", vi: "Anh Tanaka hay bép xép nên đừng kể chuyện quan trọng.", dis: ["口が堅い", "口に合う", "手が軽い"], note: "= すぐ秘密を話してしまう." },
        { w: "口[くち]を出[だ]す", pos: "exp", lv: "N3", m: "xen vào, chõ miệng vào (chuyện người khác)", ex: "これは私[わたし]たちの問題[もんだい]だから、関係[かんけい]のない人[ひと]は｛口[くち]を出[だ]さ｝ないでほしい。", vi: "Đây là chuyện của chúng tôi, người không liên quan xin đừng xen vào.", dis: ["口に合う", "耳を出す", "目を出す"], note: "= 口出しする・余計なことを言う." },
        { w: "耳[みみ]にする", pos: "exp", lv: "N3", m: "nghe thấy, nghe nói (tình cờ)", ex: "駅前[えきまえ]に新[あたら]しいデパートができるという話[はなし]を｛耳[みみ]にした｝。", vi: "Tôi nghe nói trước ga sắp mở một trung tâm thương mại mới.", dis: ["耳が痛い", "手にする", "足にする"], note: "= 聞く・聞こえてくる." },
        { w: "耳[みみ]が痛[いた]い", pos: "exp", lv: "N3", m: "nghe mà chột dạ (bị nói trúng điểm yếu); nghĩa đen: đau tai", ex: "先生[せんせい]に「もっと早[はや]く準備[じゅんび]しなさい」と言[い]われて、｛耳[みみ]が痛[いた]かった｝。", vi: "Bị thầy nói \"Phải chuẩn bị sớm hơn chứ\", tôi thấy chột dạ.", dis: ["耳が早い", "口が痛い", "鼻が高い"], note: "= 自分の弱点を言われて、聞くのがつらい." },
        { w: "耳[みみ]を傾[かたむ]ける", pos: "exp", lv: "N3", m: "lắng nghe chăm chú", ex: "社長[しゃちょう]は若[わか]い社員[しゃいん]の意見[いけん]にも｛耳[みみ]を傾[かたむ]けて｝いる。", vi: "Giám đốc lắng nghe cả ý kiến của nhân viên trẻ.", dis: ["首を傾ける", "耳にする", "鼻を傾ける"], note: "= 熱心に聞く. Mẫu: **〜に耳を傾ける**." }
      ]
    },
    {
      title: "Quán ngữ với 頭[あたま]・顔[かお]",
      desc: "**頭** = cảm xúc, suy nghĩ (頭に来る, 頭が痛い); **顔** = sự có mặt, quan hệ xã hội (顔を出す, 顔が広い). Đề 言い換え rất hay hỏi **顔が広い ≈ 知り合いが多い**.",
      compare: [
        ["頭[あたま]に来[く]る", "nổi giận, điên tiết", "≈ 腹[はら]が立[た]つ・怒[おこ]る"],
        ["頭[あたま]が痛[いた]い", "đau đầu, khổ tâm (nghĩa bóng)", "≈ 悩[なや]む・困[こま]る"],
        ["頭[あたま]を下[さ]げる", "cúi đầu (xin lỗi, nhờ vả)", "≈ 謝[あやま]る・頼[たの]む"],
        ["顔[かお]が広[ひろ]い", "quen biết rộng", "= 知[し]り合[あ]いが多[おお]い"],
        ["顔[かお]を出[だ]す", "ghé qua, có mặt một chút", "≈ 出席[しゅっせき]する"],
        ["顔色[かおいろ]が悪[わる]い", "sắc mặt kém", "≈ 具合[ぐあい]が悪[わる]そう"]
      ],
      tips: [
        "**頭に来る** chỉ dùng cho cơn giận do người/việc khác gây ra; nghĩa giống **腹が立つ**.",
        "**顔が広い** là \"quen nhiều người\", không phải \"mặt to\". Câu dấu hiệu: いろいろな人を知っている・どこに行っても知り合いがいる.",
        "**顔を出す** ≈ ちょっと行く・出席する; khác **口を出す** (xen vào)."
      ],
      items: [
        { w: "頭[あたま]に来[く]る", pos: "exp", lv: "N3", m: "nổi giận, điên tiết (nghĩa đen: dồn lên đầu)", syn: "okoru", ex: "何度[なんど]注意[ちゅうい]しても弟[おとうと]が約束[やくそく]を守[まも]らないので、｛頭[あたま]に来[き]た｝。", vi: "Nhắc bao nhiêu lần mà em trai vẫn không giữ lời nên tôi phát điên lên.", dis: ["頭が下がる", "顔に来る", "頭を下げる"], note: "= 怒る・腹が立つ." },
        { w: "頭[あたま]が痛[いた]い", pos: "exp", lv: "N3", m: "đau đầu, khổ tâm vì chuyện khó giải quyết", ex: "来月[らいげつ]から家賃[やちん]が上[あ]がるので、｛頭[あたま]が痛[いた]い｝。", vi: "Từ tháng sau tiền nhà tăng nên tôi đau đầu quá.", dis: ["耳が痛い", "顔が痛い", "鼻が高い"], note: "= 悩む・困る (nghĩa bóng; nghĩa đen là đau đầu thật)." },
        { w: "頭[あたま]を下[さ]げる", pos: "exp", lv: "N3", m: "cúi đầu (xin lỗi, cảm ơn, nhờ vả)", ex: "社長[しゃちょう]は客[きゃく]の前[まえ]で深[ふか]く｛頭[あたま]を下[さ]げて｝謝[あやま]った。", vi: "Giám đốc cúi gập người xin lỗi trước mặt khách hàng.", dis: ["頭に来る", "肩を下げる", "手を下げる"], note: "= お辞儀する・謝る・頼む." },
        { w: "顔[かお]が広[ひろ]い", pos: "exp", lv: "N3", m: "quen biết rộng (nghĩa đen: mặt rộng)", ex: "父[ちち]は｛顔[かお]が広[ひろ]い｝ので、町[まち]を歩[ある]くとよく声[こえ]をかけられる。", vi: "Bố tôi quen biết rộng nên đi ngoài phố hay được người ta chào hỏi.", dis: ["手が広い", "口が広い", "耳が広い"], note: "= 知り合いが多い." },
        { w: "顔[かお]を出[だ]す", pos: "exp", lv: "N3", m: "ghé qua, có mặt (một chút)", ex: "忙[いそが]しくても、同窓会[どうそうかい]には少[すこ]しだけ｛顔[かお]を出[だ]す｝つもりだ。", vi: "Dù bận tôi vẫn định ghé qua buổi họp lớp một chút.", dis: ["口を出す", "手を出す", "顔が広い"], note: "= 出席する・ちょっと行く." },
        { w: "顔色[かおいろ]が悪[わる]い", pos: "exp", lv: "N3", m: "sắc mặt kém, trông mệt mỏi", ex: "｛顔色[かおいろ]が悪[わる]い｝けど、大丈夫[だいじょうぶ]？少[すこ]し休[やす]んだら？", vi: "Sắc mặt cậu kém quá, có sao không? Nghỉ một chút đi?", dis: ["顔が広い", "口が悪い", "顔色がいい"], note: "= 具合が悪そうだ・元気がなさそうだ. **顔色を見る** = nhìn sắc mặt người khác." },
        { w: "顔[かお]から火[ひ]が出[で]る", pos: "exp", lv: "N3", m: "xấu hổ đỏ mặt (nghĩa đen: mặt tóe lửa)", ex: "みんなの前[まえ]で転[ころ]んでしまい、｛顔[かお]から火[ひ]が出[で]る｝ほど恥[は]ずかしかった。", vi: "Tôi ngã trước mặt mọi người, xấu hổ muốn độn thổ.", dis: ["口から火が出る", "手から火が出る", "頭から火が出る"], note: "= とても恥ずかしい. Mẫu: **顔から火が出るほど恥ずかしい**." }
      ]
    },
    {
      title: "Cảm xúc: 腹[はら]・胸[むね]・鼻[はな]・肩[かた]・首[くび]",
      desc: "Những quán ngữ mô tả **cảm xúc**: giận (**腹が立つ**), xúc động (**胸がいっぱい**), tự hào (**鼻が高い**), thất vọng (**肩を落とす**), thắc mắc (**首をかしげる**). Trong đọc hiểu thường phải suy ra cảm xúc nhân vật từ các cụm này.",
      compare: [
        ["腹[はら]が立[た]つ", "tức giận", "≈ 頭[あたま]に来[く]る・怒[おこ]る"],
        ["胸[むね]がいっぱいになる", "xúc động nghẹn ngào", "≠ お腹[なか]がいっぱい (no bụng)"],
        ["鼻[はな]が高[たか]い", "tự hào, hãnh diện", "≈ 誇[ほこ]らしい・自慢[じまん]だ"],
        ["肩[かた]を落[お]とす", "thất vọng, rũ vai", "≈ がっかりする"],
        ["首[くび]をかしげる", "nghiêng đầu thắc mắc, nghi ngờ", "≈ 不思議[ふしぎ]に思[おも]う"]
      ],
      tips: [
        "Đọc hiểu: \"彼は肩を落として帰った\" → nhân vật **thất vọng**; \"首をかしげた\" → **không hiểu, nghi ngờ**.",
        "**鼻が高い** (tự hào – tốt) khác **鼻にかける** (khoe khoang – xấu, N2).",
        "**腹が立つ** (tự động từ, chủ ngữ là cơn giận) – nói **〜に腹が立つ** (tức cái gì)."
      ],
      items: [
        { w: "腹[はら]が立[た]つ", pos: "exp", lv: "N3", m: "tức giận, bực mình (nghĩa đen: bụng dựng lên)", syn: "okoru", ex: "電車[でんしゃ]の中[なか]で足[あし]を踏[ふ]まれたのに、謝[あやま]ってもらえなくて｛腹[はら]が立[た]った｝。", vi: "Trên tàu bị giẫm vào chân mà người ta không xin lỗi, tôi bực mình quá.", dis: ["胸が立つ", "腕が立つ", "鼻が立つ"], note: "= 怒る・頭に来る. Lưu ý **腕が立つ** = giỏi nghề." },
        { w: "胸[むね]がいっぱいになる", pos: "exp", lv: "N3", m: "xúc động nghẹn ngào (nghĩa đen: ngực đầy ắp)", ex: "卒業式[そつぎょうしき]で先生[せんせい]の言葉[ことば]を聞[き]いて、｛胸[むね]がいっぱいになった｝。", vi: "Nghe lời thầy ở lễ tốt nghiệp, tôi xúc động nghẹn ngào.", dis: ["腹がいっぱいになる", "手がいっぱいになる", "鼻がいっぱいになる"], note: "= 感動する・強い気持ちで何も言えない." },
        { w: "鼻[はな]が高[たか]い", pos: "exp", lv: "N3", m: "tự hào, hãnh diện (nghĩa đen: mũi cao)", ex: "息子[むすこ]が大会[たいかい]で優勝[ゆうしょう]して、親[おや]として｛鼻[はな]が高[たか]い｝。", vi: "Con trai vô địch giải đấu, là bố mẹ tôi thấy thật hãnh diện.", dis: ["耳が痛い", "頭が痛い", "顔が広い"], note: "= 自慢に思う・誇らしい." },
        { w: "肩[かた]を落[お]とす", pos: "exp", lv: "N3", m: "thất vọng, buồn bã (nghĩa đen: rũ vai)", ex: "試験[しけん]に落[お]ちたと知[し]って、彼[かれ]はがっかりして｛肩[かた]を落[お]とした｝。", vi: "Biết mình thi trượt, anh ấy thất vọng rũ vai.", dis: ["肩を持つ", "首を落とす", "手を落とす"], note: "= がっかりする." },
        { w: "首[くび]をかしげる", pos: "exp", lv: "N3", m: "nghiêng đầu thắc mắc, thấy khó hiểu, nghi ngờ", ex: "彼[かれ]の説明[せつめい]はわかりにくく、聞[き]いていた人[ひと]はみんな｛首[くび]をかしげて｝いた。", vi: "Lời giải thích của anh ta khó hiểu, ai nghe cũng nghiêng đầu thắc mắc.", dis: ["首になる", "手をかしげる", "鼻が高い"], note: "= 不思議に思う・疑問に思う." }
      ]
    },
    {
      title: "Hành động, năng lực: 足[あし]・腕[うで]・肩[かた]・首[くび]",
      desc: "**足** = việc đi lại, tiền chi tiêu (足を運ぶ, 足が出る); **腕** = tay nghề (腕がいい); **肩を持つ** = bênh vực; **首になる** = bị đuổi việc.",
      compare: [
        ["足[あし]を運[はこ]ぶ", "cất công đến", "≈ わざわざ行[い]く"],
        ["足[あし]が出[で]る", "vượt ngân sách, lỗ", "≈ 予算[よさん]をオーバーする"],
        ["足[あし]を引[ひ]っ張[ぱ]る", "kéo chân, cản trở", "≈ 邪魔[じゃま]をする"],
        ["腕[うで]がいい", "giỏi nghề, tay nghề cao", "≈ 技術[ぎじゅつ]がある"],
        ["肩[かた]を持[も]つ", "bênh vực", "≈ 味方[みかた]する"],
        ["首[くび]になる", "bị đuổi việc", "他動詞[たどうし]: 首[くび]にする"]
      ],
      tips: [
        "**足が出る** liên quan đến **tiền** (chi quá dự tính), không phải \"chân thò ra\".",
        "**首になる** (bị đuổi – tự động) / **首にする** (đuổi – tha động). Thường viết **クビ**.",
        "**肩を持つ** (bênh) ≠ **肩を落とす** (thất vọng) ≠ **肩が凝る** (mỏi vai)."
      ],
      items: [
        { w: "足[あし]を運[はこ]ぶ", pos: "exp", lv: "N3", m: "cất công đến, đi đến (nhiều lần)", ex: "何度[なんど]も店[みせ]に｛足[あし]を運[はこ]んで｝、やっと欲[ほ]しかったカメラを買[か]うことができた。", vi: "Cất công đến cửa hàng nhiều lần, cuối cùng tôi cũng mua được chiếc máy ảnh mong muốn.", dis: ["手を運ぶ", "足が出る", "顔を運ぶ"], note: "= わざわざ行く・訪ねる." },
        { w: "足[あし]が出[で]る", pos: "exp", lv: "N3", m: "vượt quá ngân sách, bị lỗ", ex: "旅行[りょこう]でお土産[みやげ]を買[か]いすぎて、予算[よさん]より一万円[いちまんえん]も｛足[あし]が出[で]て｝しまった。", vi: "Mua quá nhiều quà trong chuyến du lịch nên tôi tiêu lố ngân sách tận 10.000 yên.", dis: ["手が出る", "口が出る", "顔が出る"], note: "= 予算をオーバーする・赤字になる." },
        { w: "足[あし]を引[ひ]っ張[ぱ]る", pos: "exp", lv: "N3", m: "kéo chân, cản trở, làm liên lụy (người khác)", ex: "私[わたし]のミスでチームの｛足[あし]を引[ひ]っ張[ぱ]って｝しまい、申[もう]し訳[わけ]ない。", vi: "Tôi rất áy náy vì lỗi của mình đã làm liên lụy cả đội.", dis: ["手を引っ張る", "足を運ぶ", "肩を持つ"], note: "= 邪魔をする・迷惑になる." },
        { w: "腕[うで]がいい", pos: "exp", lv: "N3", m: "giỏi nghề, tay nghề cao", ex: "あの店[みせ]の料理人[りょうりにん]は｛腕[うで]がいい｝ので、いつも客[きゃく]でいっぱいだ。", vi: "Đầu bếp quán đó tay nghề giỏi nên lúc nào cũng đông khách.", dis: ["耳がいい", "腕が痛い", "首がいい"], note: "= 技術がある・上手だ. **腕が上がる** = tay nghề tiến bộ." },
        { w: "肩[かた]を持[も]つ", pos: "exp", lv: "N3", m: "bênh vực, đứng về phía (ai)", ex: "母[はは]は兄弟[きょうだい]げんかになると、いつも弟[おとうと]の｛肩[かた]を持[も]つ｝。", vi: "Hễ anh em cãi nhau là mẹ luôn bênh em trai.", dis: ["肩が凝る", "顔を持つ", "鼻を持つ"], note: "= 味方する." },
        { w: "首[くび]になる", pos: "exp", lv: "N3", m: "bị đuổi việc, bị sa thải", ex: "遅刻[ちこく]ばかりしていると、会社[かいしゃ]を｛首[くび]になる｝よ。", vi: "Cứ đi muộn suốt thế thì bị công ty đuổi việc đấy.", dis: ["首にする", "腕になる", "肩になる"], note: "= 解雇される・仕事をやめさせられる (hay viết **クビになる**)." }
      ]
    },
    {
      title: "Cụm cố định hay gặp (役に立つ・間に合う…)",
      desc: "Không phải bộ phận cơ thể nhưng là **cụm cố định** xuất hiện liên tục trong đề, nhất là nghe hiểu và đọc hiểu. Cần nhớ **trợ từ đi kèm**: 〜に役に立つ, 〜に間に合う, 〜に世話になる, 〜に迷惑をかける.",
      compare: [
        ["役[やく]に立[た]つ", "có ích", "≈ 便利[べんり]だ・助[たす]けになる"],
        ["〜に間[ま]に合[あ]う", "kịp (giờ)", "間[ま]に合[あ]っています = đủ rồi"],
        ["〜に世話[せわ]になる", "được giúp đỡ", "お世話[せわ]になりました"],
        ["〜に迷惑[めいわく]をかける", "làm phiền", "ご迷惑[めいわく]をおかけしました"],
        ["仕方[しかた]がない", "đành chịu", "= しょうがない"],
        ["無理[むり]をする", "cố quá sức", "無理[むり]しないでね"]
      ],
      tips: [
        "Nghe hiểu: \"**間に合っています**\" khi có người mời chào = \"tôi đủ rồi, không cần\" (từ chối lịch sự).",
        "**世話になる** (được người khác chăm lo) ↔ **世話をする** (chăm lo cho người khác) – để ý chiều hành động.",
        "**無理をしないでね / 無理しないで** – câu quan tâm rất hay gặp trong hội thoại nghe hiểu."
      ],
      items: [
        { w: "役[やく]に立[た]つ", pos: "exp", lv: "N4", m: "có ích, hữu ích", ex: "日本[にほん]で働[はたら]いた経験[けいけん]が、今[いま]の仕事[しごと]にとても｛役[やく]に立[た]って｝いる。", vi: "Kinh nghiệm làm việc ở Nhật đang rất có ích cho công việc hiện tại.", dis: ["口に合う", "気に入る", "手に入る"], note: "= 便利だ・助けになる. Kính ngữ khiêm tốn: **お役に立てて嬉しいです**." },
        { w: "間[ま]に合[あ]う", pos: "exp", lv: "N4", m: "kịp (giờ); đủ dùng", ex: "タクシーに乗[の]ったので、なんとか会議[かいぎ]に｛間[ま]に合[あ]った｝。", vi: "Nhờ đi taxi nên tôi kịp giờ họp.", dis: ["口に合う", "気に入る", "目に遭う"], note: "= 遅れない. **間に合っています** = tôi đủ rồi (từ chối lời chào hàng)." },
        { w: "世話[せわ]になる", pos: "exp", lv: "N4", m: "được giúp đỡ, được chăm sóc", ex: "留学中[りゅうがくちゅう]、ホストファミリーには本当[ほんとう]に｛世話[せわ]になった｝。", vi: "Khi du học, tôi đã được gia đình bản xứ giúp đỡ rất nhiều.", dis: ["気に入る", "目にする", "口に合う"], note: "= 助けてもらう. Câu cố định: **お世話になりました / いつもお世話になっております**." },
        { w: "迷惑[めいわく]をかける", pos: "exp", lv: "N3", m: "làm phiền, gây phiền hà", ex: "夜[よる]遅[おそ]くに大[おお]きな音[おと]を出[だ]して、隣[となり]の人[ひと]に｛迷惑[めいわく]をかけて｝しまった。", vi: "Tôi làm ồn lúc đêm khuya, gây phiền cho nhà bên cạnh.", dis: ["世話になる", "気に入る", "役に立つ"], note: "= 人を困らせる. Kính ngữ: **ご迷惑をおかけしました**." },
        { w: "仕方[しかた]がない", pos: "exp", lv: "N3", m: "đành chịu, không còn cách nào", ex: "電車[でんしゃ]が止[と]まっているなら｛仕方[しかた]がない｝。歩[ある]いて帰[かえ]ろう。", vi: "Tàu dừng chạy rồi thì đành chịu. Đi bộ về thôi.", dis: ["気が済まない", "手が足りない", "口に合わない"], note: "= しょうがない・どうしようもない. **〜て仕方がない** = 〜てたまらない (rất…)." },
        { w: "無理[むり]をする", pos: "exp", lv: "N3", m: "cố quá sức, gắng gượng", ex: "熱[ねつ]があるなら、｛無理[むり]をし｝ないで早[はや]く帰[かえ]ったほうがいいよ。", vi: "Nếu bị sốt thì đừng cố quá, về sớm đi thì hơn.", dis: ["手を抜く", "役に立つ", "世話になる"], note: "= 自分の力以上のことをする. Hay gặp: **無理しないでね**." }
      ]
    }
  ],
  tips: [
    { h: "Chiến thuật làm câu quán ngữ (文脈規定)", li: [
      "**Bước 1 – nhìn phần còn lại của cụm**: đề thường bỏ trống **bộ phận cơ thể** (＿が広い → 顔) hoặc **động từ** (目を＿ → 通す). Học thuộc cả cụm, đừng học rời từng chữ.",
      "**Bước 2 – nhìn trợ từ**: 〜**が**気になる / 〜**を**気にする / 〜**に**気がつく / 〜**に**目を通す / 〜**に**目がない.",
      "**Bước 3 – tìm từ khóa cảm xúc trong câu**: 優勝した → 鼻が高い; がっかり → 肩を落とす; 謝ってくれない → 腹が立つ・頭に来る; 恥ずかしい → 顔から火が出る."
    ] },
    { h: "言い換え – nhớ cách nói thường (≈)", li: [
      "**顔が広い** ≈ 知り合いが多い; **目を通す** ≈ ざっと読む; **手を貸す** ≈ 手伝う; **腕がいい** ≈ 上手だ.",
      "**頭に来る / 腹が立つ** ≈ 怒る; **肩を落とす** ≈ がっかりする; **鼻が高い** ≈ 誇らしい; **首をかしげる** ≈ 不思議に思う.",
      "**口が堅い** ≈ 秘密を守る; **足が出る** ≈ 予算をオーバーする; **目が回る** ≈ とても忙しい; **〜に目がない** ≈ 大好きだ."
    ] },
    { h: "Cặp dễ nhầm", li: [
      "**手が離せない** (bận tay) ↔ **目が離せない** (phải trông chừng) ↔ **手が空く** (rảnh tay).",
      "**耳が痛い** (bị nói trúng chỗ yếu) ↔ **頭が痛い** (khổ tâm vì vấn đề) – cùng \"đau\" nhưng khác nghĩa.",
      "**口を出す** (xen vào) ↔ **顔を出す** (ghé qua) ↔ **手を出す** (động tay, nhúng tay vào)."
    ] }
  ]
};
