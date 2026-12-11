/* ============================================================
   TEACHER — Khu vực giảng viên (demo)
   Yêu cầu vai trò teacher. Xem danh sách bài học, ngân hàng câu
   hỏi; THÊM/XÓA câu hỏi bổ sung (lưu localStorage, tự vào kho đề).
   ============================================================ */

const TeacherPage = {
  search: "",
  lessonFilter: "all",

  init() {
    const root = document.getElementById("teacher-root");
    if (!root) return;
    const user = Store.currentUser();
    if (!user || user.role !== "teacher") {
      root.innerHTML = `
        <div class="card fade-in" style="max-width:640px;margin:20px auto;text-align:center;border-top:5px solid var(--amber)">
          <span class="es-icon" aria-hidden="true">${App.icon("lock", 40)}</span>
          <h1 style="font-size:1.6rem">Khu vực dành cho giảng viên</h1>
          <p class="muted">Trang này cần đăng nhập bằng tài khoản có vai trò <b>giảng viên</b>. Đây là bản demo: dữ liệu quản lý chỉ lưu trong trình duyệt.</p>
          <div class="flex flex-wrap" style="justify-content:center">
            <button class="btn btn-primary" id="btn-demo-teacher" type="button">Đăng nhập nhanh tài khoản giảng viên demo</button>
            <a class="btn btn-ghost" href="auth.html">Đến trang đăng nhập</a>
          </div>
          <p class="small muted mt-2 mb-0">Tài khoản demo: <code>giangvien@anatomar.vn</code> / <code>123456</code></p>
        </div>`;
      document.getElementById("btn-demo-teacher").addEventListener("click", () => {
        Store.login("giangvien@anatomar.vn", "123456");
        App.toast("Đã đăng nhập vai trò giảng viên (demo).");
        setTimeout(() => location.reload(), 500);
      });
      return;
    }
    this.render(root);
  },

  render(root) {
    const allQ = QuestionBank.all();
    const customCount = Store.customQuestions().length;
    /* Kết quả lớp học demo: lịch sử thật của tài khoản sinh viên mẫu + vài dòng minh họa */
    const demoStudentProgress = Store.read(Store.KEYS.progressPrefix + "sinhvien@anatomar.vn", { read: [], history: [] });
    const classRows = [
      ...demoStudentProgress.history.slice(0, 4).map((h) => ({ name: "Nguyễn Văn An (tài khoản demo)", ...h })),
      { name: "Lê Thị Cúc (dữ liệu mẫu)", setName: "Tim", total: 20, correct: 14, durationSec: 600, date: "2026-12-08T10:00:00.000Z" },
      { name: "Phạm Minh Đức (dữ liệu mẫu)", setName: "Máu", total: 12, correct: 11, durationSec: 280, date: "2026-12-09T08:30:00.000Z" },
    ];
    const avgClass = classRows.length ? Math.round(classRows.reduce((s, h) => s + (h.correct / h.total) * 100, 0) / classRows.length) : 0;

    const filtered = allQ.filter((q) => {
      const okLesson = this.lessonFilter === "all" || q.lesson === this.lessonFilter;
      const okSearch = !this.search || q.q.toLowerCase().includes(this.search.toLowerCase());
      return okLesson && okSearch;
    });

    root.innerHTML = `
      <div class="demo-note mb-2"><b>Bản demo quản trị:</b> câu hỏi thêm/xóa được lưu trong localStorage của trình duyệt này và tự động vào kho đề của sinh viên trên cùng trình duyệt. Triển khai thật cần backend + cơ sở dữ liệu + phân quyền.</div>

      <div class="grid grid-4 mb-2">
        <div class="card stat-card" style="--st-color:var(--artery)"><b>${LESSONS.length}</b><span>Bài học</span><div class="st-sub">${CHAPTERS.length} chương có thứ tự</div></div>
        <div class="card stat-card" style="--st-color:var(--vein)"><b>${allQ.length}</b><span>Câu hỏi trong kho</span><div class="st-sub">${QUESTIONS.length} biên soạn sẵn + ${customCount} bổ sung</div></div>
        <div class="card stat-card" style="--st-color:var(--capillary)"><b>${MAP_STRUCTURES.length}</b><span>Cấu trúc trên bản đồ</span><div class="st-sub">SVG tương tác 2 khung nhìn</div></div>
        <div class="card stat-card" style="--st-color:var(--oxy)"><b>${avgClass}%</b><span>Điểm TB lớp (demo)</span><div class="st-sub">${classRows.length} lượt làm được ghi nhận</div></div>
      </div>

      <section class="section" style="padding-top:10px">
        <div class="section-title"><h2>Danh sách bài học</h2><span class="rule"></span>
          <span class="small muted">Chỉnh sửa nội dung bài: sửa trực tiếp js/data/lessons.js (demo chỉ xem)</span></div>
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>#</th><th>Bài học</th><th>Chương</th><th>Số câu hỏi</th><th>Từ khóa</th><th></th></tr></thead>
            <tbody>
              ${LessonData.ordered().map((l) => `
                <tr>
                  <td>${l.order}</td>
                  <td><b>${App.esc(l.name)}</b></td>
                  <td class="small">${App.esc(LessonData.chapterOf(l).title)}</td>
                  <td>${QuestionBank.byLesson(l.id).length}</td>
                  <td class="small muted">${l.keywords.slice(0, 3).map(App.esc).join(", ")}…</td>
                  <td><a class="btn btn-ghost btn-sm" href="lesson.html?id=${l.id}">Xem bài</a></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="section">
        <div class="section-title"><h2>Ngân hàng câu hỏi</h2><span class="rule"></span></div>
        <div class="card mb-2">
          <div class="grid grid-2">
            <div class="form-field">
              <label for="q-search">Tìm trong câu hỏi</label>
              <input type="search" id="q-search" placeholder="Ví dụ: van hai lá, hemoglobin…" value="${App.esc(this.search)}">
            </div>
            <div class="form-field">
              <label for="q-lesson-filter">Lọc theo bài học</label>
              <select id="q-lesson-filter">
                <option value="all">Tất cả bài học (${allQ.length} câu)</option>
                ${LessonData.ordered().map((l) => `<option value="${l.id}" ${this.lessonFilter === l.id ? "selected" : ""}>${App.esc(l.name)} (${QuestionBank.byLesson(l.id).length})</option>`).join("")}
              </select>
            </div>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th style="width:46%">Câu hỏi</th><th>Bài học</th><th>Đáp án đúng</th><th>Nguồn</th><th></th></tr></thead>
            <tbody>
              ${filtered.length ? filtered.map((q) => {
                const l = LessonData.byId(q.lesson);
                return `<tr>
                  <td>${App.esc(q.q)}</td>
                  <td class="small">${App.esc(l ? l.name : q.lesson)}</td>
                  <td class="small"><b>${"ABCD"[q.answer]}.</b> ${App.esc(q.options[q.answer])}</td>
                  <td>${q.custom ? '<span class="badge badge-amber">Bổ sung</span>' : '<span class="badge badge-vein">Biên soạn</span>'}</td>
                  <td>${q.custom ? `<button class="btn btn-danger-ghost btn-sm" data-del="${q.id}" type="button">Xóa</button>` : ""}</td>
                </tr>`;
              }).join("") : '<tr><td colspan="5"><div class="empty-state"><span class="es-icon">' + App.icon("search", 36) + '</span>Không có câu hỏi nào khớp bộ lọc.</div></td></tr>'}
            </tbody>
          </table>
        </div>
      </section>

      <section class="section">
        <div class="section-title"><h2>Thêm câu hỏi mới</h2><span class="rule"></span></div>
        <div class="card" style="border-top:5px solid var(--amber)">
          <form id="form-add-q" class="form-grid" novalidate>
            <div class="form-field">
              <label for="nq-lesson">Thuộc bài học *</label>
              <select id="nq-lesson" required>
                ${LessonData.ordered().map((l) => `<option value="${l.id}">${App.esc(l.name)}</option>`).join("")}
              </select>
            </div>
            <div class="form-field">
              <label for="nq-q">Nội dung câu hỏi *</label>
              <textarea id="nq-q" rows="2" required placeholder="Ví dụ: Van nào ngăn máu trào từ thất trái về nhĩ trái?"></textarea>
            </div>
            <div class="grid grid-2">
              ${[0, 1, 2, 3].map((i) => `
                <div class="form-field">
                  <label for="nq-opt-${i}">Lựa chọn ${"ABCD"[i]} *</label>
                  <input type="text" id="nq-opt-${i}" required placeholder="Nhập nội dung lựa chọn ${"ABCD"[i]}">
                </div>`).join("")}
            </div>
            <div class="grid grid-2">
              <div class="form-field">
                <label for="nq-answer">Đáp án đúng *</label>
                <select id="nq-answer">
                  ${[0, 1, 2, 3].map((i) => `<option value="${i}">Lựa chọn ${"ABCD"[i]}</option>`).join("")}
                </select>
              </div>
              <div class="form-field">
                <label for="nq-explain">Giải thích ngắn *</label>
                <input type="text" id="nq-explain" required placeholder="Vì sao đáp án này đúng?">
              </div>
            </div>
            <div class="form-error" id="nq-error" role="alert"></div>
            <div><button class="btn btn-primary" type="submit">+ Thêm vào ngân hàng</button></div>
          </form>
        </div>
      </section>

      <section class="section">
        <div class="section-title"><h2>Kết quả lớp học (dữ liệu demo)</h2><span class="rule"></span></div>
        <div class="table-wrap">
          <table class="data">
            <thead><tr><th>Sinh viên</th><th>Bộ đề</th><th>Kết quả</th><th>Điểm</th><th>Thời gian</th></tr></thead>
            <tbody>
              ${classRows.map((h) => {
                const v = Math.round((h.correct / h.total) * 100);
                return `<tr>
                  <td>${App.esc(h.name)}</td>
                  <td>${App.esc(h.setName)}</td>
                  <td>${h.correct}/${h.total}</td>
                  <td><span class="score-pill ${v >= 70 ? "score-good" : v >= 50 ? "score-mid" : "score-bad"}">${v}%</span></td>
                  <td class="small">${App.fmtDate(h.date)}</td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </section>`;

    /* Sự kiện lọc */
    const searchInput = document.getElementById("q-search");
    searchInput.addEventListener("input", (e) => {
      this.search = e.target.value;
      this.render(root);
      const again = document.getElementById("q-search");
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    });
    document.getElementById("q-lesson-filter").addEventListener("change", (e) => { this.lessonFilter = e.target.value; this.render(root); });

    /* Xóa câu bổ sung */
    root.querySelectorAll("[data-del]").forEach((btn) => btn.addEventListener("click", () => {
      if (confirm("Xóa câu hỏi bổ sung này khỏi ngân hàng?")) {
        Store.removeCustomQuestion(btn.dataset.del);
        App.toast("Đã xóa câu hỏi.", "warn");
        this.render(root);
      }
    }));

    /* Thêm câu hỏi */
    document.getElementById("form-add-q").addEventListener("submit", (e) => {
      e.preventDefault();
      const err = document.getElementById("nq-error");
      const q = document.getElementById("nq-q").value.trim();
      const opts = [0, 1, 2, 3].map((i) => document.getElementById("nq-opt-" + i).value.trim());
      const explain = document.getElementById("nq-explain").value.trim();
      const lesson = document.getElementById("nq-lesson").value;
      const answer = parseInt(document.getElementById("nq-answer").value, 10);
      let msg = "";
      if (!q) msg = "Hãy nhập nội dung câu hỏi.";
      else if (opts.some((o) => !o)) msg = "Cần nhập đủ 4 lựa chọn.";
      else if (new Set(opts.map((o) => o.toLowerCase())).size < 4) msg = "Bốn lựa chọn phải khác nhau.";
      else if (!explain) msg = "Hãy nhập giải thích ngắn cho đáp án.";
      if (msg) { err.textContent = msg; err.classList.add("show"); return; }
      err.classList.remove("show");
      Store.addCustomQuestion({ lesson, q, options: opts, answer, explain });
      App.toast("Đã thêm câu hỏi vào ngân hàng — sinh viên sẽ gặp trong bộ đề liên quan.");
      this.render(root);
      document.getElementById("form-add-q").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  },
};

document.addEventListener("DOMContentLoaded", () => TeacherPage.init());