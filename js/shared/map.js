/* ============================================================
 * AnatomAR — MAP: Bản đồ hệ tuần hoàn 3D thật (cardiovascular.glb)
 * ------------------------------------------------------------
 * Chỉ sử dụng file .glb thật do người dùng cung cấp:
 * assets/models/cardiovascular.glb (reworked_cardiovascular_system.glb).
 * Không dùng mô hình giả dựng bằng hình học đơn giản.
 * ============================================================ */

window.MapView = (function () {
  const E = window.Engine3D;
  const P = E.PAL;
  const esc = (s) => window.Views.esc(s);

  const REAL_ORGANS = [
    { id: "tim", lessonId: "tim", name: "Tim · 4 buồng", color: "#ff4d5e", kw: [["atrium", "ventricle", "papillary"]],
      pos: "Khoang trung thất — các mesh Right_atrium, Right_ventricle, Left_atrium, Left_ventricle trong file",
      fn: "Nửa phải nhận máu nghèo oxy đẩy lên phổi; nửa trái bơm máu giàu oxy đi toàn thân." },
    { id: "dong-mach-chu", lessonId: "tuan-hoan-he-thong", name: "Quai động mạch chủ", color: "#e11d48", kw: [["aortic arch"]],
      pos: "Node “Aortic arch” — chỗ tiếp nối giữa ĐM chủ lên và ĐM chủ xuống",
      fn: "Cho các nhánh lên đầu–cổ (thân cánh tay đầu, ĐM cảnh chung trái, ĐM dưới đòn trái)." },
    { id: "dong-mach-phoi", lessonId: "tuan-hoan-phoi", name: "Thân & nhánh ĐM phổi", color: "#7c9bff", kw: [["pulmonary trunk", "pulmonary artery", "lobar artery"]],
      pos: "Node “Root of pulmonary trunk”, “Pulmonary arteries”, các ĐM thuỳ trong phổi",
      fn: "Động mạch hiếm hoi chở máu NGHÈO oxy: từ thất phải lên phổi để nhận O₂." },
    { id: "tinh-mach-chu", lessonId: "tuan-hoan-he-thong", name: "Tĩnh mạch chủ trên", color: "#3b63e0", kw: [["superior vena cava"]],
      pos: "Node “Superior vena cava” — đổ vào nhĩ phải",
      fn: "Thu máu nghèo oxy từ đầu, cổ, hai tay và thành ngực trên về tim." },
    { id: "mach-nao", lessonId: "tuan-hoan-he-thong", name: "Động mạch cảnh lên não", color: "#fbbf24", kw: [["carotid"]],
      pos: "Node “Common carotid artery”, “Internal carotid artery”",
      fn: "Đường cấp máu chính cho não — thiếu oxy 3–5 phút là tổn thương không hồi phục." },
    { id: "cua-gan", lessonId: "mao-mach", name: "Tĩnh mạch cửa gan", color: "#c084fc", kw: [["portal vein", "hepatic portal"]],
      pos: "Node “Hepatic portal vein” — nối hệ tiêu hoá với gan",
      fn: "Máu giàu dinh dưỡng từ dạ dày, ruột, lách, tụy về gan xử lý trước khi về tim: mao mạch kép." },
    { id: "than", lessonId: "tuan-hoan-he-thong", name: "Động mạch thận", color: "#34d399", kw: [["renal artery"]],
      pos: "Node “Right renal artery”, “Left renal artery” — tách trực tiếp từ ĐM chủ bụng",
      fn: "Mang ~20–25% lượng máu tim tống mỗi phút đến cầu thận để lọc." },
    { id: "duoi", lessonId: "dong-mach", name: "Động mạch đùi", color: "#fb923c", kw: [["femoral artery"]],
      pos: "Node “Femoral artery” — continuation của ĐM ngoài chậu, ở tam giác đùi",
      fn: "Mạch lớn nuôi chi dưới; vị trí kinh điển để bắt mạch và đặt thông tim." },
  ];
  const realById = Object.fromEntries(REAL_ORGANS.map((o) => [o.id, o]));

  const PINS = {
    tim: [-0.3, -0.03], "dong-mach-chu": [0.18, 0.09], "dong-mach-phoi": [-0.16, 0.17],
    "tinh-mach-chu": [0.32, 0.03], "mach-nao": [0.16, 0.15], "cua-gan": [-0.3, -0.05],
    than: [0.3, -0.04], duoi: [-0.24, 0.02],
  };
  const FILTERS = [
    { id: "all", label: "💧 Tất cả mạch", keep: () => true },
    { id: "art", label: "🔴 Chỉ động mạch", keep: (p, m) => m === "artery" || m === "pulmonary_artery" },
    { id: "ven", label: "🔵 Chỉ tĩnh mạch", keep: (p, m) => m === "vein" || m === "pulmonary_vein" },
    { id: "pul", label: "🫁 Chỉ vòng phổi + tim", keep: (p, m) => m.indexOf("pulmonary") === 0 || m === "trapezius" || p.indexOf("heart") >= 0 },
  ];

  let state = { selected: null, filter: 0 };
  let viewer = null, stageEl = null, realRes = null;

  function organList() { return REAL_ORGANS; }
  function organById(id) { return realById[id]; }

  function render() {
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Mô hình .glb thật · cardiovascular.glb</span>
      <h1 class="page-title">Bản đồ hệ tuần hoàn</h1>
      <p class="page-desc">Mô hình giải phẫu mạch máu toàn thân thật (676 lưới). Kéo để xoay 3D, cuộn để phóng to, bấm vào chấm số hoặc tên mạch để xem vị trí, chức năng và lọc theo lớp mạch.</p>
    </div>
    <div class="map-layout">
      <div class="map-stage reveal" id="mapStage">
        <div class="map-toolbar" role="toolbar" aria-label="Công cụ bản đồ">
          <button class="btn btn-ghost btn-sm" id="zoomIn" aria-label="Phóng to">＋</button>
          <button class="btn btn-ghost btn-sm" id="zoomOut" aria-label="Thu nhỏ">－</button>
          <button class="btn btn-ghost btn-sm" id="zoomReset">Đặt lại</button>
        </div>
        <div class="map-filter" id="mapFilter">
          <span class="mf-label">Lớp hiển thị:</span>
          ${FILTERS.map((f, i) => `<button class="btn btn-ghost btn-sm mf-btn${i === 0 ? " active" : ""}" data-filter="${i}">${esc(f.label)}</button>`).join("")}
        </div>
        <div class="map-canvas-wrap" id="mapCanvasWrap" tabindex="0" role="application"
          aria-label="Bản đồ hệ tuần hoàn 3D. Kéo để xoay, cuộn để phóng to, bấm chấm số để chọn cấu trúc.">
          <div class="map-canvas-host" id="mapCanvasHost"></div>
          <div class="ill3d-hotspots" id="mapHotspots" aria-label="Các cấu trúc"></div>
          <div class="td-loading" id="mapLoading" role="status"><span class="td-spinner"></span><p>Đang tải mạch máu thật (cardiovascular.glb · 45 MB)…</p></div>
          <div class="td-error" id="mapError" hidden><span class="td-error-ico">⚠️</span><p id="mapErrorText"></p>
            <button class="btn btn-primary btn-sm" id="mapRetry">Thử lại</button></div>
        </div>
        <div class="map-legend" aria-label="Chú giải màu">
          <span class="legend-item"><span class="legend-swatch" style="background:#ff4d5e"></span> Máu giàu O₂ (ĐM hệ thống · TM phổi)</span>
          <span class="legend-item"><span class="legend-swatch" style="background:#4f7cff"></span> Máu nghèo O₂ (TM hệ thống · ĐM phổi)</span>
          <span class="legend-item" style="color:#6b7fa3">Model .glb gốc tô màu theo loại mạch; trang recolour theo hàm lượng oxy để khớp quy ước giảng dạy.</span>
        </div>
      </div>
      <aside class="map-side">
        <div class="card reveal" id="organDetailCard">
          <div class="organ-detail-empty" id="organDetail">
            <span style="font-size:1.9rem;display:block;margin-bottom:8px;">🫀</span>
            Chọn một cấu trúc trên mô hình 3D<br>hoặc trong danh sách dưới đây.
          </div>
        </div>
        <div class="card reveal">
          <h3 style="font-size:0.95rem;margin-bottom:10px;"><span id="organListTitle">8 cấu trúc có trong file model</span></h3>
          <div id="organList" role="list"></div>
        </div>
      </aside>
    </div>`;
  }

  function renderList() {
    const box = document.getElementById("organList");
    if (!box) return;
    box.innerHTML = organList().map((o) => `
      <button class="organ-list-btn" data-organ-btn="${o.id}" role="listitem">
        <span class="ol-dot" style="background:${o.color};box-shadow:0 0 8px ${o.color}"></span>
        ${esc(o.name)}
      </button>`).join("");
  }

  async function buildScene(forceHeavy) {
    const host = document.getElementById("mapCanvasHost");
    const loading = document.getElementById("mapLoading");
    const errBox = document.getElementById("mapError");
    const retryBtn = document.getElementById("mapRetry");
    if (!host) return;
    if (viewer) { viewer.dispose(); viewer = null; }
    realRes = null;
    if (errBox) errBox.hidden = true;
    if (loading) loading.hidden = false;
    try {
      await E.loadVendor();
      if (!host.isConnected) return;
      const M = window.Models3D;
      if (!M) throw new Error("Thiếu module Models3D nên không nạp được model .glb.");
      if (!forceHeavy && !M.usable("cv")) {
        if (loading) loading.hidden = true;
        if (errBox) {
          errBox.hidden = false;
          document.getElementById("mapErrorText").textContent =
            "Mô hình mạch máu thật (cardiovascular.glb · 45 MB / 1,57 triệu tam giác) khá nặng trên thiết bị nhỏ hoặc di động.";
          if (retryBtn) {
            retryBtn.textContent = "Vẫn tải mô hình (45 MB)";
            retryBtn.onclick = () => buildScene(true);
          }
        }
        renderList();
        return;
      }
      if (retryBtn) {
        retryBtn.textContent = "Thử lại";
        retryBtn.onclick = () => buildScene(true);
      }
      viewer = E.createViewer(host, {
        camPos: [0, 0.5, 13.5], target: [0, 0.1, 0], minDist: 5, maxDist: 30, fov: 45,
        autoRotate: false, particleCount: 40,
      });
      const active = viewer;
      const anchors = await buildReal(active, loading);
      if (active.cancelled || !host.isConnected) return;
      const items = organList().map((o, i) => ({ id: o.id, num: i + 1, label: o.name, color: o.color, anchor: anchors[o.id] || [0, 0, 0] }));
      viewer.setHotspots(document.getElementById("mapHotspots"), items);
      viewer.onSelect = (sel) => { state.selected = sel; syncList(); if (sel) showDetail(sel); else clearDetail(); };
      if (loading) loading.hidden = true;
      viewer.ready = true;
      viewer.renderOnce();
      viewer.start();
      if (state.selected && organById(state.selected)) { viewer.selected = state.selected; viewer.projectHotspots(); showDetail(state.selected); }
      else state.selected = null;
      syncList();
      renderList();
      bindTooltip();
    } catch (err) {
      if (loading) loading.hidden = true;
      if (errBox) { errBox.hidden = false; document.getElementById("mapErrorText").textContent = (err && err.message) || "Không nạp được bản đồ 3D."; }
      renderList();
    }
  }

  async function buildReal(v, loading) {
    const M = window.Models3D;
    if (loading) loading.querySelector("p").textContent = "Đang tải mạch máu thật (cardiovascular.glb · 45 MB)…";
    const res = await M.attach(v, "cv", { opacity: 0.96, roughness: 0.5 });
    const rules = REAL_ORGANS.map((o) => ({ id: o.id, match: o.kw[0], alt: o.kw[1] || null, exclude: o.not || null }));
    res.meshes.forEach((m) => {
      if (m.userData.ghost) return;
      const p = M.lowerPath(m);
      for (let i = 0; i < rules.length; i++) {
        const r = rules[i];
        if ((r.exclude || []).some((k) => p.indexOf(k.join(" ")) >= 0)) continue;
        const hit = r.match.some((k) => p.indexOf(k) >= 0) || (r.alt && r.alt.some((k) => p.indexOf(k) >= 0));
        if (!hit) continue;
        m.userData.partId = r.id;
        const d = v.dimmables[m.userData.dimIndex];
        if (d) d.id = r.id;
        v.pickables.push(m);
        break;
      }
    });
    const out = {};
    const blobs = {};
    REAL_ORGANS.forEach((o) => {
      const meshes = res.meshes.filter((m) => m.userData.partId === o.id);
      if (!meshes.length) return;
      const box = new THREE.Box3(), tmp = new THREE.Box3();
      meshes.forEach((m) => { tmp.setFromObject(m); box.union(tmp); });
      if (box.isEmpty()) return;
      const c = box.getCenter(new THREE.Vector3());
      const sz = res.size;
      const off = PINS[o.id] || [0, 0];
      out[o.id] = [c.x + off[0] * sz.x, c.y + off[1] * sz.y, c.z + 0.5 * sz.z];
      blobs[o.id] = E.blob(v.root, v.sphereGeo, [c.x, c.y, c.z], [0.14, 0.14, 0.14], o.color);
    });
    v.onUpdate((t, dt) => {
      const k = 1 - Math.pow(0.002, dt);
      Object.keys(blobs).forEach((id) => {
        const m = blobs[id].material;
        const on = v.selected === id;
        m.opacity += ((on ? 0.6 : 0) - m.opacity) * k;
        m.emissiveIntensity += ((on ? 1 : 0) - m.emissiveIntensity) * k;
      });
    });
    realRes = res;
    applyFilter();
    return out;
  }

  function applyFilter() {
    if (!realRes || !viewer) return;
    const f = FILTERS[state.filter] || FILTERS[0];
    window.Models3D.keep(realRes, (p, matKey) => f.keep(p, matKey));
  }

  function bindTooltip() {
    const tooltip = document.getElementById("mapTooltip");
    const layer = document.getElementById("mapHotspots");
    if (!tooltip || !layer) return;
    layer.addEventListener("pointerover", (e) => {
      const btn = e.target.closest(".ill3d-hotspot"); if (!btn) return;
      const o = organById(btn.dataset.hs); if (!o) return;
      tooltip.innerHTML = `<h4>${esc(o.name)}</h4><p class="tt-pos"><b>Vị trí:</b> ${esc(o.pos)}</p><p class="tt-fn">${esc(o.fn)}</p><p class="tt-hint">Nhấn / Enter để xem chi tiết →</p>`;
      tooltip.style.setProperty("--tt-color", o.color);
      tooltip.hidden = false;
      const r = btn.getBoundingClientRect();
      const tr = tooltip.getBoundingClientRect();
      let left = r.right + 12, top = r.top;
      if (left + tr.width > window.innerWidth - 8) left = r.left - tr.width - 12;
      if (top + tr.height > window.innerHeight - 8) top = window.innerHeight - tr.height - 8;
      tooltip.style.left = Math.max(8, left) + "px";
      tooltip.style.top = Math.max(8, top) + "px";
    });
    layer.addEventListener("pointerout", (e) => { if (e.target.closest(".ill3d-hotspot")) hideTooltip(); });
  }

  function syncList() {
    document.querySelectorAll("[data-organ-btn]").forEach((b) => b.classList.toggle("active", b.dataset.organBtn === state.selected));
  }
  function clearDetail() {
    const el = document.getElementById("organDetail");
    if (el) el.outerHTML = `<div class="organ-detail-empty" id="organDetail"><span style="font-size:1.9rem;display:block;margin-bottom:8px;">🫀</span>Chọn một cấu trúc trên mô hình 3D<br>hoặc trong danh sách dưới đây.</div>`;
  }
  function showDetail(organId) {
    const o = organById(organId); if (!o) return;
    const lesson = window.Store.getLesson(o.lessonId);
    const done = window.Store.isLessonRead(o.lessonId);
    const el = document.getElementById("organDetail");
    if (el) el.outerHTML = `
      <div class="organ-detail" id="organDetail">
        <h3><span class="od-color" style="background:${o.color};box-shadow:0 0 10px ${o.color}"></span>${esc(o.name)}</h3>
        <dl><dt>Vị trí</dt><dd>${esc(o.pos)}</dd><dt>Chức năng</dt><dd>${esc(o.fn)}</dd><dt>Bài học</dt><dd>${lesson ? esc(lesson.short) : ""}</dd></dl>
        <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap;">
          <a class="btn btn-primary btn-sm" href="#/bai-hoc/${o.lessonId}">Mở bài học ${done ? "✓" : "→"}</a>
          <a class="btn btn-ghost btn-sm" href="#/luyen-tap/${o.lessonId}">Luyện tập</a>
        </div>
      </div>`;
  }

  function mount() {
    stageEl = document.getElementById("mapStage");
    if (!stageEl) return;
    document.getElementById("zoomIn").addEventListener("click", () => viewer && viewer.dolly(0.82));
    document.getElementById("zoomOut").addEventListener("click", () => viewer && viewer.dolly(1.22));
    document.getElementById("zoomReset").addEventListener("click", () => viewer && viewer.reset());
    document.getElementById("mapFilter").addEventListener("click", (e) => {
      const b = e.target.closest("[data-filter]"); if (!b) return;
      state.filter = Number(b.dataset.filter);
      document.querySelectorAll("[data-filter]").forEach((x) => x.classList.toggle("active", x === b));
      applyFilter();
      if (viewer) viewer.renderOnce();
    });
    document.getElementById("organList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-organ-btn]");
      if (btn && viewer) viewer.select(btn.dataset.organBtn);
    });
    const wrap = document.getElementById("mapCanvasWrap");
    wrap.addEventListener("keydown", (e) => {
      if (!viewer) return;
      const k = e.key;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "+", "=", "-", "_", "r", "R"].includes(k)) e.preventDefault();
      if (k === "ArrowLeft") viewer.rotate(0.14, 0);
      else if (k === "ArrowRight") viewer.rotate(-0.14, 0);
      else if (k === "ArrowUp") viewer.rotate(0, -0.1);
      else if (k === "ArrowDown") viewer.rotate(0, 0.1);
      else if (k === "+" || k === "=") viewer.dolly(0.88);
      else if (k === "-" || k === "_") viewer.dolly(1.14);
      else if (k === "r" || k === "R") viewer.reset();
    });
    buildScene(false);
  }

  function hideTooltip() { const t = document.getElementById("mapTooltip"); if (t) t.hidden = true; }
  function dispose() { if (viewer) { viewer.dispose(); viewer = null; } hideTooltip(); }

  return { render, mount, dispose, hideTooltip, ORGANS: REAL_ORGANS };
})();
