/* ============================================================
   LEARN — Trang "Học theo hệ cơ quan": chọn hệ, danh sách
   chương và bài học, nút học tiếp.
   ============================================================ */

const LearnPage = {
  init() {
    const root = document.getElementById("learn-root");
    if (!root) return;
    const progress = Store.progress();
    const ordered = LessonData.ordered();
    const nextLesson = ordered.find((l) => !progress.read.includes(l.id)) || null;
    const pct = Math.round((progress.read.length / ordered.length) * 100);

    /* Bộ chọn hệ cơ quan: tuần hoàn hoạt động, hệ khác ghi rõ lộ trình */
    const systems = [
      { name: "Hệ tuần hoàn", icon: App.icon("heart"), active: true, note: "9 bài · 5 chương" },
      { name: "Hệ hô hấp", icon: App.icon("lungs"), active: false, note: "Dự kiến mở rộng" },
      { name: "Hệ tiêu hóa", icon: App.icon("digest"), active: false, note: "Dự kiến mở rộng" },
      { name: "Hệ thần kinh", icon: App.icon("brain"), active: false, note: "Dự kiến mở rộng" },
      { name: "Hệ vận động", icon: App.icon("bone"), active: false, note: "Dự kiến mở rộng" },
    ];

    root.innerHTML = `
      <div class="card mb-2 fade-in">
        <div class="flex flex-wrap spread">
          <div>
            <h2 class="mt-0 mb-1">Chọn hệ cơ quan</h2>
            <p class="muted small mb-0">Phạm vi bài tập lớn CSE122: học liệu hoàn chỉnh cho <b>hệ tuần hoàn</b>. Các hệ khác hiển thị để minh họa cách mở rộng.</p>
          </div>
          <div style="min-width:230px">
            <div class="flex spread small mb-1"><b>Tiến độ hệ tuần hoàn</b><span>${progress.read.length}/${ordered.length} bài · ${pct}%</span></div>
            <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Tiến độ học hệ tuần hoàn">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
        </div>
        <div class="flex flex-wrap mt-2" role="list" aria-label="Các hệ cơ quan">
          ${systems.map((s) => s.active
            ? `<span role="listitem" class="chip" style="border-color:var(--artery);background:var(--artery-soft);color:var(--artery-deep);font-weight:800" aria-current="true">${s.icon} ${s.name} · ${s.note}</span>`
            : `<span role="listitem" class="chip" style="opacity:.65" title="Chưa có học liệu trong phạm vi bài tập này">${s.icon} ${s.name} · ${s.note}</span>`).join("")}
        </div>
        ${nextLesson
          ? `<div class="mt-2 flex flex-wrap">
              <a class="btn btn-primary" href="lesson.html?id=${nextLesson.id}">Học tiếp: ${App.esc(nextLesson.name)} →</a>
              <a class="btn btn-ghost" href="map.html">Khám phá bản đồ tương tác</a>
            </div>`
          : `<div class="callout callout-info mt-2 mb-0">Bạn đã đọc hết 9 bài! Hãy củng cố bằng <a href="practice.html?set=review-all"><b>bộ ôn tập tổng hợp 20 câu</b></a>.</div>`}
      </div>

      ${CHAPTERS.map((ch, ci) => {
        const lessons = ch.lessons.map((id) => LessonData.byId(id));
        const qPool = QuestionBank.byChapter(ch.id);
        const quizId = ch.id === "c5" ? "review-all" : "chapter-" + ch.id;
        const quizCount = Math.min(20, ch.id === "c5" ? QuestionBank.count() : qPool.length);
        const doneCount = lessons.filter((l) => progress.read.includes(l.id)).length;
        return `
        <section class="chapter-block reveal" id="${ch.id}" style="--ch-color:${ch.color}">
          <div class="chapter-head">
            <div class="chapter-num" aria-hidden="true">${ci + 1}</div>
            <div style="flex:1">
              <h2>${App.esc(ch.title)}</h2>
              <p>${App.esc(ch.desc)} ${lessons.length ? `· ${doneCount}/${lessons.length} bài đã học` : ""}</p>
            </div>
            ${quizCount ? `<a class="btn btn-ghost btn-sm" href="practice.html?set=${quizId}">Kiểm tra chương (${quizCount} câu)</a>` : ""}
          </div>
          ${lessons.length ? `<div class="grid grid-3">
            ${lessons.map((l) => {
              const done = progress.read.includes(l.id);
              const nq = QuestionBank.byLesson(l.id).length;
              return `
              <article class="card lesson-card" style="--card-accent:${l.color}">
                <div class="lc-top">
                  <span class="lc-num">${String(l.order).padStart(2, "0")}</span>
                  ${done ? '<span class="done-mark">✓ Đã học</span>' : '<span class="badge badge-amber">Chưa học</span>'}
                </div>
                <h3><a href="lesson.html?id=${l.id}">${App.esc(l.name)}</a></h3>
                <p>${App.esc(l.short)}</p>
                <div class="lc-foot">
                  <span class="small muted">${nq} câu hỏi</span>
                  <a class="btn btn-sm ${done ? "btn-ghost" : "btn-primary"}" href="lesson.html?id=${l.id}">${done ? "Xem lại" : "Vào học"} →</a>
                </div>
              </article>`;
            }).join("")}
          </div>` : `
          <div class="card" style="border-left:5px solid var(--oxy)">
            <div class="flex flex-wrap spread">
              <p class="mb-0">Trộn ngẫu nhiên câu hỏi từ <b>toàn bộ 9 bài học</b> — mô phỏng bài kiểm tra tổng kết.</p>
              <a class="btn btn-oxy" href="practice.html?set=review-all">Bắt đầu ôn tập (20 câu) →</a>
            </div>
          </div>`}
        </section>`;
      }).join("")}`;
  },
};

document.addEventListener("DOMContentLoaded", () => LearnPage.init());