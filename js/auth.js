/* ============================================================
   AUTH — Đăng nhập / Đăng ký demo (localStorage)
   Hai vai trò: student (sinh viên) và teacher (giảng viên).
   ============================================================ */

const AuthPage = {
  init() {
    const root = document.getElementById("auth-root");
    if (!root) return;
    const user = Store.currentUser();
    if (user) {
      root.innerHTML = `
        <div class="card fade-in" style="max-width:560px;margin:10px auto;text-align:center;border-top:5px solid var(--oxy)">
          <span class="nav-avatar" style="width:56px;height:56px;font-size:1.4rem;margin:0 auto 12px">${App.esc(App.initials(user.name))}</span>
          <h1 style="font-size:1.5rem">Xin chào, ${App.esc(user.name)}!</h1>
          <p class="muted">Bạn đang đăng nhập với vai trò <b>${user.role === "teacher" ? "Giảng viên" : "Sinh viên"}</b> (${App.esc(user.email)}).</p>
          <div class="flex flex-wrap" style="justify-content:center">
            ${user.role === "teacher" ? '<a class="btn btn-primary" href="teacher.html">Vào khu giảng viên →</a>' : '<a class="btn btn-primary" href="learn.html">Tiếp tục học →</a>'}
            <a class="btn btn-vein" href="progress.html">Xem tiến độ</a>
            <button class="btn btn-ghost" id="btn-logout-auth" type="button">Đăng xuất</button>
          </div>
        </div>`;
      document.getElementById("btn-logout-auth").addEventListener("click", () => {
        Store.logout();
        App.toast("Đã đăng xuất.");
        setTimeout(() => location.reload(), 500);
      });
      return;
    }
    this.renderForms(root);
  },

  renderForms(root) {
    root.innerHTML = `
      <div class="grid grid-2" style="align-items:start;max-width:980px;margin:0 auto">
        <div class="card fade-in" style="border-top:5px solid var(--artery)">
          <div class="auth-tabs" role="tablist" aria-label="Đăng nhập hoặc đăng ký">
            <button role="tab" id="tab-login" aria-selected="true" aria-controls="panel-login" type="button">Đăng nhập</button>
            <button role="tab" id="tab-register" aria-selected="false" aria-controls="panel-register" type="button">Đăng ký</button>
          </div>

          <form id="panel-login" role="tabpanel" aria-labelledby="tab-login" class="form-grid">
            <div class="form-field">
              <label for="li-email">Email</label>
              <input type="email" id="li-email" autocomplete="email" required placeholder="ban@anatomar.vn">
            </div>
            <div class="form-field">
              <label for="li-pass">Mật khẩu</label>
              <input type="password" id="li-pass" autocomplete="current-password" required placeholder="••••••">
            </div>
            <div class="form-error" id="li-error" role="alert"></div>
            <button class="btn btn-primary" type="submit">Đăng nhập →</button>
            <div class="demo-note">
              <b>Tài khoản demo (bấm để điền nhanh):</b><br>
              <button class="btn btn-ghost btn-sm mt-1" type="button" id="fill-student">${App.icon("grad")} Sinh viên: sinhvien@anatomar.vn</button>
              <button class="btn btn-ghost btn-sm mt-1" type="button" id="fill-teacher">${App.icon("teach")} Giảng viên: giangvien@anatomar.vn</button>
              <div class="mt-1">Mật khẩu chung: <code>123456</code></div>
            </div>
          </form>

          <form id="panel-register" role="tabpanel" aria-labelledby="tab-register" class="form-grid" hidden>
            <div class="form-field">
              <label for="rg-name">Họ và tên</label>
              <input type="text" id="rg-name" autocomplete="name" required placeholder="Nguyễn Văn A">
            </div>
            <div class="form-field">
              <label for="rg-email">Email</label>
              <input type="email" id="rg-email" autocomplete="email" required placeholder="ban@truong.edu.vn">
            </div>
            <div class="grid grid-2">
              <div class="form-field">
                <label for="rg-pass">Mật khẩu</label>
                <input type="password" id="rg-pass" autocomplete="new-password" required placeholder="Tối thiểu 6 ký tự">
              </div>
              <div class="form-field">
                <label for="rg-pass2">Nhập lại mật khẩu</label>
                <input type="password" id="rg-pass2" autocomplete="new-password" required placeholder="Nhập lại">
              </div>
            </div>
            <div class="form-field">
              <label>Bạn là…</label>
              <div class="role-picker">
                <label class="role-card">
                  <input type="radio" name="rg-role" value="student" checked>
                  <b>${App.icon("grad")} Sinh viên</b>
                  <span>Học bài, làm bài tập, xem tiến độ cá nhân.</span>
                </label>
                <label class="role-card">
                  <input type="radio" name="rg-role" value="teacher">
                  <b>${App.icon("teach")} Giảng viên</b>
                  <span>Xem tổng quan học liệu, quản lý ngân hàng câu hỏi.</span>
                </label>
              </div>
            </div>
            <div class="form-error" id="rg-error" role="alert"></div>
            <button class="btn btn-vein" type="submit">Tạo tài khoản →</button>
            <p class="small muted mb-0">Demo: tài khoản lưu trong trình duyệt của bạn, mật khẩu không mã hóa. Không dùng mật khẩu thật.</p>
          </form>
        </div>

        <aside style="display:grid;gap:16px">
          <div class="card fade-in d1">
            <h2 style="font-size:1.2rem">Vì sao cần tài khoản?</h2>
            <ul style="margin:0;padding-left:20px;display:grid;gap:8px;font-size:.93rem">
              <li><b>Sinh viên:</b> lưu bài đã học, điểm và lịch sử luyện tập theo tài khoản; trang Tiến độ hiển thị hành trình của riêng bạn.</li>
              <li><b>Giảng viên:</b> mở khu tổng quan học liệu và ngân hàng câu hỏi; thêm câu hỏi mới vào kho đề.</li>
              <li>Không đăng nhập vẫn học và làm bài được — kết quả lưu ở chế độ khách.</li>
            </ul>
          </div>
          <div class="card fade-in d2" style="border-left:5px solid var(--amber)">
            <h2 style="font-size:1.1rem">${App.icon("warn")} Giới hạn của bản demo</h2>
            <p class="small mb-0">Xác thực chạy hoàn toàn phía trình duyệt (localStorage): không máy chủ, không mã hóa mật khẩu, không đồng bộ giữa các thiết bị. Khi mở rộng thành sản phẩm thật cần backend (API đăng nhập, băm mật khẩu, phiên/token, cơ sở dữ liệu). Xem <a href="about.html#demo">mục Demo &amp; thật</a>.</p>
          </div>
        </aside>
      </div>`;

    const tabLogin = document.getElementById("tab-login");
    const tabRegister = document.getElementById("tab-register");
    const panelLogin = document.getElementById("panel-login");
    const panelRegister = document.getElementById("panel-register");
    const switchTab = (login) => {
      tabLogin.setAttribute("aria-selected", String(login));
      tabRegister.setAttribute("aria-selected", String(!login));
      panelLogin.hidden = !login;
      panelRegister.hidden = login;
    };
    tabLogin.addEventListener("click", () => switchTab(true));
    tabRegister.addEventListener("click", () => switchTab(false));

    document.getElementById("fill-student").addEventListener("click", () => {
      switchTab(true);
      document.getElementById("li-email").value = "sinhvien@anatomar.vn";
      document.getElementById("li-pass").value = "123456";
      App.toast("Đã điền tài khoản sinh viên demo — bấm Đăng nhập.");
    });
    document.getElementById("fill-teacher").addEventListener("click", () => {
      switchTab(true);
      document.getElementById("li-email").value = "giangvien@anatomar.vn";
      document.getElementById("li-pass").value = "123456";
      App.toast("Đã điền tài khoản giảng viên demo — bấm Đăng nhập.");
    });

    panelLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = document.getElementById("li-error");
      const email = document.getElementById("li-email").value.trim();
      const pass = document.getElementById("li-pass").value;
      if (!email || !pass) { err.textContent = "Hãy nhập đủ email và mật khẩu."; err.classList.add("show"); return; }
      const res = Store.login(email, pass);
      if (!res.ok) { err.textContent = res.error; err.classList.add("show"); return; }
      err.classList.remove("show");
      App.toast(`Đăng nhập thành công. Chào ${res.user.name}!`);
      setTimeout(() => { location.href = res.user.role === "teacher" ? "teacher.html" : "index.html"; }, 700);
    });

    panelRegister.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = document.getElementById("rg-error");
      const name = document.getElementById("rg-name").value.trim();
      const email = document.getElementById("rg-email").value.trim();
      const pass = document.getElementById("rg-pass").value;
      const pass2 = document.getElementById("rg-pass2").value;
      const role = document.querySelector('input[name="rg-role"]:checked').value;
      let msg = "";
      if (!name) msg = "Hãy nhập họ tên.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) msg = "Email chưa đúng định dạng.";
      else if (pass.length < 6) msg = "Mật khẩu cần tối thiểu 6 ký tự.";
      else if (pass !== pass2) msg = "Mật khẩu nhập lại chưa khớp.";
      if (msg) { err.textContent = msg; err.classList.add("show"); return; }
      const res = Store.register({ name, email, password: pass, role });
      if (!res.ok) { err.textContent = res.error; err.classList.add("show"); return; }
      Store.login(email, pass);
      err.classList.remove("show");
      App.toast("Tạo tài khoản thành công! Đang chuyển hướng…");
      setTimeout(() => { location.href = role === "teacher" ? "teacher.html" : "learn.html"; }, 800);
    });
  },
};

document.addEventListener("DOMContentLoaded", () => AuthPage.init());