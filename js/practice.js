/* ============================================================
   PRACTICE — Luyện tập trắc nghiệm
   Luồng: chọn bộ đề → làm từng câu (chấm ngay + giải thích)
   → màn hình tổng kết (lưu lịch sử vào Store).
   Câu hỏi và thứ tự đáp án được trộn mỗi lượt mới.
   ============================================================ */

const Practice = {
  sets: [],
  run: null,

  buildSets() {
    const sets = [];
    CHAPTERS.forEach((ch, i) => {
      if (ch.id === "c5") {
        sets.push({ id: "review-all", name: "Ôn tập tổng hợp", desc: "Trộn câu hỏi từ cả 9 bài — như một bài kiểm tra tổng kết.", color: "#0e8a7b", pool: QuestionBank.all(), group: "chapter" });
      } else {
        sets.push({ id: "chapter-" + ch.id, name: `Chương ${i + 1} · ${ch.title}`, desc: ch.desc, color: ch.color, pool: QuestionBank.byChapter(ch.id), group: "chapter" });
      }
    });
    LessonData.ordered().forEach((l) => {
      sets.push({ id: "lesson-" + l.id, name: l.name, desc: l.short, color: l.color, pool: QuestionBank.byLesson(l.id), group: "lesson", lessonId: l.id });
    });
    this.sets = sets.filter((s) => s.pool.length > 0);
  },

  findSet(id) { return this.sets.find((s) => s.id === id) || null; },

  init() {
    const root = document.getElementById("practice-root");
    if (!root) return;
    this.buildSets();
    const setId = App.query("set");
    const set = setId ? this.findSet(setId) : null;
    if (set) this.renderIntro(set);
    else this.renderList();
  },

  /* ---------- Màn hình chọn bộ đề ---------- */
  renderList() {
    const root = document.getElementById("practice-root");
    const user = Store.currentUser();
    const card = (s) => {
      const count = Math.min(20, s.pool.length);
      const best = Store.bestScore(s.id);
      return `
      <article class="card quiz-set-card" style="--set-color:${s.color}">
        <h3>${App.esc(s.name)}</h3>
        <p class="small muted mb-0" style="flex:1">${App.esc(s.desc)}</p>
        <div class="qs-meta">
          <span>${App.icon("note")} ${count} câu / lượt</span>
          <span>${App.icon("note")} Kho ${s.pool.length} câu</span>
          ${best !== null ? `<span class="qs-best">${App.icon("star")} Tốt nhất: ${best}%</span>` : ""}
        </div>
        <a class="btn btn-primary btn-sm" href="practice.html?set=${s.id}">Bắt đầu luyện →</a>
      </article>`;
    };
    root.innerHTML = `
      ${!user ? `<div class="demo-note mb-2">Bạn chưa đăng nhập — kết quả vẫn được lưu cho khách trên trình duyệt này. <a href="auth.html"><b>Đăng nhập</b></a> để lưu tiến độ theo tài khoản và xem trang Tiến độ đầy đủ.</div>` : ""}
      <section class="section" style="padding-top:8px">
        <div class="section-title"><h2>Theo chương</h2><span class="rule" aria-hidden="true"></span></div>
        <div class="grid grid-3">${this.sets.filter((s) => s.group === "chapter").map(card).join("")}</div>
      </section>
      <section class="section">
        <div class="section-title"><h2>Theo cấu trúc giải phẫu</h2><span class="rule" aria-hidden="true"></span></div>
        <div class="grid grid-3">${this.sets.filter((s) => s.group === "lesson").map(card).join("")}</div>
      </section>
      <div class="callout callout-info mt-2">
        Mỗi lượt làm trộn ngẫu nhiên thứ tự câu hỏi và đáp án từ kho câu của bộ đề, nên luyện lại nhiều lần vẫn hiệu quả.
        Giảng viên có thể bổ sung câu hỏi trong <a href="teacher.html">khu vực giảng viên</a> — câu mới sẽ tự vào kho.
      </div>`;
  },

  /* ---------- Màn hình chờ trước lượt làm ---------- */
  renderIntro(set) {
    const root = document.getElementById("practice-root");
    const count = Math.min(20, set.pool.length);
    root.innerHTML = `
      <div class="quiz-shell">
        <div class="card fade-in" style="border-top:5px solid ${set.color};text-align:center;padding:34px 26px">
          <span class="badge badge-vein mb-1">Bộ đề</span>
          <h1 style="font-size:1.7rem">${App.esc(set.name)}</h1>
          <p class="muted" style="max-width:520px;margin:0 auto 18px">${App.esc(set.desc)}</p>
          <div class="flex flex-wrap" style="justify-content:center;gap:10px;margin-bottom:22px">
            <span class="chip">${App.icon("note")} ${count} câu trắc nghiệm</span>
            <span class="chip">${App.icon("target")} 4 lựa chọn / câu</span>
            <span class="chip">${App.icon("chat")} Giải thích ngay sau mỗi câu</span>
            <span class="chip">${App.icon("shuffle")} Trộn câu &amp; đáp án</span>
          </div>
          <div class="flex flex-wrap" style="justify-content:center">
            <button class="btn btn-primary btn-lg" id="btn-start" type="button">Bắt đầu làm bài →</button>
            <a class="btn btn-ghost btn-lg" href="practice.html">Chọn bộ khác</a>
          </div>
          <p class="small muted mt-2 mb-0">Đáp án chỉ hiện sau khi bạn chọn. Kết quả được lưu vào lịch sử luyện tập.</p>
        </div>
      </div>`;
    document.getElementById("btn-start").addEventListener("click", () => this.start(set));
  },

  /* ---------- Bắt đầu lượt làm ---------- */
  start(set) {
    const count = Math.min(20, set.pool.length);
    const picked = App.shuffle(set.pool).slice(0, count).map((q) => {
      /* Trộn đáp án nhưng vẫn giữ đúng chỉ số đáp án */
      const order = App.shuffle([0, 1, 2, 3]);
      return {
        src: q,
        options: order.map((i) => q.options[i]),
        answer: order.indexOf(q.answer),
      };
    });
    this.run = { set, questions: picked, index: 0, correct: 0, answers: [], startTime: Date.now() };
    this.renderQuestion();
  },

  renderQuestion() {
    const r = this.run;
    const q = r.questions[r.index];
    const lesson = LessonData.byId(q.src.lesson);
    const root = document.getElementById("practice-root");
    const pct = (r.index / r.questions.length) * 100;
    root.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-topbar">
          <button class="btn btn-ghost btn-sm" id="btn-quit" type="button">✕ Thoát</button>
          <div class="quiz-progress">
            <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${r.questions.length}" aria-valuenow="${r.index}" aria-label="Tiến độ bài làm">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
          <span class="quiz-count">Câu ${r.index + 1}/${r.questions.length}</span>
          <span class="quiz-score" aria-live="polite">✓ ${r.correct} đúng</span>
        </div>
        <div class="card fade-in" style="border-top:5px solid ${r.set.color}">
          <p class="quiz-lesson-tag mb-1">Nguồn kiến thức: <a href="lesson.html?id=${q.src.lesson}">${App.esc(lesson ? lesson.name : q.src.lesson)}</a> · ${App.esc(r.set.name)}</p>
          <h2 class="quiz-question">${App.esc(q.src.q)}</h2>
          <div class="quiz-options" role="group" aria-label="Các lựa chọn trả lời">
            ${q.options.map((opt, i) => `
              <button class="quiz-option" type="button" data-i="${i}">
                <span class="opt-letter" aria-hidden="true">${"ABCD"[i]}</span>
                <span>${App.esc(opt)}</span>
              </button>`).join("")}
          </div>
          <div class="quiz-feedback" id="quiz-feedback" aria-live="polite"></div>
          <div class="flex spread">
            <span class="small muted" id="quiz-hint">Chọn một đáp án — hệ thống chấm ngay và giải thích.</span>
            <button class="btn btn-primary" id="btn-next" type="button" hidden>${r.index === r.questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo →"}</button>
          </div>
        </div>
      </div>`;

    document.getElementById("btn-quit").addEventListener("click", () => {
      if (confirm("Thoát giữa chừng? Lượt này sẽ không được lưu kết quả.")) {
        this.run = null;
        this.renderList();
        history.replaceState(null, "", "practice.html");
      }
    });

    const optionBtns = [...root.querySelectorAll(".quiz-option")];
    optionBtns.forEach((btn) => btn.addEventListener("click", () => this.answer(parseInt(btn.dataset.i, 10), optionBtns)));
    document.getElementById("btn-next").addEventListener("click", () => {
      r.index += 1;
      if (r.index >= r.questions.length) this.finish();
      else this.renderQuestion();
    });
  },

  answer(chosen, optionBtns) {
    const r = this.run;
    const q = r.questions[r.index];
    if (r.answers[r.index] !== undefined) return; /* đã trả lời */
    r.answers[r.index] = chosen;
    const isCorrect = chosen === q.answer;
    if (isCorrect) r.correct += 1;

    optionBtns.forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add("is-correct");
      else if (i === chosen) btn.classList.add("is-wrong");
    });

    const fb = document.getElementById("quiz-feedback");
    fb.className = "quiz-feedback show " + (isCorrect ? "fb-correct" : "fb-wrong");
    fb.innerHTML = `
      <div class="fb-title">${isCorrect ? "✓ Chính xác!" : "✗ Chưa đúng."} ${!isCorrect ? `Đáp án đúng: ${"ABCD"[q.answer]}. ${App.esc(q.options[q.answer])}` : ""}</div>
      <p>${App.esc(q.src.explain)}</p>`;
    document.getElementById("quiz-hint").textContent = isCorrect ? "Tiếp tục phát huy!" : "Đọc giải thích rồi hãy đi tiếp — đó là lúc kiến thức được ghi nhớ sâu hơn.";
    document.querySelector(".quiz-score").textContent = `✓ ${r.correct} đúng`;
    document.getElementById("btn-next").hidden = false;
    document.getElementById("btn-next").focus();
  },

  /* ---------- Tổng kết ---------- */
  finish() {
    const r = this.run;
    const total = r.questions.length;
    const pct = Math.round((r.correct / total) * 100);
    const durationSec = Math.round((Date.now() - r.startTime) / 1000);
    Store.addResult({ setId: r.set.id, setName: r.set.name, total, correct: r.correct, durationSec });

    /* Đạt ≥70% bài theo cấu trúc → tự ghi nhận đã học bài đó */
    let autoRead = false;
    if (r.set.lessonId && pct >= 70 && !Store.isRead(r.set.lessonId)) {
      Store.markRead(r.set.lessonId);
      autoRead = true;
    }

    const verdict = pct >= 90 ? ["Xuất sắc! Bạn nắm rất vững phần này.", "var(--oxy)"]
      : pct >= 70 ? ["Khá tốt! Xem lại vài câu sai là trọn vẹn.", "var(--oxy)"]
      : pct >= 50 ? ["Đạt mức trung bình — nên đọc lại bài rồi luyện tiếp.", "var(--amber)"]
      : ["Cần cố gắng thêm. Hãy học lại bài trước khi làm lại nhé.", "var(--artery)"];

    const C = 2 * Math.PI * 66;
    const root = document.getElementById("practice-root");
    const user = Store.currentUser();
    root.innerHTML = `
      <div class="quiz-shell">
        <div class="card result-hero fade-in" style="border-top:6px solid ${verdict[1]}">
          <div class="result-ring">
            <svg width="170" height="170" viewBox="0 0 170 170" aria-hidden="true">
              <circle cx="85" cy="85" r="66" fill="none" stroke="var(--line)" stroke-width="13"/>
              <circle cx="85" cy="85" r="66" fill="none" stroke="${verdict[1]}" stroke-width="13" stroke-linecap="round"
                stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}" style="transition:stroke-dashoffset 1s ease"/>
            </svg>
            <div class="ring-val"><div><b>${pct}%</b><span>${r.correct}/${total} câu đúng</span></div></div>
          </div>
          <h1 style="font-size:1.5rem">${App.esc(r.set.name)}</h1>
          <p class="result-verdict" style="color:${verdict[1]}">${verdict[0]}</p>
          <div class="flex flex-wrap" style="justify-content:center;gap:10px">
            <span class="chip">${App.icon("clock")} ${App.fmtDuration(durationSec)}</span>
            <span class="chip">${App.icon("target")} Điểm: ${r.correct}/${total}</span>
            ${autoRead ? '<span class="chip" style="background:var(--oxy-soft);border-color:var(--oxy)">✓ Đã ghi nhận hoàn thành bài học</span>' : ""}
          </div>
          <div class="flex flex-wrap mt-2" style="justify-content:center">
            <button class="btn btn-primary" id="btn-retry" type="button">${App.icon("shuffle")} Làm lại (trộn đề mới)</button>
            <a class="btn btn-ghost" href="practice.html">Chọn bộ khác</a>
            <a class="btn btn-vein" href="progress.html">Xem tiến độ →</a>
          </div>
          ${!user ? '<p class="small muted mt-2 mb-0">Kết quả đang lưu ở chế độ khách. <a href="auth.html">Đăng nhập</a> để lưu theo tài khoản.</p>' : ""}
        </div>

        <section class="section">
          <div class="section-title"><h2>Xem lại từng câu</h2><span class="rule" aria-hidden="true"></span>
            <span class="small muted">${total - r.correct} câu cần xem lại</span></div>
          ${r.questions.map((q, i) => {
            const chosen = r.answers[i];
            const ok = chosen === q.answer;
            return `
            <div class="review-item ${ok ? "rv-correct" : "rv-wrong"}">
              <div class="rv-q">${ok ? "✓" : "✗"} Câu ${i + 1}: ${App.esc(q.src.q)}</div>
              <div class="rv-line">Bạn chọn: <b>${"ABCD"[chosen]}. ${App.esc(q.options[chosen])}</b></div>
              ${!ok ? `<div class="rv-line" style="color:var(--oxy)">Đáp án đúng: <b>${"ABCD"[q.answer]}. ${App.esc(q.options[q.answer])}</b></div>` : ""}
              <div class="rv-explain">${App.icon("chat")} ${App.esc(q.src.explain)}</div>
            </div>`;
          }).join("")}
        </section>
      </div>`;
    document.getElementById("btn-retry").addEventListener("click", () => this.start(r.set));
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
};

document.addEventListener("DOMContentLoaded", () => Practice.init());