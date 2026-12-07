// Động từ ghép (複合動詞) – N3
window.N3_TOPIC = {
  key: "fukugo",
  short: "Động từ ghép",
  title: "複合動詞 Động từ ghép",
  kind: "vocab",
  fillSurface: true,
  intro: "**Động từ ghép (複合動詞)** = động từ thể ます bỏ ます + một động từ thứ hai (降り＋出す → 降り出す). Ở N3 chúng xuất hiện nhiều trong 文脈規定 và 言い換え; mẹo là **nắm nghĩa của vế sau** (〜出す, 〜込む, 〜合う, 〜切る, 〜直す…) để đoán nghĩa, rồi **học thuộc các từ có nghĩa cố định** (申し込む, 間に合う, 見合わせる…). Đáp án nhiễu thường là **cùng vế đầu, khác vế sau** – phải đọc kỹ cả câu.",
  groups: [
    {
      title: "〜出す: bắt đầu đột ngột / lấy ra ngoài",
      desc: "**〜出す** có 2 nghĩa: (1) **bắt đầu đột ngột** (降り出す, 泣き出す – hay đi với 急に・突然); (2) **đưa ra ngoài, lôi ra** (取り出す, 呼び出す, 言い出す). 思い出す = nhớ ra (lôi ký ức ra).",
      compare: [
        ["降[ふ]り出[だ]す / 泣[な]き出[だ]す", "bắt đầu (mưa / khóc) bất chợt", "急[きゅう]に雨[あめ]が降[ふ]り出[だ]した"],
        ["言[い]い出[だ]す", "nói ra, đề xuất (trước tiên)", "旅行[りょこう]に行[い]こうと言[い]い出[だ]す"],
        ["取[と]り出[だ]す / 呼[よ]び出[だ]す", "lấy ra / gọi ra, gọi lên", "かばんから取[と]り出[だ]す"],
        ["思[おも]い出[だ]す", "nhớ ra, hồi tưởng", "昔[むかし]のことを思[おも]い出[だ]す"],
        ["〜始[はじ]める", "bắt đầu (bình thường, có chủ ý)", "勉強[べんきょう]し始[はじ]める"]
      ],
      tips: [
        "Thấy **急に・突然・いきなり** + động từ hiện tượng / cảm xúc → nghĩ ngay đến **〜出す** (bắt đầu đột ngột).",
        "**〜出す** (bắt đầu bất chợt, ngoài dự tính) ≠ **〜始める** (bắt đầu bình thường). Hành động có chủ đích kéo dài (勉強する) thì dùng 〜始める.",
        "**思い出す** (nhớ lại điều đã biết) ≠ **思いつく** (nảy ra ý mới) ≠ **覚える** (ghi nhớ, học thuộc)."
      ],
      items: [
        { w: "降[ふ]り出[だ]す", pos: "v", lv: "N3", m: "(mưa, tuyết) bắt đầu rơi bất chợt", ex: "傘[かさ]を持[も]っていなかったのに、帰[かえ]り道[みち]で急[きゅう]に雨[あめ]が｛降[ふ]り出[だ]した｝。", vi: "Không mang ô thế mà trên đường về trời đột nhiên đổ mưa.", dis: ["降り合った", "降り切った", "降り返した"] },
        { w: "泣[な]き出[だ]す", pos: "v", lv: "N3", m: "òa khóc, bật khóc", ex: "お母[かあ]さんの姿[すがた]が見[み]えなくなると、子供[こども]は急[きゅう]に｛泣[な]き出[だ]した｝。", vi: "Khi không thấy mẹ đâu, đứa bé đột nhiên òa khóc.", dis: ["泣き合った", "泣き込んだ", "泣き直した"] },
        { w: "言[い]い出[だ]す", pos: "v", lv: "N3", m: "nói ra, đề xuất (trước tiên)", ex: "週末[しゅうまつ]にキャンプに行[い]こうと最初[さいしょ]に｛言[い]い出[だ]した｝のは兄[あに]だった。", vi: "Người đầu tiên đề xuất cuối tuần đi cắm trại là anh trai tôi.", dis: ["言い返した", "言い直した", "言い合った"], note: "Còn nghĩa **nói ra điều khó nói**: 別れ話を言い出す (mở lời chia tay)." },
        { w: "思[おも]い出[だ]す", pos: "v", lv: "N4", m: "nhớ ra, nhớ lại", ex: "この歌[うた]を聞[き]くと、高校時代[こうこうじだい]のことを｛思[おも]い出[だ]す｝。", vi: "Cứ nghe bài hát này là tôi lại nhớ về thời cấp ba.", dis: ["思い込む", "落ち込む", "思いつく"] },
        { w: "取[と]り出[だ]す", pos: "v", lv: "N3", m: "lấy ra", ex: "彼[かれ]はかばんから財布[さいふ]を｛取[と]り出[だ]した｝。", vi: "Anh ấy lấy ví ra khỏi cặp.", dis: ["取り消した", "取り込んだ", "取り替えた"] },
        { w: "呼[よ]び出[だ]す", pos: "v", lv: "N3", m: "gọi ra, gọi lên (đến chỗ nào đó)", ex: "授業中[じゅぎょうちゅう]に騒[さわ]いだので、先生[せんせい]に職員室[しょくいんしつ]へ｛呼[よ]び出[だ]された｝。", vi: "Vì làm ồn trong giờ học nên tôi bị thầy gọi lên phòng giáo viên.", dis: ["呼びかけられた", "取り消された", "見逃された"] }
      ]
    },
    {
      title: "〜込む: vào bên trong / triệt để",
      desc: "**〜込む** = (1) **đi vào bên trong** (飛び込む, 書き込む, 詰め込む); (2) **chìm sâu vào một trạng thái** (落ち込む = suy sụp, 思い込む = đinh ninh). **申し込む** (đăng ký) là từ cố định – học thuộc.",
      compare: [
        ["申[もう]し込[こ]む", "đăng ký, nộp đơn (〜に)", "試験[しけん]に申[もう]し込[こ]む"],
        ["飛[と]び込[こ]む", "nhảy vào, lao vào", "プールに飛[と]び込[こ]む"],
        ["落[お]ち込[こ]む", "suy sụp, buồn chán", "失敗[しっぱい]して落[お]ち込[こ]む"],
        ["思[おも]い込[こ]む", "đinh ninh, tin chắc (thường là sai)", "休[やす]みだと思[おも]い込[こ]む"],
        ["詰[つ]め込[こ]む / 書[か]き込[こ]む", "nhồi nhét vào / viết vào", "かばんに詰[つ]め込[こ]む"]
      ],
      tips: [
        "**申し込む** đi với **に** (試験に申し込む); danh từ **申し込み** (sự đăng ký) và **申込書** (đơn đăng ký) rất hay gặp trong bài đọc.",
        "**〜と思い込む** thường hàm ý **tin nhầm**: 「今日は休みだと思い込んでいた」 = cứ đinh ninh hôm nay nghỉ (nhưng thật ra không).",
        "**落ち込む** (tâm trạng suy sụp) ≠ **落ちる** (rơi, trượt): 試験に落ちて落ち込む."
      ],
      items: [
        { w: "申[もう]し込[こ]む", pos: "v", lv: "N3", m: "đăng ký, nộp đơn", ex: "インターネットで、7月[がつ]の日本語能力試験[にほんごのうりょくしけん]に｛申[もう]し込[こ]んだ｝。", vi: "Tôi đã đăng ký kỳ thi năng lực tiếng Nhật tháng 7 qua mạng.", dis: ["落ち込んだ", "詰め込んだ", "思い込んだ"] },
        { w: "落[お]ち込[こ]む", pos: "v", lv: "N3", m: "suy sụp, chán nản; (số lượng) giảm mạnh", ex: "試験[しけん]に落[お]ちて、彼[かれ]はすっかり｛落[お]ち込[こ]んで｝いる。", vi: "Trượt kỳ thi, cậu ấy hoàn toàn suy sụp.", dis: ["申し込んで", "書き込んで", "似合って"] },
        { w: "思[おも]い込[こ]む", pos: "v", lv: "N3", m: "đinh ninh, tin chắc (thường là tin nhầm)", ex: "彼女[かのじょ]は自分[じぶん]が正[ただ]しいと｛思[おも]い込[こ]んで｝いて、人[ひと]の意見[いけん]を聞[き]かない。", vi: "Cô ấy cứ đinh ninh mình đúng nên không chịu nghe ý kiến người khác.", dis: ["思い出して", "落ち込んで", "申し込んで"] },
        { w: "飛[と]び込[こ]む", pos: "v", lv: "N3", m: "nhảy vào, lao vào", ex: "暑[あつ]かったので、子供[こども]たちは次々[つぎつぎ]にプールに｛飛[と]び込[こ]んだ｝。", vi: "Vì trời nóng nên lũ trẻ lần lượt nhảy ùm xuống bể bơi.", dis: ["思い込んだ", "詰め込んだ", "書き込んだ"] },
        { w: "詰[つ]め込[こ]む", pos: "v", lv: "N2", m: "nhồi nhét, chất đầy vào", ex: "旅行[りょこう]の前[まえ]に、スーツケースに服[ふく]をたくさん｛詰[つ]め込[こ]んだ｝。", vi: "Trước chuyến đi, tôi nhồi thật nhiều quần áo vào vali.", dis: ["落ち込んだ", "申し込んだ", "飛び込んだ"], note: "Nghĩa bóng: **知識を詰め込む** = học nhồi nhét." },
        { w: "書[か]き込[こ]む", pos: "v", lv: "N3", m: "viết vào, điền vào; đăng (bình luận) lên mạng", ex: "インターネットの掲示板[けいじばん]に他人[たにん]の悪口[わるぐち]を｛書[か]き込[こ]む｝のはやめよう。", vi: "Đừng viết lời nói xấu người khác lên diễn đàn trên mạng.", dis: ["申し込む", "飛び込む", "落ち込む"] }
      ]
    },
    {
      title: "〜合う・〜合わせる: lẫn nhau",
      desc: "**〜合う** = làm **qua lại, lẫn nhau** (話し合う, 助け合う, 知り合う). **〜合わせる** = ghép lại, sắp xếp cùng nhau (待ち合わせる, 打ち合わせる). Riêng **似合う** (hợp) và **間に合う** (kịp) là từ cố định – học thuộc.",
      compare: [
        ["話[はな]し合[あ]う", "bàn bạc với nhau", "家族[かぞく]で話[はな]し合[あ]う"],
        ["助[たす]け合[あ]う", "giúp đỡ lẫn nhau", "お互[たが]いに助[たす]け合[あ]う"],
        ["付[つ]き合[あ]う / 知[し]り合[あ]う", "hẹn hò, giao du / quen biết nhau", "大学[だいがく]で知[し]り合[あ]う"],
        ["待[ま]ち合[あ]わせる", "hẹn gặp nhau (giờ, địa điểm)", "駅[えき]で待[ま]ち合[あ]わせる"],
        ["打[う]ち合[あ]わせる", "họp bàn trước (công việc)", "部長[ぶちょう]と打[う]ち合[あ]わせる"],
        ["似合[にあ]う / 間[ま]に合[あ]う", "hợp (với ai) / kịp (giờ)", "電車[でんしゃ]に間[ま]に合[あ]う"]
      ],
      tips: [
        "Chủ ngữ của **〜合う** luôn là **từ 2 người trở lên**: AとBが話し合う / みんなで話し合う. Một người thì không dùng được.",
        "**待ち合わせ** (cuộc hẹn gặp) và **打ち合わせ** (buổi họp bàn) hay xuất hiện ở dạng danh từ trong bài nghe.",
        "**間に合う** (kịp) ↔ **乗り遅れる / 遅れる** (lỡ, trễ). 「〜で間に合う」 còn có nghĩa \"thế là đủ dùng\"."
      ],
      items: [
        { w: "話[はな]し合[あ]う", pos: "v", lv: "N3", m: "bàn bạc, thảo luận với nhau", syn: "discuss", ex: "問題[もんだい]をどう解決[かいけつ]するか、クラスのみんなで｛話[はな]し合[あ]った｝。", vi: "Cả lớp đã cùng bàn bạc xem giải quyết vấn đề thế nào.", dis: ["付き合った", "似合った", "間に合った"] },
        { w: "間[ま]に合[あ]う", pos: "v", lv: "N4", m: "kịp (giờ); đủ dùng", ex: "タクシーで急[いそ]いだので、何[なん]とか最終[さいしゅう]の新幹線[しんかんせん]に｛間[ま]に合[あ]った｝。", vi: "Đi taxi cho nhanh nên tôi đã kịp chuyến Shinkansen cuối cùng.", dis: ["似合った", "知り合った", "話し合った"], note: "Không phải V＋合う mà là **間に＋合う** (kịp vào khoảng thời gian). Trái nghĩa: **乗り遅れる**." },
        { w: "似合[にあ]う", pos: "v", lv: "N4", m: "hợp, vừa (với ai)", ex: "その帽子[ぼうし]、あなたによく｛似合[にあ]って｝いますね。", vi: "Chiếc mũ đó rất hợp với bạn đấy.", dis: ["間に合って", "話し合って", "知り合って"], note: "Cấu trúc: **(người)に似合う**. 似合わない = không hợp." },
        { w: "付[つ]き合[あ]う", pos: "v", lv: "N3", m: "hẹn hò; giao du; đi cùng (ai)", ex: "高校生[こうこうせい]のときから、彼女[かのじょ]と5年間[ねんかん]｛付[つ]き合[あ]って｝いる。", vi: "Tôi hẹn hò với cô ấy đã 5 năm, từ hồi cấp ba.", dis: ["間に合って", "似合って", "落ち込んで"], note: "Nghĩa hay gặp khác: **買い物に付き合う** = đi cùng (ai) mua sắm." },
        { w: "知[し]り合[あ]う", pos: "v", lv: "N3", m: "quen biết nhau", ex: "妻[つま]とは、大学[だいがく]のテニスサークルで｛知[し]り合[あ]った｝。", vi: "Tôi quen vợ ở câu lạc bộ tennis thời đại học.", dis: ["間に合った", "似合った", "見合わせた"], note: "Danh từ **知り合い** = người quen." },
        { w: "助[たす]け合[あ]う", pos: "v", lv: "N3", m: "giúp đỡ lẫn nhau", ex: "災害[さいがい]のときこそ、近所[きんじょ]の人[ひと]とお互[たが]いに｛助[たす]け合[あ]う｝ことが大切[たいせつ]だ。", vi: "Chính lúc thiên tai, việc giúp đỡ lẫn nhau với hàng xóm là quan trọng.", dis: ["似合う", "間に合う", "売り切れる"] },
        { w: "待[ま]ち合[あ]わせる", pos: "v", lv: "N3", m: "hẹn gặp (ở đâu, lúc nào)", ex: "土曜日[どようび]の10時[じ]に、駅[えき]の改札[かいさつ]で友達[ともだち]と｛待[ま]ち合[あ]わせた｝。", vi: "Tôi hẹn gặp bạn ở cửa soát vé nhà ga lúc 10 giờ thứ Bảy.", dis: ["見逃した", "引き受けた", "似合った"] },
        { w: "打[う]ち合[あ]わせる", pos: "v", lv: "N3", m: "họp bàn, trao đổi trước (công việc)", syn: "discuss", ex: "来週[らいしゅう]の会議[かいぎ]の進[すす]め方[かた]について、部長[ぶちょう]と｛打[う]ち合[あ]わせた｝。", vi: "Tôi đã họp bàn với trưởng phòng về cách tiến hành cuộc họp tuần sau.", dis: ["受け取った", "見逃した", "似合った"] }
      ]
    },
    {
      title: "〜切る・〜上げる: hết sạch, hoàn tất",
      desc: "**〜切る** = làm **đến hết, hoàn toàn** (使い切る, 疲れ切る); **〜切れる** = **hết** (売り切れる); **〜きれない** = không thể… hết. **〜上がる (tự) / 〜上げる (tha)** = **làm xong** (出来上がる, 書き上げる) hoặc **hướng lên** (立ち上がる, 盛り上がる).",
      compare: [
        ["売[う]り切[き]れる", "bán hết sạch (tự động từ, が)", "チケットが売[う]り切[き]れる"],
        ["使[つか]い切[き]る / 食[た]べ切[き]る", "dùng hết / ăn hết", "一人[ひとり]で食[た]べ切[き]れない"],
        ["疲[つか]れ切[き]る", "mệt rã rời", "疲[つか]れ切[き]った顔[かお]"],
        ["締[し]め切[き]る", "chốt, kết thúc nhận", "締[し]め切[き]り＝hạn chót"],
        ["出来[でき]上[あ]がる ↔ 書[か]き上[あ]げる", "xong (tự, が) ↔ viết xong (tha, を)", "料理[りょうり]が出来[でき]上[あ]がる"],
        ["立[た]ち上[あ]がる / 盛[も]り上[あ]がる", "đứng dậy / (không khí) sôi nổi", "パーティーが盛[も]り上[あ]がる"]
      ],
      tips: [
        "**〜きれない** (V-ます + きれない) = nhiều quá, không thể làm hết: 食べきれない・数えきれない・待ちきれない (nóng lòng không chờ nổi).",
        "**〜上がる** đi với **が** (出来上がる), **〜上げる** đi với **を** (書き上げる・仕上げる) – nhìn trợ từ để chọn.",
        "**締め切り** (hạn chót nộp) là danh từ cực hay gặp trong bài đọc thông báo."
      ],
      items: [
        { w: "売[う]り切[き]れる", pos: "v", lv: "N3", m: "bán hết, hết hàng", ex: "人気[にんき]のケーキは、昼前[ひるまえ]に全部[ぜんぶ]｛売[う]り切[き]れて｝しまった。", vi: "Loại bánh được ưa chuộng đã bán hết sạch trước buổi trưa.", dis: ["似合って", "落ち込んで", "盛り上がって"], note: "Tự động từ: **〜が売り切れる**. Danh từ **売り切れ** (hết hàng) hay thấy trên biển báo." },
        { w: "締[し]め切[き]る", pos: "v", lv: "N3", m: "chốt, kết thúc nhận (hồ sơ…); đóng kín", ex: "このコンテストの申[もう]し込[こ]みは、今月末[こんげつまつ]で｛締[し]め切[き]ります｝。", vi: "Việc đăng ký cuộc thi này sẽ kết thúc vào cuối tháng này.", dis: ["疲れ切ります", "使い切ります", "言い切ります"] },
        { w: "使[つか]い切[き]る", pos: "v", lv: "N3", m: "dùng hết sạch", ex: "冷蔵庫[れいぞうこ]の野菜[やさい]を、腐[くさ]る前[まえ]に全部[ぜんぶ]｛使[つか]い切[き]った｝。", vi: "Tôi đã dùng hết rau trong tủ lạnh trước khi chúng bị hỏng.", dis: ["売り切れた", "疲れ切った", "言い切った"] },
        { w: "疲[つか]れ切[き]る", pos: "v", lv: "N2", m: "mệt rã rời, kiệt sức", ex: "一日中[いちにちじゅう]歩[ある]き回[まわ]って、すっかり｛疲[つか]れ切[き]って｝しまった。", vi: "Đi bộ khắp nơi cả ngày nên tôi mệt rã rời.", dis: ["売り切れて", "締め切って", "言い切って"] },
        { w: "言[い]い切[き]る", pos: "v", lv: "N2", m: "khẳng định chắc chắn, nói dứt khoát", ex: "彼[かれ]は「この計画[けいかく]は絶対[ぜったい]に成功[せいこう]する」と自信[じしん]を持[も]って｛言[い]い切[き]った｝。", vi: "Anh ấy tự tin khẳng định chắc nịch: \"Kế hoạch này nhất định sẽ thành công\".", dis: ["売り切れた", "締め切った", "疲れ切った"] },
        { w: "食[た]べ切[き]る", pos: "v", lv: "N3", m: "ăn hết (〜きれない: không ăn hết nổi)", ex: "料理[りょうり]が多[おお]すぎて、一人[ひとり]では｛食[た]べ切[き]れない｝。", vi: "Đồ ăn nhiều quá, một mình không ăn hết được.", dis: ["食べかけない", "食べ直さない", "食べ合わない"], note: "Hay viết bằng kana: 食べきれない. Mẫu **V-ます＋きれない** = không thể làm hết." },
        { w: "出来[でき]上[あ]がる", pos: "v", lv: "N3", m: "hoàn thành, làm xong (tự động từ)", ex: "料理[りょうり]が｛出来[でき]上[あ]がる｝まで、もう少[すこ]し待[ま]ってください。", vi: "Hãy đợi thêm chút nữa cho đến khi món ăn làm xong.", dis: ["書き上げる", "立ち上がる", "盛り上がる"], note: "**出来上がる (tự, が)** ↔ **書き上げる・仕上げる (tha, を)**: 料理が出来上がる / レポートを書き上げる." },
        { w: "書[か]き上[あ]げる", pos: "v", lv: "N3", m: "viết xong", ex: "徹夜[てつや]して、やっと卒業論文[そつぎょうろんぶん]を｛書[か]き上[あ]げた｝。", vi: "Thức trắng đêm, cuối cùng tôi cũng viết xong luận văn tốt nghiệp.", dis: ["出来上がった", "立ち上がった", "盛り上がった"] },
        { w: "立[た]ち上[あ]がる", pos: "v", lv: "N3", m: "đứng dậy; (máy tính) khởi động", ex: "名前[なまえ]を呼[よ]ばれて、彼[かれ]は椅子[いす]から｛立[た]ち上[あ]がった｝。", vi: "Được gọi tên, anh ấy đứng dậy khỏi ghế.", dis: ["出来上がった", "盛り上がった", "書き上げた"] },
        { w: "盛[も]り上[あ]がる", pos: "v", lv: "N3", m: "(không khí) sôi nổi, hào hứng", ex: "昨日[きのう]のパーティーは、ゲームのおかげでとても｛盛[も]り上[あ]がった｝。", vi: "Bữa tiệc hôm qua rất sôi nổi nhờ có trò chơi.", dis: ["立ち上がった", "書き上げた", "売り切れた"] }
      ]
    },
    {
      title: "〜直す・〜返す: làm lại / lặp lại / đáp trả",
      desc: "**〜直す** = **làm lại** (cho đúng / tốt hơn): やり直す, 書き直す, 見直す, 考え直す. **〜返す** = **lặp lại / đáp trả / quay lại**: 繰り返す, 言い返す, 引き返す; **〜返る** = quay lại (tự động từ): 振り返る.",
      compare: [
        ["やり直[なお]す / 書[か]き直[なお]す", "làm lại / viết lại", "最初[さいしょ]からやり直[なお]す"],
        ["見[み]直[なお]す", "xem lại; nhìn nhận lại (theo hướng tốt)", "答[こた]えを見[み]直[なお]す"],
        ["考[かんが]え直[なお]す", "suy nghĩ lại, đổi ý", "計画[けいかく]を考[かんが]え直[なお]す"],
        ["繰[く]り返[かえ]す", "lặp đi lặp lại", "同[おな]じ失敗[しっぱい]を繰[く]り返[かえ]す"],
        ["言[い]い返[かえ]す", "cãi lại, đáp trả", "親[おや]に言[い]い返[かえ]す"],
        ["振[ふ]り返[かえ]る", "ngoảnh lại; nhìn lại (quá khứ)", "一年[いちねん]を振[ふ]り返[かえ]る"]
      ],
      tips: [
        "Thấy **もう一度・最初から** + làm lại cho đúng → **〜直す**.",
        "**見直す** có 2 nghĩa: (1) xem lại, rà soát; (2) **nhìn nhận lại (ai) theo hướng tốt hơn**: 彼を見直した = thấy anh ấy giỏi hơn mình tưởng.",
        "**振り返る** (quay đầu lại / nhìn lại quá khứ) ≠ **引き返す** (quay ngược lại đường cũ)."
      ],
      items: [
        { w: "やり直[なお]す", pos: "v", lv: "N3", m: "làm lại (từ đầu)", ex: "間違[まちが]いが多[おお]かったので、最初[さいしょ]から｛やり直[なお]した｝。", vi: "Vì sai nhiều quá nên tôi làm lại từ đầu.", dis: ["やりかけた", "見逃した", "似合った"] },
        { w: "見[み]直[なお]す", pos: "v", lv: "N3", m: "xem lại, rà soát; nhìn nhận lại (ai) tốt hơn", ex: "提出[ていしゅつ]する前[まえ]に、もう一度[いちど]答[こた]えを｛見[み]直[なお]して｝ください。", vi: "Trước khi nộp, hãy xem lại đáp án một lần nữa.", dis: ["見送って", "見逃して", "見かけて"] },
        { w: "書[か]き直[なお]す", pos: "v", lv: "N3", m: "viết lại", ex: "字[じ]が汚[きたな]くて読[よ]めないので、レポートを｛書[か]き直[なお]した｝。", vi: "Chữ xấu quá không đọc được nên tôi viết lại bản báo cáo.", dis: ["書きかけた", "落ち込んだ", "見逃した"] },
        { w: "考[かんが]え直[なお]す", pos: "v", lv: "N3", m: "suy nghĩ lại, xem xét lại", ex: "留学[りゅうがく]をやめるなんて、もう一度[いちど]よく｛考[かんが]え直[なお]した｝ほうがいいよ。", vi: "Bỏ du học à? Cậu nên suy nghĩ lại thật kỹ một lần nữa đi.", dis: ["疲れ切った", "売り切れた", "似合った"] },
        { w: "繰[く]り返[かえ]す", pos: "v", lv: "N3", m: "lặp đi lặp lại", ex: "同[おな]じ間違[まちが]いを二度[にど]と｛繰[く]り返[かえ]さない｝ように気[き]をつけます。", vi: "Tôi sẽ cẩn thận để không bao giờ lặp lại lỗi tương tự nữa.", dis: ["似合わない", "間に合わない", "付き合わない"] },
        { w: "言[い]い返[かえ]す", pos: "v", lv: "N3", m: "cãi lại, đáp trả", ex: "先生[せんせい]に注意[ちゅうい]されて、彼[かれ]は思[おも]わず｛言[い]い返[かえ]した｝。", vi: "Bị thầy nhắc nhở, cậu ấy buột miệng cãi lại.", dis: ["売り切れた", "見合わせた", "似合った"] },
        { w: "振[ふ]り返[かえ]る", pos: "v", lv: "N3", m: "ngoảnh lại; nhìn lại (quá khứ)", ex: "後[うし]ろから名前[なまえ]を呼[よ]ばれて、｛振[ふ]り返[かえ]った｝。", vi: "Nghe ai gọi tên từ phía sau, tôi ngoảnh lại.", dis: ["振り込んだ", "売り切れた", "間に合った"], note: "Nghĩa bóng: **この一年を振り返る** = nhìn lại một năm qua. Cẩn thận: **振り込む** = chuyển khoản." }
      ]
    },
    {
      title: "〜かける・〜かけ: hướng tới người khác / dở dang",
      desc: "**〜かける** có 2 nghĩa: (1) **hướng hành động tới người khác** (話しかける, 呼びかける; 見かける = tình cờ bắt gặp); (2) **đang làm dở, suýt** (言いかける, 食べかけのパン).",
      compare: [
        ["話[はな]しかける", "bắt chuyện (〜に)", "知[し]らない人[ひと]に話[はな]しかける"],
        ["呼[よ]びかける", "kêu gọi", "節電[せつでん]を呼[よ]びかける"],
        ["見[み]かける", "tình cờ thấy, bắt gặp", "駅[えき]でよく見[み]かける"],
        ["言[い]いかける", "định nói (rồi thôi)", "何[なに]か言[い]いかけてやめた"],
        ["V-ます＋かけの＋N", "N đang làm dở", "食[た]べかけのパン・読[よ]みかけの本[ほん]"]
      ],
      tips: [
        "**〜かけの N** (食べかけの・読みかけの・飲みかけの) = làm **dở dang**, chưa xong – hay ra trong phần 文法.",
        "**見かける** = nhìn thấy **tình cờ** (không cố ý), khác **見つける** = tìm thấy (sau khi tìm)."
      ],
      items: [
        { w: "話[はな]しかける", pos: "v", lv: "N3", m: "bắt chuyện, nói chuyện với (ai)", ex: "駅[えき]で知[し]らない人[ひと]に英語[えいご]で｛話[はな]しかけられた｝。", vi: "Tôi bị một người lạ bắt chuyện bằng tiếng Anh ở nhà ga.", dis: ["話し合われた", "取り消された", "締め切られた"] },
        { w: "見[み]かける", pos: "v", lv: "N3", m: "tình cờ thấy, bắt gặp", ex: "最近[さいきん]、駅前[えきまえ]でよく外国人[がいこくじん]観光客[かんこうきゃく]を｛見[み]かける｝。", vi: "Dạo này tôi hay bắt gặp khách du lịch nước ngoài ở trước ga.", dis: ["見合わせる", "取り消す", "締め切る"] },
        { w: "呼[よ]びかける", pos: "v", lv: "N3", m: "kêu gọi", ex: "市[し]は、夏[なつ]の間[あいだ]、住民[じゅうみん]に節電[せつでん]を｛呼[よ]びかけて｝いる。", vi: "Thành phố đang kêu gọi người dân tiết kiệm điện trong mùa hè.", dis: ["呼び出して", "締め切って", "似合って"] },
        { w: "言[い]いかける", pos: "v", lv: "N3", m: "định nói, nói dở chừng", ex: "彼女[かのじょ]は何[なに]か｛言[い]いかけた｝が、途中[とちゅう]でやめてしまった。", vi: "Cô ấy định nói gì đó nhưng giữa chừng lại thôi.", dis: ["言い切った", "見逃した", "売り切れた"] },
        { w: "食[た]べかけ", pos: "n", lv: "N3", m: "(đồ) đang ăn dở", ex: "机[つくえ]の上[うえ]に｛食[た]べかけ｝のりんごが置[お]いてある。", vi: "Trên bàn có quả táo đang ăn dở.", dis: ["売り切れ", "締め切り", "取り消し"], note: "Mẫu **V-ます＋かけの＋N**: 読みかけの本 (sách đang đọc dở), 飲みかけのコーヒー." }
      ]
    },
    {
      title: "Vế đầu 取り〜・引き〜",
      desc: "**取り〜** mang sắc thái \"cầm, nắm lấy\" (取り出す, 取り消す, 取り替える…); **引き〜** sắc thái \"kéo\" (引き出す, 引き受ける, 引き返す). Nghĩa nhiều từ đã cố định → nên học theo cụm: 予約を取り消す, 仕事を引き受ける.",
      compare: [
        ["取[と]り消[け]す", "hủy bỏ (đặt chỗ, đơn hàng, lời nói)", "予約[よやく]を取[と]り消[け]す"],
        ["取[と]り替[か]える", "thay, đổi (cái mới / cái khác)", "電池[でんち]を取[と]り替[か]える"],
        ["取[と]り上[あ]げる / 取[と]り入[い]れる", "đề cập, tịch thu / tiếp thu, đưa vào", "意見[いけん]を取[と]り入[い]れる"],
        ["引[ひ]き受[う]ける", "nhận lời, đảm nhận", "仕事[しごと]を引[ひ]き受[う]ける"],
        ["引[ひ]き出[だ]す / 引[ひ]き返[かえ]す", "rút (tiền) / quay trở lại", "お金[かね]を引[ひ]き出[だ]す"],
        ["引[ひ]っ越[こ]す", "chuyển nhà", "東京[とうきょう]へ引[ひ]っ越[こ]す"]
      ],
      tips: [
        "**取り消す** = hủy (キャンセルする); **取り替える** = thay cái khác (交換する) – hay bị đánh tráo.",
        "**取り上げる** 2 nghĩa: báo chí **đưa tin, đề cập** (ニュースで取り上げる) / **tịch thu** (先生に携帯を取り上げられた).",
        "引き + k → **引っ** (âm ngắt): 引っ越す, 引っ張る, 引っ込む."
      ],
      items: [
        { w: "取[と]り消[け]す", pos: "v", lv: "N3", m: "hủy bỏ (đặt chỗ, lời nói…)", ex: "急用[きゅうよう]ができたので、ホテルの予約[よやく]を｛取[と]り消[け]した｝。", vi: "Có việc gấp nên tôi đã hủy đặt phòng khách sạn.", dis: ["取り出した", "取り入れた", "見かけた"] },
        { w: "取[と]り替[か]える", pos: "v", lv: "N3", m: "thay, đổi (cái khác)", ex: "電池[でんち]が切[き]れたので、新[あたら]しいのに｛取[と]り替[か]えた｝。", vi: "Pin hết nên tôi đã thay pin mới.", dis: ["取り消した", "取り出した", "取り上げた"] },
        { w: "取[と]り上[あ]げる", pos: "v", lv: "N3", m: "đề cập, đưa tin; tịch thu", ex: "新聞[しんぶん]は、その事件[じけん]を一面[いちめん]で大[おお]きく｛取[と]り上[あ]げた｝。", vi: "Tờ báo đã đưa tin lớn về vụ việc đó trên trang nhất.", dis: ["取り替えた", "取り消した", "取り出した"] },
        { w: "取[と]り入[い]れる", pos: "v", lv: "N2", m: "tiếp thu, đưa vào (áp dụng)", ex: "若[わか]い社員[しゃいん]の意見[いけん]を｛取[と]り入[い]れて｝、新[あたら]しい商品[しょうひん]を作[つく]った。", vi: "Công ty đã tiếp thu ý kiến của nhân viên trẻ để làm ra sản phẩm mới.", dis: ["取り出して", "売り切れて", "落ち込んで"] },
        { w: "引[ひ]き受[う]ける", pos: "v", lv: "N3", m: "nhận lời, đảm nhận", ex: "忙[いそが]しかったが、友達[ともだち]の頼[たの]みを断[ことわ]れずに｛引[ひ]き受[う]けた｝。", vi: "Dù bận nhưng không từ chối được nên tôi đã nhận lời nhờ vả của bạn.", dis: ["引き返した", "引き出した", "引っ越した"] },
        { w: "引[ひ]き出[だ]す", pos: "v", lv: "N3", m: "rút (tiền); kéo ra; khơi gợi (khả năng)", ex: "旅行[りょこう]の前[まえ]に、ATMでお金[かね]を｛引[ひ]き出[だ]した｝。", vi: "Trước chuyến đi, tôi đã rút tiền ở ATM.", dis: ["引き受けた", "引き返した", "引っ越した"] },
        { w: "引[ひ]き返[かえ]す", pos: "v", lv: "N3", m: "quay trở lại (đường cũ)", ex: "雨[あめ]が強[つよ]くなったので、山[やま]の途中[とちゅう]で｛引[ひ]き返[かえ]した｝。", vi: "Vì mưa to hơn nên chúng tôi quay lại giữa đường lên núi.", dis: ["引き受けた", "引き出した", "引っ越した"] },
        { w: "引[ひ]っ越[こ]す", pos: "v", lv: "N4", m: "chuyển nhà", ex: "来月[らいげつ]、会社[かいしゃ]の近[ちか]くのアパートに｛引[ひ]っ越[こ]す｝予定[よてい]だ。", vi: "Tháng sau tôi dự định chuyển đến căn hộ gần công ty.", dis: ["引き受ける", "引き出す", "見合わせる"] }
      ]
    },
    {
      title: "Vế đầu 見〜・思い〜・乗り〜・受け〜",
      desc: "Nhóm từ ghép học **theo vế đầu**: **見〜** (nhìn: 見送る, 見逃す, 見合わせる), **思い〜** (nghĩ: 思いつく, 思い切って), **乗り〜** (lên xe: 乗り換える, 乗り遅れる), **受け〜** (nhận: 受け取る, 受け付ける), cùng **落ち着く**. Nghĩa nhiều từ đã xa nghĩa gốc → học kèm ngữ cảnh.",
      compare: [
        ["見[み]送[おく]る", "tiễn; tạm gác (kế hoạch)", "空港[くうこう]で友達[ともだち]を見[み]送[おく]る"],
        ["見[み]逃[のが]す", "bỏ lỡ (không xem được); bỏ qua", "ドラマを見[み]逃[のが]す"],
        ["見[み]合[あ]わせる", "tạm hoãn, tạm dừng", "運転[うんてん]を見[み]合[あ]わせる"],
        ["思[おも]いつく / 思[おも]い切[き]って", "nảy ra (ý) / mạnh dạn, dứt khoát", "いい案[あん]を思[おも]いつく"],
        ["乗[の]り換[か]える / 乗[の]り遅[おく]れる", "đổi tàu xe / lỡ tàu xe", "終電[しゅうでん]に乗[の]り遅[おく]れる"],
        ["受[う]け取[と]る / 受[う]け付[つ]ける", "nhận (đồ) / tiếp nhận (hồ sơ)", "荷物[にもつ]を受[う]け取[と]る"]
      ],
      tips: [
        "**見合わせる** (tạm dừng) là từ của **thông báo tàu điện**: 「運転を見合わせております」 – rất hay gặp trong phần nghe.",
        "**受け取る** = người **nhận** đồ / tiền; **受け付ける** = bên tổ chức **tiếp nhận** đơn, hồ sơ (受付 = quầy lễ tân).",
        "**思い切って** (dạng て, dùng như phó từ) = lấy hết can đảm làm điều mình còn do dự."
      ],
      items: [
        { w: "見[み]送[おく]る", pos: "v", lv: "N3", m: "tiễn; tạm gác, bỏ qua (kế hoạch)", ex: "留学[りゅうがく]する友達[ともだち]を、空港[くうこう]まで｛見[み]送[おく]り｝に行[い]った。", vi: "Tôi ra tận sân bay để tiễn người bạn đi du học.", dis: ["見直し", "見逃し", "見かけ"], note: "Nghĩa 2: **計画を見送る** = tạm gác, không thực hiện kế hoạch." },
        { w: "見[み]逃[のが]す", pos: "v", lv: "N3", m: "bỏ lỡ (không xem được); bỏ qua, làm ngơ", ex: "楽[たの]しみにしていたドラマを、うっかり｛見[み]逃[のが]して｝しまった。", vi: "Vì sơ ý mà tôi lỡ mất bộ phim truyền hình mình mong chờ.", dis: ["見かけて", "見合わせて", "見上げて"], note: "Nghĩa 2: **今回だけは見逃してあげる** = lần này bỏ qua cho." },
        { w: "見[み]合[あ]わせる", pos: "v", lv: "N2", m: "tạm hoãn, tạm dừng; nhìn nhau", ex: "強風[きょうふう]のため、電車[でんしゃ]は現在[げんざい]運転[うんてん]を｛見[み]合[あ]わせて｝います。", vi: "Do gió mạnh, tàu điện hiện đang tạm dừng chạy.", dis: ["見逃して", "見かけて", "見上げて"] },
        { w: "思[おも]いつく", pos: "v", lv: "N3", m: "nảy ra, chợt nghĩ ra (ý tưởng)", ex: "お風呂[ふろ]に入[はい]っているときに、いいアイデアを｛思[おも]いついた｝。", vi: "Lúc đang tắm, tôi chợt nảy ra một ý tưởng hay.", dis: ["思い込んだ", "落ち込んだ", "引き返した"] },
        { w: "思[おも]い切[き]って", pos: "adv", lv: "N3", m: "mạnh dạn, dứt khoát (làm điều còn do dự)", ex: "ずっと迷[まよ]っていたが、｛思[おも]い切[き]って｝彼女[かのじょ]に告白[こくはく]した。", vi: "Tôi đã do dự mãi, nhưng rồi mạnh dạn tỏ tình với cô ấy.", dis: ["思い込んで", "売り切れて", "間に合って"], note: "Gốc: **思い切る** (dứt khoát). Khác **思い切り** = hết sức, thỏa thích (思い切り遊ぶ)." },
        { w: "乗[の]り換[か]える", pos: "v", lv: "N4", m: "đổi (tàu, xe), chuyển tuyến", ex: "東京駅[とうきょうえき]で新幹線[しんかんせん]に｛乗[の]り換[か]えて｝ください。", vi: "Hãy đổi sang tàu Shinkansen ở ga Tokyo.", dis: ["乗り遅れて", "乗り越して", "引き返して"], note: "Danh từ **乗り換え** (sự chuyển tàu). Cẩn thận: **乗り越す** = đi quá ga." },
        { w: "乗[の]り遅[おく]れる", pos: "v", lv: "N3", m: "lỡ (tàu, xe), trễ chuyến", ex: "寝坊[ねぼう]して、いつもの電車[でんしゃ]に｛乗[の]り遅[おく]れた｝。", vi: "Ngủ quên nên tôi lỡ chuyến tàu thường đi.", dis: ["乗り換えた", "乗り越した", "似合った"] },
        { w: "受[う]け取[と]る", pos: "v", lv: "N3", m: "nhận (đồ, tiền, thư)", ex: "昨日[きのう]ネットで注文[ちゅうもん]した荷物[にもつ]を、今日[きょう]コンビニで｛受[う]け取[と]った｝。", vi: "Hôm nay tôi đã nhận ở cửa hàng tiện lợi gói hàng đặt mua trên mạng hôm qua.", dis: ["打ち合わせた", "引き返した", "見合わせた"] },
        { w: "受[う]け付[つ]ける", pos: "v", lv: "N3", m: "tiếp nhận (đơn, hồ sơ)", ex: "参加[さんか]の申[もう]し込[こ]みは、窓口[まどぐち]で朝[あさ]9時[じ]から｛受[う]け付[つ]けて｝います。", vi: "Đơn đăng ký tham gia được tiếp nhận tại quầy từ 9 giờ sáng.", dis: ["打ち合わせて", "引き返して", "落ち着いて"] },
        { w: "落[お]ち着[つ]く", pos: "v", lv: "N3", m: "bình tĩnh, ổn định", ex: "試験[しけん]の前[まえ]に深呼吸[しんこきゅう]をすると、気持[きも]ちが｛落[お]ち着[つ]く｝。", vi: "Hít thở sâu trước giờ thi thì tâm trạng sẽ bình tĩnh lại.", dis: ["落ち込む", "売り切れる", "間に合う"], note: "**落ち着く** (bình tĩnh lại) ↔ **落ち込む** (suy sụp) – cùng vế đầu 落ち, nghĩa trái ngược." }
      ]
    }
  ],
  tips: [
    { h: "Đoán nghĩa từ vế sau", li: [
      "**〜出す** bắt đầu đột ngột / ra ngoài · **〜込む** vào trong / chìm sâu · **〜合う** lẫn nhau.",
      "**〜切る** hết sạch, hoàn toàn · **〜きれない** không thể… hết · **〜上がる / 〜上げる** làm xong.",
      "**〜直す** làm lại · **〜返す** lặp lại / đáp trả / quay lại · **〜かける** hướng tới người khác / dở dang."
    ] },
    { h: "Mẹo làm câu 文脈規定", li: [
      "**Bước 1 – nhìn trợ từ**: が → tự động từ (売り切れる, 出来上がる); を → tha động từ (使い切る, 書き上げる); に → 申し込む, 乗り換える, 間に合う….",
      "**Bước 2 – tìm từ khoá**: 急に → 〜出す; もう一度・最初から → 〜直す; お互いに・みんなで → 〜合う; 全部 → 〜切る.",
      "**Bước 3 – cẩn thận các từ cùng vế đầu**: 思い出す / 思いつく / 思い込む, 取り消す / 取り替える, 見送る / 見逃す / 見合わせる – đáp án nhiễu hay lấy từ đây."
    ] },
    { h: "Nhớ cả dạng danh từ", li: [
      "Nhiều động từ ghép có danh từ (thể ます bỏ ます) dùng rất nhiều: 申し込み・締め切り・売り切れ・待ち合わせ・打ち合わせ・乗り換え・受付・知り合い・引っ越し・見送り."
    ] }
  ]
};
