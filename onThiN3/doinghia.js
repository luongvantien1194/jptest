// Tính từ & cặp từ đối nghĩa – N3
window.N3_TOPIC = {
  key: "doinghia",
  short: "Đối nghĩa",
  title: "対義語 Tính từ & từ đối nghĩa",
  kind: "vocab",
  // Nghĩa của các từ trái nghĩa không có mục riêng trong chủ đề
  pairMeans: {
    "冷たい": "lạnh (vật, đồ uống); lạnh lùng", "涼しい": "mát mẻ", "濃い": "đậm, đặc (vị, màu)",
    "厳しい": "nghiêm khắc", "安い": "rẻ", "低い": "thấp", "粗い": "thô, to hạt", "大まか": "đại khái, sơ lược",
    "寒い": "lạnh (thời tiết)", "遅い": "muộn (thời điểm); chậm (tốc độ)", "簡単": "đơn giản, dễ", "不利": "bất lợi",
    "貧しい": "nghèo, nghèo nàn", "抽象的": "trừu tượng", "主観的": "chủ quan", "楽": "nhàn, thoải mái",
    "得る": "có được, đạt được", "捨てる": "vứt bỏ", "反対": "phản đối", "失敗": "thất bại", "結果": "kết quả",
    "短所": "nhược điểm", "輸出": "xuất khẩu", "減少": "sự giảm sút", "現実": "hiện thực", "辛い": "cay",
    "権利": "quyền, quyền lợi"
  },
  intro: "Đề N3 rất thích đặt **từ trái nghĩa làm đáp án nhiễu** ở phần 文脈規定, và hỏi **1 từ có nhiều từ trái nghĩa** (薄い ↔ 厚い / 濃い). Học theo **cụm từ** (薄いコーヒー, 甘い親) thay vì học từ đơn.",
  groups: [
    {
      title: "Kích thước · độ sâu · độ sắc",
      desc: "Tính từ い mô tả hình dạng vật. Chú ý **細い** (mảnh, nhỏ – đường kính) khác **細かい** (nhỏ li ti, chi tiết).",
      items: [
        { w: "太[ふと]い", pos: "i", lv: "N4", m: "to, dày (đường kính), mập", pair: "細[ほそ]い", ex: "このペンは線[せん]が｛太[ふと]い｝ので、遠[とお]くからでもよく見[み]える。", vi: "Bút này nét đậm (to) nên nhìn từ xa cũng rõ.", dis: ["細い", "浅い", "鈍い"] },
        { w: "細[ほそ]い", pos: "i", lv: "N4", m: "mảnh, thon, nhỏ (đường kính)", pair: "太[ふと]い", ex: "彼女[かのじょ]は指[ゆび]が｛細[ほそ]く｝て長[なが]い。", vi: "Cô ấy có ngón tay thon dài.", dis: ["太い", "浅い", "粗い"] },
        { w: "厚[あつ]い", pos: "i", lv: "N4", m: "dày (độ dày)", pair: "薄[うす]い", ex: "外[そと]はとても寒[さむ]いから、｛厚[あつ]い｝コートを着[き]ていきなさい。", vi: "Bên ngoài rất lạnh, hãy mặc áo khoác dày vào.", dis: ["薄い", "濃い", "浅い"] },
        { w: "深[ふか]い", pos: "i", lv: "N3", m: "sâu", pair: "浅[あさ]い", ex: "この湖[みずうみ]は｛深[ふか]い｝ので、泳[およ]ぐのは危険[きけん]だ。", vi: "Hồ này sâu nên bơi rất nguy hiểm.", dis: ["浅い", "細い", "粗い"] },
        { w: "浅[あさ]い", pos: "i", lv: "N3", m: "nông, cạn", pair: "深[ふか]い", ex: "この川[かわ]は｛浅[あさ]い｝から、子供[こども]でも安全[あんぜん]に遊[あそ]べる。", vi: "Sông này nông nên trẻ con cũng chơi an toàn được.", dis: ["深い", "鋭い", "濃い"], note: "Nghĩa bóng: **経験が浅い** = ít kinh nghiệm." },
        { w: "鋭[するど]い", pos: "i", lv: "N3", m: "sắc, nhọn; nhạy bén (勘が鋭い)", pair: "鈍[にぶ]い", ex: "このナイフは｛鋭[するど]い｝ので、気[き]をつけて使[つか]ってください。", vi: "Con dao này sắc, hãy cẩn thận khi dùng.", dis: ["鈍い", "浅い", "粗い"] },
        { w: "鈍[にぶ]い", pos: "i", lv: "N3", m: "cùn; chậm chạp, kém nhạy", pair: "鋭[するど]い", ex: "運動神経[うんどうしんけい]が｛鈍[にぶ]く｝て、スポーツは苦手[にがて]だ。", vi: "Phản xạ vận động kém nên tôi dở thể thao.", dis: ["鋭い", "細かい", "濃い"] }
      ]
    },
    {
      title: "Cảm giác: cứng/mềm · nóng/lạnh",
      desc: "**暖かい ↔ 涼しい** (khí hậu), **温かい ↔ 冷たい** (vật, lòng người), **熱い ↔ ぬるい / 冷たい** (nhiệt độ vật).",
      items: [
        { w: "硬[かた]い", pos: "i", lv: "N3", m: "cứng (固い・堅い・硬い)", pair: "柔[やわ]らかい", ex: "このパンは古[ふる]くて｛硬[かた]く｝なってしまった。", vi: "Bánh mì này cũ nên đã bị cứng.", dis: ["柔らかい", "濃い", "鈍い"], note: "**固い** (chắc: 固い約束), **堅い** (vững, cứng nhắc: 堅い話), **硬い** (cứng vật lý: 硬い石)." },
        { w: "柔[やわ]らかい", pos: "i", lv: "N3", m: "mềm", pair: "硬[かた]い", ex: "このお肉[にく]はとても｛柔[やわ]らかく｝て、おいしい。", vi: "Miếng thịt này rất mềm và ngon.", dis: ["硬い", "鋭い", "粗い"] },
        { w: "温[あたた]かい", alt: ["ぬるい"], pos: "i", lv: "N4", m: "ấm (vật, đồ ăn, tình cảm)", pair: "冷[つめ]たい", ex: "｛温[あたた]かい｝スープを飲[の]んで、体[からだ]が温[あたた]まった。", vi: "Uống súp ấm, cơ thể ấm lên.", dis: ["冷たい", "涼しい", "ぬるい"] },
        { w: "暖[あたた]かい", alt: ["寒い"], pos: "i", lv: "N4", m: "ấm áp (thời tiết, không khí)", pair: "涼[すず]しい", ex: "春[はる]になって、｛暖[あたた]かい｝日[ひ]が続[つづ]いている。", vi: "Sang xuân, những ngày ấm áp kéo dài.", dis: ["涼しい", "冷たい", "ぬるい"] },
        { w: "ぬるい", alt: ["冷たい"], pos: "i", lv: "N3", m: "âm ấm, nguội (không đủ nóng/lạnh)", pair: "熱[あつ]い", ex: "お風呂[ふろ]が｛ぬるく｝なったので、もう一度[いちど]温[あたた]めた。", vi: "Nước tắm nguội rồi nên tôi đun lại.", dis: ["熱い", "涼しい", "鋭い"] }
      ]
    },
    {
      title: "Bẫy: 1 từ – nhiều từ trái nghĩa / cùng âm khác chữ",
      desc: "Từ trái nghĩa **phụ thuộc vào danh từ đi kèm**. Đây là kiểu bẫy hay gặp nhất ở câu hỏi đối nghĩa và 表記.",
      compare: [
        ["薄[うす]い", "本[ほん]が薄い ↔ 厚[あつ]い／味[あじ]・色[いろ]が薄い ↔ 濃[こ]い", "độ dày / độ đậm"],
        ["甘[あま]い", "味[あじ]が甘い ↔ 辛[から]い／親[おや]が甘い ↔ 厳[きび]しい", "vị / thái độ"],
        ["高[たか]い", "値段[ねだん]が高い ↔ 安[やす]い／背[せ]が高い ↔ 低[ひく]い", "giá / chiều cao"],
        ["細[こま]かい", "砂[すな]が細かい ↔ 粗[あら]い／計画[けいかく]が細かい ↔ 大[おお]まか", "hạt / mức chi tiết"],
        ["あつい", "暑[あつ]い（thời tiết）↔ 寒[さむ]い／熱[あつ]い（vật）↔ 冷[つめ]たい", "表記"],
        ["はやい", "早[はや]い（thời điểm）↔ 遅[おそ]い／速[はや]い（tốc độ）↔ 遅[おそ]い", "表記"]
      ],
      head: ["Từ", "Trái nghĩa theo ngữ cảnh", "Phân biệt theo"],
      items: [
        { w: "薄[うす]い", ctx: "薄[うす]い本[ほん]", pos: "i", lv: "N3", m: "mỏng", pair: "厚[あつ]い", ex: "この本[ほん]は｛薄[うす]い｝から、一日[いちにち]で読[よ]める。", vi: "Quyển sách này mỏng nên đọc một ngày là xong.", dis: ["厚い", "濃い", "浅い"] },
        { w: "薄[うす]い", ctx: "薄[うす]いコーヒー", pos: "i", lv: "N3", m: "nhạt, loãng (vị, màu)", pair: "濃[こ]い", ex: "このコーヒーは｛薄[うす]く｝て、水[みず]みたいだ。", vi: "Cà phê này loãng, như nước lã.", dis: ["濃い", "厚い", "細い"] },
        { w: "甘[あま]い", ctx: "甘[あま]いカレー", pos: "i", lv: "N5", m: "ngọt, không cay", pair: "辛[から]い", ex: "このカレーは｛甘[あま]い｝ので、子供[こども]でも食[た]べられる。", vi: "Món cà ri này không cay (ngọt) nên trẻ con cũng ăn được.", dis: ["辛い", "厳しい", "苦い"] },
        { w: "甘[あま]い", ctx: "子供[こども]に甘[あま]い", pos: "i", lv: "N3", m: "nuông chiều, dễ dãi", pair: "厳[きび]しい", ex: "あの親[おや]は子供[こども]に｛甘[あま]い｝から、欲[ほ]しがる物[もの]を何[なん]でも買[か]ってあげる。", vi: "Bố mẹ kia nuông chiều con, con thích gì cũng mua cho.", dis: ["厳しい", "辛い", "苦い"] },
        { w: "高[たか]い", ctx: "値段[ねだん]が高[たか]い", pos: "i", lv: "N5", m: "đắt", pair: "安[やす]い", ex: "このかばんは｛高[たか]く｝て、私[わたし]の給料[きゅうりょう]では買[か]えない。", vi: "Cái túi này đắt quá, với lương của tôi không mua nổi.", dis: ["安い", "低い", "浅い"] },
        { w: "高[たか]い", ctx: "背[せ]が高[たか]い", pos: "i", lv: "N5", m: "cao", pair: "低[ひく]い", ex: "兄[あに]は背[せ]が｛高[たか]い｝ので、バスケットボールが得意[とくい]だ。", vi: "Anh tôi cao nên chơi bóng rổ giỏi.", dis: ["低い", "安い", "長い"] },
        { w: "細[こま]かい", ctx: "細[こま]かい砂[すな]", pos: "i", lv: "N3", m: "nhỏ li ti, mịn", pair: "粗[あら]い", ex: "この砂浜[すなはま]の砂[すな]は｛細[こま]かく｝て、さらさらしている。", vi: "Cát ở bãi biển này mịn, khô và tơi.", dis: ["粗い", "鋭い", "太い"] },
        { w: "細[こま]かい", ctx: "細[こま]かい計画[けいかく]", alt: ["粗い"], pos: "i", lv: "N3", m: "chi tiết, tỉ mỉ", pair: "大[おお]まか", ex: "出発[しゅっぱつ]時間[じかん]から食事[しょくじ]の店[みせ]まで、旅行[りょこう]の予定[よてい]を｛細[こま]かく｝決[き]めた。", vi: "Từ giờ xuất phát đến quán ăn, tôi đã lên lịch trình du lịch rất chi tiết.", dis: ["大まか", "鋭い", "鈍い"] },
        { w: "暑[あつ]い", ctx: "暑[あつ]い日[ひ]", alt: ["涼しい"], pos: "i", lv: "N5", m: "nóng (thời tiết)", pair: "寒[さむ]い", ex: "今日[きょう]は｛暑[あつ]く｝て、汗[あせ]が止[と]まらない。", vi: "Hôm nay nóng quá, mồ hôi chảy không ngừng.", dis: ["寒い", "熱い", "冷たい"] },
        { w: "熱[あつ]い", ctx: "熱[あつ]いお茶[ちゃ]", alt: ["ぬるい"], pos: "i", lv: "N5", m: "nóng (vật, đồ uống)", pair: "冷[つめ]たい", ex: "お茶[ちゃ]が｛熱[あつ]い｝ので、やけどしないように気[き]をつけてください。", vi: "Trà nóng, cẩn thận kẻo bỏng.", dis: ["冷たい", "暑い", "寒い"] },
        { w: "早[はや]い", ctx: "朝[あさ]早[はや]く", pos: "i", lv: "N5", m: "sớm (thời điểm)", pair: "遅[おそ]い", ex: "明日[あした]は朝[あさ]｛早[はや]く｝出発[しゅっぱつ]するので、今日[きょう]は早[はや]く寝[ね]よう。", vi: "Mai xuất phát sớm nên hôm nay đi ngủ sớm thôi.", dis: ["速い", "遅い", "短い"] },
        { w: "速[はや]い", ctx: "速[はや]い電車[でんしゃ]", pos: "i", lv: "N4", m: "nhanh (tốc độ)", pair: "遅[おそ]い", ex: "新幹線[しんかんせん]は｛速[はや]い｝ので、東京[とうきょう]から大阪[おおさか]まで二時間[にじかん]ちょっとで着[つ]く。", vi: "Shinkansen nhanh nên từ Tokyo đến Osaka chỉ hơn 2 tiếng.", dis: ["早い", "遅い", "短い"] }
      ]
    },
    {
      title: "Tính chất sự việc (tính từ な & 〜的)",
      desc: "Nhóm từ Hán hay xuất hiện ở đọc hiểu và 文脈規定. **苦手** = kém/không thích (chủ quan, dùng được cho đồ ăn, người) ≠ **下手** = vụng về (đánh giá kỹ năng).",
      items: [
        { w: "安全[あんぜん]", pos: "na", lv: "N4", m: "an toàn", pair: "危険[きけん]", ex: "この町[まち]は夜[よる]に一人[ひとり]で歩[ある]いても｛安全[あんぜん]｝だ。", vi: "Thị trấn này đi bộ một mình ban đêm cũng an toàn.", dis: ["危険", "複雑", "派手"] },
        { w: "危険[きけん]", pos: "na", lv: "N4", m: "nguy hiểm", pair: "安全[あんぜん]", ex: "この川[かわ]は流[なが]れが速[はや]くて｛危険[きけん]｝なので、泳[およ]がないでください。", vi: "Sông này nước chảy xiết nguy hiểm, đừng bơi.", dis: ["安全", "単純", "地味"] },
        { w: "複雑[ふくざつ]", pos: "na", lv: "N3", m: "phức tạp", pair: "簡単[かんたん]・単純[たんじゅん]", ex: "この機械[きかい]は使[つか]い方[かた]が｛複雑[ふくざつ]｝で、説明書[せつめいしょ]を読[よ]まないとわからない。", vi: "Máy này cách dùng phức tạp, không đọc hướng dẫn thì không hiểu.", dis: ["簡単", "安全", "派手"] },
        { w: "単純[たんじゅん]", pos: "na", lv: "N3", m: "đơn giản, đơn thuần; (người) ngây thơ, dễ đoán", pair: "複雑[ふくざつ]", ex: "彼[かれ]は｛単純[たんじゅん]｝だから、ほめられるとすぐ機嫌[きげん]がよくなる。", vi: "Anh ấy đơn giản lắm, được khen là vui lên ngay.", dis: ["複雑", "危険", "地味"] },
        { w: "派手[はで]", pos: "na", lv: "N3", m: "lòe loẹt, sặc sỡ, phô trương", pair: "地味[じみ]", ex: "赤[あか]や金色[きんいろ]の｛派手[はで]｝な服[ふく]は、お葬式[そうしき]には向[む]かない。", vi: "Quần áo sặc sỡ đỏ, vàng kim không hợp với đám tang.", dis: ["地味", "安全", "単純"] },
        { w: "地味[じみ]", pos: "na", lv: "N3", m: "giản dị, nhã, không nổi bật", pair: "派手[はで]", ex: "面接[めんせつ]には、紺[こん]や黒[くろ]などの｛地味[じみ]｝な色[いろ]のスーツがいい。", vi: "Đi phỏng vấn nên mặc vest màu nhã như xanh đậm hay đen.", dis: ["派手", "危険", "複雑"] },
        { w: "有利[ゆうり]", pos: "na", lv: "N3", m: "có lợi", pair: "不利[ふり]", ex: "英語[えいご]ができると、就職[しゅうしょく]に｛有利[ゆうり]｝だ。", vi: "Biết tiếng Anh thì có lợi khi xin việc.", dis: ["不利", "危険", "地味"] },
        { w: "豊[ゆた]か", pos: "na", lv: "N3", m: "phong phú, giàu có, sung túc", pair: "貧[まず]しい", ex: "この国[くに]は資源[しげん]が｛豊[ゆた]か｝で、経済[けいざい]が発展[はってん]している。", vi: "Đất nước này giàu tài nguyên, kinh tế phát triển.", dis: ["貧しい", "不利", "単純"] },
        { w: "得意[とくい]", pos: "na", lv: "N4", m: "giỏi, sở trường", pair: "苦手[にがて]", ex: "私[わたし]は数学[すうがく]が｛得意[とくい]｝で、テストはいつも満点[まんてん]だ。", vi: "Tôi giỏi toán, bài kiểm tra lúc nào cũng điểm tối đa.", dis: ["苦手", "下手", "地味"] },
        { w: "苦手[にがて]", pos: "na", lv: "N4", m: "kém, không giỏi; không ưa", pair: "得意[とくい]", ex: "辛[から]いものが｛苦手[にがて]｝なので、カレーはいつも甘口[あまくち]にしている。", vi: "Tôi không ăn được đồ cay nên cà ri lúc nào cũng chọn vị ngọt.", dis: ["得意", "上手", "派手"] },
        { w: "具体的[ぐたいてき]", pos: "na", lv: "N3", m: "cụ thể", pair: "抽象的[ちゅうしょうてき]", ex: "もっと｛具体的[ぐたいてき]｝に説明[せつめい]してください。例[たと]えば、どんな問題[もんだい]がありますか。", vi: "Hãy giải thích cụ thể hơn. Ví dụ, có vấn đề gì?", dis: ["抽象的", "消極的", "派手"] },
        { w: "客観的[きゃっかんてき]", pos: "na", lv: "N2", m: "khách quan", pair: "主観的[しゅかんてき]", ex: "自分[じぶん]の気持[きも]ちではなく、｛客観的[きゃっかんてき]｝な事実[じじつ]に基[もと]づいて判断[はんだん]しなさい。", vi: "Đừng dựa vào cảm xúc mà hãy phán đoán dựa trên sự thật khách quan.", dis: ["主観的", "抽象的", "単純"] },
        { w: "不利[ふり]", pos: "na", lv: "N3", m: "bất lợi", pair: "有利[ゆうり]", ex: "日本語[にほんご]が話[はな]せないと、日本[にほん]での就職[しゅうしょく]には｛不利[ふり]｝だ。", vi: "Không nói được tiếng Nhật thì bất lợi khi xin việc ở Nhật.", dis: ["有利", "得意", "豊か"] },
        { w: "貧[まず]しい", pos: "i", lv: "N3", m: "nghèo, nghèo nàn", pair: "豊[ゆた]か", ex: "子供[こども]の頃[ころ]、家[いえ]が｛貧[まず]しく｝て、新[あたら]しい服[ふく]を買[か]ってもらえなかった。", vi: "Hồi nhỏ nhà nghèo nên tôi không được mua quần áo mới.", dis: ["豊か", "有利", "単純"] },
        { w: "抽象的[ちゅうしょうてき]", pos: "na", lv: "N2", m: "trừu tượng", pair: "具体的[ぐたいてき]", ex: "この説明[せつめい]は｛抽象的[ちゅうしょうてき]｝で、何[なに]をすればいいのかよくわからない。", vi: "Lời giải thích này trừu tượng quá, không rõ phải làm gì.", dis: ["具体的", "積極的", "有利"] },
        { w: "積極的[せっきょくてき]", pos: "na", lv: "N3", m: "tích cực, chủ động", pair: "消極的[しょうきょくてき]", ex: "彼女[かのじょ]は授業[じゅぎょう]で、いつも｛積極的[せっきょくてき]｝に手[て]を挙[あ]げて質問[しつもん]する。", vi: "Trong giờ học cô ấy luôn chủ động giơ tay đặt câu hỏi.", dis: ["消極的", "抽象的", "客観的"] },
        { w: "消極的[しょうきょくてき]", pos: "na", lv: "N3", m: "thụ động, thiếu chủ động, ngại ngần", pair: "積極的[せっきょくてき]", ex: "彼[かれ]は失敗[しっぱい]を恐[おそ]れて、新[あたら]しいことに挑戦[ちょうせん]するのに｛消極的[しょうきょくてき]｝だ。", vi: "Anh ấy sợ thất bại nên ngại thử sức với cái mới.", dis: ["積極的", "具体的", "有利"], note: "**消極的** = thụ động, không chủ động; khác với “tiêu cực, bi quan” (→ **悲観的**)." }
      ]
    },
    {
      title: "Tính từ cảm xúc hay ra N3",
      desc: "Không có cặp trái nghĩa rõ ràng nhưng **rất hay ra 文脈規定**. Nhớ theo **tình huống điển hình**.",
      compare: [
        ["悔[くや]しい", "tiếc, cay cú (thua/thất bại do mình)", "負[ま]けて悔しい"],
        ["懐[なつ]かしい", "bồi hồi nhớ lại (chuyện xưa)", "昔[むかし]の写真[しゃしん]"],
        ["羨[うらや]ましい", "ghen tị, thèm muốn (cái người khác có)", "〜が羨ましい"],
        ["もったいない", "lãng phí, tiếc của", "捨[す]てるなんて"],
        ["情[なさ]けない", "thảm hại, đáng hổ thẹn (về bản thân)", "こんなこともできない"],
        ["面倒[めんどう]くさい", "phiền phức, ngại làm", "毎日[まいにち]〜するのは"]
      ],
      head: ["Từ", "Nghĩa", "Tình huống"],
      tips: [
        "**悔しい** (cay cú vì thua) ≠ **残念** (tiếc nói chung, lịch sự) ≠ **もったいない** (tiếc của, lãng phí).",
        "**辛[つら]い** (khổ sở) và **辛[から]い** (cay) cùng chữ 辛 → đề 漢字読み rất hay hỏi."
      ],
      items: [
        { w: "悔[くや]しい", pos: "i", lv: "N3", m: "cay cú, tiếc nuối (vì thua, thất bại)", ex: "一点差[いってんさ]で負[ま]けて、本当[ほんとう]に｛悔[くや]しい｝。", vi: "Thua có 1 điểm, thật là cay cú.", dis: ["懐かしい", "羨ましい", "面倒くさい"] },
        { w: "懐[なつ]かしい", pos: "i", lv: "N3", m: "nhớ nhung, bồi hồi (chuyện cũ)", ex: "小学校[しょうがっこう]の時[とき]の写真[しゃしん]を見[み]て、とても｛懐[なつ]かしく｝なった。", vi: "Xem ảnh hồi tiểu học, tôi thấy bồi hồi nhớ lại.", dis: ["悔しい", "羨ましい", "面倒くさい"] },
        { w: "羨[うらや]ましい", pos: "i", lv: "N3", m: "ghen tị, thèm muốn", ex: "毎年[まいとし]海外旅行[かいがいりょこう]に行[い]ける友達[ともだち]が｛羨[うらや]ましい｝。", vi: "Tôi ghen tị với người bạn năm nào cũng đi du lịch nước ngoài.", dis: ["懐かしい", "恥ずかしい", "もったいない"] },
        { w: "恥[は]ずかしい", pos: "i", lv: "N4", m: "xấu hổ, ngượng", ex: "みんなの前[まえ]で転[ころ]んで、とても｛恥[は]ずかしかった｝。", vi: "Ngã trước mặt mọi người, tôi rất xấu hổ.", dis: ["羨ましい", "懐かしい", "もったいない"] },
        { w: "もったいない", pos: "i", lv: "N3", m: "lãng phí, phí của", ex: "まだ使[つか]えるのに捨[す]てるなんて、｛もったいない｝。", vi: "Vẫn còn dùng được mà vứt đi thì phí quá.", dis: ["恥ずかしい", "懐かしい", "羨ましい"] },
        { w: "情[なさ]けない", pos: "i", lv: "N2", m: "thảm hại, đáng hổ thẹn", ex: "こんな簡単[かんたん]な問題[もんだい]も解[と]けないなんて、自分[じぶん]が｛情[なさ]けない｝。", vi: "Bài dễ thế này cũng không giải được, thấy mình thật thảm hại.", dis: ["羨ましい", "懐かしい", "もったいない"] },
        { w: "面倒[めんどう]くさい", pos: "i", lv: "N3", m: "phiền phức, ngại làm", ex: "疲[つか]れているときに料理[りょうり]をするのは｛面倒[めんどう]くさい｝。", vi: "Lúc mệt mà phải nấu ăn thì thật ngại.", dis: ["懐かしい", "羨ましい", "悔しい"] },
        { w: "辛[つら]い", pos: "i", lv: "N3", m: "khổ sở, vất vả (tinh thần/thể xác)", pair: "楽[らく]", ex: "冬[ふゆ]の朝[あさ]、五時[ごじ]に起[お]きるのは｛辛[つら]い｝。", vi: "Sáng mùa đông dậy lúc 5 giờ thật khổ sở.", dis: ["もったいない", "懐かしい", "羨ましい"], note: "Cùng chữ 辛 với **辛[から]い** (cay)." },
        { w: "寂[さび]しい", pos: "i", lv: "N4", m: "cô đơn, buồn tẻ", ex: "家族[かぞく]と離[はな]れて一人[ひとり]で暮[く]らすのは｛寂[さび]しい｝。", vi: "Sống một mình xa gia đình thật cô đơn.", dis: ["もったいない", "羨ましい", "懐かしい"] }
      ]
    },
    {
      title: "Động từ & danh từ Hán đối nghĩa",
      desc: "Cặp danh từ Hán (**賛成 ↔ 反対**, **増加 ↔ 減少**…) xuất hiện dày đặc ở đọc hiểu, biểu đồ (情報検索).",
      compare: [
        ["増[ふ]える ↔ 減[へ]る", "tăng ↔ giảm (số lượng)", "増加[ぞうか] ↔ 減少[げんしょう]"],
        ["上[あ]がる ↔ 下[さ]がる", "lên ↔ xuống (giá, nhiệt độ)", "上昇[じょうしょう] ↔ 低下[ていか]・下降[かこう]"],
        ["輸出[ゆしゅつ] ↔ 輸入[ゆにゅう]", "xuất khẩu ↔ nhập khẩu", ""],
        ["長所[ちょうしょ] ↔ 短所[たんしょ]", "ưu điểm ↔ nhược điểm", "= メリット ↔ デメリット"],
        ["原因[げんいん] ↔ 結果[けっか]", "nguyên nhân ↔ kết quả", ""],
        ["理想[りそう] ↔ 現実[げんじつ]", "lý tưởng ↔ hiện thực", ""]
      ],
      head: ["Cặp", "Nghĩa", "Từ Hán tương ứng"],
      items: [
        { w: "増[ふ]える", pos: "v", lv: "N4", m: "tăng lên", pair: "減[へ]る", ex: "空港[くうこう]が新[あたら]しくなってから、外国人[がいこくじん]観光客[かんこうきゃく]が｛増[ふ]えて｝いる。", vi: "Từ khi sân bay được làm mới, khách du lịch nước ngoài đang tăng.", dis: ["減る", "下がる", "落ちる"] },
        { w: "減[へ]る", pos: "v", lv: "N4", m: "giảm đi", pair: "増[ふ]える", ex: "毎日[まいにち]運動[うんどう]して、体重[たいじゅう]が三[さん]キロ｛減[へ]った｝。", vi: "Tập thể dục mỗi ngày, tôi đã giảm 3 cân.", dis: ["増える", "高まる", "広がる"] },
        { w: "失[うしな]う", pos: "v", lv: "N3", m: "mất, đánh mất", pair: "得[え]る", ex: "彼[かれ]は事故[じこ]で家族[かぞく]を｛失[うしな]った｝。", vi: "Anh ấy mất gia đình trong tai nạn.", dis: ["得る", "増える", "減る"] },
        { w: "拾[ひろ]う", pos: "v", lv: "N4", m: "nhặt", pair: "捨[す]てる", ex: "道[みち]で財布[さいふ]を｛拾[ひろ]った｝ので、交番[こうばん]に届[とど]けた。", vi: "Nhặt được ví ngoài đường nên tôi mang nộp đồn cảnh sát.", dis: ["捨てる", "失う", "得る"] },
        { w: "賛成[さんせい]", pos: "n", lv: "N3", m: "tán thành", pair: "反対[はんたい]", ex: "私[わたし]はその意見[いけん]に｛賛成[さんせい]｝です。いい考[かんが]えだと思[おも]います。", vi: "Tôi tán thành ý kiến đó. Tôi nghĩ đó là ý hay.", dis: ["反対", "成功", "失敗"] },
        { w: "成功[せいこう]", pos: "n", lv: "N3", m: "thành công", pair: "失敗[しっぱい]", ex: "何度[なんど]も実験[じっけん]を重[かさ]ねて、ついに｛成功[せいこう]｝した。", vi: "Thử nghiệm nhiều lần, cuối cùng đã thành công.", dis: ["失敗", "賛成", "反対"] },
        { w: "原因[げんいん]", pos: "n", lv: "N3", m: "nguyên nhân", pair: "結果[けっか]", ex: "警察[けいさつ]は、なぜ事故[じこ]が起[お]きたのか、その｛原因[げんいん]｝を調[しら]べている。", vi: "Cảnh sát đang điều tra nguyên nhân vì sao tai nạn xảy ra.", dis: ["結果", "長所", "理想"] },
        { w: "長所[ちょうしょ]", pos: "n", lv: "N3", m: "ưu điểm, sở trường", pair: "短所[たんしょ]", ex: "彼[かれ]の｛長所[ちょうしょ]｝は、誰[だれ]にでも優[やさ]しいところだ。", vi: "Ưu điểm của anh ấy là tốt bụng với tất cả mọi người.", dis: ["短所", "原因", "結果"] },
        { w: "輸入[ゆにゅう]", pos: "n", lv: "N3", m: "nhập khẩu", pair: "輸出[ゆしゅつ]", ex: "日本[にほん]は石油[せきゆ]のほとんどを外国[がいこく]から｛輸入[ゆにゅう]｝している。", vi: "Nhật Bản nhập khẩu gần như toàn bộ dầu mỏ từ nước ngoài.", dis: ["輸出", "増加", "成功"] },
        { w: "増加[ぞうか]", pos: "n", lv: "N3", m: "sự gia tăng", pair: "減少[げんしょう]", ex: "高齢化[こうれいか]が進[すす]み、高齢者[こうれいしゃ]の数[かず]は年々[ねんねん]｛増加[ぞうか]｝している。", vi: "Già hóa tiến triển, số người cao tuổi tăng lên hằng năm.", dis: ["減少", "輸入", "成功"] },
        { w: "理想[りそう]", pos: "n", lv: "N3", m: "lý tưởng", pair: "現実[げんじつ]", ex: "結婚[けっこん]相手[あいて]の｛理想[りそう]｝は高[たか]いが、現実[げんじつ]はなかなか厳[きび]しい。", vi: "Hình mẫu lý tưởng về người kết hôn thì cao, nhưng thực tế khá khắc nghiệt.", dis: ["現実", "長所", "原因"] },
        { w: "得[え]る", pos: "v", lv: "N3", m: "có được, đạt được", pair: "失[うしな]う", ex: "アルバイトを通[とお]して、たくさんの経験[けいけん]を｛得[え]た｝。", vi: "Qua công việc làm thêm, tôi đã có được nhiều kinh nghiệm.", dis: ["失う", "捨てる", "減る"] },
        { w: "捨[す]てる", pos: "v", lv: "N4", m: "vứt, bỏ", pair: "拾[ひろ]う", ex: "空[あ]き缶[かん]は、決[き]められた日[ひ]にごみ置[お]き場[ば]に｛捨[す]てて｝ください。", vi: "Lon rỗng hãy vứt ở chỗ để rác vào ngày quy định.", dis: ["拾う", "得る", "増える"] },
        { w: "反対[はんたい]", pos: "n", lv: "N4", m: "phản đối; ngược lại", pair: "賛成[さんせい]", ex: "家[いえ]の前[まえ]がうるさくなるので、住民[じゅうみん]の多[おお]くが新[あたら]しい道路[どうろ]の建設[けんせつ]に｛反対[はんたい]｝している。", vi: "Vì trước nhà sẽ ồn ào nên nhiều cư dân phản đối việc xây con đường mới.", dis: ["賛成", "原因", "輸入"] },
        { w: "失敗[しっぱい]", pos: "n", lv: "N4", m: "thất bại", pair: "成功[せいこう]", ex: "準備[じゅんび]が足[た]りなかったので、発表[はっぴょう]は｛失敗[しっぱい]｝してしまった。", vi: "Vì chuẩn bị chưa đủ nên bài thuyết trình đã thất bại.", dis: ["成功", "反対", "減少"] },
        { w: "結果[けっか]", pos: "n", lv: "N4", m: "kết quả", pair: "原因[げんいん]", ex: "一生懸命[いっしょうけんめい]勉強[べんきょう]したが、試験[しけん]の｛結果[けっか]｝はよくなかった。", vi: "Đã học chăm chỉ nhưng kết quả thi không tốt.", dis: ["原因", "長所", "理想"] },
        { w: "短所[たんしょ]", pos: "n", lv: "N3", m: "nhược điểm, khuyết điểm", pair: "長所[ちょうしょ]", ex: "すぐに怒[おこ]ってしまうところが、私[わたし]の｛短所[たんしょ]｝だ。", vi: "Hay nổi nóng là nhược điểm của tôi.", dis: ["長所", "結果", "原因"] },
        { w: "輸出[ゆしゅつ]", pos: "n", lv: "N3", m: "xuất khẩu", pair: "輸入[ゆにゅう]", ex: "この会社[かいしゃ]は、国内[こくない]で作[つく]った車[くるま]を海外[かいがい]に｛輸出[ゆしゅつ]｝している。", vi: "Công ty này xuất khẩu ô tô sản xuất trong nước ra nước ngoài.", dis: ["輸入", "増加", "賛成"] },
        { w: "減少[げんしょう]", pos: "n", lv: "N3", m: "sự giảm sút", pair: "増加[ぞうか]", ex: "子供[こども]が少[すく]なくなり、この町[まち]の人口[じんこう]は年々[ねんねん]｛減少[げんしょう]｝している。", vi: "Trẻ em ít đi, dân số thị trấn này giảm dần qua từng năm.", dis: ["増加", "輸出", "失敗"] },
        { w: "現実[げんじつ]", pos: "n", lv: "N3", m: "hiện thực, thực tế", pair: "理想[りそう]", ex: "夢[ゆめ]ばかり見[み]ていないで、もっと｛現実[げんじつ]｝を見[み]なさい。", vi: "Đừng chỉ mơ mộng, hãy nhìn vào thực tế đi.", dis: ["理想", "輸入", "減少"] }
      ]
    },
    {
      title: "Danh từ Hán đối nghĩa: đi lại · trường học · kinh tế",
      desc: "Các cặp danh từ Hán hay gặp trong thông báo, đọc hiểu, biểu đồ. Phần lớn dùng được với **する**, và hai từ trong cặp thường **đi với trợ từ khác nhau** → nhìn trợ từ để loại đáp án.",
      compare: [
        ["出発[しゅっぱつ] ↔ 到着[とうちゃく]", "〜を出発する ↔ 〜に到着する", "駅[えき]を出発 → 空港[くうこう]に到着"],
        ["入学[にゅうがく] ↔ 卒業[そつぎょう]", "〜に入学する ↔ 〜を卒業する", "大学[だいがく]に入学 → 大学を卒業"],
        ["出席[しゅっせき] ↔ 欠席[けっせき]", "〜に出席する ↔ 〜を欠席する", "会議[かいぎ]に出席／授業[じゅぎょう]を欠席"]
      ],
      head: ["Cặp", "Trợ từ đi kèm", "Ví dụ"],
      items: [
        { w: "出発[しゅっぱつ]", pos: "n", lv: "N4", m: "xuất phát, khởi hành", pair: "到着[とうちゃく]", ex: "飛行機[ひこうき]は午前[ごぜん]十時[じゅうじ]に成田[なりた]を｛出発[しゅっぱつ]｝する予定[よてい]だ。", vi: "Máy bay dự kiến khởi hành từ Narita lúc 10 giờ sáng.", dis: ["到着", "卒業", "出席"] },
        { w: "到着[とうちゃく]", pos: "n", lv: "N3", m: "đến nơi", pair: "出発[しゅっぱつ]", ex: "大阪[おおさか]を出[で]た新幹線[しんかんせん]は、二時間[にじかん]半[はん]後[ご]に東京[とうきょう]に｛到着[とうちゃく]｝した。", vi: "Tàu Shinkansen rời Osaka, hai tiếng rưỡi sau đã đến Tokyo.", dis: ["出発", "卒業", "出席"] },
        { w: "出席[しゅっせき]", pos: "n", lv: "N4", m: "có mặt, tham dự", pair: "欠席[けっせき]", ex: "大切[たいせつ]な会議[かいぎ]なので、社長[しゃちょう]も必[かなら]ず｛出席[しゅっせき]｝するそうだ。", vi: "Vì là cuộc họp quan trọng nên nghe nói giám đốc nhất định cũng sẽ tham dự.", dis: ["欠席", "入学", "卒業"] },
        { w: "欠席[けっせき]", pos: "n", lv: "N3", m: "vắng mặt, nghỉ", pair: "出席[しゅっせき]", ex: "熱[ねつ]が出[で]たので、今日[きょう]は学校[がっこう]を｛欠席[けっせき]｝した。", vi: "Vì bị sốt nên hôm nay tôi nghỉ học.", dis: ["出席", "入学", "到着"] },
        { w: "入学[にゅうがく]", pos: "n", lv: "N4", m: "nhập học", pair: "卒業[そつぎょう]", ex: "四月[しがつ]に、弟[おとうと]が小学校[しょうがっこう]に｛入学[にゅうがく]｝した。", vi: "Tháng tư, em trai tôi đã vào tiểu học.", dis: ["卒業", "欠席", "黒字"] },
        { w: "卒業[そつぎょう]", pos: "n", lv: "N4", m: "tốt nghiệp", pair: "入学[にゅうがく]", ex: "大学[だいがく]を｛卒業[そつぎょう]｝したら、日本[にほん]の会社[かいしゃ]で働[はたら]きたい。", vi: "Tốt nghiệp đại học xong, tôi muốn làm việc ở công ty Nhật.", dis: ["入学", "到着", "欠席"] },
        { w: "往復[おうふく]", pos: "n", lv: "N3", m: "khứ hồi, cả đi lẫn về", pair: "片道[かたみち]", ex: "会社[かいしゃ]まで片道[かたみち]一時間半[いちじかんはん]かかるので、｛往復[おうふく]｝で三時間[さんじかん]になる。", vi: "Đến công ty mất một tiếng rưỡi một chiều, nên cả đi lẫn về là ba tiếng.", dis: ["片道", "出発", "黒字"] },
        { w: "片道[かたみち]", pos: "n", lv: "N3", m: "một chiều (chỉ lượt đi hoặc về)", pair: "往復[おうふく]", ex: "帰[かえ]りは友達[ともだち]の車[くるま]で送[おく]ってもらうので、電車[でんしゃ]の切符[きっぷ]は｛片道[かたみち]｝だけ買[か]った。", vi: "Lượt về được bạn chở bằng ô tô nên tôi chỉ mua vé tàu một chiều.", dis: ["往復", "到着", "赤字"] },
        { w: "都会[とかい]", pos: "n", lv: "N3", m: "thành phố, đô thị", pair: "田舎[いなか]", ex: "｛都会[とかい]｝は便利[べんり]だが、人[ひと]や車[くるま]が多[おお]くて、空気[くうき]もあまりきれいではない。", vi: "Thành phố thì tiện lợi nhưng người và xe đông, không khí cũng không trong lành lắm.", dis: ["田舎", "片道", "黒字"] },
        { w: "田舎[いなか]", pos: "n", lv: "N4", m: "nông thôn, miền quê; quê nhà", pair: "都会[とかい]", ex: "祖父[そふ]は、山[やま]と畑[はたけ]しかない静[しず]かな｛田舎[いなか]｝で暮[く]らしている。", vi: "Ông tôi sống ở một vùng quê yên tĩnh chỉ có núi và ruộng.", dis: ["都会", "往復", "到着"], note: "**田舎に帰る** = về quê." },
        { w: "黒字[くろじ]", pos: "n", lv: "N3", m: "có lãi, thặng dư", pair: "赤字[あかじ]", ex: "新[あたら]しい商品[しょうひん]がよく売[う]れて、会社[かいしゃ]は三年[さんねん]ぶりに｛黒字[くろじ]｝になった。", vi: "Sản phẩm mới bán chạy, sau ba năm công ty lại có lãi.", dis: ["赤字", "往復", "出席"] },
        { w: "赤字[あかじ]", pos: "n", lv: "N3", m: "thua lỗ, thâm hụt", pair: "黒字[くろじ]", ex: "客[きゃく]が減[へ]って、この店[みせ]は毎月[まいつき]｛赤字[あかじ]｝が続[つづ]いている。", vi: "Khách giảm nên cửa hàng này tháng nào cũng lỗ.", dis: ["黒字", "片道", "到着"], note: "Nghĩa đen “chữ đỏ”: số âm trong sổ sách được ghi bằng mực đỏ." },
        { w: "義務[ぎむ]", pos: "n", lv: "N3", m: "nghĩa vụ", pair: "権利[けんり]", ex: "税金[ぜいきん]を払[はら]うことは、国民[こくみん]の｛義務[ぎむ]｝だ。", vi: "Nộp thuế là nghĩa vụ của công dân.", dis: ["権利", "理想", "長所"], note: "**権利** = quyền: 選挙[せんきょ]に行[い]くのは国民[こくみん]の権利[けんり]だ。" }
      ]
    },
    {
      title: "Động từ đối nghĩa",
      desc: "Cặp động từ cơ bản nhưng rất hay bị đặt làm **đáp án nhiễu** ở 文脈規定. Chú ý hướng hành động: 友達**に**本を**貸す** (cho mượn) ↔ 友達**に／から**本を**借りる** (mượn).",
      items: [
        { w: "勝[か]つ", pos: "v", lv: "N4", m: "thắng", pair: "負[ま]ける", ex: "三対一[さんたいいち]で相手[あいて]チームに｛勝[か]って｝、優勝[ゆうしょう]した。", vi: "Thắng đội đối thủ 3–1 và giành chức vô địch.", dis: ["負ける", "沈む", "貸す"] },
        { w: "負[ま]ける", pos: "v", lv: "N4", m: "thua", pair: "勝[か]つ", ex: "一点差[いってんさ]で｛負[ま]けて｝、選手[せんしゅ]たちは悔[くや]しくて泣[な]いていた。", vi: "Thua có 1 điểm, các cầu thủ cay cú đến bật khóc.", dis: ["勝つ", "浮く", "借りる"] },
        { w: "貸[か]す", pos: "v", lv: "N5", m: "cho mượn, cho vay", pair: "借[か]りる", ex: "傘[かさ]を持[も]っていない友達[ともだち]に、自分[じぶん]の傘[かさ]を｛貸[か]して｝あげた。", vi: "Tôi cho người bạn không mang ô mượn ô của mình.", dis: ["借りる", "沈む", "勝つ"] },
        { w: "借[か]りる", pos: "v", lv: "N5", m: "mượn, vay", pair: "貸[か]す", ex: "財布[さいふ]を家[いえ]に忘[わす]れたので、友達[ともだち]に千円[せんえん]｛借[か]りた｝。", vi: "Quên ví ở nhà nên tôi mượn bạn một nghìn yên.", dis: ["貸す", "浮く", "乾く"], note: "Mượn rồi thì phải **返[かえ]す** (trả lại)." },
        { w: "浮[う]く", pos: "v", lv: "N3", m: "nổi", pair: "沈[しず]む", ex: "氷[こおり]は水[みず]より軽[かる]いので、水[みず]に｛浮[う]く｝。", vi: "Băng nhẹ hơn nước nên nổi trên nước.", dis: ["沈む", "乾く", "負ける"], note: "Nghĩa bóng: クラスで**浮[う]いて**いる = lạc lõng trong lớp." },
        { w: "沈[しず]む", pos: "v", lv: "N3", m: "chìm; (mặt trời) lặn", pair: "浮[う]く", ex: "石[いし]は重[おも]いので、水[みず]に入[い]れるとすぐに｛沈[しず]む｝。", vi: "Đá nặng nên thả vào nước là chìm ngay.", dis: ["浮く", "乾く", "勝つ"], note: "日[ひ]が沈む (mặt trời lặn) ↔ 日が昇[のぼ]る (mặt trời mọc)." },
        { w: "守[まも]る", ctx: "約束[やくそく]を守[まも]る", pos: "v", lv: "N3", m: "giữ (lời hứa, luật lệ); bảo vệ", pair: "破[やぶ]る", ex: "彼[かれ]はいつも約束[やくそく]を｛守[まも]る｝ので、みんなに信頼[しんらい]されている。", vi: "Anh ấy luôn giữ lời hứa nên được mọi người tin tưởng.", dis: ["破る", "捨てる", "負ける"] },
        { w: "破[やぶ]る", ctx: "約束[やくそく]を破[やぶ]る", pos: "v", lv: "N3", m: "phá (lời hứa), vi phạm (luật); xé", pair: "守[まも]る", ex: "約束[やくそく]を｛破[やぶ]った｝ので、友達[ともだち]を怒[おこ]らせてしまった。", vi: "Vì thất hứa nên tôi đã làm bạn giận.", dis: ["守る", "拾う", "沈む"], note: "Nghĩa khác: 紙[かみ]を破る (xé giấy), 相手[あいて]を破る (đánh bại đối thủ)." },
        { w: "乾[かわ]く", pos: "v", lv: "N3", m: "khô", pair: "濡[ぬ]れる", ex: "今日[きょう]は天気[てんき]がいいから、洗濯物[せんたくもの]がすぐ｛乾[かわ]く｝だろう。", vi: "Hôm nay trời đẹp nên quần áo phơi chắc sẽ khô nhanh.", dis: ["濡れる", "沈む", "負ける"], note: "Đừng nhầm với **渇[かわ]く** (khát): 喉[のど]が渇く." },
        { w: "濡[ぬ]れる", pos: "v", lv: "N3", m: "bị ướt", pair: "乾[かわ]く", ex: "傘[かさ]を持[も]っていなかったので、雨[あめ]で服[ふく]が｛濡[ぬ]れて｝しまった。", vi: "Không mang ô nên quần áo bị mưa làm ướt.", dis: ["乾く", "浮く", "勝つ"] }
      ]
    }
  ],
  tips: [
    { h: "Mẹo làm bài", li: [
      "Gặp chỗ trống tính từ: **tìm danh từ đi kèm trước** (コーヒー → 濃い/薄い; 本 → 厚い/薄い) rồi mới xét nghĩa.",
      "Đáp án nhiễu thường là **từ trái nghĩa** → đọc kỹ dấu hiệu ngữ cảnh (ので, のに, から) để biết chiều nghĩa.",
      "**のに** (trái kỳ vọng) đảo chiều nghĩa: 高いのに、おいしくない. **ので / から** giữ chiều: 浅いから、安全だ.",
      "Cặp danh từ Hán + する thường **khác trợ từ**: 〜を出発する ↔ 〜に到着する, 〜に入学する ↔ 〜を卒業する → nhìn trợ từ trước chỗ trống để loại đáp án.",
      "Phần 表記 hay hỏi cặp cùng âm: 暑い/熱い/厚い (あつい), 早い/速い (はやい), 硬い/固い/堅い (かたい), 温かい/暖かい (あたたかい)."
    ] },
    { h: "Chiến thuật học", li: [
      "Học theo **cụm 2 từ** (薄いコーヒー, 甘い親, 浅い経験) – đúng cách đề ra.",
      "Tự kiểm tra: bật **Che nghĩa**, nhìn từ và nói to từ trái nghĩa trước khi lật.",
      "Làm **🎯 Kiểm tra** nhiều lần – câu \"Từ trái nghĩa là?\" có ngữ cảnh trong ngoặc, đừng chọn theo phản xạ."
    ] }
  ]
};
