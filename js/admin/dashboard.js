/* ============================================================
 * AnatomAR — ADMIN: Khu vực Quản trị viên
 * ------------------------------------------------------------
 * 4 phân hệ quản trị:
 *   1. Quản lý tài khoản (tìm kiếm, lọc, thêm, sửa, khóa/mở, xóa)
 *   2. Quản lý hệ cơ quan (thêm, sửa, đổi trạng thái, ẩn/hiện)
 *   3. Quản lý thư viện mô hình 3D (chỉnh thông số, ẩn/hiện, thêm mới)
 *   4. Cấu hình hệ thống (thương hiệu, thông báo, quyền đăng ký, 3D/Quiz)
 * ============================================================ */

window.AdminViews = (function () {
  const esc = (s) => window.Views.esc(s == null ? "" : s);

  let activeTab = "accounts";
  let accFilter = { search: "", role: "all", status: "all" };

  function roleBadge(role) {
    if (role === "admin") return '<span class="chip chip-purple">🛡️ Quản trị viên</span>';
    if (role === "teacher") return '<span class="chip chip-amber">🧑‍🏫 Giảng viên</span>';
    return '<span class="chip chip-blue">🎓 Sinh viên</span>';
  }

  function statusBadge(status) {
    return status === "locked"
      ? '<span class="status-pill status-locked">Đã khóa</span>'
      : '<span class="status-pill status-active">Hoạt động</span>';
  }

  function sysStatusBadge(status) {
    if (status === "open") return '<span class="status-pill status-active">Đang mở</span>';
    if (status === "hidden") return '<span class="status-pill status-locked">Đang ẩn</span>';
    return '<span class="status-pill status-soon">Sắp ra mắt</span>';
  }

  /* ---------- Modal dùng chung ---------- */
  function openModal(html) {
    closeModal();
    const scrim = document.createElement("div");
    scrim.className = "modal-scrim";
    scrim.id = "adminModalScrim";
    scrim.innerHTML = `<div class="card modal-box" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(scrim);
    scrim.addEventListener("click", (e) => { if (e.target === scrim) closeModal(); });
    document.addEventListener("keydown", escClose);
    const first = scrim.querySelector("input, select, textarea, button");
    if (first) first.focus();
  }
  function escClose(e) { if (e.key === "Escape") closeModal(); }
  function closeModal() {
    const el = document.getElementById("adminModalScrim");
    if (el) el.remove();
    document.removeEventListener("keydown", escClose);
  }

  /* ================= TRANG CHÍNH QUẢN TRỊ ================= */
  function render() {
    const user = window.Store.currentUser();
    if (!user || user.role !== "admin") {
      return `
      <div class="auth-wrap"><div class="card auth-card reveal visible">
        <h1>Khu vực Quản trị viên 🛡️</h1>
        <p class="auth-sub">Trang này chỉ dành cho tài khoản có vai trò <b>Quản trị viên</b>.
        ${user ? `Tài khoản hiện tại đang ở vai trò ${user.role === "teacher" ? "Giảng viên" : "Sinh viên"}.` : "Bạn chưa đăng nhập."}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <a class="btn btn-primary" href="#/dang-nhap">Đăng nhập Quản trị viên</a>
          <a class="btn btn-ghost" href="#/">Về trang chủ</a>
        </div>
      </div></div>`;
    }

    const users = window.Store.allUsers();
    const systems = window.Store.getOrganSystems();
    const models = window.Store.getModelsLibrary();
    const openSystems = systems.filter((s) => s.status === "open").length;
    const visibleModels = models.filter((m) => m.visible !== false).length;
    const lockedUsers = users.filter((u) => u.status === "locked").length;

    return `
    <div class="page-head reveal visible">
      <span class="page-kicker">🛡️ Trung tâm Quản trị hệ thống</span>
      <h1 class="page-title">Bảng điều khiển Quản trị viên</h1>
      <p class="page-desc">Xin chào <b>${esc(user.name)}</b>${user.code ? ` (<code>${esc(user.code)}</code>)` : ""}.
      Quản lý tài khoản, cấu hình cơ quan và theo dõi hoạt động của hệ thống web.</p>
    </div>

    <div class="stat-cards reveal visible">
      <div class="card stat-card">
        <span class="sc-value">${users.length}</span>
        <span class="sc-label">tài khoản (${users.filter((u) => u.role === "student").length} SV · ${users.filter((u) => u.role === "teacher").length} GV · ${users.filter((u) => u.role === "admin").length} QTV${lockedUsers ? ` · ${lockedUsers} khóa` : ""})</span>
      </div>
      <div class="card stat-card">
        <span class="sc-value">${openSystems}/${systems.length}</span>
        <span class="sc-label">hệ cơ quan đang mở học liệu</span>
      </div>
      <div class="card stat-card">
        <span class="sc-value">${visibleModels}/${models.length}</span>
        <span class="sc-label">mô hình 3D đang hiển thị</span>
      </div>
      <div class="card stat-card">
        <span class="sc-value">${window.Store.getAllLessons().length}</span>
        <span class="sc-label">bài học &amp; ${window.DATA_QUESTIONS.sets.reduce((n, s) => n + s.questions.length, 0) + window.Store.getCustomQuestions().length} câu hỏi</span>
      </div>
    </div>

    <div class="teacher-tabs admin-tabs" role="tablist" aria-label="Phân hệ quản trị">
      <button class="btn btn-ghost btn-sm ${activeTab === "accounts" ? "active" : ""}" data-atab="accounts" role="tab" aria-selected="${activeTab === "accounts"}">👥 Quản lý tài khoản (${users.length})</button>
      <button class="btn btn-ghost btn-sm ${activeTab === "systems" ? "active" : ""}" data-atab="systems" role="tab" aria-selected="${activeTab === "systems"}">🫀 Hệ cơ quan (${systems.length})</button>
      <button class="btn btn-ghost btn-sm ${activeTab === "settings" ? "active" : ""}" data-atab="settings" role="tab" aria-selected="${activeTab === "settings"}">⚙️ Bảng điều khiển hệ thống</button>
      <button class="btn btn-ghost btn-sm ${activeTab === "suggestions" ? "active" : ""}" data-atab="suggestions" role="tab" aria-selected="${activeTab === "suggestions"}">Đề xuất từ khách</button>
      <button class="btn btn-ghost btn-sm ${activeTab === "catalog" ? "active" : ""}" data-atab="catalog" role="tab" aria-selected="${activeTab === "catalog"}">Biên soạn dữ liệu</button>
    </div>

    <div id="adminBody">
      ${activeTab === "accounts" ? renderAccountsTab(users)
        : activeTab === "systems" ? renderSystemsTab(systems) + (window.LearningStudio?.organs() || "")
        : activeTab === "suggestions" ? window.Suggestions.inbox()
        : activeTab === "catalog" ? window.Catalog.editor()
        : activeTab === "models" ? renderModelsTab(models)
        : renderSettingsTab()}
    </div>`;
  }

  /* ================= TAB 1: QUẢN LÝ TÀI KHOẢN ================= */
  function renderAccountsTab(users) {
    const q = accFilter.search.trim().toLowerCase();
    const filtered = users.filter((u) => {
      if (accFilter.role !== "all" && u.role !== accFilter.role) return false;
      const st = u.status === "locked" ? "locked" : "active";
      if (accFilter.status !== "all" && st !== accFilter.status) return false;
      if (!q) return true;
      return [u.name, u.email, u.code, u.university, u.className]
        .some((v) => String(v || "").toLowerCase().includes(q));
    });
    const cur = window.Store.currentUser();

    return `
    <div class="card">
      <div class="flex-between" style="margin-bottom:14px;gap:12px;">
        <div>
          <h3 style="font-size:1.05rem;margin:0;">Danh sách tài khoản hệ thống</h3>
          <span class="small muted">Quản lý Sinh viên, Giảng viên và Quản trị viên (hỗ trợ đăng nhập Gmail hoặc MSV/MGV).</span>
        </div>
        <button class="btn btn-primary btn-sm" id="btnAddUser">＋ Thêm tài khoản</button>
      </div>
      <div class="filter-bar">
        <div class="form-field">
          <label for="accSearch">Tìm kiếm</label>
          <input type="search" id="accSearch" placeholder="Tên, Gmail, MSV/MGV, trường, lớp…" value="${esc(accFilter.search)}" />
        </div>
        <div class="form-field" style="max-width:200px;">
          <label for="accRoleFilter">Vai trò</label>
          <select id="accRoleFilter">
            <option value="all" ${accFilter.role === "all" ? "selected" : ""}>Tất cả vai trò</option>
            <option value="student" ${accFilter.role === "student" ? "selected" : ""}>Sinh viên</option>
            <option value="teacher" ${accFilter.role === "teacher" ? "selected" : ""}>Giảng viên</option>
            <option value="admin" ${accFilter.role === "admin" ? "selected" : ""}>Quản trị viên</option>
          </select>
        </div>
        <div class="form-field" style="max-width:180px;">
          <label for="accStatusFilter">Trạng thái</label>
          <select id="accStatusFilter">
            <option value="all" ${accFilter.status === "all" ? "selected" : ""}>Mọi trạng thái</option>
            <option value="active" ${accFilter.status === "active" ? "selected" : ""}>Hoạt động</option>
            <option value="locked" ${accFilter.status === "locked" ? "selected" : ""}>Đã khóa</option>
          </select>
        </div>
      </div>

      ${filtered.length ? `
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>Họ tên &amp; Mã</th>
              <th>Gmail</th>
              <th>Trường &amp; Lớp</th>
              <th>Vai trò</th>
              <th>Trạng thái</th>
              <th style="width:210px;">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map((u) => {
              const isSelf = cur && cur.id === u.id;
              const locked = u.status === "locked";
              return `
              <tr>
                <td>
                  <b>${esc(u.name)}</b> ${isSelf ? '<span class="chip chip-green" style="padding:1px 7px;font-size:0.68rem;">Bạn</span>' : ""}
                  <br><span class="small muted">Mã: <code>${esc(u.code || "Chưa có")}</code></span>
                </td>
                <td class="muted">${esc(u.email)}</td>
                <td>
                  <span>${esc(u.university || "—")}</span>
                  ${u.className ? `<br><span class="small muted">Lớp: ${esc(u.className)}</span>` : ""}
                </td>
                <td>${roleBadge(u.role)}</td>
                <td>${statusBadge(u.status)}</td>
                <td>
                  <div class="row-actions">
                    <button class="btn btn-ghost btn-sm" data-edit-user="${esc(u.id)}">Sửa</button>
                    <button class="btn btn-ghost btn-sm" data-toggle-user="${esc(u.id)}" ${isSelf ? "disabled" : ""}>${locked ? "Mở khóa" : "Khóa"}</button>
                    <button class="btn btn-danger-ghost btn-sm" data-del-user="${esc(u.id)}" ${isSelf ? "disabled" : ""}>Xóa</button>
                  </div>
                </td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
      <p class="small muted mt-1 mb-0">Hiển thị ${filtered.length}/${users.length} tài khoản.</p>`
      : `<div class="empty-state"><span class="empty-icon">🔍</span>Không tìm thấy tài khoản phù hợp bộ lọc.</div>`}
    </div>`;
  }

  /* ================= TAB 2: QUẢN LÝ HỆ CƠ QUAN ================= */
  function renderSystemsTab(systems) {
    return `
    <div class="card">
      <div class="flex-between" style="margin-bottom:14px;gap:12px;flex-wrap:wrap;">
        <div>
          <h3 style="font-size:1.05rem;margin:0;">Danh mục Hệ cơ quan</h3>
          <span class="small muted">Thay đổi tại đây sẽ cập nhật trực tiếp lên trang <a href="#/he-co-quan">Hệ cơ quan ↗</a>.</span>
        </div>
        <div class="row-actions">
          <button class="btn btn-ghost btn-sm" id="btnResetSystems">↺ Khôi phục mặc định</button>
          <button class="btn btn-primary btn-sm" id="btnAddSystem">＋ Thêm hệ cơ quan</button>
        </div>
      </div>

      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>Hệ cơ quan</th>
              <th>Biểu tượng &amp; Màu</th>
              <th>Trạng thái</th>
              <th>Mô tả hiển thị</th>
              <th>Liên kết</th>
              <th style="width:220px;">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            ${systems.map((s) => `
              <tr>
                <td>
                  <b>${esc(s.name)}</b>
                  <br><span class="small muted">${esc(s.english || s.id)}</span>
                </td>
                <td>
                  <span class="sys-preview-dot">
                    <span class="color-dot" style="background:${esc(s.color)};box-shadow:0 0 8px ${esc(s.color)};"></span>
                    <span class="small muted">${esc(s.icon)}</span>
                  </span>
                </td>
                <td>${sysStatusBadge(s.status)}</td>
                <td class="small muted" style="max-width:340px;">${esc(s.desc)}</td>
                <td><code class="small">${esc(s.lessonRoute || "#/co-quan-3d")}</code></td>
                <td>
                  <div class="row-actions">
                    <button class="btn btn-ghost btn-sm" data-edit-sys="${esc(s.id)}">Sửa</button>
                    <button class="btn btn-ghost btn-sm" data-cycle-sys="${esc(s.id)}" title="Đổi nhanh trạng thái">Đổi trạng thái</button>
                    ${s.builtin ? "" : `<button class="btn btn-danger-ghost btn-sm" data-del-sys="${esc(s.id)}">Xóa</button>`}
                  </div>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>`;
  }

  /* ================= TAB 3: QUẢN LÝ THƯ VIỆN MÔ HÌNH 3D ================= */
  function renderModelsTab(models) {
    return `
    <div class="card">
      <div class="flex-between" style="margin-bottom:14px;gap:12px;flex-wrap:wrap;">
        <div>
          <h3 style="font-size:1.05rem;margin:0;">Thư viện mô hình 3D (.glb)</h3>
          <span class="small muted">Điều chỉnh thông số hiển thị, mô tả và bật/tắt mô hình trên <a href="#/co-quan-3d">Thư viện cơ quan 3D ↗</a>.</span>
        </div>
        <div class="row-actions">
          <button class="btn btn-ghost btn-sm" id="btnResetModels">↺ Khôi phục mặc định</button>
          <button class="btn btn-primary btn-sm" id="btnAddModel">＋ Thêm mô hình 3D</button>
        </div>
      </div>

      <div class="notice notice-info" style="margin-bottom:16px;">
        <span class="notice-icon">📦</span>
        <span class="small">Các tệp <code>.glb</code> sẵn có trong thư mục <code>assets/models/</code>: <code>heart.glb</code>, <code>lungs.glb</code>, <code>brain.glb</code>, <code>liver.glb</code>, <code>kidney.glb</code>, <code>stomach.glb</code>, <code>cardiovascular.glb</code>, <code>arthrology.glb</code>, <code>myology.glb</code>.</span>
      </div>

      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>Mô hình</th>
              <th>Tệp nguồn &amp; Dung lượng</th>
              <th>Thông số dựng</th>
              <th>Bài học liên kết</th>
              <th>Hiển thị</th>
              <th style="width:205px;">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            ${models.map((m) => `
              <tr>
                <td>
                  <b>${esc(m.icon)} ${esc(m.name)}</b>
                  <br><span class="small muted">${esc((m.desc || "").slice(0, 72))}${(m.desc || "").length > 72 ? "…" : ""}</span>
                </td>
                <td>
                  <code>${esc(m.file)}</code>
                  <br><span class="small muted">${esc(m.size)} ${m.heavy ? '· <span style="color:var(--amber)">Mô hình nặng</span>' : ""}</span>
                </td>
                <td class="small muted">
                  Cao: <b>${m.height}</b><br>Nhám: <b>${m.roughness}</b>
                </td>
                <td>${m.lesson ? `<span class="chip">${esc(m.lesson)}</span>` : '<span class="muted small">—</span>'}</td>
                <td>${m.visible !== false ? '<span class="status-pill status-active">Đang hiện</span>' : '<span class="status-pill status-locked">Đang ẩn</span>'}</td>
                <td>
                  <div class="row-actions">
                    <button class="btn btn-ghost btn-sm" data-edit-model="${esc(m.key)}">Chỉnh sửa</button>
                    <button class="btn btn-ghost btn-sm" data-toggle-model="${esc(m.key)}">${m.visible !== false ? "Ẩn" : "Hiện"}</button>
                    ${m.builtin ? "" : `<button class="btn btn-danger-ghost btn-sm" data-del-model="${esc(m.key)}">Xóa</button>`}
                  </div>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>`;
  }

  /* ================= TAB 4: CẤU HÌNH HỆ THỐNG ================= */
  function renderSettingsTab() {
    const cfg = window.Store.getSystemConfig();
    return `
    <form id="systemSettingsForm">
      <div class="grid grid-2">
        <div class="card">
          <h3 style="font-size:1.05rem;">Thông tin &amp; Thông báo toàn trang</h3>
          <div class="form-field">
            <label for="cfgSiteName">Tên thương hiệu trên Header</label>
            <input type="text" id="cfgSiteName" value="${esc(cfg.siteName)}" required />
          </div>
          <div class="form-field">
            <label for="cfgSiteSub">Khẩu hiệu phụ</label>
            <input type="text" id="cfgSiteSub" value="${esc(cfg.siteSub)}" />
          </div>
          <div class="form-field">
            <label class="switch-row">
              <input type="checkbox" id="cfgBannerEnabled" ${cfg.bannerEnabled ? "checked" : ""} />
              <span>Hiển thị thanh thông báo hệ thống ở đầu trang</span>
            </label>
          </div>
          <div class="form-grid-2">
            <div class="form-field">
              <label for="cfgBannerType">Kiểu thông báo</label>
              <select id="cfgBannerType">
                <option value="info" ${cfg.bannerType === "info" ? "selected" : ""}>Thông tin (Xanh)</option>
                <option value="warn" ${cfg.bannerType === "warn" ? "selected" : ""}>Cảnh báo / Bảo trì (Vàng)</option>
              </select>
            </div>
            <div class="form-field">
              <label for="cfgDefaultQuizCount">Số câu mặc định bài tổng hợp</label>
              <select id="cfgDefaultQuizCount">
                <option value="10" ${Number(cfg.defaultQuizCount) === 10 ? "selected" : ""}>10 câu</option>
                <option value="15" ${Number(cfg.defaultQuizCount) === 15 ? "selected" : ""}>15 câu</option>
                <option value="20" ${Number(cfg.defaultQuizCount) === 20 ? "selected" : ""}>20 câu</option>
              </select>
            </div>
          </div>
          <div class="form-field mb-0">
            <label for="cfgBannerText">Nội dung thông báo toàn trang</label>
            <textarea id="cfgBannerText" rows="2" placeholder="vd: Hệ thống đang bảo trì nâng cấp mô hình 3D vào 22h hôm nay…">${esc(cfg.bannerText)}</textarea>
          </div>
        </div>

        <div class="card">
          <h3 style="font-size:1.05rem;">Chính sách truy cập &amp; Hiển thị 3D</h3>
          <div class="settings-toggles">
            <label class="switch-row">
              <input type="checkbox" id="cfgAllowReg" ${cfg.allowRegistration ? "checked" : ""} />
              <span><b>Cho phép đăng ký mới</b><br><small class="muted">Nếu tắt, trang Đăng ký sẽ tạm khóa với người dùng mới.</small></span>
            </label>
            <label class="switch-row">
              <input type="checkbox" id="cfgAllowAdminReg" ${cfg.allowAdminRegistration !== false ? "checked" : ""} />
              <span><b>Cho phép chọn vai trò Quản trị viên khi đăng ký</b><br><small class="muted">Tắt tùy chọn này nếu chỉ muốn Quản trị viên cấp quyền thủ công.</small></span>
            </label>
            <label class="switch-row">
              <input type="checkbox" id="cfgAllowGuestQuiz" ${cfg.allowGuestQuiz !== false ? "checked" : ""} />
              <span><b>Cho phép khách chưa đăng nhập làm trắc nghiệm</b><br><small class="muted">Nếu tắt, người dùng cần đăng nhập trước khi bắt đầu bài kiểm tra.</small></span>
            </label>
            
            <label class="switch-row">
              <input type="checkbox" id="cfgAutoRotate3D" ${cfg.autoRotate3D !== false ? "checked" : ""} />
              <span><b>Tự động xoay mô hình trong Thư viện 3D</b><br><small class="muted">Áp dụng làm trạng thái mặc định khi mở Thư viện cơ quan 3D.</small></span>
            </label>
          </div>
        </div>
      </div>

      <div class="card mt-2">
        <div class="flex-between" style="gap:12px;flex-wrap:wrap;">
          <div>
            <h3 style="font-size:1rem;margin:0;">Lưu cấu hình &amp; Sao lưu dữ liệu</h3>
            <span class="small muted">Áp dụng ngay trên trình duyệt (localStorage).</span>
          </div>
          <div class="row-actions">
            <button type="button" class="btn btn-ghost btn-sm" id="btnExportData">⬇ Xuất JSON dữ liệu</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btnResetCfg">↺ Khôi phục cấu hình</button>
            <button type="submit" class="btn btn-primary btn-sm">💾 Lưu cấu hình hệ thống</button>
          </div>
        </div>
      </div>
    </form>`;
  }

  /* ================= MODALS ================= */
  function openUserModal(existing) {
    const isEdit = Boolean(existing);
    const u = existing || { name: "", email: "", code: "", university: "", className: "", major: "Y đa khoa", role: "student", status: "active" };
    openModal(`
      <h2>${isEdit ? "Chỉnh sửa tài khoản" : "Thêm tài khoản mới"}</h2>
      <form id="adminUserForm" novalidate>
        <div class="form-grid-2">
          <div class="form-field">
            <label for="auName">Họ và tên *</label>
            <input type="text" id="auName" value="${esc(u.name)}" required />
          </div>
          <div class="form-field">
            <label for="auEmail">Email (Gmail) *</label>
            <input type="email" id="auEmail" value="${esc(u.email)}" placeholder="anatomar@gmail.com" required />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-field">
            <label for="auCode">MSV / MGV *</label>
            <input type="text" id="auCode" value="${esc(u.code)}" required />
          </div>
          <div class="form-field">
            <label for="auRole">Vai trò</label>
            <select id="auRole">
              <option value="student" ${u.role === "student" ? "selected" : ""}>Sinh viên</option>
              <option value="teacher" ${u.role === "teacher" ? "selected" : ""}>Giảng viên</option>
              <option value="admin" ${u.role === "admin" ? "selected" : ""}>Quản trị viên</option>
            </select>
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-field">
            <label for="auUni">Trường đại học</label>
            <input type="text" id="auUni" value="${esc(u.university)}" placeholder="VD: Đại Học Thủy Lợi" />
          </div>
          <div class="form-field">
            <label for="auClass">Lớp / Đơn vị</label>
            <input type="text" id="auClass" value="${esc(u.className)}" placeholder="VD: 67ANM1" />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-field">
            <label for="auPass">${isEdit ? "Mật khẩu mới (để trống nếu giữ nguyên)" : "Mật khẩu *"}</label>
            <input type="password" id="auPass" placeholder="${isEdit ? "••••••" : "Tối thiểu 6 ký tự"}" ${isEdit ? "" : "required"} />
          </div>
          <div class="form-field">
            <label for="auStatus">Trạng thái</label>
            <select id="auStatus">
              <option value="active" ${u.status !== "locked" ? "selected" : ""}>Hoạt động</option>
              <option value="locked" ${u.status === "locked" ? "selected" : ""}>Đã khóa</option>
            </select>
          </div>
        </div>
        <p class="form-error" id="auErr"></p>
        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" id="auCancel">Hủy</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "Lưu thay đổi" : "Tạo tài khoản"}</button>
        </div>
      </form>
    `);
    document.getElementById("auCancel").addEventListener("click", closeModal);
    document.getElementById("adminUserForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("auName").value.trim();
      const email = document.getElementById("auEmail").value.trim();
      const code = document.getElementById("auCode").value.trim();
      const role = document.getElementById("auRole").value;
      const university = document.getElementById("auUni").value.trim();
      const className = document.getElementById("auClass").value.trim();
      const password = document.getElementById("auPass").value;
      const status = document.getElementById("auStatus").value;
      const err = document.getElementById("auErr");

      if (name.length < 2) return (err.textContent = "Họ tên cần tối thiểu 2 ký tự.");
      if (!/^[^\s@]+@gmail\.com$/i.test(email)) return (err.textContent = "Email cần đúng định dạng Gmail (vd: anatomar@gmail.com).");
      if (code.length < 3 || /\s/.test(code)) return (err.textContent = "MSV / MGV cần tối thiểu 3 ký tự, không dấu cách.");
      if (!isEdit && password.length < 6) return (err.textContent = "Mật khẩu cần tối thiểu 6 ký tự.");
      if (isEdit && password && password.length < 6) return (err.textContent = "Mật khẩu mới cần tối thiểu 6 ký tự.");

      const res = isEdit
        ? window.Store.updateUser(u.id, { name, email, code, role, university, className, status, password: password || undefined })
        : window.Store.createUser({ name, email, code, role, university, className, status, password });

      if (!res.ok) return (err.textContent = res.message);
      closeModal();
      window.App.toast(isEdit ? "Đã cập nhật tài khoản." : "Đã thêm tài khoản mới.");
      window.App.onAuthChange();
      window.App.rerender();
    });
  }

  function openSystemModal(existing) {
    const isEdit = Boolean(existing);
    const s = existing || { id: "", name: "", english: "", icon: "heart", color: "#38bdf8", status: "open", desc: "", lessonRoute: "#/co-quan-3d", builtin: false };
    openModal(`
      <h2>${isEdit ? "Chỉnh sửa hệ cơ quan" : "Thêm hệ cơ quan mới"}</h2>
      <form id="adminSysForm" novalidate>
        <div class="form-grid-2">
          <div class="form-field">
            <label for="asName">Tên hệ cơ quan *</label>
            <input type="text" id="asName" value="${esc(s.name)}" placeholder="vd: Hệ bài tiết" required />
          </div>
          <div class="form-field">
            <label for="asEng">Tên tiếng Anh</label>
            <input type="text" id="asEng" value="${esc(s.english)}" placeholder="vd: Urinary System" />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-field">
            <label for="asIcon">Biểu tượng</label>
            <select id="asIcon">
              <option value="heart" ${s.icon === "heart" ? "selected" : ""}>Tim (heart)</option>
              <option value="lungs" ${s.icon === "lungs" ? "selected" : ""}>Phổi (lungs)</option>
              <option value="muscle" ${s.icon === "muscle" ? "selected" : ""}>Hệ cơ (muscle)</option>
              <option value="bone" ${s.icon === "bone" ? "selected" : ""}>Hệ xương (bone)</option>
              <option value="digestive" ${s.icon === "digestive" ? "selected" : ""}>Tiêu hóa (digestive)</option>
              <option value="brain" ${s.icon === "brain" ? "selected" : ""}>Não bộ (brain)</option>
              <option value="kidney" ${s.icon === "kidney" ? "selected" : ""}>Thận (kidney)</option>
              <option value="overview" ${s.icon === "overview" ? "selected" : ""}>Tổng quan (overview)</option>
              <option value="spark" ${s.icon === "spark" ? "selected" : ""}>Thần kinh / Điện (spark)</option>
              <option value="body" ${s.icon === "body" ? "selected" : ""}>Cơ thể (body)</option>
            </select>
          </div>
          <div class="form-field">
            <label for="asColor">Màu nhận diện</label>
            <input type="color" id="asColor" value="${esc(s.color || "#38bdf8")}" style="height:44px;padding:4px;" />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-field">
            <label for="asStatus">Trạng thái</label>
            <select id="asStatus">
              <option value="open" ${s.status === "open" ? "selected" : ""}>Đang mở học liệu</option>
              <option value="soon" ${s.status === "soon" ? "selected" : ""}>Sắp ra mắt</option>
              <option value="hidden" ${s.status === "hidden" ? "selected" : ""}>Đang ẩn</option>
            </select>
          </div>
          <div class="form-field">
            <label for="asRoute">Đường dẫn liên kết</label>
            <input type="text" id="asRoute" value="${esc(s.lessonRoute || "#/co-quan-3d")}" placeholder="#/co-quan-3d" />
          </div>
        </div>
        <div class="form-field">
          <label for="asDesc">Mô tả ngắn *</label>
          <textarea id="asDesc" rows="3" required>${esc(s.desc)}</textarea>
        </div>
        <p class="form-error" id="asErr"></p>
        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" id="asCancel">Hủy</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "Lưu hệ cơ quan" : "Thêm hệ cơ quan"}</button>
        </div>
      </form>
    `);
    document.getElementById("asCancel").addEventListener("click", closeModal);
    document.getElementById("adminSysForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("asName").value.trim();
      const english = document.getElementById("asEng").value.trim();
      const icon = document.getElementById("asIcon").value;
      const color = document.getElementById("asColor").value;
      const status = document.getElementById("asStatus").value;
      const lessonRoute = document.getElementById("asRoute").value.trim() || "#/co-quan-3d";
      const desc = document.getElementById("asDesc").value.trim();
      const err = document.getElementById("asErr");

      if (name.length < 3) return (err.textContent = "Tên hệ cơ quan cần tối thiểu 3 ký tự.");
      if (desc.length < 10) return (err.textContent = "Mô tả cần tối thiểu 10 ký tự.");

      window.Store.saveOrganSystem(Object.assign({}, s, { name, english, icon, color, status, lessonRoute, desc }));
      closeModal();
      window.App.toast("Đã lưu thông tin hệ cơ quan.");
      window.App.rerender();
    });
  }

  function openModelModal(existing) {
    const isEdit = Boolean(existing);
    const m = existing || {
      key: "", icon: "🦴", name: "", file: "arthrology.glb", url: "assets/models/arthrology.glb",
      lesson: "tong-quan", size: "48 MB", height: 4.0, centerY: 0, roughness: 0.6,
      heavy: false, visible: true, builtin: false, desc: "", facts: [],
    };
    const lessons = window.Store.getAllLessons();
    openModal(`
      <h2>${isEdit ? `Chỉnh sửa mô hình — ${esc(m.name)}` : "Thêm mô hình 3D mới"}</h2>
      <form id="adminModelForm" novalidate>
        <div class="form-grid-2">
          <div class="form-field">
            <label for="amKey">Mã định danh (key) *</label>
            <input type="text" id="amKey" value="${esc(m.key)}" placeholder="vd: arthrology" ${isEdit ? "readonly" : "required"} />
          </div>
          <div class="form-field">
            <label for="amIcon">Biểu tượng (Emoji)</label>
            <input type="text" id="amIcon" value="${esc(m.icon)}" placeholder="🦴" />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-field">
            <label for="amName">Tên hiển thị *</label>
            <input type="text" id="amName" value="${esc(m.name)}" placeholder="vd: Hệ khớp xương" required />
          </div>
          <div class="form-field">
            <label for="amFile">Tên file .glb *</label>
            <input type="text" id="amFile" value="${esc(m.file)}" placeholder="arthrology.glb" required />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-field">
            <label for="amUrl">Đường dẫn file / URL *</label>
            <input type="text" id="amUrl" value="${esc(m.url)}" placeholder="assets/models/arthrology.glb" required />
          </div>
          <div class="form-field">
            <label for="amSize">Dung lượng hiển thị</label>
            <input type="text" id="amSize" value="${esc(m.size)}" placeholder="vd: 48,4 MB" />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-field">
            <label for="amHeight">Chiều cao chuẩn hóa (3D)</label>
            <input type="number" step="0.1" min="0.5" max="15" id="amHeight" value="${esc(m.height)}" />
          </div>
          <div class="form-field">
            <label for="amRough">Độ nhám vật liệu (0.05 – 1)</label>
            <input type="number" step="0.02" min="0.05" max="1" id="amRough" value="${esc(m.roughness)}" />
          </div>
        </div>
        <div class="form-field">
          <label for="amLesson">Bài học liên kết</label>
          <select id="amLesson">
            <option value="">Không liên kết</option>
            ${lessons.map((l) => `<option value="${l.id}" ${m.lesson === l.id ? "selected" : ""}>${esc(l.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-field">
          <label for="amDesc">Mô tả chuyên môn *</label>
          <textarea id="amDesc" rows="3" required>${esc(m.desc)}</textarea>
        </div>
        <div class="form-field">
          <label for="amFacts">Điểm kiến thức nổi bật (mỗi dòng 1 ý)</label>
          <textarea id="amFacts" rows="3" placeholder="Mỗi dòng là một gạch đầu dòng hiển thị dưới mô hình…">${esc((m.facts || []).join("\n"))}</textarea>
        </div>
        <div class="form-grid-2">
          <label class="switch-row"><input type="checkbox" id="amVisible" ${m.visible !== false ? "checked" : ""} /><span>Hiển thị trên Thư viện 3D</span></label>
          <label class="switch-row"><input type="checkbox" id="amHeavy" ${m.heavy ? "checked" : ""} /><span>Đánh dấu mô hình nặng (&gt;30 MB)</span></label>
        </div>
        <p class="form-error" id="amErr"></p>
        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" id="amCancel">Hủy</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "Lưu mô hình" : "Thêm vào thư viện"}</button>
        </div>
      </form>
    `);
    document.getElementById("amCancel").addEventListener("click", closeModal);
    document.getElementById("adminModelForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const key = document.getElementById("amKey").value.trim().toLowerCase();
      const icon = document.getElementById("amIcon").value.trim() || "🧬";
      const name = document.getElementById("amName").value.trim();
      const file = document.getElementById("amFile").value.trim();
      const url = document.getElementById("amUrl").value.trim();
      const size = document.getElementById("amSize").value.trim() || "Tùy chỉnh";
      const height = Number(document.getElementById("amHeight").value) || 3.5;
      const roughness = Number(document.getElementById("amRough").value) || 0.6;
      const lesson = document.getElementById("amLesson").value;
      const desc = document.getElementById("amDesc").value.trim();
      const facts = document.getElementById("amFacts").value.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
      const visible = document.getElementById("amVisible").checked;
      const heavy = document.getElementById("amHeavy").checked;
      const err = document.getElementById("amErr");

      if (!/^[a-z0-9_-]{2,}$/.test(key)) return (err.textContent = "Mã key chỉ gồm chữ thường, số, gạch ngang/dưới (tối thiểu 2 ký tự).");
      if (name.length < 2) return (err.textContent = "Vui lòng nhập tên mô hình.");
      if (!file || !url) return (err.textContent = "Vui lòng nhập tên tệp và đường dẫn .glb.");
      if (desc.length < 10) return (err.textContent = "Mô tả cần tối thiểu 10 ký tự.");

      window.Store.saveModelItem(Object.assign({}, m, { key, icon, name, file, url, size, height, roughness, lesson, desc, facts, visible, heavy }));
      closeModal();
      window.App.toast("Đã lưu mô hình vào thư viện 3D.");
      window.App.rerender();
    });
  }

  /* ================= GẮN SỰ KIỆN ================= */
  function mount() {
    const user = window.Store.currentUser();
    if (!user || user.role !== "admin") return;

    document.querySelectorAll("[data-atab]").forEach((b) => {
      b.addEventListener("click", () => {
        activeTab = b.dataset.atab;
        window.App.rerender();
      });
    });

    const body = document.getElementById("adminBody");
    if (!body) return;

    if (activeTab === "accounts") mountAccounts(body);
    else if (activeTab === "systems") {
      mountSystems(body);
      window.LearningStudio?.mountOrgans(body);
    }
    else if (activeTab === "models") mountModels(body);
    else if (activeTab === "suggestions") window.Suggestions.mountInbox(body);
    else if (activeTab === "catalog") window.Catalog.mount(body);
    else if (activeTab === "settings") mountSettings(body);
  }

  function mountAccounts(body) {
    function bindAccountFilters() {
      const searchEl = document.getElementById("accSearch");
      const roleEl = document.getElementById("accRoleFilter");
      const statusEl = document.getElementById("accStatusFilter");
      if (roleEl) roleEl.addEventListener("change", () => { accFilter.role = roleEl.value; window.App.rerender(); });
      if (statusEl) statusEl.addEventListener("change", () => { accFilter.status = statusEl.value; window.App.rerender(); });
      if (searchEl) {
        let timer = null;
        searchEl.addEventListener("input", () => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            accFilter.search = searchEl.value;
            body.innerHTML = renderAccountsTab(window.Store.allUsers());
            bindAccountFilters();
            const s2 = document.getElementById("accSearch");
            if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); }
          }, 220);
        });
      }
    }
    bindAccountFilters();

    body.addEventListener("click", (e) => {
      if (e.target.closest("#btnAddUser")) { openUserModal(null); return; }
      const editBtn = e.target.closest("[data-edit-user]");
      if (editBtn) {
        const u = window.Store.allUsers().find((x) => x.id === editBtn.dataset.editUser);
        if (u) openUserModal(u);
        return;
      }
      const toggleBtn = e.target.closest("[data-toggle-user]");
      if (toggleBtn) {
        const res = window.Store.toggleUserStatus(toggleBtn.dataset.toggleUser);
        if (!res.ok) window.App.toast(res.message, "warn");
        else {
          window.App.toast(res.user.status === "locked" ? `Đã khóa tài khoản ${res.user.name}.` : `Đã mở khóa tài khoản ${res.user.name}.`);
          window.App.rerender();
        }
        return;
      }
      const delBtn = e.target.closest("[data-del-user]");
      if (delBtn) {
        if (!confirm("Xóa vĩnh viễn tài khoản và tiến độ học tập của người dùng này?")) return;
        const res = window.Store.deleteUser(delBtn.dataset.delUser);
        if (!res.ok) window.App.toast(res.message, "warn");
        else {
          window.App.toast("Đã xóa tài khoản.", "warn");
          window.App.rerender();
        }
      }
    });
  }

  function mountSystems(body) {
    body.addEventListener("click", (e) => {
      if (e.target.closest("#btnAddSystem")) { openSystemModal(null); return; }
      if (e.target.closest("#btnResetSystems")) {
        if (!confirm("Khôi phục danh sách hệ cơ quan về mặc định ban đầu?")) return;
        window.Store.resetOrganSystems();
        window.App.toast("Đã khôi phục danh mục hệ cơ quan.");
        window.App.rerender();
        return;
      }
      const editBtn = e.target.closest("[data-edit-sys]");
      if (editBtn) {
        const s = window.Store.getOrganSystems().find((x) => x.id === editBtn.dataset.editSys);
        if (s) openSystemModal(s);
        return;
      }
      const cycleBtn = e.target.closest("[data-cycle-sys]");
      if (cycleBtn) {
        const s = window.Store.getOrganSystems().find((x) => x.id === cycleBtn.dataset.cycleSys);
        if (!s) return;
        const order = ["open", "soon", "hidden"];
        const nextStatus = order[(order.indexOf(s.status) + 1) % order.length];
        window.Store.saveOrganSystem(Object.assign({}, s, { status: nextStatus }));
        window.App.toast(`Đã đổi trạng thái “${s.name}” sang ${nextStatus === "open" ? "Đang mở" : nextStatus === "soon" ? "Sắp ra mắt" : "Đang ẩn"}.`);
        window.App.rerender();
        return;
      }
      const delBtn = e.target.closest("[data-del-sys]");
      if (delBtn) {
        if (!confirm("Xóa hệ cơ quan này?")) return;
        const res = window.Store.deleteOrganSystem(delBtn.dataset.delSys);
        if (!res.ok) window.App.toast(res.message, "warn");
        else {
          window.App.toast("Đã xóa hệ cơ quan.", "warn");
          window.App.rerender();
        }
      }
    });
  }

  function mountModels(body) {
    body.addEventListener("click", (e) => {
      if (e.target.closest("#btnAddModel")) { openModelModal(null); return; }
      if (e.target.closest("#btnResetModels")) {
        if (!confirm("Khôi phục thư viện mô hình 3D về 7 mô hình gốc?")) return;
        window.Store.resetModelsLibrary();
        window.App.toast("Đã khôi phục thư viện mô hình 3D.");
        window.App.rerender();
        return;
      }
      const editBtn = e.target.closest("[data-edit-model]");
      if (editBtn) {
        const m = window.Store.getModelsLibrary().find((x) => x.key === editBtn.dataset.editModel);
        if (m) openModelModal(m);
        return;
      }
      const toggleBtn = e.target.closest("[data-toggle-model]");
      if (toggleBtn) {
        const m = window.Store.getModelsLibrary().find((x) => x.key === toggleBtn.dataset.toggleModel);
        if (!m) return;
        window.Store.saveModelItem(Object.assign({}, m, { visible: m.visible === false }));
        window.App.toast(m.visible === false ? `Đã hiện mô hình ${m.name}.` : `Đã ẩn mô hình ${m.name}.`);
        window.App.rerender();
        return;
      }
      const delBtn = e.target.closest("[data-del-model]");
      if (delBtn) {
        if (!confirm("Xóa mô hình này khỏi thư viện?")) return;
        const res = window.Store.deleteModelItem(delBtn.dataset.delModel);
        if (!res.ok) window.App.toast(res.message, "warn");
        else {
          window.App.toast("Đã xóa mô hình khỏi thư viện.", "warn");
          window.App.rerender();
        }
      }
    });
  }

  function mountSettings(body) {
    const form = document.getElementById("systemSettingsForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      window.Store.saveSystemConfig({
        siteName: document.getElementById("cfgSiteName").value.trim() || "AnomAR",
        siteSub: document.getElementById("cfgSiteSub").value.trim() || "Học giải phẫu các hệ cơ quan",
        bannerEnabled: document.getElementById("cfgBannerEnabled").checked,
        bannerType: document.getElementById("cfgBannerType").value,
        bannerText: document.getElementById("cfgBannerText").value.trim(),
        allowRegistration: document.getElementById("cfgAllowReg").checked,
        allowAdminRegistration: document.getElementById("cfgAllowAdminReg").checked,
        allowGuestQuiz: document.getElementById("cfgAllowGuestQuiz").checked,
        defaultQuizCount: Number(document.getElementById("cfgDefaultQuizCount").value) || 20,
        autoRotate3D: document.getElementById("cfgAutoRotate3D").checked,
      });
      window.App.applySystemConfig();
      window.App.toast("Đã lưu cấu hình hệ thống!");
      window.App.rerender();
    });

    document.getElementById("btnResetCfg").addEventListener("click", () => {
      if (!confirm("Khôi phục các thiết lập hệ thống về mặc định?")) return;
      window.Store.resetSystemConfig();
      window.App.applySystemConfig();
      window.App.toast("Đã khôi phục cấu hình mặc định.");
      window.App.rerender();
    });

    document.getElementById("btnExportData").addEventListener("click", () => {
      const payload = JSON.stringify(window.Store.exportAllData(), null, 2);
      const blob = new Blob([payload], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "anatomar-config-backup.json";
      a.click();
      URL.revokeObjectURL(url);
      window.App.toast("Đã xuất tệp sao lưu JSON.");
    });

  }

  return { render, mount, renderSystemsTab, renderModelsTab, mountSystems, mountModels };
})();
