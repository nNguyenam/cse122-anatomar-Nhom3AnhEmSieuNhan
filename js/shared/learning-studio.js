/* Công cụ biên soạn và đánh giá. Dữ liệu dùng chung trong trình duyệt. */
window.LearningStudio = (function () {
  const esc = s => window.Views.esc(String(s ?? ""));
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem("anatomar_studio_" + key)) ?? fallback; }
    catch (_) { return fallback; }
  };
  const write = (key, value) => localStorage.setItem("anatomar_studio_" + key, JSON.stringify(value));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const date = n => new Date(n).toLocaleDateString("vi-VN");
  const lessonOptions = id => window.Store.getAllLessons().map(l =>
    `<option value="${esc(l.id)}" ${l.id === id ? "selected" : ""}>${esc(l.name)}</option>`).join("");
  const lessonName = id => window.Store.getLesson(id)?.name || id;
  let selectedStudent = "", editingOrgan = "", svgLesson = "", draft = [], editingShape = -1, editingAttempt = null;

  function students(list) {
    if (!list.length) return '<div class="card empty-state">Chưa có sinh viên trong trình duyệt này.</div>';
    if (!list.some(s => s.id === selectedStudent)) selectedStudent = list[0].id;
    const s = list.find(x => x.id === selectedStudent);
    const p = window.Store.progressOf(s.id);
    const reads = Object.keys(p.readLessons || {});
    const runs = p.quizHistory || [];
    const notes = read("feedback", []).filter(n => n.studentId === s.id);
    const attempt = editingAttempt === null ? null : (runs[editingAttempt] || {});
    const avg = runs.length ? Math.round(runs.reduce((v, r) => v + (r.total ? r.correct / r.total * 100 : 0), 0) / runs.length) + "%" : "—";
    return `<div class="card studio-panel">
      <h2>Tiến độ và đánh giá sinh viên</h2>
      <label class="form-field">Chọn sinh viên
        <select id="studioStudent">${list.map(x => `<option value="${esc(x.id)}" ${x.id === s.id ? "selected" : ""}>${esc(x.name)} · ${esc(x.code || x.email)}</option>`).join("")}</select>
      </label>
      <div class="stat-cards">
        <div class="card stat-card"><b class="sc-value">${reads.length}/${window.Store.getAllLessons().length}</b><span class="sc-label">Bài đã đọc</span></div>
        <div class="card stat-card"><b class="sc-value">${runs.length}</b><span class="sc-label">Lượt trắc nghiệm</span></div>
        <div class="card stat-card"><b class="sc-value">${avg}</b><span class="sc-label">Điểm trung bình</span></div>
        <div class="card stat-card"><b class="sc-value">${Object.keys(p.knownFlashcards || {}).length}</b><span class="sc-label">Flashcard đã thuộc</span></div>
      </div>
      <details><summary>Bài đã đọc</summary><ul>${reads.map(id => `<li><a href="#/bai-hoc/${esc(id)}">${esc(lessonName(id))}</a></li>`).join("") || "<li>Chưa có</li>"}</ul></details>
      <details open><summary>Kết quả trắc nghiệm</summary>
        ${runs.map((r,i) => `<article class="studio-note">
          <b>${esc(window.DATA_QUESTIONS.sets.find(q => q.id === r.setId)?.title || r.setTitle || r.setId)}</b> · ${r.correct}/${r.total}
          <div class="studio-actions"><button class="btn btn-ghost btn-sm" data-attempt-edit="${i}">Sửa kết quả</button>
          <button class="btn btn-danger-ghost btn-sm" data-attempt-delete="${i}">Xóa lượt</button></div>
        </article>`).join("") || '<p class="muted">Chưa có lượt nào.</p>'}
        <button class="btn btn-ghost btn-sm" id="newAttempt">Ghi nhận kết quả</button>
        ${attempt ? `<form id="attemptForm" class="studio-form">
          <label>Bộ câu hỏi <select name="setId">${window.DATA_QUESTIONS.sets.map(q => `<option value="${esc(q.id)}" ${q.id===attempt.setId?"selected":""}>${esc(q.title)}</option>`).join("")}</select></label>
          <label>Số câu đúng <input name="correct" type="number" min="0" required value="${attempt.correct ?? 0}"></label>
          <label>Tổng số câu <input name="total" type="number" min="1" required value="${attempt.total ?? 10}"></label>
          <p id="attemptError" role="status"></p>
          <div class="studio-actions"><button class="btn btn-primary">Lưu kết quả</button><button type="button" id="cancelAttempt" class="btn btn-ghost">Hủy</button></div>
        </form>` : ""}
      </details>
      <form id="studioFeedback" class="studio-form">
        <h3>Gửi đánh giá</h3>
        <label>Điểm trên 10 <input name="grade" type="number" min="0" max="10" step="0.1" placeholder="Không bắt buộc"></label>
        <label>Nhận xét <textarea name="note" required rows="3" placeholder="Nhận xét và hướng ôn tập"></textarea></label>
        <button class="btn btn-primary">Lưu đánh giá</button>
      </form>
      <h3>Đánh giá đã lưu</h3>
      ${notes.map(n => `<article class="studio-note"><b>${esc(n.teacherName)} · ${date(n.time)}${n.grade !== "" ? " · " + esc(n.grade) + "/10" : ""}</b><p>${esc(n.note)}</p></article>`).join("") || '<p class="muted">Chưa có đánh giá.</p>'}
    </div>`;
  }
  function mountStudents(body) {
    body.querySelector("#studioStudent")?.addEventListener("change", e => {
      selectedStudent = e.target.value; editingAttempt = null; window.App.rerender();
    });
    body.querySelector("#newAttempt")?.addEventListener("click", () => { editingAttempt = -1; window.App.rerender(); });
    body.querySelector("#cancelAttempt")?.addEventListener("click", () => { editingAttempt = null; window.App.rerender(); });
    body.querySelectorAll("[data-attempt-edit]").forEach(b => b.addEventListener("click", () => {
      editingAttempt = Number(b.dataset.attemptEdit); window.App.rerender();
    }));
    body.querySelectorAll("[data-attempt-delete]").forEach(b => b.addEventListener("click", () => {
      if (!confirm("Xóa lượt kiểm tra này?")) return;
      const p = window.Store.progressOf(selectedStudent);
      p.quizHistory.splice(Number(b.dataset.attemptDelete),1);
      window.Store.saveProgressOf(selectedStudent,p); editingAttempt = null; window.App.rerender();
    }));
    body.querySelector("#attemptForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const f = new FormData(e.currentTarget), correct = Number(f.get("correct")), total = Number(f.get("total"));
      if (!Number.isInteger(correct) || !Number.isInteger(total) || correct > total || total < 1 || correct < 0) {
        body.querySelector("#attemptError").textContent = "Số câu đúng phải từ 0 đến tổng số câu."; return;
      }
      const p = window.Store.progressOf(selectedStudent), now = new Date().toISOString();
      p.quizHistory = p.quizHistory || [];
      const old = editingAttempt >= 0 ? p.quizHistory[editingAttempt] : null;
      const item = { ...old, id:old?.id || "attempt-"+uid(), userId:selectedStudent, setId:f.get("setId"), correct, total,
        at:old?.at || Date.now(), createdAt:old?.createdAt || now, updatedAt:now };
      if (old) p.quizHistory[editingAttempt] = item; else p.quizHistory.push(item);
      window.Store.saveProgressOf(selectedStudent,p); editingAttempt = null;
      window.App.toast("Đã lưu kết quả."); window.App.rerender();
    });
    body.querySelector("#studioFeedback")?.addEventListener("submit", e => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const note = String(f.get("note")).trim();
      if (!note) return;
      const teacher = window.Store.currentUser();
      const all = read("feedback", []);
      all.unshift({ studentId: selectedStudent, teacherName: teacher.name, grade: String(f.get("grade")), note, time: Date.now() });
      write("feedback", all); window.App.toast("Đã lưu đánh giá."); window.App.rerender();
    });
  }
  function studentFeedback() {
    const u = window.Store.currentUser();
    if (u?.role !== "student") return "";
    const notes = read("feedback", []).filter(n => n.studentId === u.id);
    return notes.length ? `<section class="card studio-panel"><h2>Nhận xét của giảng viên</h2>${notes.map(n =>
      `<article class="studio-note"><b>${esc(n.teacherName)} · ${date(n.time)}${n.grade !== "" ? " · " + esc(n.grade) + "/10" : ""}</b><p>${esc(n.note)}</p></article>`).join("")}</section>` : "";
  }

  function organList() {
    const saved = read("organs", {});
    const base = window.Store.getModelsLibrary().map(m => ({ id: m.key, name: m.name, desc: m.desc || "", lesson: m.lesson || "", model: m.key }));
    const catalog = window.Catalog?.list("organs") || [];
    const merged = base.map(o => saved[o.id] || o).concat(Object.values(saved).filter(o => !base.some(b => b.id === o.id)));
    return merged.map(o => catalog.find(c => c.id === o.id) || o).concat(catalog.filter(c => !merged.some(o => o.id === c.id)));
  }
  function organs() {
    const list = organList();
    const o = list.find(x => x.id === editingOrgan) || {};
    return `<div class="card studio-panel">
      <h2>Danh mục cơ quan</h2><p class="muted">Biên soạn thông tin và liên kết bài học, mô hình cho từng cơ quan.</p>
      <form id="organForm" class="studio-form">
        <h3>${o.id ? "Sửa cơ quan" : "Thêm cơ quan"}</h3>
        <label>Tên cơ quan <input name="name" required value="${esc(o.name || "")}"></label>
        <label>Mô tả <textarea name="desc" rows="3" required>${esc(o.desc || "")}</textarea></label>
        <label>Bài học <select name="lesson"><option value="">Chưa liên kết</option>${lessonOptions(o.lesson)}</select></label>
        <label>Mô hình 3D <select name="model"><option value="">Chưa liên kết</option>${window.Store.getModelsLibrary().map(m =>
          `<option value="${esc(m.key)}" ${m.key === o.model ? "selected" : ""}>${esc(m.name)}</option>`).join("")}</select></label>
        <div class="studio-actions"><button class="btn btn-primary">Lưu cơ quan</button><button type="button" class="btn btn-ghost" id="organCancel">Tạo mới</button></div>
      </form>
      <div class="studio-list">${list.map(x => `<article class="studio-note"><b>${esc(x.name)}</b><p>${esc(x.desc)}</p>
        <button class="btn btn-ghost btn-sm" data-organ-edit="${esc(x.id)}">Sửa</button></article>`).join("")}</div>
    </div>`;
  }
  function mountOrgans(body) {
    body.querySelector("#organCancel").addEventListener("click", () => { editingOrgan = ""; window.App.rerender(); });
    body.querySelectorAll("[data-organ-edit]").forEach(b => b.addEventListener("click", () => {
      editingOrgan = b.dataset.organEdit; window.App.rerender();
    }));
    body.querySelector("#organForm").addEventListener("submit", async e => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const name = String(f.get("name")).trim(), desc = String(f.get("desc")).trim();
      if (!name || !desc) return;
      const id = editingOrgan || "organ-" + uid();
      const data = { name, desc, lesson: f.get("lesson"), model: f.get("model") };
      if (window.Catalog) {
        try {
          await window.Catalog.save("organs", id, data);
          editingOrgan = ""; window.App.toast("Đã lưu cơ quan."); window.App.rerender();
        } catch (err) { window.App.toast(err.message, "warn"); }
        return;
      }
      const all = read("organs", {});
      all[id] = { id, name, desc, lesson: f.get("lesson"), model: f.get("model") };
      const existingModel = window.Store.getModelsLibrary().find(m => m.key === id);
      if (existingModel) window.Store.saveModelItem({ ...existingModel, name, desc, lesson: f.get("lesson") });
      write("organs", all); editingOrgan = ""; window.App.toast("Đã lưu cơ quan."); window.App.rerender();
    });
  }
  function organLinks() {
    const ids = Object.keys(read("organs", {}));
    const catalog = window.Catalog?.list("organs") || [];
    const list = catalog.concat(organList().filter(o => ids.includes(o.id) && !catalog.some(c => c.id === o.id)));
    if (!list.length) return "";
    return `<section class="card studio-panel"><h2>Cơ quan do giảng viên cập nhật</h2>
      ${list.map(o => `<article class="studio-note"><b>${esc(o.name)}</b><p>${esc(o.desc)}</p>
      ${o.lesson ? `<a href="#/bai-hoc/${esc(o.lesson)}">Xem bài học →</a> ` : ""}
      ${o.model ? `<a href="#/co-the-nguoi/organs/${esc(o.model)}">Xem mô hình 3D →</a>` : ""}</article>`).join("")}</section>`;
  }
  function lessonOrgans(id) {
    const catalog = window.Catalog?.list("organs") || [];
    const list = catalog.concat(Object.values(read("organs", {})).filter(o => !catalog.some(c => c.id === o.id))).filter(o => o.lesson === id);
    return list.length ? `<section class="card studio-panel"><h2>Cơ quan liên quan</h2>${list.map(o =>
      `<article class="studio-note"><b>${esc(o.name)}</b><p>${esc(o.desc)}</p>
      ${o.model ? `<a href="#/co-the-nguoi/organs/${esc(o.model)}">Xem mô hình 3D →</a>` : ""}</article>`).join("")}</section>` : "";
  }
  function svgForLesson(id) { return read("svg", {})[id] || null; }
  function num(n, fallback, min, max) { return Math.max(min, Math.min(max, Number.isFinite(Number(n)) ? Number(n) : fallback)); }
  function shapeMarkup(s, i) {
    const x = num(s.x, 150, 0, 580), y = num(s.y, 100, 0, 340);
    const w = num(s.w, 70, 8, 600 - x), h = num(s.h, 50, 8, 360 - y);
    const color = /^#[0-9a-f]{6}$/i.test(s.color) ? s.color : "#e07882";
    const shape = s.type === "ellipse"
      ? `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" fill="${color}"/>`
      : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${color}"/>`;
    return `<g class="svg-part" data-part="studio-${i}" tabindex="0" role="button" aria-label="${esc(s.name)}">${shape}<text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="12" fill="#172234" pointer-events="none">${i + 1}</text></g>`;
  }
  function svgMarkup(parts) {
    return `<svg viewBox="0 0 600 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ học liệu">${parts.map(shapeMarkup).join("")}</svg>`;
  }
  function syncDiagrams() {
    const saved = read("svg", {});
    Object.entries(saved).forEach(([id, parts]) => {
      window.Diagrams.PARTS_DB[id] = parts.map((s, i) => ({ id: "studio-" + i, name: s.name, pos: s.pos, fn: s.fn, color: /^#[0-9a-f]{6}$/i.test(s.color) ? s.color : "#e07882" }));
    });
  }
  function svgEditor() {
    if (!svgLesson) {
      svgLesson = window.Store.getAllLessons()[0]?.id || "";
      draft = (svgForLesson(svgLesson) || []).map(s => ({ ...s }));
    }
    const s = draft[editingShape] || { name: "", pos: "", fn: "", type: "ellipse", x: 100, y: 80, w: 100, h: 60, color: "#e07882" };
    return `<div class="card studio-panel">
      <h2>Dựng học liệu SVG</h2><p class="muted">Chọn bài học, thêm các hình và chú thích. Sơ đồ đã lưu xuất hiện trong bài học.</p>
      <label class="form-field">Bài học <select id="svgLesson">${lessonOptions(svgLesson)}</select></label>
      <div class="studio-grid">
        <div>
          <form id="shapeForm" class="studio-form">
            <h3>${editingShape < 0 ? "Thêm cấu trúc" : "Sửa cấu trúc"}</h3>
            <label>Tên <input name="name" required value="${esc(s.name)}"></label>
            <label>Vị trí <input name="pos" required value="${esc(s.pos)}"></label>
            <label>Chức năng <textarea name="fn" required rows="2">${esc(s.fn)}</textarea></label>
            <label>Hình <select name="type"><option value="ellipse" ${s.type === "ellipse" ? "selected" : ""}>Elip</option><option value="rect" ${s.type === "rect" ? "selected" : ""}>Chữ nhật</option></select></label>
            <div class="studio-coords">${[["x","Trái",580],["y","Trên",340],["w","Rộng",600],["h","Cao",360]].map(([k,l,max]) =>
              `<label>${l}<input name="${k}" type="number" min="${k === "x" || k === "y" ? 0 : 8}" max="${max}" required value="${s[k]}"></label>`).join("")}</div>
            <label>Màu <input name="color" type="color" value="${esc(s.color)}"></label>
            <div class="studio-actions"><button class="btn btn-primary">${editingShape < 0 ? "Thêm hình" : "Cập nhật hình"}</button>
              ${editingShape >= 0 ? '<button type="button" id="shapeCancel" class="btn btn-ghost">Hủy sửa</button>' : ""}</div>
          </form>
        </div>
        <div><div class="studio-preview">${svgMarkup(draft)}</div>
          <div class="studio-list">${draft.map((p,i) => `<article class="studio-note"><b>${i+1}. ${esc(p.name)}</b>
            <button class="btn btn-ghost btn-sm" data-shape-edit="${i}">Sửa</button>
            <button class="btn btn-danger-ghost btn-sm" data-shape-del="${i}">Xóa</button></article>`).join("") || '<p class="muted">Chưa có hình.</p>'}</div>
        </div>
      </div>
      <button class="btn btn-primary" id="saveSvg" ${draft.length ? "" : "disabled"}>Lưu vào bài học</button>
    </div>`;
  }
  function mountSvg(body) {
    body.querySelector("#svgLesson").addEventListener("change", e => {
      svgLesson = e.target.value; draft = (svgForLesson(svgLesson) || []).map(s => ({ ...s })); editingShape = -1; window.App.rerender();
    });
    body.querySelector("#shapeForm").addEventListener("submit", e => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.currentTarget));
      if (![f.name, f.pos, f.fn].every(x => x.trim())) return;
      if (editingShape < 0) draft.push(f); else draft[editingShape] = f;
      editingShape = -1; window.App.rerender();
    });
    body.querySelector("#shapeCancel")?.addEventListener("click", () => { editingShape = -1; window.App.rerender(); });
    body.querySelectorAll("[data-shape-edit]").forEach(b => b.addEventListener("click", () => { editingShape = Number(b.dataset.shapeEdit); window.App.rerender(); }));
    body.querySelectorAll("[data-shape-del]").forEach(b => b.addEventListener("click", () => { draft.splice(Number(b.dataset.shapeDel), 1); editingShape = -1; window.App.rerender(); }));
    body.querySelector("#saveSvg").addEventListener("click", () => {
      const all = read("svg", {}); all[svgLesson] = draft; write("svg", all); syncDiagrams();
      window.App.toast("Đã lưu học liệu SVG vào bài học.");
    });
  }
  return { students, mountStudents, studentFeedback, organs, mountOrgans, organLinks, lessonOrgans, svgForLesson, svgMarkup, syncDiagrams, svgEditor, mountSvg };
})();
