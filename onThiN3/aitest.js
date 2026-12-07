// ===== Test AI cho trang chủ đề (tab "🤖 Test AI", mở thẳng bằng ?tab=ai) =====
// Luồng giống tab "Luyện thi" (?tab=exam) của app chính:
//   chọn phạm vi + số câu + dạng câu → app soạn prompt (mỗi câu kiểm tra 1 từ / mẫu của chủ đề) → mở ChatGPT (prompt đã copy)
//   → dán JSON ChatGPT trả về → làm bài → nộp → chấm điểm, xem lời giải, nhảy tới từ làm sai.
// Trạng thái (đề đang chờ dán, bài đang làm, lịch sử) lưu localStorage: n3topic_<key>_ai, n3topic_<key>_aihist.
(function () {
  "use strict";
  var esc = N3.esc;
  var CHATGPT_URL = "https://chatgpt.com/";
  var URL_MAX = 12000; // URL ?q= dài hơn thì chỉ mở ChatGPT trống, người dùng tự dán prompt đã copy
  var HIST_MAX = 20;

  // Dạng câu hỏi (theo đề JLPT N3) – spec là mô tả cho ChatGPT
  var TYPES = {
    KANJI: { jp: "漢字読み", vi: "Cách đọc kanji",
      spec: "q là 1 câu tự nhiên, trong đó từ mục tiêu (viết bằng kanji + 送り仮名) đặt trong 【】; options là 4 cách đọc bằng hiragana, đáp án nhiễu là cách đọc của động từ khác cùng đuôi, sai trường âm / âm đục / âm ngắt, nhầm âm On – Kun." },
    HYOKI: { jp: "表記", vi: "Cách viết kanji",
      spec: "q là 1 câu tự nhiên, trong đó từ mục tiêu viết bằng hiragana đặt trong 【】; options là 4 cách viết bằng kanji, đáp án nhiễu là chữ cùng âm khác nghĩa hoặc chữ giống hình." },
    BUNMYAKU: { jp: "文脈規定", vi: "Điền từ theo ngữ cảnh",
      spec: "q là 1 câu có （　）; đáp án đúng là từ mục tiêu (chia đúng thể nếu cần); options là 4 từ cùng loại từ, chỉ 1 từ hợp ngữ cảnh; đáp án nhiễu ưu tiên từ trái nghĩa, gần nghĩa nhưng sai sắc thái, cùng chủ đề." },
    IIKAE: { jp: "言い換え類義", vi: "Từ gần nghĩa",
      spec: "q là 1 câu có từ mục tiêu đặt trong 【】; options là 4 từ / cụm, chỉ 1 gần nghĩa nhất với phần 【】 (thường là cách nói dễ hơn); đáp án nhiễu cùng chủ đề nhưng khác nghĩa, hoặc trái nghĩa." },
    YOUHOU: { jp: "用法", vi: "Cách dùng từ",
      spec: "q chỉ ghi đúng từ mục tiêu; options là 4 câu đều có dùng từ đó, chỉ 1 câu dùng đúng nghĩa / ngữ cảnh / kết hợp từ." },
    KEISHIKI: { jp: "文法形式の判断", vi: "Chọn ngữ pháp đúng",
      spec: "q là 1 câu (có thể là hội thoại ngắn A：… B：…) có （　）; đáp án đúng là mẫu ngữ pháp mục tiêu (đã nối / chia đúng); options là 4 mẫu dễ nhầm (cùng nhóm nghĩa hoặc cùng cách nối), chỉ 1 đúng." },
    NARABE: { jp: "文の組み立て", vi: "Sắp xếp câu (★)",
      spec: "q là câu có dùng mẫu mục tiêu, có đúng 4 chỗ trống viết ＿＿ cách nhau bằng dấu cách, 1 trong 4 chỗ thay bằng ★ (vị trí ★ đổi giữa các câu), vd: \"あそこで ＿＿ ＿＿ ★ ＿＿ は田中さんです。\"; options là 4 cụm cần xếp; answer là cụm đứng ở vị trí ★; thêm full = câu hoàn chỉnh đã xếp đúng." },
    JITA: { jp: "自動詞・他動詞", vi: "Tự / tha động từ",
      spec: "q là 1 câu có （　） chứa trợ từ + động từ mục tiêu; options là 4 cách điền gồm trợ từ が/を + động từ tự / tha cùng cặp, chia cùng thể (vd \"が開いて / を開いて / が開けて / を開けて\"); chỉ 1 đúng theo ngữ cảnh (lưu ý 〜ている / 〜てある / 〜ておく)." },
    SETSUZOKU: { jp: "接続詞", vi: "Chọn từ nối",
      spec: "q là 2–3 câu liên tiếp, câu sau bắt đầu bằng （　）; đáp án đúng là từ nối mục tiêu; options là 4 từ nối thuộc các quan hệ khác nhau (順接・逆接・添加・対比・説明・転換), chỉ 1 đúng." },
    SOKUJI: { jp: "即時応答", vi: "Chọn câu đáp (nghe)",
      spec: "Mô phỏng 聴解 問題5: q là 1 câu nói ngắn trong hội thoại đời thường (thân mật hoặc lịch sự, có dùng cách nói tắt / kính ngữ / cách nói mục tiêu); options là 4 câu đáp ngắn, chỉ 1 câu đáp tự nhiên; đáp án nhiễu lặp lại từ trong câu hỏi nhưng sai ngữ cảnh, hoặc nhầm người làm hành động (〜てもらう/〜てあげる), hoặc sai thì." },
    HATSUWA: { jp: "発話表現", vi: "Tình huống → nói gì (nghe)",
      spec: "Mô phỏng 聴解 問題4: q mô tả 1 tình huống bằng tiếng Nhật ngắn gọn (vd \"友だちに本を借りたいです。何と言いますか。\"); options là 4 câu nói, chỉ 1 câu đúng tình huống; đáp án nhiễu nhầm 〜させてもらえませんか / 〜てもらえませんか / 〜ましょうか, hoặc câu chào sai hoàn cảnh." }
  };
  // Dạng câu mặc định theo chủ đề (ghi đè bằng N3_TOPIC.aiTypes)
  var TOPIC_TYPES = {
    tinhcach: ["BUNMYAKU", "IIKAE", "YOUHOU"], tansuat: ["BUNMYAKU", "IIKAE"], doinghia: ["BUNMYAKU", "IIKAE", "YOUHOU"],
    noicau: ["SETSUZOKU"], jita: ["JITA"], nguphap: ["KEISHIKI", "NARABE"], dongtu: ["KANJI", "HYOKI"], dongnghia: ["IIKAE", "YOUHOU"],
    onomatope: ["BUNMYAKU", "IIKAE"], fukugo: ["BUNMYAKU", "YOUHOU"], settou: ["BUNMYAKU"], katakana: ["BUNMYAKU", "IIKAE", "YOUHOU"],
    fukushi: ["BUNMYAKU", "IIKAE", "YOUHOU"], kanyouku: ["BUNMYAKU", "IIKAE"], choukai: ["SOKUJI", "HATSUWA"]
  };
  var COUNTS = [10, 20, 30];

  var C = null; // ngữ cảnh từ topic.js: { T, KEY, items, groups, known, gotoItem, plain }
  var st = null; // bài hiện tại
  var cfg = null;

  function load(k, d) { return N3.load(k, d); }
  function save() { N3.save(C.KEY + "_ai", st); }
  function root() { return document.getElementById("view-ai"); }
  function plain(s) { return C.plain(s); }
  function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  // 真面目[まじめ] → まじめ (cách đọc đầy đủ của từ có furigana)
  function readingOf(w) { return String(w || "").replace(/[一-鿿々〆ヶ]+\[([^\]]+)\]/g, "$1"); }
  function typesOfTopic() {
    var t = C.T.aiTypes || TOPIC_TYPES[C.T.key] || (C.T.kind === "grammar" ? ["KEISHIKI", "NARABE"] : ["BUNMYAKU", "IIKAE"]);
    return t.filter(function (x) { return TYPES[x]; });
  }

  // Chữ trong đề: 【…】 → gạch chân, ★ nổi bật, xuống dòng
  function qHtml(s) {
    return esc(s).replace(/【(.*?)】/g, '<u class="ai-u">$1</u>').replace(/★/g, '<b class="ai-star">★</b>').replace(/\n/g, "<br>");
  }

  function copyText(text, cb) {
    var ok = false;
    try {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.top = "-9999px";
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
      ok = document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) { ok = false; }
    if (ok || !(navigator.clipboard && navigator.clipboard.writeText)) { if (cb) cb(ok); return; }
    navigator.clipboard.writeText(text).then(function () { if (cb) cb(true); }, function () { if (cb) cb(false); });
  }
  function chatGptUrl(prompt) {
    var url = CHATGPT_URL + "?q=" + encodeURIComponent(prompt);
    return url.length > URL_MAX ? CHATGPT_URL : url;
  }

  // ---------- Soạn đề ----------
  function scopeItems() {
    var list = C.items;
    if (cfg.scope === "unknown") list = list.filter(function (x) { return !C.known.has(x.id); });
    else if (cfg.scope !== "all") list = list.filter(function (x) { return x.gid === cfg.scope; });
    return list;
  }

  function hintOf(x) {
    var h = [];
    if (x.form) h.push("cách nối: " + plain(x.form).replace(/\*\*/g, ""));
    if (x.pair) h.push((C.T.pairSym === "≈" ? "≈ " : C.T.key === "jita" ? "cặp: " : "↔ ") + plain(x.pair));
    if (x.ctx) h.push("ngữ cảnh: " + plain(x.ctx));
    return h.join("; ");
  }

  function buildPrompt(targets) {
    var T = C.T, n = targets.length, used = {};
    targets.forEach(function (t) { used[t.type] = 1; });
    var lines = [
      "Bạn là người ra đề thi JLPT. Hãy soạn " + n + " câu hỏi trắc nghiệm trình độ JLPT N3 để luyện chủ đề \"" + plain(T.title) + "\". " +
      "Mỗi câu kiểm tra đúng 1 mục tiêu trong danh sách dưới đây, theo đúng dạng ghi kèm, đúng thứ tự.",
      "",
      "Danh sách (no | dạng | mục tiêu | cách đọc | nghĩa | gợi ý):"
    ];
    targets.forEach(function (t, i) {
      var x = C.items.find(function (y) { return y.id === t.id; });
      var w = plain(x.w), r = x.r || readingOf(x.w);
      lines.push((i + 1) + " | " + t.type + " | " + w + " | " + (r !== w ? r : "") + " | " + plain(x.m).replace(/\*\*/g, "") + " | " + hintOf(x));
    });
    lines.push("", "Mô tả từng dạng:");
    Object.keys(used).forEach(function (k) { lines.push("- " + k + " (" + TYPES[k].jp + "): " + TYPES[k].spec); });
    lines.push(
      "",
      "Yêu cầu chung:",
      "- Câu hỏi và đáp án viết bằng tiếng Nhật tự nhiên như đề thật; từ vựng, ngữ pháp ngoài mục tiêu không khó hơn N3.",
      "- Mỗi câu có đúng 4 đáp án, chỉ 1 đúng; 3 đáp án sai phải hợp lý, dễ nhầm như đề thật. answer: chép y nguyên nội dung đáp án đúng (không ghi số thứ tự).",
      "- Từ / phần được gạch chân đặt trong 【】; chỗ trống viết （　）.",
      "- Lời giải bằng tiếng Việt, không nhắc tới số thứ tự đáp án: vi = dịch câu hỏi (câu có chỗ trống thì dịch câu đã điền đáp án đúng); " +
      "explain = 2-3 câu giải thích vì sao đáp án đúng (sắc thái, cách dùng, dấu hiệu nhận biết); wrong = mảng, mỗi đáp án sai 1 phần tử dạng \"<đáp án>: nghĩa / vì sao sai\".",
      "- Vị trí đáp án đúng phân bố ngẫu nhiên; mỗi câu một tình huống khác nhau.",
      "",
      "Định dạng: chỉ trả về đúng 1 code block JSON {\"items\":[...]} (không viết gì ngoài code block). Mỗi phần tử theo mẫu:",
      JSON.stringify({ no: 1, type: targets[0].type, target: plain(C.items.find(function (y) { return y.id === targets[0].id; }).w), q: "", options: ["", "", "", ""], answer: "", vi: "", explain: "", wrong: ["", "", ""] }) +
      (used.NARABE ? " (NARABE thêm \"full\": câu hoàn chỉnh)" : "")
    );
    return lines.join("\n");
  }

  function createTest() {
    var pool = N3.shuffle(scopeItems());
    var types = cfg.types.filter(function (k) { return TYPES[k]; });
    if (!types.length) types = typesOfTopic();
    var n = Math.min(cfg.count, pool.length);
    if (!n) { N3.toast("Không có mục nào trong phạm vi đã chọn."); return; }
    var targets = pool.slice(0, n).map(function (x, i) { return { id: x.id, type: types[i % types.length] }; });
    st = { phase: "paste", created: Date.now(), targets: targets, prompt: buildPrompt(targets), raw: "" };
    save();
    render();
  }

  // ---------- Đọc JSON ChatGPT trả về ----------
  function str(v) { return v == null ? "" : String(v).trim(); }
  function normAns(s) { return String(s == null ? "" : s).replace(/[\s　～~〜。、【】「」]/g, "").replace(/^[1-4１-４][\.．:：、)）]/, ""); }
  function parseWrong(v) {
    if (v && typeof v === "object" && !Array.isArray(v)) return Object.keys(v).map(function (k) { return k + ": " + str(v[k]); });
    return (Array.isArray(v) ? v : v ? [v] : []).map(function (x) {
      return x && typeof x === "object" ? str(x.option || x.answer) + ": " + str(x.reason || x.why || x.explain) : str(x);
    }).filter(function (x) { return x && x !== ":"; }).slice(0, 6);
  }
  function parseQ(o) {
    if (!o || typeof o !== "object") return null;
    var options = (Array.isArray(o.options) ? o.options : []).map(str).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
    var ans = str(o.answer), idx = -1;
    options.forEach(function (x, i) { if (idx < 0 && normAns(x) === normAns(ans)) idx = i; });
    if (idx < 0 && /^[1-4]$/.test(ans) && Number(ans) <= options.length) idx = Number(ans) - 1;
    var q = str(o.q || o.question);
    if (!q || options.length < 3 || idx < 0) return null;
    return {
      no: Number(o.no) || 0, type: TYPES[str(o.type).toUpperCase()] ? str(o.type).toUpperCase() : "", target: str(o.target),
      q: q, options: options, answer: idx, vi: str(o.vi), explain: str(o.explain), wrong: parseWrong(o.wrong), full: str(o.full)
    };
  }
  // Nhặt từng object {...} còn trọn vẹn (dán nhiều lần nối nhau / câu trả lời bị cắt dở)
  function salvage(src) {
    var found = [], stack = [], inStr = false;
    for (var i = 0; i < src.length; i++) {
      var ch = src.charAt(i);
      if (inStr) { if (ch === "\\") i++; else if (ch === "\"") inStr = false; }
      else if (ch === "\"") inStr = true;
      else if (ch === "{") stack.push(i);
      else if (ch === "}" && stack.length) {
        var chunk = src.slice(stack.pop(), i + 1);
        try { found.push(JSON.parse(chunk)); } catch (e) { try { found.push(JSON.parse(chunk.replace(/,\s*([}\]])/g, "$1"))); } catch (e2) { } }
      }
    }
    return found;
  }
  function parseData(text) {
    var src = String(text || "").trim();
    if (!src) return { error: "Chưa dán dữ liệu." };
    var list = [];
    src.split(/```[a-z]*/i).forEach(function (part) {
      var s = part.indexOf("{"); if (s < 0) return;
      var body = part.slice(s, part.lastIndexOf("}") + 1), data = null;
      [body, body.replace(/,\s*([}\]])/g, "$1")].forEach(function (c) { if (data == null) { try { data = JSON.parse(c); } catch (e) { } } });
      if (data && Array.isArray(data.items)) list = list.concat(data.items);
      else if (Array.isArray(data)) list = list.concat(data);
      else list = list.concat(salvage(part).filter(function (o) { return o && o.options; }));
    });
    var seen = {}, qs = [];
    list.forEach(function (o) {
      var q = parseQ(o); if (!q) return;
      var k = q.q + "|" + q.options.join("|");
      if (seen[k]) return; seen[k] = 1; qs.push(q);
    });
    if (!qs.length) return { error: "Không đọc được câu hỏi hợp lệ (cần q, 4 options và answer nằm trong options)." };
    qs.sort(function (a, b) { return (a.no || 999) - (b.no || 999); });
    return { qs: qs };
  }

  // ---------- Chấm điểm ----------
  function itemOfTarget(q) {
    var t = st.targets[(q.no || 0) - 1];
    if (t) { var x = C.items.find(function (y) { return y.id === t.id; }); if (x) return x; }
    var w = normAns(q.target);
    return w ? C.items.find(function (y) { return normAns(plain(y.w)) === w || normAns(y.base) === w; }) : null;
  }
  function submit() {
    var score = 0, byType = {};
    st.qs.forEach(function (q, i) {
      var ok = st.ans[i] === q.answer, k = q.type || "?";
      byType[k] = byType[k] || { ok: 0, n: 0 }; byType[k].n++;
      if (ok) { score++; byType[k].ok++; }
    });
    st.phase = "done"; st.score = score; st.byType = byType; st.done = Date.now();
    var hist = load(C.KEY + "_aihist", []);
    hist.unshift({ t: st.done, score: score, total: st.qs.length, types: Object.keys(byType) });
    N3.save(C.KEY + "_aihist", hist.slice(0, HIST_MAX));
    save();
    render();
    window.scrollTo(0, 0);
  }

  // ---------- Giao diện ----------
  function fmtDate(t) { var d = new Date(t); return d.getDate() + "/" + (d.getMonth() + 1) + " " + d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0"); }

  function renderSetup(el) {
    var types = typesOfTopic();
    if (!cfg.types || !cfg.types.length) cfg.types = types.slice();
    var nUnknown = C.items.filter(function (x) { return !C.known.has(x.id); }).length;
    var h = '<div class="card"><div class="card__body" style="border-top:none">' +
      '<h2 class="ai-h">🤖 Tạo đề bằng ChatGPT</h2>' +
      '<p class="ai-p">App chọn ngẫu nhiên các mục trong chủ đề, soạn prompt để ChatGPT viết câu hỏi dạng đề JLPT N3 cho đúng từng mục. ' +
      'Copy kết quả JSON của ChatGPT, dán lại đây để làm bài và chấm điểm.</p>' +
      '<div class="section-label">Phạm vi</div><div class="chips">' +
      [["unknown", "Chưa thuộc (" + nUnknown + ")"], ["all", "Tất cả (" + C.items.length + ")"]].map(function (c) {
        return '<button type="button" class="chip' + (cfg.scope === c[0] ? " chip--on" : "") + '" data-ai-scope="' + c[0] + '">' + c[1] + "</button>";
      }).join("") + "</div>" +
      '<select class="search ai-select" data-ai-group><option value="">— hoặc chọn 1 nhóm —</option>' +
      C.groups.map(function (g) { return '<option value="' + g.id + '"' + (cfg.scope === g.id ? " selected" : "") + ">" + g.no + ". " + esc(plain(g.title).replace(/\*\*/g, "")) + " (" + g.items.length + ")</option>"; }).join("") +
      "</select>" +
      '<div class="section-label">Số câu</div><div class="chips">' +
      COUNTS.map(function (n) { return '<button type="button" class="chip' + (cfg.count === n ? " chip--on" : "") + '" data-ai-count="' + n + '">' + n + " câu</button>"; }).join("") + "</div>" +
      '<div class="section-label">Dạng câu hỏi</div><div class="ai-types">' +
      types.map(function (k) {
        return '<label class="toggle"><input type="checkbox" data-ai-type="' + k + '"' + (cfg.types.indexOf(k) >= 0 ? " checked" : "") + "> " +
          TYPES[k].jp + " – " + TYPES[k].vi + "</label>";
      }).join("") + "</div>" +
      '<div style="margin-top:14px"><button type="button" class="btn" data-ai="create">✨ Tạo đề</button></div></div></div>';
    var hist = load(C.KEY + "_aihist", []);
    if (hist.length) {
      h += '<div class="card"><div class="card__body" style="border-top:none"><h2 class="ai-h">📈 Lịch sử</h2><div class="table-scroll"><table class="cmp ai-hist"><tr><th>Ngày</th><th>Điểm</th><th>Dạng</th></tr>' +
        hist.slice(0, 10).map(function (x) {
          var p = Math.round(x.score * 100 / x.total);
          return "<tr><td>" + fmtDate(x.t) + '</td><td><b class="' + (p >= 80 ? "ai-good" : p < 60 ? "ai-bad" : "") + '">' + x.score + "/" + x.total + "</b> (" + p + "%)</td><td>" +
            (x.types || []).map(function (k) { return TYPES[k] ? TYPES[k].jp : k; }).join("・") + "</td></tr>";
        }).join("") + "</table></div></div></div>";
    }
    el.innerHTML = h;
  }

  function renderPaste(el) {
    var opened = chatGptUrl(st.prompt) === CHATGPT_URL;
    el.innerHTML = '<div class="card"><div class="card__body" style="border-top:none">' +
      '<h2 class="ai-h">Bước 1 · Gửi prompt cho ChatGPT</h2>' +
      '<p class="ai-p">Đề gồm <b>' + st.targets.length + ' câu</b>. Bấm nút dưới: prompt được copy sẵn và ChatGPT mở ở tab mới' +
      (opened ? ' (prompt dài – hãy <b>dán</b> vào ô chat)' : "") + ".</p>" +
      '<div class="ai-row"><button type="button" class="btn" data-ai="open">🌐 Copy & mở ChatGPT</button>' +
      '<button type="button" class="btn btn--ghost" data-ai="copy">📋 Chỉ copy prompt</button></div>' +
      '<details class="ai-prompt"><summary>Xem prompt</summary><textarea readonly class="ai-ta">' + esc(st.prompt) + "</textarea></details>" +
      '<h2 class="ai-h" style="margin-top:18px">Bước 2 · Dán JSON ChatGPT trả về</h2>' +
      '<p class="ai-p">Bấm <b>Copy</b> ở khối code của ChatGPT rồi quay lại đây. Trả lời bị cắt giữa chừng thì nhắn ChatGPT \"tiếp\" và dán thêm – các lần dán được nối tiếp.</p>' +
      '<textarea class="ai-ta ai-paste" data-ai-raw placeholder="{&quot;items&quot;: [ … ]}">' + esc(st.raw || "") + "</textarea>" +
      '<div class="ai-status" data-ai-status></div>' +
      '<div class="ai-row">' + (navigator.clipboard && navigator.clipboard.readText ? '<button type="button" class="btn btn--ghost" data-ai="paste">📥 Dán từ clipboard</button>' : "") +
      '<button type="button" class="btn" data-ai="start">▶ Làm bài</button>' +
      '<button type="button" class="btn btn--ghost" data-ai="cancel">✕ Hủy đề</button></div></div></div>';
    updateStatus();
  }

  function updateStatus() {
    var box = root().querySelector("[data-ai-status]");
    if (!box) return;
    if (!st.raw) { box.textContent = ""; return; }
    var r = parseData(st.raw);
    box.className = "ai-status" + (r.error ? " ai-bad" : " ai-good");
    box.textContent = r.error ? "⚠️ " + r.error : "✓ Đọc được " + r.qs.length + "/" + st.targets.length + " câu" + (r.qs.length < st.targets.length ? " – có thể nhắn ChatGPT \"tiếp\" để lấy phần còn thiếu, hoặc làm luôn." : ".");
  }

  function qCard(q, i, review) {
    var picked = st.ans[i], ty = TYPES[q.type];
    var h = '<div class="ai-q' + (review ? (picked === q.answer ? " ai-q--ok" : " ai-q--ng") : "") + '" id="aiq-' + i + '">' +
      '<div class="ai-q__head"><span class="ai-q__no">' + (i + 1) + "</span>" + (ty ? '<span class="badge badge--type">' + ty.jp + "</span>" : "") +
      (review ? (picked === q.answer ? '<span class="badge badge--ok">Đúng</span>' : '<span class="badge badge--n3">' + (picked == null ? "Bỏ trống" : "Sai") + "</span>") : "") + "</div>" +
      '<div class="ai-q__q jp">' + qHtml(q.q) + "</div><div class=\"ai-opts\">";
    q.options.forEach(function (o, j) {
      var cls = "ai-opt jp";
      if (!review && picked === j) cls += " ai-opt--on";
      if (review && j === q.answer) cls += " ai-opt--right";
      if (review && picked === j && j !== q.answer) cls += " ai-opt--wrong";
      h += '<button type="button" class="' + cls + '"' + (review ? " disabled" : ' data-ai-pick="' + i + ":" + j + '"') + "><b>" + (j + 1) + ".</b> " + qHtml(o) + "</button>";
    });
    h += "</div>";
    if (review) {
      var x = itemOfTarget(q);
      h += '<div class="ai-exp">' + (q.full ? '<div class="jp">✅ ' + esc(q.full) + "</div>" : "") +
        (q.vi ? '<div class="ai-vi">' + esc(q.vi) + "</div>" : "") + (q.explain ? "<div>💡 " + esc(q.explain) + "</div>" : "") +
        (q.wrong.length ? "<ul>" + q.wrong.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul>" : "") +
        (x ? '<button type="button" class="btn btn--ghost btn--sm" data-ai-goto="' + esc(x.id) + '">📚 Xem <span class="jp">' + esc(plain(x.w)) + "</span> trong bảng</button>" : "") +
        "</div>";
    }
    return h + "</div>";
  }

  function renderTest(el) {
    var n = st.qs.length, done = Object.keys(st.ans).length;
    el.innerHTML = '<div class="ai-bar"><span>Đã làm <b data-ai-done>' + done + "</b>/" + n + "</span>" +
      '<button type="button" class="btn btn--sm" data-ai="submit">Nộp bài</button></div>' +
      st.qs.map(function (q, i) { return qCard(q, i, false); }).join("") +
      '<div class="ai-row" style="justify-content:center;margin:16px 0"><button type="button" class="btn" data-ai="submit">📝 Nộp bài</button>' +
      '<button type="button" class="btn btn--ghost" data-ai="cancel">✕ Hủy bài</button></div>';
  }

  function renderDone(el) {
    var n = st.qs.length, p = Math.round(st.score * 100 / n);
    var wrongItems = [];
    st.qs.forEach(function (q, i) {
      if (st.ans[i] === q.answer) return;
      var x = itemOfTarget(q); if (x && wrongItems.indexOf(x) < 0) wrongItems.push(x);
    });
    var h = '<div class="card"><div class="card__body ai-result" style="border-top:none">' +
      '<div class="ai-score ' + (p >= 80 ? "ai-good" : p < 60 ? "ai-bad" : "") + '">' + st.score + "/" + n + "</div>" +
      "<div>" + p + "% · " + (p >= 90 ? "Xuất sắc! 🎉" : p >= 70 ? "Khá tốt, xem lại các câu sai nhé." : "Cần ôn thêm phần này.") + "</div>" +
      '<div class="ai-types-res">' + Object.keys(st.byType).map(function (k) {
        var b = st.byType[k]; return "<span>" + (TYPES[k] ? TYPES[k].jp : k) + " <b>" + b.ok + "/" + b.n + "</b></span>";
      }).join("") + "</div>";
    if (wrongItems.length) {
      h += '<div class="section-label">Mục làm sai (' + wrongItems.length + ")</div><div class=\"chips\">" +
        wrongItems.map(function (x) { return '<button type="button" class="chip jp" data-ai-goto="' + esc(x.id) + '">' + esc(plain(x.w)) + "</button>"; }).join("") + "</div>" +
        (wrongItems.some(function (x) { return C.known.has(x.id); }) ? '<button type="button" class="btn btn--ghost btn--sm" data-ai="unknown">↺ Bỏ ✓ thuộc của các mục làm sai</button>' : "");
    }
    h += '<div class="ai-row" style="justify-content:center;margin-top:14px"><button type="button" class="btn" data-ai="new">✨ Tạo đề mới</button>' +
      '<button type="button" class="btn btn--ghost" data-ai="retry">🔁 Làm lại đề này</button>' +
      '<button type="button" class="btn btn--ghost" data-ai="onlywrong">' + (st.onlyWrong ? "Hiện tất cả câu" : "Chỉ xem câu sai") + "</button></div></div></div>";
    h += st.qs.map(function (q, i) { return st.onlyWrong && st.ans[i] === q.answer ? "" : qCard(q, i, true); }).join("");
    el.innerHTML = h;
  }

  function render() {
    var el = root();
    if (!el) return;
    if (!st || !st.phase) renderSetup(el);
    else if (st.phase === "paste") renderPaste(el);
    else if (st.phase === "test") renderTest(el);
    else renderDone(el);
  }

  // ---------- Sự kiện ----------
  function onClick(e) {
    var t = e.target.closest("[data-ai],[data-ai-scope],[data-ai-count],[data-ai-pick],[data-ai-goto]");
    if (!t || !root().contains(t)) return;
    if (t.hasAttribute("data-ai-scope")) { cfg.scope = t.getAttribute("data-ai-scope"); saveCfg(); render(); return; }
    if (t.hasAttribute("data-ai-count")) { cfg.count = Number(t.getAttribute("data-ai-count")); saveCfg(); render(); return; }
    if (t.hasAttribute("data-ai-goto")) { C.gotoItem(t.getAttribute("data-ai-goto")); return; }
    if (t.hasAttribute("data-ai-pick")) {
      var p = t.getAttribute("data-ai-pick").split(":"), i = Number(p[0]), j = Number(p[1]);
      st.ans[i] = j; save();
      t.parentNode.querySelectorAll(".ai-opt").forEach(function (b, k) { b.classList.toggle("ai-opt--on", k === j); });
      var d = root().querySelector("[data-ai-done]"); if (d) d.textContent = Object.keys(st.ans).length;
      return;
    }
    var a = t.getAttribute("data-ai");
    if (a === "create") createTest();
    else if (a === "open" || a === "copy") {
      copyText(st.prompt, function (ok) { N3.toast(ok ? "Đã copy prompt" : "Không copy được – mở \"Xem prompt\" để copy tay"); });
      if (a === "open") window.open(chatGptUrl(st.prompt), "_blank", "noopener");
    } else if (a === "paste") {
      navigator.clipboard.readText().then(function (text) {
        if (!text) return;
        st.raw = (st.raw ? st.raw + "\n" : "") + text; save();
        var ta = root().querySelector("[data-ai-raw]"); if (ta) ta.value = st.raw;
        updateStatus();
      }, function () { N3.toast("Trình duyệt không cho đọc clipboard – nhấn giữ vào ô và chọn Dán"); });
    } else if (a === "start") {
      var r = parseData(st.raw);
      if (r.error) { updateStatus(); N3.toast(r.error); return; }
      st.qs = r.qs; st.ans = {}; st.phase = "test"; save(); render(); window.scrollTo(0, 0);
    } else if (a === "cancel") {
      if (confirm("Hủy đề này?")) { st = null; save(); render(); }
    } else if (a === "submit") {
      var left = st.qs.length - Object.keys(st.ans).length;
      if (left && !confirm("Còn " + left + " câu chưa làm. Vẫn nộp bài?")) return;
      submit();
    } else if (a === "retry") { st.ans = {}; st.phase = "test"; st.onlyWrong = false; save(); render(); window.scrollTo(0, 0); }
    else if (a === "new") { st = null; save(); render(); }
    else if (a === "onlywrong") { st.onlyWrong = !st.onlyWrong; save(); render(); }
    else if (a === "unknown") {
      st.qs.forEach(function (q, i) { if (st.ans[i] === q.answer) return; var x = itemOfTarget(q); if (x && C.known.has(x.id)) C.known.toggle(x.id); });
      N3.toast("Đã bỏ ✓ thuộc các mục làm sai"); render();
    }
  }
  function saveCfg() { N3.save(C.KEY + "_aicfg", cfg); }

  window.N3AI = {
    init: function (ctx) {
      C = ctx;
      st = load(C.KEY + "_ai", null);
      cfg = load(C.KEY + "_aicfg", null) || { scope: "unknown", count: 10, types: typesOfTopic() };
      document.addEventListener("click", onClick);
      document.addEventListener("change", function (e) {
        var t = e.target;
        if (!root() || !root().contains(t)) return;
        if (t.hasAttribute("data-ai-type")) {
          var k = t.getAttribute("data-ai-type");
          cfg.types = cfg.types.filter(function (x) { return x !== k; });
          if (t.checked) cfg.types.push(k);
          saveCfg();
        } else if (t.hasAttribute("data-ai-group") && t.value) { cfg.scope = t.value; saveCfg(); render(); }
      });
      document.addEventListener("input", function (e) {
        if (e.target.hasAttribute && e.target.hasAttribute("data-ai-raw")) { st.raw = e.target.value; save(); updateStatus(); }
      });
    },
    render: render,
    // cho test tự động
    _parse: parseData, _prompt: function () { return st && st.prompt; }
  };
})();
