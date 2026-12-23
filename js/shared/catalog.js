/* Danh mục học liệu và công cụ biên soạn. */
window.Catalog = (function () {
  const keys = ["bodySystems","organs","organModels","quizQuestions","flashcards"];
  const labels = { bodySystems:"Hệ cơ quan", organs:"Cơ quan", organModels:"Mô hình 3D", quizQuestions:"Câu hỏi", flashcards:"Flashcard" };
  const localKey = "anatomar_catalog_local";
  let db = null, remote = false, remoteIds = {}, kind = "organs", selected = "", query = "", page = 0;
  const esc = s => window.Views.esc(String(s ?? ""));
  const clone = x => JSON.parse(JSON.stringify(x));
  const uid = () => "item-" + Date.now().toString(36) + Math.random().toString(36).slice(2,8);
  function apply() {
    window.DATA_QUESTIONS.sets.forEach(set => {
      const questions = db.quizQuestions.filter(q => q.setId === set.id);
      set.questions.splice(0, set.questions.length, ...questions);
    });
    window.Flashcards.CARDS.splice(0, window.Flashcards.CARDS.length, ...db.flashcards);
  }
  async function init() {
    let source;
    if (location.protocol !== "file:") {
      try {
        const r = await fetch("/api/catalog");
        if (r.ok && (r.headers.get("content-type") || "").includes("application/json")) { source = await r.json(); remote = true; }
      } catch (_) {}
      if (!source) {
        try { const r = await fetch("db.json"); if (r.ok) source = await r.json(); } catch (_) {}
      }
    }
    if (!source) {
      const stamp = "2026-01-01T00:00:00.000Z";
      const record = (x,id) => ({ ...x, id, createdAt:stamp, updatedAt:stamp });
      source = {
        bodySystems: window.Store.getOrganSystems().map(s => record(s,s.id)),
        organModels: window.Store.getModelsLibrary().map(m => record(m,m.key)),
        organs: [],
        quizQuestions: window.DATA_QUESTIONS.sets.flatMap(s => s.questions.map((q,i) => record({...q,setId:s.id},s.id+"-q"+(i+1)))),
        flashcards: window.Flashcards.CARDS.map(c => record(c,c.id))
      };
      source.organs = source.organModels.filter(m => ["heart","lungs","brain","liver","kidney","stomach","pancreas"].includes(m.key))
        .map(m => record({name:m.name,desc:m.desc,lesson:m.lesson,model:m.key},m.key));
    }
    db = Object.fromEntries(keys.map(k => [k, source[k] || []]));
    remoteIds = Object.fromEntries(keys.map(k => [k, new Set(db[k].map(x => x.id))]));
    if (!remote) {
      try {
        const saved = JSON.parse(localStorage.getItem(localKey) || "{}");
        keys.forEach(k => { if (Array.isArray(saved[k])) db[k] = saved[k]; });
      } catch (_) {}
    }
    if (!remote && !localStorage.getItem("anatomar_expanded_catalog_v1")) {
      // Bổ sung học liệu mới cho danh mục đã lưu từ phiên bản trước.
      const newLessons=new Set(["than-kinh-mat","than-kinh-tai","sinh-san-nam","sinh-san-nu","sinh-san-chu-ky"]);
      const addMissing=(k,items)=>items.forEach(row=>{if(!db[k].some(x=>x.id===row.id))db[k].push(row);});
      const stamp="2026-01-01T00:00:00.000Z";
      const record=(x,id)=>({...x,id,createdAt:stamp,updatedAt:stamp});
      addMissing("bodySystems",(window.Curriculum?.systems || []).filter(x=>x.id==="sinh-san").map(x=>record(x,x.id)));
      addMissing("organModels",window.Store.getModelsLibrary().filter(x=>x.key==="alveoli" || x.key.startsWith("reproductive-")).map(x=>record(x,x.key)));
      addMissing("quizQuestions",window.DATA_QUESTIONS.sets.filter(x=>newLessons.has(x.id)).flatMap(set=>set.questions.map((q,i)=>record({...q,setId:set.id},set.id+"-q"+(i+1)))));
      addMissing("flashcards",window.Flashcards.CARDS.filter(x=>newLessons.has(x.lesson)).map(x=>record(x,x.id)));
      addMissing("organs",(window.Curriculum?.models || []).filter(x=>x.key.startsWith("reproductive-")).map(x=>record({name:x.name,desc:x.desc,lesson:x.lesson,model:x.key},x.key)));
      localStorage.setItem("anatomar_expanded_catalog_v1", "1");
    }
    // Giữ những thay đổi danh mục đã có trong trình duyệt trước khi dùng Catalog.
    const legacy = {};
    if (!localStorage.getItem("anatomar_catalog_migrated")) {
      if (localStorage.getItem("anatomar_organ_systems")) legacy.bodySystems = window.Store.getOrganSystems();
      if (localStorage.getItem("anatomar_models_library")) legacy.organModels = window.Store.getModelsLibrary();
      localStorage.setItem("anatomar_catalog_migrated", "1");
    }
    let savedLegacy = {};
    try { savedLegacy = JSON.parse(localStorage.getItem("anatomar_catalog_legacy") || "{}"); } catch (_) {}
    Object.assign(savedLegacy, legacy);
    localStorage.setItem("anatomar_catalog_legacy", JSON.stringify(savedLegacy));
    Object.entries(savedLegacy).forEach(([k, rows]) => {
      rows.forEach(row => {
        const id = row.id || row.key, i = db[k].findIndex(x => x.id === id);
        if (i < 0) db[k].push({...row,id}); else db[k][i] = {...db[k][i],...row,id};
      });
    });
    try {
      const oldOrgans = JSON.parse(localStorage.getItem("anatomar_studio_organs") || "{}");
      Object.values(oldOrgans).forEach(row => {
        const i = db.organs.findIndex(x => x.id === row.id);
        if (i < 0) db.organs.push(row); else db.organs[i] = {...db.organs[i],...row};
      });
    } catch (_) {}
    bindStore();
    apply();
  }
  function bindStore() {
    const store = window.Store;
    [["bodySystems","getOrganSystems","saveOrganSystem","deleteOrganSystem","resetOrganSystems"],
     ["organModels","getModelsLibrary","saveModelItem","deleteModelItem","resetModelsLibrary"]].forEach(([k,get,save,del,reset]) => {
      const originalSave = store[save], originalDelete = store[del], originalReset = store[reset], originalGet = store[get];
      store[get] = () => clone(db[k]);
      store[save] = item => {
        const result = originalSave(item);
        const id = result.id || result.key;
        externalSave(k, id, {...item,...result,id});
        return result;
      };
      store[del] = id => {
        const result = originalDelete(id);
        if (result?.ok) externalDelete(k, id);
        return result;
      };
      store[reset] = () => {
        originalReset();
        const defaults = originalGet().map(x => ({...x,id:x.id || x.key}));
        db[k].slice().filter(x => !defaults.some(d => d.id === x.id)).forEach(x => externalDelete(k,x.id));
        defaults.forEach(x => externalSave(k,x.id,x));
      };
    });
  }
  function update(k, item, remove) {
    const i = db[k].findIndex(x => x.id === item.id);
    if (remove) { if (i >= 0) db[k].splice(i,1); }
    else if (i < 0) db[k].push(item); else db[k][i] = item;
    try {
      const legacy = JSON.parse(localStorage.getItem("anatomar_catalog_legacy") || "{}");
      if (legacy[k]) {
        legacy[k] = legacy[k].filter(x => (x.id || x.key) !== item.id);
        localStorage.setItem("anatomar_catalog_legacy", JSON.stringify(legacy));
      }
    } catch (_) {}
    if (k === "organs") {
      try {
        const legacy = JSON.parse(localStorage.getItem("anatomar_studio_organs") || "{}");
        delete legacy[item.id];
        localStorage.setItem("anatomar_studio_organs",JSON.stringify(legacy));
      } catch (_) {}
    }
    if (!remote) localStorage.setItem(localKey, JSON.stringify(db));
    if (k === "quizQuestions" || k === "flashcards") apply();
  }
  async function request(method, k, id, data) {
    if (!remote) return data;
    const r = await fetch("/api/catalog/" + k + (id ? "/" + encodeURIComponent(id) : ""), {
      method, headers: {"Content-Type":"application/json"}, ...(data ? {body:JSON.stringify(data)} : {})
    });
    if (!r.ok) throw new Error("Không lưu được học liệu trên máy chủ.");
    const result = await r.json();
    if (method === "POST") remoteIds[k].add(result.id);
    if (method === "DELETE") remoteIds[k].delete(id);
    return result;
  }
  function externalSave(k, id, data) {
    const old = db[k].find(x => x.id === id), now = new Date().toISOString();
    const item = {...data,id,createdAt:old?.createdAt || now,updatedAt:now};
    update(k,item,false);
    const exists = remote && remoteIds[k].has(id);
    request(exists ? "PUT" : "POST",k,exists ? id : "",item).catch(() => window.App?.toast("Chưa đồng bộ được học liệu lên máy chủ.","warn"));
  }
  function externalDelete(k, id) {
    update(k,{id},true);
    if (remoteIds[k].has(id)) request("DELETE",k,id).catch(() => window.App?.toast("Chưa đồng bộ được thay đổi lên máy chủ.","warn"));
  }
  async function save(k, id, data) {
    const old = db[k].find(x => x.id === id), now = new Date().toISOString();
    const newId = id || uid();
    const item = {...old,...data,id:newId,createdAt:old?.createdAt || now,updatedAt:now};
    if (k === "organModels") item.key = newId;
    const exists = remote && remoteIds[k].has(newId);
    const saved = await request(exists ? "PUT" : "POST",k,exists ? newId : "",item);
    update(k,remote ? saved : item,false);
  }
  async function remove(k, id) {
    if (remote && remoteIds[k].has(id)) await request("DELETE",k,id);
    update(k,{id},true);
  }
  const fields = {
    bodySystems:[["name","Tên hệ"],["english","Tên tiếng Anh"],["desc","Mô tả","area"],["color","Màu","color"],["status","Trạng thái","status"],["lessonRoute","Đường dẫn bài"]],
    organs:[["name","Tên cơ quan"],["desc","Mô tả","area"],["lesson","Bài học","lesson"],["model","Mô hình","model"]],
    organModels:[["name","Tên mô hình"],["url","Đường dẫn tệp GLB"],["lesson","Bài học","lesson"],["desc","Mô tả","area"],["height","Chiều cao","number"],["visible","Hiển thị","bool"]],
    quizQuestions:[["setId","Bộ câu hỏi","set"],["q","Câu hỏi","area"],["a","Các lựa chọn, mỗi dòng một đáp án","lines"],["c","Số thứ tự đáp án đúng (bắt đầu từ 1)","number"],["e","Giải thích","area"]],
    flashcards:[["title","Mặt trước"],["deck","Hệ cơ quan","deck"],["lesson","Bài học","lesson"],["hint","Gợi ý"],["pos","Vị trí","area"],["fn","Chức năng","area"],["tip","Ghi nhớ","area"]]
  };
  function options(type) {
    if (type === "lesson") return window.Store.getAllLessons().map(l => [l.id,l.name]);
    if (type === "model") return [["","Chưa liên kết"],...db.organModels.map(m => [m.id,m.name])];
    if (type === "set") return window.DATA_QUESTIONS.sets.map(s => [s.id,s.title]);
    if (type === "deck") return window.Flashcards.DECKS.filter(d => d.id !== "all").map(d => [d.id,d.label]);
    if (type === "status") return [["open","Đang mở"],["soon","Chuẩn bị"],["hidden","Ẩn"]];
    if (type === "bool") return [["true","Có"],["false","Không"]];
    return null;
  }
  function field([key,label,type], item) {
    let value = item[key] ?? "";
    if (key === "c") value = value === "" ? 1 : Number(value)+1;
    if (type === "lines") value = Array.isArray(value) ? value.join("\n") : value;
    const opts = options(type);
    const input = opts ? `<select name="${key}">${opts.map(([v,n]) => `<option value="${esc(v)}" ${String(value)===v ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>`
      : ["area","lines"].includes(type) ? `<textarea name="${key}" rows="3">${esc(value)}</textarea>`
      : `<input name="${key}" type="${type === "number" ? "number" : type === "color" ? "color" : "text"}" value="${esc(value || (type === "color" ? "#38bdf8" : value))}">`;
    return `<label>${label}${input}</label>`;
  }
  function editor() {
    const item = db[kind].find(x => x.id === selected) || {};
    const rows = db[kind].filter(x => JSON.stringify(x).toLowerCase().includes(query.toLowerCase()));
    const pages = Math.max(1,Math.ceil(rows.length/30)); page = Math.min(page,pages-1);
    return `<section class="card studio-panel"><h2>Biên soạn dữ liệu học liệu</h2>
      <p class="muted">Tạo, xem, sửa và xóa bản ghi. ${remote ? "Thay đổi được lưu vào db.json trên máy chủ." : "Đang lưu thay đổi trong trình duyệt."}</p>
      ${window.Store.currentUser()?.role === "admin" ? '<button id="exportCatalog" class="btn btn-ghost btn-sm">Xuất db.json</button>' : ""}
      <div class="form-grid-2"><label class="form-field">Danh mục <select id="catalogKind">${keys.map(k => `<option value="${k}" ${k===kind?"selected":""}>${labels[k]}</option>`).join("")}</select></label>
      <label class="form-field">Tìm bản ghi <input id="catalogSearch" value="${esc(query)}"></label></div>
      <form id="catalogForm" class="studio-form"><h3>${selected ? "Sửa bản ghi" : "Thêm bản ghi"}</h3>
      ${fields[kind].map(f => field(f,item)).join("")}
      <p id="catalogError" role="status"></p>
      <div class="studio-actions"><button class="btn btn-primary">Lưu</button><button type="button" id="catalogNew" class="btn btn-ghost">Tạo mới</button></div></form>
      <div class="studio-list">${rows.slice(page*30,page*30+30).map(x => `<article class="studio-note">
        <b>${esc(x.name || x.title || x.q || x.id)}</b>
        <div class="studio-actions"><button class="btn btn-ghost btn-sm" data-catalog-edit="${esc(x.id)}">Sửa</button>
        <button class="btn btn-danger-ghost btn-sm" data-catalog-delete="${esc(x.id)}">Xóa</button></div></article>`).join("") || "<p>Không có bản ghi.</p>"}</div>
      <div class="studio-actions"><button id="catalogPrev" class="btn btn-ghost" ${page===0?"disabled":""}>Trước</button>
      <span>${page+1}/${pages}</span><button id="catalogNext" class="btn btn-ghost" ${page+1>=pages?"disabled":""}>Sau</button></div>
    </section>`;
  }
  function mount(body) {
    const rerender = () => window.App.rerender();
    body.querySelector("#exportCatalog")?.addEventListener("click", () => {
      const snapshot = { version:1, ...clone(db), users:[], quizAttempts:[], memorizedMarkers:[] };
      const now = new Date().toISOString();
      window.Store.allUsers().forEach(u => {
        snapshot.users.push({ id:u.id, name:u.name, email:u.email, code:u.code, role:u.role, status:u.status,
          university:u.university, className:u.className, major:u.major, createdAt:u.createdAt || now, updatedAt:u.updatedAt || now });
        const p = window.Store.progressOf(u.id);
        (p.quizHistory || []).forEach((r,i) => {
          const stamp = r.createdAt || (r.at ? new Date(r.at).toISOString() : now);
          snapshot.quizAttempts.push({...r,id:r.id || "attempt-"+u.id+"-"+i,userId:u.id,createdAt:stamp,updatedAt:r.updatedAt || stamp});
        });
        Object.entries(p.knownFlashcards || {}).forEach(([cardId,at]) => {
          const stamp = Number.isFinite(Number(at)) ? new Date(Number(at)).toISOString() : now;
          snapshot.memorizedMarkers.push(p.flashcardMarkers?.[cardId] || {
            id:"marker-"+u.id+"-"+cardId,userId:u.id,cardId,createdAt:stamp,updatedAt:stamp
          });
        });
      });
      const url = URL.createObjectURL(new Blob([JSON.stringify(snapshot,null,2)],{type:"application/json"}));
      const a = document.createElement("a"); a.href=url; a.download="db.json"; a.click(); URL.revokeObjectURL(url);
    });
    body.querySelector("#catalogKind").onchange = e => { kind=e.target.value; selected=""; query=""; page=0; rerender(); };
    body.querySelector("#catalogSearch").onchange = e => { query=e.target.value; page=0; rerender(); };
    body.querySelector("#catalogNew").onclick = () => { selected=""; rerender(); };
    body.querySelector("#catalogPrev").onclick = () => { page--; rerender(); };
    body.querySelector("#catalogNext").onclick = () => { page++; rerender(); };
    body.querySelectorAll("[data-catalog-edit]").forEach(b => b.onclick = () => { selected=b.dataset.catalogEdit; rerender(); });
    body.querySelectorAll("[data-catalog-delete]").forEach(b => b.onclick = async () => {
      if (!confirm("Xóa bản ghi này khỏi danh mục?")) return;
      try { await remove(kind,b.dataset.catalogDelete); if (selected===b.dataset.catalogDelete) selected=""; rerender(); }
      catch (e) { window.App.toast(e.message,"warn"); }
    });
    body.querySelector("#catalogForm").onsubmit = async e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.currentTarget)), err = body.querySelector("#catalogError");
      for (const [key,,type] of fields[kind]) {
        if (type === "number") data[key] = Number(data[key]);
        if (type === "bool") data[key] = data[key] === "true";
      }
      if (kind === "quizQuestions") {
        data.a = String(data.a).split("\n").map(x => x.trim()).filter(Boolean); data.c--;
        if (!data.q.trim() || data.a.length < 2 || !Number.isInteger(data.c) || data.c<0 || data.c>=data.a.length) { err.textContent="Kiểm tra câu hỏi và đáp án đúng."; return; }
      } else if (!(data.name || data.title || "").trim()) { err.textContent="Nhập tên bản ghi."; return; }
      if (kind === "organModels" && (!(data.height > 0) || !data.url.trim())) { err.textContent="Nhập đường dẫn và chiều cao hợp lệ."; return; }
      try { await save(kind,selected,data); selected=""; window.App.toast("Đã lưu học liệu."); rerender(); }
      catch (ex) { err.textContent=ex.message; }
    };
  }
  function list(k) { return db ? clone(db[k] || []) : []; }
  return { init, editor, mount, list, save, remove };
})();
