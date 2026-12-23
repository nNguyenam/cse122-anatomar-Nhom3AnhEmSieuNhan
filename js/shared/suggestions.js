/* Đề xuất học liệu từ khách và hộp thư tiếp nhận. */
window.Suggestions = (function () {
  const esc = s => window.Views.esc(String(s ?? ""));
  const types = { material: "Học liệu", lesson: "Bài học", system: "Hệ cơ quan" };
  const recipients = { teacher: "Giảng viên", admin: "Quản trị viên", both: "Cả hai" };
  const statuses = { pending: "Chờ xem", accepted: "Đã chấp nhận", rejected: "Đã từ chối" };
  const localKey = "anatomar_guest_suggestions";
  const local = () => {
    try { return JSON.parse(localStorage.getItem(localKey)) || []; } catch (_) { return []; }
  };
  let items = null, error = "", loading = false;
  const offline = location.protocol === "file:";
  async function api(method, data, id) {
    if (offline) {
      const list = local();
      if (method === "POST") list.unshift({ ...data, id: Date.now().toString(36) + Math.random().toString(36).slice(2), time: Date.now(), status: "pending" });
      if (method === "PATCH") {
        const item = list.find(x => x.id === id);
        if (!item) throw new Error("Không tìm thấy đề xuất.");
        Object.assign(item, data);
      }
      if (method !== "GET") localStorage.setItem(localKey, JSON.stringify(list));
      return method === "GET" ? list : [method === "POST" ? list[0] : list.find(x => x.id === id)];
    }
    const response = await fetch("/api/suggestions" + (id ? "/" + encodeURIComponent(id) : ""), {
      method, headers: { "Content-Type": "application/json" },
      ...(data ? { body: JSON.stringify(data) } : {})
    });
    if (!response.ok) throw new Error("Không kết nối được nơi tiếp nhận đề xuất.");
    const result = await response.json();
    if (!Array.isArray(result)) throw new Error("Máy chủ chưa hỗ trợ tiếp nhận đề xuất.");
    return result;
  }
  function form() {
    return `<section class="card studio-panel" id="guestSuggestions">
      <h2>Đề xuất học liệu</h2>
      <p class="muted">Gửi ý tưởng học liệu, bài học hoặc hệ cơ quan mới để giảng viên và quản trị viên xem xét.</p>
      <form id="suggestionForm" class="studio-form">
        <div class="form-grid-2">
          <label>Loại đề xuất <select name="type">${Object.entries(types).map(([k,v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>
          <label>Gửi đến <select name="recipient">${Object.entries(recipients).map(([k,v]) => `<option value="${k}" ${k === "both" ? "selected" : ""}>${v}</option>`).join("")}</select></label>
        </div>
        <label>Tiêu đề <input name="title" required maxlength="160" placeholder="Ví dụ: Bài học về hệ hô hấp"></label>
        <label>Nội dung đề xuất <textarea name="description" required maxlength="3000" rows="4" placeholder="Mô tả ý tưởng và nguồn tham khảo nếu có"></textarea></label>
        <button class="btn btn-primary">Gửi đề xuất</button>
        <p id="suggestionMessage" role="status"></p>
      </form>
      ${offline ? '<p class="small muted">Đang mở tệp trực tiếp. Đề xuất chỉ lưu trong trình duyệt này.</p>' : ""}
    </section>`;
  }
  function mountForm() {
    const el = document.getElementById("suggestionForm");
    if (!el) return;
    el.addEventListener("submit", async e => {
      e.preventDefault();
      const f = new FormData(el), title = String(f.get("title")).trim(), description = String(f.get("description")).trim();
      const message = document.getElementById("suggestionMessage"), button = el.querySelector("button");
      if (!title || !description) { message.textContent = "Vui lòng nhập tiêu đề và nội dung."; return; }
      button.disabled = true;
      try {
        await api("POST", { type: f.get("type"), recipient: f.get("recipient"), title, description });
        items = null;
        el.reset(); message.textContent = "Đã gửi đề xuất để xem xét.";
      } catch (err) { message.textContent = err.message; }
      finally { button.disabled = false; }
    });
  }
  function inbox() {
    const role = window.Store.currentUser()?.role;
    const visible = (items || []).filter(x => x.recipient === role || x.recipient === "both");
    return `<section class="card studio-panel">
      <div class="flex-between"><h2>Đề xuất từ khách</h2><button class="btn btn-ghost btn-sm" id="refreshSuggestions">Làm mới</button></div>
      ${error ? `<p role="status">${esc(error)}</p>` : items === null ? '<p role="status">Đang tải đề xuất…</p>' :
      visible.map(x => `<article class="studio-note">
        <span class="chip">${esc(types[x.type] || x.type)}</span> <span class="chip">${esc(statuses[x.status] || x.status)}</span>
        <h3>${esc(x.title)}</h3><p>${esc(x.description)}</p>
        <p class="small muted">${new Date(x.time).toLocaleDateString("vi-VN")} · Gửi đến ${esc(recipients[x.recipient])}</p>
        <div class="studio-actions">
          <button class="btn btn-ghost btn-sm" data-review="${esc(x.id)}" data-status="accepted">Chấp nhận</button>
          <button class="btn btn-ghost btn-sm" data-review="${esc(x.id)}" data-status="rejected">Từ chối</button>
        </div>
      </article>`).join("") || '<p class="muted">Chưa có đề xuất gửi đến bạn.</p>'}
    </section>`;
  }
  async function refresh() {
    if (loading) return;
    loading = true;
    try { items = await api("GET"); error = ""; }
    catch (err) { error = err.message; }
      finally {
        loading = false;
        if (document.getElementById("refreshSuggestions")) window.App.rerender();
      }
  }
  function mountInbox(body) {
    if (items === null && !error && !loading) refresh();
    body.querySelector("#refreshSuggestions")?.addEventListener("click", refresh);
    body.querySelectorAll("[data-review]").forEach(b => b.addEventListener("click", async () => {
      b.disabled = true;
      try {
        const [updated] = await api("PATCH", { status: b.dataset.status }, b.dataset.review);
        items = (items || []).map(x => x.id === updated.id ? updated : x);
        error = ""; window.App.toast("Đã cập nhật đề xuất."); window.App.rerender();
      } catch (err) { window.App.toast(err.message); b.disabled = false; }
    }));
  }
  return { form, mountForm, inbox, mountInbox };
})();
