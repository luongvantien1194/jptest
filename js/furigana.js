// Furigana: tự khớp chuỗi Hiragana với chuỗi Kanji của 1 từ vựng để hiện cách đọc nhỏ phía trên chữ Kanji (<ruby>).
// Data từ vựng chỉ có cả chuỗi (打ち合わせ / うちあわせ), không ghi chữ nào đọc là gì, nên khớp theo 2 bước:
//   1. Phần kana có sẵn trong chuỗi Kanji làm mốc → suy ra cách đọc của từng cụm Kanji liền nhau.
//   2. Cụm nhiều chữ: dùng âm On/Kun trong data Kanji để tách tiếp từng chữ (男性 → 男[だん]性[せい]).
//      Không tách chắc chắn được (今日, 大人…) thì để cách đọc chung trên cả cụm.
// Không khớp được (見る / みます, 早く,速く / はやく…) thì trả về null để nơi gọi hiện kiểu thường.
(function () {
  "use strict";

  var DAKUTEN = {
    か: "が", き: "ぎ", く: "ぐ", け: "げ", こ: "ご", さ: "ざ", し: "じ", す: "ず", せ: "ぜ", そ: "ぞ",
    た: "だ", ち: "ぢじ", つ: "づず", て: "で", と: "ど", は: "ばぱ", ひ: "びぴ", ふ: "ぶぷ", へ: "べぺ", ほ: "ぼぽ"
  };
  var U_TO_I = { う: "い", く: "き", ぐ: "ぎ", す: "し", つ: "ち", ぬ: "に", ぶ: "び", む: "み", る: "り" };
  var SEPARATORS = /[\/／、,，・;；]/;
  var BRACKETS = /[()（）\[\]［］「」『』]/g;

  function toHira(s) {
    return s.replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); });
  }
  // Số cũng có cách đọc riêng (１日 → ついたち) nên coi như Kanji
  function isKanji(c) { return /[\u3400-\u9fff\uf900-\ufaff々〆ヶ0-9０-９]/.test(c); }
  function isKana(c) { return /[\u3041-\u3096\u30a1-\u30faー]/.test(c); }
  function isLetter(c) { return /[A-Za-zＡ-Ｚａ-ｚ]/.test(c); }

  var readingMap = null;
  var readingMapSize = -1;

  function getReadingMap() {
    var list = (typeof kanjiData !== "undefined" ? kanjiData : []).concat(window._kanjiExtra || []);
    if (readingMap && readingMapSize === list.length) return readingMap;
    readingMap = {};
    readingMapSize = list.length;
    list.forEach(function (k) {
      if (!k || !k.kanji) return;
      var set = readingMap[k.kanji] || (readingMap[k.kanji] = new Set());
      [k.on_reading, k.kun_reading].forEach(function (raw) {
        String(raw || "").split(/[|、,;\/・\s]+/).forEach(function (r) {
          r = toHira(r).replace(/[^\u3041-\u3096ー.]/g, "");
          var full = r.replace(/\./g, "");
          if (!full) return;
          set.add(full);
          var dot = r.indexOf(".");
          if (dot <= 0) return;
          set.add(r.slice(0, dot)); // も.つ → も
          // Dạng danh từ của động từ: もつ → もち, あげる → あげ
          var last = full.slice(-1);
          if (U_TO_I[last]) set.add(full.slice(0, -1) + U_TO_I[last]);
          if (last === "る" && full.length > 2) set.add(full.slice(0, -1));
        });
      });
    });
    return readingMap;
  }

  /** Các cách đọc có thể có của 1 chữ, gồm biến âm (はな → ばな) và âm ngắt (がく → がっ). */
  function readingsOf(ch, prev) {
    var base = getReadingMap()[ch === "々" ? prev : ch];
    var out = new Set(base || []);
    Array.from(out).forEach(function (r) {
      (DAKUTEN[r.charAt(0)] || "").split("").forEach(function (d) { out.add(d + r.slice(1)); });
    });
    Array.from(out).forEach(function (r) {
      if (r.length > 1 && /[つちくき]$/.test(r)) out.add(r.slice(0, -1) + "っ");
    });
    return out;
  }

  /**
   * Tách cách đọc của 1 cụm Kanji ra từng chữ. Cho phép tối đa 1 chữ có âm lạ (không có trong data Kanji)
   * và chỉ nhận khi có đúng 1 cách tách.
   * → { segs, cost } (cost 1 = có chữ âm lạ) hoặc null nếu không tách được.
   */
  function splitCluster(text, reading) {
    var chars = Array.from(text);
    if (chars.some(function (c) { return /[0-9０-９]/.test(c); })) return null;
    var hira = toHira(reading);
    function solve(maxUnknown) {
      var found = [];
      (function walk(i, pos, unknown, acc) {
        if (found.length > 1) return;
        if (i === chars.length) {
          if (pos === hira.length) found.push(acc);
          return;
        }
        var known = readingsOf(chars[i], chars[i - 1]);
        for (var end = pos + 1; end <= hira.length; end++) {
          var isKnown = known.has(hira.slice(pos, end));
          if (!isKnown && unknown >= maxUnknown) continue;
          // Không có âm nào bắt đầu bằng ん / っ / chữ nhỏ
          if (!isKnown && /^[んっゃゅょー]/.test(hira.slice(pos))) continue;
          if (/^[ゃゅょー]/.test(hira.slice(end))) continue;
          walk(i + 1, end, unknown + (isKnown ? 0 : 1), acc.concat({ text: chars[i], rt: reading.slice(pos, end) }));
        }
      })(0, 0, 0, []);
      return found;
    }
    var exact = solve(0);
    if (exact.length) return exact.length === 1 ? { segs: exact[0], cost: 0 } : null;
    var loose = solve(1);
    return loose.length === 1 ? { segs: loose[0], cost: 1 } : null;
  }

  function buildSegments(hiragana, kanji) {
    var suffix = "";
    // 賑やか(na) / にぎやか(な): tách đuôi tính từ な ra rồi gắn lại
    var base = kanji.replace(/\s*[(（\[［](?:na|な)[)）\]］]\s*$/i, function (m) { suffix = m; return ""; });
    var reading = hiragana.replace(/\s*[(（\[［](?:na|な)[)）\]］]\s*$/i, "");
    // Cách đọc có phần chú thích thêm trong ngoặc (かい（－がい）) → không khớp
    if ((reading.match(BRACKETS) || []).length > (base.match(BRACKETS) || []).length) return null;
    // Ghi 2 cách đọc (まいとし / まいねん) cho 1 cách viết → không khớp
    if (SEPARATORS.test(reading) && !SEPARATORS.test(base)) return null;
    reading = Array.from(reading).filter(function (c) { return isKana(c) || isKanji(c) || isLetter(c); }).join("");
    var hira = toHira(reading);

    // Gom thành đoạn: cụm Kanji cần cách đọc / chữ kana làm mốc / ký hiệu (không có trong cách đọc)
    var runs = [];
    Array.from(base).forEach(function (c) {
      var type = isKanji(c) ? "kanji" : isKana(c) || isLetter(c) ? "text" : "symbol";
      var last = runs[runs.length - 1];
      if (last && last.type === type) last.text += c;
      else runs.push({ type: type, text: c });
    });
    if (!runs.some(function (r) { return r.type === "kanji"; })) return null;

    var solutions = [];
    (function walk(i, pos, acc) {
      if (solutions.length > 50) return;
      if (i === runs.length) {
        if (pos === hira.length) solutions.push(acc);
        return;
      }
      var run = runs[i];
      if (run.type === "symbol") {
        var skip = /[+＋]/.test(run.text) && hira.substr(pos, 3) === "ぷらす" ? 3 : 0; // 最高＋名詞 / さいこうプラスめいし
        return walk(i + 1, pos + skip, acc.concat({ text: run.text, rt: "" }));
      }
      if (run.type === "text") {
        var t = toHira(run.text);
        if (hira.substr(pos, t.length) === t) walk(i + 1, pos + t.length, acc.concat({ text: run.text, rt: "" }));
        return;
      }
      for (var end = pos + 1; end <= hira.length; end++) {
        walk(i + 1, end, acc.concat({ text: run.text, rt: reading.slice(pos, end) }));
      }
    })(0, 0, []);
    if (!solutions.length) return null;

    // Có nhiều cách khớp (強い印象…) → lấy cách hợp âm On/Kun nhất; vẫn ngang nhau thì bỏ
    var scored = solutions.map(function (sol) {
      var cost = 0;
      var segs = [];
      sol.forEach(function (s) {
        if (!s.rt) { segs.push(s); return; }
        if (Array.from(s.text).length === 1) {
          if (!readingsOf(s.text).has(toHira(s.rt))) cost += 2;
          segs.push(s);
          return;
        }
        var parts = splitCluster(s.text, s.rt);
        cost += parts ? parts.cost : 2;
        segs = segs.concat(parts ? parts.segs : [s]);
      });
      return { cost: cost, segs: segs };
    });
    scored.sort(function (a, b) { return a.cost - b.cost; });
    if (scored.length > 1 && scored[0].cost === scored[1].cost) return null;
    var result = scored[0].segs;
    if (suffix) result.push({ text: suffix, rt: "" });
    return result;
  }

  /** → [{ text, rt }] (rt rỗng = không cần furigana) hoặc null nếu không khớp được. */
  function segments(hiragana, kanji) {
    var h = String(hiragana || "").trim();
    var k = String(kanji || "").trim();
    return h && k ? buildSegments(h, k) : null;
  }

  /**
   * → <span> chứa <ruby>, hoặc null nếu không khớp được.
   * options.boldKanji: bọc từng chữ Kanji trong <b> (để flashcard gắn link mở chi tiết Kanji như dòng Kanji thường).
   * options.below: function(chữ Kanji) → chữ hiện ngay dưới chữ đó (vd Hán Việt). Có thì dựng dạng cột
   *   (chữ nhỏ trên / Kanji / chữ dưới) thay cho <ruby>, vì <ruby> không hiện ổn định chữ ở cả trên lẫn dưới.
   * options.stack: luôn dựng dạng cột (kể cả không có below) — để chỉnh được khoảng cách chữ nhỏ ↔ Kanji bằng CSS.
   */
  function createElement(hiragana, kanji, options) {
    var boldKanji = !!(options && options.boldKanji);
    var segs = segments(hiragana, kanji);
    if (!segs) return null;
    var below = options && typeof options.below === "function" ? options.below : null;
    if (below || (options && options.stack)) return createStack(segs, boldKanji, below);
    var root = document.createElement("span");
    root.className = "jp-furigana";
    segs.forEach(function (s) {
      if (!s.rt) {
        root.appendChild(document.createTextNode(s.text));
        return;
      }
      var ruby = document.createElement("ruby");
      Array.from(s.text).forEach(function (ch) {
        if (boldKanji && /\p{Script=Han}/u.test(ch)) {
          var b = document.createElement("b");
          b.textContent = ch;
          ruby.appendChild(b);
        } else {
          ruby.appendChild(document.createTextNode(ch));
        }
      });
      var rt = document.createElement("rt");
      rt.textContent = s.rt;
      ruby.appendChild(rt);
      root.appendChild(ruby);
    });
    return root;
  }

  function appendChar(parent, ch, boldKanji) {
    if (boldKanji && /\p{Script=Han}/u.test(ch)) {
      var b = document.createElement("b");
      b.textContent = ch;
      parent.appendChild(b);
    } else {
      parent.appendChild(document.createTextNode(ch));
    }
  }

  /** Mỗi đoạn là 1 cột: hàng chữ nhỏ / hàng chữ chính / hàng chữ dưới. Hàng trống vẫn giữ chỗ để các cột thẳng hàng. */
  function createStack(segs, boldKanji, below) {
    var root = document.createElement("span");
    root.className = "jp-furigana jp-furigana--stack";
    function span(cls, text) {
      var el = document.createElement("span");
      el.className = cls;
      if (text != null) el.textContent = text || "\u00a0";
      if (text === "") el.classList.add("jf-empty");
      return el;
    }
    segs.forEach(function (s) {
      var seg = span("jf-seg");
      seg.appendChild(span("jf-rt", s.rt || ""));
      var base = span("jf-base");
      // Đoạn kana giữ nguyên 1 khối; đoạn Kanji tách từng chữ để chữ dưới nằm đúng dưới chữ của nó
      var units = s.rt ? Array.from(s.text) : [s.text];
      units.forEach(function (u) {
        var cell = span("jf-ch");
        var main = span("jf-main");
        Array.from(u).forEach(function (ch) { appendChar(main, ch, boldKanji); });
        cell.appendChild(main);
        if (below) cell.appendChild(span("jf-below", s.rt ? String(below(u) || "") : ""));
        base.appendChild(cell);
      });
      seg.appendChild(base);
      root.appendChild(seg);
    });
    return root;
  }

  window.JpFurigana = { segments: segments, createElement: createElement };
})();
