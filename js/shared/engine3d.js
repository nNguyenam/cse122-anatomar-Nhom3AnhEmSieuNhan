/* ============================================================
 * AnatomAR — ENGINE 3D: lõi Three.js dùng chung mọi minh họa 3D
 * ------------------------------------------------------------
 * - Nạp vendor Three.js r128 LƯỜI (chỉ trang nào cần 3D mới tải).
 * - createViewer: scene / camera / renderer / OrbitControls / đèn
 *   màu kịch tính / sương mù / hạt bụi trôi / vòng lặp / resize /
 *   dispose / stepFrame (kiểm thử khi tab ẩn).
 * - Hotspot HTML chiếu từ neo 3D, highlight mượt, raycast chọn.
 * - Registry mọi viewer đang sống để dọn sạch khi chuyển trang.
 * ============================================================ */

window.Engine3D = (function () {
  let vendorPromise = null;
  const viewers = new Set();

  /* ---------- Nạp vendor lười (idempotent, dùng chung toàn cục) ----------
   * Ưu tiên CDN (jsDelivr, three r128); nếu CDN lỗi/mất mạng thì rơi về
   * bản vendor lưu cục bộ để trang 3D vẫn chạy. */
  const CDN_BASE = "https://cdn.jsdelivr.net/npm/three@0.128.0/";
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.onload = resolve;
      el.onerror = () => reject(new Error("Không tải được " + src));
      document.head.appendChild(el);
    });
  }
  let meshoptPromise = null;
  function loadMeshopt() {
    if (!meshoptPromise) {
      meshoptPromise = (window.MeshoptDecoder ? Promise.resolve() : loadScript("js/vendor/meshopt_decoder.js"))
        .then(() => {
          if (!window.MeshoptDecoder || !window.MeshoptDecoder.supported) throw new Error("Trình duyệt không hỗ trợ bộ giải nén Meshopt.");
          return window.MeshoptDecoder.ready;
        }).then(() => window.MeshoptDecoder)
        .catch((e) => { meshoptPromise = null; throw e; });
    }
    return meshoptPromise;
  }
  let dracoPromise = null;
  async function loadDracoFor(buf) {
    const header = new DataView(buf);
    const jsonLength = header.getUint32(12, true);
    const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jsonLength)));
    if (!(json.extensionsUsed || []).includes("KHR_draco_mesh_compression")) return null;
    if (!dracoPromise) {
      dracoPromise = (THREE.DRACOLoader ? Promise.resolve() : loadScript("js/vendor/DRACOLoader.js"))
        .then(() => {
          const draco = new THREE.DRACOLoader();
          draco.setDecoderPath("js/vendor/draco/gltf/");
          // file:// không đọc được thư viện Draco bằng XMLHttpRequest.
          if (location.protocol === "file:") {
            draco.setDecoderConfig({type:"js"});
            const loadLibrary=draco._loadLibrary.bind(draco);
            draco._loadLibrary=(url,type)=>{
              if(url!=="draco_decoder.js")return loadLibrary(url,type);
              const ready=window.__DRACO_SOURCE__ ? Promise.resolve() : loadScript("js/vendor/draco/gltf/draco_source.js");
              return ready.then(()=>{
                if(!window.__DRACO_SOURCE__)throw new Error("Không tải được bộ giải nén Draco.");
                return window.__DRACO_SOURCE__;
              });
            };
          }
          return draco;
        }).catch(e => { dracoPromise = null; throw e; });
    }
    return dracoPromise;
  }
  function loadWithFallback(cdnPath, localPath) {
    return loadScript(CDN_BASE + cdnPath).catch(() => loadScript(localPath));
  }
  function loadVendor() {
    if (window.THREE && window.THREE.OrbitControls && window.THREE.GLTFLoader) return Promise.resolve();
    if (!vendorPromise) {
      vendorPromise = loadWithFallback("build/three.min.js", "js/vendor/three.min.js")
        .then(() => loadWithFallback("examples/js/controls/OrbitControls.js", "js/vendor/OrbitControls.js"))
        .then(() => (window.THREE.GLTFLoader ? null : loadWithFallback("examples/js/loaders/GLTFLoader.js", "js/vendor/GLTFLoader.js")))
        .catch((e) => { vendorPromise = null; throw e; });
    }
    return vendorPromise;
  }

  /* ---------- Bảng màu chủ đề y khoa ---------- */
  const PAL = {
    red: "#ff4d5e", deepred: "#e11d48", rose: "#ff8a95",
    blue: "#4f7cff", deepblue: "#3b63e0", sky: "#7c9bff",
    cyan: "#38bdf8", purple: "#c084fc", amber: "#fbbf24",
    orange: "#fb923c", green: "#34d399", plasma: "#fde68a",
    white: "#eaf1ff", slate: "#94a3b8",
  };

  /* ---------- Helper hình học / vật liệu ---------- */
  function stdMat(color, opacity, opts) {
    const o = opts || {};
    return new THREE.MeshStandardMaterial({
      color, roughness: o.roughness == null ? 0.45 : o.roughness,
      metalness: o.metalness == null ? 0.1 : o.metalness,
      transparent: true, opacity: opacity == null ? 1 : opacity,
      emissive: new THREE.Color(o.emissive || color),
      emissiveIntensity: o.emissiveIntensity || 0,
      side: o.side || THREE.FrontSide,
      depthWrite: o.depthWrite == null ? true : o.depthWrite,
    });
  }
  function curveOf(pts) {
    return new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])), false, "catmullrom", 0.5);
  }

  /* ---------- Nạp & chuẩn hoá model .glb thật ----------
   * Cache ArrayBuffer để mỗi trang chỉ tải một lần; parse mới cho từng
   * viewer để viewer nào cũng sở hữu geometry của riêng nó (dispose an toàn).
   * Hỗ trợ cả http(s):// (fetch .glb) lẫn file:// (nạp lười .glb.js nhúng sẵn). */
  const bufCache = {};
  window.__GLB_DATA__ = window.__GLB_DATA__ || {};
  function b64ToBuf(b64) {
    if (Array.isArray(b64)) {
      const parts = b64.map((c) => {
        const bin = atob(c);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        return arr;
      });
      const total = parts.reduce((a, b) => a + b.length, 0);
      const out = new Uint8Array(total);
      let off = 0;
      for (const p of parts) { out.set(p, off); off += p.length; }
      return out.buffer;
    }
    const bin = atob(b64);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }
  function loadGLBScript(url) {
    if (window.__GLB_DATA__[url]) {
      const buf = b64ToBuf(window.__GLB_DATA__[url]);
      delete window.__GLB_DATA__[url];
      return Promise.resolve(buf);
    }
    return loadScript(url + ".js").then(() => {
      if (!window.__GLB_DATA__[url]) throw new Error("Không tìm thấy dữ liệu mô hình nhúng: " + url);
      const buf = b64ToBuf(window.__GLB_DATA__[url]);
      delete window.__GLB_DATA__[url];
      return buf;
    });
  }
  function loadGLB(url, onProgress) {
    if (!bufCache[url]) {
      const p = location.protocol === "file:"
        ? loadGLBScript(url)
        : fetch(url).then((r) => {
            if (!r.ok) throw new Error("Không tải được mô hình (" + r.status + ").");
            return r.arrayBuffer();
          }).catch(() => loadGLBScript(url));
      bufCache[url] = p.catch((e) => { delete bufCache[url]; throw e; });
    }
    return Promise.all([bufCache[url], loadMeshopt()]).then(async ([buf, decoder]) => {
      const draco = await loadDracoFor(buf);
      return new Promise((res, rej) => {
        try {
          const loader = new THREE.GLTFLoader();
          if (typeof loader.setMeshoptDecoder === "function") loader.setMeshoptDecoder(decoder);
          if (draco) loader.setDRACOLoader(draco);
          loader.parse(buf, "", res, rej);
        } catch (e) { rej(e); }
      });
    }).then((gltf) => {
      if (onProgress) onProgress(1);
      return gltf;
    });
  }
  /* Đưa model về hệ quy chiếu cảnh: cao `height`, tâm tại (0, centerY, 0).
   * Trả về pivot để gắn vào root + thông tin khung bao để đặt hotspot. */
  function fitModel(obj, opts) {
    const o = opts || {};
    const height = o.height || 3.4;
    const centerY = o.centerY || 0;
    const wrap = new THREE.Group();
    if (o.zUp) obj.rotation.x = -Math.PI / 2;
    wrap.add(obj);
    wrap.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(wrap);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const longest = Math.max(size.x, size.y, size.z, 0.0001);
    const want = o.byLongest === false ? height / (size.y || 1) : height / longest;
    const pivot = new THREE.Group();
    pivot.add(wrap);
    pivot.scale.setScalar(want);
    pivot.position.set(-center.x * want, centerY - center.y * want, -center.z * want);
    const out = box.getSize(new THREE.Vector3()).multiplyScalar(want);
    return { pivot, size: out, rawSize: size, height: out.y };
  }
  /* Tâm hộp bao của các node có tên chứa từ khóa → neo hotspot thật trên model.
   * Trả tọa độ trong hệ cục bộ của scope (thường là viewer.root). */
  function nodeAnchor(scope, searchRoot, keywords) {
    const found = [];
    scope.updateMatrixWorld(true);
    searchRoot.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(scope.matrixWorld).invert();
    searchRoot.traverse((n) => {
      const name = (n.name || "").toLowerCase();
      if (!name) return;
      if (!keywords.some((k) => name.includes(String(k).toLowerCase()))) return;
      const b = new THREE.Box3().setFromObject(n);
      if (b.isEmpty()) return;
      found.push(b.getCenter(new THREE.Vector3()));
    });
    if (!found.length) return null;
    const c = found.reduce((a, p) => a.add(p), new THREE.Vector3()).divideScalar(found.length);
    return c.applyMatrix4(inv);
  }
  /* Vật liệu model: trong suốt có kiểm soát để đồng bộ nền tối + highlight */
  function tuneModelMaterial(mesh, opts) {
    const o = opts || {};
    const src = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
    const m = src.clone();
    m.transparent = true;
    m.opacity = o.opacity == null ? 1 : o.opacity;
    m.depthWrite = o.depthWrite == null ? m.opacity >= 0.98 : o.depthWrite;
    m.roughness = o.roughness == null ? Math.min(0.85, m.roughness == null ? 0.6 : m.roughness) : o.roughness;
    m.metalness = o.metalness == null ? 0.05 : o.metalness;
    if (!m.emissive) m.emissive = new THREE.Color(0x000000);
    m.userData.baseEmissive = m.emissiveIntensity || 0;
    if (o.tint) m.color.multiply(new THREE.Color(o.tint));
    mesh.material = m;
    return m;
  }
  /* Khối phát sáng đặt tại neo — phản hồi khi model chỉ có 1 mesh chung.
   * root/geo: nhóm cha và hình cầu dùng chung của nơi chứa. */
  function blob(root, geo, pos, scale, color) {
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
      color: new THREE.Color(color), emissive: new THREE.Color(color), emissiveIntensity: 0,
      transparent: true, opacity: 0, roughness: 0.4, metalness: 0, depthWrite: false,
    }));
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.scale.set(scale[0], scale[1], scale[2]);
    mesh.renderOrder = 3;
    root.add(mesh);
    return mesh;
  }

  /* ---------- Tạo một viewer ---------- */
  function createViewer(host, opts) {
    const o = opts || {};
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) {
      throw new Error("Trình duyệt không hỗ trợ WebGL nên không hiển thị được mô hình 3D.");
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, o.pixelRatio || 1.75));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.touchAction = "none";

    const scene = new THREE.Scene();
    const fogColor = new THREE.Color(o.fog || "#070d18");
    scene.fog = new THREE.FogExp2(fogColor.getHex(), o.fogDensity == null ? 0.028 : o.fogDensity);

    const camera = new THREE.PerspectiveCamera(o.fov || 45, 1, 0.1, 200);
    const cp = o.camPos || [0, 0.6, 9];
    camera.position.set(cp[0], cp[1], cp[2]);

    /* Đèn kịch tính: key ấm, rim xanh, fill đỏ, ambient + hemisphere */
    scene.add(new THREE.AmbientLight(0xbdd0ff, 0.5));
    scene.add(new THREE.HemisphereLight(0x9fc0ff, 0x1a1030, 0.45));
    const key = new THREE.DirectionalLight(0xfff2e6, 1.0); key.position.set(4, 5, 6); scene.add(key);
    const rim = new THREE.DirectionalLight(0x4f7cff, 0.7); rim.position.set(-5, 2, -5); scene.add(rim);
    const fill = new THREE.DirectionalLight(0xff4d5e, 0.32); fill.position.set(-3, -3, 4); scene.add(fill);
    const accent = new THREE.PointLight(0x38bdf8, 0.5, 30); accent.position.set(0, 3, -4); scene.add(accent);

    const root = new THREE.Group();
    scene.add(root);

    /* Hạt bụi trôi tạo chiều sâu khí quyển */
    let dust = null;
    if (o.particles !== false) {
      const N = o.particleCount || 130;
      const pos = new Float32Array(N * 3);
      const spread = o.particleSpread || 14;
      for (let i = 0; i < N; i++) {
        pos[i * 3] = (Math.random() - 0.5) * spread;
        pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
        pos[i * 3 + 2] = (Math.random() - 0.5) * spread;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const m = new THREE.PointsMaterial({ color: 0x6f86c9, size: 0.045, transparent: true, opacity: 0.5, depthWrite: false, sizeAttenuation: true });
      dust = new THREE.Points(g, m);
      dust.frustumCulled = false;
      scene.add(dust);
    }

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = o.minDist == null ? 3 : o.minDist;
    controls.maxDistance = o.maxDist == null ? 22 : o.maxDist;
    controls.maxPolarAngle = Math.PI * 0.92;
    controls.enablePan = o.pan !== false;
    const tg = o.target || [0, 0, 0];
    controls.target.set(tg[0], tg[1], tg[2]);
    controls.autoRotate = !!o.autoRotate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    controls.autoRotateSpeed = o.autoRotateSpeed == null ? 0.6 : o.autoRotateSpeed;
    controls.update();
    const removePan = o.pan === false ? () => {} : window.ViewPan.mount(host.parentElement, camera, controls);

    const v = {
      host, renderer, scene, camera, controls, root, dust,
      cancelled: false, ready: false, selected: null,
      clockPrev: 0, updaters: [], dimmables: [], hotspots: [],
      initCamPos: camera.position.clone(), initTarget: controls.target.clone(),
      onPick: o.onPick || null, onSelect: o.onSelect || null,
      pickables: [],
    };

    /* --- hình học dùng chung, tái sử dụng --- */
    v.sphereGeo = new THREE.SphereGeometry(1, 32, 22);
    v.torusGeo = new THREE.TorusGeometry(1, 0.22, 12, 36);

    v.addMesh = function (mesh, id) {
      mesh.userData.partId = id || null;
      const m = mesh.material;
      v.dimmables.push({ mesh, baseOpacity: m.opacity, baseColor: m.color.clone(), id: id || null });
      if (id) v.pickables.push(mesh);
      root.add(mesh);
      return mesh;
    };
    v.ellipsoid = function (pos, scale, color, id, opacity, mopts) {
      const mesh = new THREE.Mesh(v.sphereGeo, stdMat(color, opacity, mopts));
      mesh.position.set(pos[0], pos[1], pos[2]);
      mesh.scale.set(scale[0], scale[1], scale[2]);
      return v.addMesh(mesh, id);
    };
    v.tube = function (pts, radius, color, id, opacity, seg) {
      const geo = new THREE.TubeGeometry(curveOf(pts), seg || 44, radius, 12, false);
      return v.addMesh(new THREE.Mesh(geo, stdMat(color, opacity)), id);
    };
    v.torus = function (pos, radius, tubeR, color, id, rot) {
      const geo = new THREE.TorusGeometry(radius, tubeR, 12, 36);
      const mesh = new THREE.Mesh(geo, stdMat(color, 1, { emissiveIntensity: 0.15 }));
      mesh.position.set(pos[0], pos[1], pos[2]);
      if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
      return v.addMesh(mesh, id);
    };
    v.onUpdate = function (fn) { v.updaters.push(fn); };

    /* --- hotspot HTML --- */
    v.setHotspots = function (layer, items) {
      /* items: [{id, num, label, color, anchor:[x,y,z]}] */
      layer.innerHTML = items.map((it) =>
        `<button class="ill3d-hotspot" data-hs="${it.id}" style="--hc:${it.color}" aria-label="${it.label} — xem chi tiết" title="${it.label}"><span>${it.num != null ? it.num : "•"}</span></button>`
      ).join("");
      v.hotspotLayer = layer;
      v.hotspots = [...layer.querySelectorAll(".ill3d-hotspot")].map((el) => {
        const it = items.find((x) => x.id === el.dataset.hs);
        return { el, id: it.id, anchor: new THREE.Vector3(it.anchor[0], it.anchor[1], it.anchor[2]) };
      });
      layer.addEventListener("click", (e) => {
        const btn = e.target.closest(".ill3d-hotspot");
        if (btn) v.select(btn.dataset.hs);
      });
    };
    v.projectHotspots = function () {
      if (!v.hotspotLayer) return;
      const w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return;
      const vec = new THREE.Vector3();
      const camDir = new THREE.Vector3();
      v.camera.getWorldDirection(camDir);
      v.hotspots.forEach((hs) => {
        const world = root.localToWorld(vec.copy(hs.anchor));
        const p = world.clone().project(v.camera);
        if (p.z > 1) { hs.el.style.opacity = "0"; hs.el.style.pointerEvents = "none"; return; }
        const x = (p.x * 0.5 + 0.5) * w, y = (-p.y * 0.5 + 0.5) * h;
        hs.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%,-50%)`;
        const toAnchor = world.clone().sub(root.position).normalize();
        const facing = toAnchor.dot(camDir);
        const base = facing > 0.2 ? 0.5 : 1;
        hs.el.style.opacity = String(v.selected && v.selected !== hs.id ? Math.min(base, 0.5) : base);
        hs.el.style.pointerEvents = "auto";
        hs.el.classList.toggle("selected", v.selected === hs.id);
      });
    };
    v.select = function (id) {
      v.selected = v.selected === id ? null : id;
      v.hotspots.forEach((hs) => hs.el.classList.toggle("selected", v.selected === hs.id));
      if (v.ready) v.projectHotspots();
      if (v.onSelect) v.onSelect(v.selected);
    };

    /* --- raycast chọn trực tiếp trên lưới --- */
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let downAt = null;
    const canvas = renderer.domElement;
    canvas.addEventListener("pointerdown", (e) => { downAt = [e.clientX, e.clientY]; });
    canvas.addEventListener("pointerup", (e) => {
      if (!downAt) return;
      const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]);
      downAt = null;
      if (moved > 6 || !v.pickables.length) return;
      const r = host.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, v.camera);
      const hit = ray.intersectObjects(v.pickables, false)[0];
      if (hit && hit.object.userData.partId) v.select(hit.object.userData.partId);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (downAt || !v.pickables.length) { return; }
      const r = host.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, v.camera);
      canvas.style.cursor = ray.intersectObjects(v.pickables, false).length ? "pointer" : "grab";
    });

    /* --- resize --- */
    v.resize = function () {
      const w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    v.resize();
    v.resizeObs = new ResizeObserver(v.resize);
    v.resizeObs.observe(host);

    /* --- vòng lặp --- */
    function tick(time) {
      if (v.cancelled) return;
      const dt = v.clockPrev ? Math.min((time - v.clockPrev) / 1000, 0.1) : 0.016;
      v.clockPrev = time;
      const t = time * 0.001;
      for (let i = 0; i < v.updaters.length; i++) v.updaters[i](t, dt, v);
      /* highlight mượt */
      const k = 1 - Math.pow(0.0015, dt);
      for (let i = 0; i < v.dimmables.length; i++) {
        const d = v.dimmables[i];
        const m = d.mesh.material;
        let em = m.userData && m.userData.baseEmissive != null ? m.userData.baseEmissive : 0;
        let op = d.baseOpacity;
        if (v.selected) {
          if (d.id === v.selected) { em = 0.6; op = Math.max(d.baseOpacity, 0.97); }
          else op = d.baseOpacity * 0.28;
        }
        m.emissiveIntensity += (em - m.emissiveIntensity) * k;
        m.opacity += (op - m.opacity) * k;
      }
      if (v.dust) { v.dust.rotation.y += dt * 0.02; v.dust.rotation.x += dt * 0.008; }
      v.controls.update();
      v.renderer.render(v.scene, v.camera);
      v.projectHotspots();
    }
    v.tick = tick;
    v.renderOnce = function () { v.resize(); v.projectHotspots(); v.renderer.render(v.scene, v.camera); };
    v.start = function () { v.renderer.setAnimationLoop(tick); };
    v.stepFrame = function (ms) { tick((v.clockPrev || 0) + (ms || 16)); };

    /* --- điều khiển camera tiện dụng --- */
    v.dolly = function (f) {
      const off = v.camera.position.clone().sub(v.controls.target);
      const len = THREE.MathUtils.clamp(off.length() * f, v.controls.minDistance, v.controls.maxDistance);
      off.setLength(len);
      v.camera.position.copy(v.controls.target).add(off);
      v.controls.update();
    };
    v.rotate = function (dTheta, dPhi) {
      const off = v.camera.position.clone().sub(v.controls.target);
      const sph = new THREE.Spherical().setFromVector3(off);
      sph.theta += dTheta;
      sph.phi = THREE.MathUtils.clamp(sph.phi + dPhi, 0.12, Math.PI * 0.92);
      off.setFromSpherical(sph);
      v.camera.position.copy(v.controls.target).add(off);
      v.controls.update();
    };
    v.reset = function () {
      v.camera.position.copy(v.initCamPos);
      v.controls.target.copy(v.initTarget);
      v.controls.update();
    };

    v.dispose = function () {
      removePan();
      v.cancelled = true;
      viewers.delete(v);
      renderer.setAnimationLoop(null);
      const geos = new Set(), mats = new Set();
      scene.traverse((obj) => {
        if (obj.geometry) geos.add(obj.geometry);
        if (obj.material) (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) => mats.add(m));
      });
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      controls.dispose();
      if (v.resizeObs) v.resizeObs.disconnect();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) renderer.domElement.remove();
    };

    viewers.add(v);
    return v;
  }

  function disposeAll() { [...viewers].forEach((v) => v.dispose()); }
  function getViews() { return [...viewers]; }
  function stepAll(ms) { [...viewers].forEach((v) => v.stepFrame(ms)); }

  return { loadVendor, createViewer, disposeAll, getViews, stepAll, PAL, stdMat, curveOf,
    loadGLB, fitModel, nodeAnchor, tuneModelMaterial, blob };
})();
