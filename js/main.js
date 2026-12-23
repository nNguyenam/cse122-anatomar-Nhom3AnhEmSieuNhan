/* ============================================================
 * AnatomAR — MAIN: router hash, điều hướng, toast, hiệu ứng
 * ------------------------------------------------------------
 * Mỗi trang là một hàm render trả về HTML; router đổ vào #app
 * rồi gọi mount tương ứng để gắn sự kiện. Không dùng framework.
 * ============================================================ */

window.App = (function () {
  const app = document.getElementById("app");
  const nav = document.getElementById("mainNav");
  const navToggle = document.getElementById("navToggle");
  let revealObserver = null;

  /* ---------- Toast ---------- */
  function toast(message, type) {
    const area = document.getElementById("toastArea");
    const el = document.createElement("div");
    el.className = "toast" + (type ? " " + type : "");
    el.textContent = message;
    area.appendChild(el);
    setTimeout(() => {
      el.classList.add("leaving");
      setTimeout(() => el.remove(), 350);
    }, 3600);
  }

  /* ---------- Cấu hình hệ thống (tên, thông báo) ---------- */
  function applySystemConfig() {
    const cfg = window.Store.getSystemConfig();
    const brandText = document.querySelector(".brand-text");
    if (brandText) {
      const name = cfg.siteName || "AnomAR";
      const sub = cfg.siteSub || "Học giải phẫu các hệ cơ quan";
      if (name === "AnomAR") {
        brandText.innerHTML = `<span>Anom<span class="brand-accent">AR</span></span><small class="brand-sub">${window.Views.esc(sub)}</small>`;
      } else {
        brandText.innerHTML = `<span>${window.Views.esc(name)}</span><small class="brand-sub">${window.Views.esc(sub)}</small>`;
      }
    }
  }
  function systemBannerHTML() {
    const cfg = window.Store.getSystemConfig();
    if (!cfg.bannerEnabled || !cfg.bannerText) return "";
    const cls = cfg.bannerType === "warn" ? "notice-warn" : "notice-info";
    const ico = cfg.bannerType === "warn" ? "⚠️" : "📢";
    return `<div class="notice ${cls} system-banner-box"><span class="notice-icon">${ico}</span><span>${window.Views.esc(cfg.bannerText)}</span></div>`;
  }

  /* ---------- Khu vực tài khoản trên header ---------- */
  function roleLabel(role) {
    if (role === "admin") return "Quản trị viên";
    if (role === "teacher") return "Giảng viên";
    return "Sinh viên";
  }
  function renderUserArea() {
    const user = window.Store.currentUser();
    document.body.dataset.audience = user?.role || "guest";
    const area = document.getElementById("userArea");
    const teacherLink = document.getElementById("navTeacher");
    const adminLink = document.getElementById("navAdmin");
    const cfg = window.Store.getSystemConfig();
    if (user) {
      const initials = user.name.trim().split(/\s+/).slice(-2).map((w) => w[0]).join("").toUpperCase();
      area.innerHTML = window.AccountUI.menu(user, initials, roleLabel(user.role));
      window.AccountUI.bindMenu();
      document.getElementById("btnLogout").addEventListener("click", () => {
        window.Store.logout();
        onAuthChange();
        toast("Đã đăng xuất. Hẹn gặp lại!", "warn");
        if (location.hash !== "#/") location.hash = "#/";
        else rerender();
      });
      if (teacherLink) teacherLink.hidden = user.role !== "teacher";
      if (adminLink) adminLink.hidden = user.role !== "admin";
    } else {
      area.innerHTML = `
        ${cfg.allowRegistration ? '<a class="btn btn-ghost btn-sm" href="#/dang-ky">Đăng ký</a>' : ""}
        <a class="btn btn-primary btn-sm" href="#/dang-nhap">Đăng nhập</a>`;
      if (teacherLink) teacherLink.hidden = true;
      if (adminLink) adminLink.hidden = true;
    }
  }
  function onAuthChange() {
    window.AccountUI.init();
    renderUserArea();
  }

  /* ---------- Hiệu ứng xuất hiện khi cuộn ----------
   * Có cơ chế dự phòng: phần tử trong khung nhìn hiện ngay,
   * và mọi phần tử còn lại tự hiện sau 1,2s kể cả khi
   * IntersectionObserver không hoạt động (tab ẩn, trình duyệt cũ). */
  let revealFallbackTimer = null;
  function setupReveal() {
    if (revealObserver) revealObserver.disconnect();
    clearTimeout(revealFallbackTimer);
    const els = [...document.querySelectorAll(".reveal:not(.visible)")];
    els.forEach((el, i) => {
      el.style.transitionDelay = Math.min(i * 45, 300) + "ms";
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("visible");
    });
    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("visible"); revealObserver.unobserve(en.target); }
        }),
        { threshold: 0.08 }
      );
      els.forEach((el) => { if (!el.classList.contains("visible")) revealObserver.observe(el); });
    }
    revealFallbackTimer = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => el.classList.add("visible"));
    }, 1200);
  }

  /* ---------- Router ---------- */
  const HOME = ["Trang chủ", "#/"];
  const ROUTES = [
    { re: /^\/?$/, nav: "home", render: () => window.RoleHome.home(), mount: () => window.RoleHome.mount() },
    { re: /^\/de-xuat-hoc-lieu$/, nav: "suggestions", render: () => window.Suggestions.form(), mount: () => window.Suggestions.mountForm(),
      crumb: () => [HOME, ["Đề xuất học liệu"]] },
    { re: /^\/he-co-quan$/, nav: "systems", render: () => window.Views.systems(),
      crumb: () => [HOME, ["Hệ cơ quan"]] },
    { re: /^\/ban-do$/, nav: "body3d", render: () => window.BodyHub.render("circulation"), mount: () => window.BodyHub.mount("circulation"),
      crumb: () => [HOME, ["Cơ thể người"]] },
    { re: /^\/tim-3d$/, nav: "heart3d", render: () => window.Heart3D.render(), mount: () => window.Heart3D.mount(),
      crumb: () => [HOME, ["Tim 3D"]] },
    { re: /^\/co-the-nguoi\/organs\/([\w-]+)$/, nav: "body3d", render: () => window.BodyHub.render("organs"), mount: (m) => window.BodyHub.mount("organs", m[1]),
      crumb: () => [HOME, ["Cơ thể người", "#/co-the-nguoi"], ["Thư viện cơ quan"]] },
    { re: /^\/co-the-nguoi(?:\/(body|svg|circulation|organs))?$/, nav: "body3d", render: (m) => window.BodyHub.render(m[1]), mount: (m) => window.BodyHub.mount(m[1]),
      crumb: () => [HOME, ["Cơ thể người"]] },
    { re: /^\/co-the-3d$/, nav: "body3d", render: () => window.BodyHub.render("body"), mount: () => window.BodyHub.mount("body"),
      crumb: () => [HOME, ["Cơ thể người"]] },
    { re: /^\/co-quan-3d$/, nav: "body3d", render: () => window.BodyHub.render("organs"), mount: () => window.BodyHub.mount("organs"),
      crumb: () => [HOME, ["Cơ thể người"]] },
    { re: /^\/bai-hoc$/, nav: "lessons", render: () => window.Views.lessons(), mount: () => window.Views.mountLessonsList(),
      crumb: () => [HOME, ["Bài học"]] },
    { re: /^\/bai-hoc\/([\w-]+)\/(p\d+)$/, nav: "lessons", render: (m) => window.Views.lessonDetail(m[1]), mount: (m) => window.Views.mountLesson(m[1],m[2]),
      title: (m) => window.Store.getLesson(m[1])?.name || "Bài học", crumb: () => [HOME, ["Bài học", "#/bai-hoc"], ["Cấu trúc"]] },
    { re: /^\/bai-hoc\/([\w-]+)$/, nav: "lessons", render: (m) => window.Views.lessonDetail(m[1]), mount: (m) => window.Views.mountLesson(m[1]),
      title: (m) => { const l = window.Store.getLesson(m[1]); return l ? l.name : "Bài học"; },
      crumb: (m) => {
        const l = window.Store.getLesson(m[1]);
        if (!l) return [HOME, ["Bài học", "#/bai-hoc"], ["Không tìm thấy bài"]];
        const c = window.DATA_LESSONS.chapters.find((x) => x.id === l.chapterId);
        return [HOME, ["Bài học", "#/bai-hoc"], [c ? c.title.split("·")[1].trim() : "Chương"], [l.name]];
      } },
    { re: /^\/luyen-tap$/, nav: "practice", render: () => window.Quiz.renderList(),
      crumb: () => [HOME, ["Luyện tập"]] },
    { re: /^\/flashcard\/([\w-]+)$/, nav: "flashcard", render: (m) => window.Flashcards.render(m[1]), mount: () => window.Flashcards.mount(),
      title: () => "Flashcard theo bài", crumb: () => [HOME, ["Flashcard", "#/flashcard"], ["Theo bài"]] },
    { re: /^\/flashcard$/, nav: "flashcard", render: () => window.Flashcards.render(), mount: () => window.Flashcards.mount(),
      title: () => "Flashcard ôn nhanh", crumb: () => [HOME, ["Flashcard"]] },
    { re: /^\/luyen-tap\/([\w-]+)$/, nav: "practice", render: (m) => window.Quiz.renderStart(m[1]), mount: () => window.Quiz.mountStart(),
      title: (m) => { const set = window.Quiz.getSet(m[1]); return set ? "Luyện tập: " + set.title : "Luyện tập"; },
      crumb: (m) => {
        const set = window.Quiz.getSet(m[1]);
        return [HOME, ["Luyện tập", "#/luyen-tap"], [set ? set.title : "Bộ câu hỏi"]];
      } },
    { re: /^\/tien-do$/, nav: "progress", render: () => window.Views.progress(), mount: () => window.Views.mountProgress(),
      crumb: () => [HOME, ["Tiến độ học tập"]] },
    { re: /^\/tai-khoan\/(thong-tin|cai-dat|thong-bao)$/, nav: "", render: m => window.AccountUI.render(m[1]), mount: () => window.AccountUI.mount(),
      title: () => "Tài khoản", crumb: () => [HOME, ["Tài khoản"]] },
    { re: /^\/dang-nhap$/, nav: "", render: () => window.AuthViews.login(), mount: () => window.AuthViews.mountLogin(),
      title: () => "Đăng nhập", crumb: () => [HOME, ["Đăng nhập"]] },
    { re: /^\/dang-ky$/, nav: "", render: () => window.AuthViews.register(), mount: () => window.AuthViews.mountRegister(),
      title: () => "Đăng ký", crumb: () => [HOME, ["Đăng ký"]] },
    { re: /^\/giang-vien$/, nav: "teacher", render: () => window.TeacherViews.teacher(), mount: () => window.TeacherViews.mountTeacher(),
      crumb: () => [HOME, ["Khu vực giảng viên"]] },
    { re: /^\/quan-tri$/, nav: "admin", render: () => window.AdminViews.render(), mount: () => window.AdminViews.mount(),
      title: () => "Quản trị hệ thống", crumb: () => [HOME, ["Quản trị hệ thống"]] },
    { re: /^\/gioi-thieu$/, nav: "about", render: () => window.Views.about(),
      crumb: () => [HOME, ["Giới thiệu"]] },
  ];

  /* Breadcrumb + nút quay lại dùng chung mọi trang */
  function crumbsHTML(route, match) {
    if (!route.crumb) return "";
    const items = route.crumb(match);
    const esc = window.Views.esc;
    const trail = items.map(([label, href], i) => {
      const last = i === items.length - 1;
      const sep = i ? '<span class="crumb-sep" aria-hidden="true">›</span>' : "";
      return sep + (last || !href ? `<b>${esc(label)}</b>` : `<a href="${href}">${esc(label)}</a>`);
    }).join("");
    const links = items.slice(0, -1).filter((it) => it[1]);
    const fallback = links.length ? links[links.length - 1][1] : "#/";
    return `<div class="crumbs-bar">
      <button class="crumbs-back" id="crumbBack" data-fallback="${fallback}" aria-label="Quay lại trang trước">← Quay lại</button>
      <nav class="crumbs-trail" aria-label="Breadcrumb">${trail}</nav>
    </div>`;
  }
  function bindCrumbBack() {
    const btn = document.getElementById("crumbBack");
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (history.length > 1) history.back();
      else location.hash = btn.dataset.fallback || "#/";
    });
  }

  function currentRoute() {
    const hash = location.hash.replace(/^#/, "") || "/";
    for (const r of ROUTES) {
      const m = hash.match(r.re);
      if (m) return { route: r, match: m };
    }
    return null;
  }

  function renderPage() {
    renderUserArea();
    /* Dọn trạng thái trang cũ */
    window.Quiz.cleanup();
    if (window.Flashcards) window.Flashcards.cleanup();
    window.Illustrations3D.disposeAll();
    window.LessonModels.disposeAll();
    window.MapView.dispose();
    window.Heart3D.dispose();
    window.Body3D.dispose();
    if (window.Organs3D) window.Organs3D.dispose();
    closeNav();

    const found = currentRoute();
    if (!found) {
      app.innerHTML = `<div class="empty-state"><span class="empty-icon">🧭</span>
        Trang không tồn tại. <a href="#/">Về trang chủ</a></div>`;
      setActiveNav("");
      return;
    }
    app.innerHTML = systemBannerHTML() + crumbsHTML(found.route, found.match) + found.route.render(found.match);
    bindCrumbBack();
    if (found.route.mount) found.route.mount(found.match);
    window.Illustrations3D.mountAll(app);
    window.LessonModels.mountAll(app);
    setActiveNav(found.route.nav);
    setupReveal();
    /* chuyển trang nhẹ */
    app.classList.remove("page-enter");
    void app.offsetWidth;
    app.classList.add("page-enter");
    window.scrollTo({ top: 0 });
    const t = found.route.title ? found.route.title(found.match) : pageTitle(found.route.nav);
    const siteName = window.Store.getSystemConfig().siteName || "AnomAR";
    document.title = found.route.nav === "home"
      ? siteName + " - " + (window.Store.getSystemConfig().siteSub || "Học giải phẫu các hệ cơ quan")
      : t + " · " + siteName;
  }
  function pageTitle(navKey) {
    return {
      home: "Trang chủ", systems: "Học theo hệ cơ quan", map: "Bản đồ hệ tuần hoàn",
      heart3d: "Tim 3D", body3d: "Cơ thể người", organs3d: "Thư viện cơ quan 3D", lessons: "Bài học", flashcard: "Flashcard ôn nhanh", practice: "Luyện tập", progress: "Tiến độ học tập",
      teacher: "Khu vực giảng viên", admin: "Quản trị hệ thống", about: "Giới thiệu",
    }[navKey] || "AnomAR";
  }
  function setActiveNav(key) {
    nav.querySelectorAll("a[data-route]").forEach((a) => {
      const on = a.dataset.route === key;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    nav.querySelectorAll(".nav-group").forEach((group) => {
      group.querySelector(".nav-group-toggle").classList.toggle("active", !!group.querySelector("a.active"));
    });
  }
  function rerender() { renderPage(); }

  /* ---------- Menu mobile ---------- */
  function closeGroups() {
    nav.querySelectorAll(".nav-group-toggle").forEach((button) => {
      button.setAttribute("aria-expanded", "false");
      document.getElementById(button.getAttribute("aria-controls")).hidden = true;
    });
  }
  function closeNav() {
    closeGroups();
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Mở menu");
  }
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  });
  nav.addEventListener("click", (e) => {
    const button = e.target.closest(".nav-group-toggle");
    if (button) {
      const open = button.getAttribute("aria-expanded") !== "true";
      closeGroups();
      button.setAttribute("aria-expanded", String(open));
      document.getElementById(button.getAttribute("aria-controls")).hidden = !open;
    } else if (e.target.closest("a")) closeNav();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const expanded = nav.querySelector('.nav-group-toggle[aria-expanded="true"]');
    if (expanded) { closeGroups(); expanded.focus(); }
    else if (nav.classList.contains("open")) { closeNav(); navToggle.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-group")) closeGroups();
    if (nav.classList.contains("open") && !e.target.closest("#siteHeader")) closeNav();
  });
  window.matchMedia("(max-width: 1000px)").addEventListener("change", closeNav);

  /* ---------- Khởi động ---------- */
  async function start() {
    await window.Catalog.init();
    window.addEventListener("hashchange", renderPage);
    window.LearningStudio.syncDiagrams();
    window.AccountUI.init();
    applySystemConfig();
    renderUserArea();
    renderPage();
  }
  start().catch(err => {
    document.getElementById("app").textContent = "Không tải được học liệu. Vui lòng tải lại trang.";
    console.error(err);
  });

  return { toast, rerender, onAuthChange, applySystemConfig };
})();
