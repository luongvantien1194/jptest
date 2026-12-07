// Phó từ hay ra N3 (không gồm tần suất / thời gian – xem tansuat.js)
window.N3_TOPIC = {
  key: "fukushi",
  short: "Phó từ hay ra",
  title: "副詞 Phó từ hay ra N3",
  kind: "vocab",
  intro: "Phó từ (副詞) có mặt ở cả **文脈規定** (chọn từ) lẫn **文法** (chọn cách nói). Mẹo quan trọng nhất: rất nhiều phó từ **\"gọi\" một đuôi câu cố định** (たぶん〜だろう, まるで〜ようだ, たとえ〜ても, 必ずしも〜ない) – nhìn đuôi câu là loại được 2–3 phương án. Phó từ chỉ tần suất & thời gian (めったに, とうとう, いよいよ…) xem ở chủ đề **Tần suất**.",
  groups: [
    {
      title: "Phỏng đoán & mức chắc chắn (推量・確信)",
      desc: "Đi với đuôi **〜だろう・〜と思う・〜かもしれない・〜ようだ**. Mức chắc chắn: **きっと / 必ず / 絶対に** > **たぶん / おそらく** > **もしかしたら**. Đuôi câu quyết định đáp án.",
      compare: [
        ["きっと", "chắc chắn, hẳn là (phỏng đoán mạnh, mong muốn)", "〜だろう・〜と思[おも]う・〜てね"],
        ["必[かなら]ず / 絶対[ぜったい]に", "100%, không ngoại lệ (quy luật, lời hứa, quyết tâm)", "必ず〜する・絶対に〜ない"],
        ["たぶん / おそらく", "có lẽ (おそらく: trang trọng hơn)", "〜だろう・〜でしょう"],
        ["もしかしたら", "biết đâu, không chừng (khả năng thấp)", "〜かもしれない"],
        ["どうやら", "hình như, có vẻ (dựa vào quan sát)", "〜ようだ・〜らしい"],
        ["確[たし]か", "nếu tôi nhớ không nhầm", "〜はずだ・〜だったと思[おも]う"],
        ["まさか", "không lẽ nào, không thể ngờ", "〜ないだろう・〜とは思わなかった"]
      ],
      tips: [
        "**もしかしたら / もしかすると** gần như luôn đi với **〜かもしれない**.",
        "**必ず** không đi với phủ định: ✕必ず〜ないでください → dùng **絶対に〜ない** / **決して〜ない**.",
        "**確か** (phó từ) = theo trí nhớ của tôi, không chắc 100%; khác **確かに** = đúng là, quả thật (確かにそうですね)."
      ],
      items: [
        { w: "きっと", pos: "adv", lv: "N4", m: "chắc chắn, hẳn là (〜だろう / 〜と思う)", syn: "sure", ex: "あんなに練習[れんしゅう]したのだから、彼[かれ]は｛きっと｝合格[ごうかく]するだろう。", vi: "Cậu ấy đã luyện tập nhiều như thế thì chắc chắn sẽ đỗ.", dis: ["まさか", "必ずしも", "せめて"] },
        { w: "たぶん", pos: "adv", lv: "N4", m: "có lẽ (〜だろう / 〜と思う)", syn: "guess", ex: "空[そら]が暗[くら]くなってきたから、｛たぶん｝夕方[ゆうがた]には雨[あめ]が降[ふ]るだろう。", vi: "Trời bắt đầu tối sầm lại, có lẽ chiều tối sẽ mưa.", dis: ["まさか", "わざと", "せめて"] },
        { w: "おそらく", pos: "adv", lv: "N3", m: "có lẽ, e rằng (trang trọng hơn たぶん; 〜だろう)", syn: "guess", ex: "この調子[ちょうし]だと、工事[こうじ]は｛おそらく｝来月[らいげつ]までかかるでしょう。", vi: "Cứ đà này thì e rằng công trình sẽ kéo dài đến tháng sau.", dis: ["必ずしも", "わざわざ", "せっかく"] },
        { w: "もしかしたら", pos: "adv", lv: "N3", m: "biết đâu, không chừng (〜かもしれない)", ex: "電話[でんわ]に出[で]ないね。｛もしかしたら｝もう寝[ね]ているのかもしれない。", vi: "Không nghe máy nhỉ. Biết đâu đã ngủ rồi cũng nên.", dis: ["さすが", "まるで", "必ずしも"], note: "Cũng nói **もしかすると / もしかして**. Thấy **〜かもしれない** ở cuối câu → nghĩ ngay đến từ này." },
        { w: "まさか", pos: "adv", lv: "N3", m: "không lẽ nào, không thể ngờ (〜ないだろう / 〜とは思わなかった)", ex: "あの真面目[まじめ]な彼[かれ]が、｛まさか｝うそをつくとは思[おも]わなかった。", vi: "Tôi không ngờ một người nghiêm túc như anh ấy lại nói dối.", dis: ["やはり", "ぜひ", "さすが"], note: "**まさか** + **〜ないだろう / 〜とは思わなかった**. Dùng một mình: 「まさか！」 = Không thể nào!" },
        { w: "確[たし]か", pos: "adv", lv: "N3", m: "nếu tôi nhớ không nhầm, hình như là", ex: "会議[かいぎ]は｛確[たし]か｝三時[さんじ]からだったと思[おも]います。", vi: "Nếu tôi nhớ không nhầm thì cuộc họp bắt đầu từ 3 giờ.", dis: ["まさか", "せっかく", "まるで"], note: "**確か** (theo trí nhớ, không chắc) ≠ **確かに** (đúng là, quả thật)." },
        { w: "どうやら", pos: "adv", lv: "N3", m: "hình như, có vẻ như (〜ようだ / 〜らしい)", syn: "seems", ex: "道[みち]がぬれている。｛どうやら｝夜[よる]の間[あいだ]に雨[あめ]が降[ふ]ったようだ。", vi: "Đường ướt. Có vẻ như đêm qua trời đã mưa.", dis: ["ぜひ", "まさか", "せめて"] },
        { w: "必[かなら]ず", pos: "adv", lv: "N4", m: "chắc chắn, luôn luôn (không ngoại lệ; lời hứa)", syn: "sure", ex: "借[か]りたお金[かね]は、来週[らいしゅう]｛必[かなら]ず｝返[かえ]します。", vi: "Tiền đã mượn, tuần sau tôi chắc chắn sẽ trả.", dis: ["必ずしも", "まさか", "たまたま"], note: "**必ず** chỉ dùng cho câu khẳng định. Đừng nhầm với **必ずしも〜ない** (không hẳn)." },
        { w: "絶対[ぜったい]に", pos: "adv", lv: "N3", m: "tuyệt đối (khẳng định lẫn phủ định)", syn: "sure", ex: "危[あぶ]ないから、この川[かわ]では｛絶対[ぜったい]に｝泳[およ]がないでください。", vi: "Nguy hiểm lắm, tuyệt đối đừng bơi ở con sông này.", dis: ["たまたま", "せっかく", "まるで"], note: "Câu phủ định / cấm đoán dùng **絶対に〜ない**, không dùng **必ず〜ない**." }
      ]
    },
    {
      title: "Mong muốn & nhờ vả (願望・依頼)",
      desc: "Đi với đuôi **〜てください・〜たい・〜ますように** (ぜひ, どうか) hoặc đuôi **khả năng / mức tối thiểu** (なんとか, せめて). Nhìn đuôi câu là loại được gần hết.",
      compare: [
        ["ぜひ", "rất mong, nhất định hãy (mời, mong muốn tích cực)", "ぜひ来[き]てください・ぜひ〜たい"],
        ["どうか", "xin hãy, cầu mong (tha thiết)", "どうか〜てください・〜ますように"],
        ["せめて", "ít nhất thì (mức tối thiểu mong muốn)", "せめて〜だけでも・せめて〜ぐらいは"],
        ["なんとか", "bằng cách nào đó (xoay xở được)", "なんとか間[ま]に合[あ]った"],
        ["どうしても", "dù thế nào cũng (nhất quyết / không thể)", "どうしても〜たい・どうしても〜ない"],
        ["なるべく", "cố gắng hết mức có thể (= できるだけ)", "なるべく早[はや]く"]
      ],
      tips: [
        "**ぜひ** không đi với phủ định và không dùng cho việc xấu: ✕ぜひ行かないでください.",
        "**どうしても** có 2 chiều: どうしても行きたい (nhất quyết muốn) / どうしても思い出せない (thế nào cũng không…).",
        "**せめて** hay đi với **〜だけでも / 〜ぐらいは** + đuôi mong muốn (〜たい・〜てほしい)."
      ],
      items: [
        { w: "ぜひ", pos: "adv", lv: "N4", m: "rất mong, nhất định hãy (〜てください / 〜たい)", ex: "京都[きょうと]に来[く]ることがあったら、｛ぜひ｝うちにも寄[よ]ってください。", vi: "Nếu có dịp đến Kyoto, nhất định hãy ghé nhà tôi nhé.", dis: ["まさか", "たまたま", "わざと"], note: "Không dùng **ぜひ** với phủ định: ✕ぜひ来ないでください." },
        { w: "どうか", pos: "adv", lv: "N3", m: "xin hãy, cầu mong (〜てください / 〜ますように)", ex: "｛どうか｝試験[しけん]に合格[ごうかく]できますように。", vi: "Cầu mong sao cho mình đỗ kỳ thi.", dis: ["まさか", "わざと", "一体"], note: "**〜ますように** (cầu nguyện) đi với **どうか**, không đi với ぜひ." },
        { w: "せめて", pos: "adv", lv: "N3", m: "ít nhất thì, tối thiểu (mong muốn)", syn: "atleast", ex: "忙[いそが]しくても、｛せめて｝週末[しゅうまつ]ぐらいはゆっくり休[やす]みたい。", vi: "Dù bận, ít nhất cuối tuần tôi cũng muốn nghỉ ngơi thong thả.", dis: ["まさか", "まるで", "必ずしも"] },
        { w: "なんとか", pos: "adv", lv: "N3", m: "bằng cách nào đó, xoay xở được", ex: "タクシーで急[いそ]いだので、｛なんとか｝会議[かいぎ]に間[ま]に合[あ]った。", vi: "Nhờ đi taxi cho nhanh nên tôi cũng kịp cuộc họp.", dis: ["わざと", "まさか", "どうせ"], note: "**なんとかする** = tìm cách giải quyết; **なんとか〜できた** = vất vả lắm mới làm được." },
        { w: "どうしても", pos: "adv", lv: "N3", m: "dù thế nào cũng (nhất quyết muốn / không thể)", ex: "あの人[ひと]の名前[なまえ]が｛どうしても｝思[おも]い出[だ]せない。", vi: "Thế nào tôi cũng không nhớ ra tên người đó.", dis: ["ぜひ", "たまたま", "せっかく"] },
        { w: "なるべく", pos: "adv", lv: "N4", m: "cố gắng hết mức có thể (= できるだけ)", ex: "明日[あした]は大事[だいじ]な試験[しけん]だから、｛なるべく｝早[はや]く寝[ね]たほうがいい。", vi: "Mai thi quan trọng nên cố gắng ngủ sớm nhất có thể.", dis: ["まさか", "たまたま", "うっかり"] }
      ]
    },
    {
      title: "Vô ý · tình cờ · khác dự đoán",
      desc: "Việc **không cố ý** (つい, うっかり, 思わず – hay đi với **〜てしまう**), **tình cờ** (たまたま, 偶然, ふと) và kết quả **khác dự đoán** (案外, 意外と). いつの間にか xem ở chủ đề Tần suất.",
      compare: [
        ["つい", "lỡ (biết là không nên mà vẫn làm)", "つい食[た]べすぎてしまう"],
        ["うっかり", "sơ ý, lơ đãng (quên, nhầm)", "うっかり忘[わす]れる"],
        ["思[おも]わず", "bất giác (phản ứng tức thời)", "思わず笑[わら]ってしまった"],
        ["たまたま / 偶然[ぐうぜん]", "tình cờ, ngẫu nhiên", "たまたま会[あ]った"],
        ["ふと", "chợt, bỗng (nghĩ ra, nhìn)", "ふと思[おも]い出[だ]す"],
        ["案外[あんがい] / 意外[いがい]と", "hóa ra lại, không ngờ là (trái dự đoán)", "案外簡単[かんたん]だった"]
      ],
      tips: [
        "**つい** vs **うっかり**: つい = biết mà vẫn làm (ăn quá nhiều, nói quá lời); うっかり = do không chú ý (quên đồ, nhầm).",
        "**思わず** dùng cho phản ứng tự nhiên của cơ thể / cảm xúc: 思わず叫ぶ・泣く・笑う.",
        "**わざと** (cố ý) là từ trái nghĩa của nhóm này – hay xuất hiện làm phương án nhiễu. Động từ không ý chí (見つかる, 起きる) không đi với わざと."
      ],
      items: [
        { w: "つい", pos: "adv", lv: "N3", m: "lỡ, vô tình (biết là không nên nhưng vẫn làm)", syn: "unintended", ex: "ダイエット中[ちゅう]なのに、おいしそうなケーキを見[み]て｛つい｝食[た]べてしまった。", vi: "Đang ăn kiêng mà thấy bánh ngon quá nên lỡ ăn mất.", dis: ["わざと", "ぜひ", "せめて"], note: "Hay đi với **〜てしまう**." },
        { w: "うっかり", pos: "adv", lv: "N3", m: "sơ ý, lơ đãng", syn: "unintended", ex: "｛うっかり｝傘[かさ]を電車[でんしゃ]の中[なか]に忘[わす]れてきてしまった。", vi: "Tôi sơ ý để quên ô trên tàu mất rồi.", dis: ["わざと", "ぜひ", "どうか"] },
        { w: "思[おも]わず", pos: "adv", lv: "N3", m: "bất giác, không kìm được", syn: "unintended", ex: "彼[かれ]の話[はなし]があまりにおもしろくて、｛思[おも]わず｝大声[おおごえ]で笑[わら]ってしまった。", vi: "Chuyện anh ấy kể buồn cười quá nên tôi bất giác cười phá lên.", dis: ["わざと", "ぜひ", "せっかく"] },
        { w: "たまたま", pos: "adv", lv: "N3", m: "tình cờ", syn: "chance", ex: "駅[えき]で｛たまたま｝高校[こうこう]時代[じだい]の友達[ともだち]に会[あ]った。", vi: "Ở ga tôi tình cờ gặp bạn thời cấp 3.", dis: ["ぜひ", "せめて", "まさか"] },
        { w: "偶然[ぐうぜん]", pos: "adv", lv: "N3", m: "ngẫu nhiên, tình cờ", syn: "chance", ex: "古[ふる]い本[ほん]の間[あいだ]から、｛偶然[ぐうぜん]｝昔[むかし]の写真[しゃしん]が見[み]つかった。", vi: "Tình cờ tìm thấy tấm ảnh ngày xưa kẹp giữa cuốn sách cũ.", dis: ["わざと", "ぜひ", "せめて"] },
        { w: "ふと", pos: "adv", lv: "N3", m: "chợt, bỗng (nghĩ ra, nhìn, nhớ ra)", ex: "夜道[よみち]を歩[ある]いていて、｛ふと｝空[そら]を見上[みあ]げると、星[ほし]がとてもきれいだった。", vi: "Đang đi trên đường đêm, chợt ngước nhìn lên thì thấy sao rất đẹp.", dis: ["ぜひ", "どうか", "必ずしも"] },
        { w: "案外[あんがい]", pos: "adv", lv: "N3", m: "hóa ra lại, không ngờ (khác dự đoán)", syn: "unexpected", ex: "難[むずか]しそうに見[み]えたが、やってみたら｛案外[あんがい]｝簡単[かんたん]だった。", vi: "Trông có vẻ khó, nhưng làm thử thì hóa ra lại dễ.", dis: ["まさか", "どうか", "ぜひ"], note: "Trái nghĩa với **やはり** (đúng như dự đoán)." },
        { w: "意外[いがい]と", pos: "adv", lv: "N3", m: "bất ngờ là, hơn mình tưởng", syn: "unexpected", ex: "小[ちい]さい店[みせ]だが、料理[りょうり]は｛意外[いがい]と｝おいしかった。", vi: "Quán nhỏ thôi nhưng đồ ăn lại ngon bất ngờ.", dis: ["せめて", "必ずしも", "どうか"] }
      ]
    },
    {
      title: "Đánh giá & thái độ người nói (評価・気持ち)",
      desc: "Nghĩa phụ thuộc **cảm xúc** người nói: khen (さすが), tiếc (せっかく), cất công (わざわざ), buông xuôi (どうせ), đúng như dự đoán (やはり), ngược mong đợi (かえって)…",
      compare: [
        ["さすが", "quả đúng là, không hổ danh (khen)", "さすがプロだ"],
        ["せっかく", "đã mất công / hiếm có dịp (vậy mà… / thì…)", "せっかく〜のに・せっかくだから"],
        ["わざわざ", "cất công (tốn công, thường vì người khác)", "わざわざありがとう"],
        ["どうせ", "đằng nào cũng (bi quan, buông xuôi)", "どうせ〜のだから・どうせ〜なら"],
        ["やはり / やっぱり", "quả nhiên, đúng như dự đoán", "やっぱり雨[あめ]だった"],
        ["むしろ", "đúng hơn là, thà… còn hơn", "AよりむしろB"],
        ["かえって", "trái lại (kết quả ngược với mong đợi)", "かえって悪[わる]くなった"],
        ["とにかく", "dù sao thì, trước hết cứ", "とにかくやってみよう"],
        ["一体[いったい]", "rốt cuộc thì (nhấn mạnh câu hỏi)", "一体何[なに]が…のか"]
      ],
      tips: [
        "**せっかく** đi với **〜のに** (tiếc nuối) hoặc **〜から / 〜ので / 〜だから** (tận dụng cơ hội).",
        "**わざわざ** (cất công, sắc thái tốt) ≠ **わざと** (cố ý, thường xấu): わざわざ来てくれた / わざと負けた.",
        "**むしろ** = so sánh, chọn cái sau (AよりむしろB); **かえって** = làm A nhưng kết quả ngược lại (uống thuốc mà lại nặng hơn).",
        "**一体** luôn đi với **từ để hỏi** (何・誰・どこ・どうして…)."
      ],
      items: [
        { w: "さすが", pos: "adv", lv: "N3", m: "quả đúng là, không hổ danh", ex: "一度[いちど]聞[き]いただけで全部[ぜんぶ]覚[おぼ]えるなんて、｛さすが｝プロの歌手[かしゅ]だ。", vi: "Chỉ nghe một lần mà nhớ hết, quả không hổ danh ca sĩ chuyên nghiệp.", dis: ["どうせ", "まさか", "かえって"], note: "**さすがに** còn nghĩa \"dù sao thì cũng…\": さすがに疲れた (đến tôi cũng thấy mệt)." },
        { w: "せっかく", pos: "adv", lv: "N3", m: "đã mất công / hiếm có dịp (〜のに / 〜から)", ex: "｛せっかく｝料理[りょうり]を作[つく]ったのに、誰[だれ]も食[た]べてくれなかった。", vi: "Đã mất công nấu ăn vậy mà chẳng ai ăn cho.", dis: ["さすが", "どうせ", "まさか"] },
        { w: "わざわざ", pos: "adv", lv: "N3", m: "cất công, mất công (thường vì người khác)", ex: "遠[とお]いところを｛わざわざ｝来[き]てくださって、ありがとうございます。", vi: "Cảm ơn anh/chị đã cất công đến từ nơi xa.", dis: ["わざと", "うっかり", "どうせ"], note: "Bẫy kinh điển: **わざわざ** (cất công) ≠ **わざと** (cố ý)." },
        { w: "どうせ", pos: "adv", lv: "N3", m: "đằng nào thì cũng (buông xuôi, bi quan)", ex: "｛どうせ｝間[ま]に合[あ]わないのだから、急[いそ]いでも仕方[しかた]がない。", vi: "Đằng nào cũng không kịp nên có vội cũng vô ích.", dis: ["せっかく", "さすが", "ぜひ"] },
        { w: "やはり", pos: "adv", lv: "N4", m: "quả nhiên, đúng như dự đoán (khẩu ngữ: やっぱり)", ex: "天気予報[てんきよほう]のとおり、午後[ごご]から｛やはり｝雨[あめ]が降[ふ]り出[だ]した。", vi: "Đúng như dự báo thời tiết, từ chiều quả nhiên trời đổ mưa.", dis: ["案外", "まさか", "せっかく"], note: "Còn nghĩa \"rốt cuộc vẫn\": いろいろ考えたが、やっぱりやめた." },
        { w: "むしろ", pos: "adv", lv: "N3", m: "đúng hơn là, thà… còn hơn (AよりむしろB)", ex: "彼[かれ]は先生[せんせい]というより、｛むしろ｝友達[ともだち]のような存在[そんざい]だ。", vi: "Ông ấy không hẳn là thầy giáo, đúng hơn là giống như một người bạn.", dis: ["さすが", "どうせ", "せっかく"] },
        { w: "かえって", pos: "adv", lv: "N3", m: "trái lại, ngược lại (kết quả ngược mong đợi)", ex: "薬[くすり]を飲[の]んだら、｛かえって｝具合[ぐあい]が悪[わる]くなった。", vi: "Uống thuốc vào, trái lại người còn mệt hơn.", dis: ["さすが", "せっかく", "ぜひ"] },
        { w: "とにかく", pos: "adv", lv: "N3", m: "dù sao thì, trước hết cứ (gác chuyện khác lại)", syn: "fornow", ex: "うまくいくかどうかわからないが、｛とにかく｝一度[いちど]やってみよう。", vi: "Không biết có thành công không, nhưng dù sao cứ thử một lần đã.", dis: ["まさか", "うっかり", "必ずしも"] },
        { w: "一体[いったい]", pos: "adv", lv: "N3", m: "rốt cuộc thì, không biết… (+ từ để hỏi)", ex: "こんな夜中[よなか]に、｛一体[いったい]｝誰[だれ]が電話[でんわ]をかけてきたんだろう。", vi: "Nửa đêm thế này, rốt cuộc ai lại gọi điện đến vậy?", dis: ["さすが", "せっかく", "ぜひ"] }
      ]
    },
    {
      title: "Mức độ (程度)",
      desc: "Bẫy nằm ở **sắc thái** (ngạc nhiên, hơn mong đợi), **giới hạn trên / dưới** (せいぜい ↔ 少なくとも) và **đuôi phủ định** (大して〜ない). ほとんど, なかなか, あまり xem ở chủ đề Tần suất.",
      compare: [
        ["ずいぶん", "khá là, rất (có ngạc nhiên, so với trước)", "ずいぶん大[おお]きくなったね"],
        ["かなり", "khá nhiều, đáng kể", "かなり時間[じかん]がかかる"],
        ["けっこう / わりと", "khá… (hơn mình tưởng) / tương đối", "けっこうおいしい・わりと簡単[かんたん]"],
        ["すっかり", "hoàn toàn (thay đổi trọn vẹn)", "すっかり忘[わす]れた・すっかり暗[くら]くなった"],
        ["せいぜい", "cùng lắm, nhiều nhất cũng chỉ", "せいぜい〜ぐらいだ"],
        ["少[すく]なくとも", "ít nhất (mức tối thiểu)", "少なくとも〜はかかる"],
        ["特[とく]に / 主[おも]に", "đặc biệt là / chủ yếu", "特にいちごが好[す]き・主に部品[ぶひん]を作[つく]る"],
        ["大[たい]して〜ない", "không… lắm (= あまり〜ない)", "大して難[むずか]しくない"],
        ["たった", "chỉ, vỏn vẹn (nhấn mạnh ít)", "たった五百円[ごひゃくえん]"]
      ],
      tips: [
        "**せいぜい** (giới hạn trên: nhiều nhất) ↔ **少なくとも** (giới hạn dưới: ít nhất) – cặp hay bị tráo. Dấu hiệu: **〜は + かかる/必要** → 少なくとも.",
        "**大して** chỉ đi với **ない**: 大して高くない; ✕大して高い.",
        "**すっかり** hay đi với kết quả trọn vẹn **〜てしまった / 〜くなった**: すっかり暗くなった."
      ],
      items: [
        { w: "ずいぶん", pos: "adv", lv: "N4", m: "khá là, rất (kèm ngạc nhiên)", syn: "fairly", ex: "久[ひさ]しぶりに会[あ]ったら、近所[きんじょ]の子供[こども]が｛ずいぶん｝大[おお]きくなっていた。", vi: "Lâu ngày gặp lại, đứa trẻ hàng xóm đã lớn lên nhiều.", dis: ["大して", "せいぜい", "たった"] },
        { w: "かなり", pos: "adv", lv: "N4", m: "khá, đáng kể", syn: "fairly", ex: "駅[えき]から｛かなり｝歩[ある]くので、バスを使[つか]ったほうがいいですよ。", vi: "Từ ga phải đi bộ khá xa nên đi xe buýt thì hơn.", dis: ["大して", "たった", "必ずしも"] },
        { w: "けっこう", pos: "adv", lv: "N4", m: "khá (hơn mình tưởng)", syn: "fairly", ex: "あまり期待[きたい]していなかったが、この店[みせ]の料理[りょうり]は｛けっこう｝おいしかった。", vi: "Tôi không kỳ vọng mấy, nhưng đồ ăn quán này khá ngon.", dis: ["大して", "せいぜい", "必ずしも"] },
        { w: "わりと", pos: "adv", lv: "N3", m: "tương đối, khá (割と)", syn: "fairly", ex: "今日[きょう]のテストは｛わりと｝簡単[かんたん]だった。", vi: "Bài kiểm tra hôm nay tương đối dễ.", dis: ["大して", "せいぜい", "たった"] },
        { w: "すっかり", pos: "adv", lv: "N3", m: "hoàn toàn, sạch trơn", ex: "友達[ともだち]との約束[やくそく]を｛すっかり｝忘[わす]れていて、怒[おこ]られた。", vi: "Tôi quên béng lời hẹn với bạn nên bị giận.", dis: ["大して", "せめて", "たった"] },
        { w: "せいぜい", pos: "adv", lv: "N3", m: "cùng lắm, nhiều nhất cũng chỉ", ex: "小[ちい]さな会[かい]だから、参加者[さんかしゃ]は｛せいぜい｝二十人[にじゅうにん]ぐらいしか来[こ]ないだろう。", vi: "Buổi họp mặt nhỏ nên chắc cùng lắm chỉ khoảng 20 người đến.", dis: ["少なくとも", "大して", "まるで"], note: "**せいぜい** = giới hạn trên (không hơn); **少なくとも** = giới hạn dưới (không ít hơn)." },
        { w: "少[すく]なくとも", pos: "adv", lv: "N3", m: "ít nhất", syn: "atleast", ex: "東京[とうきょう]で部屋[へや]を借[か]りるなら、｛少[すく]なくとも｝月[つき]に八万円[はちまんえん]はかかる。", vi: "Thuê phòng ở Tokyo thì ít nhất cũng mất 80.000 yên một tháng.", dis: ["せいぜい", "たった", "大して"], note: "Dấu hiệu: **số lượng + は + かかる / 必要だ**." },
        { w: "特[とく]に", pos: "adv", lv: "N4", m: "đặc biệt là", ex: "果物[くだもの]はどれも好[す]きですが、｛特[とく]に｝いちごが大好[だいす]きです。", vi: "Trái cây nào tôi cũng thích, đặc biệt là rất mê dâu tây.", dis: ["大して", "せいぜい", "かえって"] },
        { w: "主[おも]に", pos: "adv", lv: "N3", m: "chủ yếu", ex: "この工場[こうじょう]では、｛主[おも]に｝車[くるま]の部品[ぶひん]を作[つく]っている。", vi: "Nhà máy này chủ yếu sản xuất linh kiện ô tô.", dis: ["大して", "たった", "せめて"] },
        { w: "大[たい]して", pos: "adv", lv: "N3", m: "không… lắm (+ない; = あまり〜ない)", ex: "みんな難[むずか]しいと言[い]っていたが、受[う]けてみたら｛大[たい]して｝難[むずか]しくなかった。", vi: "Ai cũng bảo khó, nhưng thi thử thì thấy không khó lắm.", dis: ["すっかり", "ぜひ", "必ず"], note: "**大して** bắt buộc đi với **〜ない**." },
        { w: "たった", pos: "adv", lv: "N3", m: "chỉ, vỏn vẹn (nhấn mạnh ít)", ex: "セールで、この服[ふく]が｛たった｝五百円[ごひゃくえん]で買[か]えた。", vi: "Nhờ đợt giảm giá, tôi mua được bộ đồ này chỉ với 500 yên.", dis: ["大して", "すっかり", "せめて"], note: "Hay đi với số lượng: たった一人・たった一日." }
      ]
    },
    {
      title: "Đi với đuôi câu cố định (呼応の副詞)",
      desc: "Dạng **chắc chắn có trong đề 文法**: phó từ đầu câu \"gọi\" một đuôi câu nhất định. Thấy phó từ → đoán đuôi; thấy đuôi → chọn phó từ.",
      compare: [
        ["必[かなら]ずしも〜ない", "không hẳn là, không phải lúc nào cũng", "〜とは限[かぎ]らない・〜わけではない"],
        ["たとえ〜ても", "cho dù (giả định)", "たとえ雨[あめ]でも"],
        ["いくら / どんなに〜ても", "dù… bao nhiêu / đến mấy", "いくら食[た]べても"],
        ["まるで〜ようだ", "cứ như thể là (ví von)", "〜ようだ・〜みたいだ"],
        ["もし〜たら", "nếu (giả định)", "〜たら・〜ば・〜なら"],
        ["万一[まんいち]〜たら / 場合[ばあい]", "lỡ như, vạn nhất (việc xấu, khả năng rất nhỏ)", "万一の場合[ばあい]は…"],
        ["どうも〜ようだ", "hình như (không rõ lý do)", "〜ようだ・〜らしい"],
        ["別[べつ]に〜ない", "không… gì đặc biệt", "別に何[なに]もない"],
        ["さっぱり〜ない", "hoàn toàn không (hiểu / biết)", "さっぱりわからない"]
      ],
      tips: [
        "**必ずしも** gần như luôn đi với **〜とは限らない / 〜わけではない** (phủ định một phần).",
        "**たとえ・いくら・どんなに** → đuôi **〜ても / 〜でも**; **もし・万一** → đuôi **〜たら / 〜ば / 〜なら / 〜場合**.",
        "**まるで** + 〜ようだ (ví von, không phải thật); **どうも / どうやら** + 〜ようだ (phỏng đoán, có thể là thật) – đừng nhầm hai loại ようだ."
      ],
      items: [
        { w: "必[かなら]ずしも", pos: "adv", lv: "N3", m: "**必ずしも** 〜とは限らない / 〜わけではない: không hẳn là", ex: "値段[ねだん]が高[たか]いものが、｛必[かなら]ずしも｝品質[ひんしつ]がいいとは限[かぎ]らない。", vi: "Đồ đắt tiền không hẳn là chất lượng tốt.", dis: ["まるで", "たとえ", "さすが"], note: "**必ずしも** (không hẳn, phủ định một phần) ≠ **必ず** (luôn luôn)." },
        { w: "たとえ", pos: "adv", lv: "N3", m: "**たとえ** 〜ても / 〜でも: cho dù", syn: "evenif", ex: "｛たとえ｝親[おや]に反対[はんたい]されても、私[わたし]はこの仕事[しごと]を続[つづ]けたい。", vi: "Cho dù bị bố mẹ phản đối, tôi vẫn muốn tiếp tục công việc này.", dis: ["まるで", "必ずしも", "どうやら"] },
        { w: "いくら", pos: "adv", lv: "N3", m: "**いくら** 〜ても: dù… bao nhiêu", syn: "evenif", ex: "｛いくら｝食[た]べても太[ふと]らない人[ひと]がうらやましい。", vi: "Tôi ghen tị với những người ăn bao nhiêu cũng không béo.", dis: ["まるで", "必ずしも", "せめて"] },
        { w: "どんなに", pos: "adv", lv: "N3", m: "**どんなに** 〜ても: dù… đến mấy", syn: "evenif", ex: "｛どんなに｝つらくても、最後[さいご]まであきらめないつもりだ。", vi: "Dù vất vả đến mấy, tôi cũng định không bỏ cuộc đến cùng.", dis: ["まるで", "必ずしも", "どうやら"] },
        { w: "まるで", pos: "adv", lv: "N3", m: "**まるで** 〜ようだ / みたいだ: cứ như là", ex: "まだ二月[にがつ]なのに、今日[きょう]は｛まるで｝春[はる]のように暖[あたた]かい。", vi: "Mới tháng Hai mà hôm nay ấm áp cứ như mùa xuân.", dis: ["どうやら", "たとえ", "必ずしも"], note: "**まるで** = ví von (thật ra không phải). **どうやら / どうも 〜ようだ** = phỏng đoán." },
        { w: "もし", pos: "adv", lv: "N4", m: "**もし** 〜たら / 〜ば / 〜なら: nếu", ex: "｛もし｝宝[たから]くじが当[あ]たったら、世界[せかい]を旅行[りょこう]したい。", vi: "Nếu trúng xổ số, tôi muốn đi du lịch vòng quanh thế giới.", dis: ["たとえ", "まるで", "必ずしも"], note: "**たとえ** đi với **〜ても**, không đi với **〜たら**." },
        { w: "万一[まんいち]", pos: "adv", lv: "N2", m: "**万一** 〜たら / 〜場合: lỡ như, vạn nhất", ex: "｛万一[まんいち]｝地震[じしん]が起[お]きた場合[ばあい]は、すぐに机[つくえ]の下[した]に入[はい]ってください。", vi: "Lỡ như xảy ra động đất thì hãy chui ngay xuống gầm bàn.", dis: ["まるで", "たとえ", "どうやら"], note: "Dùng cho việc **xấu, khả năng rất thấp**; hay gặp trong thông báo: 万一の場合は…" },
        { w: "どうも", pos: "adv", lv: "N3", m: "**どうも** 〜ようだ / らしい: hình như (không rõ lý do)", syn: "seems", ex: "熱[ねつ]はないが、｛どうも｝風邪[かぜ]をひいたようだ。", vi: "Không sốt nhưng hình như tôi bị cảm rồi.", dis: ["たとえ", "必ずしも", "せっかく"], note: "**どうも** + phủ định = mãi mà không (どうもうまくいかない); còn dùng trong chào hỏi (どうもありがとう)." },
        { w: "別[べつ]に", pos: "adv", lv: "N3", m: "**別に** 〜ない: không… gì đặc biệt", ex: "「何[なに]か困[こま]っていることある？」「いや、｛別[べつ]に｝何[なに]もないよ。」", vi: "\"Có gì khó khăn không?\" – \"Không, chẳng có gì đặc biệt cả.\"", dis: ["かなり", "ずいぶん", "ぜひ"] },
        { w: "さっぱり", pos: "adv", lv: "N3", m: "**さっぱり** 〜ない: hoàn toàn không (hiểu / biết)", ex: "先生[せんせい]の説明[せつめい]が速[はや]すぎて、｛さっぱり｝わからなかった。", vi: "Thầy giải thích nhanh quá, tôi hoàn toàn không hiểu gì.", dis: ["必ず", "ぜひ", "たった"], note: "**さっぱりする** (không có ない) = sảng khoái, thanh đạm: シャワーを浴びてさっぱりした." }
      ]
    },
    {
      title: "Cách thức & động tác (様態)",
      desc: "Mô tả **cách thực hiện** hành động: cùng lúc (一斉に, 一度に), trực tiếp (直接), mạnh / nhẹ (思い切り / そっと), bất động (じっと), qua lại (互いに). 次々に, ずっと xem ở chủ đề Tần suất.",
      compare: [
        ["一斉[いっせい]に", "đồng loạt (nhiều người / vật cùng lúc)", "一斉にスタートする"],
        ["一度[いちど]に", "cùng một lúc (một người làm nhiều thứ)", "一度に覚[おぼ]える"],
        ["直接[ちょくせつ]", "trực tiếp (không qua trung gian)", "直接会[あ]って話[はな]す"],
        ["思[おも]い切[き]り", "hết sức, thỏa thích", "思い切り遊[あそ]ぶ"],
        ["そっと", "khẽ, nhẹ nhàng (không gây tiếng động)", "そっとドアを閉[し]める"],
        ["じっと", "yên, không động đậy; chăm chú", "じっと見[み]つめる・じっと待[ま]つ"],
        ["互[たが]いに", "lẫn nhau", "互いに助[たす]け合[あ]う"]
      ],
      tips: [
        "**一斉に** (nhiều chủ thể cùng làm 1 việc) ≠ **一度に** (1 chủ thể làm nhiều việc / nhiều thứ cùng lúc).",
        "**互いに / お互いに** hay đi với động từ **〜合う**: 助け合う・話し合う.",
        "**じっと** = không cử động; **そっと** = cử động nhẹ, lặng lẽ."
      ],
      items: [
        { w: "一斉[いっせい]に", pos: "adv", lv: "N3", m: "đồng loạt (nhiều người / vật cùng lúc)", ex: "ベルが鳴[な]ると、生徒[せいと]たちは｛一斉[いっせい]に｝教室[きょうしつ]を飛[と]び出[だ]した。", vi: "Chuông vừa reo, học sinh đồng loạt ùa ra khỏi lớp.", dis: ["じっと", "互いに", "せいぜい"] },
        { w: "一度[いちど]に", pos: "adv", lv: "N3", m: "cùng một lúc, một lần (làm nhiều thứ)", ex: "そんなにたくさんの単語[たんご]を｛一度[いちど]に｝覚[おぼ]えるのは無理[むり]だ。", vi: "Học thuộc nhiều từ như thế trong một lần là không thể.", dis: ["じっと", "そっと", "互いに"] },
        { w: "直接[ちょくせつ]", pos: "adv", lv: "N3", m: "trực tiếp", ex: "大切[たいせつ]な話[はなし]なので、メールではなく｛直接[ちょくせつ]｝会[あ]って伝[つた]えたい。", vi: "Vì là chuyện quan trọng nên tôi muốn gặp trực tiếp để nói, không phải qua email.", dis: ["じっと", "せいぜい", "うっかり"] },
        { w: "思[おも]い切[き]り", pos: "adv", lv: "N3", m: "hết sức, thỏa thích", ex: "試験[しけん]が終[お]わったら、週末[しゅうまつ]は｛思[おも]い切[き]り｝遊[あそ]びたい。", vi: "Thi xong, cuối tuần tôi muốn chơi cho thỏa thích.", dis: ["じっと", "うっかり", "必ずしも"] },
        { w: "そっと", pos: "adv", lv: "N3", m: "khẽ, nhẹ nhàng, lặng lẽ", ex: "赤[あか]ちゃんが起[お]きないように、｛そっと｝ドアを閉[し]めた。", vi: "Tôi khẽ đóng cửa để em bé không thức giấc.", dis: ["思い切り", "一斉に", "せいぜい"] },
        { w: "じっと", pos: "adv", lv: "N3", m: "yên, không động đậy; chăm chú", ex: "写真[しゃしん]を撮[と]るので、そのまま｛じっと｝していてください。", vi: "Tôi chụp ảnh đây, cứ đứng yên như thế nhé.", dis: ["思い切り", "一斉に", "せいぜい"] },
        { w: "互[たが]いに", pos: "adv", lv: "N3", m: "lẫn nhau ((お)互いに)", ex: "困[こま]ったときは、｛互[たが]いに｝助[たす]け合[あ]うことが大切[たいせつ]だ。", vi: "Lúc khó khăn thì việc giúp đỡ lẫn nhau là quan trọng.", dis: ["じっと", "せいぜい", "うっかり"] }
      ]
    },
    {
      title: "Ý đồ · chuẩn bị · tạm thời (わざと・ついでに・一応…)",
      desc: "Diễn tả **ý đồ** của người làm (cố ý, nhân tiện) và **mức độ chuẩn bị** (làm trước, làm cho chắc, làm tạm).",
      compare: [
        ["わざと", "cố ý, cố tình", "わざと負[ま]ける"],
        ["ついでに", "nhân tiện, tiện thể", "Vるついでに・ついでに〜も"],
        ["あらかじめ / 前[まえ]もって", "trước (chuẩn bị sẵn)", "あらかじめ予約[よやく]する"],
        ["一応[いちおう]", "cho chắc / tạm gọi là (dù có thể không cần)", "一応確認[かくにん]する"],
        ["とりあえず", "trước mắt, tạm thời cứ (chuyện khác tính sau)", "とりあえずビール"]
      ],
      tips: [
        "**わざと** (cố ý) ≠ **わざわざ** (cất công) ≠ **つい / うっかり** (vô ý).",
        "**一応** = làm cho chắc dù có thể không cần (一応傘を持っていく); **とりあえず** = làm tạm trước, chuyện khác tính sau.",
        "**あらかじめ** hay đi với **〜ておく** và 予約・準備・連絡・知らせる."
      ],
      items: [
        { w: "わざと", pos: "adv", lv: "N3", m: "cố ý, cố tình", ex: "子供[こども]を喜[よろこ]ばせるために、父[ちち]は｛わざと｝ゲームに負[ま]けてあげた。", vi: "Để con vui, bố cố tình thua trò chơi.", dis: ["うっかり", "偶然", "せいぜい"], note: "**わざと** (cố ý) ≠ **わざわざ** (cất công vì người khác)." },
        { w: "ついでに", pos: "adv", lv: "N3", m: "nhân tiện, tiện thể", ex: "郵便局[ゆうびんきょく]へ行[い]くなら、｛ついでに｝この手紙[てがみ]も出[だ]してきてくれない？", vi: "Nếu đi bưu điện thì tiện thể gửi giúp mình lá thư này được không?", dis: ["わざと", "せいぜい", "思い切り"], note: "Mẫu ngữ pháp: **Vる / Nの + ついでに**." },
        { w: "あらかじめ", pos: "adv", lv: "N3", m: "trước, sẵn từ trước (= 前もって)", ex: "会議[かいぎ]で使[つか]う資料[しりょう]は、｛あらかじめ｝読[よ]んでおいてください。", vi: "Tài liệu dùng trong cuộc họp, hãy đọc trước nhé.", dis: ["わざと", "せいぜい", "うっかり"], note: "Hay ra 言い換え: **あらかじめ ≈ 前もって**. Thường đi với **〜ておく**." },
        { w: "一応[いちおう]", pos: "adv", lv: "N3", m: "cho chắc; tạm gọi là (dù có thể không cần)", ex: "雨[あめ]は降[ふ]らないと思[おも]うけど、｛一応[いちおう]｝傘[かさ]を持[も]っていこう。", vi: "Chắc trời không mưa đâu, nhưng cứ mang ô theo cho chắc.", dis: ["わざと", "うっかり", "せいぜい"] },
        { w: "とりあえず", pos: "adv", lv: "N3", m: "trước mắt, tạm thời cứ", syn: "fornow", ex: "細[こま]かいことは後[あと]で決[き]めることにして、｛とりあえず｝始[はじ]めましょう。", vi: "Chi tiết để sau hãy quyết, trước mắt cứ bắt đầu đã.", dis: ["うっかり", "せいぜい", "わざと"] }
      ]
    }
  ],
  tips: [
    { h: "Nhìn đuôi câu để chọn phó từ", li: [
      "**〜だろう / 〜と思う** → きっと・たぶん・おそらく; **〜かもしれない** → もしかしたら; **〜ようだ / 〜らしい** → どうやら・どうも.",
      "**〜ても / 〜でも** → たとえ・いくら・どんなに; **〜たら / 〜場合** → もし・万一.",
      "**〜ようだ (ví von) / 〜みたいだ** → まるで; **〜とは限らない / 〜わけではない** → 必ずしも.",
      "**〜ない** → 大して・別に・さっぱり; **〜とは思わなかった / 〜ないだろう** → まさか.",
      "**〜てください / 〜たい / 〜ますように** → ぜひ・どうか; **〜てしまった** (lỡ) → つい・うっかり・思わず."
    ] },
    { h: "Cặp hay bị đánh tráo", li: [
      "**わざと** (cố ý) ↔ **わざわざ** (cất công) ↔ **うっかり / つい** (vô ý).",
      "**せいぜい** (nhiều nhất) ↔ **少なくとも** (ít nhất); **せめて** = ít nhất nhưng mang ý **mong muốn**.",
      "**必ず** (luôn luôn, khẳng định) ↔ **必ずしも〜ない** (không hẳn).",
      "**やはり** (đúng như dự đoán) ↔ **案外 / 意外と** (khác dự đoán).",
      "**一斉に** (nhiều người cùng lúc) ↔ **一度に** (một người làm nhiều thứ cùng lúc)."
    ] },
    { h: "Thứ tự loại trừ khi làm bài", li: [
      "**Bước 1**: gạch chân đuôi câu, loại các phó từ **sai ngữ pháp** (cần ない mà câu khẳng định, cần ても mà câu là たら…).",
      "**Bước 2**: xem **sắc thái** – tích cực / tiêu cực, cố ý / vô ý, đúng / trái dự đoán.",
      "**Bước 3**: với 2 phương án còn lại, đọc lại cả câu và dịch thử; phó từ tần suất & thời gian xem ở chủ đề **Tần suất**."
    ] }
  ]
};
