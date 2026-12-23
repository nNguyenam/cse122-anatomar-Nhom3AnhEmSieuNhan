/* ============================================================
 * AnatomAR — STORE: lưu trữ phía trình duyệt (localStorage)
 * ------------------------------------------------------------
 * ĐÂY LÀ DEMO: tài khoản, mật khẩu và tiến độ lưu dạng văn bản
 * localStorage của trình duyệt, KHÔNG mã hóa, KHÔNG đồng bộ
 * máy chủ. Muốn dùng thật cần backend + xác thực + băm mật khẩu.
 * ============================================================ */

window.Store = (function () {
  const KEYS = {
    users: "anatomar_users",
    session: "anatomar_session",
    progressPrefix: "anatomar_progress_",
    customQuestions: "anatomar_custom_questions",
    lessonOverrides: "anatomar_lesson_overrides",
    organSystems: "anatomar_organ_systems",
    modelsLibrary: "anatomar_models_library",
    systemConfig: "anatomar_system_config",
    schemaVer: "anatomar_schema_ver",
  };

  const DEFAULT_ORGAN_SYSTEMS = [
    {
      id: "tuan-hoan",
      name: "Hệ tuần hoàn",
      english: "Cardiovascular",
      icon: "heart",
      color: "#ff4d5e",
      status: "open",
      desc: "Tim, máu, mạch máu và hai vòng tuần hoàn, kèm mô hình 3D và sơ đồ tương tác.",
      lessonRoute: "#/bai-hoc",
      mapRoute: "#/ban-do",
      modelRoute: "#/tim-3d",
      builtin: true,
    },
    {
      id: "ho-hap",
      name: "Hệ hô hấp",
      english: "Respiratory",
      icon: "lungs",
      color: "#38bdf8",
      status: "open",
      desc: "Đường dẫn khí, phổi phải 3 thùy – trái 2 thùy, 300 triệu phế nang và cơ chế thông khí của cơ hoành.",
      lessonRoute: "#/bai-hoc/ho-hap-duong-dan",
      builtin: true,
    },
    {
      id: "tieu-hoa",
      name: "Hệ tiêu hóa",
      english: "Digestive",
      icon: "digestive",
      color: "#fb923c",
      status: "open",
      desc: "Miệng, thực quản, dạ dày, ruột non – ruột già cùng gan, túi mật và tuyến tụy.",
      lessonRoute: "#/bai-hoc/tieu-hoa-ong",
      builtin: true,
    },
    {
      id: "than-kinh",
      name: "Hệ thần kinh & Tiết niệu",
      english: "Nervous & Urinary",
      icon: "brain",
      color: "#fbbf24",
      status: "open",
      desc: "Đại não 4 thùy, tiểu não, thân não, tủy sống và thận – nephron lọc máu bài xuất.",
      lessonRoute: "#/bai-hoc/than-kinh-trung-uong",
      builtin: true,
    },
    {
      id: "van-dong",
      name: "Hệ cơ & Xương khớp",
      english: "Musculoskeletal",
      icon: "muscle",
      color: "#34d399",
      status: "open",
      desc: "Toàn bộ các nhóm cơ vân (đầu–cổ, thân mình, chi trên, chi dưới) và 206 xương cơ thể người.",
      lessonRoute: "#/bai-hoc/co-tong-quan",
      builtin: true,
    },
  ];

  const DEFAULT_MODELS = [
    {
      key: "heart", icon: "🫀", name: "Tim", file: "heart.glb", url: "assets/models/heart.glb",
      lesson: "tim", size: "3,3 MB", height: 4.2, centerY: 0.1, roughness: 0.62, heavy: false, visible: true, builtin: true,
      desc: "Lưới giải phẫu tim có ảnh bề mặt, 1 mesh hợp nhất nên không tách từng buồng bằng tên node. Trang Tim 3D dùng chính file này và đặt 8 chấm chú thích theo toạ độ đo từ hộp bao của lưới.",
      facts: ["4 buồng: 2 nhĩ nhận máu, 2 thất bơm máu", "Thành thất trái dày nhất (~3× thất phải)", "Van ba lá · van hai lá · van ĐM chủ · van ĐM phổi"],
    },
    {
      key: "lungs", icon: "🫁", name: "Phổi & khí quản", file: "lungs.glb", url: "assets/models/lungs.glb",
      lesson: "tuan-hoan-phoi", size: "7,6 MB", height: 3.6, centerY: 0, roughness: 0.7, heavy: false, visible: true, builtin: true,
      desc: "Lưới phổi kèm khí quản – phế quản và vùng thanh quản. Trong vòng tuần hoàn phổi, máu đi từ thất phải qua ĐM phổi (nghèo O₂) tới mao mạch quanh phế nang, trao đổi khí rồi về nhĩ trái qua TM phổi (giàu O₂).",
      facts: ["Phổi phải 3 thuỳ · phổi trái 2 thuỳ, có khe tim", "Bề mặt trao đổi khí ~70 m²", "Nhận toàn bộ lượng máu thất phải bơm mỗi phút"],
    },
    {
      key: "brain", icon: "🧠", name: "Não", file: "brain.glb", url: "assets/models/brain.glb",
      lesson: "tuan-hoan-he-thong", size: "3,2 MB", height: 3.0, centerY: 0, roughness: 0.66, heavy: false, visible: true, builtin: true,
      desc: "Bề mặt não (một mesh hợp nhất) — dùng để minh hoạ cơ quan đích của hai ĐM cảnh trong và ĐM đốt sống. Não chỉ chịu được thiếu oxy khoảng 3–5 phút.",
      facts: ["~2% khối lượng cơ thể nhưng nhận 15–20% lượng tim tống", "Đa giác Willis nối vòng tuần hoàn trước – sau", "Hạch nền, vỏ não, tiểu não, thân não được mô tả trong bài"],
    },
    {
      key: "liver", icon: "🫘", name: "Gan", file: "liver.glb", url: "assets/models/liver.glb",
      lesson: "tuan-hoan-he-thong", size: "3,9 MB", height: 3.0, centerY: 0, roughness: 0.6, heavy: false, visible: true, builtin: true,
      desc: "Lưới gan (mesh phụ phía trên là phần túi mật/cuống theo nhà cung cấp model, trang không chắc chắn nên không gán nhãn). Gan nhận máu kép: ĐM gan riêng + tĩnh mạch cửa mang máu giàu dinh dưỡng từ ruột.",
      facts: ["Cơ quan đặc lớn nhất (~1,5 kg)", "Tuần hoàn kép: động mạch + tĩnh mạch cửa", "Lọc và chuyển hoá gần như mọi chất hấp thu từ ruột"],
    },
    {
      key: "kidney", icon: "🩺", name: "Thận", file: "kidney.glb", url: "assets/models/kidney.glb",
      lesson: "mao-mach", size: "8,1 MB", height: 3.2, centerY: 0, roughness: 0.6, heavy: false, visible: true, builtin: true,
      desc: "Lưới thận gồm nhiều mesh rời (vỏ, bể, niệu quản, mạch) nhưng tên node chung là Object_n nên không đủ căn cứ để gắn nhãn từng cái. Về chức năng: ~1 triệu cầu thận mỗi bên lọc 180 L dịch/ngày.",
      facts: ["Nhận 20–25% lượng máu tim tống", "Cầu thận = búi mao mạch nằm giữa hai tiểu động mạch", "Đơn vị chức năng: nephron"],
    },
    {
      key: "stomach", icon: "🍽️", name: "Dạ dày", file: "stomach.glb", url: "assets/models/stomach.glb",
      lesson: "tuan-hoan-he-thong", size: "3,7 MB", height: 3.4, centerY: 0, roughness: 0.6, heavy: false, visible: true, builtin: true,
      desc: "Lưới dạ dày — minh hoạ cơ quan đổ máu về tĩnh mạch cửa gan (tâm vị, vị trái/phải, mạc treo). Là ví dụ trực quan cho khái niệm tuần hoàn cửa.",
      facts: ["Máu tĩnh mạch từ dạ dày – ruột về gan trước khi về tim", "ĐM vị trái/tay phải tách từ thân tạng và ĐM gan riêng", "Thành dạ dày giàu mao mạch, dễ chảy máu khi loét"],
    },
    {
      key: "cv", icon: "🩸", name: "Toàn thân hệ tuần hoàn", file: "cardiovascular.glb", url: "assets/models/cardiovascular.glb",
      lesson: "tuan-hoan-he-thong", size: "47 MB", height: 6.4, centerY: 0, roughness: 0.5, heavy: true, visible: true, builtin: true,
      desc: "Model mạch máu đầy đủ nhất trong bộ file: 676 lưới, ~1,5 triệu tam giác, có TÊN từng mạch (Aortic arch, Renal artery, Hepatic portal vein…). Bản đồ tuần hoàn có riêng chế độ “Mạch máu thật” dùng file này với 8 chấm chú thích đo từ chính tên node.",
      facts: ["Động mạch, tĩnh mạch, mạch phổi, cơ tim, sụn – dây chằng tách theo vật liệu", "Bộ lọc lớp hiển thị: chỉ ĐM / chỉ TM / chỉ vòng phổi", "Nặng — chỉ tải trên thiết bị đủ mạnh"],
    },
    {
      key: "myology", icon: "💪", name: "Hệ cơ toàn thân (Écorché)", file: "myology.glb", url: "assets/models/myology.glb",
      lesson: "co-tong-quan", size: "153,8 MB", height: 5.8, centerY: 0, roughness: 0.62, heavy: true, visible: true, builtin: true,
      desc: "Mô hình giải phẫu hệ cơ người (281 lưới, 15 vật liệu) phục vụ 4 bài học Hệ cơ từ đầu–cổ, thân mình đến chi trên và chi dưới.",
      facts: ["Bao phủ toàn bộ nhóm cơ vân nông & sâu", "Xem kết hợp cùng hệ xương tại trang Cơ thể 3D", "Mô hình dung lượng lớn (>150 MB)"],
    },
    {
      key: "arthrology", icon: "🦴", name: "Hệ xương & khớp toàn thân", file: "arthrology.glb", url: "assets/models/arthrology.glb",
      lesson: "xuong-tong-quan", size: "48,4 MB", height: 5.8, centerY: 0, roughness: 0.58, heavy: true, visible: true, builtin: true,
      desc: "Mô hình bộ xương người (88 lưới, 9 vật liệu) minh họa bộ xương trục (sọ, cột sống, lồng ngực) và bộ xương treo (chi trên, chi dưới).",
      facts: ["206 xương người trưởng thành", "Khớp bất động, bán động và hoạt dịch", "Có thể chồng khít với hệ cơ ở trang Cơ thể 3D"],
    },
  ];
  DEFAULT_MODELS.push({
    key: "alveoli", icon: "🫁", name: "Phế nang", file: "alveoli.glb", url: "assets/models/alveoli.glb",
    lesson: "ho-hap-phoi-co", size: "13,1 MB", height: 3.6, centerY: 0, roughness: 0.65,
    heavy: true, visible: true, builtin: true,
    desc: "Mô hình tham chiếu phế nang, nơi diễn ra trao đổi khí giữa không khí và máu.",
    facts: ["Phế nang nằm ở phần tận cùng đường dẫn khí", "O₂ khuếch tán vào máu và CO₂ đi theo chiều ngược lại", "Surfactant giúp giảm sức căng bề mặt"]
  });
  const curriculumSystems = window.Curriculum?.systems || [];
  curriculumSystems.forEach((s) => {
    const existing = DEFAULT_ORGAN_SYSTEMS.find((x) => x.id === s.id);
    if (existing) Object.assign(existing, s);
    else DEFAULT_ORGAN_SYSTEMS.push(s);
  });
  const movement = DEFAULT_ORGAN_SYSTEMS.find((s) => s.id === "van-dong");
  if (movement) Object.assign(movement, { name:"Hệ cơ", english:"Muscular", lessonRoute:"#/bai-hoc/co-tong-quan" });
  DEFAULT_ORGAN_SYSTEMS.push({ id:"xuong", name:"Hệ xương và khớp", english:"Skeletal", icon:"bone", color:"#cbd5e1", status:"open", desc:"Bộ xương và các khớp.", lessonRoute:"#/bai-hoc/xuong-tong-quan", builtin:true });
  DEFAULT_MODELS.push(...(window.Curriculum?.models || []));

  const DEFAULT_SYSTEM_CONFIG = {
    siteName: "AnomAR",
    siteSub: "Học giải phẫu các hệ cơ quan",
    bannerEnabled: false,
    bannerType: "info",
    bannerText: "",
    allowRegistration: true,
    allowAdminRegistration: true,
    allowGuestQuiz: true,
    showDemoHints: true,
    defaultQuizCount: 20,
    autoRotate3D: true,
  };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }
  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  /* ---------- Tài khoản demo mẫu ---------- */
  function seedUsers() {
    const now = Date.now();
    const day = 24 * 3600 * 1000;
    const existing = read(KEYS.users, null);
    if (existing && Array.isArray(existing) && existing.length) {
      let changed = false;
      const defaults = {
        "u-sv-demo": { code: "2151060001", university: "Đại Học Thủy Lợi", className: "67ANM1", major: "Y đa khoa", status: "active" },
        "u-gv-demo": { code: "GV001", university: "Đại Học Thủy Lợi", className: "Bộ môn Giải phẫu", major: "Giải phẫu học", status: "active" },
      };
      existing.forEach((u) => {
        if (!u.status) { u.status = "active"; changed = true; }
        const def = defaults[u.id];
        if (def) {
          Object.keys(def).forEach((k) => {
            if (!u[k]) { u[k] = def[k]; changed = true; }
          });
        }
      });
      if (!existing.some((u) => u.role === "admin")) {
        existing.push({
          id: "u-admin-demo",
          name: "Quản trị Hệ thống",
          email: "admin.anatomar@gmail.com",
          code: "AD001",
          university: "Đại Học Thủy Lợi",
          className: "Phòng Quản trị HT",
          major: "Quản trị hệ thống",
          password: "123456",
          role: "admin",
          status: "active",
          createdAt: now - 45 * day,
        });
        changed = true;
      }
      if (changed) write(KEYS.users, existing);
      return;
    }

    const users = [
      {
        id: "u-sv-demo",
        name: "Nguyễn Văn An",
        email: "anatomar@gmail.com",
        code: "2151060001",
        university: "Đại Học Thủy Lợi",
        className: "67ANM1",
        major: "Y đa khoa",
        password: "123456",
        role: "student",
        status: "active",
        createdAt: now - 14 * day,
      },
      {
        id: "u-gv-demo",
        name: "TS. Trần Thị Bình",
        email: "giangvien.anatomar@gmail.com",
        code: "GV001",
        university: "Đại Học Thủy Lợi",
        className: "Bộ môn Giải phẫu",
        major: "Giải phẫu học",
        password: "123456",
        role: "teacher",
        status: "active",
        createdAt: now - 30 * day,
      },
      {
        id: "u-admin-demo",
        name: "Quản trị Hệ thống",
        email: "admin.anatomar@gmail.com",
        code: "AD001",
        university: "Đại Học Thủy Lợi",
        className: "Phòng Quản trị HT",
        major: "Quản trị hệ thống",
        password: "123456",
        role: "admin",
        status: "active",
        createdAt: now - 45 * day,
      },
    ];
    write(KEYS.users, users);
    /* Tiến độ mẫu để các màn hình của tài khoản demo không trống */
    write(KEYS.progressPrefix + "u-sv-demo", {
      readLessons: { "tong-quan": now - 6 * day, tim: now - 4 * day, "dong-mach": now - 2 * day },
      quizHistory: [
        { setId: "tong-quan", setTitle: "Tổng quan hệ tuần hoàn", correct: 11, total: 15, at: now - 5 * day, durationSec: 302 },
        { setId: "tim", setTitle: "Tim", correct: 14, total: 20, at: now - 3 * day, durationSec: 471 },
        { setId: "tim", setTitle: "Tim", correct: 17, total: 20, at: now - 1 * day, durationSec: 388 },
        { setId: "dong-mach", setTitle: "Động mạch", correct: 15, total: 20, at: now - 1 * day, durationSec: 415 },
      ],
    });
  }

  /* ---------- Phiên đăng nhập ---------- */
  function currentUser() {
    const sessionId = read(KEYS.session, null);
    if (!sessionId) return null;
    const user = read(KEYS.users, []).find((u) => u.id === sessionId) || null;
    if (user && user.status === "locked") {
      localStorage.removeItem(KEYS.session);
      return null;
    }
    return user;
  }
  function login(identifier, password) {
    const query = String(identifier || "").trim().toLowerCase();
    const user = read(KEYS.users, []).find((u) => {
      const matchEmail = (u.email || "").toLowerCase() === query;
      const matchCode = u.code && u.code.toLowerCase() === query;
      return matchEmail || matchCode;
    });
    if (!user) return { ok: false, message: "Không tìm thấy tài khoản với Gmail hoặc MSV/MGV này." };
    if (user.status === "locked") {
      return { ok: false, message: "Tài khoản này đang bị khóa bởi Quản trị viên." };
    }
    if (user.password !== password) return { ok: false, message: "Mật khẩu không đúng." };
    write(KEYS.session, user.id);
    return { ok: true, user };
  }
  function normalizeRole(role) {
    return ["student", "teacher", "admin"].includes(role) ? role : "student";
  }
  function register({ name, email, password, role, university, className, code, major, studyYear }) {
    const cfg = getSystemConfig();
    if (!cfg.allowRegistration) {
      return { ok: false, message: "Chức năng đăng ký hiện đang tạm khóa bởi Quản trị viên." };
    }
    const safeRole = normalizeRole(role);
    if (safeRole === "admin" && !cfg.allowAdminRegistration) {
      return { ok: false, message: "Hệ thống hiện chỉ cho phép Quản trị viên cấp tài khoản quản trị." };
    }
    const users = read(KEYS.users, []);
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanCode = String(code || "").trim().toUpperCase();
    if (users.some((u) => (u.email || "").toLowerCase() === cleanEmail)) {
      return { ok: false, message: "Gmail này đã được đăng ký." };
    }
    if (cleanCode && users.some((u) => u.code && u.code.toUpperCase() === cleanCode)) {
      return { ok: false, message: "MSV / MGV này đã tồn tại trong hệ thống." };
    }
    const user = {
      id: "u-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      name: String(name || "").trim(),
      email: cleanEmail,
      code: cleanCode,
      university: String(university || "").trim(),
      className: String(className || "").trim(),
      major: String(major || "").trim(),
      studyYear: String(studyYear || "").trim(),
      password,
      role: safeRole,
      status: "active",
      createdAt: Date.now(),
    };
    users.push(user);
    write(KEYS.users, users);
    write(KEYS.session, user.id);
    return { ok: true, user };
  }
  function logout() {
    localStorage.removeItem(KEYS.session);
  }
  function allUsers() {
    return read(KEYS.users, []);
  }

  /* ---------- Quản trị tài khoản (Admin) ---------- */
  function createUser(payload) {
    const users = read(KEYS.users, []);
    const cleanEmail = String(payload.email || "").trim().toLowerCase();
    const cleanCode = String(payload.code || "").trim().toUpperCase();
    if (users.some((u) => (u.email || "").toLowerCase() === cleanEmail)) {
      return { ok: false, message: "Gmail này đã tồn tại." };
    }
    if (cleanCode && users.some((u) => u.code && u.code.toUpperCase() === cleanCode)) {
      return { ok: false, message: "MSV / MGV này đã tồn tại." };
    }
    const user = {
      id: "u-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      name: String(payload.name || "").trim(),
      email: cleanEmail,
      code: cleanCode,
      university: String(payload.university || "").trim(),
      className: String(payload.className || "").trim(),
      major: String(payload.major || "").trim(),
      password: payload.password || "123456",
      role: normalizeRole(payload.role),
      status: payload.status === "locked" ? "locked" : "active",
      createdAt: Date.now(),
    };
    users.push(user);
    write(KEYS.users, users);
    return { ok: true, user };
  }
  function updateUser(userId, patch) {
    const users = read(KEYS.users, []);
    const idx = users.findIndex((u) => u.id === userId);
    if (idx < 0) return { ok: false, message: "Không tìm thấy tài khoản." };
    const cleanEmail = patch.email !== undefined ? String(patch.email).trim().toLowerCase() : users[idx].email;
    const cleanCode = patch.code !== undefined ? String(patch.code).trim().toUpperCase() : (users[idx].code || "");
    if (users.some((u) => u.id !== userId && (u.email || "").toLowerCase() === cleanEmail)) {
      return { ok: false, message: "Gmail này đang thuộc tài khoản khác." };
    }
    if (cleanCode && users.some((u) => u.id !== userId && u.code && u.code.toUpperCase() === cleanCode)) {
      return { ok: false, message: "MSV / MGV này đang thuộc tài khoản khác." };
    }
    const current = currentUser();
    const nextRole = patch.role !== undefined ? normalizeRole(patch.role) : users[idx].role;
    const nextStatus = patch.status !== undefined ? patch.status : (users[idx].status || "active");
    if (current && current.id === userId && (nextRole !== "admin" || nextStatus === "locked")) {
      return { ok: false, message: "Không thể tự hạ quyền hoặc tự khóa tài khoản đang đăng nhập." };
    }
    users[idx] = Object.assign({}, users[idx], {
      name: patch.name !== undefined ? String(patch.name).trim() : users[idx].name,
      email: cleanEmail,
      code: cleanCode,
      university: patch.university !== undefined ? String(patch.university).trim() : (users[idx].university || ""),
      className: patch.className !== undefined ? String(patch.className).trim() : (users[idx].className || ""),
      major: patch.major !== undefined ? String(patch.major).trim() : (users[idx].major || ""),
      role: nextRole,
      status: nextStatus,
      password: patch.password ? patch.password : users[idx].password,
    });
    write(KEYS.users, users);
    return { ok: true, user: users[idx] };
  }
  function toggleUserStatus(userId) {
    const users = read(KEYS.users, []);
    const target = users.find((u) => u.id === userId);
    if (!target) return { ok: false, message: "Không tìm thấy tài khoản." };
    const nextStatus = target.status === "locked" ? "active" : "locked";
    return updateUser(userId, { status: nextStatus });
  }
  function deleteUser(userId) {
    const current = currentUser();
    if (current && current.id === userId) {
      return { ok: false, message: "Không thể xóa chính tài khoản đang đăng nhập." };
    }
    const users = read(KEYS.users, []);
    const next = users.filter((u) => u.id !== userId);
    if (next.length === users.length) return { ok: false, message: "Không tìm thấy tài khoản." };
    write(KEYS.users, next);
    localStorage.removeItem(KEYS.progressPrefix + userId);
    return { ok: true };
  }

  /* ---------- Quản trị hệ cơ quan ---------- */
  function getOrganSystems() {
    const saved = read(KEYS.organSystems, null);
    if (saved && Array.isArray(saved) && saved.length) {
      const list = saved.map((s) => {
        if (s.builtin && s.id === "than-kinh" && s.name.includes("Tiết niệu")) return Object.assign({}, s, curriculumSystems.find(x=>x.id===s.id));
          if (s.builtin && s.id === "van-dong" && s.name.includes("Xương khớp")) return Object.assign({}, s, movement);
        return s;
      });
      DEFAULT_ORGAN_SYSTEMS.forEach((s) => { if (!list.some(x=>x.id===s.id)) list.push(Object.assign({}, s)); });
      return list;
    }
    return DEFAULT_ORGAN_SYSTEMS.map((s) => Object.assign({}, s));
  }
  function saveOrganSystem(item) {
    const list = getOrganSystems();
    const idx = list.findIndex((s) => s.id === item.id);
    const clean = {
      id: item.id || ("sys-" + Date.now().toString(36)),
      name: String(item.name || "").trim(),
      english: String(item.english || "").trim(),
      icon: item.icon || "heart",
      color: item.color || "#38bdf8",
      status: ["open", "soon", "hidden"].includes(item.status) ? item.status : "soon",
      desc: String(item.desc || "").trim(),
      lessonRoute: String(item.lessonRoute || "#/co-quan-3d").trim(),
      mapRoute: item.mapRoute || "",
      modelRoute: item.modelRoute || "",
      builtin: Boolean(item.builtin),
    };
    if (idx >= 0) list[idx] = Object.assign({}, list[idx], clean);
    else list.push(clean);
    write(KEYS.organSystems, list);
    return clean;
  }
  function deleteOrganSystem(id) {
    const list = getOrganSystems();
    const target = list.find((s) => s.id === id);
    if (target && target.builtin) {
      return { ok: false, message: "Hệ cơ quan mặc định không thể xóa hẳn — bạn có thể chuyển sang trạng thái Ẩn." };
    }
    write(KEYS.organSystems, list.filter((s) => s.id !== id));
    return { ok: true };
  }
  function resetOrganSystems() {
    localStorage.removeItem(KEYS.organSystems);
  }

  /* ---------- Quản trị thư viện mô hình 3D ---------- */
  function getModelsLibrary() {
    const saved = read(KEYS.modelsLibrary, null);
    if (saved && Array.isArray(saved) && saved.length) {
      return saved.concat([...DEFAULT_MODELS.filter(m=>m.key==="alveoli"), ...(window.Curriculum?.models || [])].filter(m=>!saved.some(x=>x.key===m.key)).map(m=>Object.assign({},m)));
    }
    return DEFAULT_MODELS.map((m) => Object.assign({}, m, { facts: m.facts.slice() }));
  }
  function saveModelItem(item) {
    const list = getModelsLibrary();
    const cleanKey = String(item.key || "").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "") || ("m-" + Date.now().toString(36));
    const idx = list.findIndex((m) => m.key === cleanKey);
    const clean = {
      key: cleanKey,
      icon: String(item.icon || "🧬").trim(),
      name: String(item.name || "").trim(),
      file: String(item.file || "").trim(),
      url: String(item.url || ("assets/models/" + String(item.file || "").trim())).trim(),
      lesson: String(item.lesson || "").trim(),
      size: String(item.size || "Tùy chỉnh").trim(),
      height: Number(item.height) > 0 ? Number(item.height) : 3.5,
      centerY: Number(item.centerY) || 0,
      roughness: item.roughness == null ? 0.6 : Math.min(1, Math.max(0.05, Number(item.roughness))),
      heavy: Boolean(item.heavy),
      visible: item.visible !== false,
      builtin: idx >= 0 ? Boolean(list[idx].builtin) : Boolean(item.builtin),
      desc: String(item.desc || "").trim(),
      facts: Array.isArray(item.facts) ? item.facts.filter(Boolean) : [],
    };
    if (idx >= 0) list[idx] = Object.assign({}, list[idx], clean);
    else list.push(clean);
    write(KEYS.modelsLibrary, list);
    return clean;
  }
  function deleteModelItem(key) {
    const list = getModelsLibrary();
    const target = list.find((m) => m.key === key);
    if (target && target.builtin) {
      return { ok: false, message: "Mô hình gốc không thể xóa — bạn có thể tắt hiển thị." };
    }
    write(KEYS.modelsLibrary, list.filter((m) => m.key !== key));
    return { ok: true };
  }
  function resetModelsLibrary() {
    localStorage.removeItem(KEYS.modelsLibrary);
  }

  /* ---------- Cấu hình hệ thống ---------- */
  function getSystemConfig() {
    const cfg = Object.assign({}, DEFAULT_SYSTEM_CONFIG, read(KEYS.systemConfig, {}));
    if (cfg.siteName === "AnatomAR" && cfg.siteSub === "Giải phẫu hệ tuần hoàn") {
      cfg.siteName = DEFAULT_SYSTEM_CONFIG.siteName;
      cfg.siteSub = DEFAULT_SYSTEM_CONFIG.siteSub;
    }
    return cfg;
  }
  function saveSystemConfig(patch) {
    const next = Object.assign({}, getSystemConfig(), patch);
    write(KEYS.systemConfig, next);
    return next;
  }
  function resetSystemConfig() {
    localStorage.removeItem(KEYS.systemConfig);
    return getSystemConfig();
  }
  function exportAllData() {
    return {
      exportedAt: new Date().toISOString(),
      systemConfig: getSystemConfig(),
      organSystems: getOrganSystems(),
      modelsLibrary: getModelsLibrary(),
      users: allUsers().map(({ password, ...rest }) => rest),
      customQuestions: read(KEYS.customQuestions, []),
      lessonOverrides: read(KEYS.lessonOverrides, {}),
    };
  }
  function resetAllDemoData() {
    Object.keys(localStorage).forEach((k) => {
      if (k.startsWith("anatomar_")) localStorage.removeItem(k);
    });
    function migrateSchema() {
    const ver = read(KEYS.schemaVer, 1);
    if (ver >= 2) return;
    const savedSys = read(KEYS.organSystems, null);
    if (Array.isArray(savedSys) && savedSys.length) {
      const defMap = Object.fromEntries(DEFAULT_ORGAN_SYSTEMS.map((s) => [s.id, s]));
      let changed = false;
      savedSys.forEach((s, i) => {
        const d = defMap[s.id];
        if (d && s.builtin && s.status === "soon" && d.status === "open") {
          savedSys[i] = Object.assign({}, d);
          changed = true;
        }
      });
      if (changed) write(KEYS.organSystems, savedSys);
    }
    const savedModels = read(KEYS.modelsLibrary, null);
    if (Array.isArray(savedModels) && savedModels.length) {
      let mChanged = false;
      DEFAULT_MODELS.forEach((dm) => {
        if (!savedModels.some((x) => x.key === dm.key)) {
          savedModels.push(Object.assign({}, dm, { facts: dm.facts.slice() }));
          mChanged = true;
        }
      });
      if (mChanged) write(KEYS.modelsLibrary, savedModels);
    }
    write(KEYS.schemaVer, 2);
  }

  seedUsers();
  migrateSchema();
  }

  /* ---------- Tiến độ học tập (theo từng tài khoản) ---------- */
  function progressKey() {
    const user = currentUser();
    return KEYS.progressPrefix + (user ? user.id : "guest");
  }
  function getProgress() {
    return read(progressKey(), { readLessons: {}, quizHistory: [] });
  }
  function saveProgress(p) {
    write(progressKey(), p);
  }
  function markLessonRead(lessonId) {
    const p = getProgress();
    p.readLessons[lessonId] = Date.now();
    saveProgress(p);
  }
  function isLessonRead(lessonId) {
    return Boolean(getProgress().readLessons[lessonId]);
  }
  function addQuizResult(result) {
    const p = getProgress();
    const now = new Date().toISOString();
    p.quizHistory.push({ ...result, id: "attempt-" + Date.now().toString(36) + Math.random().toString(36).slice(2,7),
      userId: currentUser()?.id || "guest", createdAt: now, updatedAt: now });
    /* Giữ tối đa 100 lượt gần nhất */
    if (p.quizHistory.length > 100) p.quizHistory = p.quizHistory.slice(-100);
    saveProgress(p);
  }
  function bestScore(setId) {
    const runs = getProgress().quizHistory.filter((r) => r.setId === setId);
    if (!runs.length) return null;
    return runs.reduce((best, r) => (r.correct / r.total > best.correct / best.total ? r : best));
  }
  function resetProgress() {
    saveProgress({ readLessons: {}, quizHistory: [], knownFlashcards: {} });
  }
  function getFlashcardKnown() {
    const p = getProgress();
    return p.knownFlashcards || {};
  }
  function setFlashcardKnown(cardId, known) {
    const p = getProgress();
    p.knownFlashcards = p.knownFlashcards || {};
    if (known) p.knownFlashcards[cardId] = Date.now();
    else delete p.knownFlashcards[cardId];
    p.flashcardMarkers = p.flashcardMarkers || {};
    if (known) {
      const now = new Date().toISOString();
      const userId = currentUser()?.id || "guest";
      p.flashcardMarkers[cardId] = { id: "marker-" + userId + "-" + cardId, userId, cardId,
        createdAt: p.flashcardMarkers[cardId]?.createdAt || now, updatedAt: now };
    } else delete p.flashcardMarkers[cardId];
    saveProgress(p);
  }
  function resetFlashcards() {
    const p = getProgress();
    p.knownFlashcards = {};
    p.flashcardMarkers = {};
    saveProgress(p);
  }
  /* Đọc tiến độ của một userId bất kỳ (cho trang giảng viên demo) */
  function progressOf(userId) {
    return read(KEYS.progressPrefix + userId, { readLessons: {}, quizHistory: [] });
  }
  function saveProgressOf(userId, progress) {
    write(KEYS.progressPrefix + userId, progress);
  }

  /* ---------- Câu hỏi giảng viên bổ sung (demo) ---------- */
  function getCustomQuestions(setId) {
    const all = read(KEYS.customQuestions, []);
    return setId ? all.filter((q) => q.setId === setId) : all;
  }
  function addCustomQuestion(setId, question) {
    const all = read(KEYS.customQuestions, []);
    const item = Object.assign({ id: "cq-" + Date.now().toString(36), setId, custom: true }, question);
    all.push(item);
    write(KEYS.customQuestions, all);
    return item;
  }
  function deleteCustomQuestion(id) {
    write(KEYS.customQuestions, read(KEYS.customQuestions, []).filter((q) => q.id !== id));
  }

  /* ---------- Chỉnh sửa mô tả bài học (demo giảng viên) ---------- */
  function getLessonOverrides() {
    return read(KEYS.lessonOverrides, {});
  }
  function setLessonOverride(lessonId, patch) {
    const all = getLessonOverrides();
    all[lessonId] = Object.assign(all[lessonId] || {}, patch);
    write(KEYS.lessonOverrides, all);
  }
  /* Bài học sau khi áp chỉnh sửa của giảng viên */
  function getLesson(lessonId) {
    const base = window.DATA_LESSONS.lessons.find((l) => l.id === lessonId);
    if (!base) return null;
    const override = getLessonOverrides()[lessonId] || {};
    return Object.assign({}, base, override);
  }
  function getAllLessons() {
    return window.DATA_LESSONS.lessons.map((l) => getLesson(l.id));
  }

  function migrateSchema() {
    const ver = read(KEYS.schemaVer, 1);
    if (ver >= 2) return;
    const savedSys = read(KEYS.organSystems, null);
    if (Array.isArray(savedSys) && savedSys.length) {
      const defMap = Object.fromEntries(DEFAULT_ORGAN_SYSTEMS.map((s) => [s.id, s]));
      let changed = false;
      savedSys.forEach((s, i) => {
        const d = defMap[s.id];
        if (d && s.builtin && s.status === "soon" && d.status === "open") {
          savedSys[i] = Object.assign({}, d);
          changed = true;
        }
      });
      if (changed) write(KEYS.organSystems, savedSys);
    }
    const savedModels = read(KEYS.modelsLibrary, null);
    if (Array.isArray(savedModels) && savedModels.length) {
      let mChanged = false;
      DEFAULT_MODELS.forEach((dm) => {
        if (!savedModels.some((x) => x.key === dm.key)) {
          savedModels.push(Object.assign({}, dm, { facts: dm.facts.slice() }));
          mChanged = true;
        }
      });
      if (mChanged) write(KEYS.modelsLibrary, savedModels);
    }
    write(KEYS.schemaVer, 2);
  }

  seedUsers();
  migrateSchema();

  return {
    currentUser, login, register, logout, allUsers,
    createUser, updateUser, toggleUserStatus, deleteUser,
    getOrganSystems, saveOrganSystem, deleteOrganSystem, resetOrganSystems,
    getModelsLibrary, saveModelItem, deleteModelItem, resetModelsLibrary,
    getSystemConfig, saveSystemConfig, resetSystemConfig, exportAllData, resetAllDemoData,
    getProgress, markLessonRead, isLessonRead, addQuizResult, bestScore, resetProgress, progressOf, saveProgressOf,
    getFlashcardKnown, setFlashcardKnown, resetFlashcards,
    getCustomQuestions, addCustomQuestion, deleteCustomQuestion,
    getLessonOverrides, setLessonOverride, getLesson, getAllLessons,
  };
})();
