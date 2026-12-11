/* ============================================================
   STORE — Lưu trữ phía trình duyệt (localStorage)
   ------------------------------------------------------------
   LƯU Ý DEMO: tài khoản, mật khẩu và tiến độ chỉ lưu trong
   trình duyệt của người dùng, KHÔNG mã hóa, KHÔNG đồng bộ máy
   chủ. Muốn dùng thật cần backend (API + cơ sở dữ liệu + băm
   mật khẩu + phiên đăng nhập). Xem about.html mục "Demo & thật".
   ============================================================ */

const Store = {
  KEYS: {
    users: "anatomar_users",
    session: "anatomar_session",
    customQ: "anatomar_custom_questions",
    progressPrefix: "anatomar_progress_",
  },

  /* ----- Đọc/ghi JSON an toàn ----- */
  read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* bộ nhớ đầy hoặc bị chặn */ }
  },

  /* ----- Tài khoản ----- */
  users() { return this.read(this.KEYS.users, []); },

  findUser(email) {
    return this.users().find((u) => u.email.toLowerCase() === String(email).toLowerCase()) || null;
  },

  register({ name, email, password, role }) {
    if (this.findUser(email)) return { ok: false, error: "Email này đã được đăng ký. Hãy đăng nhập hoặc dùng email khác." };
    const user = { name, email: email.toLowerCase(), password, role, createdAt: new Date().toISOString() };
    const users = this.users();
    users.push(user);
    this.write(this.KEYS.users, users);
    return { ok: true, user };
  },

  login(email, password) {
    const user = this.findUser(email);
    if (!user || user.password !== password) return { ok: false, error: "Email hoặc mật khẩu không đúng." };
    this.write(this.KEYS.session, { email: user.email });
    return { ok: true, user };
  },

  logout() { localStorage.removeItem(this.KEYS.session); },

  currentUser() {
    const session = this.read(this.KEYS.session, null);
    if (!session) return null;
    return this.findUser(session.email);
  },

  /* ----- Tiến độ học (theo từng tài khoản; khách dùng 'guest') ----- */
  progressKey() {
    const user = this.currentUser();
    return this.KEYS.progressPrefix + (user ? user.email : "guest");
  },
  progress() {
    return this.read(this.progressKey(), { read: [], history: [] });
  },
  saveProgress(p) { this.write(this.progressKey(), p); },

  markRead(lessonId) {
    const p = this.progress();
    if (!p.read.includes(lessonId)) {
      p.read.push(lessonId);
      this.saveProgress(p);
      return true;
    }
    return false;
  },
  unmarkRead(lessonId) {
    const p = this.progress();
    p.read = p.read.filter((id) => id !== lessonId);
    this.saveProgress(p);
  },
  isRead(lessonId) { return this.progress().read.includes(lessonId); },

  addResult(result) {
    const p = this.progress();
    p.history.unshift({ ...result, date: new Date().toISOString() });
    if (p.history.length > 200) p.history.length = 200;
    this.saveProgress(p);
  },
  clearHistory() {
    const p = this.progress();
    p.history = [];
    this.saveProgress(p);
  },
  bestScore(setId) {
    const runs = this.progress().history.filter((h) => h.setId === setId);
    if (!runs.length) return null;
    return Math.max(...runs.map((h) => Math.round((h.correct / h.total) * 100)));
  },

  /* ----- Câu hỏi giảng viên thêm (demo, lưu trình duyệt) ----- */
  customQuestions() { return this.read(this.KEYS.customQ, []); },
  addCustomQuestion(q) {
    const list = this.customQuestions();
    q.id = "custom-" + Date.now();
    q.custom = true;
    list.push(q);
    this.write(this.KEYS.customQ, list);
    return q;
  },
  removeCustomQuestion(id) {
    this.write(this.KEYS.customQ, this.customQuestions().filter((q) => q.id !== id));
  },

  /* ----- Dữ liệu mẫu ban đầu để các màn hình không trống ----- */
  seed() {
    if (this.read("anatomar_seeded", false)) return;
    const users = [
      { name: "Nguyễn Văn An", email: "sinhvien@anatomar.vn", password: "123456", role: "student", createdAt: "2026-11-20T08:00:00.000Z" },
      { name: "TS. Trần Thị Bình", email: "giangvien@anatomar.vn", password: "123456", role: "teacher", createdAt: "2026-11-18T08:00:00.000Z" },
    ];
    this.write(this.KEYS.users, users);

    /* Tiến độ mẫu của tài khoản sinh viên demo */
    const demoProgress = {
      read: ["tong-quan", "mau", "tim"],
      history: [
        { setId: "lesson-tong-quan", setName: "Tổng quan hệ tuần hoàn", total: 8, correct: 7, durationSec: 214, date: "2026-12-06T14:20:00.000Z" },
        { setId: "lesson-mau", setName: "Máu", total: 12, correct: 9, durationSec: 305, date: "2026-12-07T09:10:00.000Z" },
        { setId: "lesson-tim", setName: "Tim", total: 20, correct: 16, durationSec: 512, date: "2026-12-08T15:45:00.000Z" },
        { setId: "lesson-tim", setName: "Tim", total: 20, correct: 18, durationSec: 480, date: "2026-12-09T20:05:00.000Z" },
        { setId: "chapter-c1", setName: "Chương 1 · Tổng quan hệ tuần hoàn", total: 20, correct: 15, durationSec: 540, date: "2026-12-09T21:00:00.000Z" },
      ],
    };
    this.write(this.KEYS.progressPrefix + "sinhvien@anatomar.vn", demoProgress);
    this.write("anatomar_seeded", true);
  },
};

Store.seed();