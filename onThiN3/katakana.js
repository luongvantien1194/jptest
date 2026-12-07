// Từ Katakana (カタカナ語) hay ra N3 – 文脈規定, 言い換え, 用法 và 聴解
// ctx: từ gốc (tiếng Anh / tiếng khác) · note: từ Nhật tương đương (dùng cho 言い換え)
window.N3_TOPIC = {
  key: "katakana",
  short: "Từ Katakana",
  title: "カタカナ語 Từ Katakana hay ra N3",
  kind: "vocab",
  intro: "Từ Katakana xuất hiện ở **mọi phần** của đề N3: 文脈規定 (điền từ), 言い換え (đổi sang từ Hán: キャンセル → 取[と]り消[け]し), 用法 và đặc biệt là **聴解** – hội thoại ở công ty, cửa hàng, khách sạn dùng Katakana liên tục. Học theo chủ đề, nhớ kèm **từ Nhật tương đương** (cột thứ 3 trong bảng) và đừng bỏ qua nhóm **nghĩa khác tiếng Anh** – đó là bẫy hay gặp nhất.",
  groups: [
    {
      title: "Công việc & văn phòng",
      desc: "Nhóm từ gặp nhiều nhất trong **聴解** (hội thoại công ty) và **言い換え**. Nhớ luôn từ Hán tương đương: **チェック ≈ 確認[かくにん]**, **ミス ≈ 間違[まちが]い**, **アイデア ≈ 考[かんが]え**.",
      head: ["Katakana", "Nghĩa", "≈ Tiếng Nhật / cụm hay gặp"],
      compare: [
        ["スケジュール / プラン", "lịch trình / kế hoạch", "予定[よてい] / 計画[けいかく]"],
        ["ミーティング", "cuộc họp", "会議[かいぎ]・打[う]ち合[あ]わせ"],
        ["アイデア", "ý tưởng", "考[かんが]え・思[おも]いつき"],
        ["チェック(する)", "kiểm tra", "確認[かくにん](する)"],
        ["ミス(する)", "lỗi, sơ suất", "間違[まちが]い・失敗[しっぱい]"],
        ["ルール / マナー", "quy tắc / phép lịch sự", "規則[きそく] / 礼儀[れいぎ]"],
        ["ベテラン", "người kỳ cựu", "経験[けいけん]が豊富[ほうふ]な人[ひと]"]
      ],
      tips: [
        "問題4 言い換え hay đổi Katakana → từ Hán: **ミス → 間違[まちが]い**, **チェック → 確認[かくにん]**, **アイデア → 考[かんが]え**, **スケジュール → 予定[よてい]**.",
        "**ルール** = quy định (vi phạm có thể bị phạt); **マナー** = phép lịch sự (không ai phạt, nhưng người khác khó chịu).",
        "Nghe hội thoại công ty: **スケジュールを調整[ちょうせい]する** (sắp xếp lịch), **ミーティングが延[の]びる** (họp kéo dài) – thường là chìa khoá chọn đáp án."
      ],
      items: [
        { w: "スケジュール", ctx: "schedule", pos: "n", lv: "N4", m: "lịch trình, lịch làm việc", syn: "plan", ex: "来週[らいしゅう]は出張[しゅっちょう]が多[おお]くて、｛スケジュール｝がいっぱいだ。", vi: "Tuần sau đi công tác nhiều nên lịch kín mít.", dis: ["レシピ", "サイズ", "カロリー"], note: "**= 予定[よてい]**. Cụm hay gặp: スケジュールを立[た]てる / 調整[ちょうせい]する." },
        { w: "ミーティング", ctx: "meeting", pos: "n", lv: "N3", m: "cuộc họp, buổi họp", ex: "午後[ごご]二時[にじ]から部長[ぶちょう]と｛ミーティング｝があるので、資料[しりょう]を準備[じゅんび]しておく。", vi: "Từ 2 giờ chiều có cuộc họp với trưởng phòng nên tôi chuẩn bị sẵn tài liệu.", dis: ["レシート", "ダイエット", "カロリー"], note: "**= 会議[かいぎ]・打[う]ち合[あ]わせ**" },
        { w: "アイデア", ctx: "idea", pos: "n", lv: "N3", m: "ý tưởng", ex: "新[あたら]しい商品[しょうひん]について、何[なに]かいい｛アイデア｝はありませんか。", vi: "Về sản phẩm mới, có ý tưởng nào hay không?", dis: ["レシート", "カロリー", "ラッシュ"], note: "**= 考[かんが]え・思[おも]いつき**. Cũng viết アイディア." },
        { w: "プラン", ctx: "plan", pos: "n", lv: "N3", m: "kế hoạch, phương án", syn: "plan", ex: "夏休[なつやす]みの旅行[りょこう]の｛プラン｝を立[た]てている。", vi: "Tôi đang lên kế hoạch cho chuyến du lịch nghỉ hè.", dis: ["レシート", "パスワード", "カロリー"], note: "**= 計画[けいかく]**. プランを立[た]てる = 計画[けいかく]を立[た]てる." },
        { w: "スタッフ", ctx: "staff", pos: "n", lv: "N3", m: "nhân viên (phụ trách)", ex: "わからないことがあれば、近[ちか]くの｛スタッフ｝に聞[き]いてください。", vi: "Nếu có gì không hiểu, hãy hỏi nhân viên ở gần đó.", dis: ["レシピ", "データ", "カロリー"], note: "**= 係[かかり]の人[ひと]・職員[しょくいん]**" },
        { w: "ベテラン", ctx: "veteran", pos: "n", lv: "N3", m: "người kỳ cựu, người nhiều kinh nghiệm", ex: "田中[たなか]さんはこの仕事[しごと]を二十年[にじゅうねん]も続[つづ]けている｛ベテラン｝だ。", vi: "Anh Tanaka là người kỳ cựu đã làm công việc này suốt 20 năm.", dis: ["ショック", "マナー", "カロリー"], note: "**= 経験[けいけん]が豊富[ほうふ]な人[ひと]**. Không mang nghĩa \"cựu chiến binh\". Trái nghĩa: 新人[しんじん] (người mới)." },
        { w: "アドバイス", ctx: "advice", pos: "v", lv: "N3", m: "lời khuyên; khuyên (〜する)", ex: "先輩[せんぱい]の｛アドバイス｝のおかげで、面接[めんせつ]に合格[ごうかく]できた。", vi: "Nhờ lời khuyên của tiền bối mà tôi đã đỗ buổi phỏng vấn.", dis: ["ラッシュ", "ストレス", "クレーム"], note: "**= 助言[じょげん]**" },
        { w: "チェック", ctx: "check", pos: "v", lv: "N3", m: "kiểm tra, rà soát (〜する)", ex: "書類[しょるい]を出[だ]す前[まえ]に、間違[まちが]いがないかもう一度[いちど]｛チェック｝してください。", vi: "Trước khi nộp hồ sơ, hãy kiểm tra lại một lần nữa xem có sai sót không.", dis: ["キャンセル", "ダイエット", "リラックス"], note: "**= 確認[かくにん]する・調[しら]べる**" },
        { w: "ミス", ctx: "miss", pos: "v", lv: "N3", m: "lỗi, sơ suất; mắc lỗi (〜する)", ex: "計算[けいさん]の｛ミス｝が見[み]つかったので、すぐに直[なお]した。", vi: "Phát hiện ra lỗi tính toán nên tôi sửa ngay.", dis: ["ブランド", "マナー", "ルート"], note: "**= 間違[まちが]い・失敗[しっぱい]**. Không mang nghĩa \"nhớ\" hay \"lỡ (chuyến xe)\" như miss tiếng Anh." },
        { w: "ルール", ctx: "rule", pos: "n", lv: "N3", m: "quy tắc, luật lệ", syn: "rule", ex: "図書館[としょかん]では、大[おお]きな声[こえ]で話[はな]してはいけないという｛ルール｝がある。", vi: "Ở thư viện có quy định không được nói to.", dis: ["レシピ", "カロリー", "ラッシュ"], note: "**= 規則[きそく]・決[き]まり**. ルールを守[まも]る / 破[やぶ]る." },
        { w: "マナー", ctx: "manners", pos: "n", lv: "N3", m: "phép lịch sự, cách cư xử", syn: "rule", ex: "食事[しょくじ]の｛マナー｝は国[くに]によってずいぶん違[ちが]う。", vi: "Phép lịch sự khi ăn uống khác nhau khá nhiều tuỳ theo từng nước.", dis: ["ラッシュ", "パスワード", "ルート"], note: "**= 礼儀[れいぎ]・行儀[ぎょうぎ]**. マナーモード = chế độ im lặng của điện thoại." }
      ]
    },
    {
      title: "Sức khoẻ & đời sống",
      desc: "Chủ đề quen thuộc trong bài đọc ngắn và hội thoại. Học theo **cụm đi kèm**: ストレスが**たまる**, バランスを**とる**, カロリーが**高[たか]い**.",
      head: ["Katakana", "Nghĩa", "≈ Tiếng Nhật / cụm hay gặp"],
      compare: [
        ["ストレス", "căng thẳng", "ストレスがたまる / 解消[かいしょう]する"],
        ["リラックス(する)", "thư giãn", "くつろぐ"],
        ["ダイエット(する)", "ăn kiêng giảm cân", "やせるために食事[しょくじ]を減[へ]らす"],
        ["バランス", "sự cân bằng", "栄養[えいよう]のバランス"],
        ["カロリー / エネルギー", "calo / năng lượng", "カロリーが高[たか]い"],
        ["レシピ", "công thức nấu ăn", "料理[りょうり]の作[つく]り方[かた]"],
        ["リサイクル(する)", "tái chế", "再利用[さいりよう]"]
      ],
      tips: [
        "**レシピ** (công thức nấu ăn) ↔ **レシート** (hoá đơn mua hàng) – hai từ đọc gần giống nhau, đề rất thích đặt cạnh nhau.",
        "Cụm hay ra: **ストレスがたまる**, **バランスをとる**, **カロリーが高[たか]い / 低[ひく]い**, **ダイエット中[ちゅう]**."
      ],
      items: [
        { w: "ストレス", ctx: "stress", pos: "n", lv: "N3", m: "căng thẳng, áp lực", ex: "仕事[しごと]が忙[いそが]しくて、｛ストレス｝がたまっている。", vi: "Công việc bận rộn nên căng thẳng cứ dồn lại.", dis: ["レシピ", "ブランド", "サイズ"], note: "ストレスがたまる (tích tụ) / ストレスを解消[かいしょう]する (giải toả)." },
        { w: "リラックス", ctx: "relax", pos: "v", lv: "N3", m: "thư giãn (〜する)", ex: "温[あたた]かいお風呂[ふろ]に入[はい]ると、体[からだ]も心[こころ]も｛リラックス｝できる。", vi: "Ngâm mình trong bồn nước ấm thì cả cơ thể lẫn tinh thần đều được thư giãn.", dis: ["キャンセル", "ダウンロード", "インストール"], note: "**= くつろぐ・緊張[きんちょう]がとける**" },
        { w: "ダイエット", ctx: "diet", pos: "v", lv: "N3", m: "ăn kiêng để giảm cân (〜する)", ex: "夏[なつ]までに五[ご]キロやせたいので、｛ダイエット｝を始[はじ]めた。", vi: "Tôi muốn giảm 5 cân trước mùa hè nên đã bắt đầu ăn kiêng.", dis: ["インストール", "キャンセル", "レンタル"], note: "Chỉ việc **giảm cân**, không phải \"chế độ ăn\" nói chung. やせる (gầy đi) ↔ 太[ふと]る (béo lên)." },
        { w: "バランス", ctx: "balance", pos: "n", lv: "N3", m: "sự cân bằng, cân đối", ex: "健康[けんこう]のために、栄養[えいよう]の｛バランス｝を考[かんが]えて食事[しょくじ]をしている。", vi: "Vì sức khoẻ, tôi ăn uống có cân nhắc đến sự cân bằng dinh dưỡng.", dis: ["パスワード", "ラッシュ", "レシート"], note: "バランスがいい / 悪[わる]い; バランスをとる (giữ thăng bằng)." },
        { w: "カロリー", ctx: "calorie", pos: "n", lv: "N3", m: "calo, lượng calo", ex: "このケーキは｛カロリー｝が高[たか]いので、食[た]べすぎないようにしている。", vi: "Bánh này nhiều calo nên tôi cố không ăn quá nhiều.", dis: ["パスワード", "ルート", "メッセージ"], note: "カロリーが高[たか]い / 低[ひく]い. 低[てい]カロリー = ít calo." },
        { w: "エネルギー", ctx: "Energie (tiếng Đức)", pos: "n", lv: "N3", m: "năng lượng; sức lực", ex: "朝[あさ]ご飯[はん]は一日[いちにち]の｛エネルギー｝になるので、しっかり食[た]べよう。", vi: "Bữa sáng là năng lượng cho cả ngày nên hãy ăn đầy đủ.", dis: ["レシート", "ルール", "パスワード"], note: "Cả nghĩa **năng lượng** (エネルギー問題[もんだい]) và **sức lực, khí thế**." },
        { w: "レシピ", ctx: "recipe", pos: "n", lv: "N3", m: "công thức nấu ăn", ex: "インターネットで見[み]つけた｛レシピ｝を見[み]ながら、カレーを作[つく]った。", vi: "Tôi vừa xem công thức tìm được trên mạng vừa nấu cà ri.", dis: ["パスワード", "レシート", "ブランド"], note: "**= 料理[りょうり]の作[つく]り方[かた]**. Đừng nhầm với レシート (hoá đơn)." },
        { w: "リサイクル", ctx: "recycle", pos: "v", lv: "N3", m: "tái chế (〜する)", ex: "ペットボトルは｛リサイクル｝されて、服[ふく]などに生[う]まれ変[か]わる。", vi: "Chai nhựa được tái chế và biến thành quần áo, v.v.", dis: ["インストール", "キャンセル", "ダウンロード"], note: "**= 再利用[さいりよう]**. Liên quan: ごみの分別[ぶんべつ] (phân loại rác)." }
      ]
    },
    {
      title: "Mua sắm & dịch vụ",
      desc: "Rất hay gặp ở **聴解** (hội thoại ở cửa hàng, hỏi giá) và **情報検索** (tờ quảng cáo). Bẫy: **サービス** còn có nghĩa **miễn phí, tặng thêm**.",
      head: ["Katakana", "Nghĩa", "≈ Tiếng Nhật / cụm hay gặp"],
      compare: [
        ["セール", "đợt giảm giá", "安売[やすう]り・バーゲン"],
        ["サービス", "dịch vụ / **miễn phí, tặng thêm**", "無料[むりょう]・おまけ"],
        ["レシート", "hoá đơn mua hàng", "領収書[りょうしゅうしょ]"],
        ["キャンセル(する)", "huỷ", "取[と]り消[け]す"],
        ["レンタル(する)", "thuê (trả phí)", "借[か]りる・貸[か]す"],
        ["サイズ", "cỡ, kích thước", "大[おお]きさ"],
        ["ブランド / デザイン", "thương hiệu / kiểu dáng", "有名[ゆうめい]なブランド"]
      ],
      tips: [
        "**サービス** trong hội thoại ở quán thường = **miễn phí**: 「これはサービスです」= món này quán tặng, không tính tiền.",
        "Câu nghe ở cửa hàng hay hỏi số tiền cuối cùng: chú ý **セール中[ちゅう]**, **半額[はんがく]**, **ポイントを使[つか]う**, **〜割引[わりびき]**.",
        "**キャンセル ≈ 取[と]り消[け]し** – cặp 言い換え gần như chắc chắn gặp."
      ],
      items: [
        { w: "セール", ctx: "sale", pos: "n", lv: "N4", m: "đợt giảm giá, bán hạ giá", ex: "デパートで｛セール｝をしていたので、コートを半額[はんがく]で買[か]えた。", vi: "Trung tâm thương mại đang có đợt giảm giá nên tôi mua được áo khoác với nửa giá.", dis: ["クレーム", "レシート", "サイン"], note: "**= 安売[やすう]り・バーゲン**. セール中[ちゅう] = đang giảm giá." },
        { w: "サービス", ctx: "service", pos: "n", lv: "N3", m: "dịch vụ; **miễn phí, tặng thêm**", ex: "この店[みせ]では、コーヒーのおかわりは｛サービス｝で、お金[かね]はかかりません。", vi: "Ở quán này, cà phê thêm ly là được tặng, không mất tiền.", dis: ["レシート", "ブランド", "サイン"], note: "Bẫy: ngoài \"dịch vụ\", **サービス** còn nghĩa **miễn phí, tặng thêm** (≈ 無料[むりょう]・おまけ). サービス残業[ざんぎょう] = làm thêm giờ không lương." },
        { w: "レシート", ctx: "receipt", pos: "n", lv: "N3", m: "hoá đơn (phiếu tính tiền)", ex: "商品[しょうひん]を返品[へんぴん]するときは、｛レシート｝が必要[ひつよう]です。", vi: "Khi trả lại hàng thì cần có hoá đơn.", dis: ["レシピ", "カロリー", "ルート"], note: "≈ 領収書[りょうしゅうしょ] (biên lai, thường ghi tên người mua – dùng khi cần thanh toán lại với công ty)." },
        { w: "ポイント", ctx: "point – tích điểm", pos: "n", lv: "N3", m: "điểm tích luỹ (khi mua hàng)", ex: "このカードを使[つか]うと、買[か]い物[もの]のたびに｛ポイント｝がたまる。", vi: "Dùng thẻ này thì mỗi lần mua sắm đều được tích điểm.", dis: ["レシピ", "サイズ", "ルート"], note: "ポイントがたまる / ポイントを使[つか]う. Xem thêm ポイント nghĩa **ý chính** ở nhóm \"Từ trừu tượng\"." },
        { w: "サイズ", ctx: "size", pos: "n", lv: "N4", m: "cỡ, kích thước", ex: "このシャツは｛サイズ｝が合[あ]わないので、もう少[すこ]し大[おお]きいのに替[か]えてもらった。", vi: "Áo sơ mi này không vừa cỡ nên tôi nhờ đổi sang cái to hơn một chút.", dis: ["カロリー", "レシピ", "パスワード"], note: "**= 大[おお]きさ**. サイズが合[あ]う / 合[あ]わない." },
        { w: "キャンセル", ctx: "cancel", pos: "v", lv: "N3", m: "huỷ, huỷ bỏ (〜する)", ex: "急[きゅう]な仕事[しごと]が入[はい]ったので、ホテルの予約[よやく]を｛キャンセル｝した。", vi: "Có việc gấp nên tôi đã huỷ đặt phòng khách sạn.", dis: ["インストール", "リラックス", "ダイエット"], note: "**= 取[と]り消[け]す / 取[と]り消[け]し** – cặp 言い換え kinh điển. キャンセル待[ま]ち = chờ người khác huỷ để có chỗ." },
        { w: "レンタル", ctx: "rental", pos: "v", lv: "N3", m: "thuê, cho thuê – có trả phí (〜する)", ex: "旅行先[りょこうさき]で自転車[じてんしゃ]を｛レンタル｝して、町[まち]を回[まわ]った。", vi: "Ở nơi du lịch, tôi thuê xe đạp rồi đi một vòng thị trấn.", dis: ["インストール", "キャンセル", "ダイエット"], note: "**= お金[かね]を払[はら]って借[か]りる / 貸[か]す**. レンタカー = xe ô tô cho thuê." },
        { w: "ブランド", ctx: "brand", pos: "n", lv: "N3", m: "thương hiệu, hàng hiệu", ex: "姉[あね]は有名[ゆうめい]な｛ブランド｝のバッグを欲[ほ]しがっている。", vi: "Chị tôi đang thèm một chiếc túi của thương hiệu nổi tiếng.", dis: ["レシピ", "ルート", "パスワード"], note: "ブランド品[ひん] = hàng hiệu." },
        { w: "デザイン", ctx: "design", pos: "n", lv: "N3", m: "kiểu dáng, thiết kế", ex: "このかばんは｛デザイン｝がおしゃれで、若[わか]い人[ひと]に人気[にんき]がある。", vi: "Chiếc cặp này kiểu dáng thời trang nên được giới trẻ ưa chuộng.", dis: ["カロリー", "パスワード", "スピード"], note: "≈ 形[かたち]や模様[もよう] (hình dáng, hoa văn). デザインする = thiết kế." }
      ]
    },
    {
      title: "Máy tính & internet",
      desc: "Từ IT đơn giản nhưng hay xuất hiện trong bài đọc thông báo và hội thoại. Chú ý **アクセス** có 2 nghĩa, **メッセージ ≈ 伝言[でんごん]**.",
      head: ["Katakana", "Nghĩa", "≈ Tiếng Nhật / cụm hay gặp"],
      compare: [
        ["データ", "dữ liệu", "資料[しりょう]・情報[じょうほう]"],
        ["パスワード", "mật khẩu", "暗証番号[あんしょうばんごう]"],
        ["インストール / ダウンロード", "cài đặt / tải về", "アプリをインストールする"],
        ["アクセス(する)", "truy cập; đường đi tới", "駅[えき]からのアクセス"],
        ["メッセージ", "lời nhắn", "伝言[でんごん]"],
        ["ネット", "internet", "インターネット"]
      ],
      tips: [
        "**アクセス** có 2 nghĩa: truy cập web, và **cách đi đến** một nơi – hay gặp trong quảng cáo khách sạn, bài đọc 情報検索.",
        "**メッセージ ≈ 伝言[でんごん]** – cặp 言い換え. Nghe điện thoại: 「メッセージをお願[ねが]いします」= xin để lại lời nhắn."
      ],
      items: [
        { w: "データ", ctx: "data", pos: "n", lv: "N3", m: "dữ liệu", ex: "パソコンが壊[こわ]れて、大切[たいせつ]な｛データ｝が全部[ぜんぶ]消[き]えてしまった。", vi: "Máy tính hỏng, toàn bộ dữ liệu quan trọng đã bị mất hết.", dis: ["カロリー", "ラッシュ", "スピード"], note: "≈ 資料[しりょう]・情報[じょうほう]" },
        { w: "パスワード", ctx: "password", pos: "n", lv: "N3", m: "mật khẩu", ex: "｛パスワード｝を三回[さんかい]間違[まちが]えたので、ログインできなくなった。", vi: "Nhập sai mật khẩu 3 lần nên tôi không đăng nhập được nữa.", dis: ["レシート", "カロリー", "ブランド"], note: "≈ 暗証番号[あんしょうばんごう] (mã PIN thẻ ngân hàng)." },
        { w: "インストール", ctx: "install", pos: "v", lv: "N3", m: "cài đặt (phần mềm) (〜する)", ex: "新[あたら]しいアプリを｛インストール｝したら、スマホの動[うご]きが遅[おそ]くなった。", vi: "Cài ứng dụng mới xong thì điện thoại chạy chậm hẳn đi.", dis: ["ダイエット", "リラックス", "レンタル"], note: "↔ アンインストール (gỡ cài đặt)." },
        { w: "ダウンロード", ctx: "download", pos: "v", lv: "N3", m: "tải về (〜する)", ex: "申込書[もうしこみしょ]はホームページから｛ダウンロード｝して、印刷[いんさつ]してください。", vi: "Hãy tải đơn đăng ký từ trang web về rồi in ra.", dis: ["リラックス", "ダイエット", "キャンセル"], note: "Bài đọc thông báo hay có: 〜からダウンロードできます." },
        { w: "アクセス", ctx: "access", pos: "v", lv: "N3", m: "truy cập (〜する); đường đi, cách đến (một nơi)", ex: "発売日[はつばいび]に多[おお]くの人[ひと]が一度[いちど]に｛アクセス｝したため、サイトがつながりにくくなった。", vi: "Ngày mở bán, rất nhiều người truy cập cùng lúc nên trang web khó vào.", dis: ["リラックス", "ダイエット", "リフォーム"], note: "Nghĩa 2: **đường đi lại** – 駅[えき]からのアクセスがいい = từ ga đến đó rất tiện." },
        { w: "メッセージ", ctx: "message", pos: "n", lv: "N3", m: "lời nhắn, tin nhắn", ex: "電話[でんわ]に出[で]られなかったので、留守番電話[るすばんでんわ]に｛メッセージ｝を残[のこ]した。", vi: "Vì không nghe máy được nên tôi đã để lại lời nhắn vào hộp thư thoại.", dis: ["レシート", "カロリー", "パスワード"], note: "**≈ 伝言[でんごん]** – hay ra 言い換え." },
        { w: "ネット", ctx: "internet", pos: "n", lv: "N4", m: "mạng, internet", ex: "最近[さいきん]は本[ほん]も服[ふく]も｛ネット｝で買[か]うことが多[おお]い。", vi: "Dạo này tôi thường mua cả sách lẫn quần áo trên mạng.", dis: ["カロリー", "レシピ", "ルール"], note: "= インターネット. ネットで調[しら]べる / 買[か]う; ネットショッピング." }
      ]
    },
    {
      title: "Đánh giá & mức độ",
      desc: "Từ dùng để **nhận xét, đánh giá** – hay ra ở 文脈規定 và 用法. Chú ý các tính từ đuôi **な**: シンプルな・ユニークな・ラッキーな.",
      head: ["Katakana", "Nghĩa", "≈ Tiếng Nhật / cụm hay gặp"],
      compare: [
        ["シンプル(な)", "đơn giản, giản dị", "単純[たんじゅん]・飾[かざ]りがない"],
        ["ユニーク(な)", "độc đáo, ngộ nghĩnh", "個性的[こせいてき]・面白[おもしろ]い"],
        ["ショック", "cú sốc", "ショックを受[う]ける"],
        ["ラッキー(な)", "may mắn", "運[うん]がいい"],
        ["プラス ↔ マイナス", "có lợi ↔ bất lợi", "〜にプラスになる"],
        ["ベスト / トップ", "tốt nhất / đứng đầu", "ベストを尽[つ]くす・一番[いちばん]"],
        ["レベル", "trình độ, mức độ", "水準[すいじゅん]"]
      ],
      tips: [
        "**プラスになる ≈ 役[やく]に立[た]つ**, **マイナスになる ≈ 悪[わる]い影響[えいきょう]がある** – プラス/マイナス dùng cho **ảnh hưởng tốt/xấu**, không chỉ phép tính.",
        "Tính từ đuôi な: **シンプルな・ユニークな・ラッキーな・スマートな** – nhớ thêm な khi đứng trước danh từ.",
        "**ベスト** đi với **尽[つ]くす** (cố hết sức); **トップ** chỉ **thứ hạng số 1** (トップの成績[せいせき], トップになる)."
      ],
      items: [
        { w: "シンプル", ctx: "simple", pos: "na", lv: "N3", m: "đơn giản, giản dị (〜な)", ex: "彼女[かのじょ]はいつも白[しろ]や黒[くろ]の｛シンプル｝な服[ふく]を着[き]ている。", vi: "Cô ấy lúc nào cũng mặc đồ giản dị màu trắng hoặc đen.", dis: ["カラフル", "ハンサム", "ラッキー"], note: "≈ 単純[たんじゅん]・飾[かざ]りがない. シンプルな料理[りょうり] = món ăn đơn giản." },
        { w: "ユニーク", ctx: "unique", pos: "na", lv: "N3", m: "độc đáo, lạ và thú vị (〜な)", ex: "彼[かれ]はいつも｛ユニーク｝なアイデアを出[だ]して、みんなを驚[おどろ]かせる。", vi: "Anh ấy luôn đưa ra những ý tưởng độc đáo khiến mọi người bất ngờ.", dis: ["ハンサム", "ラッキー", "カラフル"], note: "Bẫy: tiếng Nhật thường dùng = **độc đáo, ngộ nghĩnh** (≈ 個性的[こせいてき]・面白[おもしろ]い), ít khi là \"duy nhất\"." },
        { w: "ショック", ctx: "shock", pos: "n", lv: "N3", m: "cú sốc, sốc", ex: "大好[だいす]きだった店[みせ]が閉店[へいてん]すると聞[き]いて、｛ショック｝を受[う]けた。", vi: "Nghe tin quán mình rất thích sắp đóng cửa, tôi bị sốc.", dis: ["レシート", "カロリー", "スピード"], note: "ショックを受[う]ける / ショックだ. ≈ 衝撃[しょうげき]" },
        { w: "ラッキー", ctx: "lucky", pos: "na", lv: "N3", m: "may mắn (〜な)", ex: "駅[えき]に着[つ]いたらすぐ電車[でんしゃ]が来[き]て、｛ラッキー｝だった。", vi: "Vừa đến ga là tàu tới ngay, may thật.", dis: ["ハンサム", "シンプル", "カラフル"], note: "≈ 運[うん]がいい・ついている. ↔ アンラッキー." },
        { w: "ベスト", ctx: "best", pos: "n", lv: "N3", m: "tốt nhất; hết sức mình (ベストを尽くす)", ex: "結果[けっか]はわからないが、試合[しあい]では｛ベスト｝を尽[つ]くしたい。", vi: "Không biết kết quả ra sao, nhưng trong trận đấu tôi muốn cố gắng hết sức.", dis: ["マイナス", "ミス", "レシート"], note: "ベストを尽[つ]くす ≈ 全力[ぜんりょく]を出[だ]す." },
        { w: "プラス", ctx: "plus", pos: "n", lv: "N3", m: "có lợi, điểm cộng; cộng thêm", pair: "マイナス", ex: "留学[りゅうがく]の経験[けいけん]は、将来[しょうらい]の仕事[しごと]にきっと｛プラス｝になる。", vi: "Kinh nghiệm du học chắc chắn sẽ có ích cho công việc sau này.", dis: ["レシート", "パスワード", "ラッシュ"], note: "〜にプラスになる ≈ 役[やく]に立[た]つ." },
        { w: "マイナス", ctx: "minus", pos: "n", lv: "N3", m: "bất lợi, ảnh hưởng xấu; âm (nhiệt độ)", pair: "プラス", ex: "夜更[よふ]かしは、体[からだ]にとって｛マイナス｝になることが多[おお]い。", vi: "Thức khuya thường gây hại cho cơ thể.", dis: ["プラス", "レシピ", "ブランド"], note: "マイナス5度[ど] = âm 5 độ. 〜にマイナスだ ≈ 悪[わる]い影響[えいきょう]がある." },
        { w: "トップ", ctx: "top", pos: "n", lv: "N3", m: "đứng đầu, hạng nhất", ex: "彼女[かのじょ]はクラスで｛トップ｝の成績[せいせき]で卒業[そつぎょう]した。", vi: "Cô ấy tốt nghiệp với thành tích đứng đầu lớp.", dis: ["ラッシュ", "レシピ", "ミス"], note: "≈ 一番[いちばん]・首位[しゅい]. トップニュース = tin hàng đầu." },
        { w: "レベル", ctx: "level", pos: "n", lv: "N3", m: "trình độ, mức độ", ex: "この大学[だいがく]は、研究[けんきゅう]の｛レベル｝が高[たか]いことで有名[ゆうめい]だ。", vi: "Trường đại học này nổi tiếng vì trình độ nghiên cứu cao.", dis: ["カロリー", "レシート", "マナー"], note: "≈ 水準[すいじゅん]・程度[ていど]. レベルアップ = nâng cao trình độ." }
      ]
    },
    {
      title: "Từ trừu tượng: cơ hội, nhịp độ, ấn tượng",
      desc: "Nhóm từ \"khó dịch\" nhưng dùng rất nhiều trong hội thoại và bài đọc. Học theo cặp dễ nhầm: **チャンス / タイミング**, **ペース / スピード**.",
      head: ["Katakana", "Nghĩa", "≈ Tiếng Nhật / cụm hay gặp"],
      compare: [
        ["チャンス", "cơ hội", "機会[きかい]"],
        ["タイミング", "thời điểm", "ちょうどいい時[とき]"],
        ["ペース / スピード", "nhịp độ / tốc độ", "調子[ちょうし] / 速度[そくど]"],
        ["イメージ", "hình ảnh, ấn tượng", "印象[いんしょう]・想像[そうぞう]"],
        ["テーマ", "chủ đề", "主題[しゅだい]"],
        ["ポイント", "ý chính", "要点[ようてん]"],
        ["タイプ", "kiểu, loại", "種類[しゅるい]・型[かた]"]
      ],
      tips: [
        "**チャンス** = cơ hội (thường tốt, hiếm có): チャンスが**ある/ない**, チャンスを**逃[のが]す**. **タイミング** = đúng lúc hay không: タイミングが**いい/悪[わる]い**.",
        "**ペース** là nhịp độ đều (仕事[しごと]のペース, 自分[じぶん]のペース); **スピード** là tốc độ (車[くるま]のスピード, スピードを出[だ]す).",
        "Đề nghe hay hỏi 「話[はなし]の**ポイント**は何[なん]ですか」 – tức là hỏi ý chính."
      ],
      items: [
        { w: "チャンス", ctx: "chance", pos: "n", lv: "N3", m: "cơ hội", syn: "chance", ex: "留学[りゅうがく]できる｛チャンス｝があれば、ぜひ挑戦[ちょうせん]したい。", vi: "Nếu có cơ hội đi du học, tôi nhất định muốn thử sức.", dis: ["ショック", "ミス", "カロリー"], note: "≈ 機会[きかい]・好機[こうき]. チャンスを逃[のが]す = bỏ lỡ cơ hội." },
        { w: "タイミング", ctx: "timing", pos: "n", lv: "N3", m: "thời điểm, đúng lúc", syn: "chance", ex: "話[はな]しかけようと思[おも]ったが、｛タイミング｝が悪[わる]くて言[い]えなかった。", vi: "Tôi định bắt chuyện nhưng không đúng lúc nên đã không nói được.", dis: ["バランス", "カロリー", "レシピ"], note: "タイミングがいい / 悪[わる]い ≈ ちょうどいい時[とき]だ / 時[とき]が悪[わる]い." },
        { w: "ペース", ctx: "pace", pos: "n", lv: "N3", m: "nhịp độ, tốc độ (đều đặn)", syn: "speed", ex: "マラソンでは、最初[さいしょ]から無理[むり]をしないで、自分[じぶん]の｛ペース｝で走[はし]ることが大切[たいせつ]だ。", vi: "Trong chạy marathon, quan trọng là không cố quá sức ngay từ đầu mà chạy theo nhịp của mình.", dis: ["レシート", "ショック", "ラッシュ"], note: "≈ 速[はや]さ・調子[ちょうし]. マイペース = làm theo nhịp riêng, không để ý người khác." },
        { w: "イメージ", ctx: "image", pos: "v", lv: "N3", m: "hình ảnh, ấn tượng; hình dung (〜する)", ex: "実際[じっさい]に行[い]ってみると、京都[きょうと]は思[おも]っていた｛イメージ｝とずいぶん違[ちが]った。", vi: "Đến tận nơi mới thấy Kyoto khác khá nhiều so với hình dung của tôi.", dis: ["カロリー", "パスワード", "レシート"], note: "≈ 印象[いんしょう]. イメージする ≈ 想像[そうぞう]する. イメージチェンジ (イメチェン) = thay đổi phong cách." },
        { w: "テーマ", ctx: "Thema (tiếng Đức)", pos: "n", lv: "N3", m: "chủ đề, đề tài", ex: "今年[ことし]のスピーチ大会[たいかい]の｛テーマ｝は「環境[かんきょう]」です。", vi: "Chủ đề của cuộc thi hùng biện năm nay là \"môi trường\".", dis: ["ルール", "カロリー", "レシート"], note: "≈ 主題[しゅだい]・題[だい]. Gốc tiếng Đức nên đọc là テーマ (không phải \"theme\")." },
        { w: "ポイント", ctx: "point – ý chính", pos: "n", lv: "N3", m: "điểm chính, điểm quan trọng", ex: "説明[せつめい]が長[なが]すぎて、何[なに]が｛ポイント｝なのかよくわからない。", vi: "Giải thích dài quá nên không rõ đâu là ý chính.", dis: ["レシート", "カロリー", "ラッシュ"], note: "≈ 要点[ようてん]・大切[たいせつ]なところ. Nghĩa khác: điểm tích luỹ (nhóm \"Mua sắm\")." },
        { w: "タイプ", ctx: "type", pos: "n", lv: "N3", m: "kiểu, loại; mẫu người (mình thích)", ex: "彼[かれ]は優[やさ]しくて面白[おもしろ]い人[ひと]だけど、私[わたし]の好[す]きな｛タイプ｝ではない。", vi: "Anh ấy là người tốt bụng và vui tính, nhưng không phải mẫu người tôi thích.", dis: ["レシピ", "パスワード", "ルート"], note: "≈ 種類[しゅるい]・型[かた]. 〜タイプの人[ひと] = kiểu người…" }
      ]
    },
    {
      title: "Sự kiện & tập thể",
      desc: "Hay gặp trong bài đọc **情報検索** (tờ thông báo sự kiện, tuyển tình nguyện viên) và hội thoại ở trường, công ty.",
      head: ["Katakana", "Nghĩa", "≈ Tiếng Nhật / cụm hay gặp"],
      compare: [
        ["イベント", "sự kiện", "行事[ぎょうじ]・催[もよお]し"],
        ["キャンペーン", "đợt khuyến mãi; chiến dịch", "〜キャンペーン中[ちゅう]"],
        ["コンテスト", "cuộc thi", "コンクール・大会[たいかい]"],
        ["ボランティア", "tình nguyện", "お金[かね]をもらわずに手伝[てつだ]う"],
        ["グループ / メンバー / リーダー", "nhóm / thành viên / trưởng nhóm", "仲間[なかま]・まとめ役[やく]"],
        ["コミュニケーション", "giao tiếp", "話[はな]し合[あ]い・交流[こうりゅう]"],
        ["スピーチ", "bài phát biểu", "スピーチ大会[たいかい]"]
      ],
      tips: [
        "Bài đọc 情報検索 rất hay có **イベント・キャンペーン・ボランティア募集[ぼしゅう]・参加費[さんかひ]** – đọc kỹ điều kiện tham gia.",
        "**ボランティア** = không nhận tiền; đừng nhầm với **アルバイト** (làm thêm có lương).",
        "**キャンペーン中[ちゅう]** = đang có đợt khuyến mãi → thường kèm 割引[わりびき], ポイント2倍[ばい], プレゼント."
      ],
      items: [
        { w: "イベント", ctx: "event", pos: "n", lv: "N3", m: "sự kiện", ex: "週末[しゅうまつ]、駅前[えきまえ]の広場[ひろば]で子供[こども]向[む]けの｛イベント｝が開[ひら]かれる。", vi: "Cuối tuần, ở quảng trường trước ga sẽ tổ chức sự kiện dành cho trẻ em.", dis: ["レシート", "パスワード", "カロリー"], note: "≈ 行事[ぎょうじ]・催[もよお]し" },
        { w: "キャンペーン", ctx: "campaign", pos: "n", lv: "N3", m: "đợt khuyến mãi; chiến dịch", ex: "今月[こんげつ]は｛キャンペーン｝中[ちゅう]なので、新[あたら]しく会員[かいいん]になるとポイントが二倍[にばい]になる。", vi: "Tháng này đang có đợt khuyến mãi nên đăng ký hội viên mới sẽ được gấp đôi điểm.", dis: ["ダイエット", "トレーニング", "ラッシュ"], note: "Thường là **đợt khuyến mãi** của cửa hàng, hoặc **chiến dịch** tuyên truyền (交通安全[こうつうあんぜん]キャンペーン)." },
        { w: "コンテスト", ctx: "contest", pos: "n", lv: "N3", m: "cuộc thi", ex: "写真[しゃしん]の｛コンテスト｝に応募[おうぼ]したら、二位[にい]に選[えら]ばれた。", vi: "Tôi gửi bài dự thi ảnh và được chọn giải nhì.", dis: ["レシート", "マナー", "ショック"], note: "≈ コンクール・大会[たいかい]" },
        { w: "ボランティア", ctx: "volunteer", pos: "n", lv: "N3", m: "hoạt động tình nguyện; tình nguyện viên", ex: "大学生[だいがくせい]のとき、週末[しゅうまつ]は子供[こども]たちに勉強[べんきょう]を教[おし]える｛ボランティア｝をしていた。", vi: "Hồi sinh viên, cuối tuần tôi đi tình nguyện dạy học cho trẻ em.", dis: ["レシート", "ダイエット", "クレーム"], note: "Không nhận tiền – khác **アルバイト** (làm thêm có lương)." },
        { w: "グループ", ctx: "group", pos: "n", lv: "N4", m: "nhóm", ex: "クラスを五人[ごにん]ずつの｛グループ｝に分[わ]けて、話[はな]し合[あ]いをした。", vi: "Chia lớp thành các nhóm 5 người để thảo luận.", dis: ["レシピ", "サイズ", "ルート"], note: "≈ 集団[しゅうだん]・班[はん]" },
        { w: "リーダー", ctx: "leader", pos: "n", lv: "N3", m: "người lãnh đạo, trưởng nhóm", ex: "彼[かれ]はみんなの意見[いけん]をよく聞[き]いてまとめてくれる、いい｛リーダー｝だ。", vi: "Anh ấy là trưởng nhóm tốt, biết lắng nghe ý kiến mọi người và tổng hợp lại.", dis: ["レシピ", "ブランド", "パスワード"], note: "≈ 指導者[しどうしゃ]・まとめ役[やく]. リーダーシップ = khả năng lãnh đạo." },
        { w: "メンバー", ctx: "member", pos: "n", lv: "N3", m: "thành viên", ex: "来月[らいげつ]から、新[あたら]しい｛メンバー｝が二人[ふたり]チームに加[くわ]わる。", vi: "Từ tháng sau, sẽ có hai thành viên mới gia nhập đội.", dis: ["レシート", "カロリー", "レシピ"], note: "≈ 一員[いちいん]・仲間[なかま]" },
        { w: "コミュニケーション", ctx: "communication", pos: "n", lv: "N3", m: "giao tiếp, trò chuyện trao đổi", ex: "家族[かぞく]と話[はな]す時間[じかん]を増[ふ]やして、｛コミュニケーション｝を大切[たいせつ]にしている。", vi: "Tôi dành thêm thời gian nói chuyện với gia đình, coi trọng việc giao tiếp.", dis: ["カロリー", "パスワード", "ラッシュ"], note: "コミュニケーションをとる = giao tiếp, trò chuyện. ≈ 話[はな]し合[あ]い・交流[こうりゅう]" },
        { w: "スピーチ", ctx: "speech", pos: "n", lv: "N3", m: "bài phát biểu, bài nói", ex: "結婚式[けっこんしき]で友人[ゆうじん]代表[だいひょう]として｛スピーチ｝をすることになり、緊張[きんちょう]している。", vi: "Tôi sẽ phát biểu với tư cách đại diện bạn bè trong lễ cưới nên đang hồi hộp.", dis: ["ダイエット", "レンタル", "クレーム"], note: "スピーチ大会[たいかい] = cuộc thi hùng biện. ≈ 演説[えんぜつ] (trang trọng hơn)." }
      ]
    },
    {
      title: "Du lịch & giao thông",
      desc: "Hội thoại ở khách sạn, sân bay, nhà ga trong **聴解**. Bẫy: **フロント** = quầy lễ tân, không phải \"phía trước\".",
      head: ["Katakana", "Nghĩa", "≈ Tiếng Nhật / cụm hay gặp"],
      compare: [
        ["ツアー", "tour du lịch", "団体旅行[だんたいりょこう]"],
        ["ガイド", "hướng dẫn (viên)", "案内[あんない]"],
        ["チェックイン ↔ チェックアウト", "nhận phòng ↔ trả phòng", "ホテル・空港[くうこう]"],
        ["フロント", "quầy lễ tân", "受付[うけつけ]"],
        ["ルート", "lộ trình", "道順[みちじゅん]・経路[けいろ]"],
        ["ラッシュ", "giờ cao điểm", "混[こ]む時間[じかん]"],
        ["スピード", "tốc độ", "速度[そくど]"]
      ],
      tips: [
        "**フロント** khách sạn = 受付[うけつけ]; đừng dịch là \"phía trước\".",
        "Nghe thông báo ở ga, khách sạn: **チェックインは〜時[じ]から**, **朝[あさ]のラッシュ**, **ルートを変[か]える** – thường là thông tin để chọn đáp án."
      ],
      items: [
        { w: "ツアー", ctx: "tour", pos: "n", lv: "N3", m: "tour du lịch (theo đoàn)", ex: "初[はじ]めての海外旅行[かいがいりょこう]なので、ガイドがつく｛ツアー｝に申[もう]し込[こ]んだ。", vi: "Vì là lần đầu đi du lịch nước ngoài nên tôi đăng ký tour có hướng dẫn viên.", dis: ["ラッシュ", "ルート", "レシピ"], note: "≈ 団体旅行[だんたいりょこう]. ツアーに参加[さんか]する / 申[もう]し込[こ]む." },
        { w: "ガイド", ctx: "guide", pos: "n", lv: "N3", m: "hướng dẫn viên; sự hướng dẫn", ex: "博物館[はくぶつかん]では、｛ガイド｝の人[ひと]が展示[てんじ]について詳[くわ]しく説明[せつめい]してくれた。", vi: "Ở bảo tàng, hướng dẫn viên đã giải thích chi tiết về các hiện vật trưng bày.", dis: ["ブランド", "ラッシュ", "レシート"], note: "≈ 案内[あんない](する人[ひと]). ガイドブック = sách hướng dẫn du lịch." },
        { w: "チェックイン", ctx: "check-in", pos: "v", lv: "N3", m: "làm thủ tục nhận phòng / lên máy bay (〜する)", pair: "チェックアウト", ex: "ホテルには午後[ごご]三時[さんじ]から｛チェックイン｝できます。", vi: "Có thể nhận phòng khách sạn từ 3 giờ chiều.", dis: ["インストール", "ダイエット", "リサイクル"], note: "↔ **チェックアウト** (trả phòng). ≈ 宿泊[しゅくはく]の手続[てつづ]き" },
        { w: "フロント", ctx: "front desk", pos: "n", lv: "N3", m: "quầy lễ tân (khách sạn)", ex: "部屋[へや]の鍵[かぎ]は、出[で]かけるときに｛フロント｝に預[あず]けてください。", vi: "Khi ra ngoài, xin hãy gửi chìa khoá phòng ở quầy lễ tân.", dis: ["ルート", "ラッシュ", "データ"], note: "Bẫy: **フロント = 受付[うけつけ]** (lễ tân), không phải \"phía trước\" (前[まえ])." },
        { w: "ルート", ctx: "route", pos: "n", lv: "N3", m: "lộ trình, tuyến đường", ex: "渋滞[じゅうたい]を避[さ]けるために、いつもと違[ちが]う｛ルート｝で空港[くうこう]へ向[む]かった。", vi: "Để tránh tắc đường, tôi đi đến sân bay theo một lộ trình khác mọi khi.", dis: ["レシート", "ブランド", "カロリー"], note: "≈ 道順[みちじゅん]・経路[けいろ]" },
        { w: "ラッシュ", ctx: "rush hour", pos: "n", lv: "N3", m: "giờ cao điểm; cảnh đổ xô", ex: "朝[あさ]の｛ラッシュ｝を避[さ]けて、毎日[まいにち]七時前[しちじまえ]に家[いえ]を出[で]ている。", vi: "Để tránh giờ cao điểm buổi sáng, ngày nào tôi cũng ra khỏi nhà trước 7 giờ.", dis: ["レシピ", "ブランド", "サイン"], note: "= ラッシュアワー ≈ 混雑[こんざつ]する時間[じかん]. 帰省[きせい]ラッシュ = cảnh đổ xô về quê." },
        { w: "スピード", ctx: "speed", pos: "n", lv: "N3", m: "tốc độ", syn: "speed", ex: "雨[あめ]の日[ひ]は道[みち]がすべりやすいので、車[くるま]の｛スピード｝を落[お]としてください。", vi: "Ngày mưa đường trơn, xin hãy giảm tốc độ xe.", dis: ["レシピ", "パスワード", "マナー"], note: "≈ 速度[そくど]・速[はや]さ. スピードを出[だ]す (chạy nhanh) ↔ 落[お]とす (giảm tốc)." }
      ]
    },
    {
      title: "Nghĩa khác tiếng Anh (bẫy)",
      desc: "Những từ **nghe giống tiếng Anh nhưng nghĩa đã khác** (hoặc là từ Nhật tự chế – 和製英語[わせいえいご]). Nếu dịch theo tiếng Anh sẽ chọn sai ngay.",
      head: ["Katakana", "Nghĩa đúng trong tiếng Nhật", "≈ Tiếng Nhật / tiếng Anh gốc"],
      compare: [
        ["クレーム", "phàn nàn, khiếu nại", "苦情[くじょう] (≠ claim)"],
        ["マンション", "căn hộ chung cư", "≠ mansion (biệt thự)"],
        ["サイン", "chữ ký", "署名[しょめい] (≠ biển báo)"],
        ["スマート(な)", "thon gọn, mảnh mai", "≠ smart (thông minh)"],
        ["カンニング", "quay cóp khi thi", "≠ cunning (xảo quyệt)"],
        ["バイク", "xe máy", "≠ bike (xe đạp = 自転車[じてんしゃ])"],
        ["リフォーム", "sửa sang nhà", "≠ reform (cải cách)"],
        ["マスコミ", "báo chí, truyền thông", "報道機関[ほうどうきかん]"],
        ["ホーム", "sân ga", "プラットホーム"],
        ["コンセント", "ổ cắm điện", "≠ consent"]
      ],
      tips: [
        "**クレーム ≈ 苦情[くじょう]**: クレームをつける / クレームが来[く]る. Hay xuất hiện trong hội thoại cửa hàng, công ty.",
        "**スマート** nói về người = **thon gọn, dáng đẹp**; muốn khen \"thông minh\" phải dùng 頭[あたま]がいい / 賢[かしこ]い.",
        "Ở nhà ga, **ホーム** = sân ga (〜番線[ばんせん]のホーム), không phải \"nhà\"."
      ],
      items: [
        { w: "クレーム", ctx: "claim", pos: "n", lv: "N3", m: "lời phàn nàn, khiếu nại", ex: "料理[りょうり]がなかなか来[こ]なかったので、客[きゃく]が店員[てんいん]に｛クレーム｝をつけた。", vi: "Đồ ăn mãi không ra nên khách đã phàn nàn với nhân viên.", dis: ["サイン", "レシート", "バランス"], note: "**≈ 苦情[くじょう]** (≠ claim \"đòi quyền lợi\"). クレームをつける / 言[い]う." },
        { w: "マンション", ctx: "mansion", pos: "n", lv: "N3", m: "căn hộ chung cư (cao tầng, kiên cố)", ex: "駅[えき]の近[ちか]くにある｛マンション｝の十階[じゅっかい]に住[す]んでいる。", vi: "Tôi sống ở tầng 10 của một toà chung cư gần ga.", dis: ["レシート", "ブランド", "ルート"], note: "≠ mansion (biệt thự). **アパート** = nhà cho thuê thấp tầng, thường rẻ hơn." },
        { w: "サイン", ctx: "sign", pos: "v", lv: "N3", m: "chữ ký; ký tên (〜する)", ex: "契約書[けいやくしょ]の内容[ないよう]を確認[かくにん]して、ここに｛サイン｝をお願[ねが]いします。", vi: "Xin hãy kiểm tra nội dung hợp đồng rồi ký vào đây.", dis: ["クレーム", "カロリー", "レシピ"], note: "**≈ 署名[しょめい]**. Chữ ký của người nổi tiếng cũng là サイン. Biển báo thì là 看板[かんばん]・標識[ひょうしき]." },
        { w: "スマート", ctx: "smart", pos: "na", lv: "N3", m: "thon gọn, mảnh mai; lịch lãm (〜な)", ex: "彼女[かのじょ]はダイエットに成功[せいこう]して、ずいぶん｛スマート｝になった。", vi: "Cô ấy giảm cân thành công nên trông thon gọn hẳn.", dis: ["ラッキー", "カラフル", "ユニーク"], note: "≠ smart (thông minh = 頭[あたま]がいい). Riêng スマホ (smartphone) thì vẫn là \"thông minh\"." },
        { w: "カンニング", ctx: "cunning", pos: "v", lv: "N3", m: "gian lận khi thi, quay cóp (〜する)", ex: "試験中[しけんちゅう]に｛カンニング｝をした学生[がくせい]は、その科目[かもく]が不合格[ふごうかく]になる。", vi: "Sinh viên quay cóp trong giờ thi sẽ bị đánh trượt môn đó.", dis: ["リラックス", "ダイエット", "レンタル"], note: "≠ cunning (xảo quyệt = ずるい). ≈ 試験[しけん]で不正[ふせい]をすること." },
        { w: "バイク", ctx: "motorbike", pos: "n", lv: "N3", m: "xe máy, mô tô", ex: "｛バイク｝に乗[の]るときは、必[かなら]ずヘルメットをかぶってください。", vi: "Khi đi xe máy, nhất định phải đội mũ bảo hiểm.", dis: ["ルート", "ブランド", "レシピ"], note: "≠ bike (xe đạp = 自転車[じてんしゃ]). ≈ オートバイ." },
        { w: "リフォーム", ctx: "reform", pos: "v", lv: "N3", m: "sửa sang, cải tạo nhà (〜する)", ex: "家[いえ]が古[ふる]くなったので、台所[だいどころ]とお風呂[ふろ]を｛リフォーム｝した。", vi: "Nhà đã cũ nên tôi sửa sang lại bếp và phòng tắm.", dis: ["ダウンロード", "リラックス", "キャンセル"], note: "≠ reform (cải cách = 改革[かいかく]). ≈ 改装[かいそう]・修理[しゅうり]." },
        { w: "マスコミ", ctx: "mass communication", pos: "n", lv: "N3", m: "giới truyền thông, báo chí", ex: "その事件[じけん]は｛マスコミ｝に大[おお]きく取[と]り上[あ]げられ、日本中[にほんじゅう]で話題[わだい]になった。", vi: "Vụ việc đó được báo chí đưa tin rầm rộ và trở thành đề tài bàn tán khắp Nhật Bản.", dis: ["レシピ", "カロリー", "ラッシュ"], note: "Viết tắt của mass communication, nhưng nghĩa là **báo chí, đài truyền hình** (≈ メディア・報道機関[ほうどうきかん])." },
        { w: "ホーム", ctx: "platform", pos: "n", lv: "N3", m: "sân ga", ex: "まもなく、三番線[さんばんせん]の｛ホーム｝に電車[でんしゃ]がまいります。", vi: "Tàu sắp đến sân ga số 3.", dis: ["フロント", "ルート", "ロビー"], note: "Ở nhà ga, **ホーム** = プラットホーム (sân ga), không phải \"nhà\". ホームページ = trang web; 老人[ろうじん]ホーム = viện dưỡng lão." },
        { w: "コンセント", ctx: "concentric plug (Nhật chế)", pos: "n", lv: "N3", m: "ổ cắm điện", ex: "スマホを充電[じゅうでん]したいんですが、この近[ちか]くに｛コンセント｝はありますか。", vi: "Tôi muốn sạc điện thoại, gần đây có ổ cắm điện không ạ?", dis: ["レシピ", "マナー", "カロリー"], note: "≠ consent (đồng ý). Từ Nhật tự chế (和製英語[わせいえいご])." }
      ]
    }
  ],
  tips: [
    { h: "Đoán nghĩa Katakana qua âm", li: [
      "Đọc to và bỏ bớt nguyên âm thêm vào: スケジュール → schedule, パスワード → password. **ー** = nguyên âm dài (thường là -er/-ar/-or: コンピューター → computer), **ッ** = phụ âm bị nhấn (チェック → check).",
      "**ラ行** thay cho cả r và l (ルール → rule, レベル → level); **バ行** có thể là b hoặc v (ベテラン → veteran, イベント → event).",
      "Nhiều từ bị **rút gọn**: スマホ (smartphone), パソコン (personal computer), コンビニ (convenience store), エアコン (air conditioner), マスコミ (mass communication).",
      "Nhưng **đừng tin hoàn toàn tiếng Anh**: クレーム, マンション, スマート, カンニング, フロント… nghĩa đã khác – xem nhóm cuối. Một số từ gốc tiếng Đức: テーマ, エネルギー, アルバイト."
    ] },
    { h: "Katakana trong đề thi", li: [
      "**言い換え (問題4)**: đáp án thường là từ Hán/thuần Nhật tương đương – học cột thứ 3 trong bảng: キャンセル ≈ 取[と]り消[け]し, メッセージ ≈ 伝言[でんごん], アイデア ≈ 考[かんが]え, ミス ≈ 間違[まちが]い.",
      "**文脈規定**: nhìn **cụm từ đi kèm** – ストレスが**たまる**, ベストを**尽[つ]くす**, チャンスを**逃[のが]す**, スピードを**落[お]とす**, ポイントが**たまる**.",
      "**聴解**: Katakana thường là việc phải làm tiếp theo (チェックする, キャンセルする, メッセージを残[のこ]す) – câu hỏi 課題理解 hay hỏi \"người này sẽ làm gì tiếp\". Nghe nhanh nên hãy tập **đọc to** từng từ để nhận ra âm."
    ] }
  ]
};
