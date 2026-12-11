/* ============================================================
   PROGRESS — Trang tiến độ học tập & lịch sử luyện tập
   ============================================================ */

const ProgressPage = {
  filter: "all",

  init() {
    const root = document.getElementById("progress-root");
    if (!root) return;
    this.render(root);
  },

  render(root) {
    const user = Store.currentUser();
    const p = Store.progress();
    const ordered = LessonData.ordered();
    const readCount = p.read.length;
    const pct = Math.round((readCount / ordered.length) * 100);
    const runs = p.history;
    const avg = runs.length ? Math.round(runs.reduce((s, h) => s + (h.correct / h.total) * 100, 0) / runs.length) : null;
    const totalCorrect = runs.reduce((s, h) => s + h.correct, 0);
    const totalQ = runs.reduce((s, h) => s + h.total, 0);

    const scoreClass = (v) => (v >= 70 ? "score-good" : v >= 50 ? "score-mid" : "score-bad");

    const filtered = this.filter === "all" ? runs : runs.filter((h) => h.setId === this.filter);
    const setOptions = [...new Map(runs.map((h) => [h.setId, h.setName])).entries()];

    root.innerHTML = `
      ${!user ? `<div class="demo-note mb-2">Đang xem tiến độ của <b>khách</b> trên trình duyệt này. <a href="auth.html"><b>Đăng nhập</b></a> (demo: sinhvien@anatomar.vn / 123456) để xem tiến độ theo tài khoản.</div>` : ""}

      <div class="grid grid-4 mb-2">
        <div class="card stat-card fade-in" style="--st-color:var(--artery)">
          <b>${readCount}/${ordered.length}</b><span>Bài đã học</span>
          <div class="st-sub">${pct}% học liệu hệ tuần hoàn</div>
        </div>
        <div class="card stat-card fade-in d1" style="--st-color:var(--vein)">
          <b>${runs.length}</b><span>Lượt luyện tập</span>
          <div class="st-sub">${totalQ} câu đã làm</div>
        </div>
        <div class="card stat-card fade-in d2" style="--st-color:var(--oxy)">
          <b>${avg !== null ? avg + "%" : "—"}</b><span>Điểm trung bình</span>
          <div class="st-sub">${avg === null ? "Chưa có lượt làm nào" : avg >= 70 ? "Mức khá trở lên" : "Cần luyện thêm"}</div>
        </div>
        <div class="card stat-card fade-in d3" style="--st-color:var(--capillary)">
          <b>${totalCorrect}</b><span>Câu trả lời đúng</span>
          <div class="st-sub">trên tổng ${totalQ} câu</div>
        </div>
      </div>

      <div class="grid grid-2">
        <section class="card reveal">
          <div class="flex spread mb-1">
            <h2 class="mt-0 mb-0" style="font-size:1.2rem">Tiến độ theo chương</h2>
            <div class="result-ring" style="width:110px;height:110px;margin:0">
              <svg width="110" height="110" viewBox="0 0 110 110" aria-hidden="true">
                <circle cx="55" cy="55" r="46" fill="none" stroke="var(--line)" stroke-width="10"/>
                <circle cx="55" cy="55" r="46" fill="none" stroke="var(--artery)" stroke-width="10" stroke-linecap="round"
                  stroke-dasharray="${2 * Math.PI * 46}" stroke-dashoffset="${2 * Math.PI * 46 * (1 - pct / 100)}"/>
              </svg>
              <div class="ring-val"><div><b style="font-size:1.4rem">${pct}%</b><span>hoàn thành</span></div></div>
            </div>
          </div>
          ${CHAPTERS.filter((c) => c.lessons.length).map((ch) => {
            const done = ch.lessons.filter((id) => p.read.includes(id)).length;
            const v = Math.round((done / ch.lessons.length) * 100);
            return `
            <div class="progress-row">
              <span class="pr-name">${App.esc(ch.title)}</span>
              <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}" aria-label="${App.esc(ch.title)}">
                <div class="progress-fill" style="width:${v}%;background:${ch.color}"></div>
              </div>
              <span class="pr-val">${done}/${ch.lessons.length}</span>
            </div>`;
          }).join("")}
          <h3 style="font-size:1rem;margin-top:18px">Từng bài học</h3>
          <div style="display:grid;gap:6px">
            ${ordered.map((l) => {
              const done = p.read.includes(l.id);
              return `<div class="flex spread" style="gap:8px">
                <a href="lesson.html?id=${l.id}" style="font-size:.9rem;font-weight:600">${App.esc(l.name)}</a>
                ${done ? '<span class="done-mark">✓ Đã học</span>' : '<span class="badge badge-amber">Chưa học</span>'}
              </div>`;
            }).join("")}
          </div>
        </section>

        <section class="card reveal">
          <div class="flex flex-wrap spread mb-1">
            <h2 class="mt-0 mb-0" style="font-size:1.2rem">Lịch sử luyện tập</h2>
            ${runs.length ? `<button class="btn btn-danger-ghost btn-sm" id="btn-clear-history" type="button">Xóa lịch sử</button>` : ""}
          </div>
          ${runs.length ? `
            <div class="form-field mb-2">
              <label for="history-filter">Lọc theo bộ đề</label>
              <select id="history-filter">
                <option value="all">Tất cả bộ đề (${runs.length} lượt)</option>
                ${setOptions.map(([id, name]) => `<option value="${id}" ${this.filter === id ? "selected" : ""}>${App.esc(name)}</option>`).join("")}
              </select>
            </div>
            ${filtered.length ? `
            <div class="table-wrap">
              <table class="data">
                <thead><tr><th>Thời gian</th><th>Bộ đề</th><th>Kết quả</th><th>Điểm</th><th>Thời gian làm</th></tr></thead>
                <tbody>
                  ${filtered.map((h) => {
                    const v = Math.round((h.correct / h.total) * 100);
                    return `<tr>
                      <td class="small">${App.fmtDate(h.date)}</td>
                      <td>${App.esc(h.setName)}</td>
                      <td>${h.correct}/${h.total}</td>
                      <td><span class="score-pill ${scoreClass(v)}">${v}%</span></td>
                      <td class="small">${App.fmtDuration(h.durationSec)}</td>
                    </tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>` : '<div class="empty-state"><span class="es-icon">' + App.icon("search", 36) + '</span>Không có lượt nào khớp bộ lọc.</div>'}
          ` : `
            <div class="empty-state">
              <span class="es-icon" aria-hidden="true">${App.icon("note", 36)}</span>
              <h3>Chưa có lượt luyện tập nào</h3>
              <p>Làm bài kiểm tra đầu tiên để bắt đầu ghi lại hành trình của bạn.</p>
              <a class="btn btn-primary" href="practice.html">Đến khu Luyện tập →</a>
            </div>`}
        </section>
      </div>`;

    const filterSel = document.getElementById("history-filter");
    if (filterSel) filterSel.addEventListener("change", (e) => { this.filter = e.target.value; this.render(root); });
    const clearBtn = document.getElementById("btn-clear-history");
    if (clearBtn) clearBtn.addEventListener("click", () => {
      if (confirm("Xóa toàn bộ lịch sử luyện tập của bạn trên trình duyệt này? Thao tác không hoàn tác được.")) {
        Store.clearHistory();
        App.toast("Đã xóa lịch sử luyện tập.", "warn");
        this.render(root);
      }
    });
  },
};

document.addEventListener("DOMContentLoaded", () => ProgressPage.init());