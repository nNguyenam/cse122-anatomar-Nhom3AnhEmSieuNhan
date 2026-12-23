/* Di chuyển khung nhìn theo các trục trên màn hình. */
window.ViewPan = (function () {
  "use strict";
  const directions = [
    ["up", 0, 1, "Di mô hình lên", "↑"],
    ["left", -1, 0, "Di mô hình sang trái", "←"],
    ["down", 0, -1, "Di mô hình xuống", "↓"],
    ["right", 1, 0, "Di mô hình sang phải", "→"]
  ];
  function move(camera, controls, x, y) {
    if (!controls.enabled) return;
    const THREE = window.THREE;
    const distance = camera.position.distanceTo(controls.target);
    const step = Math.max(distance * 0.065, 0.01);
    const offset = new THREE.Vector3(-x * step, -y * step, 0).applyQuaternion(camera.quaternion);
    camera.position.add(offset);
    controls.target.add(offset);
    controls.update();
  }
  function mount(container, camera, controls) {
    if (!container) return () => {};
    const pad = document.createElement("div");
    pad.className = "view-pan-pad";
    pad.setAttribute("role", "group");
    pad.setAttribute("aria-label", "Di chuyển khung nhìn");
    pad.title = "Di chuyển bằng các nút hoặc Shift + phím mũi tên. Có thể kéo bằng chuột phải.";
    directions.forEach(([id,x,y,label,icon]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "view-pan-" + id;
      button.textContent = icon;
      button.title = label + " (Shift + phím mũi tên)";
      button.setAttribute("aria-label", label);
      button.addEventListener("click", e => { e.stopPropagation(); move(camera, controls, x, y); });
      pad.appendChild(button);
    });
    const onKey = e => {
      if (!e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return;
      const dir = directions.find(d => "Arrow" + d[0][0].toUpperCase() + d[0].slice(1) === e.key);
      if (!dir) return;
      e.preventDefault(); e.stopPropagation();
      move(camera, controls, dir[1], dir[2]);
    };
    container.appendChild(pad);
    container.addEventListener("keydown", onKey, true);
    return () => { container.removeEventListener("keydown", onKey, true); pad.remove(); };
  }
  return { move, mount };
})();
