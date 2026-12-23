/* Nhãn trên bề mặt mô hình toàn thân. */
window.BodyPicking = (function () {
  "use strict";
  const known = [
    [/cerebellum/i, "Tiểu não", "than-kinh-trung-uong"],
    [/white.?matter/i, "Chất trắng", "than-kinh-trung-uong"],
    [/brain/i, "Não", "than-kinh-trung-uong"],
    [/lung/i, "Phổi", "ho-hap-phoi-co"],
    [/bronch/i, "Phế quản", "ho-hap-duong-dan"],
    [/intestine/i, "Ruột", "tieu-hoa-ruot"],
    [/stomach/i, "Dạ dày", "tieu-hoa-ong"],
    [/liver/i, "Gan", "tieu-hoa-tuyen"],
    [/kidney/i, "Thận", "tiet-nieu-than"],
    [/heart/i, "Tim", "tim"],
    [/aortic|aorta/i, "Động mạch chủ", "dong-mach"],
    [/carotid/i, "Động mạch cảnh", "dong-mach"]
  ];
  const namedDetails={
    "Tiểu não":["Nằm ở hố sọ sau, phía sau thân não và dưới các thùy chẩm của đại não.","https://openstax.org/books/anatomy-and-physiology/pages/13-2-the-central-nervous-system"],
    "Chất trắng":["Trong đại não, chất trắng chủ yếu nằm sâu dưới vỏ não; cũng có trong tiểu não và tủy sống.","https://openstax.org/books/anatomy-and-physiology/pages/13-2-the-central-nervous-system"],
    "Não":["Nằm trong hộp sọ. Thân não nối tiếp với tủy sống qua lỗ lớn xương chẩm.","https://openstax.org/books/anatomy-and-physiology/pages/13-2-the-central-nervous-system"],
    "Tim":["Nằm trong trung thất, giữa hai phổi và sau xương ức. Mỏm tim hướng xuống dưới và sang trái.","https://openstax.org/books/anatomy-and-physiology/pages/19-1-heart-anatomy"],
    "Động mạch chủ":["Xuất phát từ tâm thất trái, đi lên thành cung động mạch chủ rồi xuống ngực và bụng.","https://openstax.org/books/anatomy-and-physiology/pages/20-5-circulatory-pathways"],
    "Động mạch cảnh":["Chạy lên hai bên cổ, từ đó các nhánh cấp máu cho đầu và cổ.","https://openstax.org/books/anatomy-and-physiology/pages/20-5-circulatory-pathways"]
  };
  function atlasInfo(layer,name,raw) {
    const atlas=window.BODY_PICK_ATLAS_DATA;
    if (!atlas) return null;
    if (layer==="organs" && raw) {
      const a=Math.floor(raw.x*100)+64, b=Math.floor(raw.y*100), c=Math.floor(raw.z*100)+32;
      if(a<0||a>127||b<0||b>255||c<0||c>63)return null;
      const id=atlas.cells[name]?.[(a<<14)|(b<<6)|c];
      return id ? atlas.organs[id] : null;
    }
    return atlas.nodes[layer]?.[name] || null;
  }
  function describe(layer, material, name, p, raw) {
    const detail=atlasInfo(layer,name,raw);
    if(detail)return detail;
    const text = (material || "") + " " + (name || "");
    for (const [pattern, label, lesson] of known) {
      if (pattern.test(text)) {
        const detail=namedDetails[label];
        return detail ? {label,lesson,position:detail[0],source:detail[1]} : {label,lesson};
      }
    }
    if (layer === "circulation") return {label:/vein/i.test(text) ? "Tĩnh mạch" : /artery/i.test(text) ? "Động mạch" : "Mạch máu", lesson:"tuan-hoan-he-thong"};
    if (layer === "nerves") return {label:"Hệ thần kinh", lesson:"than-kinh-trung-uong"};
    if (layer === "organs") return {label:/intestin/i.test(text) ? "Ruột" : "Vùng nội tạng", lesson:/intestin/i.test(text) ? "tieu-hoa-ruot" : "tieu-hoa-ong"};
    const y=p.y, x=p.x, side=x<.27 || x>.73;
    let region;
    if (y>.88) region=["đầu","sọ","co-dau-co-than","xuong-dau-cot-song"];
    else if (y<.22) region=["cẳng chân và bàn chân","cẳng chân và bàn chân","co-chi-duoi","xuong-chi-duoi"];
    else if (y<.48) region=["đùi","đùi","co-chi-duoi","xuong-chi-duoi"];
    else if (side) region=["chi trên","chi trên","co-chi-tren","xuong-chi-tren"];
    else if (y<.61) region=["bụng và chậu","chậu","co-dau-co-than","xuong-chi-duoi"];
    else if (y<.69) region=["bụng","thắt lưng","co-dau-co-than","xuong-dau-cot-song"];
    else if (y<.82) region=["ngực và lưng","lồng ngực","co-dau-co-than","xuong-dau-cot-song"];
    else region=["cổ và vai","cổ và vai","co-dau-co-than","xuong-dau-cot-song"];
    return layer==="muscle" ? {label:"Vùng cơ "+region[0],lesson:region[2]}
      : {label:"Vùng xương "+region[1],lesson:region[3]};
  }
  function mount(viewer, host, getLayers, getFrame) {
    const wrap = host.parentElement, canvas = viewer.renderer.domElement;
    const overlay = document.createElement("div");
    overlay.className = "body-pick-overlay";
    overlay.hidden = true;
    overlay.innerHTML = '<svg aria-hidden="true"><line/><circle r="4"/></svg><div class="body-pick-label"><span aria-live="polite"></span><a class="body-pick-link" aria-label="Mở bài học liên quan">↗</a></div>';
    const detail=document.createElement("div");
    detail.className="body-pick-detail";
    detail.hidden=true;
    detail.innerHTML='<button type="button" aria-label="Đóng thông tin">×</button><strong></strong><p></p><a target="_blank" rel="noopener noreferrer">Nguồn tham khảo ↗</a>';
    overlay.appendChild(detail);
    wrap.appendChild(overlay);
    const line = overlay.querySelector("line"), dot = overlay.querySelector("circle");
    const label = overlay.querySelector(".body-pick-label"), title = label.querySelector("span"), link = label.querySelector("a");
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    let down = null, selected = null, stopped = false;
    function visible(obj) {
      for (let n = obj; n; n = n.parent) if (!n.visible) return false;
      return true;
    }
    function clear() {
      if (selected) {
        selected.object.material = selected.original;
        selected.clones.forEach(m => m.dispose());
      }
      selected = null; overlay.hidden = true; detail.hidden=true;
    }
    function pick(e) {
      if (!down || down.id !== e.pointerId) return;
      const distance = Math.hypot(e.clientX-down.x, e.clientY-down.y);
      down = null;
      if (distance > 7) return;
      const layers = getLayers().filter(l => l.root && l.root.visible);
      if (!layers.length || !getFrame()) return;
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      ndc.set((e.clientX-r.left)/r.width*2-1, -(e.clientY-r.top)/r.height*2+1);
      ray.setFromCamera(ndc, viewer.camera);
      const hit = ray.intersectObjects(layers.map(l=>l.root), true).find(h => h.object.isMesh && visible(h.object));
      if (!hit) { clear(); return; }
      const layer = layers.find(l => { for (let n=hit.object;n;n=n.parent) if (n===l.root) return true; return false; });
      if (!layer) return;
      clear();
      const frame = getFrame();
      const raw=viewer.root.worldToLocal(hit.point.clone()).divideScalar(frame.scale).add(frame.center);
      const p=raw.clone().sub(frame.center).divide(frame.size).addScalar(.5);
      const obj = hit.object, original = obj.material;
      const materials = Array.isArray(original) ? original : [original];
      const materialName = materials[0]?.name || "";
      let name = obj.name || "";
      for (let n=obj;n && n!==layer.root;n=n.parent) if (/^Object_\d+$/i.test(n.name || "")) { name=n.name; break; }
      const info = describe(layer.key, materialName, name, p, raw);
      const clones = materials.map(m => {
        const c=m.clone();
        if (c.emissive) { c.emissive.set("#38bdf8"); c.emissiveIntensity=.75; }
        else if (c.color) c.color.lerp(new THREE.Color("#38bdf8"), .4);
        return c;
      });
      obj.material = Array.isArray(original) ? clones : clones[0];
      selected = {object:obj, original, clones, point:hit.point.clone()};
      title.textContent = info.label;
      if(info.position) {
        detail.querySelector("strong").textContent=info.label;
        detail.querySelector("p").textContent=info.position;
        detail.querySelector("a").href=info.source;
        detail.hidden=false;
      }
      const signedIn = Boolean(window.Store?.currentUser());
      link.hidden = !signedIn || !info.lesson;
      if (!link.hidden) { link.href = "#/bai-hoc/" + info.lesson; link.setAttribute("aria-label", "Mở bài học liên quan đến " + info.label); }
      else link.removeAttribute("href");
      overlay.hidden = false;
      update();
    }
    function update() {
      if (stopped || !selected) return;
      if (!visible(selected.object)) { clear(); return; }
      const p = selected.point.clone().project(viewer.camera);
      const w = wrap.clientWidth, h = wrap.clientHeight;
      if (!w || !h || p.z < -1 || p.z > 1 || Math.abs(p.x)>1 || Math.abs(p.y)>1) { overlay.style.visibility="hidden"; return; }
      overlay.style.visibility="visible";
      const x=(p.x+1)*w/2, y=(1-p.y)*h/2;
      const lw=label.offsetWidth || 110, lh=label.offsetHeight || 34;
      const lx=Math.max(6,Math.min(w-lw-6,x>w*.55 ? x-lw-30 : x+30));
      const ly=Math.max(6,Math.min(h-lh-6,y-20));
      label.style.left=lx+"px"; label.style.top=ly+"px";
      line.setAttribute("x1",x); line.setAttribute("y1",y);
      line.setAttribute("x2",lx>x ? lx : lx+lw); line.setAttribute("y2",ly+lh/2);
      dot.setAttribute("cx",x); dot.setAttribute("cy",y);
    }
    function pointerDown(e) { down={x:e.clientX,y:e.clientY,id:e.pointerId}; }
    function pointerCancel() { down=null; }
    function keyDown(e) { if (e.key==="Escape") clear(); }
    detail.querySelector("button").addEventListener("click",clear);
    canvas.addEventListener("pointerdown",pointerDown);
    canvas.addEventListener("pointerup",pick);
    canvas.addEventListener("pointercancel",pointerCancel);
    wrap.addEventListener("keydown",keyDown);
    viewer.onUpdate(update);
    return {clear, dispose() {
      stopped=true; clear(); overlay.remove();
      canvas.removeEventListener("pointerdown",pointerDown);
      canvas.removeEventListener("pointerup",pick);
      canvas.removeEventListener("pointercancel",pointerCancel);
      wrap.removeEventListener("keydown",keyDown);
    }};
  }
  return {mount, describe};
})();
