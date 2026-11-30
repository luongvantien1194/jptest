// Ngữ pháp N3 – bản gọn để học lướt & tự test (không AI)
// Dữ liệu lấy trực tiếp từ data/grammarData_1.js (110 mẫu N3) + grammarGroups.js (23 cụm) → chuyển sang định dạng topic.js
(function () {
  var N3G = {};
  (window._grammarData || []).forEach(function (g) { N3G[g.STT] = g; });
  var plain = N3.plain;

  function splitExplain(exp) {
    var s = String(exp || ""), i = s.indexOf("Cách dùng:");
    if (i < 0) return { exp: s.trim(), use: "" };
    return { exp: s.slice(0, i).replace(/\|\s*$/, "").trim(), use: s.slice(i + 10).split("|").map(function (x) { return x.trim(); }).filter(Boolean).join(" / ") };
  }
  function splitExamples(ex) {
    return String(ex || "").split(/\s\|\s/).map(function (x) {
      x = x.trim();
      var m = x.match(/^(.*?)\s*[（(]([^（()）]*[a-zA-ZÀ-ỹ][^（()）]*)[)）]\s*$/);
      return m ? { jp: m[1], vi: m[2] } : { jp: x, vi: "" };
    }).filter(function (e) { return e.jp; });
  }
  // Lõi tiếng Nhật của mẫu: "～について／つき" → ["について", "につき"]
  function cores(structure) {
    var out = [];
    String(structure || "").replace(/[～~]/g, "").split(/[／\/]/).forEach(function (p) {
      if (/[…。]|表現|縮形/.test(p)) return;
      [p.replace(/[（(]([^）)]*)[）)]/g, "$1"), p.replace(/[（(][^）)]*[）)]/g, "")].forEach(function (x) {
        x = x.replace(/[^぀-ヿ一-鿿々ー]/g, "");
        // Bỏ lõi ghép sai từ dữ liệu dạng "に関して（て）", "などと（なんて）言う"
        if (x.length >= 2 && out.indexOf(x) < 0 && !/てて$|などとなんて/.test(x)) out.push(x);
      });
    });
    return out.sort(function (a, b) { return b.length - a.length; });
  }
  // Các mẫu gần nghĩa / thay thế được cho nhau → không làm đáp án nhiễu của nhau (giống grammar.js)
  var SYN = [
    ["について", "につき", "に関して", "に関し", "に関する"], ["わけがない", "はずがない"],
    ["しかない", "ほかない", "よりない", "よりほかない", "ほかしかたがない"], ["もちろん", "もとより", "はもちろん", "はもとより"],
    ["くらい", "ぐらい", "くらいなら", "ぐらいなら", "ほど"], ["につれ", "につれて", "にしたがって", "にしたがい", "とともに", "にともなって", "にともない"],
    ["ばかりでなく", "だけでなく"], ["みたい", "みたいだ", "よう", "ようだ", "らしい", "っぽい"], ["とおり", "とおりに", "どおり", "どおりに"],
    ["を通じて", "を通して"], ["に違いない", "に決まっている", "はずだ", "はず"], ["のではないだろうか", "ないかと思う", "のではないか"],
    ["てたまらない", "てならない"], ["にもとづいて", "にもとづき", "をもとに", "をもとにして"], ["に対し", "に対して", "に関して", "に関し"], ["反面", "半面"], ["ほど", "とおり", "とおりに", "どおり", "どおりに"] // 思った（ほど／とおり）… đều tự nhiên
  ];
  // Hợp của mọi nhóm chứa c (1 mẫu có thể gần nghĩa với nhiều nhóm)
  function synOf(c) {
    var out = [c];
    SYN.forEach(function (g) { if (g.indexOf(c) >= 0) out = out.concat(g); });
    return out;
  }

  // Đuôi thường gặp trong câu ví dụ (thể ます / です) → thử cả dạng chia
  // (Không thử bỏ だ: các đuôi はず/みたい/わけ/ということ + です đều điền được → dễ thành 2 đáp án đúng)
  var FORMS = [["", ""], ["いる", "います"], ["いる", "いました"], ["ある", "あります"], ["ない", "ません"]];

  // Đặt ｛ ｝ quanh lõi trong câu có furigana (漢字[かな]) – không cắt ngang nhóm furigana
  function markCore(raw, hit) {
    var pl = "", map = [], i = 0;
    while (i < raw.length) {
      if (raw[i] === "[") { var j = raw.indexOf("]", i); if (j > i) { i = j + 1; continue; } }
      map.push(i); pl += raw[i]; i++;
    }
    var at = pl.indexOf(hit);
    if (at < 0 || pl.charAt(at + hit.length) === "す") return null;
    var s = map[at], e = map[at + hit.length - 1] + 1;
    if (raw[e] === "[") e = raw.indexOf("]", e) + 1;
    var isK = function (c) { return /[一-鿿々]/.test(c || ""); };
    if (isK(raw[s]) && isK(raw[s - 1])) return null; // lõi bắt đầu giữa 1 từ kanji có furigana chung
    if (isK(raw[e - 1]) && isK(raw[e])) return null;
    return raw.slice(0, s) + "｛" + raw.slice(s, e) + "｝" + raw.slice(e);
  }

  var CORES = []; // { c, gi }
  var groups = (window.N3_GRAMMAR_GROUPS || []).map(function (g, gi) {
    return { gi: gi, title: g.title, compare: g.compare || [], tips: g.tips || [], n3: (g.n3 || []).filter(function (s) { return N3G[s]; }) };
  });
  var taken = {};
  groups.forEach(function (g) {
    g.n3 = g.n3.filter(function (s) { if (taken[s]) return false; taken[s] = 1; return true; }); // mỗi mẫu chỉ ở 1 cụm
    g.n3.forEach(function (s) { cores(N3G[s].Structure).forEach(function (c) { CORES.push({ c: c, gi: g.gi }); }); });
  });

  function buildItem(s, g) {
    var d = N3G[s], sp = splitExplain(d.Explanation), exs = splitExamples(d.Example), cs = cores(d.Structure);
    var it = { w: d.Structure, m: d.Meaning, form: sp.use, stt: s, syn: "c" + g.gi, note: sp.exp };
    // Câu ví dụ có đánh dấu lõi (để có câu hỏi điền chỗ trống); không được thì để nguyên câu đầu
    for (var i = 0; i < exs.length && !it.ex; i++) {
      for (var j = 0; j < cs.length && !it.ex; j++) {
        if (/だ$/.test(cs[j])) continue; // mẫu đuôi だ: chỉ hỏi nghĩa
        for (var f = 0; f < FORMS.length && !it.ex; f++) {
          var c = cs[j], fr = FORMS[f];
          if (fr[0] && !c.endsWith(fr[0])) continue;
          var hit = fr[0] ? c.slice(0, c.length - fr[0].length) + fr[1] : c;
          if (hit.length < 2) continue;
          var marked = markCore(exs[i].jp, hit);
          if (!marked) continue;
          // Đáp án nhiễu: lõi của cụm khác, chia cùng dạng, không gần nghĩa, không có sẵn trong câu
          var syn = [], pl = plain(exs[i].jp);
          cs.forEach(function (x) { syn = syn.concat(synOf(x)); });
          var pool = CORES.filter(function (x) { return x.gi !== g.gi && cs.indexOf(x.c) < 0 && syn.indexOf(x.c) < 0 && (!fr[0] || x.c.endsWith(fr[0])); })
            .map(function (x) { return fr[0] ? x.c.slice(0, x.c.length - fr[0].length) + fr[1] : x.c; })
            .filter(function (x, k, a) { return x.length >= 2 && x !== hit && a.indexOf(x) === k && pl.indexOf(x) < 0; });
          if (pool.length < 3) continue;
          it.ex = marked; it.vi = exs[i].vi; it.dis = N3.sample(pool, 3);
        }
      }
    }
    if (!it.ex && exs[0]) { it.ex = exs[0].jp; it.vi = exs[0].vi; }
    // Các ví dụ khác cho vào ghi chú
    var more = exs.filter(function (e) { return plain(e.jp) !== plain(it.ex).replace(/[｛｝]/g, ""); }).slice(0, 2);
    if (more.length) it.exs = more;
    return it;
  }

  window.N3_TOPIC = {
    key: "nguphapn3",
    short: "Ngữ pháp N3 (bản gọn)",
    title: "文法 Ngữ pháp N3 – học lướt",
    kind: "grammar",
    intro: "Bản gọn của trang **Ôn ngữ pháp N3**: đủ **110 mẫu** chia **" + groups.length + " cụm**, mỗi mẫu 1 dòng (mẫu · cách nối · nghĩa). Chạm vào dòng để xem giải thích và ví dụ. " +
      "Muốn xem mẫu N4/N5 dễ nhầm và giải thích đầy đủ → mở trang **Ôn ngữ pháp N3 (theo cụm)**.",
    groups: groups.filter(function (g) { return g.n3.length; }).map(function (g) {
      return {
        title: g.title, compare: g.compare, tips: g.tips,
        items: g.n3.map(function (s) { return buildItem(s, g); })
      };
    }),
    tips: [
      { h: "Cách học lướt", li: [
        "Mỗi lần mở 1–2 cụm: đọc bảng → bật **Che nghĩa** tự nhớ nghĩa → chạm dòng xem ví dụ.",
        "Bấm **🎯 Kiểm tra nhóm này** ngay sau khi đọc xong 1 cụm (15 câu: điền mẫu vào câu, chọn nghĩa, chọn mẫu theo nghĩa).",
        "Đánh dấu **✓** mẫu đã chắc, rồi dùng **Ẩn mục đã thuộc** + nút **↓ Chưa thuộc** để ôn phần còn lại.",
        "**📋 Bảng tóm tắt** lọc *Chưa thuộc* để xem nhanh toàn bộ mẫu còn yếu trước ngày thi."
      ] },
      { h: "Mẹo làm 文法 N3", li: [
        "Nhìn **chữ ngay trước chỗ trống** để loại đáp án sai cách nối (Vた + とたん, Nの + おかげで, Vます + がち…).",
        "Mở **📌 Bảng phân biệt nhanh** ở từng cụm – đề hay đưa các mẫu cùng cụm làm 4 đáp án.",
        "Xem thêm trang **Ngữ pháp hay ra thi** (mẫu ★★★, câu dạng đề, kính ngữ)."
      ] }
    ]
  };
})();
