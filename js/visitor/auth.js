/* ============================================================
 * Đăng nhập và đăng ký.
 * ------------------------------------------------------------
 * LƯU Ý DEMO: mật khẩu lưu dạng văn bản trong localStorage.
 * Không dùng cho dữ liệu thật; cần backend để triển khai thật.
 * ============================================================ */

window.AuthViews = (function () {
  const esc = (s) => window.Views.esc(s);

  function roleLabel(role) {
    if (role === "admin") return "Quản trị viên";
    if (role === "teacher") return "Giảng viên";
    return "Sinh viên";
  }

  function routeForRole(role) {
    if (role === "admin") return "#/quan-tri";
    if (role === "teacher") return "#/giang-vien";
    return "#/";
  }

  /* ================= ĐĂNG NHẬP ================= */
  function login() {
    const cur = window.Store.currentUser();
    if (cur) {
      return `<div class="auth-wrap"><div class="card auth-card">
        <h1>Bạn đã đăng nhập ✓</h1>
        <p class="auth-sub">Đang đăng nhập với tài khoản <b>${esc(cur.email)}</b> (${esc(roleLabel(cur.role))}${cur.code ? ` · ${esc(cur.code)}` : ""}).</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <a class="btn btn-primary" href="${routeForRole(cur.role)}">${cur.role === "admin" ? "Vào trang Quản trị" : cur.role === "teacher" ? "Khu vực Giảng viên" : "Về trang chủ"}</a>
          <button class="btn btn-ghost" id="btnLogoutHere">Đăng xuất</button>
        </div></div></div>`;
    }
    const cfg = window.Store.getSystemConfig();
    return `
    <div class="auth-wrap">
      <div class="card auth-card reveal visible">
        <h1>Đăng nhập</h1>
        <p class="auth-sub">Đăng nhập bằng Gmail hoặc MSV / MGV để tiếp tục học và quản lý</p>
        <form id="loginForm" novalidate>
          <div class="form-field">
            <label for="loginIdentifier">Gmail hoặc MSV / MGV</label>
            <input type="text" id="loginIdentifier" autocomplete="username" placeholder="anatomar@gmail.com hoặc MSV / MGV" required />
            <span class="field-hint">Có thể nhập địa chỉ Gmail đã đăng ký hoặc Mã sinh viên / Mã giảng viên.</span>
          </div>
          <div class="form-field">
            <label for="loginPassword">Mật khẩu</label>
            <div class="pass-field">
              <input type="password" id="loginPassword" autocomplete="current-password" placeholder="••••••" required />
              <button type="button" class="pass-toggle" data-toggle-pass="loginPassword" aria-label="Hiện hoặc ẩn mật khẩu">👁</button>
            </div>
          </div>
          <p class="form-error" id="loginError" role="alert"></p>
          <button class="btn btn-primary" type="submit" style="width:100%;">Đăng nhập →</button>
        </form>
        <section class="quick-login" aria-labelledby="quickLoginTitle">
          <h2 id="quickLoginTitle">Đăng nhập nhanh</h2>
          <p>Dùng tài khoản mẫu theo vai trò</p>
          <div class="quick-login-options">
            <button type="button" class="btn btn-ghost" data-quick-login="anatomar@gmail.com"><span aria-hidden="true">🎓</span> Sinh viên</button>
            <button type="button" class="btn btn-ghost" data-quick-login="giangvien.anatomar@gmail.com"><span aria-hidden="true">📚</span> Giảng viên</button>
            <button type="button" class="btn btn-ghost" data-quick-login="admin.anatomar@gmail.com"><span aria-hidden="true">⚙️</span> Quản trị viên</button>
          </div>
        </section>
        ${cfg.allowRegistration ? `<p class="auth-switch">Chưa có tài khoản? <a href="#/dang-ky">Đăng ký ngay</a></p>` : ""}
      </div>
    </div>`;
  }
  function bindPasswordToggles(root) {
    (root || document).querySelectorAll("[data-toggle-pass]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const inp = document.getElementById(btn.dataset.togglePass);
        if (!inp) return;
        const show = inp.type === "password";
        inp.type = show ? "text" : "password";
        btn.textContent = show ? "🙈" : "👁";
      });
    });
  }
  function mountLogin() {
    const form = document.getElementById("loginForm");
    const logoutHere = document.getElementById("btnLogoutHere");
    if (logoutHere) {
      logoutHere.addEventListener("click", () => { window.Store.logout(); window.App.onAuthChange(); location.hash = "#/"; });
      return;
    }
    if (!form) return;
    bindPasswordToggles(form);
    function doLogin(identifier, password) {
      const errEl = document.getElementById("loginError");
      if (!String(identifier || "").trim()) {
        errEl.textContent = "Vui lòng nhập Gmail hoặc MSV / MGV.";
        return;
      }
      const res = window.Store.login(identifier, password);
      if (!res.ok) {
        errEl.textContent = res.message;
        return;
      }
      window.App.onAuthChange();
      window.App.toast(`Xin chào ${res.user.name}! Đăng nhập thành công (${roleLabel(res.user.role)}).`);
      location.hash = routeForRole(res.user.role);
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      doLogin(document.getElementById("loginIdentifier").value, document.getElementById("loginPassword").value);
    });
    document.querySelectorAll("[data-quick-login]").forEach(button=>button.addEventListener("click",()=>{
      doLogin(button.dataset.quickLogin,"123456");
    }));

  }

  /* ================= ĐĂNG KÝ ================= */
  function register() {
    const cfg = window.Store.getSystemConfig();
    if (!cfg.allowRegistration) {
      return `<div class="auth-wrap"><div class="card auth-card reveal visible">
        <h1>Đăng ký tạm khóa 🔒</h1>
        <p class="auth-sub">Quản trị viên hiện đang tạm tắt chức năng đăng ký tài khoản mới.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <a class="btn btn-primary" href="#/dang-nhap">Đến trang Đăng nhập</a>
          <a class="btn btn-ghost" href="#/">Về trang chủ</a>
        </div></div></div>`;
    }
    const allowAdmin = cfg.allowAdminRegistration !== false;
    return `
    <div class="auth-wrap auth-wrap-wide">
      <div class="card auth-card reveal visible">
        <h1>Đăng ký tài khoản</h1>
        <p class="auth-sub">Hoàn thiện hồ sơ học thuật &amp; chọn vai trò để cá nhân hóa trải nghiệm AnomAR</p>
        <form id="registerForm" novalidate>
          <div class="form-field">
            <label>Vai trò tài khoản</label>
            <div class="role-picker ${allowAdmin ? "role-picker-3" : ""}">
              <label class="role-option">
                <input type="radio" name="regRole" value="student" checked />
                <span class="role-box"><span class="role-ico">🎓</span><b>Sinh viên</b><span>Học, mô hình 3D, làm bài &amp; xem tiến độ</span></span>
              </label>
              <label class="role-option">
                <input type="radio" name="regRole" value="teacher" />
                <span class="role-box"><span class="role-ico">🧑‍🏫</span><b>Giảng viên</b><span>Quản lý bài học &amp; ngân hàng câu hỏi</span></span>
              </label>
              ${allowAdmin ? `
              <label class="role-option">
                <input type="radio" name="regRole" value="admin" />
                <span class="role-box"><span class="role-ico">🛡️</span><b>Quản trị viên</b><span>Tài khoản, hệ cơ quan, mô hình &amp; hệ thống</span></span>
              </label>` : ""}
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-field">
              <label for="regName">Họ và tên <span class="req">*</span></label>
              <input type="text" id="regName" autocomplete="name" placeholder="Nguyễn Văn An" required />
            </div>
            <div class="form-field">
              <label for="regEmail">Email (Gmail) <span class="req">*</span></label>
              <input type="email" id="regEmail" autocomplete="email" placeholder="anatomar@gmail.com" required />
              <span class="field-hint">Định dạng Gmail, ví dụ: anatomar@gmail.com</span>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-field">
              <label for="regUniversity">Trường đại học <span class="req">*</span></label>
              <input type="text" id="regUniversity" autocomplete="organization" placeholder="VD: Đại Học Thủy Lợi" required />
            </div>
            <div class="form-field">
              <label for="regClass" id="regClassLabel">Lớp <span class="req">*</span></label>
              <input type="text" id="regClass" placeholder="VD: 67ANM1" required />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-field">
              <label for="regCode" id="regCodeLabel">Mã sinh viên (MSV) <span class="req">*</span></label>
              <input type="text" id="regCode" autocomplete="off" required />
              <span class="field-hint" id="regCodeHint">Dùng MSV hoặc Gmail để đăng nhập nhanh.</span>
            </div>
            <div class="form-field">
              <label for="regMajor">Chuyên ngành / Khối</label>
              <select id="regMajor">
                <option value="Y đa khoa">Y đa khoa</option>
                <option value="Điều dưỡng">Điều dưỡng</option>
                <option value="Dược học">Dược học</option>
                <option value="Kỹ thuật Y sinh">Kỹ thuật Y sinh</option>
                <option value="Công nghệ thông tin">Công nghệ thông tin</option>
                <option value="Giải phẫu học">Giải phẫu học</option>
                <option value="Khác">Khác</option>
              </select>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-field">
              <label for="regStudyYear" id="regYearLabel">Khóa / Đối tượng</label>
              <select id="regStudyYear">
                <option value="Sinh viên năm 1">Sinh viên năm 1</option>
                <option value="Sinh viên năm 2">Sinh viên năm 2</option>
                <option value="Sinh viên năm 3+">Sinh viên năm 3 trở lên</option>
                <option value="Giảng viên / Trợ giảng">Giảng viên / Trợ giảng</option>
                <option value="Quản trị hệ thống">Quản trị hệ thống</option>
              </select>
            </div>
            <div class="form-field">
              <label>Trình độ giải phẫu ban đầu</label>
              <div class="level-pills" role="group" aria-label="Mức độ làm quen">
                <label class="level-pill"><input type="radio" name="regLevel" value="Cơ bản" checked /><span>Cơ bản</span></label>
                <label class="level-pill"><input type="radio" name="regLevel" value="Trung cấp" /><span>Đã biết sơ</span></label>
                <label class="level-pill"><input type="radio" name="regLevel" value="Nâng cao" /><span>Ôn thi chuyên sâu</span></label>
              </div>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-field">
              <label for="regPassword">Mật khẩu (tối thiểu 6 ký tự) <span class="req">*</span></label>
              <div class="pass-field">
                <input type="password" id="regPassword" autocomplete="new-password" placeholder="••••••" required />
                <button type="button" class="pass-toggle" data-toggle-pass="regPassword" aria-label="Hiện hoặc ẩn mật khẩu">👁</button>
              </div>
            </div>
            <div class="form-field">
              <label for="regPassword2">Nhập lại mật khẩu <span class="req">*</span></label>
              <div class="pass-field">
                <input type="password" id="regPassword2" autocomplete="new-password" placeholder="••••••" required />
                <button type="button" class="pass-toggle" data-toggle-pass="regPassword2" aria-label="Hiện hoặc ẩn mật khẩu">👁</button>
              </div>
            </div>
          </div>

          <label class="agree-check">
            <input type="checkbox" id="regAgree" checked />
            <span>Tôi đồng ý dùng thông tin này cho mục đích học tập &amp; thử nghiệm tính năng lưu cục bộ (localStorage).</span>
          </label>

          <p class="form-error" id="regError" role="alert"></p>
          <button class="btn btn-primary" type="submit" style="width:100%;">Tạo tài khoản →</button>
        </form>
        <div class="notice notice-warn" style="margin-bottom:0;margin-top:16px;"><span class="notice-icon">🔐</span>
          <span class="small"><b>Lưu ý về dữ liệu.</b> mật khẩu lưu dạng văn bản trong trình duyệt (localStorage), chưa mã hóa, chưa có máy chủ. Đừng dùng mật khẩu thật của bạn.</span>
        </div>
        <p class="auth-switch">Đã có tài khoản? <a href="#/dang-nhap">Đăng nhập</a></p>
      </div>
    </div>`;
  }
  function mountRegister() {
    const form = document.getElementById("registerForm");
    if (!form) return;
    bindPasswordToggles(form);

    const codeLabel = document.getElementById("regCodeLabel");
    const codeHint = document.getElementById("regCodeHint");
    const classLabel = document.getElementById("regClassLabel");
    const studyYearEl = document.getElementById("regStudyYear");

    function syncRoleUI() {
      const role = form.querySelector('input[name="regRole"]:checked').value;
      if (role === "student") {
        codeLabel.innerHTML = 'Mã sinh viên (MSV) <span class="req">*</span>';
        codeHint.textContent = "Dùng MSV hoặc Gmail để đăng nhập nhanh.";
        classLabel.innerHTML = 'Lớp <span class="req">*</span>';
        if (studyYearEl.value.includes("Giảng viên") || studyYearEl.value.includes("Quản trị")) {
          studyYearEl.value = "Sinh viên năm 1";
        }
      } else if (role === "teacher") {
        codeLabel.innerHTML = 'Mã giảng viên (MGV) <span class="req">*</span>';
        codeHint.textContent = "Dùng MGV hoặc Gmail để đăng nhập nhanh.";
        classLabel.innerHTML = 'Lớp / Bộ môn';
        studyYearEl.value = "Giảng viên / Trợ giảng";
      } else {
        codeLabel.innerHTML = 'Mã quản trị / MGV <span class="req">*</span>';
        codeHint.textContent = "Dùng MGV hoặc Gmail để đăng nhập trang Quản trị.";
        classLabel.innerHTML = 'Lớp / Đơn vị công tác';
        studyYearEl.value = "Quản trị hệ thống";
      }
    }
    form.querySelectorAll('input[name="regRole"]').forEach((r) => {
      r.addEventListener("change", syncRoleUI);
    });
    syncRoleUI();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const university = document.getElementById("regUniversity").value.trim();
      const className = document.getElementById("regClass").value.trim();
      const code = document.getElementById("regCode").value.trim();
      const major = document.getElementById("regMajor").value;
      const studyYear = document.getElementById("regStudyYear").value;
      const pass = document.getElementById("regPassword").value;
      const pass2 = document.getElementById("regPassword2").value;
      const role = form.querySelector('input[name="regRole"]:checked').value;
      const agreed = document.getElementById("regAgree").checked;
      const err = document.getElementById("regError");

      if (name.length < 2) return (err.textContent = "Vui lòng nhập họ tên đầy đủ.");
      if (!/^[^\s@]+@gmail\.com$/i.test(email)) {
        return (err.textContent = "Email cần đúng định dạng Gmail (vd: anatomar@gmail.com).");
      }
      if (university.length < 2) return (err.textContent = "Vui lòng nhập tên trường đại học.");
      if (role === "student" && !className) return (err.textContent = "Vui lòng nhập lớp (vd: 67ANM1).");
      if (code.length < 3 || /\s/.test(code)) {
        return (err.textContent = `Vui lòng nhập ${role === "student" ? "MSV" : "MGV"} hợp lệ (tối thiểu 3 ký tự, không chứa dấu cách).`);
      }
      if (pass.length < 6) return (err.textContent = "Mật khẩu cần tối thiểu 6 ký tự.");
      if (pass !== pass2) return (err.textContent = "Mật khẩu nhập lại không khớp.");
      if (!agreed) return (err.textContent = "Vui lòng xác nhận đồng ý lưu dữ liệu trên trình duyệt.");

      const res = window.Store.register({
        name,
        email,
        password: pass,
        role,
        university,
        className,
        code,
        major,
        studyYear,
      });
      if (!res.ok) return (err.textContent = res.message);
      window.AccountUI?.saveStudyLevel(email, form.querySelector('input[name="regLevel"]:checked')?.value || "");
      window.App.onAuthChange();
      window.App.toast(`Chào mừng ${name}! Tài khoản ${roleLabel(role)} đã sẵn sàng.`);
      location.hash = routeForRole(role);
    });
  }

  return { login, mountLogin, register, mountRegister };
})();
