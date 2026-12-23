/* ============================================================
 * AnatomAR — ILLUSTRATIONS 3D: minh họa 3D cho các bài học & Hero
 * ------------------------------------------------------------
 * Chỉ sử dụng các file .glb thật do người dùng cung cấp trong
 * assets/models/ (Model GP). Không tự dựng hình học 3D giả.
 * Các bài chưa có model thật tương ứng hiển thị trạng thái
 * "Chưa có mô hình".
 * ============================================================ */

window.Illustrations3D = (function () {
  const E = window.Engine3D;
  const P = E.PAL;
  const esc = (s) => window.Views.esc(s);
  const active = new Map();

  /* ---------- Helper: dòng hạt chảy dọc đường cong (gắn lên model thật) ---------- */
  function addFlow(v, pts, opts) {
    const o = opts || {};
    const curve = E.curveOf(pts);
    const N = o.count || 30;
    const ts = Array.from({ length: N }, (_, i) => i / N);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    let stops = null;
    if (o.stops) {
      stops = o.stops.map((s) => [s[0], new THREE.Color(s[1])]);
      geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    }
    const mat = new THREE.PointsMaterial({
      size: o.size || 0.11, vertexColors: !!stops, color: new THREE.Color(o.color || P.red),
      transparent: true, opacity: 0.95, depthWrite: false, sizeAttenuation: true,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    v.root.add(points);
    let playing = true;
    const vv = new THREE.Vector3(), cc = new THREE.Color();
    function colorAt(t) {
      if (!stops) return cc.set(o.color || P.red);
      let a = stops[0], b = stops[stops.length - 1];
      for (let i = 0; i < stops.length - 1; i++) {
        if (t >= stops[i][0] && t <= stops[i + 1][0]) { a = stops[i]; b = stops[i + 1]; break; }
      }
      const k = b[0] === a[0] ? 0 : (t - a[0]) / (b[0] - a[0]);
      return cc.copy(a[1]).lerp(b[1], THREE.MathUtils.clamp(k, 0, 1));
    }
    v.onUpdate((t, dt) => {
      if (playing) for (let i = 0; i < N; i++) ts[i] = (ts[i] + dt * (o.speed || 0.05)) % 1;
      const pos = geo.attributes.position, col = geo.attributes.color;
      for (let i = 0; i < N; i++) {
        curve.getPoint(ts[i] % 1, vv);
        pos.setXYZ(i, vv.x, vv.y, vv.z);
        if (col) { const c = colorAt(ts[i] % 1); col.setXYZ(i, c.r, c.g, c.b); }
      }
      pos.needsUpdate = true; if (col) col.needsUpdate = true;
    });
    return { setPlaying(p) { playing = p; }, isPlaying() { return playing; } };
  }

  /* ---------- Bài "tim": dùng model .glb THẬT (heart.glb) ---------- */
  const HEART_PARTS = [
    { id: "tam-nhi-phai", num: 1, label: "Tâm nhĩ phải", color: P.blue, position: "Buồng trên bên phải tim, nhận máu từ tĩnh mạch chủ.", function: "Nhận máu nghèo oxy từ toàn cơ thể rồi đẩy xuống tâm thất phải." },
    { id: "tam-that-phai", num: 2, label: "Tâm thất phải", color: P.deepblue, position: "Buồng dưới bên phải, thành cơ mỏng hơn thất trái.", function: "Bơm máu nghèo oxy lên phổi qua động mạch phổi." },
    { id: "tam-nhi-trai", num: 3, label: "Tâm nhĩ trái", color: "#ff6b7a", position: "Buồng trên bên trái, nhận máu từ tĩnh mạch phổi.", function: "Nhận máu giàu oxy từ phổi rồi đẩy xuống tâm thất trái." },
    { id: "tam-that-trai", num: 4, label: "Tâm thất trái", color: P.deepred, position: "Buồng dưới bên trái, thành cơ dày nhất tim.", function: "Bơm máu giàu oxy đi toàn cơ thể qua động mạch chủ với áp lực cao." },
    { id: "dong-mach-chu", num: 5, label: "Động mạch chủ", color: P.red, position: "Động mạch lớn nhất, rời thất trái, quai rồi chạy xuống cơ thể.", function: "Đưa máu giàu oxy đi nuôi toàn bộ cơ quan." },
    { id: "dong-mach-phoi", num: 6, label: "Động mạch phổi", color: P.sky, position: "Rời thất phải, chia hai nhánh vào hai phổi.", function: "Đưa máu nghèo oxy lên phổi — động mạch duy nhất chở máu nghèo oxy." },
    { id: "tinh-mach-chu", num: 7, label: "Tĩnh mạch chủ", color: "#5b8cff", position: "Tĩnh mạch chủ trên và dưới, đổ về nhĩ phải.", function: "Thu máu nghèo oxy từ khắp cơ thể về tim." },
    { id: "van-tim", num: 8, label: "Van tim", color: P.amber, position: "Van ba lá, hai lá, van động mạch chủ và động mạch phổi.", function: "Van một chiều giúp máu chảy đúng hướng, không trào ngược." },
  ];

  function buildHeartReal(v, res) {
    const HD = window.DATA_HEART3D;
    const sz = res.size, cy = HD.modelCenterY || 0;
    const blobs = {};
    const parts = HEART_PARTS.map((p) => {
      const d = HD.parts.filter((x) => x.id === p.id)[0] || {};
      const an = d.anchorNorm || [0, 0, 0];
      const bn = d.blobNorm || [0.14, 0.14, 0.14];
      const pos = [an[0] * sz.x, cy + an[1] * sz.y, an[2] * sz.z];
      blobs[p.id] = E.blob(v.root, v.sphereGeo, pos, [bn[0] * sz.x, bn[1] * sz.y, bn[2] * sz.z], p.color);
      return Object.assign({}, p, { anchor: pos });
    });
    v.onUpdate((t, dt) => {
      const k = 1 - Math.pow(0.002, dt);
      Object.keys(blobs).forEach((id) => {
        const m = blobs[id].material, on = v.selected === id;
        m.opacity += ((on ? 0.5 : 0) - m.opacity) * k;
        m.emissiveIntensity += ((on ? 0.9 : 0) - m.emissiveIntensity) * k;
      });
    });
    const pts = (HD.flowNorm || []).map((f) => [f[0] * sz.x, cy + f[1] * sz.y, f[2] * sz.z]);
    const flow = pts.length > 3 ? addFlow(v, pts, {
      count: 36, speed: 0.035, size: 0.09,
      stops: [[0, P.blue], [0.3, P.blue], [0.42, P.cyan], [0.54, P.red], [1, P.red]],
    }) : null;
    return { parts, flow, real: true };
  }

  /* ---------- Helper dựng hotspot từ tọa độ chuẩn hóa theo kích thước hộp bao ---------- */
  function buildHotspotsFromNorm(v, res, defs, cyOffset) {
    const sz = res.size;
    const cy = cyOffset || 0;
    const blobs = {};
    const parts = defs.map((d, idx) => {
      const an = d.anchorNorm || [0, 0, 0];
      const bn = d.blobNorm || [0.12, 0.12, 0.12];
      const pos = [an[0] * sz.x, cy + an[1] * sz.y, an[2] * sz.z];
      blobs[d.id] = E.blob(v.root, v.sphereGeo, pos, [bn[0] * sz.x, bn[1] * sz.y, bn[2] * sz.z], d.color);
      return Object.assign({ num: idx + 1 }, d, { anchor: pos });
    });
    v.onUpdate((t, dt) => {
      const k = 1 - Math.pow(0.002, dt);
      Object.keys(blobs).forEach((id) => {
        const m = blobs[id].material, on = v.selected === id;
        m.opacity += ((on ? 0.45 : 0) - m.opacity) * k;
        m.emissiveIntensity += ((on ? 0.85 : 0) - m.emissiveIntensity) * k;
      });
    });
    return { parts, flow: null, real: true };
  }

  /* ---------- Bài Phổi & Hô hấp: dùng model .glb THẬT (lungs.glb) ---------- */
  function buildLungsReal(v, res) {
    return buildHotspotsFromNorm(v, res, [
      { id: "khi-quan", label: "Khí quản & Thanh quản", color: P.amber, anchorNorm: [0, 0.38, 0.08],
        position: "Ống dẫn khí nằm trước thực quản gồm 16–20 vòng sụn chữ C.", function: "Dẫn luồng khí sạch ấm ẩm từ thanh quản xuống chia đôi ở ngã ba carina." },
      { id: "phe-quan", label: "Phế quản gốc phải & trái", color: P.cyan, anchorNorm: [0.09, 0.16, 0.06],
        position: "Tách đôi từ ngã ba khí–phế quản vào rốn hai phổi.", function: "Phế quản phải to, ngắn và dốc hơn nên dị vật dễ rơi vào bên phải." },
      { id: "phoi-phai", label: "Phổi phải (3 thùy)", color: P.sky, anchorNorm: [-0.28, -0.02, 0.14],
        position: "Nằm trong khoang ngực phải, có khe ngang và khe chếch.", function: "Chứa hàng trăm triệu phế nang trao đổi O₂ – CO₂ với mao mạch phổi." },
      { id: "phoi-trai", label: "Phổi trái (2 thùy + Khuyết tim)", color: P.blue, anchorNorm: [0.28, -0.05, 0.14],
        position: "Khoang ngực trái, có khuyết tim nhường chỗ cho mỏm tim.", function: "Gồm thùy trên và thùy dưới, bọc bởi hai lá màng phổi áp suất âm." },
      { id: "phe-nang", label: "Vùng phế nang & Màng hô hấp", color: P.red, anchorNorm: [-0.22, -0.25, 0.18],
        position: "Tận cùng các tiểu phế quản, bao quanh bởi lưới mao mạch dày đặc.", function: "Thực hiện khuếch tán O₂ vào máu và thải CO₂ ra ngoài." },
    ]);
  }

  /* ---------- Hệ cơ (myology.glb) ---------- */
  function buildMyologyReal(v, res) {
    return buildHotspotsFromNorm(v, res, [
      { id: "co-dau-co", label: "Cơ vùng Đầu – Mặt & Ức-đòn-chũm", color: P.amber, anchorNorm: [0.08, 0.38, 0.12],
        position: "Cơ nhai (cắn, thái dương), cơ bám da mặt và hai dải ức-đòn-chũm ở cổ.", function: "Biểu cảm khuôn mặt, nhai nuốt, xoay và gập cổ." },
      { id: "co-nguc-bung", label: "Cơ Ngực lớn & Thành bụng", color: P.red, anchorNorm: [-0.14, 0.16, 0.18],
        position: "Cơ ngực lớn phía trên; 4 lớp cơ bụng (thẳng bụng, chéo ngoài/trong, ngang) phía dưới.", function: "Khép cánh tay, bảo vệ tạng bụng, gập thân và hỗ trợ hô hấp gắng sức." },
      { id: "co-lung", label: "Cơ Thang & Cơ Lưng rộng", color: P.green, anchorNorm: [0, 0.18, -0.18],
        position: "Phủ dọc mặt sau cổ–vai (cơ thang) và lưng giữa–dưới (lưng rộng).", function: "Nâng–khép xương bả vai, giữ thẳng cột sống và kéo cánh tay ra sau." },
      { id: "co-chi-tren", label: "Cơ Delta, Nhị đầu & Tam đầu cánh tay", color: P.cyan, anchorNorm: [-0.42, 0.12, 0.04],
        position: "Mỏm vai (delta), mặt trước cánh tay (nhị đầu) và mặt sau (tam đầu).", function: "Dạng vai, gấp và duỗi khớp khuỷu, sấp–ngửa cẳng tay và cầm nắm." },
      { id: "co-mong-dui", label: "Cơ Mông lớn, Tứ đầu đùi & Gân kheo", color: P.orange, anchorNorm: [-0.16, -0.12, 0.15],
        position: "Vùng mông, mặt trước đùi (4 đầu) và mặt sau đùi (3 cơ gân kheo).", function: "Giữ thăng bằng khung chậu, duỗi hông, duỗi và gấp khớp gối." },
      { id: "co-cang-chan", label: "Cơ Chày trước & Bụng chân – Gân Achilles", color: P.purple, anchorNorm: [0.16, -0.34, -0.08],
        position: "Ống quyển trước (chày trước) và bắp chân sau (bụng chân + cơ dép).", function: "Nhấc bàn chân khi bước, kiễng gót bật chạy và ép tĩnh mạch đẩy máu về tim." },
    ]);
  }

  /* ---------- Hệ xương (arthrology.glb) ---------- */
  function buildSkeletonReal(v, res) {
    return buildHotspotsFromNorm(v, res, [
      { id: "hop-so", label: "Hộp sọ (22 xương sọ não & sọ mặt)", color: P.cyan, anchorNorm: [0, 0.42, 0.1],
        position: "Đỉnh trục cơ thể — gồm khối sọ não và khối sọ mặt (hàm dưới khớp động).", function: "Bao bọc bảo vệ não bộ, mắt, tai trong và hỗ trợ nhai–nói." },
      { id: "cot-song-nguc", label: "Cột sống (33–34 đốt) & Lồng ngực", color: P.amber, anchorNorm: [0, 0.18, -0.12],
        position: "7 cổ – 12 ngực – 5 thắt lưng – cùng – cụt; phía trước là xương ức & 12 đôi xương sườn.", function: "Trục chịu lực chính, bảo vệ tủy sống, tim và hai lá phổi." },
      { id: "chi-tren", label: "Đai vai, Cánh tay, Quay–Trụ & Bàn tay", color: P.blue, anchorNorm: [-0.42, 0.1, 0.04],
        position: "Xương đòn, bả vai, cánh tay, quay (ngoài) – trụ (trong) và 27 xương bàn tay.", function: "Tạo tầm với và cử động tinh vi của đôi tay (sấp–ngửa, cầm nắm)." },
      { id: "khung-chau-dui", label: "Khung chậu & Xương đùi – Bánh chè", color: P.red, anchorNorm: [-0.16, -0.08, 0.14],
        position: "Xương chậu (cánh chậu–ngồi–mu), xương đùi dài nhất cơ thể và xương bánh chè.", function: "Chịu trọng lực toàn thân và truyền lực xuống hai chân." },
      { id: "cang-ban-chan", label: "Xương Chày – Mác & 26 xương Bàn chân", color: P.green, anchorNorm: [0.16, -0.34, 0.1],
        position: "Cẳng chân (chày trong – mác ngoài) và vòm bàn chân (sên, gót…).", function: "Tạo mắt cá vững chắc, phân tán xung lực khi đi đứng và chạy." },
    ]);
  }

  /* ---------- Dạ dày (stomach.glb) ---------- */
  function buildStomachReal(v, res) {
    return buildHotspotsFromNorm(v, res, [
      { id: "tam-vi", label: "Tâm vị (nối thực quản)", color: P.amber, anchorNorm: [-0.08, 0.34, 0.08],
        position: "Cửa trên của dạ dày nơi thực quản xuyên qua cơ hoành đổ xuống.", function: "Cơ thắt thực quản dưới đóng mở một chiều ngăn trào ngược axit." },
      { id: "day-vi", label: "Đáy vị (Vòm trên)", color: P.orange, anchorNorm: [0.24, 0.32, 0.06],
        position: "Phần phình vòm nằm cao bên trái dưới vòm hoành trái.", function: "Thường chứa túi khí nuốt vào và lưu giữ tạm thức ăn mới xuống." },
      { id: "than-vi", label: "Thân vị (3 lớp cơ trơn)", color: P.red, anchorNorm: [0.06, 0.02, 0.16],
        position: "Phần thân rộng nhất của dạ dày, mặt trong nhiều nếp niêm mạc.", function: "Tiết axit HCl, pepsin và nhào trộn thức ăn thành nhũ trấp." },
      { id: "mon-vi", label: "Hang & Cơ thắt môn vị → Tá tràng", color: P.cyan, anchorNorm: [-0.22, -0.26, 0.08],
        position: "Phần thu hẹp cuối dạ dày nối vào đoạn đầu ruột non (tá tràng).", function: "Điều tiết từng lượng nhỏ nhũ trấp đi xuống tá tràng để tiêu hóa tiếp." },
    ]);
  }

  /* ---------- Gan (liver.glb) ---------- */
  function buildLiverReal(v, res) {
    return buildHotspotsFromNorm(v, res, [
      { id: "thuy-phai", label: "Thùy gan phải", color: P.red, anchorNorm: [-0.22, 0.04, 0.2],
        position: "Thùy lớn nằm sát dưới vòm cơ hoành bên phải.", function: "Chiếm đa số khối lượng gan: chuyển hóa đường–đạm–mỡ, khử độc và tạo mật." },
      { id: "thuy-trai", label: "Thùy gan trái", color: P.rose, anchorNorm: [0.26, 0.1, 0.16],
        position: "Thuôn sang vùng thượng vị phía trên dạ dày.", function: "Ngăn cách với thùy phải bởi dây chằng liềm ở mặt trước." },
      { id: "tui-mat", label: "Vùng Túi mật & Cuống gan", color: P.green, anchorNorm: [-0.14, -0.2, 0.18],
        position: "Mặt dưới thùy gan phải và rốn gan (nơi tĩnh mạch cửa đi vào).", function: "Túi mật cô đặc dịch mật tiết xuống tá tràng nhũ tương hóa chất béo." },
    ]);
  }

  /* ---------- Não bộ (brain.glb) ---------- */
  function buildBrainReal(v, res) {
    return buildHotspotsFromNorm(v, res, [
      { id: "thuy-tran", label: "Thùy trán", color: P.red, anchorNorm: [0, 0.18, 0.34],
        position: "Phần trước đại não ngay sau xương trán.", function: "Chỉ huy vận động có ý thức, tư duy logic, lập kế hoạch và phát âm." },
      { id: "thuy-dinh", label: "Thùy đỉnh", color: P.cyan, anchorNorm: [0, 0.36, -0.05],
        position: "Vùng đỉnh trên của bán cầu đại não.", function: "Tiếp nhận và phân tích cảm giác xúc giác, đau, nhiệt và định hướng không gian." },
      { id: "thuy-thai-duong", label: "Thùy thái dương", color: P.amber, anchorNorm: [-0.34, -0.04, 0.04],
        position: "Hai bên bán cầu, ngang vùng thái dương.", function: "Xử lý thính giác, hiểu ngôn ngữ và lưu trữ trí nhớ." },
      { id: "thuy-cham", label: "Thùy chẩm", color: P.purple, anchorNorm: [0, 0.08, -0.36],
        position: "Phần sau cùng của đại não.", function: "Trung tâm xử lý thị giác (hình ảnh, màu sắc, chuyển động)." },
      { id: "tieu-than-nao", label: "Tiểu não & Thân não", color: P.green, anchorNorm: [0, -0.28, -0.2],
        position: "Nằm dưới thùy chẩm, phía sau cầu não và hành não.", function: "Tiểu não giữ thăng bằng; thân não điều hòa nhịp tim, huyết áp và hơi thở." },
    ]);
  }

  /* ---------- Thận (kidney.glb) ---------- */
  function buildKidneyReal(v, res) {
    return buildHotspotsFromNorm(v, res, [
      { id: "vo-than", label: "Lớp Vỏ thận", color: P.red, anchorNorm: [0.22, 0.14, 0.18],
        position: "Phần ngoài cùng của nhu mô thận.", function: "Chứa hàng triệu cầu thận lọc huyết tương (~180 L dịch lọc/ngày)." },
      { id: "tuy-be-than", label: "Tủy thận & Bể thận", color: P.amber, anchorNorm: [-0.04, 0.02, 0.18],
        position: "Vùng trung tâm gồm các tháp thận đổ vào đài và bể thận.", function: "Cô đặc nước tiểu qua quai Henle & ống góp rồi gom vào bể thận." },
      { id: "cuong-mach", label: "Động mạch & Tĩnh mạch thận", color: P.blue, anchorNorm: [-0.26, 0.06, 0.1],
        position: "Đi vào rốn thận từ động mạch chủ bụng và tĩnh mạch chủ dưới.", function: "Đưa ~20–25% lượng máu tim tống mỗi phút vào thận lọc." },
      { id: "nieu-quan", label: "Niệu quản", color: P.cyan, anchorNorm: [-0.18, -0.34, 0.06],
        position: "Ống cơ trơn đi xuống từ bể thận tới bàng quang.", function: "Vận chuyển nước tiểu bằng nhu động xuống bàng quang dự trữ." },
    ]);
  }

  /* ---------- Bài "tong-quan" & "tuan-hoan-he-thong": dùng cardiovascular.glb THẬT ---------- */
  function buildCVReal(v, res) {
    const M = window.Models3D;
    const defs = [
      { id: "tim", num: 1, label: "Tim · 4 buồng", color: P.red, kw: ["atrium", "ventricle", "papillary"], pin: [-0.28, -0.05],
        position: "Trung thất — các mesh Right/Left atrium & ventricle trong model.", function: "Bơm máu liên tục qua vòng phổi và vòng hệ thống." },
      { id: "dong-mach-chu", num: 2, label: "Quai động mạch chủ", color: P.deepred, kw: ["aortic arch"], pin: [0.16, 0.1],
        position: "Node “Aortic arch” — nối ĐM chủ lên và ĐM chủ xuống.", function: "Phân phối máu giàu oxy đi đầu, cổ, chi và các tạng." },
      { id: "dong-mach-phoi", num: 3, label: "Động mạch phổi", color: P.sky, kw: ["pulmonary trunk", "pulmonary artery"], pin: [-0.2, 0.16],
        position: "Node “Root of pulmonary trunk”, “Pulmonary arteries”.", function: "Đưa máu nghèo oxy từ thất phải lên phổi nhận O₂." },
      { id: "tinh-mach-chu", num: 4, label: "Tĩnh mạch chủ trên", color: P.blue, kw: ["superior vena cava"], pin: [0.3, 0.04],
        position: "Node “Superior vena cava” — đổ vào nhĩ phải.", function: "Thu máu nghèo oxy từ đầu, cổ, chi trên về tim." },
    ];
    const measured = M.anchors(v, res, defs.map((d) => ({ id: d.id, keywords: d.kw })));
    const byId = Object.fromEntries(measured.map((m) => [m.id, m.anchor]));
    const sz = res.size;
    const parts = defs.filter((d) => byId[d.id]).map((d) => {
      const a = byId[d.id];
      const off = d.pin || [0, 0];
      return Object.assign({}, d, { anchor: [a[0] + off[0] * sz.x, a[1] + off[1] * sz.y, a[2] + 0.45 * sz.z] });
    });
    M.tag(v, res, defs.map((d) => ({ id: d.id, match: [d.kw[0]] })));
    return { parts, flow: null, real: true };
  }

  /* ================= CẤU HÌNH MỖI BÀI ================= */
  const DEFS = {
    "tong-quan": {
      buildReal: buildCVReal, model: "cv",
      modelOpts: { height: 6.0, centerY: 0, roughness: 0.5 },
      title: "Hệ tuần hoàn toàn thân",
      cam: { camPos: [0, 0.5, 11.5], target: [0, 0, 0], minDist: 5, maxDist: 26 },
      legend: [[P.red, "Động mạch (giàu O₂)"], [P.blue, "Tĩnh mạch (nghèo O₂)"], [P.sky, "ĐM phổi (nghèo O₂)"], [P.rose, "TM phổi (giàu O₂)"]],
    },
    "tim": {
      buildReal: buildHeartReal, model: "heart",
      modelOpts: { height: 4.2, centerY: 0.1, opacity: 1, roughness: 0.62 },
      title: "Bốn buồng tim",
      cam: { camPos: [0.4, 0.9, 8.6], target: [0, 0.15, 0], minDist: 4, maxDist: 16 },
      legend: [[P.blue, "Nửa phải — nghèo O₂"], [P.red, "Nửa trái — giàu O₂"], [P.amber, "Van tim"]],
    },
    "he-dan-truyen": {
      missing: true,
      title: "Hệ dẫn truyền tim",
      missingText: "Chưa có mô hình 3D thật cho hệ dẫn truyền tim (nút SA, nút AV, bó His, mạng Purkinje).",
    },
    "dong-mach": {
      missing: true,
      title: "Thành động mạch",
      missingText: "Chưa có mô hình 3D thật cho cấu tạo 3 lớp thành động mạch.",
    },
    "tinh-mach": {
      missing: true,
      title: "Tĩnh mạch & van",
      missingText: "Chưa có mô hình 3D thật cho cấu tạo tĩnh mạch và van một chiều.",
    },
    "mao-mach": {
      missing: true,
      title: "Giường mao mạch",
      missingText: "Chưa có mô hình 3D thật cho giường mao mạch và trao đổi chất.",
    },
    "mau": {
      missing: true,
      title: "Thành phần máu",
      missingText: "Chưa có mô hình 3D thật cho các thành phần máu (hồng cầu, bạch cầu, tiểu cầu, huyết tương).",
    },
    "tuan-hoan-phoi": {
      buildReal: buildLungsReal, model: "lungs",
      modelOpts: { height: 3.6, centerY: 0, roughness: 0.7 },
      title: "Phổi & khí quản",
      cam: { camPos: [0.4, 0.4, 7.6], target: [0, 0, 0], minDist: 3.5, maxDist: 16 },
      legend: [[P.cyan, "Phổi & khí quản (model .glb thật)"]],
    },
    "tuan-hoan-he-thong": {
      buildReal: buildCVReal, model: "cv",
      modelOpts: { height: 6.0, centerY: 0, roughness: 0.5 },
      title: "Vòng tuần hoàn hệ thống",
      cam: { camPos: [0, 0.5, 11.5], target: [0, 0, 0], minDist: 5, maxDist: 26 },
      legend: [[P.red, "Động mạch — giàu O₂"], [P.blue, "Tĩnh mạch — nghèo O₂"]],
    },
    "co-tong-quan": {
      buildReal: buildMyologyReal, model: "myology",
      modelOpts: { height: 5.8, centerY: 0, roughness: 0.62 },
      title: "Hệ cơ toàn thân (myology.glb)",
      cam: { camPos: [0.4, 0.4, 11.2], target: [0, 0, 0], minDist: 4, maxDist: 24 },
      legend: [[P.amber, "Đầu–cổ"], [P.red, "Ngực–bụng & Đùi"], [P.green, "Lưng"], [P.cyan, "Chi trên"]],
    },
    "co-dau-co-than": {
      buildReal: buildMyologyReal, model: "myology",
      modelOpts: { height: 5.8, centerY: 0, roughness: 0.62 },
      title: "Cơ đầu – cổ & thân mình (myology.glb)",
      cam: { camPos: [0.2, 1.4, 8.6], target: [0, 1.0, 0], minDist: 3.5, maxDist: 22 },
      legend: [[P.amber, "Cơ mặt & Cổ"], [P.red, "Ngực & Bụng"], [P.green, "Cơ lưng"]],
    },
    "co-chi-tren": {
      buildReal: buildMyologyReal, model: "myology",
      modelOpts: { height: 5.8, centerY: 0, roughness: 0.62 },
      title: "Cơ vai & chi trên (myology.glb)",
      cam: { camPos: [-1.4, 0.9, 8.2], target: [-0.8, 0.6, 0], minDist: 3.5, maxDist: 22 },
      legend: [[P.cyan, "Delta · Nhị đầu · Tam đầu · Cẳng tay"]],
    },
    "co-chi-duoi": {
      buildReal: buildMyologyReal, model: "myology",
      modelOpts: { height: 5.8, centerY: 0, roughness: 0.62 },
      title: "Cơ hông & chi dưới (myology.glb)",
      cam: { camPos: [0.4, -0.8, 9.2], target: [0, -1.0, 0], minDist: 3.5, maxDist: 22 },
      legend: [[P.orange, "Mông & Đùi"], [P.purple, "Cẳng chân & Gân Achilles"]],
    },
    "xuong-tong-quan": {
      buildReal: buildSkeletonReal, model: "arthrology",
      modelOpts: { height: 5.8, centerY: 0, roughness: 0.58 },
      title: "Hệ xương toàn thân (arthrology.glb)",
      cam: { camPos: [0.4, 0.4, 11.2], target: [0, 0, 0], minDist: 4, maxDist: 24 },
      legend: [[P.cyan, "Xương trục"], [P.amber, "Chi trên"], [P.red, "Đai chậu & Đùi"], [P.green, "Cẳng–Bàn chân"]],
    },
    "xuong-dau-cot-song": {
      buildReal: buildSkeletonReal, model: "arthrology",
      modelOpts: { height: 5.8, centerY: 0, roughness: 0.58 },
      title: "Sọ, cột sống & lồng ngực (arthrology.glb)",
      cam: { camPos: [0.8, 1.6, 8.4], target: [0, 1.2, 0], minDist: 3.5, maxDist: 22 },
      legend: [[P.cyan, "Hộp sọ"], [P.amber, "Cột sống & Lồng ngực"]],
    },
    "xuong-chi-tren": {
      buildReal: buildSkeletonReal, model: "arthrology",
      modelOpts: { height: 5.8, centerY: 0, roughness: 0.58 },
      title: "Đai vai & xương chi trên (arthrology.glb)",
      cam: { camPos: [-1.4, 0.9, 8.2], target: [-0.8, 0.6, 0], minDist: 3.5, maxDist: 22 },
      legend: [[P.blue, "Đòn · Bả vai · Cánh tay · Quay–Trụ · Bàn tay"]],
    },
    "xuong-chi-duoi": {
      buildReal: buildSkeletonReal, model: "arthrology",
      modelOpts: { height: 5.8, centerY: 0, roughness: 0.58 },
      title: "Đai chậu & xương chi dưới (arthrology.glb)",
      cam: { camPos: [0.4, -0.8, 9.2], target: [0, -1.0, 0], minDist: 3.5, maxDist: 22 },
      legend: [[P.red, "Chậu & Đùi"], [P.green, "Chày–Mác & Bàn chân"]],
    },
    "ho-hap-duong-dan": {
      buildReal: buildLungsReal, model: "lungs",
      modelOpts: { height: 3.6, centerY: 0, roughness: 0.7 },
      title: "Đường dẫn khí & Hai phổi (lungs.glb)",
      cam: { camPos: [0.3, 0.5, 7.2], target: [0, 0.1, 0], minDist: 3.5, maxDist: 16 },
      legend: [[P.amber, "Khí quản"], [P.cyan, "Phế quản & Phổi phải"], [P.blue, "Phổi trái"]],
    },
    "ho-hap-phoi-co": {
      buildReal: buildLungsReal, model: "lungs",
      modelOpts: { height: 3.6, centerY: 0, roughness: 0.7 },
      title: "Phổi & Phế nang (lungs.glb)",
      cam: { camPos: [0.4, 0.3, 7.4], target: [0, 0, 0], minDist: 3.5, maxDist: 16 },
      legend: [[P.sky, "Phổi phải 3 thùy"], [P.blue, "Phổi trái 2 thùy"], [P.red, "Vùng phế nang"]],
    },
    "tieu-hoa-ong": {
      buildReal: buildStomachReal, model: "stomach",
      modelOpts: { height: 3.4, centerY: 0, roughness: 0.6 },
      title: "Dạ dày & Thực quản – Tá tràng (stomach.glb)",
      cam: { camPos: [0.3, 0.3, 7.2], target: [0, 0, 0], minDist: 3.5, maxDist: 15 },
      legend: [[P.amber, "Tâm vị"], [P.orange, "Đáy vị"], [P.red, "Thân vị"], [P.cyan, "Môn vị"]],
    },
    "tieu-hoa-ruot": {
      buildReal: buildStomachReal, model: "stomach",
      modelOpts: { height: 3.4, centerY: 0, roughness: 0.6 },
      title: "Chuyển tiếp Dạ dày → Tá tràng (stomach.glb)",
      cam: { camPos: [-0.4, 0.2, 7.2], target: [0, 0, 0], minDist: 3.5, maxDist: 15 },
      legend: [[P.red, "Dạ dày"], [P.cyan, "Đầu tá tràng (cửa vào ruột non)"]],
    },
    "tieu-hoa-tuyen": {
      buildReal: buildLiverReal, model: "liver",
      modelOpts: { height: 3.2, centerY: 0, roughness: 0.6 },
      title: "Gan & Vùng túi mật (liver.glb)",
      cam: { camPos: [0.2, 0.3, 7.0], target: [0, 0, 0], minDist: 3.5, maxDist: 15 },
      legend: [[P.red, "Thùy phải"], [P.rose, "Thùy trái"], [P.green, "Túi mật & cuống gan"]],
    },
    "than-kinh-trung-uong": {
      buildReal: buildBrainReal, model: "brain",
      modelOpts: { height: 3.0, centerY: 0, roughness: 0.66 },
      title: "Não bộ 3D (brain.glb)",
      cam: { camPos: [1.6, 0.5, 6.8], target: [0, 0, 0], minDist: 3.2, maxDist: 14 },
      legend: [[P.red, "Trán"], [P.cyan, "Đỉnh"], [P.amber, "Thái dương"], [P.purple, "Chẩm"], [P.green, "Tiểu & Thân não"]],
    },
    "tiet-nieu-than": {
      buildReal: buildKidneyReal, model: "kidney",
      modelOpts: { height: 3.2, centerY: 0, roughness: 0.6 },
      title: "Thận & Đường dẫn niệu (kidney.glb)",
      cam: { camPos: [0.3, 0.3, 7.0], target: [0, 0, 0], minDist: 3.2, maxDist: 15 },
      legend: [[P.red, "Vỏ thận"], [P.amber, "Tủy & Bể thận"], [P.blue, "Mạch thận"], [P.cyan, "Niệu quản"]],
    },
  };

  /* ================= HTML KHUNG MINH HỌA ================= */
  function diagramHTML(lessonId) {
    const def = DEFS[lessonId] || DEFS["tong-quan"];
    const id = DEFS[lessonId] ? lessonId : "tong-quan";
    if (def.missing) {
      return `
      <div class="ill3d ill3d-missing">
        <div class="ill3d-stage ill3d-empty-stage">
          <div class="ill3d-missing-box" role="status">
            <span class="ill3d-missing-ico" aria-hidden="true">📦</span>
            <strong>Chưa có mô hình</strong>
            <p>${esc(def.missingText)}</p>
          </div>
        </div>
        <div class="ill3d-info">
          <b>${esc(def.title)}</b>
          <span class="ill3d-hint">Đang chờ bổ sung file mô hình 3D (.glb) thật.</span>
        </div>
      </div>`;
    }
    return `
    <div class="ill3d" data-ill3d="${id}">
      <div class="ill3d-stage">
        <div class="ill3d-host"></div>
        <div class="ill3d-hotspots" aria-label="Các bộ phận trên mô hình"></div>
        <div class="ill3d-toolbar" role="toolbar" aria-label="Điều khiển mô hình 3D">
          <button class="ill3d-tool" data-act="zoomin" disabled aria-label="Phóng to" title="Phóng to">＋</button>
          <button class="ill3d-tool" data-act="zoomout" disabled aria-label="Thu nhỏ" title="Thu nhỏ">－</button>
          <button class="ill3d-tool" data-act="spin" disabled aria-pressed="true" aria-label="Tự xoay" title="Tự xoay">⟳</button>
          <button class="ill3d-tool" data-act="reset" disabled aria-label="Đặt lại góc nhìn" title="Đặt lại góc nhìn">⌂</button>
          <button class="ill3d-tool" data-act="flow" disabled aria-pressed="true" aria-label="Dòng máu" title="Chạy / dừng dòng máu">⏸</button>
        </div>
        <div class="ill3d-loading" role="status"><span class="ill3d-spinner"></span><p>Đang nạp mô hình 3D thật…</p></div>
        <div class="ill3d-error" hidden><span>⚠️</span><p></p><button class="btn btn-primary btn-sm" data-act="retry">Thử lại</button></div>
        <span class="ill3d-badge">⬢ Model .glb thật</span>
      </div>
      <div class="ill3d-info" aria-live="polite">
        <b>${esc(def.title)}</b>
        <span class="ill3d-hint">Kéo để xoay, cuộn để phóng to.</span>
      </div>
      <div class="ill3d-legend">${def.legend.map((l) => `<span class="ill3d-leg"><i style="background:${l[0]}"></i>${esc(l[1])}</span>`).join("")}</div>
    </div>`;
  }

  function heroHTML(compact) {
    return `
    <div class="ill3d ill3d-hero${compact ? " ill3d-compact" : ""}" data-ill3d-hero="1">
      <div class="ill3d-stage">
        <div class="ill3d-host"></div>
        <div class="ill3d-loading" role="status"><span class="ill3d-spinner"></span><p>Đang nạp heart.glb…</p></div>
        <div class="ill3d-error" hidden><span>⚠️</span><p>Không nạp được mô hình tim 3D.</p></div>
        ${compact ? "" : '<span class="ill3d-badge">⬢ heart.glb · kéo để xoay</span>'}
      </div>
    </div>`;
  }

  /* ================= GẮN MỘT MINH HỌA ================= */
  async function mountOne(el, id, forceHeavy) {
    const def = DEFS[id] || DEFS["tong-quan"];
    if (def.missing) return;
    const host = el.querySelector(".ill3d-host");
    const loading = el.querySelector(".ill3d-loading");
    const errBox = el.querySelector(".ill3d-error");
    const info = el.querySelector(".ill3d-info");
    let v = null;
    try {
      await E.loadVendor();
      if (!el.isConnected) return;
      if (!window.Models3D) throw new Error("Thiếu module Models3D.");
      if (!forceHeavy && !window.Models3D.usable(def.model)) {
        if (loading) loading.hidden = true;
        if (errBox) {
          errBox.hidden = false;
          errBox.querySelector("p").textContent = "Mô hình 3D độ phân giải cao này khá nặng trên thiết bị nhỏ hoặc di động.";
          const retry = errBox.querySelector('[data-act="retry"]');
          if (retry) {
            retry.textContent = "Vẫn tải mô hình 3D";
            retry.onclick = () => { errBox.hidden = true; if (loading) loading.hidden = false; mountOne(el, id, true); };
          }
        }
        return;
      }
      v = E.createViewer(host, Object.assign({ autoRotate: true, autoRotateSpeed: 0.5, particleCount: 70 }, def.cam, { pan: false }));
      active.set(el, v);
      if (loading) loading.querySelector("p").textContent = "Đang tải " + window.Models3D.SPECS[def.model].url.split("/").pop() + "…";
      const modelRes = await window.Models3D.attach(v, def.model, def.modelOpts || {});
      if (!el.isConnected || v.cancelled) return;
      const badge = el.querySelector(".ill3d-badge");
      if (badge) badge.textContent = "⬢ Model .glb thật · " + window.Models3D.SPECS[def.model].url.split("/").pop();
      const res = def.buildReal(v, modelRes);
      const layer = el.querySelector(".ill3d-hotspots");
      v.setHotspots(layer, res.parts);
      if (res.parts.length) {
        info.innerHTML = `<b>${esc(def.title)}</b><span class="ill3d-hint">Bấm chấm số trên mô hình để xem tên · vị trí · chức năng.</span>`;
      }
      v.onSelect = (sel) => {
        const p = res.parts.find((x) => x.id === sel);
        if (!p) {
          info.innerHTML = `<b>${esc(def.title)}</b><span class="ill3d-hint">${res.parts.length ? "Bấm chấm số trên mô hình để xem tên · vị trí · chức năng." : "Kéo để xoay, cuộn để phóng to."}</span>`;
        } else {
          info.innerHTML = `<b style="color:${p.color}">${esc(p.label)}</b>
            <span class="ill3d-pos">📍 ${esc(p.position)}</span>
            <span class="ill3d-fn">⚙️ ${esc(p.function)}</span>`;
        }
      };
      const flowBtn = el.querySelector('[data-act="flow"]');
      el.querySelector(".ill3d-toolbar").addEventListener("click", (e) => {
        const btn = e.target.closest(".ill3d-tool"); if (!btn || btn.disabled) return;
        const act = btn.dataset.act;
        if (act === "zoomin") v.dolly(0.82);
        else if (act === "zoomout") v.dolly(1.22);
        else if (act === "reset") v.reset();
        else if (act === "spin") { v.controls.autoRotate = !v.controls.autoRotate; btn.setAttribute("aria-pressed", String(v.controls.autoRotate)); btn.classList.toggle("off", !v.controls.autoRotate); }
        else if (act === "flow" && res.flow) { const p = !res.flow.isPlaying(); res.flow.setPlaying(p); btn.textContent = p ? "⏸" : "▶"; btn.setAttribute("aria-pressed", String(p)); }
      });
      if (!res.flow && flowBtn) flowBtn.style.display = "none";
      const retryBtn = el.querySelector('[data-act="retry"]');
      if (retryBtn) retryBtn.onclick = () => { cleanup(el); window.App.rerender(); };
      el.querySelectorAll(".ill3d-tool[disabled]").forEach((b) => (b.disabled = false));
      if (loading) loading.hidden = true;
      v.ready = true;
      v.renderOnce();
      v.start();
    } catch (err) {
      if (v) { v.dispose(); active.delete(el); }
      if (loading) loading.hidden = true;
      if (errBox) { errBox.hidden = false; errBox.querySelector("p").textContent = (err && err.message) || "Không nạp được mô hình 3D."; }
    }
  }

  async function mountHero(el) {
    const host = el.querySelector(".ill3d-host");
    const loading = el.querySelector(".ill3d-loading");
    const errBox = el.querySelector(".ill3d-error");
    let v = null;
    try {
      await E.loadVendor();
      if (!el.isConnected) return;
      if (!window.Models3D) throw new Error("Thiếu module Models3D.");
      v = E.createViewer(host, { camPos: [0.5, 0.7, 7.2], target: [0, 0.1, 0], minDist: 4, maxDist: 14, autoRotate: true, autoRotateSpeed: 0.8, particleCount: 60, fov: 42, pan: false });
      active.set(el, v);
      await window.Models3D.attach(v, "heart", { height: 4.1, centerY: 0.1, opacity: 1, roughness: 0.62 });
      if (!el.isConnected || v.cancelled) return;
      if (loading) loading.hidden = true;
      v.ready = true;
      v.renderOnce();
      v.start();
    } catch (err) {
      if (v) { v.dispose(); active.delete(el); }
      if (loading) loading.hidden = true;
      if (errBox) errBox.hidden = false;
    }
  }

  function cleanup(el) {
    const v = active.get(el);
    if (v) { v.dispose(); active.delete(el); }
  }
  function mountAll(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-ill3d]").forEach((el) => { if (!active.has(el)) mountOne(el, el.dataset.ill3d); });
    scope.querySelectorAll("[data-ill3d-hero]").forEach((el) => { if (!active.has(el)) mountHero(el); });
  }
  function disposeAll() { [...active.values()].forEach((v) => v.dispose()); active.clear(); }

  return { diagramHTML, heroHTML, mountAll, disposeAll, DEFS };
})();
