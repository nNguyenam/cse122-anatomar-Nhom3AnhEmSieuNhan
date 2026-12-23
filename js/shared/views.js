/* ============================================================
 * AnatomAR — VIEWS: các trang nội dung chính
 * (home, hệ cơ quan, danh sách bài, chi tiết bài, tiến độ,
 *  giới thiệu). Mỗi hàm render trả về HTML, mount gắn sự kiện.
 * ============================================================ */

window.Views = (function () {
  const D = () => window.DATA_LESSONS;

  /* Thứ tự bài học phẳng theo chương — dùng cho nút trước/sau */
  function orderedLessons() {
    const out = [];
    D().chapters.forEach((c) => c.lessons.forEach((lid) => out.push(lid)));
    return out;
  }
  function lessonById(id) {
    return window.Store.getLesson(id);
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function nextUnread() {
    return orderedLessons().find((id) => !window.Store.isLessonRead(id)) || null;
  }

  /* ================= TRANG CHỦ ================= */
  function home() {
    const totalQ = window.DATA_QUESTIONS.sets.reduce((n, s) => n + s.questions.length, 0);
    const totalLessons = orderedLessons().length;
    const totalChapters = D().chapters.filter((c) => c.lessons.length).length;
    const next = nextUnread();
    const nextLesson = next ? lessonById(next) : null;
    const user = window.Store.currentUser();
    const studyLink = path => user ? path : "#/dang-nhap";
    const p = window.Store.getProgress();
    const readCount = Object.keys(p.readLessons).length;
    return `
    <section class="hero">
      <div class="reveal visible">
        <span class="page-kicker">CSE122 · Học liệu giải phẫu nhập môn</span>
        <h1 class="hero-title">Học giải phẫu người<br><span class="hl-red">sống động</span> từng <span class="hl-blue">hệ cơ quan</span></h1>
        <p class="hero-desc">AnomAR giúp sinh viên y khoa &amp; kỹ thuật tìm hiểu các hệ tuần hoàn, cơ xương, hô hấp, tiêu hóa, thần kinh, tiết niệu, da, bạch huyết và nội tiết
        qua mô hình 3D thật, sơ đồ SVG tương tác, Flashcard lật thẻ và trắc nghiệm chấm ngay.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${user ? "#/bai-hoc/" + (next || "tong-quan") : "#/dang-nhap"}">${user ? (readCount ? "Tiếp tục học" : "Bắt đầu học") : "Đăng nhập để học"} ▶</a>
          <a class="btn btn-blue" href="${studyLink("#/flashcard")}">Ôn nhanh Flashcard 🃏</a>
          <a class="btn btn-ghost" href="${studyLink("#/luyen-tap")}">Luyện tập ngay</a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><b>${totalLessons}</b><span>bài học (${totalChapters} hệ)</span></div>
          <div class="hero-stat"><b>${totalQ}+</b><span>câu hỏi trắc nghiệm</span></div>
          <div class="hero-stat"><b>${window.Flashcards ? window.Flashcards.CARDS.length : 30}</b><span>thẻ Flashcard</span></div>
          <div class="hero-stat"><b>${window.Store.getModelsLibrary().length}</b><span>mô hình .glb</span></div>
        </div>
      </div>
      ${!user ? `<div class="hero-visual guest-body-preview reveal visible" aria-label="Mô hình cơ thể người tương tác">
        ${window.Body3D.render()}
      </div>` : `<div class="hero-visual reveal visible">
        <div class="hero-heart-wrap">
          <div class="hero-pulse-ring"></div>
          <div class="hero-pulse-ring"></div>
          ${window.Illustrations3D.heroHTML()}
        </div>
        <svg class="hero-ecg-strip" viewBox="0 0 400 60" aria-hidden="true">
          <path d="M0 30 h60 l8 -12 10 24 8 -12 h50 l6 6 8 -30 9 40 6 -16 h60 l8 -12 10 24 8 -12 h50 l6 6 8 -30 9 40 6 -16 h60"
            fill="none" stroke="url(#heroEcgG)" stroke-width="2.4" stroke-linecap="round"/>
          <defs><linearGradient id="heroEcgG" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#ff4d5e"/><stop offset="1" stop-color="#38bdf8"/>
          </linearGradient></defs>
        </svg>
      </div>`}
    </section>

    ${window.Store.getModelsLibrary().some(m=>m.key==="alveoli" && m.visible!==false) ? `
    <section class="card lesson-section reveal mt-2">
      <span class="page-kicker">Mô hình 3D nổi bật</span>
      <h2>Khám phá phế nang</h2>
      <p>Quan sát mô hình phế nang và tìm hiểu nơi trao đổi O₂, CO₂ diễn ra.</p>
      ${window.LessonModels.html("phe-nang", {autoload:true})}
      <a class="btn btn-ghost mt-1" href="${studyLink("#/bai-hoc/ho-hap-phoi-co")}">Xem bài học hô hấp →</a>
    </section>` : ""}    ${user && user.role === "admin" ? `
    <div class="card continue-banner admin-promo reveal mt-2">
      <div class="cb-text">
        <span class="chip chip-purple" style="margin-bottom:6px;">🛡️ Quản trị viên · ${esc(user.code || "ADMIN")}</span>
        <h3>Trung tâm Quản trị AnomAR</h3>
        <p>Quản lý tài khoản người dùng, danh mục hệ cơ quan, thư viện mô hình 3D và cấu hình hệ thống.</p>
      </div>
      <a class="btn btn-primary" href="#/quan-tri">Mở bảng điều khiển →</a>
    </div>` : ""}

    ${nextLesson ? `
    <div class="card continue-banner reveal mt-2">
      <div class="cb-text">
        <span class="chip chip-red" style="margin-bottom:6px;">${readCount ? "Đang học dở" : "Lộ trình gợi ý"}</span>
        <h3>${esc(nextLesson.name)}</h3>
        <p>${esc(nextLesson.short)}</p>
      </div>
      <a class="btn btn-primary" href="${studyLink("#/bai-hoc/" + nextLesson.id)}">${readCount ? "Học tiếp →" : "Vào bài đầu tiên →"}</a>
    </div>` : `
    <div class="card continue-banner reveal mt-2">
      <div class="cb-text"><h3>🎉 Bạn đã đọc hết ${totalLessons} bài học!</h3><p>Giờ là lúc kiểm chứng: làm bộ ôn tập tổng hợp hoặc lật Flashcard ôn nhanh.</p></div>
      <a class="btn btn-primary" href="#/luyen-tap/on-tap">Ôn tập tổng hợp →</a>
    </div>`}

    <div class="card td-promo reveal mt-2">
      <span class="td-promo-icon" aria-hidden="true">🫀</span>
      <div class="td-promo-text">
        <h3>Mới: Tim 3D — xoay, chọn từng ngăn, xem máu chảy</h3>
        <p>Mô hình 3D tương tác với 8 hotspot giải phẫu, mô phỏng dòng máu đúng thứ tự và chế độ AR trên thiết bị hỗ trợ WebXR.</p>
      </div>
      <a class="btn btn-blue" href="#/tim-3d">Mở Tim 3D →</a>
    </div>

    <div class="card td-promo td-promo-body reveal mt-2">
      <span class="td-promo-icon" aria-hidden="true">🧍</span>
      <div class="td-promo-text">
        <h3>Cơ thể người 3D</h3>
        <p>Quan sát hệ cơ, hệ xương và hệ tuần hoàn. Bật từng lớp, xoay và phóng to mô hình để khám phá giải phẫu toàn thân.</p>
      </div>
      <a class="btn btn-primary" href="${studyLink("#/co-the-nguoi")}">Khám phá cơ thể 3D →</a>
    </div>

    <div class="card td-promo td-promo-organ reveal mt-2">
      <span class="td-promo-icon" aria-hidden="true">⬢</span>
      <div class="td-promo-text">
        <h3>Thư viện cơ quan 3D</h3>
        <p>Khám phá mô hình các cơ quan và hệ cơ quan từ tệp <code>.glb</code>, gồm da, bạch huyết, nội tiết và thần kinh. Xoay và phóng to để quan sát.</p>
      </div>
      <a class="btn btn-ghost" href="${studyLink("#/co-the-nguoi/organs")}">Mở thư viện 3D →</a>
    </div>

    <h2 class="section-title reveal"><span class="dot"></span> Học bằng cách nào?</h2>
    <div class="grid grid-4">
      <a class="card card-hover feature-card reveal" style="--fc:#ff4d5e" href="${studyLink("#/co-the-nguoi/circulation")}">
        <span class="feature-icon">${window.Diagrams.icon("heart", "#ff4d5e")}</span>
        <h3>Bản đồ tuần hoàn</h3><p>Chọn các mạch máu trên mô hình 3D để xem vị trí, chức năng và mở bài học.</p>
        <span class="card-link">Mở bản đồ →</span>
      </a>
      <a class="card card-hover feature-card reveal" style="--fc:#38bdf8" href="${studyLink("#/bai-hoc")}">
        <span class="feature-icon">${window.Diagrams.icon("overview", "#38bdf8")}</span>
        <h3>Bài học &amp; SVG tương tác</h3><p>${totalChapters} chương theo hệ cơ quan, kèm sơ đồ SVG bấm chọn.</p>
        <span class="card-link">Xem chương trình →</span>
      </a>
      <a class="card card-hover feature-card reveal" style="--fc:#fbbf24" href="${studyLink("#/flashcard")}">
        <span class="feature-icon">${window.Diagrams.icon("spark", "#fbbf24")}</span>
        <h3>Flashcard thẻ lật</h3><p>Ôn nhanh tên, vị trí và chức năng các cơ quan bằng thẻ lật 3D có lọc chưa thuộc.</p>
        <span class="card-link">Lật thẻ ngay →</span>
      </a>
      <a class="card card-hover feature-card reveal" style="--fc:#34d399" href="${studyLink("#/tien-do")}">
        <span class="feature-icon">${window.Diagrams.icon("body", "#34d399")}</span>
        <h3>Theo dõi tiến độ</h3><p>Thanh tiến độ theo chương, lịch sử luyện tập và huy hiệu thành tích của riêng bạn.</p>
        <span class="card-link">Xem tiến độ →</span>
      </a>
    </div>

    <h2 class="section-title reveal"><span class="dot" style="background:var(--cyan);box-shadow:0 0 12px var(--cyan)"></span> Hệ tuần hoàn trong 60 giây</h2>
    <div class="grid grid-2">
      <figure class="diagram-box reveal" style="margin:0;">
        ${window.Illustrations3D.diagramHTML("tong-quan")}
        <figcaption>Mô hình 3D hai vòng tuần hoàn — kéo để xoay, bấm chấm số để xem từng cấu trúc</figcaption>
      </figure>
      <div class="card reveal">
        <h3>Máu đi đâu sau mỗi nhịp tim?</h3>
        <p class="muted small">Tim phải bơm máu nghèo oxy lên <b style="color:#7dd3fc">phổi</b> để "sạc" oxy.
        Máu giàu oxy trở về tim trái, rồi được bơm vào <b style="color:#ffb3ba">động mạch chủ</b> đi nuôi toàn cơ thể.
        Tại các <b style="color:#e9d5ff">mao mạch</b>, oxy và dưỡng chất được giao cho tế bào; máu mang CO₂ theo
        <b style="color:#b9c9ff">tĩnh mạch</b> trở về tim phải. Vòng lặp cứ thế tiếp diễn ~100.000 lần mỗi ngày.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span class="chip chip-red">Đỏ = giàu O₂</span>
          <span class="chip chip-blue">Xanh = nghèo O₂</span>
          <span class="chip chip-purple">Tím = trao đổi chất</span>
        </div>
        <p class="small muted mt-2 mb-0">${user ? `Chào <b>${esc(user.name)}</b>, bạn đã đọc ${readCount}/${totalLessons} bài. ` : ""}
        Muốn hiểu sâu hơn? <a href="#/bai-hoc/tong-quan">Đọc bài tổng quan</a>.</p>
      </div>
    </div>`;
  }

  /* ================= HỌC THEO HỆ CƠ QUAN ================= */
  function systems() {
    const user = window.Store.currentUser();
    if (!user) {
      const systems = window.Store.getOrganSystems().filter(s => s.status !== "hidden");
      return `<div class="page-head reveal visible">
        <span class="page-kicker">Học theo hệ cơ quan</span>
        <h1 class="page-title">Các hệ cơ quan</h1>
        <p class="page-desc">Khám phá danh mục và đăng nhập để mở học liệu của từng hệ.</p>
      </div>
      <div class="grid grid-2">${systems.map(s => `<article class="card system-hero reveal">
        <div><span class="system-badge">${s.status === "open" ? "Đang mở" : "Đang chuẩn bị"}</span>
          <h2>${esc(s.name)}${s.english ? " · " + esc(s.english) : ""}</h2>
          <p class="muted">${esc(s.desc)}</p>
          <a class="btn btn-primary btn-sm" href="#/dang-nhap">Khám phá ngay →</a>
        </div>
        <div aria-hidden="true">${window.Diagrams.icon(s.icon || "overview", s.color || "#38bdf8")}</div>
      </article>`).join("")}</div>`;
    }
    const organs = window.MapView.ORGANS;
    const allSys = window.Store.getOrganSystems().filter((s) => s.status !== "hidden");
    const openSys = allSys.filter((s) => s.status === "open");
    const soonSys = allSys.filter((s) => s.status === "soon");
    const hasCirculatoryOpen = openSys.some((s) => s.id === "tuan-hoan");

    return `
    <div class="page-head reveal">
      <span class="page-kicker">Học theo hệ cơ quan</span>
      <div class="flex-between" style="gap:12px;">
        <h1 class="page-title" style="margin-bottom:0;">Chọn hệ cơ quan để bắt đầu</h1>
        ${user && user.role === "admin" ? '<a class="btn btn-ghost btn-sm" href="#/quan-tri">⚙ Quản lý hệ cơ quan</a>' : ""}
      </div>
      <p class="page-desc" style="margin-top:10px;">Danh mục hệ cơ quan được quản trị viên cập nhật trực tiếp — hiện có <b>${openSys.length}</b> hệ đang mở học liệu${soonSys.length ? ` và <b>${soonSys.length}</b> hệ đang chuẩn bị` : ""}.</p>
    </div>

    ${openSys.length ? openSys.map((sys) => {
      if (sys.id === "tuan-hoan") {
        return `
        <div class="card system-hero reveal mb-2">
          <div>
            <span class="system-badge">● Đang mở học liệu đầy đủ</span>
            <h2>${esc(sys.name)}${sys.english ? ` · ${esc(sys.english)}` : ""}</h2>
            <p class="muted mb-0">${esc(sys.desc)}</p>
            <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">
              <a class="btn btn-primary btn-sm" href="#/bai-hoc">Vào danh sách bài →</a>
              <a class="btn btn-blue btn-sm" href="#/ban-do">Mở bản đồ tương tác</a>
              <a class="btn btn-ghost btn-sm" href="#/tim-3d">Xem Tim 3D 🫀</a>
              <a class="btn btn-ghost btn-sm" href="#/co-the-3d">Cơ thể người 3D 🧍</a>
            </div>
          </div>
          <div class="system-hero-3d" aria-hidden="true">
            ${window.Illustrations3D.heroHTML(true)}
          </div>
        </div>`;
      }
      return `
      <div class="card system-hero reveal mb-2" style="border-color:color-mix(in srgb, ${esc(sys.color || "#38bdf8")} 35%, transparent);">
        <div>
          <span class="system-badge" style="color:${esc(sys.color || "#34d399")};">● Đang mở</span>
          <h2>${esc(sys.name)}${sys.english ? ` · ${esc(sys.english)}` : ""}</h2>
          <p class="muted mb-0">${esc(sys.desc)}</p>
          <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">
            <a class="btn btn-primary btn-sm" href="${esc(sys.lessonRoute || "#/co-quan-3d")}">Khám phá ngay →</a>
          </div>
        </div>
        <div style="display:grid;place-items:center;">
          <span class="feature-icon" style="--fc:${esc(sys.color || "#38bdf8")};width:82px;height:82px;">${window.Diagrams.icon(sys.icon || "heart", sys.color || "#38bdf8")}</span>
        </div>
      </div>`;
    }).join("") : `<div class="card empty-state reveal"><span class="empty-icon">🫀</span>Hiện chưa có hệ cơ quan nào ở trạng thái Đang mở.</div>`}

    ${hasCirculatoryOpen ? `
    <h2 class="section-title reveal"><span class="dot"></span> 8 cấu trúc chính của hệ tuần hoàn</h2>
    <div class="grid grid-2">
      ${organs.map((o) => {
        const l = lessonById(o.lessonId);
        const read = window.Store.isLessonRead(o.lessonId);
        return `
        <a class="card card-hover organ-card reveal" style="--oc:${o.color}" href="#/bai-hoc/${o.lessonId}">
          <span class="organ-ico">${window.Diagrams.icon(l.icon, o.color)}</span>
          <span>
            <h3>${esc(l.name)} ${read ? '<span class="read-mark">✓ đã đọc</span>' : ""}</h3>
            <p>${esc(l.short)}</p>
          </span>
        </a>`;
      }).join("")}
    </div>` : ""}

    ${soonSys.length ? `
    <h2 class="section-title reveal"><span class="dot" style="background:var(--faint);box-shadow:none"></span> Các hệ cơ quan khác</h2>
    <div class="grid grid-4">
      ${soonSys.map((sys) => `
        <div class="card system-soon reveal">
          <span class="feature-icon" style="--fc:${esc(sys.color || "#6b7fa3")}">${window.Diagrams.icon(sys.icon || "overview", sys.color || "#6b7fa3")}</span>
          <h3 style="font-size:1rem;margin:10px 0 4px;">${esc(sys.name)}</h3>
          <p class="muted small mb-0">${esc(sys.desc)}</p>
          <span class="chip">Sắp ra mắt — chưa có học liệu</span>
        </div>`).join("")}
    </div>` : ""}`;
  }

  /* ================= DANH SÁCH CHƯƠNG & BÀI ================= */
  function lessons() {
    const order = orderedLessons();
    const readCount = order.filter((id) => window.Store.isLessonRead(id)).length;
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Chương trình học giải phẫu toàn diện</span>
      <div class="flex-between" style="gap:12px;flex-wrap:wrap;">
        <h1 class="page-title" style="margin-bottom:0;">Chương và bài học giải phẫu</h1>
        <a class="btn btn-blue btn-sm" href="#/flashcard">🃏 Ôn nhanh Flashcard</a>
      </div>
      <p class="page-desc" style="margin-top:10px;">Học theo từng hệ cơ quan, gồm cả hệ da, bạch huyết và miễn dịch, nội tiết, thần kinh và tiết niệu. Mỗi bài có <b>sơ đồ SVG tương tác</b>, mô hình 3D tham chiếu và tự kiểm tra.</p>
      <div style="max-width:420px;margin-top:14px;">
        <div class="flex-between small muted" style="margin-bottom:5px;"><span>Đã đọc ${readCount}/${order.length} bài</span><span>${Math.round((readCount / order.length) * 100)}%</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${(readCount / order.length) * 100}%"></div></div>
      </div>
      <div class="chapter-pills" style="margin-top:16px;">
        ${D().chapters.map((c) => `<a class="btn btn-ghost btn-sm" href="#/bai-hoc" data-jump-chap="${c.id}">${esc(c.title.replace(/^Chương \d+ · /, ""))}</a>`).join("")}
      </div>
    </div>
    ${D().chapters.map((c) => `
      <section class="chapter-block reveal" id="chap-${c.id}">
        <div class="chapter-head">
          <h2>${esc(c.title)}</h2>
          <p class="chapter-goal">${esc(c.goal)}</p>
        </div>
        ${c.lessons.map((lid) => {
          const l = lessonById(lid);
          const idx = order.indexOf(lid) + 1;
          const read = window.Store.isLessonRead(lid);
          return `
          <a class="lesson-row" style="--lc:${l.color}" href="#/bai-hoc/${lid}">
            <span class="lesson-num">${String(idx).padStart(2, "0")}</span>
            <span class="lr-main"><b>${esc(l.name)}</b><span>${esc(l.short)}</span></span>
            <span class="lr-status">${read ? '<span class="chip chip-green">✓ Đã đọc</span>' : '<span class="chip">Chưa đọc</span>'}</span>
          </a>`;
        }).join("")}
        ${c.quizSetId ? `
          <div class="lesson-row" style="--lc:#fbbf24">
            <span class="lesson-num">🏁</span>
            <span class="lr-main"><b>Bài kiểm tra tổng hợp 20 câu</b><span>Trộn từ toàn bộ ngân hàng — hoàn thành chương trình bằng một lượt tổng kết.</span></span>
            <a class="btn btn-primary btn-sm" href="#/luyen-tap/${c.quizSetId}">Làm bài →</a>
          </div>` : `
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
            ${c.lessons.map((lid) => `<a class="btn btn-ghost btn-sm" href="#/luyen-tap/${lid}">Trắc nghiệm: ${esc(lessonById(lid).name)}</a>`).join("")}
          </div>`}
      </section>`).join("")}`;
  }
  function mountLessonsList() {
    document.querySelectorAll("[data-jump-chap]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById("chap-" + a.dataset.jumpChap);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* ================= CHI TIẾT BÀI HỌC ================= */
  function lessonDetail(id) {
    const l = lessonById(id);
    if (!l) return `<div class="empty-state"><span class="empty-icon">🔍</span>Không tìm thấy bài học. <a href="#/bai-hoc">Về danh sách bài</a>.</div>`;
    const order = orderedLessons();
    const idx = order.indexOf(id);
    const prev = idx > 0 ? lessonById(order[idx - 1]) : null;
    const next = idx < order.length - 1 ? lessonById(order[idx + 1]) : null;
    const chapter = D().chapters.find((c) => c.id === l.chapterId);
    const read = window.Store.isLessonRead(id);
    return `
    <div class="lesson-layout" style="--lc:${l.color}">
      <article class="lesson-article">
        <header class="la-hero reveal">
          <span class="chip" style="border-color:${l.color};color:${l.color};margin-bottom:8px;">Bài ${idx + 1}/${order.length} · ${esc(chapter ? chapter.title.split("·")[1].trim() : "")}</span>
          <h1>${esc(l.name)}</h1>
          <p class="la-short">${esc(l.short)}</p>
        </header>

        <section class="lesson-section reveal">
          <h2><span class="sec-ico">🧩</span> Sơ đồ SVG tương tác &amp; Đố nhận biết</h2>
          ${window.Diagrams.interactiveHTML(l.id)}
        </section>

        <figure class="diagram-box reveal" style="margin:0 0 22px;">
          ${window.LessonModels.keyFor(l.id) ? window.LessonModels.html(l.id) : '<p class="notice notice-info">Bài này có sơ đồ SVG tương tác. Hiện chưa có mô hình 3D riêng cho mắt hoặc tai.</p>'}
          <figcaption>${window.LessonModels.keyFor(l.id) ? "Mô hình 3D tham chiếu cho bài" : "Sơ đồ SVG tương tác cho bài"} “${esc(l.name)}”. Xem cấu trúc chi tiết trong sơ đồ SVG.</figcaption>
        </figure>
        ${l.id === "ho-hap-phoi-co" && window.Store.getModelsLibrary().some(m=>m.key==="alveoli" && m.visible!==false) ? window.LessonModels.html("phe-nang") : ""}
        ${window.LearningStudio?.lessonOrgans(l.id) || ""}

        <section class="lesson-section reveal"><h2><span class="sec-ico">📍</span> Vị trí trong cơ thể</h2><p>${esc(l.position)}</p></section>
        <section class="lesson-section reveal"><h2><span class="sec-ico">⚙️</span> Chức năng chính</h2><p>${esc(l.function)}</p></section>
        <section class="lesson-section reveal"><h2><span class="sec-ico">🧩</span> Cấu tạo cơ bản</h2>
          <ul>${l.structure.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        </section>
        <section class="lesson-section reveal"><h2><span class="sec-ico">🔄</span> Cách hoạt động & mối liên hệ</h2><p>${esc(l.howItWorks)}</p></section>
        <section class="lesson-section reveal"><h2><span class="sec-ico">💡</span> Ví dụ dễ hình dung</h2>
          <div class="example-box">${esc(l.example)}</div>
        </section>
        <section class="lesson-section reveal"><h2><span class="sec-ico">🔑</span> Từ khóa cần nhớ</h2>
          <div class="keyword-list">${l.keywords.map((k) => `<span class="chip chip-red">${esc(k)}</span>`).join("")}</div>
        </section>

        <section class="lesson-section reveal" id="selfCheck">
          <h2><span class="sec-ico">✏️</span> Tự kiểm tra nhanh (${l.selfCheck.length} câu)</h2>
          <p class="small muted">Chọn một đáp án — kết quả và giải thích hiện ngay. Phần này không tính vào lịch sử luyện tập.</p>
          ${l.selfCheck.map((q, qi) => `
            <div class="selfcheck-item" data-sc="${qi}">
              <p class="sc-q">${qi + 1}. ${esc(q.q)}</p>
              <div class="sc-options">
                ${q.a.map((opt, oi) => `<button class="sc-opt" data-sc-opt="${oi}">${esc(opt)}</button>`).join("")}
              </div>
              <div class="sc-explain-slot"></div>
            </div>`).join("")}
        </section>

        <div class="lesson-nav reveal">
          ${prev ? `<a class="btn btn-ghost" href="#/bai-hoc/${prev.id}">← ${esc(prev.name)}</a>` : `<a class="btn btn-ghost" href="#/bai-hoc">Danh sách bài</a>`}
          ${next ? `<a class="btn btn-primary" href="#/bai-hoc/${next.id}">Bài tiếp: ${esc(next.name)} →</a>` : `<a class="btn btn-primary" href="#/luyen-tap/on-tap">Ôn tập tổng hợp 🏁</a>`}
        </div>
      </article>

      <aside class="lesson-aside">
        <div class="card reveal">
          <button class="btn ${read ? "btn-ghost mark-read-btn done" : "btn-blue"}" id="markReadBtn" style="width:100%;">
            ${read ? "✓ Đã đánh dấu hoàn thành" : "Đánh dấu đã đọc xong"}
          </button>
          <a class="btn btn-primary mt-1" style="width:100%;" href="#/luyen-tap/${l.id}">Luyện tập bài này (${(window.Quiz.getSet(l.id) || { questions: [] }).questions.length} câu)</a>
          <a class="btn btn-ghost mt-1" style="width:100%;" href="#/flashcard/${l.id}">Ôn Flashcard bài này 🃏</a>
          ${window.LessonModels.keyFor(l.id) ? `<a class="btn btn-ghost mt-1" style="width:100%;" href="#/co-the-nguoi/organs/${window.LessonModels.keyFor(l.id)}">Mở trong thư viện 3D</a>` : ""}
        </div>
        <div class="card aside-card reveal">
          <h3>Bài học liên quan</h3>
          ${l.related.map((rid) => {
            const r = lessonById(rid);
            return r ? `<a class="related-link" href="#/bai-hoc/${rid}"><span class="rl-dot" style="background:${r.color};box-shadow:0 0 8px ${r.color}"></span>${esc(r.name)}</a>` : "";
          }).join("")}
        </div>
        <div class="card aside-card reveal">
          <h3>Ghi chú học tập</h3>
          <p class="small muted mb-0">Nội dung ở mức nhập môn, biên soạn cho mục đích học tập — không phải hướng dẫn chẩn đoán hay điều trị.</p>
        </div>
      </aside>
    </div>`;
  }

  function mountLesson(id, partId) {
    const l = lessonById(id);
    if (!l) return;
    window.Diagrams.mountInteractive(document.getElementById("app"));
    if (partId) {
      const chip = Array.from(document.querySelectorAll("[data-svg-chip]")).find(b=>b.dataset.svgChip===partId);
      if (chip) { chip.click(); requestAnimationFrame(()=>chip.scrollIntoView({block:"center"})); }
    }
    /* Tự kiểm tra nhanh trong bài */
    document.getElementById("selfCheck").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sc-opt]");
      if (!btn || btn.disabled) return;
      const item = btn.closest("[data-sc]");
      const qi = Number(item.dataset.sc), oi = Number(btn.dataset.scOpt);
      const q = l.selfCheck[qi];
      item.querySelectorAll(".sc-opt").forEach((b, i) => {
        b.disabled = true;
        if (i === q.c) b.classList.add("correct");
        else if (i === oi) b.classList.add("wrong");
      });
      item.querySelector(".sc-explain-slot").innerHTML =
        `<div class="sc-explain">${oi === q.c ? "✓ Chính xác. " : "✗ Chưa đúng. "}${esc(q.e)}</div>`;
    });
    /* Đánh dấu đã đọc */
    const markBtn = document.getElementById("markReadBtn");
    markBtn.addEventListener("click", () => {
      window.Store.markLessonRead(id);
      markBtn.classList.add("done");
      markBtn.classList.remove("btn-blue");
      markBtn.classList.add("btn-ghost", "mark-read-btn");
      markBtn.textContent = "✓ Đã đánh dấu hoàn thành";
      window.App.toast(`Đã ghi nhận hoàn thành bài “${l.name}”.`);
    });
  }

  /* ================= TIẾN ĐỘ ================= */
  function progress() {
    const user = window.Store.currentUser();
    const p = window.Store.getProgress();
    const order = orderedLessons();
    const readCount = order.filter((id) => p.readLessons[id]).length;
    const hist = p.quizHistory.slice().sort((a, b) => b.at - a.at);
    const cards = window.Flashcards ? window.Flashcards.CARDS : [];
    const known = p.knownFlashcards || {};
    const knownCount = cards.filter((card) => known[card.id]).length;
    const decks = window.Flashcards ? window.Flashcards.DECKS.filter((d) => d.id !== "all") : [];
    const avg = hist.length ? Math.round(hist.reduce((s, r) => s + (r.correct / r.total) * 100, 0) / hist.length) : 0;
    const totalSec = hist.reduce((s, r) => s + (r.durationSec || 0), 0);
    const quizSets = new Map();
    hist.forEach((r) => {
      const entry = quizSets.get(r.setId) || { title: r.setTitle, attempts: 0, best: 0 };
      entry.attempts++;
      entry.best = Math.max(entry.best, r.total ? Math.round(r.correct / r.total * 100) : 0);
      quizSets.set(r.setId, entry);
    });
    const badges = [
      ["🌱", "Bước đầu", "Đọc bài đầu tiên", readCount >= 1],
      ["📚", "Chăm chỉ", "Đọc 5 bài học", readCount >= 5],
      ["🫀", "Hiểu về tim", "Bộ Tim đạt ≥80%", hist.some((r) => r.setId === "tim" && r.correct / r.total >= 0.8)],
      ["🎯", "Điểm tuyệt đối", "Một lượt đúng 100%", hist.some((r) => r.correct === r.total)],
      ["🔥", "Bền bỉ", "Hoàn thành 10 lượt", hist.length >= 10],
      ["🏆", "Tốt nghiệp", `Đọc hết ${order.length} bài`, readCount >= order.length],
    ];
    const dateFmt = (t) => new Date(t).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" }) + " " + new Date(t).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
    const scoreCls = (r) => (r.correct / r.total >= 0.8 ? "hi" : r.correct / r.total >= 0.5 ? "mid" : "lo");
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Tiến độ học tập</span>
      <h1 class="page-title">${user ? esc(user.name) : "Khách"} — hành trình của bạn</h1>
      <p class="page-desc">Tiến độ đọc bài, điểm số và lịch sử luyện tập ${user ? "của tài khoản đang đăng nhập" : "đang lưu tạm dưới tên khách"}.</p>
      ${user ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        ${user.code ? `<span class="chip chip-blue">Mã: ${esc(user.code)}</span>` : ""}
        ${user.className ? `<span class="chip chip-purple">Lớp: ${esc(user.className)}</span>` : ""}
        ${user.university ? `<span class="chip">🏫 ${esc(user.university)}</span>` : ""}
      </div>` : ""}
    </div>
    ${user ? "" : `<div class="notice notice-warn reveal"><span class="notice-icon">🔐</span><span>Bạn chưa đăng nhập. <a href="#/dang-nhap">Đăng nhập</a> hoặc <a href="#/dang-ky">đăng ký</a> để mỗi tài khoản có tiến độ riêng. (Dữ liệu lưu trong trình duyệt.)</span></div>`}
    <div class="stat-cards">
      <div class="card stat-card reveal"><span class="sc-value">${readCount}/${order.length}</span><span class="sc-label">bài đã đọc</span></div>
      <div class="card stat-card reveal"><span class="sc-value">${hist.length}</span><span class="sc-label">lượt trắc nghiệm</span></div>
      <div class="card stat-card reveal"><span class="sc-value">${hist.length ? avg + "%" : "—"}</span><span class="sc-label">điểm trung bình</span></div>
      <div class="card stat-card reveal"><span class="sc-value">${knownCount}/${cards.length}</span><span class="sc-label">flashcard đã thuộc</span></div>
    </div>
    <div class="grid grid-2">
      <div class="card reveal">
        <h3 style="font-size:1rem;">Hoàn thành theo chương</h3>
        ${D().chapters.filter((c) => c.lessons.length).map((c) => {
          const done = c.lessons.filter((lid) => p.readLessons[lid]).length;
          const pct = Math.round((done / c.lessons.length) * 100);
          return `
          <div class="chapter-progress-row">
            <div class="cpr-head"><b>${esc(c.title)}</b><span>${done}/${c.lessons.length} bài</span></div>
            <div class="progress-track"><div class="progress-fill blue" style="width:${pct}%"></div></div>
          </div>`;
        }).join("")}
        <details class="progress-details">
          <summary>Chi tiết từng bài đọc</summary>
          <ul>${order.map((id) => {
            const lesson = window.Store.getLesson(id);
            return lesson ? `<li><a href="#/bai-hoc/${id}">${esc(lesson.name)}</a><span>${p.readLessons[id] ? "Đã đọc" : "Chưa đọc"}</span></li>` : "";
          }).join("")}</ul>
        </details>
        <div class="chapter-progress-row">
          <div class="cpr-head"><b>Ôn tập tổng hợp</b><span>${hist.some((r) => r.setId === "on-tap") ? "đã làm bài tổng hợp" : "chưa làm"}</span></div>
          <div class="progress-track"><div class="progress-fill green" style="width:${hist.some((r) => r.setId === "on-tap") ? 100 : 0}%"></div></div>
        </div>
        <a class="btn btn-ghost btn-sm mt-1" href="#/bai-hoc">Tiếp tục học →</a>
      </div>
      <div class="card reveal">
        <h3 style="font-size:1rem;">Huy hiệu thành tích</h3>
        <div class="badge-row">
          ${badges.map(([ic, name, desc, earned]) => `
            <div class="badge-item ${earned ? "earned" : ""}" title="${desc}">
              <span class="bi-ico">${ic}</span><b>${name}</b><span>${desc}</span>
            </div>`).join("")}
        </div>
      </div>
    </div>
    <div class="card reveal progress-flashcards">
      <h3>Flashcard đã thuộc</h3>
      ${decks.map((deck) => {
        const list = cards.filter((card) => card.deck === deck.id);
        const count = list.filter((card) => known[card.id]).length;
        const pct = list.length ? Math.round(count / list.length * 100) : 0;
        return `<div class="chapter-progress-row"><div class="cpr-head"><b>${esc(deck.label)}</b><span>${count}/${list.length} thẻ</span></div>
          <div class="progress-track"><div class="progress-fill green" style="width:${pct}%"></div></div></div>`;
      }).join("")}
      <a class="btn btn-ghost btn-sm" href="#/flashcard">Ôn flashcard →</a>
    </div>
    <details class="card progress-details reveal">
      <summary>Tiến độ theo từng bài và cơ quan</summary>
      <ul>${order.map(id => {
        const lesson = window.Store.getLesson(id);
        if (!lesson) return "";
        const lessonCards = cards.filter(c=>c.lesson===id);
        const mastered = lessonCards.filter(c=>known[c.id]).length;
        const set = window.DATA_QUESTIONS.sets.find(s=>s.lessonId===id);
        const attempts = set ? hist.filter(r=>r.setId===set.id) : [];
        const best = attempts.length ? Math.max(...attempts.map(r=>r.total ? Math.round(r.correct/r.total*100) : 0)) : null;
        return `<li><a href="#/bai-hoc/${id}">${esc(lesson.name)}</a><span>${p.readLessons[id] ? "Đã đọc" : "Chưa đọc"} · ${mastered}/${lessonCards.length} thẻ · ${best === null ? "Chưa làm trắc nghiệm" : "Trắc nghiệm tốt nhất " + best + "%"}</span></li>`;
      }).join("")}</ul>
    </details>
    <h2 class="section-title reveal"><span class="dot"></span> Lịch sử luyện tập</h2>
    <p class="muted small">Trắc nghiệm · Tổng thời gian ${Math.floor(totalSec / 60)} phút ${totalSec % 60} giây</p>
    ${quizSets.size ? `<details class="card progress-details"><summary>Tiến độ theo bộ trắc nghiệm</summary><ul>
      ${[...quizSets].map(([id, item]) => `<li><a href="#/luyen-tap/${encodeURIComponent(id)}">${esc(item.title)}</a><span>${item.attempts} lượt · Tốt nhất ${item.best}%</span></li>`).join("")}
    </ul></details>` : ""}
    ${hist.length ? `
    <div class="card reveal" style="padding:8px 14px;">
      <div class="table-scroll" style="border:none;">
      <table class="history-table">
        <thead><tr><th>Thời gian</th><th>Bộ câu hỏi</th><th>Kết quả</th><th>Thời gian làm</th><th></th></tr></thead>
        <tbody>
          ${hist.slice(0, 20).map((r) => `
            <tr>
              <td class="muted">${dateFmt(r.at)}</td>
              <td><b>${esc(r.setTitle)}</b></td>
              <td><span class="score-pill ${scoreCls(r)}">${r.correct}/${r.total} · ${Math.round((r.correct / r.total) * 100)}%</span></td>
              <td class="muted">${Math.floor((r.durationSec || 0) / 60)}′${String((r.durationSec || 0) % 60).padStart(2, "0")}″</td>
              <td><a class="btn btn-ghost btn-sm" href="#/luyen-tap/${r.setId}">Làm lại</a></td>
            </tr>`).join("")}
        </tbody>
      </table>
      </div>
    </div>` : `
    <div class="card empty-state reveal"><span class="empty-icon">📝</span>
      Chưa có lượt luyện tập nào. <a href="#/luyen-tap">Bắt đầu bộ đầu tiên →</a></div>`}
    ${window.LearningStudio?.studentFeedback() || ""}
    <div class="mt-2 reveal" style="display:flex;justify-content:flex-end;">
      <button class="btn btn-danger-ghost btn-sm" id="resetProgressBtn">Xóa tiến độ của ${user ? "tài khoản này" : "khách"}</button>
    </div>`;
  }
  function mountProgress() {
    const btn = document.getElementById("resetProgressBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (!confirm("Xóa tiến độ đọc bài, lịch sử trắc nghiệm và flashcard đã thuộc? Thao tác này không hoàn tác được.")) return;
      window.Store.resetProgress();
      window.App.toast("Đã xóa tiến độ.", "warn");
      window.App.rerender();
    });
  }

  /* ================= GIỚI THIỆU ================= */
  function about() {
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Giới thiệu dự án</span>
      <h1 class="page-title">AnomAR là gì?</h1>
      <p class="page-desc">Bài tập lớn môn <b>CSE122 – Web cơ bản</b>: website học giải phẫu cho sinh viên y khoa mới bắt đầu,
      tập trung vào hệ tuần hoàn với bản đồ 3D tương tác, mô hình <b>Tim 3D</b>, <b>Cơ thể người 3D</b> giải phẫu thật và luyện tập trắc nghiệm.</p>
    </div>
    <div class="about-grid">
      <div class="card reveal">
        <h2 style="font-size:1.15rem;">Hướng dẫn sử dụng trong 5 bước</h2>
        <ol class="step-list">
          <li><b>Đăng nhập</b><span>Dùng tài khoản của bạn tại trang <a href="#/dang-nhap">Đăng nhập</a> để lưu tiến độ riêng. Khách vẫn học và làm bài được bình thường.</span></li>
          <li><b>Xem tổng quan, bản đồ &amp; mô hình 3D</b><span>Mở <a href="#/ban-do">Bản đồ hệ tuần hoàn</a> để xem vị trí trên hình người thật; mở <a href="#/tim-3d">Tim 3D</a> để xoay mô hình, chọn 8 bộ phận và xem mô phỏng dòng máu; mở <a href="#/co-the-3d">Cơ thể người 3D</a> để nhận diện 467 cơ &amp; 201 xương. Tab+Enter dùng được cho cả ba.</span></li>
          <li><b>Học theo chương</b><span>Vào <a href="#/bai-hoc">Bài học</a> và chọn chương theo hệ cơ quan. Mỗi bài có minh họa, ví dụ, từ khóa và câu tự kiểm tra. Bấm “Đánh dấu đã đọc xong” khi hoàn thành.</span></li>
          <li><b>Luyện tập trắc nghiệm</b><span>Chọn bộ theo cấu trúc hoặc theo chương ở <a href="#/luyen-tap">Luyện tập</a>. Trả lời đến đâu chấm và giải thích đến đó; cuối lượt có tổng kết và xem lại câu sai.</span></li>
          <li><b>Theo dõi tiến độ</b><span>Trang <a href="#/tien-do">Tiến độ</a> tổng hợp bài đã đọc, điểm trung bình, lịch sử và huy hiệu. Giảng viên có <a href="#/giang-vien">khu vực riêng</a> để xem và bổ sung ngân hàng câu hỏi.</span></li>
        </ol>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card reveal">
          <h3 style="font-size:1rem;">Lưu trữ dữ liệu</h3>
          <ul class="small muted" style="padding-left:18px;margin:0;">
            <li><b>Hiện tại:</b> tài khoản, mật khẩu, tiến độ, câu hỏi bổ sung — tất cả lưu trong <code>localStorage</code> của trình duyệt, không mã hóa, không đồng bộ.</li>
            <li><b>Cần backend để dùng thật:</b> xác thực an toàn (băm mật khẩu, phiên), cơ sở dữ liệu chung, phân quyền giảng viên, đồng bộ tiến độ nhiều thiết bị.</li>
            <li>Mô hình 3D được nạp từ thư mục <code>assets/models</code>. Các cấu trúc vi thể và cơ chế được giải thích thêm qua sơ đồ SVG khái niệm.</li>
            <li>AR dùng <b>WebXR immersive-ar</b> — chỉ hoạt động trên thiết bị/trình duyệt hỗ trợ thật (Android + Chrome/ARCore); nơi không hỗ trợ sẽ thông báo rõ, không giả lập.</li>
          </ul>
        </div>
        <div class="card reveal">
          <h3 style="font-size:1rem;">Công nghệ & nguồn tham khảo</h3>
          <ul class="small muted" style="padding-left:18px;margin:0;">
            <li>HTML ngữ nghĩa + CSS thuần + JavaScript thuần, không framework UI; riêng 3D dùng <a href="https://threejs.org" target="_blank" rel="noopener">Three.js r128</a> (MIT) lưu cục bộ, nạp lười khi vào trang có mô hình 3D.</li>
            <li><b>Mô hình .glb giải phẫu:</b> các tệp trong <code>assets/models/</code> được tải qua <code>GLTFLoader</code>. Trang web chuẩn hóa kích thước, vật liệu và ẩn một số lớp nền khi hiển thị. Sơ đồ SVG minh họa các cấu trúc chưa có lưới 3D riêng.</li>
            <li>Cấu trúc thư mục tham khảo từ repo nhóm <a href="https://github.com/khanhhuyen-ops/cse122-anatomar-team404" target="_blank" rel="noopener">cse122-anatomar-team404</a> (giai đoạn thiết kế).</li>
            <li>Nội dung giải phẫu biên soạn ở mức nhập môn từ kiến thức giáo khoa chuẩn; không thay thế tài liệu giảng dạy chính thức.</li>
          </ul>
        </div>
        <div class="notice notice-warn reveal" style="margin:0;"><span class="notice-icon">⚕️</span>
          <span>Học liệu phục vụ học tập, <b>không phải lời khuyên chẩn đoán hay điều trị</b>.</span>
        </div>
      </div>
    </div>`;
  }

  return { home, systems, lessons, mountLessonsList, lessonDetail, mountLesson, progress, mountProgress, about, orderedLessons, esc };
})();
