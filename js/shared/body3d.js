/* ============================================================
 * AnatomAR — CƠ THỂ 3D (hệ cơ Écorché & hệ xương toàn thân)
 * ------------------------------------------------------------
 * Sử dụng 2 file .glb thật do người dùng cung cấp:
 * - assets/models/myology.glb (153.8 MB, 281 mesh, 15 material)
 * - assets/models/arthrology.glb (48.4 MB, 88 mesh, 9 material)
 * Dùng THREE.Box3 tự động chuẩn hoá cả 2 model về cùng chiều cao
 * và trùng tâm gốc (0, 0, 0) để chồng khít lên nhau.
 * ============================================================ */

window.Body3D = (function () {
  const E = () => window.Engine3D;
  const MUSCLE_URL = "assets/models/myology.glb";
  const SKELETON_URL = "assets/models/arthrology.glb";

  let viewer = null;
  let bodyPicker = null;
  let musclePivot = null;
  let skelPivot = null;
  let frame = null;
  let skeletonBounds = [];
  let circulation = null, circulationLoading = false;
  const extraSpecs = {
    organs: { url: "assets/models/splanchnology.glb", label: "Nội tạng" },
    nerves: { url: "assets/models/neurology.glb", label: "Hệ thần kinh" },
  };
  let extras = freshExtras();
  function freshExtras() {
    return { organs: { pivot: null, loading: false, error: false }, nerves: { pivot: null, loading: false, error: false } };
  }
  let muscleMats = [];
  let state = { muscle: true, skeleton: true, circulation: true, organs: true, nerves: true, muscleOp: 0.42 };

  function render() {
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Mô hình giải phẫu 3D</span>
      <h1 class="page-title">Giải phẫu cơ thể người 3D</h1>
      <p class="page-desc">Kéo để xoay, cuộn để phóng to. Chọn một vùng để xem tên. Tắt các lớp ngoài để chọn lớp bên trong.</p>
    </div>
    <div class="body3d-layout">
      <div class="body3d-stage reveal" id="body3dStage">
        <div class="body3d-canvas-wrap" id="body3dWrap" tabindex="0" role="application"
          aria-label="Mô hình cơ thể người 3D. Kéo để xoay, cuộn để phóng to.">
          <div class="body3d-host" id="body3dHost"></div>
          <div class="ill3d-toolbar" role="toolbar" aria-label="Điều khiển mô hình 3D">
            <button class="ill3d-tool" data-bact="zoomin" disabled aria-label="Phóng to" title="Phóng to">＋</button>
            <button class="ill3d-tool" data-bact="zoomout" disabled aria-label="Thu nhỏ" title="Thu nhỏ">－</button>
            <button class="ill3d-tool" data-bact="spin" disabled aria-pressed="true" aria-label="Tự xoay" title="Tự xoay">⟳</button>
            <button class="ill3d-tool" data-bact="reset" disabled aria-label="Đặt lại góc nhìn" title="Đặt lại góc nhìn">⌂</button>
            <button class="ill3d-tool" data-bact="full" aria-label="Mở rộng mô hình" aria-pressed="false" title="Mở rộng mô hình">⛶</button>
          </div>
          <div class="body3d-loading" id="body3dLoading" role="status">
            <span class="td-spinner"></span>
            <p id="body3dLoadText">Đang nạp mô hình cơ thể 3D…</p>
          </div>
          <div class="body3d-error" id="body3dError" hidden>
            <span class="td-error-ico">⚠️</span>
            <p id="body3dErrorText"></p>
            <button class="btn btn-primary btn-sm" id="body3dRetry">Thử lại</button>
          </div>
          <div class="body3d-badge">⬢ Mô hình toàn thân 3D</div>
        </div>

        <div class="body3d-controls" id="body3dControls" role="region" aria-label="Điều khiển lớp giải phẫu">
          <div class="b3-row" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <span class="mf-label">Lớp hiển thị:</span>
            <button class="btn btn-ghost btn-sm mf-btn" data-blayer="muscle">💪 Hệ cơ</button>
            <button class="btn btn-ghost btn-sm mf-btn" data-blayer="skeleton">🦴 Hệ xương</button>
            <button class="btn btn-ghost btn-sm mf-btn" data-blayer="circulation">🫀 Hệ tuần hoàn</button>
            <button class="btn btn-ghost btn-sm mf-btn" data-blayer="organs">Nội tạng</button>
            <button class="btn btn-ghost btn-sm mf-btn" data-blayer="nerves">Hệ thần kinh</button>
          </div>
          <div class="b3-row" role="group" aria-label="Góc quan sát nhanh" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <span class="mf-label">Quan sát nhanh:</span>
            <button class="btn btn-ghost btn-sm" data-preset="base">Cơ, xương, tuần hoàn</button>
            <button class="btn btn-ghost btn-sm" data-preset="organs">Nội tạng</button>
            <button class="btn btn-ghost btn-sm" data-preset="nerves">Thần kinh</button>
            <button class="btn btn-ghost btn-sm" data-preset="all" aria-pressed="true">Tất cả</button>
          </div>
          <p class="small muted mb-0"><span style="color:#ff4d5e">● Đỏ</span> · Máu giàu O₂
            &nbsp; <span style="color:#4f7cff">● Xanh</span> · Máu nghèo O₂</p>
          <p id="b3LayerStatus" class="small muted" role="status" hidden></p>
          <p class="small muted" data-extra-status="organs" role="status" hidden></p>
          <p class="small muted" data-extra-status="nerves" role="status" hidden></p>
          <div class="b3-row" style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap;">
            <label for="b3MuscleOp" style="font-size:0.84rem;color:var(--muted);">Độ mờ lớp cơ:</label>
            <input type="range" id="b3MuscleOp" min="15" max="100" value="${Math.round(state.muscleOp * 100)}" style="flex:1;max-width:220px;" />
            <span id="b3MuscleOpOut" style="font-size:0.84rem;min-width:40px;">${Math.round(state.muscleOp * 100)}%</span>
          </div>
        </div>
      </div>

      <aside class="body3d-side">
        <div class="card reveal">
          <h3 style="font-size:1rem;margin-bottom:8px;">Khám phá các lớp</h3>
          <p class="small muted" style="line-height:1.6;margin-bottom:12px;">
            Các lớp dùng chung tọa độ của mô hình xương. Xương trùng trong hai model nội tạng và thần kinh được ẩn tự động. Dùng nút Hệ xương để điều khiển bộ xương.
          </p>
          <ul class="org-facts" style="margin-bottom:14px;">
            <li><b>Hệ cơ:</b> Quan sát các nhóm cơ và điều chỉnh độ mờ.</li>
            <li><b>Hệ xương:</b> Quan sát xương và khớp bên trong.</li>
            <li><b>Hệ tuần hoàn:</b> Bật lớp mạch máu để xem trên toàn thân. Mở bản đồ để lọc và xem chi tiết từng mạch.</li>
            <li><b>Nội tạng và thần kinh:</b> Bật từng lớp để quan sát vị trí tương đối trong cơ thể.</li>
          </ul>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="btn btn-primary btn-sm" href="#/co-the-nguoi/circulation">Chi tiết mạch máu</a>
            <a class="btn btn-ghost btn-sm" href="#/co-the-nguoi/organs">Thư viện cơ quan</a>
          </div>
        </div>
      </aside>
    </div>`;
  }

  function pickingLayers() {
    if (state.muscle && musclePivot) return [{key:"muscle",root:musclePivot}];
    if (state.skeleton && skelPivot) return [{key:"skeleton",root:skelPivot}];
    if (state.circulation && circulation) return [{key:"circulation",root:circulation.pivot}];
    return Object.keys(extras).filter(k=>state[k] && extras[k].pivot).map(k=>({key:k,root:extras[k].pivot}));
  }
  function applyLayerState() {
    if (bodyPicker) bodyPicker.clear();
    if (musclePivot) musclePivot.visible = state.muscle;
    if (skelPivot) skelPivot.visible = state.skeleton;
    if (circulation) circulation.pivot.visible = state.circulation;
    Object.keys(extras).forEach((key) => { if (extras[key].pivot) extras[key].pivot.visible = state[key]; });
    document.querySelectorAll("[data-blayer]").forEach((b) => {
      const on = state[b.dataset.blayer];
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    document.querySelectorAll("[data-preset]").forEach((b) => {
      const base = state.muscle && state.skeleton && state.circulation;
      const selected = b.dataset.preset === "all" ? base && state.organs && state.nerves
        : b.dataset.preset === "base" ? base && !state.organs && !state.nerves
        : b.dataset.preset === "organs" ? !state.muscle && !state.skeleton && !state.circulation && state.organs && !state.nerves
        : !state.muscle && !state.skeleton && !state.circulation && !state.organs && state.nerves;
      b.classList.toggle("active", Boolean(selected));
      b.setAttribute("aria-pressed", String(Boolean(selected)));
    });
    const op = state.muscleOp;
    muscleMats.forEach((m) => {
      m.transparent = op < 0.99;
      m.opacity = op;
      m.depthWrite = op >= 0.98;
      m.needsUpdate = true;
    });
    if (viewer) viewer.renderOnce();
  }

  function materialKind(mesh) {
    const material = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
    return String(material?.name || "").toLowerCase().replace(/\.\d+$/, "").replace(/[ _-]+/g, "");
  }
  function localBounds(mesh) {
    const geometry = mesh.geometry;
    if (!geometry) return null;
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    const b = geometry.boundingBox;
    return b && !b.isEmpty() ? [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z] : null;
  }
  function hideDuplicateSkeleton(mesh) {
    const kind = materialKind(mesh);
    // Các vật liệu xác định rõ xương, răng và đường khớp sọ.
    if (["bone", "teeth", "suture", "articularcapsule"].includes(kind)) return true;
    // Sụn và mô phụ có thể thuộc nội tạng. Chỉ ẩn khi hộp bao trùng với bộ xương riêng.
    if (!["cartilage", "fat", "none", "null", "", "ligament"].includes(kind)) return false;
    const bounds = localBounds(mesh);
    return !!bounds && skeletonBounds.some((ref) => ref.every((v, i) => Math.abs(v - bounds[i]) < 0.00015));
  }
  async function loadExtra(key) {
    const entry = extras[key];
    if (!entry || !viewer || !viewer.ready || !frame || entry.pivot || entry.loading) return;
    const active = viewer;
    const status = document.querySelector('[data-extra-status="' + key + '"]');
    entry.loading = true;
    entry.error = false;
    if (status) { status.hidden = false; status.textContent = "Đang nạp " + extraSpecs[key].label + "…"; }
    try {
      const gltf = await E().loadGLB(extraSpecs[key].url);
      if (active.cancelled || extras[key] !== entry) {
        gltf.scene.traverse((n) => {
          if (!n.isMesh) return;
          n.geometry.dispose();
          (Array.isArray(n.material) ? n.material : [n.material]).forEach((m) => m.dispose());
        });
        return;
      }
      gltf.scene.traverse((n) => {
        if (!n.isMesh) return;
        if (hideDuplicateSkeleton(n)) { n.visible = false; return; }
        E().tuneModelMaterial(n, { opacity: 1, roughness: 0.6, metalness: 0.04 });
      });
      entry.pivot = placeInFrame(gltf.scene);
      active.root.add(entry.pivot);
      if (status) status.hidden = true;
      applyLayerState();
    } catch (_) {
      if (!active.cancelled && extras[key] === entry) {
        entry.error = true;
        state[key] = false;
        if (status) { status.hidden = false; status.textContent = "Không tải được " + extraSpecs[key].label + ". Bật lại để thử lại."; }
        applyLayerState();
      }
    } finally { entry.loading = false; }
  }

  async function loadCirculation() {
    if (!viewer || !frame || circulation || circulationLoading) return;
    const active = viewer;
    const alignment = frame;
    const status = document.getElementById("b3LayerStatus");
    circulationLoading = true;
    if (status) { status.hidden = false; status.textContent = "Đang nạp hệ tuần hoàn…"; }
    try {
      const res = await window.Models3D.attach(active, "cv", { height: 4, opacity: 1 });
      if (active.cancelled) {
        res.pivot.traverse((n) => { if (n.isMesh) { n.geometry.dispose(); n.material.dispose(); } });
        return;
      }
      // Models.attach tạo pivot để xem riêng. Đặt lại theo cùng phép biến đổi của xương.
      res.pivot.scale.setScalar(alignment.scale);
      res.pivot.position.copy(alignment.center).multiplyScalar(-alignment.scale);
      res.pivot.updateMatrixWorld(true);
      circulation = res;
      if (status) status.hidden = true;
      applyLayerState();
    } catch (err) {
      if (!active.cancelled) {
        state.circulation = false;
        if (status) { status.hidden = false; status.textContent = "Không tải được hệ tuần hoàn. Bật lại lớp để thử lại."; }
        applyLayerState();
      }
    } finally { if (!active.cancelled) circulationLoading = false; }
  }

  /* Dùng một phép biến đổi chung để giữ vị trí tương đối của cả ba hệ trong GLB. */
  function setFrame(obj, targetHeight) {
    obj.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(obj);
    const size = box.getSize(new THREE.Vector3());
    frame = { size, center: box.getCenter(new THREE.Vector3()), scale: targetHeight / Math.max(size.y, 0.0001) };
  }
  function placeInFrame(obj) {
    const wrap = new THREE.Group();
    wrap.add(obj);
    const pivot = new THREE.Group();
    pivot.add(wrap);
    pivot.scale.setScalar(frame.scale);
    pivot.position.copy(frame.center).multiplyScalar(-frame.scale);
    pivot.updateMatrixWorld(true);
    return pivot;
  }

  async function loadModels() {
    const host = document.getElementById("body3dHost");
    const loading = document.getElementById("body3dLoading");
    const loadText = document.getElementById("body3dLoadText");
    const errBox = document.getElementById("body3dError");
    const errText = document.getElementById("body3dErrorText");
    if (!host) return;
    if (bodyPicker) { bodyPicker.dispose(); bodyPicker = null; }
    if (bodyPicker) { bodyPicker.dispose(); bodyPicker = null; }
    if (viewer) { viewer.dispose(); viewer = null; }
    musclePivot = null;
    skelPivot = null;
    muscleMats = [];
    circulation = null;
    circulationLoading = false;
    frame = null;
    skeletonBounds = [];
    extras = freshExtras();
    if (errBox) errBox.hidden = true;
    if (loading) loading.hidden = false;

    try {
      await E().loadVendor();
      if (!host.isConnected) return;
      viewer = E().createViewer(host, {
        camPos: [0, 0.35, 6.4], target: [0, 0, 0],
        minDist: 2.2, maxDist: 14, fov: 44,
        autoRotate: true, autoRotateSpeed: 0.55, particleCount: 60,
      });
      const active = viewer;
      bodyPicker = window.BodyPicking.mount(viewer, host, pickingLayers, () => frame);
      const spinButton = document.querySelector('#body3dStage [data-bact="spin"]');
      if (spinButton) {
        spinButton.setAttribute("aria-pressed", String(active.controls.autoRotate));
        spinButton.classList.toggle("off", !active.controls.autoRotate);
      }

      const TARGET_HEIGHT = 4.0;
      if (loadText) loadText.textContent = "Đang nạp hệ xương & khớp (arthrology.glb · 48.4 MB)…";
      const skelGltf = await E().loadGLB(SKELETON_URL);
      if (active.cancelled || !host.isConnected) return;

      setFrame(skelGltf.scene, TARGET_HEIGHT);
      skelPivot = placeInFrame(skelGltf.scene);
      skelGltf.scene.traverse((n) => {
        if (!n.isMesh) return;
        const bounds = localBounds(n);
        if (bounds) skeletonBounds.push(bounds);
        E().tuneModelMaterial(n, { opacity: 1, roughness: 0.65, metalness: 0.05 });
      });
      viewer.root.add(skelPivot);

      if (loadText) loadText.textContent = "Đang nạp hệ cơ (myology.glb · 153.8 MB)…";
      const muscleGltf = await E().loadGLB(MUSCLE_URL);
      if (active.cancelled || !host.isConnected) return;

      musclePivot = placeInFrame(muscleGltf.scene);
      muscleGltf.scene.traverse((n) => {
        if (!n.isMesh) return;
        const m = E().tuneModelMaterial(n, { opacity: state.muscleOp, roughness: 0.58, metalness: 0.04 });
        muscleMats.push(m);
      });
      viewer.root.add(musclePivot);

      applyLayerState();
      document.querySelectorAll(".ill3d-tool[disabled]").forEach((b) => (b.disabled = false));
      if (loading) loading.hidden = true;
      viewer.ready = true;
      viewer.renderOnce();
      viewer.start();
      if (state.circulation) loadCirculation();
      Object.keys(extras).forEach((key) => { if (state[key]) loadExtra(key); });
    } catch (err) {
      if (loading) loading.hidden = true;
      if (errBox) {
        errBox.hidden = false;
        if (errText) errText.textContent = (err && err.message) || "Không nạp được mô hình cơ thể 3D.";
      }
    }
  }

  function mount() {
    const stage = document.getElementById("body3dStage");
    if (!stage) return;
    state.muscle = state.skeleton = state.circulation = state.organs = state.nerves = true;

    const fullButton = stage.querySelector('[data-bact="full"]');
    function syncExpanded() {
      const expanded = document.fullscreenElement === stage || stage.classList.contains("is-expanded");
      fullButton.setAttribute("aria-pressed", String(expanded));
      fullButton.setAttribute("aria-label", expanded ? "Thu gọn mô hình" : "Mở rộng mô hình");
      fullButton.title = expanded ? "Thu gọn mô hình" : "Mở rộng mô hình";
      if (viewer) viewer.renderOnce();
    }
    function onFullscreenChange() { syncExpanded(); }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    stage._cleanupExpanded = () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      if (document.fullscreenElement === stage) document.exitFullscreen().catch(() => {});
      stage.classList.remove("is-expanded");
    };
    stage.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && stage.classList.contains("is-expanded")) {
        stage.classList.remove("is-expanded");
        syncExpanded();
      }
    });
    fullButton.addEventListener("click", async () => {
      if (document.fullscreenElement === stage) {
        await document.exitFullscreen();
      } else if (stage.classList.contains("is-expanded")) {
        stage.classList.remove("is-expanded");
      } else if (stage.requestFullscreen) {
        try { await stage.requestFullscreen(); }
        catch (_) { stage.classList.add("is-expanded"); }
      } else {
        stage.classList.add("is-expanded");
      }
      syncExpanded();
    });

    stage.querySelector(".ill3d-toolbar").addEventListener("click", (e) => {
      const b = e.target.closest("[data-bact]");
      if (!b || b.disabled || !viewer) return;
      const a = b.dataset.bact;
      if (a === "zoomin") viewer.dolly(0.82);
      else if (a === "zoomout") viewer.dolly(1.22);
      else if (a === "reset") viewer.reset();
      else if (a === "spin") {
        viewer.controls.autoRotate = !viewer.controls.autoRotate;
        b.setAttribute("aria-pressed", String(viewer.controls.autoRotate));
        b.classList.toggle("off", !viewer.controls.autoRotate);
      }
    });

    stage.querySelectorAll("[data-blayer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const layer = btn.dataset.blayer;
        state[layer] = !state[layer];
        applyLayerState();
        if (layer === "circulation" && state.circulation) loadCirculation();
        if (extras[layer] && state[layer]) loadExtra(layer);
      });
    });
    stage.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = btn.dataset.preset;
        const base = preset === "base" || preset === "all";
        state.muscle = state.skeleton = state.circulation = base;
        state.organs = preset === "organs" || preset === "all";
        state.nerves = preset === "nerves" || preset === "all";
        applyLayerState();
        if (state.circulation) loadCirculation();
        Object.keys(extras).forEach((key) => { if (state[key]) loadExtra(key); });
      });
    });
    applyLayerState();

    const opInput = document.getElementById("b3MuscleOp");
    const opOut = document.getElementById("b3MuscleOpOut");
    if (opInput) {
      opInput.addEventListener("input", () => {
        state.muscleOp = Number(opInput.value) / 100;
        if (opOut) opOut.textContent = opInput.value + "%";
        state.muscle = true;
        applyLayerState();
      });
    }

    const retryBtn = document.getElementById("body3dRetry");
    if (retryBtn) retryBtn.addEventListener("click", loadModels);

    loadModels();
  }

  function dispose() {
    const stage = document.getElementById("body3dStage");
    if (stage && stage._cleanupExpanded) stage._cleanupExpanded();
    if (viewer) { viewer.dispose(); viewer = null; }
    musclePivot = null;
    skelPivot = null;
    muscleMats = [];
    circulation = null;
    circulationLoading = false;
    frame = null;
    skeletonBounds = [];
    extras = freshExtras();
  }

  return { render, mount, dispose };
})();
