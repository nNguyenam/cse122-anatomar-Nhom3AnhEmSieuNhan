/* Các mô hình giải phẫu trong cùng một mục điều hướng. */
window.BodyHub = (function () {
  "use strict";
  const panels = {
    body: { label: "Toàn thân", view: () => window.Body3D },
    circulation: { label: "Bản đồ tuần hoàn", view: () => window.MapView },
    organs: { label: "Cơ quan riêng lẻ", view: () => window.Organs3D },
  };
  function keyOf(key) { return key === "svg" || Object.prototype.hasOwnProperty.call(panels, key) ? key : "body"; }
  function render(key) {
    const selected = keyOf(key);
    return `
      <div class="page-head reveal">
        <span class="page-kicker">Khám phá giải phẫu 3D</span>
        <h1 class="page-title">Cơ thể người</h1>
        <p class="page-desc">Khám phá các lớp giải phẫu toàn thân, bản đồ mạch máu và thư viện cơ quan 3D.</p>
      </div>
      <nav class="body-hub-nav" aria-label="Các phần của cơ thể người">
        ${Object.entries(panels).map(([id, p]) => `<a href="#/co-the-nguoi/${id}" ${id === selected || (id === "body" && selected === "svg") ? 'class="active" aria-current="page"' : ""}>${p.label}</a>`).join("")}
      </nav>
      ${selected === "body" || selected === "svg" ? `<nav class="atlas-mode" aria-label="Chế độ quan sát">
        <a href="#/co-the-nguoi/body" ${selected==="body"?'class="active" aria-current="page"':""}>Mô hình 3D</a>
        <a href="#/co-the-nguoi/svg" ${selected==="svg"?'class="active" aria-current="page"':""}>Sơ đồ SVG</a>
      </nav>` : ""}
      <div class="body-hub-content">${selected === "svg" ? window.BodyAtlas.render() : panels[selected].view().render()}</div>
      ${selected === "organs" ? window.LearningStudio?.organLinks() || "" : ""}`;
  }
  function mount(key, modelKey) {
    const selected = keyOf(key);
    if (selected === "svg") window.BodyAtlas.mount();
    else panels[selected].view().mount(modelKey);
  }
  return { render, mount };
})();
