/* Sơ đồ cơ thể người tương tác, dùng để học vị trí tương đối của cơ quan. */
window.BodyAtlas = (function () {
  "use strict";
  const esc = s => window.Views.esc(String(s ?? ""));
  let system = "circulation", selected = "heart", sex = "female";
  let zoom = 1, center = [210,330];
  const systems = () => window.BODY_ATLAS;
  const visible = s => s.organs.filter(o => !o.sex || o.sex === sex);
  const colors = { aorta:"#e34852", vena:"#416bd9", pulmonary:"#648ae5", "limb-vessels":"#d35a68",
    "right-atrium":"#5279de", "right-ventricle":"#5279de", "left-atrium":"#ed5962", "left-ventricle":"#ed5962" };
  const regions = new Set(["heart","brain","skull","mouth","skin-surface","femur"]);
  function outline() {
    return `<g class="atlas-outline" aria-hidden="true">
      <ellipse cx="210" cy="62" rx="29" ry="40"/>
      <path d="M197 96 L196 119 Q175 126 152 140 Q139 153 151 178 L163 224 Q169 247 160 281 Q150 316 164 344 L182 366 Q210 378 238 366 L256 344 Q270 316 260 281 Q251 247 257 224 L269 178 Q281 153 268 140 Q245 126 224 119 L223 96Z"/>
      <g id="atlasHalf">
        <path d="M157 138 Q139 138 130 160 L110 220 Q104 240 111 255 L96 302 L86 329 Q76 337 72 353 L67 371 Q68 378 73 374 L82 357 L77 377 Q79 383 83 377 L91 357 L88 378 Q91 383 94 376 L101 351 Q108 344 108 331 L124 290 Q135 265 133 248 L147 213 L162 176Z"/>
        <path d="M166 338 Q152 359 156 391 L166 454 Q170 481 165 505 Q157 525 162 552 L170 609 Q164 619 150 628 Q143 634 149 639 L183 639 Q191 635 190 625 L190 598 L196 545 Q199 524 194 505 Q202 473 200 440 L205 373 L191 351Z"/>
      </g>
      <use href="#atlasHalf" transform="translate(420 0) scale(-1 1)"/>
      <g class="atlas-face"><path d="M191 62 Q199 58 205 62 M215 62 Q224 58 230 62 M210 63 L206 76 L213 76 M199 86 Q210 91 222 86"/>
      <path d="M164 179 Q182 190 204 189 M256 179 Q238 190 216 189 M177 303 Q210 315 243 303"/></g>
    </g>`;
  }
  function allOrgans() {
    return systems().flatMap(s => visible(s).map(o => ({...o, systemId:s.id, color:colors[o.id] || s.color})));
  }
  function shownOrgans() {
    const all = allOrgans();
    return system === "all" ? all : all.filter(o => o.systemId === system);
  }
  function chooseDefault() {
    const list = shownOrgans();
    if (!list.some(o => o.id === selected)) selected = list[0]?.id || "";
  }
  function figure() {
    const list = shownOrgans().slice().sort((a,b) =>
      Number(!regions.has(a.id))-Number(!regions.has(b.id)) || Number(a.id===selected)-Number(b.id===selected));
    const w = 420 / zoom, h = 660 / zoom;
    const x = Math.max(0,Math.min(420-w,center[0]-w/2)), y = Math.max(0,Math.min(660-h,center[1]-h/2));
    return `<svg class="atlas-figure" viewBox="${x} ${y} ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ giải phẫu nhìn từ trước">
      ${outline()}
      ${list.map(o => `<g class="atlas-organ ${o.id===selected?"selected":""} ${system==="all"?"atlas-overlap":""}" data-atlas-organ="${esc(o.id)}"
        style="--atlas-color:${o.color}" tabindex="0" role="button" aria-label="${esc(o.name)}" aria-pressed="${o.id===selected}">
        <title>${esc(o.name)}</title><g class="atlas-hit" aria-hidden="true">${o.art}</g>${o.art}</g>`).join("")}
    </svg>`;
  }
  function content() {
    chooseDefault();
    const list = shownOrgans(), current = list.find(o => o.id === selected);
    const lesson = current?.lesson && window.Store.getLesson(current.lesson);
    const studyLink = lesson && (window.Store.currentUser() ? "#/bai-hoc/"+lesson.id : "#/dang-nhap");
    const hasParts = lesson && window.Diagrams.PARTS_DB[lesson.id]?.length;
    return `<div class="atlas-intro"><span class="page-kicker">Sơ đồ tương tác</span>
      <h2>Sơ đồ cơ thể người SVG</h2><p class="muted">Chọn hệ, sau đó bấm vào cơ quan trên hình hoặc trong danh sách để xem vị trí và chức năng.</p></div>
      <div class="atlas-filters">
        <label>Hệ cơ quan <select data-atlas-system>
          <option value="all" ${system==="all"?"selected":""}>Tất cả các hệ</option>
          ${systems().map(s => `<option value="${s.id}" ${s.id===system?"selected":""}>${esc(s.name)}</option>`).join("")}
        </select></label>
        ${system==="reproductive" || system==="all" ? `<label>Sơ đồ sinh sản <select data-atlas-sex>
          <option value="female" ${sex==="female"?"selected":""}>Nữ</option><option value="male" ${sex==="male"?"selected":""}>Nam</option>
        </select></label>` : ""}
      </div>
      <div class="atlas-layout">
        <div class="atlas-stage">
          <div class="atlas-zoom" role="group" aria-label="Phóng to sơ đồ">
            <button type="button" data-atlas-zoom="in" aria-label="Phóng to" ${zoom>=3?"disabled":""}>＋</button>
            <button type="button" data-atlas-zoom="out" aria-label="Thu nhỏ" ${zoom<=1?"disabled":""}>−</button>
            <button type="button" data-atlas-zoom="reset">Đặt lại</button>
          </div>${figure()}<p>Nhìn từ trước · Vị trí minh họa</p>
        </div>
        <div class="atlas-sidebar">
          <h3>Cơ quan và cấu trúc</h3>
          <div class="atlas-organ-list">${list.map(o => `<button type="button" data-atlas-select="${esc(o.id)}"
            class="${o.id===selected?"active":""}" aria-pressed="${o.id===selected}"><span style="--atlas-color:${o.color}"></span>${esc(o.name)}</button>`).join("")}</div>
          ${current ? `<section class="card atlas-info" aria-live="polite">
            <span class="page-kicker">${esc(systems().find(s=>s.id===current.systemId)?.name || "")}</span>
            <h3>${esc(current.name)}</h3><p><b>Vị trí</b><br>${esc(current.pos)}</p>
            <p><b>Chức năng</b><br>${esc(current.fn)}</p>
            ${studyLink ? `<a class="btn btn-ghost btn-sm" href="${esc(studyLink)}">Mở bài liên quan →</a>` : ""}
          </section>` : ""}
        </div>
      </div>
      ${hasParts ? `<section class="atlas-detail"><h3>Sơ đồ bài học liên quan</h3>${window.Diagrams.interactiveHTML(lesson.id)}</section>` : ""}`;
  }
  function render() { return `<section id="bodyAtlas" class="body-atlas">${content()}</section>`; }
  function mount() {
    const root = document.getElementById("bodyAtlas");
    if (!root) return;
    function paint() {
      const scroll = root.querySelector(".atlas-organ-list")?.scrollTop || 0;
      root.innerHTML = content();
      const list = root.querySelector(".atlas-organ-list");
      if (list) list.scrollTop = scroll;
      window.Diagrams.mountInteractive(root);
    }
    window.Diagrams.mountInteractive(root);
    function select(id, focus) {
      if (!shownOrgans().some(o=>o.id===id)) return;
      if (zoom > 1) {
        const shape = root.querySelector(`[data-atlas-organ="${id}"]`);
        if (shape) {
          const box = shape.getBBox();
          if (box.width && box.height) center=[box.x+box.width/2,box.y+box.height/2];
        }
      }
      selected=id; paint();
      if (focus) root.querySelector(`[data-atlas-select="${id}"]`)?.focus({preventScroll:true});
    }
    root.addEventListener("change", e => {
      if (e.target.matches("[data-atlas-system]")) { system=e.target.value; selected=""; zoom=1; center=[210,330]; paint(); }
      else if (e.target.matches("[data-atlas-sex]")) { sex=e.target.value; selected=""; zoom=1; center=[210,330]; paint(); }
    });
    root.addEventListener("click", e => {
      const z = e.target.closest("[data-atlas-zoom]");
      if (z) {
        if (z.dataset.atlasZoom === "reset") { zoom=1; center=[210,330]; }
        else {
          const shape = root.querySelector(`[data-atlas-organ="${selected}"]`);
          if (shape) {
            const box = shape.getBBox();
            if (box.width && box.height) center=[box.x+box.width/2,box.y+box.height/2];
          }
          zoom=Math.max(1,Math.min(3,zoom*(z.dataset.atlasZoom==="in"?1.5:1/1.5)));
        }
        paint(); return;
      }
      const b = e.target.closest("[data-atlas-select], [data-atlas-organ]");
      if (b) select(b.dataset.atlasSelect || b.dataset.atlasOrgan, false);
    });
    root.addEventListener("keydown", e => {
      const b = e.target.closest("[data-atlas-organ]");
      if (b && (e.key==="Enter" || e.key===" ")) { e.preventDefault(); select(b.dataset.atlasOrgan,true); }
    });
  }
  return { render, mount };
})();
