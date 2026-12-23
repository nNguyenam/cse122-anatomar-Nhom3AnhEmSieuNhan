/* ============================================================
 * AnatomAR — HEART 3D: mô hình tim tương tác bằng Three.js
 * ------------------------------------------------------------
 * - Vendor Three.js r128 nạp LƯỜI qua Engine3D (CDN jsDelivr,
 *   rơi về bản cục bộ nếu mất mạng); chỉ tải khi vào trang này.
 * - Chỉ sử dụng mô hình .glb thật do người dùng cung cấp (heart.glb).
 *   Không tự dựng mô hình giả nếu tải thất bại; hiển thị lỗi rõ ràng.
 * - 8 hotspot bám vật thể 3D, chọn → highlight + sidebar.
 * - Mô phỏng dòng máu theo đúng thứ tự giải phẫu, Play/Pause.
 * - AR: WebXR immersive-ar thật; không hỗ trợ → thông báo rõ.
 * ============================================================ */

window.Heart3D = (function () {
  const DATA = () => window.DATA_HEART3D;
  let S = null;               /* trạng thái phiên hiện tại */

  /* ---------- Nạp vendor lười (dùng chung Engine3D: CDN + fallback) ---------- */
  function loadVendor() { return window.Engine3D.loadVendor(); }

  const esc = (s) => window.Views.esc(s);
  const studyLink = (path) => window.Store.currentUser() ? path : "#/dang-nhap";

  /* ================= HTML TRANG ================= */
  function render() {
    const d = DATA();
    const order = window.Views.orderedLessons();
    const readCount = order.filter((id) => window.Store.isLessonRead(id)).length;
    const next = order.find((id) => !window.Store.isLessonRead(id));
    const isIllustrative = !d.modelUrl;
    const chip = isIllustrative
      ? "⬢ Mô hình giải phẫu dựng bằng Three.js (phỏng theo ảnh tham chiếu, sơ đồ giáo dục)"
      : "⬢ Mô hình 3D thật · " + esc(d.modelUrl.split("/").pop()) + " · có ảnh bề mặt giải phẫu";
    return `
    <div class="page-head td-head reveal">
      <span class="page-kicker">Mô hình 3D tương tác</span>
      <h1 class="page-title">Tim 3D — xoay, chọn và xem máu chảy</h1>
      <p class="page-desc">Kéo để xoay, cuộn để phóng to, bấm vào số trên mô hình để xem từng bộ phận.
      Bật dòng máu để theo dõi đúng một vòng tuần hoàn hoàn chỉnh.</p>
      <div class="td-head-chips">
        <span class="chip ${isIllustrative ? "chip-amber" : "chip-green"}">
          ${chip}
        </span>
        <span class="chip chip-blue">📖 Đã đọc ${readCount}/${order.length} bài</span>
      </div>
    </div>

    <div class="td-layout">
      <div class="td-stage-col">
        <div class="card td-stage">
          <div class="td-canvas-wrap" id="tdCanvasWrap" tabindex="0" role="application"
            aria-label="Mô hình tim 3D. Kéo chuột để xoay, cuộn để phóng to. Bàn phím: mũi tên xoay, cộng trừ phóng to, R đặt lại, Space chạy hoặc dừng dòng máu.">
            <div id="tdCanvasHost" class="td-canvas-host"></div>
            <div class="td-hotspots" id="tdHotspots" aria-label="Các bộ phận trên mô hình"></div>

            <div class="td-toolbar" role="toolbar" aria-label="Điều khiển mô hình">
              <button class="td-tool" id="tdZoomIn" disabled aria-label="Phóng to" title="Phóng to (+)">＋</button>
              <button class="td-tool" id="tdZoomOut" disabled aria-label="Thu nhỏ" title="Thu nhỏ (−)">－</button>
              <button class="td-tool" id="tdRotL" disabled aria-label="Xoay trái" title="Xoay trái (←)">⟲</button>
              <button class="td-tool" id="tdRotR" disabled aria-label="Xoay phải" title="Xoay phải (→)">⟳</button>
              <button class="td-tool" id="tdReset" disabled aria-label="Đặt lại góc nhìn" title="Đặt lại góc nhìn (R)">⌂</button>
              <button class="td-tool" id="tdGuideBtn" aria-label="Mở hướng dẫn sử dụng" title="Hướng dẫn sử dụng">?</button>
            </div>

            <div class="td-loading" id="tdLoading" role="status">
              <span class="td-spinner" aria-hidden="true"></span>
              <p id="tdLoadText">Đang chuẩn bị không gian 3D…</p>
            </div>

            <div class="td-error" id="tdError" hidden>
              <span class="td-error-ico" aria-hidden="true">⚠️</span>
              <p id="tdErrorText"></p>
              <div class="td-error-actions">
                <button class="btn btn-primary btn-sm" id="tdRetryBtn">Thử lại</button>
                <a class="btn btn-ghost btn-sm" href="#/ban-do">Mở bản đồ 2D thay thế</a>
              </div>
            </div>

            <div class="td-ar-hint" id="tdArHint" hidden>
              <span>Đang xem trong không gian thật (AR)</span>
              <button class="btn btn-primary btn-sm" id="tdArExit">Thoát AR</button>
            </div>
          </div>

          <div class="td-flowbar">
            <button class="btn btn-primary btn-sm td-flow-btn" id="tdFlowBtn" disabled aria-pressed="true">⏸ Tạm dừng dòng máu</button>
            <span class="td-flow-stage small" id="tdFlowStage" aria-live="polite">Mô hình đang khởi động…</span>
          </div>
          <div class="td-legend" aria-label="Chú giải màu dòng máu">
            <span class="td-leg"><i style="background:#4f7cff"></i> Máu nghèo O₂</span>
            <span class="td-leg"><i style="background:#38bdf8"></i> Trao đổi khí ở phổi</span>
            <span class="td-leg"><i style="background:#ff4d5e"></i> Máu giàu O₂</span>
          </div>
          <ol class="td-steps" id="tdSteps" aria-label="Thứ tự dòng máu">
            ${d.flowSteps.map((s, i) => `<li data-step="${i}"><b>${i + 1}. ${esc(s.label)}</b><span>${esc(s.note)}</span></li>`).join("")}
          </ol>
        </div>
      </div>

      <aside class="td-sidebar">
        <div class="card td-info" id="tdInfo" aria-live="polite">
          <h3>Chọn một bộ phận</h3>
          <p class="muted small mb-0">Bấm vào <b>ô số</b> trên mô hình hoặc chọn trong danh sách bên dưới để xem
          tên, vị trí và chức năng. Bộ phận được chọn sẽ phát sáng, các phần khác mờ đi.</p>
        </div>
        <div class="card td-parts">
          <h3>8 bộ phận của tim</h3>
          <div class="td-part-list" id="tdPartList" role="listbox" aria-label="Danh sách bộ phận">
            ${d.parts.map((p) => `
              <button class="td-part-item" data-part="${p.id}" disabled aria-pressed="false" style="--pc:${p.color}">
                <span class="td-part-num">${p.num}</span>
                <span class="td-part-name"><b>${esc(p.name)}</b><small>${esc(p.en)}</small></span>
              </button>`).join("")}
          </div>
        </div>
        <div class="card td-actions">
          <button class="btn btn-blue" id="tdArBtn" disabled>📱 Xem trong không gian thật (AR)</button>
          <a class="btn btn-primary" id="tdContinueBtn" href="${studyLink("#/bai-hoc/" + (next || "tong-quan"))}">${next ? "Tiếp tục bài học →" : "Ôn tập tổng hợp 🏁"}</a>
          <a class="btn btn-ghost" id="tdQuizBtn" href="${studyLink("#/luyen-tap/tim")}">Làm bài kiểm tra về phần này</a>
          <p class="small faint mb-0 td-ar-note">AR cần thiết bị hỗ trợ WebXR (Android + Chrome/ARCore). Không hỗ trợ? Vẫn xem 3D bình thường.</p>
        </div>
        <div class="card td-progress-card">
          <div class="flex-between small muted" style="margin-bottom:6px;">
            <span>Tiến độ học</span><span>${readCount}/${order.length} bài · ${Math.round((readCount / order.length) * 100)}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${(readCount / order.length) * 100}%"></div></div>
        </div>
        <div class="notice notice-warn" style="margin:0;">
          <span class="notice-icon">⚕️</span>
          <span>Công cụ học tập, <b>không thay thế tư vấn y khoa</b>. Mô hình mặc định là hình giải phẫu dựng bằng
          Three.js phỏng theo ảnh tham chiếu — sơ đồ giáo dục, không phải scan giải phẫu chính xác.</span>
        </div>
      </aside>
    </div>

    <div class="card td-sources reveal">
      <h3>Nguồn mô hình & nội dung</h3>
      <ul class="small muted mb-0">${d.sources.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    </div>

    <div class="td-modal-scrim" id="tdModal" hidden>
      <div class="td-modal card" role="dialog" aria-modal="true" aria-labelledby="tdModalTitle">
        <h3 id="tdModalTitle"></h3>
        <div id="tdModalBody"></div>
        <button class="btn btn-primary" id="tdModalClose">Đã hiểu</button>
      </div>
    </div>`;
  }

  /* ================= MODAL / GUIDE ================= */
  function openModal(title, bodyHTML) {
    const m = document.getElementById("tdModal");
    if (!m) return;
    document.getElementById("tdModalTitle").textContent = title;
    document.getElementById("tdModalBody").innerHTML = bodyHTML;
    m.hidden = false;
    document.getElementById("tdModalClose").focus();
  }
  function closeModal() {
    const m = document.getElementById("tdModal");
    if (m) m.hidden = true;
  }
  function showGuide(firstTime) {
    openModal(firstTime ? "Chào mừng đến với Tim 3D 👋" : "Hướng dẫn sử dụng Tim 3D", `
      <ol class="td-guide-list">
        <li><b>Xoay & phóng to</b><span>Kéo chuột (hoặc vuốt 1 ngón) để xoay; cuộn (hoặc chụm 2 ngón) để phóng to. Nút ⌂ đặt lại góc nhìn. Bàn phím: mũi tên, +/−, R.</span></li>
        <li><b>Chọn bộ phận</b><span>Bấm ô số trên mô hình hoặc danh sách 8 bộ phận — mô hình phát sáng đúng phần đó, sidebar hiện vị trí & chức năng, kèm nút mở bài học và làm trắc nghiệm.</span></li>
        <li><b>Dòng máu & AR</b><span>Nút ⏸/▶ điều khiển mô phỏng máu đi đúng thứ tự 9 bước; xanh = nghèo O₂, đỏ = giàu O₂. Nút “Xem trong không gian thật” mở AR nếu thiết bị hỗ trợ WebXR.</span></li>
      </ol>
      <p class="small faint mb-0">Mẹo: trên điện thoại, xoay ngang màn hình để có khung nhìn rộng hơn.</p>`);
  }
  function arUnsupported(reason) {
    openModal("Thiết bị chưa hỗ trợ AR", `
      <p class="small">${reason ? esc(reason) + "." : "Trình duyệt hoặc thiết bị này chưa hỗ trợ WebXR cho thực tế tăng cường."}
      <b>Bạn vẫn xem mô hình 3D đầy đủ bình thường</b> — xoay, phóng to, chọn bộ phận và mô phỏng dòng máu không cần AR.</p>
      <ul class="small muted">
        <li><b>Android:</b> dùng Chrome, thiết bị có ARCore (Google Play Services for AR).</li>
        <li><b>iOS/iPadOS:</b> Safari hiện chưa hỗ trợ WebXR AR — tính năng này chưa khả dụng trên iPhone.</li>
        <li>AR cần chạy qua <b>HTTPS</b> và trình duyệt cho phép truy cập camera.</li>
      </ul>
      <p class="small faint mb-0">Đây là kiểm tra hỗ trợ thật của trình duyệt, không phải mô phỏng AR.</p>`);
  }

  /* ================= KHỞI TẠO ================= */
  async function mount() {
    const wrap = document.getElementById("tdCanvasWrap");
    if (!wrap) return;
    S = {
      cancelled: false, ready: false, selected: null,
      flowPlaying: true, flowT: [], baseScale: 1, lastStep: -1,
      groups: {}, dimmables: [], hotspots: [], xrSession: null, preAR: null,
    };
    const s = S;

    /* UI tĩnh gắn ngay */
    document.getElementById("tdGuideBtn").addEventListener("click", () => showGuide(false));
    document.getElementById("tdModalClose").addEventListener("click", closeModal);
    document.getElementById("tdModal").addEventListener("click", (e) => { if (e.target.id === "tdModal") closeModal(); });
    document.addEventListener("keydown", onEsc);
    document.getElementById("tdRetryBtn").addEventListener("click", () => { dispose(); window.App.rerender(); });

    if (!localStorage.getItem("anatomar_guide_3d_seen")) {
      localStorage.setItem("anatomar_guide_3d_seen", "1");
      showGuide(true);
    }

    const setLoad = (t) => { const el = document.getElementById("tdLoadText"); if (el) el.textContent = t; };
    try {
      setLoad("Đang tải thư viện 3D Three.js (CDN, ~600 KB, có bản dự phòng cục bộ)…");
      await loadVendor();
      if (s.cancelled) return;
      setLoad("Đang dựng mô hình tim…");
      initScene(s, wrap);
      if (!DATA().modelUrl) {
        throw new Error("Chưa cấu hình file mô hình 3D thật (heart.glb).");
      }
      await loadGLBModel(s);
      if (s.cancelled) return;
      buildHotspots(s);
      buildFlow(s);
      bindSceneUI(s, wrap);
      s.ready = true;
      document.getElementById("tdLoading").hidden = true;
      document.querySelectorAll(".td-tool[disabled], .td-part-item[disabled]").forEach((b) => (b.disabled = false));
      document.getElementById("tdFlowBtn").disabled = false;
      document.getElementById("tdArBtn").disabled = false;
      setFlowStage(s, 0);
      /* Khung hình đầu tiên + định vị hotspot đồng bộ, không chờ rAF
       * (hữu ích khi tab ẩn hoặc trình duyệt hoãn requestAnimationFrame). */
      updateHotspots(s);
      s.renderer.render(s.scene, s.camera);
      s.renderer.setAnimationLoop((time) => tick(s, time));
    } catch (err) {
      if (s.cancelled) return;
      showError(err && err.message ? err.message : "Không khởi tạo được không gian 3D.");
    }
  }

  function onEsc(e) { if (e.key === "Escape") closeModal(); }

  function showError(msg) {
    const loading = document.getElementById("tdLoading");
    const box = document.getElementById("tdError");
    if (loading) loading.hidden = true;
    if (box) {
      box.hidden = false;
      document.getElementById("tdErrorText").textContent =
        msg + " Bạn có thể thử lại, hoặc dùng bản đồ 2D với đầy đủ thông tin tương tự.";
    }
    const stage = document.getElementById("tdFlowStage");
    if (stage) stage.textContent = "Mô hình 3D chưa sẵn sàng.";
  }

  /* ---------- Scene, camera, lights ---------- */
  function initScene(s, wrap) {
    const host = document.getElementById("tdCanvasHost");
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) {
      throw new Error("Trình duyệt không hỗ trợ WebGL nên không hiển thị được mô hình 3D.");
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0.4, 0.9, 8.2);

    scene.add(new THREE.AmbientLight(0xbdd0ff, 0.5));
    const key = new THREE.DirectionalLight(0xffffff, 1.05); key.position.set(3.5, 5, 5.5); scene.add(key);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -6; key.shadow.camera.right = 6;
    key.shadow.camera.top = 6; key.shadow.camera.bottom = -6;
    key.shadow.camera.near = 0.5; key.shadow.camera.far = 24;
    key.shadow.bias = -0.0006;
    const rim = new THREE.DirectionalLight(0x4f7cff, 0.55); rim.position.set(-4, 2, -4); scene.add(rim);
    const fill = new THREE.DirectionalLight(0xff4d5e, 0.3); fill.position.set(-2, -2, 4); scene.add(fill);

    /* Mặt hứng bóng trong suốt — chỉ hiện bóng, giữ nền tối của giao diện */
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(7, 48),
      new THREE.ShadowMaterial({ opacity: 0.34 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -2.75;
    ground.receiveShadow = true;
    ground.name = "shadowGround";
    scene.add(ground);

    const heartRoot = new THREE.Group();
    heartRoot.name = "heartRoot";
    scene.add(heartRoot);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 3.4;
    controls.maxDistance = 15;
    controls.target.set(0, 0.15, 0);
    controls.maxPolarAngle = Math.PI * 0.94;
    controls.update();
    s.removePan = window.ViewPan.mount(wrap, camera, controls);

    Object.assign(s, { renderer, scene, camera, controls, heartRoot, wrap, host,
      initCamPos: camera.position.clone(), initTarget: controls.target.clone(),
      sphereGeo: new THREE.SphereGeometry(1, 40, 28), clockPrev: 0 });

    const resize = () => {
      const w = wrap.clientWidth, h = wrap.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    s.resizeObs = new ResizeObserver(resize);
    s.resizeObs.observe(wrap);
  }

  /* ---------- Nạp mô hình .glb thật ---------- */
  async function loadGLBModel(s) {
    const url = DATA().modelUrl;
    const el = document.getElementById("tdLoadText");
    if (el) el.textContent = "Đang tải mô hình tim 3D (.glb)…";
    const gltf = await window.Engine3D.loadGLB(url);
    if (s.cancelled) return;
    if (el) el.textContent = "Đang chuẩn hoá mô hình…";
    const E = window.Engine3D;
    const cy = DATA().modelCenterY || 0;
    const fit = E.fitModel(gltf.scene, { height: DATA().modelHeight || 4.2, centerY: cy });
    s.modelSize = fit.size;
    s.heartRoot.add(fit.pivot);
    fit.pivot.updateMatrixWorld(true); // r128: Box3.setFromObject không tự cập nhật ma trận node cha

    const map = DATA().nodeMap;
    let matched = 0;
    gltf.scene.traverse((node) => {
      if (!node.isMesh) return;
      node.castShadow = true;
      node.receiveShadow = true;
      const m = E.tuneModelMaterial(node, { opacity: 1, roughness: 0.62, metalness: 0.02 });
      s.dimmables.push({ mesh: node, baseOpacity: m.opacity, baseColor: m.color.clone() });
      const name = (node.name || "").toLowerCase();
      const tokens = name.split(/[^a-z0-9]+/).filter(Boolean);
      for (const partId in map) {
        const hit = map[partId].some((k) => {
          k = k.toLowerCase();
          /* từ khóa ngắn (≤3 ký tự) chỉ khớp trọn token, tránh "lv" lọt trong "valve" */
          return k.length <= 3 ? (tokens.includes(k) || name === k) : name.includes(k);
        });
        if (hit) {
          (s.groups[partId] = s.groups[partId] || []).push(node);
          node.userData.partId = partId;
          matched++;
          break;
        }
      }
    });

    /* Neo hotspot: node khớp tên → tâm hộp bao; không khớp → tỉ lệ khung bao */
    const tmp = new THREE.Box3();
    DATA().parts.forEach((p) => {
      const meshes = s.groups[p.id];
      if (meshes && meshes.length) {
        tmp.makeEmpty();
        meshes.forEach((m) => tmp.expandByObject(m));
        const c = tmp.getCenter(new THREE.Vector3());
        s.heartRoot.worldToLocal(c);
        p._anchor = [c.x, c.y, c.z];
      } else if (p.anchorNorm) {
        p._anchor = [p.anchorNorm[0] * fit.size.x, cy + p.anchorNorm[1] * fit.size.y, p.anchorNorm[2] * fit.size.z];
      } else {
        p._anchor = p.anchor;
      }
      /* khối phát sáng cho bộ phận đang chọn (model thật chỉ có 1 mesh chung) */
      const bn = p.blobNorm || [0.14, 0.14, 0.14];
      p._blob = window.Engine3D.blob(s.heartRoot, s.sphereGeo, p._anchor,
        [bn[0] * fit.size.x, bn[1] * fit.size.y, bn[2] * fit.size.z], p.color);
      if (meshes && meshes.length) meshes.forEach((mm) => (mm.userData.partId = p.id));
    });
    if (!matched) {
      window.App.toast("Mô hình không có tên bộ phận — điểm chú thích đặt theo tỉ lệ khung bao của model.", "warn");
    }
  }

  /* ---------- Hotspot HTML chiếu từ 3D ---------- */
  function anchorOf(s, p) {
    const a = p._anchor || p.anchor;
    return s.heartRoot.localToWorld(new THREE.Vector3(a[0], a[1], a[2]));
  }
  function buildHotspots(s) {
    const layer = document.getElementById("tdHotspots");
    layer.innerHTML = DATA().parts.map((p) =>
      `<button class="td-hotspot" data-part="${p.id}" style="--hc:${p.color}" aria-label="${esc(p.name)} — xem chi tiết" title="${esc(p.name)}"><span>${p.num}</span></button>`
    ).join("");
    s.hotspots = [...layer.querySelectorAll(".td-hotspot")].map((el) => ({
      el, part: DATA().parts.find((p) => p.id === el.dataset.part),
    }));
    layer.addEventListener("click", (e) => {
      const btn = e.target.closest(".td-hotspot");
      if (btn) select(s, btn.dataset.part);
    });
    document.getElementById("tdPartList").addEventListener("click", (e) => {
      const btn = e.target.closest(".td-part-item");
      if (btn && !btn.disabled) select(s, btn.dataset.part);
    });
  }
  function updateHotspots(s) {
    const w = s.wrap.clientWidth, h = s.wrap.clientHeight;
    const v = new THREE.Vector3();
    const camDir = new THREE.Vector3();
    s.camera.getWorldDirection(camDir);
    s.hotspots.forEach(({ el, part }) => {
      v.copy(anchorOf(s, part)).project(s.camera);
      if (v.z > 1) { el.style.opacity = "0"; el.style.pointerEvents = "none"; return; }
      const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%,-50%)`;
      /* mờ nhẹ khi neo quay về phía sau mô hình */
      const toAnchor = anchorOf(s, part).sub(s.heartRoot.position).normalize();
      const facing = toAnchor.dot(camDir);
      const base = facing > 0.25 ? 0.45 : 1;
      el.style.opacity = String(s.selected && s.selected !== part.id ? Math.min(base, 0.55) : base);
      el.style.pointerEvents = "auto";
      el.classList.toggle("selected", s.selected === part.id);
    });
  }

  /* ---------- Chọn & highlight ---------- */
  function select(s, partId) {
    s.selected = s.selected === partId ? null : partId;
    document.querySelectorAll(".td-part-item").forEach((b) => {
      const on = b.dataset.part === s.selected;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    /* áp trạng thái chọn cho hotspot ngay (không chờ vòng lặp render) */
    s.hotspots.forEach(({ el, part }) => el.classList.toggle("selected", s.selected === part.id));
    if (s.ready) updateHotspots(s);
    const info = document.getElementById("tdInfo");
    const quizBtn = document.getElementById("tdQuizBtn");
    if (!s.selected) {
      info.innerHTML = `<h3>Chọn một bộ phận</h3>
        <p class="muted small mb-0">Bấm vào <b>ô số</b> trên mô hình hoặc chọn trong danh sách để xem tên, vị trí và chức năng.</p>`;
      quizBtn.href = studyLink("#/luyen-tap/tim");
      quizBtn.textContent = "Làm bài kiểm tra về phần này";
    } else {
      const p = DATA().parts.find((x) => x.id === s.selected);
      const lesson = window.Store.getLesson(p.lessonId);
      info.innerHTML = `
        <div class="td-info-head" style="--pc:${p.color}">
          <span class="td-part-num big">${p.num}</span>
          <div><h3>${esc(p.name)}</h3><span class="td-info-en">${esc(p.en)}</span></div>
        </div>
        <h4>📍 Vị trí</h4><p class="small">${esc(p.position)}</p>
        <h4>⚙️ Chức năng</h4><p class="small mb-0">${esc(p.function)}</p>
        <div class="td-info-links">
          <a class="btn btn-ghost btn-sm" href="${studyLink("#/bai-hoc/" + p.lessonId)}">Mở bài: ${esc(lesson ? lesson.name : p.lessonId)} →</a>
        </div>`;
      quizBtn.href = studyLink("#/luyen-tap/" + p.quizSetId);
      quizBtn.textContent = "Làm bài kiểm tra: " + p.name;
    }
    info.classList.remove("flash");
    void info.offsetWidth;
    info.classList.add("flash");
  }

  /* ---------- Dòng máu ---------- */
  const FLOW_PTS = [
    [-1.35, 2.5, -0.1, "b"], [-1.2, 1.6, -0.05, "b"],
    [-1.0, 0.8, 0.1, "b"],
    [-0.72, 0.12, 0.3, "b"], [-0.5, -0.4, 0.5, "b"], [-0.35, 0.3, 0.62, "b"],
    [-0.12, 1.1, 0.6, "b"], [0.3, 1.5, 0.4, "b"], [-0.5, 1.62, -0.15, "b"],
    [-2.0, 1.3, -0.35, "b"], [-2.6, 0.7, -0.6, "c"], [-2.3, 1.05, -0.6, "r"],
    [-1.0, 0.95, -0.6, "r"], [0.35, 0.85, -0.5, "r"],
    [0.85, 0.78, -0.42, "r"],
    [0.6, 0.22, -0.12, "r"], [0.55, -0.5, 0.02, "r"], [0.35, 0.6, 0.05, "r"],
    [0.32, 1.5, -0.02, "r"], [0.0, 2.05, -0.12, "r"],
    [-0.7, 2.1, -0.28, "r"], [-1.05, 1.2, -0.45, "r"], [-1.1, -1.95, -0.5, "r"],
  ];
  const FLOW_HEX = { b: "#4f7cff", c: "#38bdf8", r: "#ff4d5e" };
  let FLOW_COLORS = null; /* khởi tạo trong buildFlow, sau khi THREE đã nạp */
  /* dải chỉ số điểm điều khiển → 9 bước */
  const STEP_RANGES = [[0, 2], [2, 3], [3, 6], [6, 10], [10, 11], [11, 14], [14, 15], [15, 18], [18, 23]];

  function flowPtsFor(s) {
    const d = DATA();
    if (s.modelSize && d.flowNorm && d.flowNorm.length) {
      const sz = s.modelSize, cy = d.modelCenterY || 0;
      return d.flowNorm.map((p) => [p[0] * sz.x, cy + p[1] * sz.y, p[2] * sz.z, p[3]]);
    }
    return FLOW_PTS;
  }
  function buildFlow(s) {
    if (!FLOW_COLORS) FLOW_COLORS = { b: new THREE.Color(FLOW_HEX.b), c: new THREE.Color(FLOW_HEX.c), r: new THREE.Color(FLOW_HEX.r) };
    s.flowPts = flowPtsFor(s);
    s.flowRanges = (s.modelSize && DATA().flowStepRanges) ? DATA().flowStepRanges : STEP_RANGES;
    const pts = s.flowPts.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    s.flowCurve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
    const N = 42;
    s.flowN = N;
    s.flowT = Array.from({ length: N }, (_, i) => i / N);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    const mat = new THREE.PointsMaterial({ size: 0.12, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false, sizeAttenuation: true });
    s.flowPoints = new THREE.Points(geo, mat);
    s.flowPoints.frustumCulled = false;
    s.heartRoot.add(s.flowPoints);
    updateFlowBuffers(s);
  }
  function flowColorAt(s, t, out) {
    const pts = s.flowPts || FLOW_PTS;
    const f = t * (pts.length - 1);
    const i = Math.min(Math.floor(f), pts.length - 2);
    const k = f - i;
    out.copy(FLOW_COLORS[pts[i][3]]).lerp(FLOW_COLORS[pts[i + 1][3]], k);
    return out;
  }
  function updateFlowBuffers(s) {
    const pos = s.flowPoints.geometry.attributes.position;
    const col = s.flowPoints.geometry.attributes.color;
    const v = new THREE.Vector3(), c = new THREE.Color();
    for (let i = 0; i < s.flowN; i++) {
      const t = s.flowT[i] % 1;
      s.flowCurve.getPoint(t, v);
      pos.setXYZ(i, v.x, v.y, v.z);
      flowColorAt(s, t, c);
      col.setXYZ(i, c.r, c.g, c.b);
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
  }
  function setFlowStage(s, stepIdx) {
    if (stepIdx === s.lastStep) return;
    s.lastStep = stepIdx;
    const step = DATA().flowSteps[stepIdx];
    const el = document.getElementById("tdFlowStage");
    if (el) el.innerHTML = `Đang ở: <b>${esc(step.label)}</b> — ${esc(step.note)}`;
    document.querySelectorAll("#tdSteps li").forEach((li) => li.classList.toggle("active", Number(li.dataset.step) === stepIdx));
  }
  function toggleFlow(s) {
    s.flowPlaying = !s.flowPlaying;
    const btn = document.getElementById("tdFlowBtn");
    btn.textContent = s.flowPlaying ? "⏸ Tạm dừng dòng máu" : "▶ Chạy dòng máu";
    btn.setAttribute("aria-pressed", String(s.flowPlaying));
  }

  /* ---------- Gắn sự kiện UI ---------- */
  function bindSceneUI(s, wrap) {
    const dolly = (f) => {
      const off = s.camera.position.clone().sub(s.controls.target);
      const len = THREE.MathUtils.clamp(off.length() * f, s.controls.minDistance, s.controls.maxDistance);
      off.setLength(len);
      s.camera.position.copy(s.controls.target).add(off);
      s.controls.update();
    };
    const rotate = (dTheta, dPhi) => {
      const off = s.camera.position.clone().sub(s.controls.target);
      const sph = new THREE.Spherical().setFromVector3(off);
      sph.theta += dTheta;
      sph.phi = THREE.MathUtils.clamp(sph.phi + dPhi, 0.12, Math.PI * 0.94);
      off.setFromSpherical(sph);
      s.camera.position.copy(s.controls.target).add(off);
      s.controls.update();
    };
    const reset = () => {
      s.camera.position.copy(s.initCamPos);
      s.controls.target.copy(s.initTarget);
      s.controls.update();
    };
    document.getElementById("tdZoomIn").addEventListener("click", () => dolly(0.82));
    document.getElementById("tdZoomOut").addEventListener("click", () => dolly(1.22));
    document.getElementById("tdRotL").addEventListener("click", () => rotate(0.35, 0));
    document.getElementById("tdRotR").addEventListener("click", () => rotate(-0.35, 0));
    document.getElementById("tdReset").addEventListener("click", reset);
    document.getElementById("tdFlowBtn").addEventListener("click", () => toggleFlow(s));
    document.getElementById("tdArBtn").addEventListener("click", () => enterAR(s));
    document.getElementById("tdArExit").addEventListener("click", () => { if (s.xrSession) s.xrSession.end(); });

    wrap.addEventListener("keydown", (e) => {
      const k = e.key;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "+", "=", "-", "_", "r", "R", " "].includes(k)) e.preventDefault();
      if (k === "ArrowLeft") rotate(0.14, 0);
      else if (k === "ArrowRight") rotate(-0.14, 0);
      else if (k === "ArrowUp") rotate(0, -0.1);
      else if (k === "ArrowDown") rotate(0, 0.1);
      else if (k === "+" || k === "=") dolly(0.88);
      else if (k === "-" || k === "_") dolly(1.14);
      else if (k === "r" || k === "R") reset();
      else if (k === " ") toggleFlow(s);
    });

    /* Click chọn trực tiếp trên lưới 3D (phân biệt với kéo xoay) */
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let downAt = null;
    const canvas = s.renderer.domElement;
    canvas.addEventListener("pointerdown", (e) => { downAt = [e.clientX, e.clientY]; });
    canvas.addEventListener("pointerup", (e) => {
      if (!downAt) return;
      const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]);
      downAt = null;
      if (moved > 6) return;
      const r = wrap.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, s.camera);
      const meshes = s.dimmables.filter((d) => d.mesh.userData.partId).map((d) => d.mesh);
      const hit = ray.intersectObjects(meshes, false)[0];
      if (hit) select(s, hit.object.userData.partId);
    });
    let hoverBusy = false;
    canvas.addEventListener("pointermove", (e) => {
      if (hoverBusy || downAt) return;
      hoverBusy = true;
      requestAnimationFrame(() => {
        hoverBusy = false;
        if (s.cancelled) return;
        const r = wrap.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, s.camera);
        const meshes = s.dimmables.filter((d) => d.mesh.userData.partId).map((d) => d.mesh);
        canvas.style.cursor = ray.intersectObjects(meshes, false).length ? "pointer" : "grab";
      });
    });
  }

  /* ---------- Vòng lặp render ---------- */
  function tick(s, time) {
    if (s.cancelled) return;
    const dt = s.clockPrev ? Math.min((time - s.clockPrev) / 1000, 0.1) : 0.016;
    s.clockPrev = time;

    /* nhịp đập rất nhẹ (~75 lần/phút), tắt khi đang AR để giữ tỷ lệ thật */
    const beat = 1 + 0.015 * Math.pow(Math.max(0, Math.sin(time * 0.00785)), 3);
    s.heartRoot.scale.setScalar(s.baseScale * beat);

    if (s.flowPlaying) {
      const n = (s.flowPts || FLOW_PTS).length;
      for (let i = 0; i < s.flowN; i++) s.flowT[i] = (s.flowT[i] + dt * 0.03) % 1;
      updateFlowBuffers(s);
      const leadIdx = s.flowT[0] * (n - 1);
      const ranges = s.flowRanges || STEP_RANGES;
      const step = ranges.findIndex(([a, b]) => leadIdx >= a && leadIdx < b);
      setFlowStage(s, step < 0 ? ranges.length - 1 : step);
    }

    /* highlight mượt: phần chọn phát sáng, phần khác mờ đi */
    const k = 1 - Math.pow(0.0015, dt);
    s.dimmables.forEach(({ mesh, baseOpacity }) => {
      const pid = mesh.userData.partId;
      const m = mesh.material;
      let targetEm = 0, targetOp = baseOpacity;
      if (s.selected) {
        if (pid === s.selected) { targetEm = 0.55; targetOp = Math.max(baseOpacity, 0.96); }
        /* model thật chỉ có một lưới chung → làm mờ nhẹ để khối chọn nổi lên */
        else targetOp = baseOpacity * (s.modelSize ? 0.42 : 0.3);
      }
      m.emissiveIntensity += (targetEm - m.emissiveIntensity) * k;
      m.opacity += (targetOp - m.opacity) * k;
    });
    /* khối phát sáng tại bộ phận đang chọn (dùng cho model một mesh) */
    DATA().parts.forEach((p) => {
      if (!p._blob) return;
      const on = s.selected === p.id;
      const m = p._blob.material;
      m.opacity += ((on ? 0.5 : 0) - m.opacity) * k;
      m.emissiveIntensity += ((on ? 0.9 : 0) - m.emissiveIntensity) * k;
    });

    if (!s.xrSession) s.controls.update();
    s.renderer.render(s.scene, s.camera);
    if (!s.xrSession) updateHotspots(s);
  }

  /* ---------- AR WebXR thật ---------- */
  async function enterAR(s) {
    if (!navigator.xr || !navigator.xr.isSessionSupported) return arUnsupported();
    let ok = false;
    try { ok = await navigator.xr.isSessionSupported("immersive-ar"); } catch (e) { ok = false; }
    if (s.cancelled) return;
    if (!ok) return arUnsupported();
    try {
      const hint = document.getElementById("tdArHint");
      const session = await navigator.xr.requestSession("immersive-ar", {
        optionalFeatures: ["local-floor", "dom-overlay"],
        domOverlay: { root: hint },
      });
      if (s.cancelled) { session.end(); return; }
      s.xrSession = session;
      s.preAR = {
        camPos: s.camera.position.clone(), target: s.controls.target.clone(),
        rootPos: s.heartRoot.position.clone(),
      };
      s.renderer.xr.enabled = true;
      await s.renderer.xr.setSession(session);
      s.baseScale = 0.12;                       /* tim thật ~12 cm */
      s.heartRoot.position.set(0, 1.15, -0.7);  /* ngang tầm ngực, trước mặt 70 cm */
      s.controls.enabled = false;
      document.getElementById("tdHotspots").style.display = "none";
      hint.hidden = false;
      session.addEventListener("end", () => {
        if (s.cancelled) return;
        s.xrSession = null;
        s.renderer.xr.enabled = false;
        s.baseScale = 1;
        s.heartRoot.position.copy(s.preAR.rootPos);
        s.camera.position.copy(s.preAR.camPos);
        s.controls.target.copy(s.preAR.target);
        s.controls.enabled = true;
        s.controls.update();
        document.getElementById("tdHotspots").style.display = "";
        hint.hidden = true;
        window.App.toast("Đã thoát chế độ AR.");
      });
    } catch (err) {
      arUnsupported("Không khởi động được phiên AR (" + (err && err.message ? err.message : "lỗi không xác định") + ")");
    }
  }

  /* ---------- Dọn dẹp khi rời trang ---------- */
  function dispose() {
    document.removeEventListener("keydown", onEsc);
    if (!S) return;
    const s = S;
    if (s.removePan) s.removePan();
    s.cancelled = true;
    S = null;
    if (s.xrSession) { try { s.xrSession.end(); } catch (e) {} }
    if (s.renderer) {
      s.renderer.setAnimationLoop(null);
      if (s.scene) {
        const geos = new Set(), mats = new Set();
        s.scene.traverse((o) => {
          if (o.geometry) geos.add(o.geometry);
          if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m));
        });
        geos.forEach((g) => g.dispose());
        mats.forEach((m) => m.dispose());
      }
      if (s.controls) s.controls.dispose();
      s.renderer.dispose();
      if (s.renderer.domElement && s.renderer.domElement.parentNode) s.renderer.domElement.remove();
    }
    if (s.resizeObs) s.resizeObs.disconnect();
  }

  /* Hàm hỗ trợ kiểm thử/gỡ lỗi: truy cập trạng thái và chạy thử 1 khung hình */
  function getState() { return S; }
  function stepFrame(ms) { if (S) tick(S, (S.clockPrev || 0) + (ms || 16)); }

  return { render, mount, dispose, getState, stepFrame };
})();
