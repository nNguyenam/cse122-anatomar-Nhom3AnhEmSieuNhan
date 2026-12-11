/* ============================================================
   LESSON — Trang chi tiết bài học (lesson.html?id=...)
   Dựng nội dung từ LESSONS; nút đánh dấu đã học lưu vào Store.
   ============================================================ */

const LessonPage = {
  init() {
    const root = document.getElementById("lesson-root");
    if (!root) return;
    const id = App.query("id") || "tong-quan";
    const lesson = LessonData.byId(id);
    if (!lesson) {
      root.innerHTML = `<div class="card empty-state">
        <span class="es-icon" aria-hidden="true">${App.icon("compass", 36)}</span>
        <h2>Không tìm thấy bài học</h2>
        <p>Mã bài học "${App.esc(id)}" không tồn tại trong học liệu.</p>
        <a class="btn btn-primary" href="learn.html">Về danh sách bài học</a>
      </div>`;
      return;
    }
    document.title = lesson.name + " — AnatomAR";
    const chapter = LessonData.chapterOf(lesson);
    const { prev, next } = LessonData.neighbors(id);
    const qCount = QuestionBank.byLesson(id).length;
    const isRead = Store.isRead(id);

    const ICON = (d) => `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const ICONS = {
      pin: ICON('<path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6c0 3.3 4.5 8.5 4.5 8.5s4.5-5.2 4.5-8.5c0-2.5-2-4.5-4.5-4.5Z"/><circle cx="8" cy="6" r="1.7"/>'),
      gear: ICON('<circle cx="8" cy="8" r="2.3"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4"/>'),
      blocks: ICON('<rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/>'),
      cycle: ICON('<path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9"/><path d="M13.7 1.8v3h-3"/>'),
      bulb: ICON('<path d="M8 1.5a4.3 4.3 0 0 0-2.4 7.9c.5.4.9 1 .9 1.6h3c0-.6.4-1.2.9-1.6A4.3 4.3 0 0 0 8 1.5Z"/><path d="M6.6 13.5h2.8"/>'),
      key: ICON('<circle cx="5" cy="8" r="2.6"/><path d="M7.6 8H14M11.5 8v2.4M13.8 8v1.8"/>'),
      quiz: ICON('<circle cx="8" cy="8" r="6.3"/><path d="M6.2 6.2a1.9 1.9 0 1 1 2.7 1.7c-.6.3-.9.7-.9 1.4"/><path d="M8 11.6v.01"/>'),
    };
    const secIcon = (bg, name) => `<span class="sec-icon" style="background:${bg}" aria-hidden="true">${ICONS[name]}</span>`;

    root.innerHTML = `
      <nav class="breadcrumb" aria-label="Đường dẫn">
        <a href="learn.html">Học theo hệ</a> › <a href="learn.html#${chapter.id}">${App.esc(chapter.title)}</a> › <span>${App.esc(lesson.name)}</span>
      </nav>
      <div class="flex flex-wrap spread mb-2">
        <div>
          <div class="flex flex-wrap mb-1">
            <span class="badge badge-artery">Bài ${lesson.order}/9</span>
            <span class="badge badge-vein">${App.esc(chapter.title)}</span>
            ${isRead ? '<span class="badge badge-oxy" id="read-badge">✓ Đã học</span>' : '<span class="badge badge-amber" id="read-badge">Đang học</span>'}
          </div>
          <h1 class="mt-0 mb-1">${App.esc(lesson.name)}</h1>
          <p class="muted" style="max-width:640px">${App.esc(lesson.short)}</p>
        </div>
      </div>

      <div class="lesson-layout">
        <article class="lesson-body">
          <section class="card fade-in">
            <h2>${secIcon("var(--vein-soft)", "pin")} Vị trí trong cơ thể</h2>
            <p class="mb-0">${lesson.position}</p>
          </section>

          <section class="card fade-in d1">
            <h2>${secIcon("var(--artery-soft)", "gear")} Chức năng chính</h2>
            <ul style="margin:0;padding-left:20px;display:grid;gap:7px">
              ${lesson.functions.map((f) => `<li>${f}</li>`).join("")}
            </ul>
          </section>

          <section class="card fade-in d2">
            <h2>${secIcon("var(--capillary-soft)", "blocks")} Cấu tạo cơ bản</h2>
            ${lesson.structure.map((s) => `<p>${s}</p>`).join("")}
            <figure class="figure-box mt-2">
              ${Illustrations.render(lesson.illustration)}
              <figcaption>Sơ đồ minh họa: ${App.esc(lesson.name)} — màu đỏ: máu giàu oxy, xanh: máu nghèo oxy, tím: mao mạch, hổ phách: tín hiệu điện (quy ước, không phải màu mô thật).</figcaption>
            </figure>
          </section>

          <section class="card fade-in">
            <h2>${secIcon("var(--oxy-soft)", "cycle")} Cách hoạt động &amp; mối liên hệ</h2>
            <p class="mb-0">${lesson.how}</p>
          </section>

          <section class="card fade-in">
            <h2>${secIcon("var(--amber-soft)", "bulb")} Ví dụ dễ hình dung</h2>
            <p class="mb-0">${lesson.example}</p>
          </section>

          <section class="card fade-in">
            <h2>${secIcon("var(--info-soft)", "key")} Từ khóa cần nhớ</h2>
            <div class="flex flex-wrap">
              ${lesson.keywords.map((k) => `<span class="chip chip-key">${App.esc(k)}</span>`).join("")}
            </div>
          </section>

          <section class="card fade-in">
            <h2>${secIcon("var(--vein-soft)", "quiz")} Tự kiểm tra nhanh</h2>
            <p class="small muted">Trả lời trong đầu trước khi mở đáp án — đây là cách nhớ lâu hơn đọc thụ động.</p>
            ${lesson.quickCheck.map((f) => `
              <details class="flashcard">
                <summary>${App.esc(f.q)}</summary>
                <div class="fc-answer">${App.esc(f.a)}</div>
              </details>`).join("")}
            <div class="mt-2">
              <a class="btn btn-vein" href="practice.html?set=lesson-${id}">Làm bài kiểm tra ${qCount} câu về "${App.esc(lesson.name)}" →</a>
            </div>
          </section>

          <nav class="lesson-nav" aria-label="Điều hướng bài học">
            ${prev ? `<a class="btn btn-ghost" href="lesson.html?id=${prev.id}">← ${App.esc(prev.name)}</a>` : '<a class="btn btn-ghost" href="learn.html">← Danh sách bài</a>'}
            ${next ? `<a class="btn btn-primary" href="lesson.html?id=${next.id}">Bài tiếp: ${App.esc(next.name)} →</a>` : '<a class="btn btn-oxy" href="practice.html?set=review-all">Ôn tập tổng hợp →</a>'}
          </nav>
        </article>

        <aside class="lesson-side">
          <div class="card">
            <h3 class="mt-0">Trạng thái học tập</h3>
            <p class="small muted" id="read-note">${isRead ? "Bạn đã đánh dấu hoàn thành bài này." : "Đọc xong? Đánh dấu để theo dõi tiến độ."}</p>
            <button class="btn ${isRead ? "btn-ghost" : "btn-oxy"}" id="btn-mark-read" type="button" style="width:100%">
              ${isRead ? "Bỏ đánh dấu đã học" : "✓ Đánh dấu đã học xong"}
            </button>
            <div class="progress-track mt-2" role="progressbar" aria-label="Tiến độ toàn bộ học liệu" aria-valuemin="0" aria-valuemax="9" aria-valuenow="${Store.progress().read.length}">
              <div class="progress-fill" style="width:${(Store.progress().read.length / 9) * 100}%"></div>
            </div>
            <p class="small muted mt-1 mb-0">${Store.progress().read.length}/9 bài đã học · <a href="progress.html">Xem tiến độ</a></p>
          </div>

          <div class="card">
            <h3 class="mt-0">Bài học liên quan</h3>
            <div style="display:grid;gap:8px">
              ${lesson.related.map((rid) => {
                const r = LessonData.byId(rid);
                return `<a class="chip" style="justify-content:flex-start" href="lesson.html?id=${rid}">
                  <span style="width:9px;height:9px;border-radius:3px;background:${r.color};flex:none" aria-hidden="true"></span>${App.esc(r.name)}</a>`;
              }).join("")}
            </div>
          </div>

          <div class="card">
            <h3 class="mt-0">Quan sát trên bản đồ</h3>
            <p class="small muted">Xem vị trí và mối liên hệ của cấu trúc này trên hình cơ thể tương tác.</p>
            <a class="btn btn-ghost btn-sm" href="map.html" style="width:100%">Mở bản đồ tuần hoàn →</a>
          </div>
        </aside>
      </div>`;

    const btn = document.getElementById("btn-mark-read");
    btn.addEventListener("click", () => {
      if (Store.isRead(id)) {
        Store.unmarkRead(id);
        App.toast("Đã bỏ đánh dấu bài học.", "warn");
      } else {
        Store.markRead(id);
        App.toast("Tuyệt vời! Đã ghi nhận hoàn thành bài học.");
      }
      setTimeout(() => location.reload(), 500);
    });
  },
};

document.addEventListener("DOMContentLoaded", () => LessonPage.init());