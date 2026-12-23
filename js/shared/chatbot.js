/* Trợ lý AnatomAR: tìm câu trả lời trong học liệu của website. */
(function () {
  "use strict";

  // Styles are included so the chatbot needs only this script.
  const style = document.createElement("style");
  style.textContent = `
/* Khung hỏi đáp AnatomAR */
.anatom-chat { position: fixed; right: max(20px, env(safe-area-inset-right)); bottom: max(20px, env(safe-area-inset-bottom)); z-index: 1000; color: var(--text); font-family: var(--font); }
.anatom-chat button, .anatom-chat textarea { font: inherit; }
.anatom-chat button { cursor: pointer; }
.ac-launch { display: flex; align-items: center; gap: 9px; margin-left: auto; border: 1px solid #ff7580; border-radius: 999px; padding: 12px 19px; background: linear-gradient(135deg, #e11d48, #b91c55); color: white; font-weight: 700 !important; box-shadow: 0 6px 24px #0007; }
.ac-heart { flex: none; filter: drop-shadow(0 0 6px #ff9eacaa); transition: transform .2s ease; }
.ac-launch:hover .ac-heart { transform: scale(1.14); }
@media (prefers-reduced-motion: reduce) { .ac-heart { transition: none; } }
.ac-panel { position: absolute; right: 0; bottom: 65px; width: min(390px, calc(100vw - 40px)); height: min(510px, calc(100dvh - 105px)); display: flex; flex-direction: column; border: 1px solid var(--line); background: var(--bg1); border-radius: 18px; overflow: hidden; box-shadow: 0 15px 55px #0009; }
.ac-header { display: flex; align-items: center; justify-content: space-between; padding: 13px 17px; background: var(--surface2); border-bottom: 1px solid var(--line); }
.ac-header strong, .ac-header small { display: block; }
.ac-header small, .ac-note { color: var(--muted); font-size: .75rem; }
.ac-close { background: transparent; color: var(--text); border: 0; font-size: 1.6rem !important; line-height: 1; padding: 4px 8px; }
.ac-log { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
.ac-bubble { max-width: 94%; border: 1px solid var(--line); border-radius: 13px; padding: 9px 12px; font-size: .86rem; line-height: 1.55; overflow-wrap: anywhere; }
.ac-bubble p { white-space: pre-wrap; margin: 0; }
.ac-bot { align-self: flex-start; background: var(--surface); border-bottom-left-radius: 4px; }
.ac-user { align-self: flex-end; background: #8f254b; border-color: #bd4268; color: white; border-bottom-right-radius: 4px; }
.ac-links { display: flex; flex-direction: column; gap: 4px; margin-top: 8px; font-size: .8rem; }
.ac-form { display: flex; align-items: flex-end; gap: 8px; border-top: 1px solid var(--line); padding: 11px 12px 0; }
.ac-form textarea { min-width: 0; flex: 1; resize: none; border: 1px solid var(--line); border-radius: 9px; padding: 8px 10px; background: var(--surface); color: var(--text); font-size: .86rem; }
.ac-send { border: 0; border-radius: 9px; background: var(--red-deep); color: white; padding: 10px 14px; font-weight: 600 !important; }
.ac-note { margin: 5px 12px 9px; }
.ac-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@media (max-width: 480px) {
  .anatom-chat { right: max(12px, env(safe-area-inset-right)); bottom: max(12px, env(safe-area-inset-bottom)); }
  .ac-panel { width: calc(100vw - 24px); height: min(510px, calc(100dvh - 90px)); bottom: 59px; }
  .ac-launch { padding: 10px 14px; }
}
`;
  document.head.appendChild(style);
  const aliases = {
    "tong-quan": ["he tuan hoan", "tong quan tuan hoan"],
    "tim": ["tim", "trai tim", "heart", "tam nhi", "tam that", "van tim", "van hai la", "van ba la", "van dong mach chu"],
    "he-dan-truyen": ["he dan truyen", "nut xoang", "nut nhi that", "nhip tim"],
    "dong-mach": ["dong mach", "dong mach chu"],
    "tinh-mach": ["tinh mach"],
    "mao-mach": ["mao mach"],
    "mau": ["thanh phan mau", "hong cau", "bach cau", "tieu cau", "huyet tuong"],
    "tuan-hoan-phoi": ["tuan hoan phoi", "vong tuan hoan nho"],
    "tuan-hoan-he-thong": ["tuan hoan he thong", "vong tuan hoan lon"],
    "co-tong-quan": ["he co", "co van", "co tron", "co tim"],
    "co-dau-co-than": ["co mat", "co co", "co bung", "co hoanh"],
    "co-chi-tren": ["co tay", "co vai", "co nhi dau", "co tam dau"],
    "co-chi-duoi": ["co chan", "co dui", "co mong", "co bap chan"],
    "xuong-tong-quan": ["he xuong", "khop", "xuong nguoi"],
    "xuong-dau-cot-song": ["xuong so", "cot song", "long nguc", "xuong suon"],
    "xuong-chi-tren": ["xuong tay", "xuong canh tay", "xuong don", "xuong vai"],
    "xuong-chi-duoi": ["xuong chan", "xuong dui", "xuong chau"],
    "ho-hap-duong-dan": ["duong dan khi", "khi quan", "phe quan", "mui hong"],
    "ho-hap-phoi-co": ["phoi", "hai la phoi", "phe nang", "ho hap", "lung"],
    "tieu-hoa-ong": ["da day", "thuc quan", "mieng", "stomach"],
    "tieu-hoa-ruot": ["ruot non", "ruot gia", "tieu hoa ruot", "nhung mao"],
    "tieu-hoa-tuyen": ["gan", "tuyen tuy", "tui mat", "liver"],
    "than-kinh-trung-uong": ["nao", "nao bo", "tuy song", "than kinh", "phan xa", "brain"],
    "tiet-nieu-than": ["than", "nephron", "bang quang", "tiet nieu", "kidney"]
  };
  const normalize = (s) => String(s || "").toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, " ").trim();
  const has = (text, phrase) => (" " + text + " ").includes(" " + phrase + " ");
  const stop = new Set("la gi cua va thi co cho toi ban em minh hay ve mot cac nhu the nao tai sao o dau gom bao nhieu duoc khong giai thich thong tin xin vui long hoc bai muon biet cau truc chuc nang vai tro".split(" "));
  const tokens = (s) => [...new Set(normalize(s).split(" ").filter((w) => w.length > 1 && !stop.has(w)))];
  function lessons() {
    return window.Store && window.Store.getAllLessons ? window.Store.getAllLessons() : (window.DATA_LESSONS?.lessons || []);
  }
  function rank(question, previous) {
    const q = normalize(question);
    const directQuery = q.replace(/\b(nhu the nao|the nao|bao nhieu|tai sao|vi sao)\b/g, " ").replace(/\s+/g, " ").trim();
    const accented = /[^\u0000-\u007f]/.test(question);
    const precise = { tim: "tim", than: "thận", nao: "não", gan: "gan" };
    const originalWords = question.toLowerCase().normalize("NFC").split(/[^\p{L}\p{N}]+/u);
    const words = tokens(question);
    const list = lessons();
    const scored = list.map((l) => {
      const names = [...(aliases[l.id] || []), normalize(l.name)];
      const matches = names.filter((a) => {
        if (!a || !has(directQuery, a)) return false;
        if (accented && precise[a] && !originalWords.includes(precise[a])) return false;
        if (l.id === "tim" && a === "tim" && has(directQuery, "co tim")) return false;
        return true;
      });
      const title = normalize(l.name);
      const keys = normalize((l.keywords || []).join(" "));
      const body = normalize([l.short, l.position, l.function, ...(l.structure || []), l.howItWorks, l.example].join(" "));
      let score = matches.length ? 12 + Math.max(...matches.map((a) => a.split(" ").length)) * 3 : 0;
      words.forEach((w) => {
        if (has(title, w)) score += 3;
        if (has(keys, w)) score += 2;
        if (has(body, w)) score += 0.35;
      });
      return { lesson: l, score, direct: matches.length > 0 };
    }).sort((a, b) => b.score - a.score);
    // Ưu tiên cụm tên dài khi một cụm ngắn cũng xuất hiện, ví dụ cơ tim.
    if (scored[0] && scored[0].direct) return scored.filter((x) => x.direct && x.score >= scored[0].score - 8).slice(0, 3);
    if (previous && !scored.some((x) => x.direct) && /^(con |the |vay |no |bo phan |cau truc |chuc nang |vi sao |tai sao |hoat dong |giai thich )/.test(q)) {
      const l = list.find((item) => item.id === previous);
      if (l) return [{ lesson: l, score: 1, direct: false }];
    }
    if (scored[0] && scored[0].score >= 5) return scored.filter((x) => x.score >= 5).slice(0, 3);
    return [];
  }
  function answer(question, previous) {
    const q = normalize(question);
    if (/^(xin chao|chao|hello|hi|chao ban)$/.test(q)) return { text: "Chào bạn! Bạn có thể hỏi về vị trí, cấu trúc, chức năng hoặc hoạt động của các cơ quan trong học liệu AnatomAR." };
    if (/^(cam on|cam on ban|thank you|thanks)$/.test(q)) return { text: "Bạn cứ hỏi thêm khi cần nhé!" };
    const found = rank(question, previous);
    if (!found.length) return { text: "Mình chưa tìm được học liệu phù hợp. Bạn hãy nêu tên cơ quan hoặc hỏi cụ thể hơn, ví dụ “Cấu trúc của tim gồm những gì?”.", links: [] };
    const l = found[0].lesson;
    const words = tokens(question);
    let sections = [];
    if (/vi tri|nam o|o dau|thuoc o|thap hon|cao hon/.test(q)) sections = [l.position];
    else if (/cau truc|bo phan|gom nhung|gom gi|cau tao|cac lop|cac van/.test(q)) {
      const parts = l.structure || [];
      const ranked = parts.map((p, i) => ({ p, i, score: tokens(p).filter((w) => words.includes(w)).length })).sort((a, b) => b.score - a.score);
      sections = ranked[0]?.score >= 2 && /van|buong|lop|nephron/.test(q) ? ranked.slice(0, 2).map((x) => x.p) : parts;
    } else if (/hoat dong|co che|van hanh|vi sao|tai sao|nhu the nao/.test(q)) sections = [l.howItWorks, l.function];
    else if (/chuc nang|vai tro|de lam gi|nhiem vu/.test(q)) sections = [l.function];
    else if (/vi du|minh hoa/.test(q)) sections = [l.example];
    else {
      const candidates = [...(l.structure || []), l.position, l.function, l.howItWorks].filter(Boolean)
        .map((p) => ({ p, score: tokens(p).filter((w) => words.includes(w)).length }))
        .sort((a, b) => b.score - a.score);
      sections = [l.short, candidates[0]?.score >= 2 ? candidates[0].p : l.function];
    }
    const text = [l.name + " · " + sections.filter(Boolean).join("\n\n")].join("");
    return { text, id: l.id, links: found.map((x) => x.lesson) };
  }

  const root = document.createElement("div");
  root.className = "anatom-chat";
  root.innerHTML = `
    <section class="ac-panel" id="acPanel" aria-label="Trợ lý học giải phẫu" hidden>
      <header class="ac-header">
        <div><strong>Trợ lý AnatomAR</strong><small>Hỏi đáp từ học liệu</small></div>
        <button type="button" class="ac-close" aria-label="Đóng chatbot">×</button>
      </header>
      <div class="ac-log" role="log" aria-live="polite" aria-label="Cuộc trò chuyện"></div>
      <form class="ac-form">
        <label for="acInput" class="ac-sr">Nhập câu hỏi</label>
        <textarea id="acInput" rows="2" maxlength="500" placeholder="Nhập câu hỏi về giải phẫu…"></textarea>
        <button type="submit" class="ac-send">Gửi</button>
      </form>
      <p class="ac-note">Trả lời dựa trên học liệu AnatomAR, phục vụ học tập.</p>
    </section>
    <button type="button" class="ac-launch" aria-expanded="false" aria-controls="acPanel">
      <svg class="ac-heart" viewBox="0 0 40 40" width="30" height="30" aria-hidden="true">
        <path d="M20 35C13 30 3 23 3 13.5 3 5 13 2 20 10c7-8 17-5 17 3.5C37 23 27 30 20 35Z" fill="#ff7487" stroke="#ffc3cc" stroke-width="1.5"/>
        <path d="M7 19h7l3-7 5 14 4-8h7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span>Chatbot</span>
    </button>`;
  document.body.appendChild(root);
  const $ = (s) => root.querySelector(s);
  const panel = $("#acPanel"), launch = $(".ac-launch"), input = $("#acInput"), log = $(".ac-log");
  let previous = null;
  function bubble(text, role, links) {
    const item = document.createElement("div");
    item.className = "ac-bubble ac-" + role;
    const p = document.createElement("p");
    p.textContent = text;
    item.appendChild(p);
    if (links?.length) {
      const list = document.createElement("div");
      list.className = "ac-links";
      links.forEach((l) => {
        const a = document.createElement("a");
        a.href = "#/bai-hoc/" + encodeURIComponent(l.id);
        a.textContent = "Xem bài học: " + l.name + " →";
        a.addEventListener("click", () => toggle(false));
        list.appendChild(a);
      });
      item.appendChild(list);
    }
    log.appendChild(item);
    log.scrollTop = log.scrollHeight;
  }
  function toggle(open) {
    panel.hidden = !open;
    launch.setAttribute("aria-expanded", String(open));
    if (open) { input.focus(); log.scrollTop = log.scrollHeight; }
    else launch.focus();
  }
  bubble("Chào bạn! Bạn muốn tìm hiểu điều gì về giải phẫu?", "bot");
  launch.addEventListener("click", () => toggle(panel.hidden));
  $(".ac-close").addEventListener("click", () => toggle(false));
  root.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) toggle(false); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $(".ac-form").requestSubmit(); }
  });
  $(".ac-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    bubble(question, "user");
    input.value = "";
    try {
      const reply = answer(question, previous);
      if (reply.id) previous = reply.id;
      bubble(reply.text, "bot", reply.links);
    } catch (_) {
      bubble("Chưa thể đọc học liệu lúc này. Bạn vui lòng thử lại.", "bot");
    }
    input.focus();
  });
})();
