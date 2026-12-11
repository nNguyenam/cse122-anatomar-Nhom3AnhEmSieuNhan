/* ============================================================
   HOME — Trang chủ: thẻ học tiếp, bài nổi bật, hoạt động gần đây
   ============================================================ */

const HomePage = {
  init() {
    const root = document.getElementById("home-dynamic");
    if (!root) return;
    const p = Store.progress();
    const ordered = LessonData.ordered();
    const next = ordered.find((l) => !p.read.includes(l.id));
    const user = Store.currentUser();
    const lastRuns = p.history.slice(0, 3);

    const featured = (next ? [next, ...ordered.filter((l) => l.id !== next.id)] : ordered).slice(0, 3);

    root.innerHTML = `
      <section class="section" style="padding-top:34px">
        <div class="card fade-in" style="border-left:6px solid var(--artery)">
          <div class="flex flex-wrap spread">
            <div style="flex:1;min-width:260px">
              <span class="badge badge-artery mb-1">${user ? "Lộ trình của " + App.esc(user.name) : "Lộ trình học tập"}</span>
              ${next ? `
                <h2 class="mt-0 mb-1">Tiếp tục: ${App.esc(next.name)}</h2>
                <p class="muted mb-0" style="max-width:560px">${App.esc(next.short)}</p>`
              : `
                <h2 class="mt-0 mb-1">Bạn đã hoàn thành cả 9 bài học!</h2>
                <p class="muted mb-0">Giờ là lúc thử sức với bộ ôn tập tổng hợp 20 câu trộn từ toàn bộ học liệu.</p>`}
            </div>
            <div class="flex flex-wrap">
              <a class="btn btn-primary btn-lg" href="${next ? "lesson.html?id=" + next.id : "practice.html?set=review-all"}">
                ${next ? "Vào học ngay →" : "Ôn tập tổng hợp →"}
              </a>
              <a class="btn btn-ghost btn-lg" href="progress.html">Tiến độ của tôi</a>
            </div>
          </div>
          <div class="progress-track mt-2" role="progressbar" aria-valuemin="0" aria-valuemax="9" aria-valuenow="${p.read.length}" aria-label="Tiến độ học liệu">
            <div class="progress-fill" style="width:${(p.read.length / 9) * 100}%"></div>
          </div>
          <p class="small muted mt-1 mb-0">${p.read.length}/9 bài đã học · ${p.history.length} lượt luyện tập${!user ? ' · <a href="auth.html">Đăng nhập</a> để lưu theo tài khoản' : ""}</p>
        </div>
      </section>

      <section class="section">
        <div class="section-title">
          <h2>Bài học dành cho bạn</h2><span class="rule" aria-hidden="true"></span>
          <a href="learn.html">Xem tất cả 9 bài →</a>
        </div>
        <div class="grid grid-3">
          ${featured.map((l, i) => `
            <article class="card lesson-card reveal" style="--card-accent:${l.color}">
              <div class="lc-top">
                <span class="lc-num">${String(l.order).padStart(2, "0")}</span>
                ${p.read.includes(l.id) ? '<span class="done-mark">✓ Đã học</span>' : `<span class="badge badge-vein">${App.esc(LessonData.chapterOf(l).title)}</span>`}
              </div>
              <h3><a href="lesson.html?id=${l.id}">${App.esc(l.name)}</a></h3>
              <p>${App.esc(l.short)}</p>
              <div class="lc-foot">
                <span class="small muted">${QuestionBank.byLesson(l.id).length} câu hỏi</span>
                <a class="btn btn-sm btn-primary" href="lesson.html?id=${l.id}">Vào học →</a>
              </div>
            </article>`).join("")}
        </div>
      </section>

      ${lastRuns.length ? `
      <section class="section">
        <div class="section-title"><h2>Luyện tập gần đây</h2><span class="rule" aria-hidden="true"></span><a href="progress.html">Toàn bộ lịch sử →</a></div>
        <div class="grid grid-3">
          ${lastRuns.map((h) => {
            const v = Math.round((h.correct / h.total) * 100);
            return `
            <div class="card stat-card reveal" style="--st-color:${v >= 70 ? "var(--oxy)" : v >= 50 ? "var(--amber)" : "var(--artery)"}">
              <b>${v}%</b><span>${App.esc(h.setName)}</span>
              <div class="st-sub">${h.correct}/${h.total} câu · ${App.fmtDate(h.date)}</div>
              <a class="btn btn-ghost btn-sm mt-1" href="practice.html?set=${h.setId}">Luyện lại bộ này</a>
            </div>`;
          }).join("")}
        </div>
      </section>` : ""}`;
  },
};

document.addEventListener("DOMContentLoaded", () => HomePage.init());