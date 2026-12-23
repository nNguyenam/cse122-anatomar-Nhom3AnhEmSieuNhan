/* Trình xem GLB cho từng bài học. SVG cung cấp chú thích cấu trúc chi tiết. */
window.LessonModels = (function () {
  "use strict";
  const map = {
    "tong-quan":"cv",tim:"heart","he-dan-truyen":"heart","dong-mach":"cv","tinh-mach":"cv","mao-mach":"cv",mau:"cv",
    "tuan-hoan-phoi":"lungs","tuan-hoan-he-thong":"cv",
    "co-tong-quan":"myology","co-dau-co-than":"myology","co-chi-tren":"myology","co-chi-duoi":"myology",
    "xuong-tong-quan":"arthrology","xuong-dau-cot-song":"arthrology","xuong-chi-tren":"arthrology","xuong-chi-duoi":"arthrology",
    "phe-nang":"alveoli","ho-hap-duong-dan":"lungs","ho-hap-phoi-co":"lungs","tieu-hoa-ong":"stomach","tieu-hoa-ruot":"splanchnology",
    "tieu-hoa-tuyen":"pancreas","than-kinh-trung-uong":"neurology","tiet-nieu-than":"kidney"
  };
  (window.Curriculum?.added || []).forEach(l=>{ map[l.id]=l.model; });
  const credits={
    "reproductive-male":["prabhatsharma8030","https://sketchfab.com/3d-models/male-reproductive-system-17bdcd1c2e9046d1abde72eff5c2cd0d"],
    "reproductive-female":["stanfordedtechteam","https://sketchfab.com/3d-models/female-reproductive-system-c4d5e725198d4a1997c641d548bb20ce"]
  };
  const active = new Map();
  function item(id) { return (window.Store?.getModelsLibrary() || []).find(m=>m.key===map[id] && m.visible!==false); }
  function esc(s) { return window.Views.esc(s); }
  function html(id, opts) {
    const m=item(id);
    if(!m) return '<div class="notice notice-info">Mô hình bài học hiện chưa có trong thư viện.</div>';
    return `<div class="ill3d lesson-model" data-lesson-model="${esc(id)}" ${opts?.autoload ? "data-model-autoload" : ""}>
      <div class="ill3d-stage">
        <div class="ill3d-host"></div>
        <div class="ill3d-toolbar" role="toolbar" aria-label="Điều khiển mô hình">
          <button type="button" class="ill3d-tool" data-model-act="in" aria-label="Phóng to">＋</button>
          <button type="button" class="ill3d-tool" data-model-act="out" aria-label="Thu nhỏ">－</button>
          <button type="button" class="ill3d-tool" data-model-act="reset" aria-label="Đặt lại">⌂</button>
        </div>
        <div class="ill3d-loading" role="status" hidden><span class="ill3d-spinner"></span><p>Đang tải mô hình…</p></div>
        <div class="ill3d-error" hidden><p>Không tải được mô hình.</p><button type="button" class="btn btn-primary btn-sm" data-model-act="retry">Thử lại</button></div>
        <div class="lesson-model-start" ${m.heavy && !opts?.autoload ? "" : "hidden"}><button type="button" class="btn btn-primary" data-model-act="load">Tải mô hình 3D · ${esc(m.size)}</button></div>
      </div>
      <div class="ill3d-info"><b>${esc(m.name)}</b><span class="ill3d-hint">Kéo để xoay, cuộn để phóng to. ${opts?.autoload ? "Dùng chuột hoặc cảm ứng để quan sát mô hình." : "Sơ đồ SVG bên trên giải thích các cấu trúc của bài."}</span>${credits[m.key] ? '<small><a target="_blank" rel="noopener noreferrer" href="' + credits[m.key][1] + '">' + credits[m.key][0] + '</a> · <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small>' : ""}</div>
    </div>`;
  }
  async function mountOne(el) {
    const m=item(el.dataset.lessonModel);
    if(!m) return;
    const host=el.querySelector(".ill3d-host"), loading=el.querySelector(".ill3d-loading");
    const error=el.querySelector(".ill3d-error"), start=el.querySelector(".lesson-model-start");
    let viewer=null, busy=false;
    async function load() {
      if(busy) return;
      busy=true; start.hidden=true; error.hidden=true; loading.hidden=false;
      try {
        await window.Engine3D.loadVendor();
        if(!el.isConnected) return;
        viewer=window.Engine3D.createViewer(host,{camPos:[0,.2,7.4],target:[0,0,0],minDist:2,maxDist:18,autoRotate:false,pan:false});
        active.set(el,viewer);
        await window.Models3D.attach(viewer,m.key,{height:4.2,centerY:0});
        if(!el.isConnected || viewer.cancelled) return;
        viewer.ready=true; viewer.renderOnce(); viewer.start();
      } catch(err) {
        if(viewer) { viewer.dispose(); active.delete(el); viewer=null; }
        if(el.isConnected) { error.hidden=false; error.querySelector("p").textContent=err.message || "Không tải được mô hình."; }
      } finally { busy=false; loading.hidden=true; }
    }
    el.addEventListener("click", e=>{
      const b=e.target.closest("[data-model-act]"); if(!b) return;
      const act=b.dataset.modelAct;
      if(act==="load" || act==="retry") { load(); return; }
      if(!viewer || viewer.cancelled) return;
      if(act==="in") viewer.dolly(.82);
      else if(act==="out") viewer.dolly(1.22);
      else if(act==="reset") viewer.reset();
    });
    if(!m.heavy || el.hasAttribute("data-model-autoload")) load();
  }
  const observers = new Set();
  function mountAll(root) {
    root.querySelectorAll("[data-lesson-model]").forEach(el => {
      if (!el.hasAttribute("data-model-autoload") || !("IntersectionObserver" in window)) { mountOne(el); return; }
      const observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect(); observers.delete(observer);
        if (el.isConnected) mountOne(el);
      }, { rootMargin: "120px" });
      observers.add(observer); observer.observe(el);
    });
  }
  function disposeAll() {
    observers.forEach(o=>o.disconnect()); observers.clear();
    active.forEach(v=>v.dispose()); active.clear();
  }
  return {html,mountAll,disposeAll,keyFor:id=>map[id] || null};
})();
