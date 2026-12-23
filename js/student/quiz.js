/* ============================================================
 * AnatomAR — QUIZ: luyện tập trắc nghiệm
 * ------------------------------------------------------------
 * Luồng: chọn bộ -> chọn số câu -> trả lời từng câu (chấm ngay,
 * hiện giải thích) -> tổng kết + lưu lịch sử vào Store.
 * Câu hỏi và đáp án được trộn mỗi lượt; đáp án đúng không lộ
 * trong DOM trước khi trả lời (chỉ giữ trong biến JS).
 * ============================================================ */

window.Quiz = (function () {
  let run = null;          /* trạng thái lượt đang làm */
  let timerId = null;
  let startCfg = null;     /* cấu hình màn hình chờ */

  /* ---------- Tiện ích ---------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function fmtTime(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  /* ---------- Resolve bộ câu hỏi ----------
   * "chuong-cX": trộn câu của mọi bài trong chương X
   * "on-tap": trộn từ toàn bộ ngân hàng
   * id thường: bộ gốc + câu giảng viên bổ sung (demo) */
  function getSet(setId) {
    const D = window.DATA_LESSONS, Q = window.DATA_QUESTIONS;
    if (setId === "on-tap") {
      const pool = [];
      Q.sets.forEach((s) => {
        pool.push(...s.questions, ...window.Store.getCustomQuestions(s.id));
      });
      return { id: "on-tap", title: "Ôn tập tổng hợp", desc: "20 câu trộn ngẫu nhiên từ toàn bộ ngân hàng — mô phỏng bài kiểm tra cuối chương 5.", questions: pool, mixed: true };
    }
    if (setId.startsWith("chuong-")) {
      const chapterId = setId.slice(7);
      if (chapterId === "c10") return Object.assign({}, getSet("on-tap"), { id: setId });
      const chapter = D.chapters.find((c) => c.id === chapterId) ||
        window.Curriculum?.legacyChapters.find((c) => c.id === chapterId);
      if (!chapter) return null;
      const pool = [];
      chapter.lessons.forEach((lid) => {
        const s = Q.sets.find((x) => x.lessonId === lid);
        if (s) pool.push(...s.questions, ...window.Store.getCustomQuestions(s.id));
      });
      if (!pool.length) return null;
      return { id: setId, title: chapter.title.replace(/^Chương \d+ · /, "Bộ chương: "), desc: chapter.goal, questions: pool, mixed: true };
    }
    const base = Q.sets.find((s) => s.id === setId);
    if (!base) return null;
    return {
      id: base.id, title: base.title, lessonId: base.lessonId,
      desc: "Bám sát bài học “" + base.title + "”.",
      questions: base.questions.concat(window.Store.getCustomQuestions(base.id)),
    };
  }

  function allSetCards() {
    const cards = window.DATA_QUESTIONS.sets.map((s) => getSet(s.id));
    const chapterSets = window.DATA_LESSONS.chapters
      .filter((c) => c.lessons.length > 1)
      .map((c) => getSet("chuong-" + c.id))
      .filter(Boolean);
    return { cards, chapterSets, final: getSet("on-tap") };
  }

  /* ================= DANH SÁCH BỘ ================= */
  function renderList() {
    const { cards, chapterSets, final } = allSetCards();
    const loggedIn = Boolean(window.Store.currentUser());
    function card(s, accent) {
      const best = window.Store.bestScore(s.id);
      return `
      <div class="card card-hover quizset-card reveal" style="--fc:${accent}">
        <h3><span style="color:${accent}">●</span> ${s.title}</h3>
        <span class="qs-meta">${s.questions.length} câu trong ngân hàng · trộn mỗi lượt</span>
        <span class="qs-best">${best ? `Điểm tốt nhất: <b>${best.correct}/${best.total}</b>` : "Chưa làm lượt nào"}</span>
        <a class="btn ${accent === "#fbbf24" ? "btn-primary" : "btn-ghost"} btn-sm" href="#/luyen-tap/${s.id}">Vào luyện tập →</a>
      </div>`;
    }
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Luyện tập</span>
      <h1 class="page-title">Ngân hàng câu hỏi trắc nghiệm</h1>
      <p class="page-desc">Mỗi câu 4 lựa chọn, một đáp án đúng. Trả lời xong mới hiện đúng/sai và giải thích. Câu hỏi và đáp án được trộn lại mỗi lượt nên luyện lại không nhàm chán.</p>
    </div>
    ${loggedIn ? "" : `
      <div class="notice notice-info reveal"><span class="notice-icon">💡</span>
        <span>Bạn chưa đăng nhập — vẫn làm bài bình thường, nhưng kết quả lưu dưới tên “khách”.
        <a href="#/dang-nhap">Đăng nhập</a> để lưu tiến độ vào tài khoản của bạn.</span>
      </div>`}
    <h2 class="section-title reveal"><span class="dot"></span> Theo cấu trúc giải phẫu</h2>
    <div class="grid grid-3">${cards.map((s) => card(s, "#ff4d5e")).join("")}</div>
    <h2 class="section-title reveal"><span class="dot" style="background:var(--cyan);box-shadow:0 0 12px var(--cyan)"></span> Theo chương</h2>
    <div class="grid grid-3">${chapterSets.map((s) => card(s, "#38bdf8")).join("")}</div>
    <h2 class="section-title reveal"><span class="dot" style="background:var(--amber);box-shadow:0 0 12px var(--amber)"></span> Kiểm tra tổng hợp</h2>
    <div class="grid grid-2">${card(final, "#fbbf24")}
      <div class="card reveal" style="display:flex;flex-direction:column;justify-content:center;gap:8px;">
        <h3 style="margin:0;">Mẹo ôn tập hiệu quả</h3>
        <p class="muted small mb-0">Đọc bài học → làm bộ theo cấu trúc → cuối cùng làm bộ tổng hợp 20 câu.
        Câu sai nào cũng có giải thích; hãy quay lại bài học tương ứng trước khi làm lại.</p>
        <a class="btn btn-blue btn-sm" style="align-self:flex-start" href="#/bai-hoc">Xem lại bài học</a>
      </div>
    </div>`;
  }

  /* ================= MÀN HÌNH CHỜ ================= */
  function renderStart(setId) {
    const set = getSet(setId);
    if (!set) return notFound();
    const cfg = window.Store.getSystemConfig();
    if (!window.Store.currentUser() && cfg.allowGuestQuiz === false) {
      return `
      <div class="auth-wrap"><div class="card auth-card reveal visible">
        <h1>Yêu cầu đăng nhập 🔒</h1>
        <p class="auth-sub">Quản trị viên đã bật chế độ yêu cầu đăng nhập trước khi làm bài trắc nghiệm.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <a class="btn btn-primary" href="#/dang-nhap">Đăng nhập ngay</a>
          <a class="btn btn-ghost" href="#/luyen-tap">Quay lại</a>
        </div>
      </div></div>`;
    }
    const n = set.questions.length;
    const targetCount = Number(cfg.defaultQuizCount) || 20;
    const defaultLen = Math.min(targetCount, n);
    startCfg = { setId, len: defaultLen };
    const best = window.Store.bestScore(set.id);
    const lens = [...new Set([10, 15, 20, n].filter((x) => x <= n && x > 0))].sort((a, b) => a - b);
    const lessonLink = set.lessonId ? `<a class="btn btn-ghost" href="#/bai-hoc/${set.lessonId}">Đọc bài học trước</a>` : "";
    return `
    <div class="quiz-shell">
      <div class="card quiz-start-card reveal">
        <span class="page-kicker" style="justify-content:center;">Bộ câu hỏi</span>
        <h1>${set.title}</h1>
        <p class="muted">${set.desc}</p>
        <div class="quiz-start-meta">
          <span class="chip chip-red">${n} câu trong ngân hàng</span>
          <span class="chip chip-blue">4 lựa chọn / câu</span>
          <span class="chip chip-purple">Trộn câu + đáp án</span>
          ${best ? `<span class="chip chip-green">Kỷ lục: ${best.correct}/${best.total}</span>` : ""}
        </div>
        <p class="small muted">Số câu cho lượt này:</p>
        <div class="quiz-length-picker" id="lenPicker" role="group" aria-label="Chọn số câu">
          ${lens.map((l) => `<button class="btn btn-ghost btn-sm ${l === defaultLen ? "active" : ""}" data-len="${l}">${l === n && n !== 10 && n !== 20 ? `Tất cả (${n})` : l + " câu"}</button>`).join("")}
        </div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary" id="btnStartQuiz">Bắt đầu làm bài ▶</button>
          ${lessonLink}
          <a class="btn btn-ghost" href="#/luyen-tap">Chọn bộ khác</a>
        </div>
      </div>
    </div>`;
  }
  function mountStart() {
    const picker = document.getElementById("lenPicker");
    if (!picker) return;
    picker.addEventListener("click", (e) => {
      const b = e.target.closest("[data-len]");
      if (!b) return;
      startCfg.len = Number(b.dataset.len);
      picker.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    });
    document.getElementById("btnStartQuiz").addEventListener("click", () => startRun(startCfg.setId, startCfg.len));
  }

  /* ================= LƯỢT LÀM BÀI ================= */
  function startRun(setId, len) {
    const set = getSet(setId);
    if (!set) return;
    const picked = shuffle(set.questions).slice(0, len);
    run = {
      set, index: 0, correct: 0, startedAt: Date.now(), answers: [],
      questions: picked.map((q) => ({
        q: q.q, e: q.e,
        options: shuffle(q.a.map((text, i) => ({ text, correct: i === q.c }))),
      })),
    };
    renderQuestion();
    clearInterval(timerId);
    timerId = setInterval(() => {
      const el = document.getElementById("quizTimer");
      if (el) el.textContent = fmtTime(Math.floor((Date.now() - run.startedAt) / 1000));
    }, 1000);
  }

  function questionHTML() {
    const q = run.questions[run.index];
    const total = run.questions.length;
    const pct = Math.round((run.index / total) * 100);
    return `
    <div class="quiz-shell" id="quizArea">
      <div class="quiz-topbar">
        <span class="qt-title">${run.set.title}</span>
        <span class="quiz-counter">Câu ${run.index + 1}/${total}</span>
        <span class="quiz-score-live">
          <span class="chip chip-green">✓ ${run.correct}</span>
          <span class="chip chip-red">✗ ${run.index - run.correct}</span>
          <span class="chip" id="quizTimer">0:00</span>
        </span>
      </div>
      <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${run.index}" aria-label="Tiến độ bài làm">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
      <div class="card quiz-question-card mt-2">
        <p class="quiz-q-text">${q.q}</p>
        <div class="quiz-options" id="quizOptions" role="group" aria-label="Các lựa chọn trả lời">
          ${q.options.map((o, i) => `
            <button class="quiz-opt" data-opt="${i}">
              <span class="opt-key">${"ABCD"[i]}</span><span>${o.text}</span>
            </button>`).join("")}
        </div>
        <div id="quizFeedback"></div>
        <div class="quiz-next-row" id="quizNextRow"></div>
      </div>
      <p class="small muted mt-1" style="text-align:center;">
        <a href="#/luyen-tap" id="quizAbort">Thoát lượt làm bài</a> — kết quả lượt bỏ dở không được lưu.
      </p>
    </div>`;
  }

  function renderQuestion() {
    const app = document.getElementById("app");
    app.innerHTML = questionHTML();
    window.scrollTo({ top: 0 });
    document.getElementById("quizOptions").addEventListener("click", onAnswer);
  }

  function onAnswer(e) {
    const btn = e.target.closest("[data-opt]");
    if (!btn || btn.disabled) return;
    const q = run.questions[run.index];
    const chosen = Number(btn.dataset.opt);
    const isCorrect = q.options[chosen].correct;
    const correctIdx = q.options.findIndex((o) => o.correct);
    if (isCorrect) run.correct++;
    run.answers.push({ q: q.q, chosenText: q.options[chosen].text, correctText: q.options[correctIdx].text, ok: isCorrect, e: q.e });

    /* Khóa mọi lựa chọn, tô đúng/sai — chỉ sau khi đã trả lời */
    document.querySelectorAll("#quizOptions .quiz-opt").forEach((b, i) => {
      b.disabled = true;
      if (i === correctIdx) b.classList.add("correct");
      else if (i === chosen) b.classList.add("wrong");
    });
    document.getElementById("quizFeedback").innerHTML = `
      <div class="quiz-feedback ${isCorrect ? "good" : "bad"}" role="status">
        <div class="fb-head">${isCorrect ? "✓ Chính xác!" : "✗ Chưa đúng — đáp án đúng: " + "ABCD"[correctIdx] + ". " + q.options[correctIdx].text}</div>
        <p>${q.e}</p>
      </div>`;
    const last = run.index === run.questions.length - 1;
    document.getElementById("quizNextRow").innerHTML =
      `<button class="btn ${last ? "btn-primary" : "btn-blue"}" id="btnNextQ">${last ? "Xem kết quả 🏁" : "Câu tiếp theo →"}</button>`;
    const nextBtn = document.getElementById("btnNextQ");
    nextBtn.addEventListener("click", () => {
      if (last) finishRun();
      else { run.index++; renderQuestion(); }
    });
    nextBtn.focus();
  }

  /* ================= TỔNG KẾT ================= */
  function finishRun() {
    clearInterval(timerId); timerId = null;
    const total = run.questions.length;
    const durationSec = Math.floor((Date.now() - run.startedAt) / 1000);
    const pct = Math.round((run.correct / total) * 100);
    window.Store.addQuizResult({
      setId: run.set.id, setTitle: run.set.title,
      correct: run.correct, total, at: Date.now(), durationSec,
    });
    const user = window.Store.currentUser();
    if (!user) window.App.toast("Kết quả đã lưu cho khách. Đăng nhập để giữ tiến độ riêng của bạn.", "warn");

    const verdict = pct >= 90 ? ["Xuất sắc! 🏆", "Bạn đã nắm rất vững phần này."]
      : pct >= 70 ? ["Khá tốt! 💪", "Chỉ còn vài lỗ hổng nhỏ — xem lại câu sai bên dưới."]
      : pct >= 50 ? ["Đạt yêu cầu 📘", "Nên đọc lại bài học rồi luyện thêm một lượt."]
      : ["Cần cố gắng thêm 🌱", "Đừng nản! Hãy đọc kỹ bài học và làm lại từng bộ nhỏ."];
    const C = 2 * Math.PI * 74;
    const reviewHTML = run.answers.map((a, i) => `
      <div class="review-item ${a.ok ? "ok" : "no"}">
        <div class="ri-q"><span class="ri-mark">${a.ok ? "✓" : "✗"}</span><span>Câu ${i + 1}. ${a.q}</span></div>
        <div class="ri-ans">Bạn chọn: <b class="${a.ok ? "ok" : "no"}">${a.chosenText}</b></div>
        ${a.ok ? "" : `<div class="ri-ans">Đáp án đúng: <b class="ok">${a.correctText}</b></div>`}
        <div class="ri-exp">${a.e}</div>
      </div>`).join("");

    document.getElementById("app").innerHTML = `
    <div class="quiz-shell">
      <div class="card quiz-result-hero reveal visible">
        <span class="page-kicker" style="justify-content:center;">Kết quả · ${run.set.title}</span>
        <div class="result-ring">
          <svg width="170" height="170" viewBox="0 0 170 170" aria-hidden="true">
            <defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#ff4d5e"/><stop offset="1" stop-color="#38bdf8"/>
            </linearGradient></defs>
            <circle class="ring-bg" cx="85" cy="85" r="74" fill="none" stroke-width="12"/>
            <circle class="ring-val" id="ringVal" cx="85" cy="85" r="74" fill="none" stroke-width="12"
              stroke-dasharray="${C}" stroke-dashoffset="${C}"/>
          </svg>
          <div class="ring-label"><div><b>${pct}%</b><span>${run.correct}/${total} câu đúng</span></div></div>
        </div>
        <div class="result-verdict">${verdict[0]}</div>
        <p class="muted mb-0">${verdict[1]} · Thời gian: ${fmtTime(durationSec)}</p>
        <div class="result-actions">
          <button class="btn btn-primary" id="btnRetry">Làm lại bộ này ↻</button>
          <a class="btn btn-blue" href="#/luyen-tap">Chọn bộ khác</a>
          <a class="btn btn-ghost" href="#/tien-do">Xem tiến độ</a>
        </div>
      </div>
      <div class="result-review">
        <h2 class="section-title"><span class="dot"></span> Xem lại từng câu (${run.answers.filter((a) => !a.ok).length} câu cần ôn)</h2>
        ${reviewHTML}
      </div>
    </div>`;
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const ring = document.getElementById("ringVal");
        if (ring) ring.style.strokeDashoffset = String(C * (1 - pct / 100));
      });
    });
    const cfg = { setId: run.set.id, len: total };
    document.getElementById("btnRetry").addEventListener("click", () => startRun(cfg.setId, cfg.len));
    run = null;
  }

  function notFound() {
    return `<div class="empty-state"><span class="empty-icon">🔍</span>
      Không tìm thấy bộ câu hỏi này. <a href="#/luyen-tap">Quay lại danh sách bộ</a>.</div>`;
  }

  function cleanup() {
    clearInterval(timerId); timerId = null;
    run = null;
  }

  return { renderList, renderStart, mountStart, getSet, cleanup };
})();
