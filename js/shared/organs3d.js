/* ============================================================
 * AnatomAR — THƯ VIỆN CƠ QUAN 3D
 * ------------------------------------------------------------
 * Trưng bày đúng các file .glb do nhóm dự án cung cấp
 * (assets/models/*.glb — thư viện "Model GP"): tim, phổi, não,
 * gan, thận, dạ dày, toàn thân hệ tuần hoàn.
 * Mỗi model: xoay / zoom / tự xoay, kèm chú giải trung thực về
 * nguồn gốc lưới và lý do trang không gán nhãn từng cấu trúc.
 * ============================================================ */

window.Organs3D = (function () {
  const E = () => window.Engine3D;
  const M = () => window.Models3D;
  const P = E().PAL;
  const esc = (s) => window.Views.esc(s);
  let viewer = null, stage = null, current = "heart";

  const ITEMS = [
    {
      key: "heart", icon: "🫀", name: "Tim", file: "heart.glb", lesson: "tim", size: "3,3 MB",
      height: 4.2, centerY: 0.1, roughness: 0.62,
      desc: "Lưới giải phẫu tim có ảnh bề mặt, 1 mesh hợp nhất nên không tách từng buồng bằng tên node. Trang Tim 3D dùng chính file này và đặt 8 chấm chú thích theo toạ độ đo từ hộp bao của lưới.",
      facts: ["4 buồng: 2 nhĩ nhận máu, 2 thất bơm máu", "Thành thất trái dày nhất (~3× thất phải)", "Van ba lá · van hai lá · van ĐM chủ · van ĐM phổi"],
    },
    {
      key: "lungs", icon: "🫁", name: "Phổi & khí quản", file: "lungs.glb", lesson: "tuan-hoan-phoi", size: "7,6 MB",
      height: 3.6, roughness: 0.7,
      desc: "Lưới phổi kèm khí quản – phế quản và vùng thanh quản. Trong vòng tuần hoàn phổi, máu đi từ thất phải qua ĐM phổi (nghèo O₂) tới mao mạch quanh phế nang, trao đổi khí rồi về nhĩ trái qua TM phổi (giàu O₂).",
      facts: ["Phổi phải 3 thuỳ · phổi trái 2 thuỳ, có khe tim", "Bề mặt trao đổi khí ~70 m²", "Nhận toàn bộ lượng máu thất phải bơm mỗi phút"],
    },
    {
      key: "brain", icon: "🧠", name: "Não", file: "brain.glb", lesson: "tuan-hoan-he-thong", size: "3,2 MB",
      height: 3.0, roughness: 0.66,
      desc: "Bề mặt não (một mesh hợp nhất) — dùng để minh hoạ cơ quan đích của hai ĐM cảnh trong và ĐM đốt sống. Não chỉ chịu được thiếu oxy khoảng 3–5 phút.",
      facts: ["~2% khối lượng cơ thể nhưng nhận 15–20% lượng tim tống", "Đa giác Willis nối vòng tuần hoàn trước – sau", "Hạch nền, vỏ não, tiểu não, thân não được mô tả trong bài"],
    },
    {
      key: "liver", icon: "🫘", name: "Gan", file: "liver.glb", lesson: "tuan-hoan-he-thong", size: "3,9 MB",
      height: 3.0, roughness: 0.6,
      desc: "Lưới gan (mesh phụ phía trên là phần túi mật/cuống theo nhà cung cấp model, trang không chắc chắn nên không gán nhãn). Gan nhận máu kép: ĐM gan riêng + tĩnh mạch cửa mang máu giàu dinh dưỡng từ ruột.",
      facts: ["Cơ quan đặc lớn nhất (~1,5 kg)", "Tuần hoàn kép: động mạch + tĩnh mạch cửa", "Lọc và chuyển hoá gần như mọi chất hấp thu từ ruột"],
    },
    {
      key: "kidney", icon: "🫀", name: "Thận", file: "kidney.glb", lesson: "mao-mach", size: "8,1 MB",
      height: 3.2, roughness: 0.6,
      desc: "Lưới thận gồm nhiều mesh rời (vỏ, bể, niệu quản, mạch) nhưng tên node chung là Object_n nên không đủ căn cứ để gắn nhãn từng cái. Về chức năng: ~1 triệu cầu thận mỗi bên lọc 180 L dịch/ngày.",
      facts: ["Nhận 20–25% lượng máu tim tống", "Cầu thận = búi mao mạch nằm giữa hai tiểu động mạch", "Đơn vị chức năng: nephron"],
    },
    {
      key: "stomach", icon: "🍽️", name: "Dạ dày", file: "stomach.glb", lesson: "tuan-hoan-he-thong", size: "3,7 MB",
      height: 3.4, roughness: 0.6,
      desc: "Lưới dạ dày — minh hoạ cơ quan đổ máu về tĩnh mạch cửa gan (tâm vị, vị trái/phải, mạc treo). Là ví dụ trực quan cho khái niệm tuần hoàn cửa.",
      facts: ["Máu tĩnh mạch từ dạ dày – ruột về gan trước khi về tim", "ĐM vị trái/tay phải tách từ thân tạng và ĐM gan riêng", "Thành dạ dày giàu mao mạch, dễ chảy máu khi loét"],
    },
    {
      key: "cv", icon: "🩸", name: "Toàn thân hệ tuần hoàn", file: "cardiovascular.glb", lesson: "tuan-hoan-he-thong", size: "47 MB",
      height: 6.4, roughness: 0.5, heavy: true,
      desc: "Model mạch máu đầy đủ nhất trong bộ file: 676 lưới, ~1,5 triệu tam giác, có TÊN từng mạch (Aortic arch, Renal artery, Hepatic portal vein…). Bản đồ tuần hoàn có riêng chế độ “Mạch máu thật” dùng file này với 8 chấm chú thích đo từ chính tên node.",
      facts: ["Động mạch, tĩnh mạch, mạch phổi, cơ tim, sụn – dây chằng tách theo vật liệu", "Bộ lọc lớp hiển thị: chỉ ĐM / chỉ TM / chỉ vòng phổi", "Nặng — chỉ tải trên thiết bị đủ mạnh"],
    },
  ];

  function getItems() {
    if (window.Store && window.Store.getModelsLibrary) {
      return window.Store.getModelsLibrary().filter((m) => m.visible !== false);
    }
    return ITEMS;
  }

  function structureLinks() {
    const selections = [
      ["than-kinh-nao",0],["than-kinh-nao",1],["than-kinh-nao",2],["than-kinh-tuy-song",1],
      ["tiet-nieu-nephron",0],["tiet-nieu-duong-dan",0],["tiet-nieu-duong-dan",1],["tiet-nieu-duong-dan",2],
      ["da-cau-tao",0],["da-cau-tao",1],["da-phan-phu",0],["da-phan-phu",1],["da-phan-phu",2],
      ["bach-huyet-tong-quan",1],["bach-huyet-tong-quan",2],["bach-huyet-hach",1],["bach-huyet-hach",2],
      ["noi-tiet-tong-quan",0],["noi-tiet-tong-quan",1],["noi-tiet-tong-quan",2],["noi-tiet-phan-hoi",0]
    ];
    return `<section class="card mt-2 reveal"><h2>Cấu trúc riêng theo bài</h2>
      <p class="muted small">Mở sơ đồ SVG và thông tin của từng cấu trúc. Mô hình 3D trong bài cung cấp góc nhìn toàn hệ hoặc cơ quan tham chiếu.</p>
      <div class="keyword-list">${selections.map(([id,i])=>{
        const p=window.Diagrams.PARTS_DB[id]?.["p"+i] || window.Diagrams.PARTS_DB[id]?.find(x=>x.id==="p"+i);
        return p ? `<a class="chip" href="#/bai-hoc/${id}/p${i}">${esc(p.name)}</a>` : "";
      }).join("")}</div></section>`;
  }

  function html() {
    const items = getItems();
    const user = window.Store.currentUser();
    if (items.length && !items.some((x) => x.key === current)) current = items[0].key;
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Mô hình .glb thật</span>
      <div class="flex-between" style="gap:12px;">
        <h1 class="page-title" style="margin-bottom:0;">Thư viện cơ quan 3D</h1>
        ${user && user.role === "admin" ? '<a class="btn btn-ghost btn-sm" href="#/quan-tri">⚙ Quản lý thư viện mô hình</a>' : ""}
      </div>
      <p class="page-desc" style="margin-top:10px;">Hiện có <b>${items.length}</b> mô hình giải phẫu đang mở trong thư viện (nạp trực tiếp từ tệp <code>.glb</code>, render bằng Three.js r128).
      Kéo để xoay, cuộn để phóng to.</p>
    </div>
    ${items.length ? `
    <div class="org-layout reveal">
      <div class="org-picker" role="tablist" aria-label="Chọn cơ quan">
        ${items.map((it) => `
          <button class="org-tab${it.key === current ? " active" : ""}" role="tab" aria-selected="${it.key === current}" data-org="${it.key}">
            <span class="ot-ico">${it.icon}</span><span class="ot-name">${esc(it.name)}</span><span class="ot-size">${esc(it.size)}</span>
          </button>`).join("")}
      </div>
      <div class="org-main">
        <div class="ill3d org-stage" id="orgStage">
          <div class="ill3d-stage">
            <div class="ill3d-host" id="orgHost"></div>
            <div class="ill3d-toolbar" role="toolbar" aria-label="Điều khiển mô hình">
              <button class="ill3d-tool" data-oact="zoomin" title="Phóng to" aria-label="Phóng to">＋</button>
              <button class="ill3d-tool" data-oact="zoomout" title="Thu nhỏ" aria-label="Thu nhỏ">－</button>
              <button class="ill3d-tool" data-oact="spin" title="Tự xoay" aria-label="Tự xoay">⟳</button>
              <button class="ill3d-tool" data-oact="reset" title="Đặt lại góc nhìn" aria-label="Đặt lại góc nhìn">⌂</button>
            </div>
            <div class="ill3d-loading" id="orgLoading" role="status"><span class="ill3d-spinner"></span><p>Đang nạp mô hình…</p></div>
            <div class="ill3d-error" id="orgError" hidden><span>⚠️</span><p id="orgErrorText"></p>
              <button class="btn btn-primary btn-sm" data-oact="retry">Thử lại</button></div>
            <span class="ill3d-badge" id="orgBadge">⬢ Model .glb thật</span>
          </div>
        </div>
        <div class="card org-info" id="orgInfo"></div>
      </div>
    </div>` : `<div class="card empty-state reveal"><span class="empty-icon">🧬</span>Quản trị viên hiện đang ẩn toàn bộ mô hình trong thư viện.</div>`}
    ${structureLinks()}`;
  }

  function renderInfo(it) {
    const el = document.getElementById("orgInfo");
    if (!el) return;
    const lesson = it.lesson ? window.Store.getLesson(it.lesson) : null;
    el.innerHTML = `
      <h3 style="font-size:1.05rem;margin-bottom:8px;">${it.icon} ${esc(it.name)}</h3>
      <p class="org-desc">${esc(it.desc)}</p>
      ${it.facts && it.facts.length ? `<ul class="org-facts">${it.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      <div class="org-meta">
        <span class="chip">📦 ${esc(it.file)} · ${esc(it.size)}</span>
        <span class="chip">🧬 Lưới tĩnh, không có hoạt hình bơm</span>
        ${lesson ? `<a class="btn btn-primary btn-sm" href="#/bai-hoc/${it.lesson}">Bài học liên quan: ${esc(lesson.name)}</a>` : ""}
      </div>`;
  }

  async function load(key, forceHeavy) {
    const it = getItems().filter((x) => x.key === key)[0];
    const host = document.getElementById("orgHost");
    const loading = document.getElementById("orgLoading");
    const errBox = document.getElementById("orgError");
    const retryBtn = stage ? stage.querySelector('[data-oact="retry"]') : null;
    if (!it || !host) return;
    current = key;
    document.querySelectorAll("[data-org]").forEach((b) => {
      const on = b.dataset.org === key;
      b.classList.toggle("active", on); b.setAttribute("aria-selected", String(on));
    });
    renderInfo(it);
    if (errBox) errBox.hidden = true;
    if (loading) { loading.hidden = false; loading.querySelector("p").textContent = "Đang nạp " + it.file + "…"; }
    if (viewer) { viewer.dispose(); viewer = null; }
    try {
      await E().loadVendor();
      if (!host.isConnected) return;
      if (!forceHeavy && it.heavy && !M().usable(it.key)) {
        if (loading) loading.hidden = true;
        if (errBox) {
          errBox.hidden = false;
          document.getElementById("orgErrorText").textContent =
            "File nặng (>30 MB) có thể tải chậm trên thiết bị nhỏ hoặc di động.";
          if (retryBtn) {
            retryBtn.textContent = "Vẫn tải mô hình";
            retryBtn.onclick = () => load(current, true);
          }
        }
        return;
      }
      if (retryBtn) {
        retryBtn.textContent = "Thử lại";
        retryBtn.onclick = () => load(current, true);
      }
      const autoSpin = window.Store && window.Store.getSystemConfig ? window.Store.getSystemConfig().autoRotate3D !== false : true;
      viewer = E().createViewer(host, {
        camPos: [0.6, 0.5, it.heavy ? 12 : 7.6], target: [0, it.centerY || 0, 0],
        minDist: it.heavy ? 5 : 3.5, maxDist: it.heavy ? 26 : 16,
        autoRotate: autoSpin, autoRotateSpeed: 0.8, particleCount: 70, fov: 45,
      });
      await M().attach(viewer, it.key, { height: it.height, centerY: it.centerY || 0, roughness: it.roughness });
      /* người dùng đổi tab khi model đang tải dở → viewer đã bị huỷ */
      if (viewer.cancelled || !host.isConnected) return;
      const badge = document.getElementById("orgBadge");
      if (badge) badge.textContent = "⬢ " + it.file + " · kéo để xoay";
      if (loading) loading.hidden = true;
      viewer.ready = true; viewer.renderOnce(); viewer.start();
    } catch (err) {
      if (loading) loading.hidden = true;
      if (errBox) { errBox.hidden = false; document.getElementById("orgErrorText").textContent = (err && err.message) || "Không nạp được mô hình."; }
    }
  }

  function mount(modelKey) {
    stage = document.getElementById("orgStage");
    if (!stage) return;
    document.querySelector(".org-picker").addEventListener("click", (e) => {
      const b = e.target.closest("[data-org]"); if (b) load(b.dataset.org);
    });
    stage.querySelector(".ill3d-toolbar").addEventListener("click", (e) => {
      const b = e.target.closest("[data-oact]"); if (!b || !viewer) return;
      const a = b.dataset.oact;
      if (a === "zoomin") viewer.dolly(0.82);
      else if (a === "zoomout") viewer.dolly(1.22);
      else if (a === "reset") viewer.reset();
      else if (a === "spin") { viewer.controls.autoRotate = !viewer.controls.autoRotate; b.classList.toggle("off", !viewer.controls.autoRotate); }
    });
    load(modelKey && getItems().some(it => it.key === modelKey) ? modelKey : current);
  }

  function dispose() { if (viewer) { viewer.dispose(); viewer = null; } }

  return { render: html, mount, dispose, ITEMS };
})();
