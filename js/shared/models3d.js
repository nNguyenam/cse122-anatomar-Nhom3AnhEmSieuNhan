/* ============================================================
 * AnatomAR — MODELS 3D: cầu nối giữa các file .glb thật
 *              (assets/models/*.glb — thư viện model "Model GP"
 *               do nhóm dự án cung cấp) và Engine3D.
 * ------------------------------------------------------------
 * - attach(): nạp + chuẩn hoá kích thước + chỉnh vật liệu.
 * - tag():    gán nhãn bộ phận theo TÊN NODE thật trong file.
 * - keep():   ẩn/hiện một nhóm giải phẫu (vd chỉ hệ động mạch).
 * - anchor(): toạ độ hotspot suy từ hộp bao của node thật.
 * - heavy():  chặn model 1,5 triệu tam giác trên máy yếu.
 * ============================================================ */

window.Models3D = (function () {
  function E() { return window.Engine3D; }

  /* recolor: tô lại theo QUY ƯỚC CỦA TRANG (đỏ = giàu O₂, xanh = nghèo O₂).
   * File gốc tô ĐM phổi = đỏ, TM phổi = tím (theo loại mạch), trái với chú
   * giải của trang nên ta đổi màu theo hàm lượng oxy và ghi rõ ở chú thích. */
  const SPECS = {
    heart: { url: "assets/models/heart.glb", name: "Tim", height: 4.2, centerY: 0.1 },
    lungs: { url: "assets/models/lungs.glb", name: "Phổi", height: 3.6 },
    brain: { url: "assets/models/brain.glb", name: "Não", height: 3.0 },
    liver: { url: "assets/models/liver.glb", name: "Gan", height: 3.0 },
    kidney: { url: "assets/models/kidney.glb", name: "Thận", height: 3.2 },
    stomach: { url: "assets/models/stomach.glb", name: "Dạ dày", height: 3.4 },
    myology: { url: "assets/models/myology.glb", name: "Hệ cơ toàn thân", height: 5.8, heavy: true },
    arthrology: { url: "assets/models/arthrology.glb", name: "Hệ xương & khớp", height: 5.8, heavy: true },
    cv: {
      url: "assets/models/cardiovascular.glb", name: "Toàn thân hệ tuần hoàn", height: 6.4, heavy: true,
      recolor: {
        artery: "#ff4d5e", vein: "#4f7cff",
        pulmonary_artery: "#4f7cff", pulmonary_vein: "#ff4d5e",
        trapezius: "#d98a6a", cartilage: "#9fb4d8", ligament: "#c98b96",
      },
      /* cơ/sụn/dây chằng nền chỉ làm bóng mờ để định vị; lưu ý vật liệu
       * "Trapezius.001" trong file này thực chất là CƠ TIM (Right_atrium…) */
      ghost: ["cartilage", "ligament"],
    },
  };

  function normMat(name) {
    return String(name || "").toLowerCase().replace(/\.0*\d+$/, "").replace(/[\s-]+/g, "_").replace(/_0$/, "");
  }

  function resolveSpec(key) {
    if (SPECS[key]) {
      const lib = window.Store && window.Store.getModelsLibrary ? window.Store.getModelsLibrary().find((m) => m.key === key) : null;
      return lib ? Object.assign({}, SPECS[key], { name: lib.name, url: lib.url || SPECS[key].url, height: lib.height || SPECS[key].height, heavy: lib.heavy }) : SPECS[key];
    }
    if (window.Store && window.Store.getModelsLibrary) {
      const lib = window.Store.getModelsLibrary().find((m) => m.key === key);
      if (lib) return { url: lib.url || ("assets/models/" + lib.file), name: lib.name, height: lib.height || 3.5, centerY: lib.centerY || 0, heavy: Boolean(lib.heavy) };
    }
    return null;
  }

  /* Máy yếu / màn nhỏ thì không tải model 1,5 triệu tam giác */
  function heavyOK() {
    const cores = navigator.hardwareConcurrency || 4;
    const mem = navigator.deviceMemory || 4;
    return window.innerWidth >= 720 && cores >= 4 && mem >= 3;
  }
  function usable(key) {
    const sp = resolveSpec(key);
    return !!sp && (!sp.heavy || heavyOK());
  }

  function pathOf(mesh) {
    const out = [];
    let n = mesh;
    while (n) { if (n.name) out.unshift(n.name); n = n.parent; }
    return out.join("/");
  }
  /* GLTFLoader thay khoảng trắng/chữ đặc biệt bằng "_": chuẩn hoá lại để
   * từ khoá dạng "aortic arch" khớp được với tên node "Aortic_arch_Artery_0". */
  function lowerPath(mesh) { return pathOf(mesh).toLowerCase().replace(/_/g, " "); }

  /* ---------- GẮN MODEL VÀO VIEWER ----------
   * opts: { height, centerY, opacity, roughness, emissive, pick, onSelectTag } */
  async function attach(v, key, opts) {
    const sp = resolveSpec(key);
    if (!sp) throw new Error("Không đăng ký model: " + key);
    const e = E();
    const o = opts || {};
    const gltf = await e.loadGLB(sp.url);
    // Model nội tiết có một nhóm Skeleton dùng làm nền. Giữ các tuyến khi xem riêng.
    if (key === "endocrine") {
      const background = [];
      gltf.scene.traverse(n => { if (/^(skeleton|female_skin)(?:_|\.|$)/i.test(n.name || "")) background.push(n); });
      background.forEach(n => {
        n.traverse(m => { if (m.isMesh) { m.geometry.dispose(); (Array.isArray(m.material)?m.material:[m.material]).forEach(x=>x.dispose()); } });
        if (n.parent) n.parent.remove(n);
      });
    }
    if (key === "neurology" || key === "splanchnology") {
      gltf.scene.traverse(n => {
        if (!n.isMesh) return;
        const mat = Array.isArray(n.material) ? n.material[0] : n.material;
        if (/^(bone|teeth|suture)(?:\.|$)/i.test(mat?.name || "")) n.visible = false;
      });
    }
    const fit = e.fitModel(gltf.scene, {
      height: o.height || sp.height || 3.6,
      centerY: o.centerY == null ? (sp.centerY || 0) : o.centerY,
    });
    v.root.add(fit.pivot);
    /* Box3.setFromObject ở three r128 KHÔNG tự cập nhật ma trận của node cha
     * → phải chốt matrixWorld trước khi đo hộp bao của từng mesh. */
    fit.pivot.updateMatrixWorld(true);

    const res = { key, spec: sp, pivot: fit.pivot, size: fit.size, scene: gltf.scene, meshes: [], tris: 0 };
    gltf.scene.traverse((n) => { if (n.isMesh) res.meshes.push(n); });

    const opacity = o.opacity == null ? 1 : o.opacity;
    res.meshes.forEach((m) => {
      const mat0 = Array.isArray(m.material) ? m.material[0] : m.material;
      const mk = normMat(mat0 && mat0.name);
      const ghost = (sp.ghost || []).indexOf(mk) >= 0;
      const mat = e.tuneModelMaterial(m, {
        opacity: ghost ? Math.min(0.12, opacity) : opacity,
        roughness: o.roughness == null ? 0.52 : o.roughness,
        metalness: 0.04,
        depthWrite: ghost ? false : opacity >= 0.95,
      });
      if (sp.recolor && sp.recolor[mk]) mat.color.set(sp.recolor[mk]);
      if (o.emissive) {
        mat.emissive.copy(mat.color);
        mat.userData.baseEmissive = o.emissive;
        mat.emissiveIntensity = o.emissive;
      }
      m.castShadow = false; m.receiveShadow = false;
      m.userData.matKey = mk;
      m.userData.ghost = ghost;
      m.userData.path = pathOf(m);
      const pos = m.geometry && m.geometry.attributes && m.geometry.attributes.position;
      if (pos) res.tris += Math.floor(pos.count / 3);
      v.dimmables.push({ mesh: m, baseOpacity: mat.opacity, baseColor: mat.color.clone(), id: null });
      m.userData.dimIndex = v.dimmables.length - 1;
    });
    return res;
  }

  /* ---------- GÁN NHÃN BỘ PHẬN THEO TÊN NODE THẬT ----------
   * rules: [{ id, match: ["aorta"], exclude: ["pulmonary"] }] — mesh nào có
   * tên chính nó hoặc tên node cha khớp `match` (và không khớp `exclude`)
   * sẽ mang partId = id, để hotspot / raycast / highlight cùng chọn một. */
  function tag(v, res, rules) {
    const hit = {};
    res.meshes.forEach((m) => {
      if (m.userData.ghost) return;
      const p = lowerPath(m);
      for (let i = 0; i < rules.length; i++) {
        const r = rules[i];
        const ok = r.match.every((k) => p.indexOf(String(k).toLowerCase()) >= 0) &&
          !(r.exclude || []).some((k) => p.indexOf(String(k).toLowerCase()) >= 0);
        if (!ok) continue;
        m.userData.partId = r.id;
        hit[r.id] = (hit[r.id] || 0) + 1;
        const d = v.dimmables[m.userData.dimIndex];
        if (d) d.id = r.id;
        v.pickables.push(m);
        break;
      }
    });
    return hit;
  }

  /* ---------- ẨN/HIỆN theo bộ lọc ---------- */
  function keep(res, fn) {
    let shown = 0;
    res.meshes.forEach((m) => {
      const on = m.userData.ghost ? true : !!fn(lowerPath(m), m.userData.matKey || "");
      m.visible = on;
      if (on) shown++;
    });
    return shown;
  }
  function showAll(res) { return keep(res, () => true); }

  /* ---------- ANCHOR SUY TỪ NODE THẬT ----------
   * list: [{ id, keywords:[...] , fallback:[x,y,z] }] → [{id, anchor:[x,y,z]}]
   * Tính bằng hộp bao của các mesh cùng tên → không phải ước lượng bằng mắt. */
  function anchors(v, res, list) {
    const e = E();
    const out = [];
    list.forEach((it) => {
      let a = null;
      const named = res.meshes.filter((m) => {
        const p = lowerPath(m);
        return (it.keywords || []).some((k) => p.indexOf(String(k).toLowerCase()) >= 0);
      });
      if (named.length) {
        const box = new THREE.Box3();
        const tmp = new THREE.Box3();
        named.forEach((m) => { tmp.setFromObject(m); box.union(tmp); });
        if (!box.isEmpty()) {
          const c = box.getCenter(new THREE.Vector3());
          const inv = new THREE.Matrix4().copy(v.root.matrixWorld).invert();
          a = c.applyMatrix4(inv);
        }
      }
      if (!a && it.fallback) {
        a = new THREE.Vector3(it.fallback[0] * res.size.x, it.fallback[1] * res.size.y, it.fallback[2] * res.size.z);
      }
      if (a) out.push({ id: it.id, anchor: [a.x, a.y, a.z], measured: named.length > 0 });
    });
    return out;
  }

  return { SPECS, usable, heavyOK, attach, tag, keep, showAll, anchors, normMat, lowerPath };
})();
