/* ============================================================
 * AnatomAR — DIAGRAMS: minh họa SVG TƯƠNG TÁC cho mọi bài học + icon
 * ------------------------------------------------------------
 * - Mọi cấu trúc giải phẫu trên SVG đều gắn `data-part="..."` để
 *   người học bấm trực tiếp trên hình hoặc bấm thẻ tên bên dưới
 *   nhằm nhận biết Tên · Vị trí · Chức năng.
 * - Hỗ trợ thêm chế độ "Đố nhận biết trên hình" cho từng bài học.
 * ============================================================ */

window.Diagrams = (function () {
  const RED = "#ff4d5e";
  const BLUE = "#4f7cff";
  const MUTED = "#9db0d0";
  const LINE = "#2a3d5f";
  const TXT = "#dfe8fa";
  const CYAN = "#38bdf8";
  const AMBER = "#fbbf24";
  const GREEN = "#34d399";
  const PURPLE = "#c084fc";
  const ORANGE = "#fb923c";

  function defs(uid) {
    return `<defs>
      <marker id="arr-r-${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="${RED}"/></marker>
      <marker id="arr-b-${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="${BLUE}"/></marker>
      <marker id="arr-g-${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="${GREEN}"/></marker>
    </defs>`;
  }
  function label(x, y, text, anchor, color, size) {
    return `<text x="${x}" y="${y}" text-anchor="${anchor || "start"}" fill="${color || MUTED}" font-size="${size || 11.5}" font-family="Be Vietnam Pro, sans-serif">${text}</text>`;
  }
  function wrapPart(id, name, inner) {
    return `<g class="svg-part" data-part="${id}" tabindex="0" role="button" aria-label="${name}">${inner}</g>`;
  }

  /* ---------- Icon nhỏ cho thẻ bài học & hệ cơ quan ---------- */
  const ICONS = {
    overview: `<circle cx="12" cy="12" r="9"/><path d="M3 12h5l2-4 3 8 2-4h6"/>`,
    heart: `<path d="M12 20C6 15.5 3 12.4 3 8.8A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.8c0 3.6-3 6.7-9 11.2z"/>`,
    spark: `<path d="M13 2 5 13h6l-1 9 8-11h-6z"/>`,
    artery: `<path d="M4 20C8 14 8 10 12 8s6-4 8-6"/><path d="M4 20c5-1 8-1 11-4s4-6 5-10" opacity=".5"/>`,
    vein: `<path d="M20 4C14 8 12 10 10 14s-4 5-6 6"/><path d="M9 13l3 1-1 3"/>`,
    capillary: `<path d="M3 6h7M3 12h7M3 18h7M14 6h7M14 12h7M14 18h7M10 6c2 0 2 6 4 6M10 12c2 0 2 6 4 6M10 18c2 0 2-6 4-6"/>`,
    blood: `<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/><circle cx="10" cy="14" r="1.4"/>`,
    lungs: `<path d="M12 3v8M9 8c-3 1-5 4-5 8v3h5c1 0 2-1 2-2V9M15 8c3 1 5 4 5 8v3h-5c-1 0-2-1-2-2V9"/>`,
    body: `<circle cx="12" cy="4.5" r="2.5"/><path d="M12 7v8m0-6-5 3m5-3 5 3m-5 3-3 7m3-7 3 7"/>`,
    muscle: `<path d="M5 17c1-4 3-7 7-8 3-.8 5 .5 6 3 1 2-.5 5-3 6-3 1-6 0-10-1z"/><path d="M8 15c2-2 5-3 8-2" opacity=".7"/>`,
    bone: `<path d="M7 5a2 2 0 0 1 2.8.5L15 11l3.5-1a2 2 0 1 1 1 3.8l-1.5.5.5 1.5a2 2 0 1 1-3.8 1L13.5 14 8.5 9 5.5 9.5A2 2 0 1 1 7 5z"/>`,
    digestive: `<path d="M9 3v4c0 2-3 3-3 7a4 4 0 0 0 4 4h2c3 0 5-2 5-5 0-4-3-6-5-7V3"/><path d="M10 18c0 2 2 3 4 3"/>`,
    liver: `<path d="M4 13c0-4 4-7 10-7 4 0 6 2 6 4 0 3-4 4-7 5-3 1-5 3-7 3-1.5 0-2-2-2-5z"/>`,
    brain: `<path d="M9.5 4a3.5 3.5 0 0 0-3.5 3.5c-1.5.5-2.5 2-2.5 3.5a3.5 3.5 0 0 0 2 3.2A3.5 3.5 0 0 0 9 18h2V4H9.5zM14.5 4A3.5 3.5 0 0 1 18 7.5c1.5.5 2.5 2 2.5 3.5a3.5 3.5 0 0 1-2 3.2A3.5 3.5 0 0 1 15 18h-2V4h1.5z"/>`,
    kidney: `<path d="M8 5c-3 0-5 3-5 7s2 7 5 7c2 0 3-1.5 3-3.5 0-1.5-1-2-1-3.5s1-2 1-3.5C11 6.5 10 5 8 5zM16 5c3 0 5 3 5 7s-2 7-5 7c-2 0-3-1.5-3-3.5 0-1.5 1-2 1-3.5s-1-2-1-3.5C13 6.5 14 5 16 5z"/>`,
  };
  function icon(name, color) {
    const body = ICONS[name] || ICONS.overview;
    return `<svg viewBox="0 0 24 24" fill="none" stroke="${color || "currentColor"}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  /* ================================================================
   * DỮ LIỆU CHÚ THÍCH TƯƠNG TÁC CHO TỪNG CẤU TRÚC TRÊN SVG
   * ================================================================ */
  const PARTS_DB = {
    "tong-quan": [
      { id: "phoi", name: "Phổi & vòng tuần hoàn phổi", color: CYAN, pos: "Hai bên lồng ngực, nối với tim phải qua ĐM phổi", fn: "Trao đổi khí: thải CO₂ và nạp O₂ cho máu trước khi đưa về tim trái." },
      { id: "tim", name: "Tim (bơm 4 buồng)", color: RED, pos: "Trung thất trong lồng ngực, lệch nhẹ sang trái", fn: "Nửa phải bơm máu nghèo O₂ lên phổi; nửa trái bơm máu giàu O₂ đi toàn cơ thể." },
      { id: "co-the", name: "Hệ mao mạch cơ quan", color: GREEN, pos: "Trải khắp não, cơ, gan, thận, ruột và chi", fn: "Giao O₂ và dưỡng chất cho tế bào, thu nhận CO₂ theo tĩnh mạch về tim phải." },
    ],
    "tim": [
      { id: "nhi-phai", name: "Tâm nhĩ phải", color: BLUE, pos: "Buồng trên bên phải tim (trái trên hình nhìn đối diện)", fn: "Nhận máu nghèo O₂ từ tĩnh mạch chủ trên và dưới đổ về." },
      { id: "that-phai", name: "Tâm thất phải", color: BLUE, pos: "Buồng dưới bên phải tim", fn: "Bơm máu nghèo O₂ qua van ĐM phổi lên phổi để trao đổi khí." },
      { id: "nhi-trai", name: "Tâm nhĩ trái", color: RED, pos: "Buồng trên bên trái tim", fn: "Nhận máu giàu O₂ từ 4 tĩnh mạch phổi trở về." },
      { id: "that-trai", name: "Tâm thất trái", color: RED, pos: "Buồng dưới bên trái tim, thành cơ dày nhất", fn: "Tạo áp lực cao (~120 mmHg) bơm máu giàu O₂ vào động mạch chủ nuôi cơ thể." },
      { id: "mach-lon", name: "ĐM chủ, ĐM phổi & TM chủ", color: AMBER, pos: "Các cuống mạch lớn ở đáy tim", fn: "ĐM chủ mang máu giàu O₂ đi cơ thể; ĐM phổi lên phổi; TM chủ đưa máu về nhĩ phải." },
    ],
    "he-dan-truyen": [
      { id: "nut-sa", name: "Nút xoang nhĩ (SA)", color: AMBER, pos: "Thành tâm nhĩ phải, sát miệng tĩnh mạch chủ trên", fn: "Máy tạo nhịp tự nhiên phát 60–100 xung/phút, khởi phát sóng P trên ECG." },
      { id: "nut-av", name: "Nút nhĩ thất (AV)", color: ORANGE, pos: "Vùng thấp vách liên nhĩ", fn: "Làm chậm xung ~0,1 giây để hai nhĩ co bóp xong trước khi thất co." },
      { id: "his-purkinje", name: "Bó His & Mạng Purkinje", color: AMBER, pos: "Chạy dọc vách liên thất và tỏa vào thành hai thất", fn: "Truyền xung nhanh làm hai tâm thất co đồng bộ từ mỏm tim lên (phức bộ QRS)." },
      { id: "ecg", name: "Điện tâm đồ (P – QRS – T)", color: GREEN, pos: "Đường ghi điện học ở đáy hình", fn: "Sóng P: nhĩ khử cực; QRS: thất khử cực; sóng T: thất tái cực." },
    ],
    "dong-mach": [
      { id: "ao-ngoai", name: "Áo ngoài (Tunica externa)", color: MUTED, pos: "Lớp ngoài cùng của thành động mạch", fn: "Mô liên kết bền chắc bảo vệ và neo động mạch vào mô xung quanh." },
      { id: "ao-giua", name: "Áo giữa (Cơ trơn + Đàn hồi)", color: RED, pos: "Lớp giữa — DÀY NHẤT ở động mạch", fn: "Chịu áp lực cao và đàn hồi đẩy máu đi liên tục khi tim giãn." },
      { id: "ao-trong", name: "Áo trong (Nội mô)", color: "#fda4af", pos: "Lớp lót sát dòng máu", fn: "Tạo bề mặt trơn láng giảm ma sát và hạn chế hình thành cục máu đông." },
      { id: "long-mach", name: "Lòng động mạch & Sóng mạch", color: AMBER, pos: "Trung tâm ống mạch", fn: "Dẫn máu áp lực cao (~120/80 mmHg), tạo cảm giác mạch đập khi bắt ở cổ tay." },
    ],
    "tinh-mach": [
      { id: "van-mo", name: "Van tĩnh mạch một chiều", color: CYAN, pos: "Bên trong lòng tĩnh mạch, nhiều nhất ở chi dưới", fn: "Chỉ mở hướng về tim và khép lại ngăn máu chảy ngược do trọng lực." },
      { id: "bom-co", name: "Bơm cơ vân", color: AMBER, pos: "Các khối cơ bắp chân/đùi bọc quanh tĩnh mạch sâu", fn: "Khi cơ co ép vào thành tĩnh mạch, đẩy cột máu đi lên về tim." },
      { id: "long-tm", name: "Thành & Lòng tĩnh mạch", color: BLUE, pos: "Thành mỏng hơn động mạch, lòng rộng", fn: "Thu hồi máu áp lực thấp về nhĩ phải và làm kho dự trữ máu cơ thể." },
    ],
    "mao-mach": [
      { id: "tieu-dm", name: "Tiểu động mạch & Tiểu tĩnh mạch", color: RED, pos: "Hai đầu vào – ra của lưới mao mạch", fn: "Tiểu động mạch điều tiết lưu lượng máu vào mô; tiểu tĩnh mạch thu hồi máu." },
      { id: "luoi-mm", name: "Mạng lưới mao mạch (1 lớp nội mô)", color: PURPLE, pos: "Giữa tiểu động mạch và tiểu tĩnh mạch", fn: "Đường kính 5–10 µm buộc hồng cầu đi hàng một, dòng chảy chậm nhất." },
      { id: "trao-doi", name: "Khuếch tán O₂ / CO₂ với tế bào", color: GREEN, pos: "Khoảng dịch kẽ quanh tế bào mô", fn: "O₂ và dưỡng chất khuếch tán sang tế bào; CO₂ và chất thải đi vào máu." },
    ],
    "mau": [
      { id: "huyet-tuong", name: "Huyết tương (~55%)", color: AMBER, pos: "Tầng vàng nhạt phía trên ống ly tâm", fn: "90% là nước; chở protein (albumin, fibrinogen), muối, hormone và dưỡng chất." },
      { id: "ao-trang", name: "Bạch cầu & Tiểu cầu (<1%)", color: PURPLE, pos: "Lớp áo trắng mỏng ở giữa ống ly tâm", fn: "Bạch cầu bảo vệ miễn dịch; tiểu cầu bám nút và khởi động đông máu." },
      { id: "hong-cau", name: "Hồng cầu (~45%)", color: RED, pos: "Tầng đỏ sẫm lắng đáy ống ly tâm", fn: "Hình đĩa lõm 2 mặt, không nhân, chứa hemoglobin vận chuyển O₂ (~120 ngày)." },
    ],
    "tuan-hoan-phoi": [
      { id: "that-phai", name: "Tâm thất phải → ĐM phổi", color: BLUE, pos: "Đường ra nửa tim phải", fn: "Bơm máu NGHÈO oxy lên phổi (động mạch duy nhất chở máu nghèo O₂)." },
      { id: "phe-nang", name: "Phổi & Mao mạch phế nang", color: CYAN, pos: "Hai bên lồng ngực", fn: "Nhả CO₂ để thở ra và nhận O₂ qua màng hô hấp mỏng (~25/8 mmHg)." },
      { id: "nhi-trai", name: "4 Tĩnh mạch phổi → Nhĩ trái", color: RED, pos: "Đường hồi lưu từ phổi về tim trái", fn: "Đưa máu GIÀU oxy về tâm nhĩ trái (tĩnh mạch duy nhất chở máu giàu O₂)." },
    ],
    "tuan-hoan-he-thong": [
      { id: "dm-chu", name: "Động mạch chủ & các nhánh", color: RED, pos: "Rời tâm thất trái đi lên não, tay, tạng và chi dưới", fn: "Đưa máu giàu O₂ áp lực cao nuôi toàn bộ các cơ quan." },
      { id: "mm-co-quan", name: "Giường mao mạch cơ quan", color: PURPLE, pos: "Tại não, cơ, gan, thận, ruột…", fn: "Phát O₂ + dưỡng chất và nhận CO₂; đặc biệt hệ cửa nối ruột qua gan." },
      { id: "tm-chu", name: "Tĩnh mạch chủ trên & dưới", color: BLUE, pos: "Thu máu toàn thân đổ về tâm nhĩ phải", fn: "Hoàn thành vòng tuần hoàn hệ thống, đưa máu nghèo O₂ về tim phải." },
    ],
    "co-tong-quan": [
      { id: "co-van", name: "Cơ vân (Cơ xương)", color: ORANGE, pos: "Gắn vào xương qua các gân trắng chắc", fn: "Có vân ngang, co theo ý muốn để cử động khớp và giữ tư thế." },
      { id: "co-tim", name: "Cơ tim", color: RED, pos: "Tạo nên thành tim ở trung thất", fn: "Có vân ngang nhưng hoạt động tự động suốt đời nhờ hệ dẫn truyền." },
      { id: "co-tron", name: "Cơ trơn", color: PURPLE, pos: "Thành dạ dày, ruột, phế quản, mạch máu", fn: "Không vân, co bóp chậm và bền bỉ ngoài ý muốn (nhu động, co mạch)." },
      { id: "doi-van", name: "Cặp cơ đối vận & Gân", color: CYAN, pos: "Ví dụ nhị đầu (trước) – tam đầu (sau) cánh tay", fn: "Cơ chỉ tạo lực KÉO qua nguyên ủy–bám tận nên luôn đi thành cặp ngược chiều." },
    ],
    "co-dau-co-than": [
      { id: "co-dau-co", name: "Cơ đầu – mặt & Ức-đòn-chũm", color: AMBER, pos: "Vùng mặt (cơ cắn, thái dương) và hai bên cổ", fn: "Tạo biểu cảm, nhai thức ăn; cơ ức-đòn-chũm xoay và gập cổ." },
      { id: "co-nguc", name: "Cơ ngực lớn & Liên sườn", color: RED, pos: "Mặt trước lồng ngực", fn: "Khép–xoay trong cánh tay và hỗ trợ nâng lồng ngực khi hít thở." },
      { id: "co-hoanh", name: "Cơ hoành (vòm ngăn ngực–bụng)", color: CYAN, pos: "Đáy lồng ngực", fn: "Cơ hô hấp chính (~70–80% công hít vào), hạ vòm xuống khi co." },
      { id: "co-bung", name: "4 Cơ thành bụng", color: ORANGE, pos: "Thẳng bụng, chéo bụng ngoài/trong, ngang bụng", fn: "Bảo vệ tạng bụng, gập thân mình và tăng áp lực ổ bụng." },
      { id: "co-lung", name: "Cơ thang & Cơ lưng rộng", color: GREEN, pos: "Mặt sau lưng trên và lưng dưới", fn: "Cơ thang điều khiển bả vai; cơ lưng rộng kéo cánh tay xuống và ra sau." },
    ],
    "co-chi-tren": [
      { id: "delta", name: "Cơ delta & Chóp xoay vai", color: ORANGE, pos: "Phủ ngoài khớp vai (4 cơ chóp xoay nằm sâu bên dưới)", fn: "Cơ delta dạng cánh tay; chóp xoay giữ chặt chỏm xương cánh tay trong ổ chảo." },
      { id: "nhi-dau", name: "Cơ nhị đầu cánh tay (mặt trước)", color: RED, pos: "Khoang trước cánh tay", fn: "Gấp khuỷu tay và xoay ngửa cẳng tay (đối vận với cơ tam đầu)." },
      { id: "tam-dau", name: "Cơ tam đầu cánh tay (mặt sau)", color: BLUE, pos: "Khoang sau cánh tay, bám vào mỏm khuỷu", fn: "Cơ duỗi thẳng khớp khuỷu chính." },
      { id: "cang-tay", name: "Nhóm cơ gấp – duỗi cẳng & bàn tay", color: CYAN, pos: "Khoang trước (gấp–sấp) và khoang sau (duỗi–ngửa) cẳng tay", fn: "Gân dài luồn qua cổ tay điều khiển cầm nắm tinh tế của bàn tay." },
    ],
    "co-chi-duoi": [
      { id: "mong", name: "Cơ mông lớn & Mông nhỡ", color: ORANGE, pos: "Vùng mông – mặt sau và ngoài khung chậu", fn: "Mông lớn duỗi hông để đứng dậy/leo dốc; mông nhỡ giữ thăng bằng chậu khi bước." },
      { id: "tu-dau", name: "Cơ tứ đầu đùi & Cơ may", color: RED, pos: "Mặt trước đùi (4 đầu bám qua xương bánh chè)", fn: "Duỗi thẳng khớp gối mạnh mẽ; cơ may dài nhất cơ thể giúp bắt chéo chân." },
      { id: "gan-kheo", name: "Nhóm gân kheo (Hamstrings)", color: PURPLE, pos: "Mặt sau đùi (nhị đầu đùi, bán gân, bán màng)", fn: "Gấp khớp gối và hỗ trợ duỗi hông." },
      { id: "bap-chan", name: "Cơ chày trước & Bụng chân – Gân Achilles", color: GREEN, pos: "Khoang trước và khoang sau cẳng chân", fn: "Chày trước nhấc mũi chân; bụng chân + cơ dép kéo gân gót giúp kiễng và chạy." },
    ],
    "xuong-tong-quan": [
      { id: "bo-truc", name: "Bộ xương trục (80 xương)", color: CYAN, pos: "Hộp sọ, cột sống, xương ức, 12 đôi xương sườn", fn: "Tạo trục nâng đỡ trung tâm và bảo vệ não, tủy sống, tim, phổi." },
      { id: "bo-treo", name: "Bộ xương treo (126 xương)", color: AMBER, pos: "Đai vai, chi trên, đai chậu, chi dưới", fn: "Thực hiện các cử động cầm nắm, di chuyển qua các khớp hoạt dịch." },
      { id: "cau-tao-xuong", name: "Xương dài & Tủy xương tạo máu", color: RED, pos: "Thân xương đặc – hai đầu xương xốp chứa tủy đỏ", fn: "Chịu lực, dự trữ 99% canxi và sản sinh tế bào máu tại tủy đỏ." },
    ],
    "xuong-dau-cot-song": [
      { id: "hop-so", name: "Hộp sọ (Sọ não & Sọ mặt)", color: CYAN, pos: "Vùng đầu (22 xương; hàm dưới là khớp động duy nhất)", fn: "Che chở não bộ và các cơ quan giác quan (mắt, tai, mũi)." },
      { id: "cot-song", name: "Cột sống (7C · 12T · 5L · 5S · 4Co)", color: AMBER, pos: "Trục lưng từ nền sọ xuống xương cụt", fn: "4 đường cong sinh lý giảm chấn, chứa ống sống bảo vệ tủy sống." },
      { id: "long-nguc", name: "Xương ức & 12 đôi xương sườn", color: GREEN, pos: "Quanh khoang ngực (7 thật · 3 giả · 2 cụt)", fn: "Bảo vệ tim–phổi và giãn nở khi hít thở." },
    ],
    "xuong-chi-tren": [
      { id: "dai-vai", name: "Xương đòn & Xương bả vai", color: CYAN, pos: "Đai vai nối chi trên vào xương ức", fn: "Tạo ổ chảo khớp vai linh hoạt nhất cơ thể." },
      { id: "canh-tay", name: "Xương cánh tay", color: AMBER, pos: "Từ khớp vai đến khớp khuỷu", fn: "Xương dài nhất chi trên, đầu trên có chỏm cầu, đầu dưới khớp quay–trụ." },
      { id: "quay-tru", name: "Xương quay (ngoài) & Xương trụ (trong)", color: BLUE, pos: "Cẳng tay (quay phía ngón cái, trụ phía ngón út)", fn: "Xương quay xoay bắt chéo xương trụ giúp sấp–ngửa bàn tay." },
      { id: "ban-tay", name: "27 Xương bàn tay (8 cổ tay · 5 bàn · 14 ngón)", color: GREEN, pos: "Cổ tay, gan bàn tay và các ngón", fn: "Tạo sự khéo léo và đối chiếu ngón cái đặc trưng ở người." },
    ],
    "xuong-chi-duoi": [
      { id: "xuong-chau", name: "Đai chậu (Cánh chậu – Ngồi – Mu)", color: PURPLE, pos: "Nối cột sống tại khớp cùng–chậu", fn: "Truyền trọng lực xuống hai chân, tạo ổ cối sâu ôm khớp hông và bảo vệ tạng chậu." },
      { id: "xuong-dui", name: "Xương đùi & Xương bánh chè", color: RED, pos: "Vùng đùi và mặt trước khớp gối", fn: "Xương đùi dài và khỏe nhất cơ thể; xương bánh chè tăng lực đòn bẩy cơ tứ đầu." },
      { id: "chay-mac", name: "Xương chày (trong) & Xương mác (ngoài)", color: CYAN, pos: "Cẳng chân", fn: "Xương chày chịu lực chính (mắt cá trong); xương mác mảnh giữ cổ chân (mắt cá ngoài)." },
      { id: "ban-chan", name: "26 Xương bàn chân (7 cổ chân · 5 bàn · 14 ngón)", color: GREEN, pos: "Vòm bàn chân với xương gót và xương sên lớn", fn: "Phân tán lực chạm đất và bật bước đi." },
    ],
    "ho-hap-duong-dan": [
      { id: "mui-hau", name: "Ổ mũi & Hầu", color: CYAN, pos: "Đường hô hấp trên vùng đầu–cổ", fn: "Sưởi ấm, làm ẩm 100% và lọc bụi không khí nhờ xương xoăn & niêm mạc." },
      { id: "thanh-quan", name: "Thanh quản & Sụn nắp thanh môn", color: AMBER, pos: "Trước cổ (sụn giáp, dây thanh âm)", fn: "Phát âm và đóng nắp thanh môn ngăn thức ăn rơi vào đường thở khi nuốt." },
      { id: "khi-quan", name: "Khí quản (16–20 vòng sụn chữ C) & Carina", color: BLUE, pos: "Từ thanh quản đi vào trung thất", fn: "Giữ đường thở luôn mở; ngã ba carina tách 2 phế quản gốc (bên phải dốc hơn)." },
    ],
    "ho-hap-phoi-co": [
      { id: "phoi-phai", name: "Phổi phải (3 thùy)", color: CYAN, pos: "Khoang ngực phải, có khe ngang & khe chếch", fn: "Nhận phế quản gốc phải, thực hiện trao đổi khí O₂–CO₂." },
      { id: "phoi-trai", name: "Phổi trái (2 thùy + Khuyết tim)", color: BLUE, pos: "Khoang ngực trái, nhỏ hơn để nhường chỗ cho tim", fn: "Gồm thùy trên và thùy dưới, bọc bởi màng phổi áp suất âm." },
      { id: "phe-nang", name: "Phế nang (~300 triệu) & Surfactant", color: RED, pos: "Tận cùng tiểu phế quản, quấn bởi mao mạch phổi", fn: "Nơi O₂ khuếch tán vào máu và CO₂ thoát ra; surfactant chống xẹp phế nang." },
      { id: "co-hoanh", name: "Cơ hoành & Khoang màng phổi", color: GREEN, pos: "Đáy lồng ngực ngăn cách ổ bụng", fn: "Co hạ xuống tạo áp suất âm kéo không khí vào phổi khi hít vào." },
    ],
    "tieu-hoa-ong": [
      { id: "mieng-tq", name: "Khoang miệng, Tuyến nước bọt & Thực quản", color: AMBER, pos: "Đầu mặt xuống cổ–ngực (~25 cm thực quản)", fn: "Nghiền thức ăn, tiết amylase cắt tinh bột và đẩy viên thức ăn bằng nhu động." },
      { id: "tam-day-vi", name: "Tâm vị & Đáy vị", color: ORANGE, pos: "Phần trên dạ dày nối thực quản", fn: "Cơ thắt thực quản dưới ở tâm vị chống trào ngược; đáy vị chứa khí và dịch vị." },
      { id: "than-mon-vi", name: "Thân vị & Hang – Môn vị", color: RED, pos: "Phần giữa và cuối dạ dày (vùng thượng vị)", fn: "Nhào trộn bằng 3 lớp cơ với HCl + pepsin thành nhũ trấp rồi mở môn vị xuống tá tràng." },
    ],
    "tieu-hoa-ruot": [
      { id: "ruot-non", name: "Ruột non (Tá – Hỗng – Hồi tràng, ~6 m)", color: ORANGE, pos: "Cuộn ở trung tâm ổ bụng", fn: "Hoàn tất tiêu hóa và hấp thu ~90% dưỡng chất qua hàng triệu nhung mao." },
      { id: "nhung-mao", name: "Nhung mao & Vi nhung mao", color: RED, pos: "Bề mặt niêm mạc ruột non", fn: "Tăng diện tích hấp thu lên ~200–250 m² với mao mạch và mạch dưỡng chấp." },
      { id: "manh-ruot-thua", name: "Manh tràng & Ruột thừa", color: PURPLE, pos: "Hố chậu phải (đầu ruột già)", fn: "Tiếp nhận chất bã từ hồi tràng qua van hồi–manh tràng." },
      { id: "ket-truc-trang", name: "Kết tràng (Lên–Ngang–Xuống–Sigma) & Trực tràng", color: CYAN, pos: "Đóng khung quanh ổ bụng xuống vùng chậu", fn: "Tái hấp thu nước, điện giải, tổng hợp vitamin K và bài xuất phân." },
    ],
    "tieu-hoa-tuyen": [
      { id: "gan", name: "Gan (Thùy phải & Thùy trái)", color: RED, pos: "Hạ sườn phải & thượng vị dưới cơ hoành", fn: "Khử độc, dự trữ glycogen, tổng hợp protein huyết tương và tiết dịch mật." },
      { id: "tui-mat", name: "Túi mật & Ống mật chủ", color: GREEN, pos: "Áp sát mặt dưới gan, đổ vào tá tràng", fn: "Cô đặc mật và tống muối mật xuống tá tràng để nhũ tương hóa chất béo." },
      { id: "tuy", name: "Tuyến tụy (Đầu – Thân – Đuôi tụy)", color: AMBER, pos: "Nằm ngang sau dạ dày, đầu ôm trong khung tá tràng", fn: "Tiết enzyme tiêu hóa (ngoại tiết) và hormone insulin/glucagon (nội tiết)." },
    ],
    "than-kinh-trung-uong": [
      { id: "thuy-tran", name: "Thùy trán", color: RED, pos: "Phần trước đại não", fn: "Điều khiển vận động chủ ý, tư duy, lập kế hoạch và phát âm." },
      { id: "thuy-dinh", name: "Thùy đỉnh & Thùy thái dương", color: CYAN, pos: "Vùng đỉnh trên và hai bên thái dương", fn: "Thùy đỉnh xử lý cảm giác xúc giác; thái dương xử lý thính giác, trí nhớ." },
      { id: "thuy-cham", name: "Thùy chẩm", color: PURPLE, pos: "Phía sau cùng đại não", fn: "Trung tâm xử lý thị giác." },
      { id: "tieu-than-nao", name: "Tiểu não & Thân não (Hành não)", color: AMBER, pos: "Phía sau dưới hộp sọ nối xuống tủy sống", fn: "Tiểu não giữ thăng bằng; thân não điều hòa nhịp tim, huyết áp và hô hấp." },
      { id: "tuy-song", name: "Tủy sống (Chất xám chữ H)", color: GREEN, pos: "Trong ống sống từ lỗ chẩm tới L1–L2", fn: "Dẫn truyền xung lên–xuống và thực hiện cung phản xạ nhanh." },
    ],
    "tiet-nieu-than": [
      { id: "vo-tuy-than", name: "Vỏ thận, Tháp thận & Bể thận", color: RED, pos: "Hai bên cột sống thắt lưng (T12–L3)", fn: "Vỏ chứa cầu thận; tủy có ống góp; bể thận gom nước tiểu xuống niệu quản." },
      { id: "nephron", name: "Nephron (Cầu thận & Ống thận)", color: AMBER, pos: "~1 triệu đơn vị trong mỗi quả thận", fn: "Lọc ~180 L dịch/ngày và tái hấp thu >99% nước, đường, ion cần thiết." },
      { id: "duong-nieu", name: "Niệu quản, Bàng quang & Niệu đạo", color: CYAN, pos: "Đi từ bể thận xuống tiểu khung", fn: "Dẫn nước tiểu xuống bàng quang dự trữ (~300–500 ml) rồi bài xuất ra ngoài." },
    ],
  };

  /* ================================================================
   * CÁC HÀM VẼ SVG (gắn wrapPart(...) cho từng bộ phận)
   * ================================================================ */
  function overview(uid) {
    return `<svg viewBox="0 0 460 330" role="img" aria-label="Sơ đồ hai vòng tuần hoàn">
      ${defs(uid)}
      ${wrapPart("phoi", "Phổi và vòng tuần hoàn phổi", `
        <rect x="150" y="18" width="160" height="58" rx="14" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.6"/>
        ${label(230, 42, "PHỔI", "middle", "#7dd3fc", 14)}
        ${label(230, 60, "nhận O₂ · thải CO₂", "middle", MUTED, 10.5)}
        <path d="M190 150 C150 130 150 100 185 78" fill="none" stroke="${BLUE}" stroke-width="5" marker-end="url(#arr-b-${uid})" class="flow-line"/>
        <path d="M275 78 C310 100 310 130 270 150" fill="none" stroke="${RED}" stroke-width="5" marker-end="url(#arr-r-${uid})" class="flow-line"/>
        ${label(120, 118, "ĐM phổi", "middle", "#b9c9ff", 10.5)}
        ${label(342, 118, "TM phổi", "middle", "#ffb3ba", 10.5)}
      `)}
      ${wrapPart("tim", "Tim 4 buồng", `
        <rect x="160" y="150" width="140" height="64" rx="14" fill="rgba(255,77,94,0.1)" stroke="${RED}" stroke-width="1.8"/>
        <line x1="230" y1="150" x2="230" y2="214" stroke="${LINE}" stroke-width="1.4"/>
        ${label(195, 176, "TIM P", "middle", "#b9c9ff", 12)}
        ${label(265, 176, "TIM T", "middle", "#ffb3ba", 12)}
        ${label(195, 196, "nghèo O₂", "middle", MUTED, 9)}
        ${label(265, 196, "giàu O₂", "middle", MUTED, 9)}
      `)}
      ${wrapPart("co-the", "Hệ mao mạch cơ quan", `
        <rect x="130" y="262" width="200" height="52" rx="14" fill="rgba(52,211,153,0.08)" stroke="#34d399" stroke-width="1.6"/>
        ${label(230, 284, "CƠ QUAN TOÀN CƠ THỂ", "middle", "#a7f3d0", 12.5)}
        ${label(230, 300, "não · cơ · tạng · chi", "middle", MUTED, 10)}
        <path d="M270 214 C320 232 330 248 300 262" fill="none" stroke="${RED}" stroke-width="5" marker-end="url(#arr-r-${uid})" class="flow-line"/>
        <path d="M160 262 C130 248 140 232 190 214" fill="none" stroke="${BLUE}" stroke-width="5" marker-end="url(#arr-b-${uid})" class="flow-line"/>
        ${label(352, 240, "ĐM chủ", "middle", "#ffb3ba", 10.5)}
        ${label(105, 240, "TM chủ", "middle", "#b9c9ff", 10.5)}
      `)}
    </svg>`;
  }

  function heart(uid) {
    return `<svg viewBox="0 0 460 330" role="img" aria-label="Sơ đồ bốn buồng tim">
      ${defs(uid)}
      <path d="M140 90 C120 60 170 40 210 60 L230 74 L250 60 C290 40 340 60 320 90 C350 120 340 200 300 250 C270 285 240 300 230 300 C220 300 190 285 160 250 C120 200 110 120 140 90 Z" fill="rgba(255,255,255,0.02)" stroke="${LINE}" stroke-width="2"/>
      ${wrapPart("nhi-phai", "Tâm nhĩ phải", `
        <path d="M148 96 C136 74 176 58 208 74 L226 88 L226 150 L150 150 C138 130 138 110 148 96Z" fill="rgba(79,124,255,0.22)" stroke="${BLUE}" stroke-width="1.6"/>
        ${label(188, 118, "Nhĩ phải", "middle", "#b9c9ff", 12)}
      `)}
      ${wrapPart("that-phai", "Tâm thất phải", `
        <path d="M150 162 L226 162 L226 288 C205 278 180 258 164 234 C150 212 146 185 150 162Z" fill="rgba(79,124,255,0.32)" stroke="${BLUE}" stroke-width="1.6"/>
        ${label(188, 216, "Thất phải", "middle", "#b9c9ff", 12)}
        ${label(188, 158, "van ba lá ▸", "middle", "#fde68a", 9.5)}
      `)}
      ${wrapPart("nhi-trai", "Tâm nhĩ trái", `
        <path d="M312 96 C324 74 284 58 252 74 L234 88 L234 150 L310 150 C322 130 322 110 312 96Z" fill="rgba(255,77,94,0.2)" stroke="${RED}" stroke-width="1.6"/>
        ${label(272, 118, "Nhĩ trái", "middle", "#ffb3ba", 12)}
      `)}
      ${wrapPart("that-trai", "Tâm thất trái", `
        <path d="M310 162 L234 162 L234 288 C255 278 280 258 296 234 C310 212 314 185 310 162Z" fill="rgba(255,77,94,0.32)" stroke="${RED}" stroke-width="2.4"/>
        ${label(272, 216, "Thất trái", "middle", "#ffb3ba", 12)}
        ${label(272, 234, "(thành dày nhất)", "middle", MUTED, 9.5)}
        ${label(272, 158, "◂ van hai lá", "middle", "#fde68a", 9.5)}
      `)}
      ${wrapPart("mach-lon", "Các mạch máu lớn đáy tim", `
        <path d="M170 92 C160 60 150 44 128 34" fill="none" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/>
        ${label(96, 26, "TM chủ trên", "middle", "#b9c9ff", 10.5)}
        <path d="M205 70 C205 46 216 34 238 30" fill="none" stroke="${BLUE}" stroke-width="8" stroke-linecap="round" marker-end="url(#arr-b-${uid})"/>
        ${label(248, 22, "ĐM phổi", "start", "#b9c9ff", 10.5)}
        <path d="M262 68 C266 44 288 30 318 28" fill="none" stroke="${RED}" stroke-width="9" stroke-linecap="round" marker-end="url(#arr-r-${uid})"/>
        ${label(324, 24, "ĐM chủ", "start", "#ffb3ba", 10.5)}
        <path d="M330 96 C346 84 356 72 360 58" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>
        ${label(388, 52, "TM phổi", "middle", "#ffb3ba", 10.5)}
      `)}
      ${label(230, 320, "Bấm vào từng buồng hoặc cuống mạch để xem chi tiết", "middle", "#6b7fa3", 10)}
    </svg>`;
  }

  function conduction(uid) {
    return `<svg viewBox="0 0 460 330" role="img" aria-label="Hệ dẫn truyền tim">
      ${defs(uid)}
      <path d="M120 70 C100 45 150 28 185 46 L205 58 L225 46 C260 28 310 45 290 70 C318 98 310 168 275 210 C248 240 218 252 205 252 C192 252 162 240 135 210 C100 168 92 98 120 70Z" fill="rgba(255,255,255,0.02)" stroke="${LINE}" stroke-width="2"/>
      <line x1="205" y1="62" x2="205" y2="248" stroke="${LINE}" stroke-width="1.6" stroke-dasharray="4 4"/>
      <line x1="112" y1="128" x2="298" y2="128" stroke="${LINE}" stroke-width="1.2" stroke-dasharray="3 5" opacity="0.6"/>
      ${wrapPart("nut-sa", "Nút xoang nhĩ SA", `
        <circle cx="140" cy="72" r="11" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="1.5"/>
        <circle cx="140" cy="72" r="7" fill="#fbbf24" class="heart-throb"/>
        ${label(60, 56, "Nút xoang nhĩ (SA)", "middle", "#fde68a", 11)}
        ${label(60, 70, "máy tạo nhịp", "middle", MUTED, 9.5)}
        <path d="M148 78 C170 96 184 108 196 122" fill="none" stroke="#fbbf24" stroke-width="2.6" class="flow-line slow"/>
      `)}
      ${wrapPart("nut-av", "Nút nhĩ thất AV", `
        <circle cx="198" cy="126" r="11" fill="rgba(251,146,60,0.22)" stroke="#fb923c" stroke-width="1.5"/>
        <circle cx="198" cy="126" r="6.5" fill="#fb923c"/>
        ${label(336, 120, "Nút nhĩ thất (AV)", "start", "#fdba74", 11)}
        ${label(336, 134, "trễ ~0,1 giây", "start", MUTED, 9.5)}
      `)}
      ${wrapPart("his-purkinje", "Bó His và mạng Purkinje", `
        <path d="M204 132 L205 158" stroke="#fb923c" stroke-width="4" class="flow-line slow"/>
        ${label(336, 160, "Bó His", "start", "#fdba74", 11)}
        <path d="M205 158 C190 180 168 200 150 214 M205 158 C220 180 242 200 260 214" fill="none" stroke="#f59e0b" stroke-width="2.6" class="flow-line slow"/>
        ${label(336, 186, "Nhánh phải · trái", "start", "#fdba74", 11)}
        <path d="M150 214 l-12 8 m12 -8 l-2 14 m12 -14 l8 12 M260 214 l12 8 m-12 -8 l2 14 m-12 -14 l-8 12" stroke="#fde047" stroke-width="2" fill="none"/>
        ${label(336, 214, "Sợi Purkinje", "start", "#fde68a", 11)}
      `)}
      ${wrapPart("ecg", "Điện tâm đồ ECG", `
        <rect x="30" y="268" width="400" height="52" rx="10" fill="rgba(52,211,153,0.06)" stroke="#34d399" stroke-width="1.4"/>
        <path d="M40 296 h50 l8 -8 l8 8 h20 l4 4 l6 -30 l7 40 l5 -14 h26 l10 -10 l12 10 h60 l8 -8 l8 8 h20 l4 4 l6 -30 l7 40 l5 -14 h26 l10 -10 l12 10 h40"
          fill="none" stroke="#34d399" stroke-width="2" class="flow-line" style="stroke-dasharray:400; animation:ecg-run 4s linear infinite"/>
        ${label(102, 316, "P", "middle", "#a7f3d0", 10)}
        ${label(148, 316, "QRS", "middle", "#a7f3d0", 10)}
        ${label(196, 316, "T", "middle", "#a7f3d0", 10)}
        ${label(410, 282, "ECG", "end", MUTED, 9.5)}
      `)}
    </svg>`;
  }

  function artery(uid) {
    return `<svg viewBox="0 0 460 300" role="img" aria-label="Cắt ngang thành động mạch 3 lớp">
      ${defs(uid)}
      ${wrapPart("ao-ngoai", "Áo ngoài động mạch", `
        <circle cx="130" cy="150" r="95" fill="rgba(255,77,94,0.05)" stroke="#8b3a4a" stroke-width="12"/>
        <line x1="205" y1="86" x2="268" y2="66" stroke="${LINE}" stroke-width="1.4"/>
        ${label(274, 62, "Áo ngoài — mô liên kết", "start", TXT, 11)}
      `)}
      ${wrapPart("ao-giua", "Áo giữa cơ trơn đàn hồi", `
        <circle cx="130" cy="150" r="78" fill="rgba(255,77,94,0.12)" stroke="${RED}" stroke-width="22" opacity="0.9"/>
        <line x1="196" y1="118" x2="268" y2="106" stroke="${LINE}" stroke-width="1.4"/>
        ${label(274, 102, "Áo giữa — cơ trơn + đàn hồi", "start", "#ffb3ba", 11)}
        ${label(274, 117, "(dày nhất, chịu áp lực cao)", "start", MUTED, 9.5)}
      `)}
      ${wrapPart("ao-trong", "Áo trong nội mô", `
        <circle cx="130" cy="150" r="60" fill="rgba(225,29,72,0.15)" stroke="#fda4af" stroke-width="5"/>
        <line x1="180" y1="146" x2="268" y2="150" stroke="${LINE}" stroke-width="1.4"/>
        ${label(274, 146, "Áo trong — nội mô trơn láng", "start", "#fda4af", 11)}
      `)}
      ${wrapPart("long-mach", "Lòng mạch và sóng áp lực", `
        <circle cx="130" cy="150" r="52" fill="rgba(225,29,72,0.3)"/>
        <ellipse cx="112" cy="138" rx="13" ry="9" fill="${RED}" opacity="0.9"/>
        <ellipse cx="148" cy="162" rx="13" ry="9" fill="${RED}" opacity="0.75"/>
        <ellipse cx="138" cy="122" rx="10" ry="7" fill="${RED}" opacity="0.65"/>
        <line x1="150" y1="176" x2="268" y2="192" stroke="${LINE}" stroke-width="1.4"/>
        ${label(274, 188, "Lòng mạch — máu áp lực cao", "start", TXT, 11)}
        <path d="M250 266 h24 l6 -14 l8 26 l6 -12 h24 l6 -14 l8 26 l6 -12 h24 l6 -14 l8 26 l6 -12 h20" fill="none" stroke="${RED}" stroke-width="2"/>
        ${label(330, 240, "Sóng áp lực (mạch đập)", "middle", MUTED, 10)}
      `)}
    </svg>`;
  }

  function vein(uid) {
    return `<svg viewBox="0 0 460 300" role="img" aria-label="Tĩnh mạch có van một chiều và bơm cơ vân">
      ${defs(uid)}
      ${wrapPart("long-tm", "Thành và lòng tĩnh mạch", `
        <path d="M120 20 L120 280 M240 20 L240 280" stroke="${BLUE}" stroke-width="7" fill="none" opacity="0.9"/>
        <rect x="124" y="20" width="112" height="260" fill="rgba(79,124,255,0.13)"/>
        ${label(180, 14, "← về TIM", "middle", "#b9c9ff", 12)}
        <path d="M180 262 L180 232 M180 180 L180 140 M180 80 L180 44" stroke="${BLUE}" stroke-width="4" marker-end="url(#arr-b-${uid})" class="flow-line"/>
        <ellipse cx="160" cy="248" rx="10" ry="7" fill="#818cf8" opacity="0.85"/>
        <ellipse cx="198" cy="160" rx="10" ry="7" fill="#818cf8" opacity="0.85"/>
        <ellipse cx="166" cy="60" rx="10" ry="7" fill="#818cf8" opacity="0.85"/>
      `)}
      ${wrapPart("van-mo", "Van tĩnh mạch một chiều", `
        <path d="M124 90 C150 96 162 108 176 122 M236 90 C210 96 198 108 184 122" fill="none" stroke="#93c5fd" stroke-width="4.5" stroke-linecap="round"/>
        ${label(300, 100, "Van một chiều (mở)", "start", "#93c5fd", 11)}
        <path d="M124 200 C150 206 168 210 180 210 C192 210 210 206 236 200" fill="none" stroke="#93c5fd" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="5 4"/>
        ${label(300, 204, "Van khép chống chảy ngược", "start", "#93c5fd", 11)}
      `)}
      ${wrapPart("bom-co", "Bơm cơ vân hỗ trợ", `
        <rect x="46" y="128" width="54" height="84" rx="12" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.8"/>
        ${label(73, 120, "Cơ vân", "middle", "#fde68a", 11)}
        <path d="M102 155 L118 155 M102 185 L118 185" stroke="#fbbf24" stroke-width="3" marker-end="url(#arr-g-${uid})"/>
        ${label(73, 234, "Co ép mạch", "middle", MUTED, 9.5)}
      `)}
    </svg>`;
  }

  function capillary(uid) {
    return `<svg viewBox="0 0 460 300" role="img" aria-label="Giường mao mạch và trao đổi chất">
      ${defs(uid)}
      ${wrapPart("tieu-dm", "Tiểu động mạch và Tiểu tĩnh mạch", `
        <path d="M35 150 L110 150" stroke="${RED}" stroke-width="15" stroke-linecap="round"/>
        ${label(66, 128, "Tiểu ĐM", "middle", "#ffb3ba", 11)}
        <path d="M350 150 L425 150" stroke="${BLUE}" stroke-width="15" stroke-linecap="round"/>
        ${label(394, 128, "Tiểu TM", "middle", "#b9c9ff", 11)}
      `)}
      ${wrapPart("luoi-mm", "Lưới mao mạch một lớp nội mô", `
        <path d="M110 150 C150 150 150 90 190 90 L280 90 C320 90 320 150 350 150" fill="none" stroke="#a78bfa" stroke-width="5.5" class="flow-line slow"/>
        <path d="M110 150 L350 150" fill="none" stroke="#a78bfa" stroke-width="5.5" class="flow-line slow"/>
        <path d="M110 150 C150 150 150 210 190 210 L280 210 C320 210 320 150 350 150" fill="none" stroke="#a78bfa" stroke-width="5.5" class="flow-line slow"/>
        <ellipse cx="205" cy="90" rx="8" ry="5.5" fill="${RED}"/>
        <ellipse cx="238" cy="150" rx="8" ry="5.5" fill="#c084fc"/>
        <ellipse cx="262" cy="210" rx="8" ry="5.5" fill="#818cf8"/>
      `)}
      ${wrapPart("trao-doi", "Trao đổi khí và dưỡng chất với tế bào", `
        <circle cx="205" cy="42" r="18" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.6"/>
        <circle cx="262" cy="258" r="18" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.6"/>
        ${label(238, 38, "Tế bào mô", "start", "#a7f3d0", 10.5)}
        ${label(294, 262, "Tế bào mô", "start", "#a7f3d0", 10.5)}
        <path d="M205 74 L205 62" stroke="#34d399" stroke-width="2.6" marker-end="url(#arr-g-${uid})"/>
        ${label(160, 66, "O₂ + dưỡng chất", "end", "#a7f3d0", 10)}
        <path d="M255 240 L258 226" stroke="#fbbf24" stroke-width="2.6" marker-end="url(#arr-g-${uid})"/>
        ${label(298, 236, "CO₂ + chất thải", "start", "#fde68a", 10)}
      `)}
    </svg>`;
  }

  function blood(uid) {
    return `<svg viewBox="0 0 460 300" role="img" aria-label="Các thành phần của máu">
      ${defs(uid)}
      <path d="M70 30 L70 220 C70 250 130 250 130 220 L130 30" fill="none" stroke="${LINE}" stroke-width="2.5"/>
      ${wrapPart("huyet-tuong", "Huyết tương (~55%)", `
        <rect x="72" y="40" width="56" height="105" fill="rgba(251,191,36,0.34)"/>
        <line x1="132" y1="92" x2="170" y2="92" stroke="${LINE}" stroke-width="1.3"/>
        ${label(176, 88, "Huyết tương ~55%", "start", "#fde68a", 11)}
        ${label(176, 103, "nước, protein, muối…", "start", MUTED, 9.5)}
      `)}
      ${wrapPart("ao-trang", "Bạch cầu và Tiểu cầu (<1%)", `
        <rect x="72" y="145" width="56" height="9" fill="rgba(234,241,255,0.6)"/>
        <line x1="132" y1="149" x2="170" y2="149" stroke="${LINE}" stroke-width="1.3"/>
        ${label(176, 145, "Lớp áo trắng <1%", "start", TXT, 11)}
        <circle cx="330" cy="176" r="22" fill="rgba(234,241,255,0.14)" stroke="#cbd5e1" stroke-width="2"/>
        <path d="M322 172 c4 -8 14 -8 17 0 c3 7 -4 12 -9 9 c-6 -3 -10 2 -8 -9z" fill="#94a3b8"/>
        ${label(330, 216, "Bạch cầu", "middle", "#cbd5e1", 10.5)}
        <path d="M402 168 l10 4 -3 10 -11 1 -4 -9z" fill="#c084fc" opacity="0.9"/>
        ${label(414, 216, "Tiểu cầu", "middle", "#e9d5ff", 10.5)}
      `)}
      ${wrapPart("hong-cau", "Hồng cầu (~45%)", `
        <path d="M72 154 L128 154 L128 220 C128 246 72 246 72 220 Z" fill="rgba(225,29,72,0.58)"/>
        <line x1="132" y1="200" x2="170" y2="200" stroke="${LINE}" stroke-width="1.3"/>
        ${label(176, 196, "Hồng cầu ~45%", "start", "#ffb3ba", 11)}
        <ellipse cx="360" cy="70" rx="34" ry="24" fill="rgba(225,29,72,0.5)" stroke="${RED}" stroke-width="2"/>
        <ellipse cx="360" cy="70" rx="14" ry="9" fill="rgba(7,13,24,0.45)"/>
        ${label(360, 114, "Hồng cầu — đĩa lõm", "middle", "#ffb3ba", 10.5)}
      `)}
    </svg>`;
  }

  function pulmonary(uid) {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Vòng tuần hoàn phổi">
      ${defs(uid)}
      ${wrapPart("phe-nang", "Phổi và phế nang trao đổi khí", `
        <path d="M150 40 C110 50 90 100 90 140 L90 160 C90 172 100 178 112 176 L150 168 C160 166 166 158 166 148 L166 60 C166 46 160 38 150 40Z" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.6"/>
        <path d="M310 40 C350 50 370 100 370 140 L370 160 C370 172 360 178 348 176 L310 168 C300 166 294 158 294 148 L294 60 C294 46 300 38 310 40Z" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.6"/>
        <circle cx="128" cy="110" r="12" fill="none" stroke="#7dd3fc" stroke-width="1.4"/>
        <circle cx="330" cy="110" r="12" fill="none" stroke="#7dd3fc" stroke-width="1.4"/>
        ${label(230, 56, "PHỔI + PHẾ NANG", "middle", "#7dd3fc", 13)}
        ${label(230, 74, "O₂ vào máu · CO₂ ra ngoài", "middle", MUTED, 10)}
      `)}
      ${wrapPart("that-phai", "Thất phải và Động mạch phổi", `
        <rect x="150" y="216" width="80" height="70" rx="12" fill="rgba(79,124,255,0.22)" stroke="${BLUE}" stroke-width="1.6"/>
        ${label(190, 246, "Thất phải", "middle", "#b9c9ff", 11.5)}
        ${label(190, 264, "bơm đi", "middle", MUTED, 9.5)}
        <path d="M180 216 C150 196 128 186 122 176" fill="none" stroke="${BLUE}" stroke-width="6" marker-end="url(#arr-b-${uid})" class="flow-line"/>
        ${label(92, 200, "ĐM phổi", "middle", "#b9c9ff", 10.5)}
      `)}
      ${wrapPart("nhi-trai", "Tĩnh mạch phổi và Nhĩ trái", `
        <rect x="230" y="216" width="80" height="70" rx="12" fill="rgba(255,77,94,0.22)" stroke="${RED}" stroke-width="1.6"/>
        ${label(270, 246, "Nhĩ trái", "middle", "#ffb3ba", 11.5)}
        ${label(270, 264, "nhận về", "middle", MUTED, 9.5)}
        <path d="M338 176 C332 186 310 196 280 216" fill="none" stroke="${RED}" stroke-width="6" marker-end="url(#arr-r-${uid})" class="flow-line"/>
        ${label(368, 200, "TM phổi ×4", "middle", "#ffb3ba", 10.5)}
      `)}
    </svg>`;
  }

  function systemic(uid) {
    return `<svg viewBox="0 0 460 330" role="img" aria-label="Vòng tuần hoàn hệ thống">
      ${defs(uid)}
      ${wrapPart("dm-chu", "Thất trái và Động mạch chủ", `
        <rect x="160" y="130" width="70" height="66" rx="12" fill="rgba(255,77,94,0.2)" stroke="${RED}" stroke-width="1.6"/>
        ${label(195, 158, "Thất trái", "middle", "#ffb3ba", 11)}
        <path d="M195 130 C195 95 195 75 195 56 C195 36 170 28 145 26" stroke="${RED}" stroke-width="6" fill="none" marker-end="url(#arr-r-${uid})" class="flow-line"/>
        <path d="M195 60 C225 42 260 40 292 46" stroke="${RED}" stroke-width="5" fill="none" marker-end="url(#arr-r-${uid})"/>
        <path d="M195 98 C128 110 90 150 84 212" stroke="${RED}" stroke-width="5" fill="none" marker-end="url(#arr-r-${uid})"/>
        ${label(116, 20, "ĐM cảnh → Não", "middle", "#ffb3ba", 10)}
        ${label(68, 150, "ĐM chủ bụng", "middle", "#ffb3ba", 10)}
      `)}
      ${wrapPart("mm-co-quan", "Giường mao mạch cơ quan", `
        <rect x="60" y="222" width="340" height="46" rx="12" fill="rgba(192,132,252,0.12)" stroke="#c084fc" stroke-width="1.6"/>
        ${label(230, 242, "MAO MẠCH CƠ QUAN — phát O₂, nhận CO₂", "middle", "#e9d5ff", 11.5)}
        ${label(230, 258, "não · cơ · gan (hệ cửa) · thận · ruột · chi", "middle", MUTED, 9.5)}
      `)}
      ${wrapPart("tm-chu", "Tĩnh mạch chủ về Nhĩ phải", `
        <rect x="230" y="130" width="70" height="66" rx="12" fill="rgba(79,124,255,0.2)" stroke="${BLUE}" stroke-width="1.6"/>
        ${label(265, 158, "Nhĩ phải", "middle", "#b9c9ff", 11)}
        <path d="M340 268 C348 292 330 300 300 300 C280 300 270 260 268 196" stroke="${BLUE}" stroke-width="6" fill="none" marker-end="url(#arr-b-${uid})" class="flow-line"/>
        ${label(384, 294, "TM chủ trên/dưới", "middle", "#b9c9ff", 10)}
      `)}
    </svg>`;
  }

  /* ---------- HỆ CƠ (4 bài) ---------- */
  function muscleOverview(uid) {
    return `<svg viewBox="0 0 460 310" role="img" aria-label="Phân loại 3 loại cơ và cặp cơ đối vận">
      ${defs(uid)}
      ${wrapPart("co-van", "Cơ vân (bám xương)", `
        <rect x="24" y="24" width="130" height="96" rx="12" fill="rgba(251,146,60,0.12)" stroke="${ORANGE}" stroke-width="1.6"/>
        <path d="M40 58 Q88 42 136 58 Q88 74 40 58Z" fill="rgba(251,146,60,0.45)" stroke="${ORANGE}" stroke-width="1.4"/>
        <line x1="56" y1="53" x2="56" y2="63" stroke="#fff" opacity=".6"/><line x1="76" y1="51" x2="76" y2="65" stroke="#fff" opacity=".6"/><line x1="96" y1="51" x2="96" y2="65" stroke="#fff" opacity=".6"/><line x1="116" y1="53" x2="116" y2="63" stroke="#fff" opacity=".6"/>
        ${label(89, 92, "CƠ VÂN", "middle", "#fdba74", 12)}
        ${label(89, 108, "có vân · theo ý muốn", "middle", MUTED, 9.5)}
      `)}
      ${wrapPart("co-tim", "Cơ tim", `
        <rect x="165" y="24" width="130" height="96" rx="12" fill="rgba(255,77,94,0.12)" stroke="${RED}" stroke-width="1.6"/>
        <path d="M185 56 h22 l10 -10 h26 M185 68 h28 l8 10 h22" stroke="${RED}" stroke-width="5" fill="none" stroke-linecap="round"/>
        ${label(230, 92, "CƠ TIM", "middle", "#ffb3ba", 12)}
        ${label(230, 108, "có vân · tự động", "middle", MUTED, 9.5)}
      `)}
      ${wrapPart("co-tron", "Cơ trơn (nội tạng)", `
        <rect x="306" y="24" width="130" height="96" rx="12" fill="rgba(192,132,252,0.12)" stroke="${PURPLE}" stroke-width="1.6"/>
        <ellipse cx="371" cy="56" rx="34" ry="8" fill="rgba(192,132,252,0.45)" stroke="${PURPLE}" stroke-width="1.4"/>
        <ellipse cx="371" cy="68" rx="30" ry="7" fill="rgba(192,132,252,0.3)" stroke="${PURPLE}" stroke-width="1.2"/>
        ${label(371, 92, "CƠ TRƠN", "middle", "#e9d5ff", 12)}
        ${label(371, 108, "không vân · tự động", "middle", MUTED, 9.5)}
      `)}
      ${wrapPart("doi-van", "Nguyên lý cặp cơ đối vận", `
        <rect x="50" y="144" width="360" height="142" rx="14" fill="rgba(56,189,248,0.06)" stroke="${LINE}" stroke-width="1.5"/>
        <path d="M120 185 L220 185 L270 156" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round" fill="none"/>
        <path d="M140 174 Q175 156 210 176" fill="rgba(255,77,94,0.45)" stroke="${RED}" stroke-width="2"/>
        <path d="M140 198 Q175 212 210 198" fill="rgba(79,124,255,0.28)" stroke="${BLUE}" stroke-width="1.5"/>
        ${label(175, 160, "Nhị đầu CO (gấp)", "middle", "#ffb3ba", 10.5)}
        ${label(175, 224, "Tam đầu GIÃN", "middle", "#b9c9ff", 10.5)}
        ${label(320, 195, "Nguyên ủy → Bám tận", "middle", "#7dd3fc", 11)}
        ${label(320, 214, "Cơ chỉ KÉO, không đẩy", "middle", MUTED, 10)}
      `)}
    </svg>`;
  }

  function muscleHeadTrunk() {
    return `<svg viewBox="0 0 460 330" role="img" aria-label="Các nhóm cơ đầu cổ và thân mình">
      <!-- Đường nét thân người trước (trái) và sau (phải) -->
      <circle cx="135" cy="48" r="24" fill="rgba(255,255,255,0.03)" stroke="${LINE}" stroke-width="1.5"/>
      <path d="M84 96 L186 96 L176 286 L94 286 Z" fill="rgba(255,255,255,0.02)" stroke="${LINE}" stroke-width="1.5"/>
      <circle cx="335" cy="48" r="24" fill="rgba(255,255,255,0.03)" stroke="${LINE}" stroke-width="1.5"/>
      <path d="M284 96 L386 96 L376 286 L294 286 Z" fill="rgba(255,255,255,0.02)" stroke="${LINE}" stroke-width="1.5"/>
      ${label(135, 312, "Mặt trước (đầu–ngực–bụng)", "middle", MUTED, 10.5)}
      ${label(335, 312, "Mặt sau (cơ lưng)", "middle", MUTED, 10.5)}

      ${wrapPart("co-dau-co", "Cơ đầu mặt và Ức-đòn-chũm", `
        <path d="M120 46 Q135 66 150 46" fill="rgba(251,191,36,0.35)" stroke="${AMBER}" stroke-width="1.6"/>
        <path d="M120 70 L132 95 M150 70 L138 95" stroke="${AMBER}" stroke-width="4.5" stroke-linecap="round"/>
        ${label(60, 62, "Cơ nhai &", "end", "#fde68a", 9.5)}
        ${label(60, 74, "Ức-đòn-chũm", "end", "#fde68a", 9.5)}
      `)}
      ${wrapPart("co-nguc", "Cơ ngực lớn và Liên sườn", `
        <path d="M90 100 L133 102 L133 142 Q104 146 88 126 Z" fill="rgba(255,77,94,0.35)" stroke="${RED}" stroke-width="1.6"/>
        <path d="M180 100 L137 102 L137 142 Q166 146 182 126 Z" fill="rgba(255,77,94,0.35)" stroke="${RED}" stroke-width="1.6"/>
        ${label(135, 125, "Ngực lớn", "middle", "#ffb3ba", 10.5)}
      `)}
      ${wrapPart("co-hoanh", "Cơ hoành hô hấp", `
        <path d="M96 164 Q135 142 174 164" fill="none" stroke="${CYAN}" stroke-width="5" stroke-linecap="round"/>
        ${label(42, 160, "Cơ hoành", "end", "#7dd3fc", 10)}
      `)}
      ${wrapPart("co-bung", "4 Cơ thành bụng", `
        <rect x="116" y="170" width="38" height="96" rx="8" fill="rgba(251,146,60,0.34)" stroke="${ORANGE}" stroke-width="1.6"/>
        <line x1="135" y1="170" x2="135" y2="266" stroke="${ORANGE}" stroke-width="1.4"/>
        <line x1="116" y1="195" x2="154" y2="195" stroke="${ORANGE}"/><line x1="116" y1="220" x2="154" y2="220" stroke="${ORANGE}"/>
        <path d="M94 176 L114 184 L114 258 L98 252 Z M176 176 L156 184 L156 258 L172 252 Z" fill="rgba(251,146,60,0.18)" stroke="${ORANGE}" stroke-width="1.3"/>
        ${label(135, 280, "Thẳng & Chéo bụng", "middle", "#fdba74", 9.5)}
      `)}
      ${wrapPart("co-lung", "Cơ thang và Cơ lưng rộng", `
        <path d="M335 72 L292 102 L335 156 L378 102 Z" fill="rgba(52,211,153,0.32)" stroke="${GREEN}" stroke-width="1.6"/>
        ${label(335, 114, "Cơ thang", "middle", "#a7f3d0", 10.5)}
        <path d="M294 134 L335 162 L376 134 L366 240 L335 256 L304 240 Z" fill="rgba(52,211,153,0.22)" stroke="${GREEN}" stroke-width="1.6"/>
        ${label(335, 200, "Lưng rộng", "middle", "#a7f3d0", 10.5)}
      `)}
    </svg>`;
  }

  function muscleUpperLimb() {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Các nhóm cơ vai và chi trên">
      <!-- Khung xương mờ bên trong -->
      <path d="M135 55 L135 170 L135 268" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
      <path d="M325 55 L325 170 L325 268" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
      ${label(135, 304, "Mặt trước (Gấp)", "middle", MUTED, 10.5)}
      ${label(325, 304, "Mặt sau (Duỗi)", "middle", MUTED, 10.5)}

      ${wrapPart("delta", "Cơ delta và Chóp xoay vai", `
        <path d="M104 60 Q135 34 166 60 L154 106 L116 106 Z" fill="rgba(251,146,60,0.4)" stroke="${ORANGE}" stroke-width="1.8"/>
        <path d="M294 60 Q325 34 356 60 L344 106 L306 106 Z" fill="rgba(251,146,60,0.4)" stroke="${ORANGE}" stroke-width="1.8"/>
        ${label(230, 68, "Cơ Delta & Chóp xoay", "middle", "#fdba74", 11)}
      `)}
      ${wrapPart("nhi-dau", "Cơ nhị đầu cánh tay", `
        <ellipse cx="135" cy="138" rx="22" ry="34" fill="rgba(255,77,94,0.38)" stroke="${RED}" stroke-width="1.8"/>
        ${label(86, 138, "Nhị đầu", "end", "#ffb3ba", 11)}
        ${label(86, 152, "(gấp khuỷu)", "end", MUTED, 9.5)}
      `)}
      ${wrapPart("tam-dau", "Cơ tam đầu cánh tay", `
        <ellipse cx="325" cy="138" rx="23" ry="36" fill="rgba(79,124,255,0.36)" stroke="${BLUE}" stroke-width="1.8"/>
        ${label(362, 138, "Tam đầu", "start", "#b9c9ff", 11)}
        ${label(362, 152, "(duỗi khuỷu)", "start", MUTED, 9.5)}
      `)}
      ${wrapPart("cang-tay", "Nhóm cơ gấp và duỗi cẳng bàn tay", `
        <path d="M116 180 L154 180 L146 254 L124 254 Z" fill="rgba(56,189,248,0.28)" stroke="${CYAN}" stroke-width="1.6"/>
        <rect x="120" y="258" width="30" height="24" rx="6" fill="rgba(56,189,248,0.22)" stroke="${CYAN}"/>
        <path d="M306 180 L344 180 L336 254 L314 254 Z" fill="rgba(56,189,248,0.28)" stroke="${CYAN}" stroke-width="1.6"/>
        <rect x="310" y="258" width="30" height="24" rx="6" fill="rgba(56,189,248,0.22)" stroke="${CYAN}"/>
        ${label(230, 218, "Nhóm gấp (trước) · Nhóm duỗi (sau)", "middle", "#7dd3fc", 10.5)}
      `)}
    </svg>`;
  }

  function muscleLowerLimb() {
    return `<svg viewBox="0 0 460 330" role="img" aria-label="Các nhóm cơ hông mông và chi dưới">
      ${label(135, 314, "Mặt trước chi dưới", "middle", MUTED, 10.5)}
      ${label(325, 314, "Mặt sau chi dưới", "middle", MUTED, 10.5)}

      ${wrapPart("mong", "Cơ mông lớn và Mông nhỡ", `
        <path d="M286 38 Q325 22 364 38 L368 88 Q325 104 282 88 Z" fill="rgba(251,146,60,0.42)" stroke="${ORANGE}" stroke-width="1.8"/>
        ${label(384, 62, "Cơ mông lớn", "start", "#fdba74", 10.5)}
        ${label(384, 76, "& mông nhỡ", "start", MUTED, 9.5)}
      `)}
      ${wrapPart("tu-dau", "Cơ tứ đầu đùi và Cơ may", `
        <path d="M100 54 L170 54 L158 176 L112 176 Z" fill="rgba(255,77,94,0.34)" stroke="${RED}" stroke-width="1.8"/>
        <path d="M102 58 Q134 118 152 176" stroke="#fde68a" stroke-width="3.5" fill="none"/>
        ${label(86, 110, "Tứ đầu đùi", "end", "#ffb3ba", 10.5)}
        ${label(86, 124, "(4 đầu duỗi gối)", "end", MUTED, 9.5)}
      `)}
      ${wrapPart("gan-kheo", "Nhóm cơ gân kheo (Hamstrings)", `
        <path d="M294 94 L356 94 L348 182 L302 182 Z" fill="rgba(192,132,252,0.34)" stroke="${PURPLE}" stroke-width="1.8"/>
        ${label(372, 138, "Gân kheo", "start", "#e9d5ff", 10.5)}
        ${label(372, 152, "(gấp gối)", "start", MUTED, 9.5)}
      `)}
      ${wrapPart("bap-chan", "Cơ chày trước và Bụng chân – Gân Achilles", `
        <path d="M114 190 L156 190 L146 276 L124 276 Z" fill="rgba(52,211,153,0.26)" stroke="${GREEN}" stroke-width="1.6"/>
        ${label(86, 232, "Chày trước", "end", "#a7f3d0", 10.5)}
        <ellipse cx="325" cy="218" rx="24" ry="30" fill="rgba(52,211,153,0.34)" stroke="${GREEN}" stroke-width="1.8"/>
        <line x1="325" y1="248" x2="325" y2="286" stroke="#fde68a" stroke-width="5" stroke-linecap="round"/>
        ${label(362, 220, "Bụng chân", "start", "#a7f3d0", 10.5)}
        ${label(362, 272, "Gân Achilles", "start", "#fde68a", 10)}
      `)}
    </svg>`;
  }

  /* ---------- HỆ XƯƠNG (4 bài) ---------- */
  function skeletonOverview() {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Phân chia bộ xương trục, bộ xương treo và cấu tạo xương dài">
      ${wrapPart("bo-truc", "Bộ xương trục (80 xương)", `
        <circle cx="120" cy="48" r="22" fill="rgba(56,189,248,0.25)" stroke="${CYAN}" stroke-width="2"/>
        <line x1="120" y1="70" x2="120" y2="184" stroke="${CYAN}" stroke-width="8" stroke-linecap="round"/>
        <ellipse cx="120" cy="118" rx="34" ry="32" fill="rgba(56,189,248,0.14)" stroke="${CYAN}" stroke-width="1.8"/>
        ${label(120, 294, "Bộ xương trục (80)", "middle", "#7dd3fc", 11)}
      `)}
      ${wrapPart("bo-treo", "Bộ xương treo (126 xương)", `
        <path d="M84 88 L156 88" stroke="${AMBER}" stroke-width="5" stroke-linecap="round"/>
        <path d="M84 88 L66 140 L58 192 M156 88 L174 140 L182 192" stroke="${AMBER}" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M94 184 L146 184 L138 206 L102 206 Z" fill="rgba(251,191,36,0.25)" stroke="${AMBER}" stroke-width="2"/>
        <path d="M104 206 L96 246 L94 282 M136 206 L144 246 L146 282" stroke="${AMBER}" stroke-width="5.5" stroke-linecap="round" fill="none"/>
        ${label(224, 152, "Xương treo", "start", "#fde68a", 10.5)}
        ${label(224, 166, "(đai & chi: 126)", "start", MUTED, 9.5)}
      `)}
      ${wrapPart("cau-tao-xuong", "Cấu tạo xương dài và tủy xương", `
        <rect x="336" y="42" width="44" height="220" rx="18" fill="rgba(255,77,94,0.12)" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="358" cy="54" r="16" fill="rgba(255,77,94,0.45)"/>
        <rect x="348" y="88" width="20" height="126" rx="6" fill="rgba(251,191,36,0.35)"/>
        ${label(358, 286, "Đầu tủy đỏ · Thân xương đặc", "middle", "#ffb3ba", 10)}
      `)}
    </svg>`;
  }

  function skullSpineThorax() {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Xương sọ, cột sống và lồng ngực">
      ${wrapPart("hop-so", "Hộp sọ (Sọ não và Sọ mặt)", `
        <ellipse cx="145" cy="70" rx="44" ry="38" fill="rgba(56,189,248,0.2)" stroke="${CYAN}" stroke-width="2"/>
        <path d="M118 92 L118 114 Q145 124 172 114 L172 92" fill="rgba(56,189,248,0.12)" stroke="${CYAN}" stroke-width="1.6"/>
        ${label(145, 70, "Sọ não", "middle", "#7dd3fc", 11)}
        ${label(145, 110, "Hàm dưới", "middle", MUTED, 9.5)}
      `)}
      ${wrapPart("cot-song", "Cột sống 5 đoạn (33–34 đốt)", `
        <rect x="318" y="34" width="24" height="44" rx="4" fill="rgba(56,189,248,0.28)" stroke="${CYAN}"/>
        <rect x="316" y="82" width="28" height="84" rx="4" fill="rgba(251,191,36,0.26)" stroke="${AMBER}"/>
        <rect x="313" y="170" width="34" height="54" rx="4" fill="rgba(255,77,94,0.26)" stroke="${RED}"/>
        <path d="M314 228 L346 228 L336 276 L324 276 Z" fill="rgba(52,211,153,0.28)" stroke="${GREEN}"/>
        ${label(358, 58, "7 Cổ (C1–C7)", "start", "#7dd3fc", 10.5)}
        ${label(358, 126, "12 Ngực (T1–T12)", "start", "#fde68a", 10.5)}
        ${label(358, 198, "5 Thắt lưng (L1–L5)", "start", "#ffb3ba", 10.5)}
        ${label(358, 254, "Cùng (S5) + Cụt", "start", "#a7f3d0", 10.5)}
      `)}
      ${wrapPart("long-nguc", "Xương ức và 12 đôi xương sườn", `
        <ellipse cx="145" cy="208" rx="68" ry="58" fill="rgba(52,211,153,0.1)" stroke="${GREEN}" stroke-width="2"/>
        <rect x="138" y="156" width="14" height="72" rx="5" fill="rgba(52,211,153,0.45)" stroke="${GREEN}"/>
        <path d="M84 176 Q145 190 206 176 M80 198 Q145 212 210 198 M86 220 Q145 234 204 220 M96 244 Q118 250 132 246 M194 244 Q172 250 158 246" stroke="${GREEN}" stroke-width="2" fill="none"/>
        ${label(145, 286, "Xương ức & 12 đôi xương sườn", "middle", "#a7f3d0", 11)}
      `)}
    </svg>`;
  }

  function upperLimbBones() {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Đai vai và xương chi trên">
      ${wrapPart("dai-vai", "Xương đòn và Xương bả vai", `
        <path d="M120 56 Q175 40 226 56" stroke="${CYAN}" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M112 66 L160 66 L132 128 Z" fill="rgba(56,189,248,0.25)" stroke="${CYAN}" stroke-width="2"/>
        ${label(246, 62, "Xương đòn & Bả vai", "start", "#7dd3fc", 11)}
      `)}
      ${wrapPart("canh-tay", "Xương cánh tay", `
        <line x1="120" y1="74" x2="146" y2="164" stroke="${AMBER}" stroke-width="11" stroke-linecap="round"/>
        <circle cx="118" cy="70" r="10" fill="${AMBER}"/>
        ${label(176, 122, "Xương cánh tay", "start", "#fde68a", 11)}
      `)}
      ${wrapPart("quay-tru", "Xương quay (ngoài) và Xương trụ (trong)", `
        <line x1="138" y1="168" x2="122" y2="246" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>
        <line x1="154" y1="164" x2="148" y2="246" stroke="#93c5fd" stroke-width="6.5" stroke-linecap="round"/>
        ${label(180, 198, "Xương quay (ngón cái) · Xương trụ (ngón út)", "start", "#b9c9ff", 10.5)}
      `)}
      ${wrapPart("ban-tay", "27 xương bàn tay", `
        <rect x="116" y="250" width="38" height="16" rx="5" fill="rgba(52,211,153,0.35)" stroke="${GREEN}"/>
        <path d="M116 266 l-10 18 M124 266 l-2 26 M134 266 l2 28 M144 266 l6 26 M152 266 l10 20" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round"/>
        ${label(186, 272, "8 cổ tay · 5 bàn tay · 14 đốt ngón", "start", "#a7f3d0", 11)}
      `)}
    </svg>`;
  }

  function lowerLimbBones() {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Đai chậu và xương chi dưới">
      ${wrapPart("xuong-chau", "Đai chậu (Cánh chậu – Ngồi – Mu)", `
        <path d="M104 34 Q165 20 226 34 L214 96 L184 96 L165 76 L146 96 L116 96 Z" fill="rgba(192,132,252,0.28)" stroke="${PURPLE}" stroke-width="2"/>
        ${label(248, 66, "Khung chậu & Ổ cối", "start", "#e9d5ff", 11)}
      `)}
      ${wrapPart("xuong-dui", "Xương đùi và Xương bánh chè", `
        <line x1="126" y1="88" x2="148" y2="180" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>
        <circle cx="150" cy="184" r="9" fill="#fde68a" stroke="${AMBER}" stroke-width="1.5"/>
        ${label(208, 138, "Xương đùi (dài nhất cơ thể)", "start", "#ffb3ba", 11)}
        ${label(208, 186, "Xương bánh chè", "start", "#fde68a", 10.5)}
      `)}
      ${wrapPart("chay-mac", "Xương chày (trong) và Xương mác (ngoài)", `
        <line x1="154" y1="194" x2="156" y2="270" stroke="${CYAN}" stroke-width="9" stroke-linecap="round"/>
        <line x1="138" y1="196" x2="138" y2="270" stroke="#7dd3fc" stroke-width="4.5" stroke-linecap="round"/>
        ${label(208, 232, "Xương chày (chịu lực) · Xương mác", "start", "#7dd3fc", 10.5)}
      `)}
      ${wrapPart("ban-chan", "26 xương bàn chân", `
        <path d="M128 274 L176 274 L184 294 L124 294 Z" fill="rgba(52,211,153,0.32)" stroke="${GREEN}" stroke-width="1.6"/>
        ${label(208, 288, "7 cổ chân (sên, gót) · 5 bàn · 14 ngón", "start", "#a7f3d0", 11)}
      `)}
    </svg>`;
  }

  /* ---------- HỆ HÔ HẤP (2 bài) ---------- */
  function respAirway() {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Đường dẫn khí trên và dưới">
      ${wrapPart("mui-hau", "Ổ mũi và Hầu", `
        <path d="M110 42 C110 24 176 24 196 48 L196 106 L160 106 L160 72 L110 72 Z" fill="rgba(56,189,248,0.22)" stroke="${CYAN}" stroke-width="1.8"/>
        ${label(224, 58, "Ổ mũi (xoăn mũi) → Hầu", "start", "#7dd3fc", 11.5)}
      `)}
      ${wrapPart("thanh-quan", "Thanh quản và Sụn nắp thanh môn", `
        <rect x="160" y="108" width="38" height="44" rx="8" fill="rgba(251,191,36,0.25)" stroke="${AMBER}" stroke-width="1.8"/>
        <path d="M164 114 L194 106" stroke="${AMBER}" stroke-width="3.5" stroke-linecap="round"/>
        ${label(224, 130, "Thanh quản & Nắp thanh môn", "start", "#fde68a", 11.5)}
      `)}
      ${wrapPart("khi-quan", "Khí quản sụn chữ C và Cây phế quản", `
        <rect x="166" y="156" width="26" height="82" rx="4" fill="rgba(79,124,255,0.2)" stroke="${BLUE}" stroke-width="1.8"/>
        <line x1="166" y1="170" x2="192" y2="170" stroke="#93c5fd" stroke-width="2"/><line x1="166" y1="186" x2="192" y2="186" stroke="#93c5fd" stroke-width="2"/><line x1="166" y1="202" x2="192" y2="202" stroke="#93c5fd" stroke-width="2"/><line x1="166" y1="218" x2="192" y2="218" stroke="#93c5fd" stroke-width="2"/>
        <path d="M174 238 L124 282 M184 238 L226 286" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/>
        ${label(224, 198, "Khí quản (16–20 sụn chữ C)", "start", "#b9c9ff", 11)}
        ${label(240, 266, "Carina → 2 phế quản gốc", "start", "#b9c9ff", 11)}
      `)}
    </svg>`;
  }

  function respLungs() {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Phổi phải 3 thùy, phổi trái 2 thùy, phế nang và cơ hoành">
      ${wrapPart("phoi-phai", "Phổi phải (3 thùy)", `
        <path d="M168 42 C110 54 84 120 84 210 L176 210 L176 54 Z" fill="rgba(56,189,248,0.2)" stroke="${CYAN}" stroke-width="1.8"/>
        <line x1="92" y1="118" x2="176" y2="118" stroke="${CYAN}" stroke-dasharray="4 4"/>
        <line x1="88" y1="162" x2="176" y2="140" stroke="${CYAN}" stroke-dasharray="4 4"/>
        ${label(130, 92, "Thùy trên", "middle", "#7dd3fc", 10)}
        ${label(130, 138, "Thùy giữa", "middle", "#7dd3fc", 10)}
        ${label(130, 188, "Thùy dưới", "middle", "#7dd3fc", 10)}
      `)}
      ${wrapPart("phoi-trai", "Phổi trái (2 thùy + Khuyết tim)", `
        <path d="M224 42 C282 54 308 120 308 210 L238 210 C222 194 216 176 228 162 L216 154 L216 54 Z" fill="rgba(79,124,255,0.2)" stroke="${BLUE}" stroke-width="1.8"/>
        <line x1="218" y1="138" x2="302" y2="112" stroke="${BLUE}" stroke-dasharray="4 4"/>
        ${label(260, 98, "Thùy trên", "middle", "#b9c9ff", 10)}
        ${label(268, 178, "Thùy dưới", "middle", "#b9c9ff", 10)}
      `)}
      ${wrapPart("phe-nang", "Chùm phế nang trao đổi khí", `
        <circle cx="386" cy="96" r="18" fill="rgba(255,77,94,0.18)" stroke="${RED}" stroke-width="1.8"/>
        <circle cx="412" cy="112" r="16" fill="rgba(255,77,94,0.18)" stroke="${RED}" stroke-width="1.8"/>
        <circle cx="382" cy="126" r="16" fill="rgba(255,77,94,0.18)" stroke="${RED}" stroke-width="1.8"/>
        ${label(394, 162, "Phế nang (~300tr)", "middle", "#ffb3ba", 10.5)}
      `)}
      ${wrapPart("co-hoanh", "Cơ hoành hô hấp", `
        <path d="M74 252 Q196 206 318 252" fill="none" stroke="${GREEN}" stroke-width="7" stroke-linecap="round"/>
        ${label(196, 276, "CƠ HOÀNH — hạ xuống khi hít vào", "middle", "#a7f3d0", 11)}
      `)}
    </svg>`;
  }

  /* ---------- HỆ TIÊU HÓA (3 bài) ---------- */
  function digUpper() {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Khoang miệng, thực quản và dạ dày">
      ${wrapPart("mieng-tq", "Khoang miệng, Tuyến nước bọt và Thực quản", `
        <rect x="114" y="24" width="66" height="36" rx="12" fill="rgba(251,191,36,0.22)" stroke="${AMBER}" stroke-width="1.8"/>
        <rect x="150" y="60" width="20" height="84" rx="6" fill="rgba(251,191,36,0.18)" stroke="${AMBER}" stroke-width="1.6"/>
        ${label(200, 44, "Khoang miệng & Tuyến nước bọt", "start", "#fde68a", 11)}
        ${label(200, 106, "Thực quản (~25 cm)", "start", "#fde68a", 11)}
      `)}
      ${wrapPart("tam-day-vi", "Tâm vị và Đáy vị dạ dày", `
        <path d="M150 144 C140 124 198 118 214 148 L156 174 Z" fill="rgba(251,146,60,0.34)" stroke="${ORANGE}" stroke-width="1.8"/>
        ${label(228, 146, "Tâm vị & Đáy vị", "start", "#fdba74", 11)}
      `)}
      ${wrapPart("than-mon-vi", "Thân vị và Hang Môn vị", `
        <path d="M156 174 L214 148 C240 198 224 256 168 258 C134 258 122 222 142 192 Z" fill="rgba(255,77,94,0.32)" stroke="${RED}" stroke-width="2"/>
        <path d="M170 258 L112 270" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>
        ${label(244, 214, "Thân vị (nhào trộn HCl + pepsin)", "start", "#ffb3ba", 11)}
        ${label(244, 256, "Hang & Cơ thắt môn vị → Tá tràng", "start", "#ffb3ba", 10.5)}
      `)}
    </svg>`;
  }

  function digIntestines() {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Ruột non, nhung mao và ruột già">
      ${wrapPart("ket-truc-trang", "Kết tràng và Trực tràng (Ruột già)", `
        <path d="M90 220 L90 74 Q90 48 120 48 L244 48 Q274 48 274 74 L274 220 Q274 248 218 262 L218 292" fill="none" stroke="${CYAN}" stroke-width="24" stroke-linecap="round" opacity="0.55"/>
        ${label(182, 24, "Kết tràng ngang · Lên · Xuống · Sigma", "middle", "#7dd3fc", 10.5)}
      `)}
      ${wrapPart("manh-ruot-thua", "Manh tràng và Ruột thừa", `
        <circle cx="90" cy="236" r="18" fill="rgba(192,132,252,0.38)" stroke="${PURPLE}" stroke-width="2"/>
        <path d="M84 254 Q76 280 94 286" stroke="${PURPLE}" stroke-width="6" stroke-linecap="round" fill="none"/>
        ${label(42, 286, "Manh tràng & Ruột thừa", "start", "#e9d5ff", 10)}
      `)}
      ${wrapPart("ruot-non", "Ruột non (Tá – Hỗng – Hồi tràng)", `
        <rect x="116" y="88" width="132" height="136" rx="22" fill="rgba(251,146,60,0.22)" stroke="${ORANGE}" stroke-width="1.8"/>
        <path d="M132 114 Q182 100 232 114 Q182 134 132 146 Q182 162 232 174 Q182 192 132 204" fill="none" stroke="${ORANGE}" stroke-width="8" stroke-linecap="round"/>
        ${label(182, 160, "Ruột non (~6 m)", "middle", "#fdba74", 11.5)}
      `)}
      ${wrapPart("nhung-mao", "Nhung mao ruột non hấp thu", `
        <path d="M324 216 L324 140 Q338 90 352 140 L352 216 M358 216 L358 140 Q372 90 386 140 L386 216 M392 216 L392 140 Q406 90 420 140 L420 216" fill="rgba(255,77,94,0.25)" stroke="${RED}" stroke-width="2"/>
        ${label(372, 240, "Nhung mao hấp thu", "middle", "#ffb3ba", 11)}
      `)}
    </svg>`;
  }

  function digLiverPancreas() {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Gan, túi mật và tuyến tụy">
      ${wrapPart("gan", "Gan (Thùy phải và Thùy trái)", `
        <path d="M46 154 C46 70 116 42 208 42 C248 42 276 62 276 86 C276 116 204 128 164 148 C118 172 64 198 46 154 Z" fill="rgba(255,77,94,0.34)" stroke="${RED}" stroke-width="2"/>
        <line x1="176" y1="44" x2="164" y2="146" stroke="#fda4af" stroke-width="2" stroke-dasharray="4 3"/>
        ${label(116, 108, "Thùy phải", "middle", "#ffb3ba", 11.5)}
        ${label(216, 84, "Thùy trái", "middle", "#ffb3ba", 10.5)}
      `)}
      ${wrapPart("tui-mat", "Túi mật và Ống mật chủ", `
        <ellipse cx="148" cy="176" rx="18" ry="26" transform="rotate(-24 148 176)" fill="rgba(52,211,153,0.45)" stroke="${GREEN}" stroke-width="2"/>
        <path d="M162 162 L212 198 L212 246" fill="none" stroke="${GREEN}" stroke-width="4.5" stroke-linecap="round"/>
        ${label(68, 218, "Túi mật & Ống mật chủ", "start", "#a7f3d0", 10.5)}
      `)}
      ${wrapPart("tuy", "Tuyến tụy và Tá tràng", `
        <path d="M188 228 C188 188 242 186 242 228 C242 272 192 274 192 244" fill="none" stroke="${ORANGE}" stroke-width="14" stroke-linecap="round" opacity="0.45"/>
        <path d="M214 234 Q298 220 392 190 Q398 206 382 216 Q298 250 220 258 Z" fill="rgba(251,191,36,0.38)" stroke="${AMBER}" stroke-width="2"/>
        ${label(322, 180, "Tuyến tụy (đầu–thân–đuôi)", "middle", "#fde68a", 11)}
        ${label(322, 266, "Tiết enzyme & Insulin/Glucagon", "middle", MUTED, 10)}
      `)}
    </svg>`;
  }

  /* ---------- HỆ THẦN KINH & TIẾT NIỆU ---------- */
  function nervousBrain() {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Não bộ 4 thùy, tiểu não, thân não và tủy sống">
      ${wrapPart("thuy-tran", "Thùy trán", `
        <path d="M72 142 C66 76 116 38 172 44 L172 142 Z" fill="rgba(255,77,94,0.3)" stroke="${RED}" stroke-width="2"/>
        ${label(124, 104, "Thùy trán", "middle", "#ffb3ba", 11.5)}
      `)}
      ${wrapPart("thuy-dinh", "Thùy đỉnh và Thùy thái dương", `
        <path d="M172 44 C222 44 258 64 268 106 L172 116 Z" fill="rgba(56,189,248,0.28)" stroke="${CYAN}" stroke-width="2"/>
        <path d="M132 142 L236 116 L236 168 Q174 182 132 162 Z" fill="rgba(56,189,248,0.18)" stroke="${CYAN}" stroke-width="1.8"/>
        ${label(216, 84, "Thùy đỉnh", "middle", "#7dd3fc", 11)}
        ${label(186, 154, "Thái dương", "middle", "#7dd3fc", 10.5)}
      `)}
      ${wrapPart("thuy-cham", "Thùy chẩm", `
        <path d="M268 106 C290 124 288 164 254 176 L236 168 L236 116 Z" fill="rgba(192,132,252,0.34)" stroke="${PURPLE}" stroke-width="2"/>
        ${label(284, 150, "Chẩm", "start", "#e9d5ff", 11)}
      `)}
      ${wrapPart("tieu-than-nao", "Tiểu não và Thân não", `
        <ellipse cx="236" cy="204" rx="34" ry="22" fill="rgba(251,191,36,0.32)" stroke="${AMBER}" stroke-width="2"/>
        <rect x="176" y="176" width="24" height="72" rx="8" fill="rgba(251,146,60,0.36)" stroke="${ORANGE}" stroke-width="1.8"/>
        ${label(282, 208, "Tiểu não", "start", "#fde68a", 11)}
        ${label(120, 218, "Thân não", "middle", "#fdba74", 11)}
      `)}
      ${wrapPart("tuy-song", "Tủy sống chữ H và Cung phản xạ", `
        <rect x="180" y="250" width="16" height="54" rx="5" fill="rgba(52,211,153,0.35)" stroke="${GREEN}" stroke-width="1.6"/>
        <ellipse cx="380" cy="196" rx="46" ry="34" fill="rgba(52,211,153,0.12)" stroke="${GREEN}" stroke-width="1.8"/>
        <path d="M362 180 L368 196 L362 212 M398 180 L392 196 L398 212 M368 196 L392 196" stroke="${GREEN}" stroke-width="5" stroke-linecap="round"/>
        ${label(380, 250, "Tủy sống (chất xám chữ H)", "middle", "#a7f3d0", 10.5)}
      `)}
    </svg>`;
  }

  function urinaryKidney() {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Thận, nephron và đường tiết niệu">
      ${wrapPart("vo-tuy-than", "Vỏ thận, Tháp thận và Bể thận", `
        <path d="M120 44 C70 44 46 96 46 150 C46 204 70 256 120 256 C148 256 156 220 156 192 C156 172 134 168 134 150 C134 132 156 128 156 108 C156 80 148 44 120 44 Z" fill="rgba(255,77,94,0.24)" stroke="${RED}" stroke-width="2.2"/>
        <path d="M74 96 L112 126 L74 140 Z M74 162 L112 162 L74 198 Z" fill="rgba(255,77,94,0.45)"/>
        <path d="M124 126 L154 146 L124 176 Z" fill="rgba(251,191,36,0.45)" stroke="${AMBER}"/>
        ${label(100, 280, "Vỏ · Tủy · Bể thận", "middle", "#ffb3ba", 11)}
      `)}
      ${wrapPart("nephron", "Nephron (~1 triệu đơn vị lọc)", `
        <rect x="200" y="34" width="234" height="114" rx="14" fill="rgba(251,191,36,0.08)" stroke="${AMBER}" stroke-width="1.5"/>
        <circle cx="242" cy="78" r="18" fill="rgba(255,77,94,0.35)" stroke="${RED}" stroke-width="2"/>
        <path d="M260 78 L294 64 L310 124 L334 124 L350 64 L394 78 L394 132" fill="none" stroke="${AMBER}" stroke-width="4" stroke-linecap="round"/>
        ${label(317, 50, "Nephron: Cầu thận → Quai Henle → Ống góp", "middle", "#fde68a", 10)}
      `)}
      ${wrapPart("duong-nieu", "Niệu quản, Bàng quang và Niệu đạo", `
        <path d="M150 156 Q178 214 252 246" fill="none" stroke="${CYAN}" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="294" cy="248" rx="44" ry="30" fill="rgba(56,189,248,0.26)" stroke="${CYAN}" stroke-width="2"/>
        <line x1="294" y1="278" x2="294" y2="306" stroke="${CYAN}" stroke-width="6" stroke-linecap="round"/>
        ${label(354, 248, "Bàng quang (300–500ml)", "start", "#7dd3fc", 10.5)}
        ${label(354, 268, "→ Niệu đạo", "start", MUTED, 10)}
      `)}
    </svg>`;
  }

  const BUILDERS = {
    "tong-quan": overview,
    tim: heart,
    "he-dan-truyen": conduction,
    "dong-mach": artery,
    "tinh-mach": vein,
    "mao-mach": capillary,
    mau: blood,
    "tuan-hoan-phoi": pulmonary,
    "tuan-hoan-he-thong": systemic,
    "co-tong-quan": muscleOverview,
    "co-dau-co-than": muscleHeadTrunk,
    "co-chi-tren": muscleUpperLimb,
    "co-chi-duoi": muscleLowerLimb,
    "xuong-tong-quan": skeletonOverview,
    "xuong-dau-cot-song": skullSpineThorax,
    "xuong-chi-tren": upperLimbBones,
    "xuong-chi-duoi": lowerLimbBones,
    "ho-hap-duong-dan": respAirway,
    "ho-hap-phoi-co": respLungs,
    "tieu-hoa-ong": digUpper,
    "tieu-hoa-ruot": digIntestines,
    "tieu-hoa-tuyen": digLiverPancreas,
    "than-kinh-trung-uong": nervousBrain,
    "tiet-nieu-than": urinaryKidney,
  };

  function forLesson(lessonId) {
    const custom = window.LearningStudio?.svgForLesson(lessonId);
    if (custom) return window.LearningStudio.svgMarkup(custom);
    if (window.StudyDiagrams && window.StudyDiagrams.has(lessonId)) return window.StudyDiagrams.render(lessonId);
    const build = BUILDERS[lessonId];
    return build ? build(lessonId.replace(/-/g, "")) : overview("default");
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ================================================================
   * WIDGET SVG TƯƠNG TÁC ĐẦY ĐỦ CHO TRANG BÀI HỌC
   * ================================================================ */
  function interactiveHTML(lessonId) {
    const parts = PARTS_DB[lessonId] || [];
    const svg = forLesson(lessonId);
    return `
    <div class="svg-inter" data-svg-inter="${esc(lessonId)}">
      <div class="svg-inter-head">
        <span class="svg-inter-badge">🧩 Sơ đồ SVG tương tác · ${parts.length} cấu trúc</span>
        ${parts.length >= 2 ? `<button type="button" class="btn btn-ghost btn-sm" data-svg-quiz>🎯 Đố nhận biết trên hình</button>` : ""}
      </div>
      <div class="svg-inter-stage">
        ${svg}
      </div>
      ${parts.length ? `
      <div class="svg-part-chips" role="group" aria-label="Chọn cấu trúc trên sơ đồ">
        ${parts.map((p, i) => `
          <button type="button" class="svg-chip" data-svg-chip="${esc(p.id)}" style="--sc:${p.color}">
            <span class="svg-chip-num">${i + 1}</span> ${esc(p.name)}
          </button>`).join("")}
      </div>
      <div class="svg-inter-info" aria-live="polite">
        <b>👆 Bấm trực tiếp vào bộ phận trên hình SVG (hoặc chọn thẻ phía trên)</b>
        <span class="small muted">Tên cấu trúc, vị trí và chức năng sẽ hiện ngay tại đây.</span>
      </div>` : ""}
    </div>`;
  }

  function mountInteractive(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-svg-inter]").forEach((box) => {
      if (box.dataset.svgBound) return;
      box.dataset.svgBound = "1";
      const lessonId = box.dataset.svgInter;
      const parts = PARTS_DB[lessonId] || [];
      const info = box.querySelector(".svg-inter-info");
      const quizBtn = box.querySelector("[data-svg-quiz]");
      let quizTarget = null;
      let quizScore = 0;
      let quizTotal = 0;

      function highlight(partId) {
        box.querySelectorAll(".svg-part").forEach((el) => {
          el.classList.toggle("active", el.dataset.part === partId);
        });
        box.querySelectorAll("[data-svg-chip]").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.svgChip === partId);
        });
      }

      function pickNextQuiz() {
        const prevId = quizTarget ? quizTarget.id : null;
        const pool = parts.length > 1 ? parts.filter((p) => p.id !== prevId) : parts;
        quizTarget = pool[Math.floor(Math.random() * pool.length)];
        highlight(null);
        info.innerHTML = `
          <b style="color:var(--amber)">🎯 Tìm trên hình SVG: “${esc(quizTarget.name)}”</b>
          <span class="small muted">Gợi ý vị trí: ${esc(quizTarget.pos)} · Điểm: ${quizScore}/${quizTotal}</span>`;
      }

      function selectPart(partId) {
        const p = parts.find((x) => x.id === partId);
        if (!p || !info) return;
        if (quizTarget) {
          quizTotal++;
          const ok = p.id === quizTarget.id;
          if (ok) quizScore++;
          highlight(p.id);
          info.innerHTML = `
            <b style="color:${ok ? "var(--green)" : "var(--red)"}">${ok ? "✓ Chính xác!" : `✗ Bạn vừa chọn: ${esc(p.name)}`}</b>
            <span class="small">${esc(quizTarget.name)} — 📍 ${esc(quizTarget.pos)}</span>
            <div style="margin-top:6px;"><button type="button" class="btn btn-primary btn-sm" data-svg-next>Câu tiếp theo → (${quizScore}/${quizTotal})</button></div>`;
          const nextBtn = info.querySelector("[data-svg-next]");
          if (nextBtn) nextBtn.addEventListener("click", pickNextQuiz);
          return;
        }
        highlight(partId);
        info.innerHTML = `
          <b style="color:${p.color}">${esc(p.name)}</b>
          <span class="ill3d-pos">📍 <b>Vị trí:</b> ${esc(p.pos)}</span>
          <span class="ill3d-fn">⚙️ <b>Chức năng:</b> ${esc(p.fn)}</span>`;
      }

      box.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-svg-chip]");
        if (chip) { selectPart(chip.dataset.svgChip); return; }
        const part = e.target.closest(".svg-part");
        if (part) { selectPart(part.dataset.part); return; }
      });

      box.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        const part = e.target.closest(".svg-part");
        if (part) { e.preventDefault(); selectPart(part.dataset.part); }
      });

      if (quizBtn) {
        quizBtn.addEventListener("click", () => {
          if (quizTarget) {
            quizTarget = null;
            quizBtn.classList.remove("active");
            quizBtn.textContent = "🎯 Đố nhận biết trên hình";
            highlight(null);
            info.innerHTML = `<b>👆 Bấm trực tiếp vào bộ phận trên hình SVG</b><span class="small muted">Tên cấu trúc, vị trí và chức năng sẽ hiện ngay tại đây.</span>`;
          } else {
            quizScore = 0; quizTotal = 0;
            quizBtn.classList.add("active");
            quizBtn.textContent = "✕ Thoát đố vui";
            pickNextQuiz();
          }
        });
      }
    });
  }

  return { icon, forLesson, interactiveHTML, mountInteractive, PARTS_DB };
})();
