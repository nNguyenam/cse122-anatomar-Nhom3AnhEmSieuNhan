/* ============================================================
   APP — Logic dùng chung: điều hướng, phiên đăng nhập, toast,
   tiện ích. Mỗi trang khai báo <body data-page="..."> để đánh
   dấu mục đang mở trên thanh điều hướng.
   ============================================================ */

const App = {
  /* ----- Tiện ích ----- */
  esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  },
  query(name) { return new URLSearchParams(location.search).get(name); },
  /* Icon SVG nhỏ dùng chung (thay cho emoji, đồng bộ nét vẽ) */
  icon(name, size = 16) {
    const P = {
      heart: '<path d="M8 14C3.5 10.8 1.5 8.2 1.5 5.8 1.5 3.9 3 2.5 4.7 2.5c1.3 0 2.5.7 3.3 1.9.8-1.2 2-1.9 3.3-1.9 1.7 0 3.2 1.4 3.2 3.3C14.5 8.2 12.5 10.8 8 14Z"/>',
      lungs: '<path d="M8 2v6M6 8c-1.5 0-3 1.2-3.4 3-.3 1.4-.2 2.6.6 2.9.9.3 2-.4 2.6-1.6.4-.8.6-1.7.6-2.6V8Zm4 0c1.5 0 3 1.2 3.4 3 .3 1.4.2 2.6-.6 2.9-.9.3-2-.4-2.6-1.6-.4-.8-.6-1.7-.6-2.6V8Z"/>',
      digest: '<path d="M6 2v3c0 1 .8 1.6 1.6 1.6S9.5 6 9.5 5.2C9.5 4 10.4 3 11.6 3c1.3 0 2.4 1.1 2.4 2.6 0 2.4-2 3.6-3.6 4.2-1.3.5-2.4 1.2-2.4 2.6 0 1 .7 1.6 1.6 1.6"/>',
      brain: '<path d="M8 2.5c-1 0-1.8.6-2 1.4-.9.1-1.6.8-1.6 1.7 0 .4.1.7.3 1-.5.3-.8.8-.8 1.4 0 .7.4 1.3 1 1.5 0 1 .8 1.8 1.8 1.8.5 0 1-.2 1.3-.5.3.3.8.5 1.3.5 1 0 1.8-.8 1.8-1.8.6-.2 1-.8 1-1.5 0-.6-.3-1.1-.8-1.4.2-.3.3-.6.3-1 0-.9-.7-1.6-1.6-1.7-.2-.8-1-1.4-2-1.4Z"/><path d="M8 2.5v11"/>',
      bone: '<path d="M4.5 4.5a1.6 1.6 0 1 0-2.2 2.2 1.6 1.6 0 1 0 2.2 2.2l4.6-4.6a1.6 1.6 0 1 0 2.2-2.2 1.6 1.6 0 1 0-2.2-2.2Z" transform="translate(1.5 1.5)"/>',
      search: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/>',
      note: '<path d="M4 2h6l3 3v9H4Z"/><path d="M10 2v3h3M6 8h5M6 11h5"/>',
      compass: '<circle cx="8" cy="8" r="6.3"/><path d="M10.5 5.5 9 9l-3.5 1.5L7 7Z"/>',
      lock: '<rect x="3.5" y="7" width="9" height="6.5" rx="1.3"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/>',
      target: '<circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="3"/><circle cx="8" cy="8" r=".6"/>',
      chat: '<path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2Z"/>',
      shuffle: '<path d="M2 4h3l6 8h3M2 12h3l1.6-2.1M9.4 6.1 11 4h3"/><path d="M12 2.5 14 4l-2 1.5M12 10.5 14 12l-2 1.5"/>',
      star: '<path d="m8 1.8 1.9 3.9 4.3.6-3.1 3 .7 4.2L8 11.5l-3.8 2 .7-4.2-3.1-3 4.3-.6Z"/>',
      play: '<path d="M5 3.5v9l7-4.5Z"/>',
      flag: '<path d="M4 2v12M4 3h8l-1.5 2.5L12 8H4"/>',
      grad: '<path d="M8 3 1.5 6 8 9l6.5-3Z"/><path d="M4 7.5v3c0 1 1.8 2 4 2s4-1 4-2v-3"/>',
      teach: '<circle cx="8" cy="4.5" r="2"/><path d="M3.5 13.5c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4M11 6.5h3v5h-3"/>',
      warn: '<path d="M8 2 1.5 13.5h13Z"/><path d="M8 6.5v3.5M8 12v.01"/>',
      person: '<circle cx="8" cy="4" r="2.2"/><path d="M8 6.5v4M5 8.5h6M6.5 14l1.5-3.5L9.5 14"/>',
      blood: '<path d="M8 2s4 4.5 4 7.2A4 4 0 0 1 4 9.2C4 6.5 8 2 8 2Z"/>',
      mouse: '<rect x="5" y="2.5" width="6" height="11" rx="3"/><path d="M8 5v2.5"/>',
      palette: '<path d="M8 2a6 6 0 0 0 0 12c1 0 1.5-.7 1.5-1.4 0-.8-.7-1.2-.7-2 0-.7.6-1.3 1.4-1.3H12a2.5 2.5 0 0 0 2-4C13 3.4 10.7 2 8 2Z"/><circle cx="5.5" cy="6.5" r=".7"/><circle cx="8" cy="5" r=".7"/><circle cx="10.5" cy="6.5" r=".7"/>',
      dice: '<rect x="2.5" y="2.5" width="11" height="11" rx="2"/><circle cx="5.5" cy="5.5" r=".8"/><circle cx="10.5" cy="10.5" r=".8"/><circle cx="8" cy="8" r=".8"/>',
      download: '<path d="M8 2v8M5 7.5 8 10.5 11 7.5M3 13h10"/>',
      clock: '<circle cx="8" cy="8" r="6.3"/><path d="M8 4.5V8l2.3 1.6"/>',
    };
    return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px">${P[name] || ""}</svg>`;
  },
  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  fmtDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" }) +
      " " + d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  },
  fmtDuration(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return m > 0 ? `${m} phút ${s} giây` : `${s} giây`;
  },
  initials(name) {
    const parts = String(name).trim().split(/\s+/);
    return (parts[parts.length - 1][0] || "?").toUpperCase();
  },

  /* ----- Toast ----- */
  toast(msg, type = "ok") {
    let zone = document.querySelector(".toast-zone");
    if (!zone) {
      zone = document.createElement("div");
      zone.className = "toast-zone";
      zone.setAttribute("aria-live", "polite");
      document.body.appendChild(zone);
    }
    const el = document.createElement("div");
    el.className = "toast" + (type === "warn" ? " toast-warn" : type === "error" ? " toast-error" : "");
    el.textContent = msg;
    zone.appendChild(el);
    setTimeout(() => { el.classList.add("hide"); setTimeout(() => el.remove(), 350); }, 3200);
  },

  /* ----- Điều hướng ----- */
  NAV: [
    { href: "index.html", label: "Trang chủ", page: "home" },
    { href: "learn.html", label: "Học theo hệ", page: "learn" },
    { href: "map.html", label: "Bản đồ tuần hoàn", page: "map" },
    { href: "practice.html", label: "Luyện tập", page: "practice" },
    { href: "progress.html", label: "Tiến độ", page: "progress" },
    { href: "teacher.html", label: "Giảng viên", page: "teacher" },
    { href: "about.html", label: "Giới thiệu", page: "about" },
  ],

  renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const page = document.body.dataset.page || "";
    const user = Store.currentUser();
    const links = this.NAV.map((n) =>
      `<li><a href="${n.href}" ${n.page === page ? 'aria-current="page"' : ""}>${n.label}</a></li>`
    ).join("");

    const authHtml = user
      ? `<div class="nav-user">
           <span class="nav-avatar" aria-hidden="true">${this.esc(this.initials(user.name))}</span>
           <span class="nav-name">${this.esc(user.name.split(" ").slice(-1)[0])} · ${user.role === "teacher" ? "Giảng viên" : "Sinh viên"}</span>
           <button class="btn btn-dark btn-sm" id="btn-logout" type="button">Thoát</button>
         </div>`
      : `<a class="btn btn-primary btn-sm" href="auth.html">Đăng nhập</a>`;

    header.className = "site-header";
    header.innerHTML = `
      <div class="container">
        <a class="brand" href="index.html" aria-label="AnatomAR — về trang chủ">
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
            <defs><linearGradient id="lg-brand" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#ff5f6b"/><stop offset="1" stop-color="#5b8def"/>
            </linearGradient></defs>
            <path d="M17 29 C8 22 3 16.5 3 11.5 C3 7.4 6.2 4.5 9.9 4.5 C12.6 4.5 15.2 6 17 8.6 C18.8 6 21.4 4.5 24.1 4.5 C27.8 4.5 31 7.4 31 11.5 C31 16.5 26 22 17 29 Z" fill="url(#lg-brand)"/>
            <path d="M6 16 H12 L14.5 11 L18 20 L20.5 15 H28" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Anatom<span class="brand-ar">AR</span><small>CSE122 · Học giải phẫu</small></span>
        </a>
        <button class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Mở menu điều hướng">☰</button>
        <ul class="nav-links" id="nav-links">${links}</ul>
        <div class="nav-auth">${authHtml}</div>
      </div>`;

    const toggle = header.querySelector("#nav-toggle");
    const list = header.querySelector("#nav-links");
    toggle.addEventListener("click", () => {
      const open = list.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
    const logoutBtn = header.querySelector("#btn-logout");
    if (logoutBtn) logoutBtn.addEventListener("click", () => {
      Store.logout();
      this.toast("Đã đăng xuất. Hẹn gặp lại!");
      setTimeout(() => location.reload(), 600);
    });
  },

  renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <h4>AnatomAR</h4>
            <p>Website học giải phẫu hệ tuần hoàn cho sinh viên y khoa năm đầu — bài tập lớn môn CSE122 (Web cơ bản). Học qua bài học có cấu trúc, bản đồ SVG tương tác và ngân hàng câu hỏi trắc nghiệm.</p>
          </div>
          <div>
            <h4>Học tập</h4>
            <ul>
              <li><a href="learn.html">Học theo hệ cơ quan</a></li>
              <li><a href="map.html">Bản đồ hệ tuần hoàn</a></li>
              <li><a href="practice.html">Luyện tập trắc nghiệm</a></li>
              <li><a href="progress.html">Tiến độ của tôi</a></li>
            </ul>
          </div>
          <div>
            <h4>Dự án</h4>
            <ul>
              <li><a href="about.html">Giới thiệu &amp; hướng dẫn</a></li>
              <li><a href="about.html#sources">Nguồn tham khảo</a></li>
              <li><a href="teacher.html">Khu vực giảng viên (demo)</a></li>
              <li><a href="auth.html">Đăng nhập / Đăng ký</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-disclaimer">
          <p class="mb-1"><b>Lưu ý học liệu:</b> nội dung ở mức nhập môn, phục vụ học tập; không dùng cho chẩn đoán, điều trị hay thay thế tài liệu giải phẫu chính thống. Màu trên sơ đồ là quy ước hỗ trợ quan sát (đỏ = máu giàu oxy, xanh = máu nghèo oxy), không phải màu mô thực tế.</p>
          <p class="mb-0"><b>Lưu ý kỹ thuật:</b> tài khoản và tiến độ là bản demo lưu trong trình duyệt (localStorage), chưa có máy chủ. © 2026 Nhóm AnatomAR — CSE122.</p>
        </div>
      </div>`;
  },

  /* ----- Hiệu ứng xuất hiện khi cuộn ----- */
  initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("visible")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
  },

  init() {
    this.renderHeader();
    this.renderFooter();
    this.initReveal();
  },
};

document.addEventListener("DOMContentLoaded", () => App.init());