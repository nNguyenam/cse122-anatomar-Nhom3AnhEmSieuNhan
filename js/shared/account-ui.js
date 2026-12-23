/* Giao diện tài khoản, tùy chọn hiển thị và thông báo học tập. */
window.AccountUI = (function () {
  "use strict";
  const prefPrefix = "anatomar_display_preferences_";
  function prefKey() {
    const id=window.Store.currentUser()?.id;
    return id ? prefPrefix + id : null;
  }
  const defaults = { mode: "dark", color: "rose", font: "vietnam" };
  const choices = {
    mode: ["dark", "light"],
    color: ["rose", "blue", "violet", "teal"],
    font: ["vietnam", "system", "serif"]
  };
  const labels = { dark:"Tối", light:"Sáng", rose:"Hồng đỏ", blue:"Xanh dương", violet:"Tím", teal:"Xanh ngọc",
    vietnam:"Be Vietnam Pro", system:"Mặc định thiết bị", serif:"Có chân" };
  const esc = s => window.Views.esc(String(s == null ? "" : s));
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (_) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* Bộ nhớ trình duyệt có thể bị tắt. */ }
  }
  function preferences() {
    const key=prefKey();
    if (!key) return Object.assign({}, defaults);
    const saved = read(key, {});
    return Object.fromEntries(Object.keys(defaults).map(k=>[k, choices[k].includes(saved[k]) ? saved[k] : defaults[k]]));
  }
  function apply(p) {
    const root = document.documentElement;
    root.dataset.mode = p.mode; root.dataset.accent = p.color; root.dataset.font = p.font;
  }
  function init() { apply(preferences()); }
  function notices() {
    const user = window.Store.currentUser();
    if (!user) return [];
    const cfg = window.Store.getSystemConfig();
    const items = [];
    if (cfg.bannerEnabled && cfg.bannerText) items.push({ id:"announcement:" + cfg.bannerText, title:"Thông báo hệ thống", text:cfg.bannerText });
    const history = window.Store.getProgress().quizHistory || [];
    history.slice().reverse().slice(0, 20).forEach(r=>{
      const percent = r.total ? Math.round(r.correct / r.total * 100) : 0;
      items.push({id:"quiz:" + r.at + ":" + r.setId, title:"Kết quả trắc nghiệm",
        text:(r.setTitle || "Bài luyện tập") + " · " + percent + "%", href:"#/tien-do"});
    });
    return items;
  }
  function readKey() { return "anatomar_notice_read_" + (window.Store.currentUser()?.id || "guest"); }
  function saveStudyLevel(email, level) {
    write("anatomar_study_level_" + String(email).trim().toLowerCase(), level);
  }
  function unreadCount() {
    const seen = read(readKey(), []);
    return notices().filter(n=>!seen.includes(n.id)).length;
  }
  function menu(user, initials, role) {
    const count = unreadCount();
    return `<details class="account-menu">
      <summary class="user-chip" aria-label="Mở menu tài khoản">
        <span class="user-avatar ${user.role === "admin" ? "avatar-admin" : ""}">${esc(initials)}</span>
        <span class="user-meta"><span class="user-name">${esc(user.name)}</span><span class="role-tag">${esc(role)}</span></span>
        <span aria-hidden="true">▾</span>${count ? `<span class="account-count">${count}</span>` : ""}
      </summary>
      <div class="account-dropdown">
        <a href="#/tai-khoan/thong-tin">Thông tin tài khoản</a>
        <a href="#/tai-khoan/cai-dat">Cài đặt</a>
        <a href="#/tai-khoan/thong-bao">Thông báo ${count ? `<span class="account-count">${count}</span>` : ""}</a>
        <button type="button" id="btnLogout" class="account-logout">Đăng xuất</button>
      </div>
    </details>`;
  }
  function render(section) {
    const user = window.Store.currentUser();
    if (!user) return '<div class="card"><p>Vui lòng đăng nhập để xem tài khoản.</p><a class="btn btn-primary" href="#/dang-nhap">Đăng nhập</a></div>';
    const pages = [["thong-tin","Thông tin tài khoản"],["cai-dat","Cài đặt"],["thong-bao","Thông báo"]];
    let content = "";
    if (section === "thong-tin") {
      const roles = {student:"Sinh viên", teacher:"Giảng viên", admin:"Quản trị viên"};
      const fields = [["Họ và tên",user.name],["Email",user.email],["Vai trò",roles[user.role] || user.role],
        ["Trường đại học",user.university],["Lớp / Bộ môn",user.className],["Mã sinh viên / giảng viên",user.code],
        ["Chuyên ngành",user.major],["Khóa / Đối tượng",user.studyYear],
        ["Trình độ ban đầu",user.studyLevel || user.level || read("anatomar_study_level_" + String(user.email).toLowerCase(), "")]];
      content = `<h2>Thông tin tài khoản</h2><dl class="account-fields">${fields.map(([k,v])=>
        `<div><dt>${esc(k)}</dt><dd>${esc(v || "Chưa lưu")}</dd></div>`).join("")}</dl>
        <div class="account-password"><button class="btn btn-ghost" type="button" disabled>Đổi mật khẩu</button>
        <span class="small muted">Chưa khả dụng trong bản lưu cục bộ.</span></div>`;
    } else if (section === "cai-dat") {
      const p = preferences();
      content = `<h2>Cài đặt giao diện</h2><p class="muted">Tùy chọn được lưu trên trình duyệt này.</p>
        <div class="account-settings">${[["mode","Giao diện"],["color","Màu giao diện"],["font","Phông chữ"]].map(([k,label])=>
          `<label>${label}<select data-pref="${k}">${choices[k].map(v=>`<option value="${v}" ${p[k]===v ? "selected" : ""}>${labels[v]}</option>`).join("")}</select></label>`).join("")}</div>
        <button type="button" class="btn btn-ghost mt-1" id="resetDisplay">Khôi phục mặc định</button>`;
    } else {
      const items = notices(), seen = read(readKey(), []);
      content = `<div class="flex-between"><h2>Thông báo</h2>${items.length ? '<button class="btn btn-ghost btn-sm" id="readAllNotices">Đánh dấu đã đọc</button>' : ""}</div>
        ${items.length ? `<ul class="account-notices">${items.map(n=>`<li><b>${esc(n.title)}</b>
          ${seen.includes(n.id) ? "" : '<span class="account-new">Mới</span>'}<p>${esc(n.text)}</p>
          ${n.href ? `<a href="${n.href}">Xem tiến độ →</a>` : ""}</li>`).join("")}</ul>` :
          '<p class="muted">Chưa có thông báo.</p>'}`;
    }
    return `<div class="page-head"><span class="page-kicker">Tài khoản</span><h1 class="page-title">Tài khoản của bạn</h1></div>
      <div class="account-layout"><nav class="account-tabs" aria-label="Tài khoản">${pages.map(([id,label])=>
        `<a href="#/tai-khoan/${id}" ${id===section ? 'aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
        <section class="card">${content}</section></div>`;
  }
  function mount() {
    document.querySelectorAll("[data-pref]").forEach(el=>el.addEventListener("change", ()=>{
      const p = preferences(), key = el.dataset.pref;
      if (!choices[key]?.includes(el.value)) return;
      const accountKey=prefKey();
      if (!accountKey) return;
      p[key] = el.value; write(accountKey,p); apply(p);
    }));
    document.getElementById("resetDisplay")?.addEventListener("click", ()=>{
      const key=prefKey();
      if (key) write(key,defaults);
      apply(defaults); window.App.rerender();
    });
    document.getElementById("readAllNotices")?.addEventListener("click", ()=>{
      write(readKey(), notices().map(n=>n.id)); window.App.onAuthChange(); window.App.rerender();
    });
  }
  function bindMenu() {
    const menu = document.querySelector(".account-menu");
    if (!menu) return;
    menu.querySelectorAll("a").forEach(a=>a.addEventListener("click", ()=>{ menu.open=false; }));
  }
  document.addEventListener("click", e=>{
    const menu=document.querySelector(".account-menu");
    if (menu && !menu.contains(e.target)) menu.open=false;
  });
  document.addEventListener("keydown", e=>{
    const menu=document.querySelector(".account-menu");
    if (e.key==="Escape" && menu?.open) { menu.open=false; menu.querySelector("summary").focus(); }
  });
  window.addEventListener("storage", e=>{
    if (e.key===null || e.key==="anatomar_session" || e.key==="anatomar_users") {
      init();
      window.App?.onAuthChange();
      window.App?.rerender();
    } else if (e.key===prefKey()) {
      init();
      if (location.hash==="#/tai-khoan/cai-dat") window.App?.rerender();
    }
  });
  return {init, menu, bindMenu, render, mount, saveStudyLevel};
})();
