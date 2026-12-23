/* ============================================================
 * AnatomAR — DỮ LIỆU MODULE TIM 3D
 * ------------------------------------------------------------
 * Tách riêng khỏi logic dựng hình (js/shared/heart3d.js).
 * Nội dung giải phẫu ở mức nhập môn, biên soạn theo kiến thức
 * giáo khoa chuẩn (xem nguồn trong trang Giới thiệu).
 *
 * ĐỂ DÙNG MÔ HÌNH THẬT: đặt file .glb/.gltf vào assets/models/
 * rồi đổi modelUrl bên dưới, ví dụ: "assets/models/heart.glb".
 * Các node trong file nên đặt tên chứa từ khóa trong nodeMap
 * để hotspot tự bám đúng bộ phận; node nào không khớp sẽ dùng
 * vị trí neo dự phòng theo khung bao mô hình.
 * ============================================================ */

window.DATA_HEART3D = {
  /* Mô hình .glb THẬT do người dùng cung cấp (assets/models/heart.glb).
   * Nếu file thiếu hoặc tải lỗi, module tự rơi về mô hình procedural dựng
   * bằng Three.js và ghi rõ nhãn "sơ đồ minh họa". */
  modelUrl: "assets/models/heart.glb",
  /* Kích thước model sau khi chuẩn hoá (chiều dài nhất = chiều cao cảnh) */
  modelHeight: 4.2,
  modelCenterY: 0.1,

  /* Từ khóa nhận diện node khi nạp .glb (không phân biệt hoa thường) */
  nodeMap: {
    "tam-nhi-phai": ["right_atrium", "rightatrium", "atrium_right", "ra"],
    "tam-that-phai": ["right_ventricle", "rightventricle", "ventricle_right", "rv"],
    "tam-nhi-trai": ["left_atrium", "leftatrium", "atrium_left", "la"],
    "tam-that-trai": ["left_ventricle", "leftventricle", "ventricle_left", "lv"],
    "dong-mach-chu": ["aorta"],
    "dong-mach-phoi": ["pulmonary_artery", "pulmonaryartery", "pulmonary_trunk", "pulmonarytrunk"],
    "tinh-mach-chu": ["vena_cava", "venacava", "superior_vena", "inferior_vena", "svc", "ivc"],
    "van-tim": ["valve", "tricuspid", "mitral", "bicuspid", "aortic_valve", "pulmonary_valve"],
  },

  /* 8 bộ phận có hotspot. anchor = vị trí neo trong mô hình minh họa
   * (đơn vị cảnh, gốc giữa tim). info bám sát bài học hiện có. */
  parts: [
    {
      id: "tam-nhi-phai", num: 1, name: "Tâm nhĩ phải", en: "Right atrium",
      color: "#4f7cff", anchor: [-1.0, 0.78, 0.5],
      anchorNorm: [-0.26, 0.1, 0.18], blobNorm: [0.2, 0.16, 0.16],
      position: "Ngăn trên bên phải của tim (phía phải của người bệnh), nằm sau xương ức, nhận máu từ tĩnh mạch chủ trên và tĩnh mạch chủ dưới.",
      function: "Hứng máu nghèo oxy từ toàn cơ thể trở về, rồi đẩy xuống tâm thất phải qua van ba lá khi tâm nhĩ co.",
      lessonId: "tim", quizSetId: "tim",
    },
    {
      id: "tam-that-phai", num: 2, name: "Tâm thất phải", en: "Right ventricle",
      color: "#3b63e0", anchor: [-0.5, -0.4, 0.95],
      anchorNorm: [-0.06, -0.14, 0.3], blobNorm: [0.2, 0.22, 0.2],
      position: "Ngăn dưới bên phải của tim, nằm ngay sau thành ngực trước — là ngăn tim nằm gần thành ngực nhất.",
      function: "Bơm máu nghèo oxy lên phổi qua động mạch phổi. Thành cơ mỏng hơn tâm thất trái vì chỉ cần đẩy máu qua vòng tuần hoàn phổi ngắn, áp lực thấp.",
      lessonId: "tim", quizSetId: "tim",
    },
    {
      id: "tam-nhi-trai", num: 3, name: "Tâm nhĩ trái", en: "Left atrium",
      color: "#ff6b7a", anchor: [0.9, 0.85, 0.0],
      anchorNorm: [0.2, 0.14, -0.24], blobNorm: [0.18, 0.14, 0.14],
      position: "Ngăn trên bên trái của tim, nằm phía sau cùng (gần thực quản), nhận máu từ bốn tĩnh mạch phổi.",
      function: "Hứng máu giàu oxy vừa được 'sạc' ở phổi trở về, rồi đẩy xuống tâm thất trái qua van hai lá.",
      lessonId: "tim", quizSetId: "tim",
    },
    {
      id: "tam-that-trai", num: 4, name: "Tâm thất trái", en: "Left ventricle",
      color: "#e11d48", anchor: [0.6, -0.55, 0.72],
      anchorNorm: [0.24, -0.24, 0.16], blobNorm: [0.22, 0.26, 0.22],
      position: "Ngăn dưới bên trái của tim, tạo thành mỏm tim hướng xuống dưới, sang trái — chạm được nhịp đập ở khoang liên sườn 5 đường giữa đòn trái.",
      function: "Bơm máu giàu oxy vào động mạch chủ đi nuôi toàn cơ thể. Thành cơ dày nhất trong 4 ngăn (khoảng 10–15 mm) vì phải thắng áp lực lớn của vòng tuần hoàn hệ thống.",
      lessonId: "tim", quizSetId: "tim",
    },
    {
      id: "dong-mach-chu", num: 5, name: "Động mạch chủ", en: "Aorta",
      color: "#ff4d5e", anchor: [0.0, 2.12, -0.1],
      anchorNorm: [0.16, 0.42, -0.06], blobNorm: [0.11, 0.17, 0.11],
      position: "Động mạch lớn nhất cơ thể (đường kính khoảng 2,5 cm ở người trưởng thành), xuất phát từ tâm thất trái, uốn thành quai rồi chạy dọc xuống ngực – bụng.",
      function: "Dẫn máu giàu oxy từ tâm thất trái phân phối cho toàn cơ thể qua các nhánh động mạch. Thành dày, đàn hồi cao để chịu áp lực tâm thu.",
      lessonId: "dong-mach", quizSetId: "dong-mach",
    },
    {
      id: "dong-mach-phoi", num: 6, name: "Động mạch phổi", en: "Pulmonary artery",
      color: "#7c9bff", anchor: [0.0, 1.32, 0.6],
      anchorNorm: [-0.03, 0.36, 0.16], blobNorm: [0.11, 0.15, 0.11],
      position: "Thân động mạch phổi xuất phát từ tâm thất phải, nằm trước động mạch chủ, rồi chia hai nhánh trái – phải đi vào hai phổi.",
      function: "Đưa máu nghèo oxy lên phổi để trao đổi khí. Đây là động mạch duy nhất trong cơ thể mang máu nghèo oxy — 'động mạch' định nghĩa theo chiều máu rời tim, không phải theo lượng oxy.",
      lessonId: "tuan-hoan-phoi", quizSetId: "tuan-hoan-phoi",
    },
    {
      id: "tinh-mach-chu", num: 7, name: "Tĩnh mạch chủ", en: "Venae cavae",
      color: "#5b8cff", anchor: [-1.3, 2.1, -0.05],
      anchorNorm: [-0.24, 0.34, 0.02], blobNorm: [0.11, 0.17, 0.11],
      position: "Gồm tĩnh mạch chủ trên (nhận máu từ đầu, cổ, tay) và tĩnh mạch chủ dưới (nhận máu từ phần dưới cơ thể), cùng đổ vào tâm nhĩ phải.",
      function: "Thu hồi máu nghèo oxy từ toàn cơ thể về tim phải, khép kín vòng tuần hoàn hệ thống. Máu chảy nhờ chênh lệch áp lực, hỗ trợ của bơm cơ vân và van tĩnh mạch.",
      lessonId: "tinh-mach", quizSetId: "tinh-mach",
    },
    {
      id: "van-tim", num: 8, name: "Van tim", en: "Heart valves",
      color: "#fbbf24", anchor: [0.0, 0.4, 0.68],
      anchorNorm: [0, 0.06, 0.28], blobNorm: [0.17, 0.07, 0.15],
      position: "Bốn van nằm trên hai đường máu đi qua tim: van ba lá (nhĩ phải – thất phải), van hai lá (nhĩ trái – thất trái), van động mạch phổi và van động mạch chủ ở gốc hai động mạch lớn.",
      function: "Hoạt động như cửa một chiều: mở khi máu đi xuôi, đóng kín khi máu có xu hướng trào ngược, tạo nên tiếng tim 'thùm – tắc'. Van đóng không kín (hở van) hoặc mở không hết (hẹp van) làm tim phải làm việc nhiều hơn.",
      lessonId: "tim", quizSetId: "tim",
    },
  ],

  /* Đường dòng máu trên MÔ HÌNH THẬT: tọa độ tỉ lệ so với khung bao model
   * (-0.5 → 0.5 mỗi trục), màu b = nghèo O₂, c = trao đổi ở phổi, r = giàu O₂.
   * 9 bước tương ứng dải chỉ số điểm điều khiển trong flowStepRanges. */
  flowNorm: [
    [-0.24, 0.42, 0.02, "b"], [-0.26, 0.24, 0.10, "b"], [-0.24, 0.08, 0.18, "b"],
    [-0.18, -0.04, 0.26, "b"], [-0.08, -0.20, 0.30, "b"], [-0.05, -0.02, 0.32, "b"],
    [-0.03, 0.26, 0.22, "b"], [-0.08, 0.42, 0.16, "b"],
    [-0.40, 0.40, 0.10, "b"], [-0.58, 0.30, -0.06, "c"], [-0.44, 0.20, -0.22, "r"],
    [-0.16, 0.18, -0.30, "r"], [0.10, 0.16, -0.28, "r"], [0.20, 0.06, -0.16, "r"],
    [0.24, -0.16, 0.04, "r"], [0.22, -0.28, 0.14, "r"], [0.18, -0.06, 0.16, "r"],
    [0.15, 0.20, 0.06, "r"], [0.16, 0.42, -0.04, "r"], [0.24, 0.50, -0.18, "r"],
    [0.10, 0.52, -0.34, "r"], [-0.12, 0.46, -0.30, "r"],
  ],
  flowStepRanges: [[0, 2], [2, 4], [4, 6], [6, 8], [8, 11], [11, 12], [12, 14], [14, 17], [17, 22]],

  /* Thứ tự dòng máu bắt buộc — dùng cho mô phỏng và dải bước */
  flowSteps: [
    { id: "tinh-mach-chu", label: "Tĩnh mạch chủ", note: "Máu nghèo oxy về tim" },
    { id: "tam-nhi-phai", label: "Tâm nhĩ phải", note: "Qua van ba lá" },
    { id: "tam-that-phai", label: "Tâm thất phải", note: "Co, đẩy máu đi" },
    { id: "dong-mach-phoi", label: "Động mạch phổi", note: "Lên phổi" },
    { id: "phoi", label: "Phổi", note: "Thải CO₂, nhận O₂" },
    { id: "tinh-mach-phoi", label: "Tĩnh mạch phổi", note: "Máu giàu oxy về tim" },
    { id: "tam-nhi-trai", label: "Tâm nhĩ trái", note: "Qua van hai lá" },
    { id: "tam-that-trai", label: "Tâm thất trái", note: "Ngăn bơm mạnh nhất" },
    { id: "dong-mach-chu", label: "Động mạch chủ", note: "Đi nuôi cơ thể" },
  ],

  sources: [
    "Mô hình tim 3D: file assets/models/heart.glb (lưới giải phẫu thật, có ảnh bề mặt — do nhóm dự án cung cấp, thư viện model “Model GP”). Render bằng Three.js r128 (MIT, nạp qua CDN jsDelivr). Khi file không tải được, trang tự chuyển sang mô hình sơ đồ dựng bằng code.",
    "Vị trí, chức năng các ngăn tim và mạch máu lớn: kiến thức giải phẫu – sinh lý nhập môn, đối chiếu nội dung các bài học trong hệ thống (biên soạn từ giáo trình Giải phẫu học / Sinh lý học y khoa cơ bản).",
    "Điểm chú thích (hotspot) và đường dòng máu đặt theo khung bao của mô hình thật — là ước lượng phục vụ giảng dạy, không phải số đo đo từ ảnh quét y khoa.",
    "Thứ tự dòng máu: vòng tuần hoàn phổi + vòng tuần hoàn hệ thống, xem bài “Phổi và tuần hoàn phổi” và “Tuần hoàn hệ thống”.",
  ],
};