/* ============================================================
   DỮ LIỆU BÀI HỌC — HỆ TUẦN HOÀN
   ------------------------------------------------------------
   Cách bổ sung bài học mới:
   1. Thêm một object vào mảng LESSONS (id duy nhất, không dấu).
   2. Xếp id đó vào mảng lessons của một chương trong CHAPTERS.
   3. (Tùy chọn) Thêm minh họa vào js/data/illustrations.js
      và câu hỏi vào js/data/questions.js với trường lesson = id.
   Toàn bộ nội dung do nhóm biên soạn cho mức nhập môn,
   không dùng cho chẩn đoán hay điều trị.
   ============================================================ */

const CHAPTERS = [
  {
    id: "c1",
    title: "Tổng quan hệ tuần hoàn",
    desc: "Làm quen với hệ vận chuyển của cơ thể và dòng máu chảy trong đó.",
    color: "#c8323c",
    lessons: ["tong-quan", "mau"],
  },
  {
    id: "c2",
    title: "Trái tim — trạm bơm trung tâm",
    desc: "Cấu tạo bốn buồng của tim và hệ thống phát nhịp riêng của nó.",
    color: "#8e1f2c",
    lessons: ["tim", "he-dan-truyen"],
  },
  {
    id: "c3",
    title: "Hệ thống mạch máu",
    desc: "Ba loại ống dẫn: động mạch, tĩnh mạch và mao mạch.",
    color: "#2b5fc7",
    lessons: ["dong-mach", "tinh-mach", "mao-mach"],
  },
  {
    id: "c4",
    title: "Đường đi của máu",
    desc: "Hai vòng tuần hoàn nối tiếp: vòng phổi và vòng hệ thống.",
    color: "#8e44ad",
    lessons: ["phoi", "he-thong"],
  },
  {
    id: "c5",
    title: "Ôn tập tổng hợp",
    desc: "Tổng hợp toàn bộ kiến thức bằng bộ câu hỏi trộn ngẫu nhiên.",
    color: "#0e8a7b",
    lessons: [],
  },
];

const LESSONS = [
  {
    id: "tong-quan",
    chapter: "c1",
    order: 1,
    name: "Tổng quan hệ tuần hoàn",
    short: "Hệ tuần hoàn là mạng lưới vận chuyển khép kín gồm tim, mạch máu và máu, hoạt động không ngừng suốt đời.",
    color: "#c8323c",
    position: "Trải khắp cơ thể: tim nằm trong lồng ngực, mạch máu tỏa đến mọi cơ quan, từ não đến đầu ngón chân.",
    functions: [
      "Vận chuyển oxy từ phổi và chất dinh dưỡng từ ruột đến từng tế bào.",
      "Thu gom khí carbonic (CO₂) và chất thải đưa về phổi, thận để thải ra ngoài.",
      "Phân phối hormone (tín hiệu hóa học) và tế bào miễn dịch đi khắp cơ thể.",
      "Góp phần giữ thân nhiệt ổn định bằng cách phân phối nhiệt.",
    ],
    structure: [
      "Hệ tuần hoàn gồm ba thành phần chính: <b>tim</b> (máy bơm), <b>mạch máu</b> (hệ thống ống dẫn) và <b>máu</b> (dịch vận chuyển).",
      "Mạch máu chia thành ba loại: động mạch dẫn máu <b>rời tim</b>, tĩnh mạch đưa máu <b>về tim</b>, mao mạch là nơi diễn ra trao đổi chất với mô.",
      "Có hai vòng tuần hoàn mắc nối tiếp: <b>vòng phổi</b> (tim phải → phổi → tim trái) và <b>vòng hệ thống</b> (tim trái → cơ thể → tim phải).",
    ],
    how: "Tim co bóp tạo áp lực đẩy máu vào động mạch. Máu đi qua mạng mao mạch ở các cơ quan để trao đổi oxy và dưỡng chất, rồi theo tĩnh mạch trở về tim. Hai nửa tim bơm nối tiếp nhau nên cùng một lượng máu đi qua cả hai vòng trong mỗi nhịp.",
    example: "Hãy hình dung một thành phố: tim là trạm bơm nước trung tâm, động mạch là đường ống cấp nước sạch, mao mạch là vòi nước tại từng nhà, tĩnh mạch là cống thu nước đã dùng. Một vòng khép kín, bơm chạy 24/7 — khoảng 100.000 nhịp mỗi ngày.",
    keywords: ["tuần hoàn khép kín", "vòng phổi (tiểu tuần hoàn)", "vòng hệ thống (đại tuần hoàn)", "tim – mạch máu – máu"],
    illustration: "overview",
    related: ["tim", "mau", "phoi", "he-thong"],
    quickCheck: [
      { q: "Ba thành phần chính của hệ tuần hoàn là gì?", a: "Tim (máy bơm), mạch máu (ống dẫn) và máu (dịch vận chuyển)." },
      { q: "Động mạch và tĩnh mạch khác nhau ở điểm cốt lõi nào?", a: "Hướng dòng máu: động mạch dẫn máu rời tim, tĩnh mạch đưa máu về tim — không phải ở màu máu hay hàm lượng oxy." },
      { q: "Vì sao gọi hệ tuần hoàn của người là 'khép kín' và 'kép'?", a: "Khép kín vì máu luôn chảy trong lòng mạch; kép vì có hai vòng tuần hoàn (phổi và hệ thống) mắc nối tiếp qua tim." },
    ],
  },
  {
    id: "mau",
    chapter: "c1",
    order: 2,
    name: "Máu",
    short: "Máu là mô liên kết lỏng gồm huyết tương và các tế bào: hồng cầu chở oxy, bạch cầu bảo vệ, tiểu cầu cầm máu.",
    color: "#a92832",
    position: "Chảy trong toàn bộ lòng mạch; tổng thể tích ở người trưởng thành khoảng 4–6 lít (khoảng 7–8% khối lượng cơ thể).",
    functions: [
      "Vận chuyển: oxy, CO₂, dưỡng chất, hormone, chất thải và nhiệt.",
      "Bảo vệ: bạch cầu chống tác nhân gây bệnh, kháng thể vô hiệu hóa chúng.",
      "Đông máu: tiểu cầu và yếu tố đông máu bịt kín vết thương.",
      "Giữ cân bằng pH và lượng nước của cơ thể nhờ các protein huyết tương.",
    ],
    structure: [
      "<b>Huyết tương</b> (~55% thể tích): dịch màu vàng nhạt, 90% là nước, còn lại là protein (albumin, globulin, fibrinogen), muối khoáng, dưỡng chất.",
      "<b>Hồng cầu</b> (~45%): tế bào hình đĩa lõm hai mặt, không nhân ở người trưởng thành, chứa <span class='term' title='Hemoglobin: protein chứa sắt, gắn và nhả oxy, tạo màu đỏ cho máu'>hemoglobin</span> để gắn oxy. Đời sống khoảng 120 ngày.",
      "<b>Bạch cầu</b> (<1%): nhiều loại (bạch cầu trung tính, lympho, mono…), là lực lượng miễn dịch.",
      "<b>Tiểu cầu</b> (<1%): mảnh tế bào vỡ ra từ tế bào khổng lồ trong tủy xương, khởi động quá trình đông máu.",
      "Tất cả tế bào máu đều sinh ra từ <b>tủy xương đỏ</b>.",
    ],
    how: "Hồng cầu nhận oxy ở phổi (hemoglobin gắn O₂ thành oxyhemoglobin, máu đỏ tươi) và nhả oxy ở mô (máu đỏ thẫm). Khi mạch máu tổn thương, tiểu cầu bám vào vết rách, kết dính và kích hoạt chuỗi đông máu tạo lưới fibrin giữ các tế bào lại thành cục máu đông.",
    example: "Ly máu để lắng (hoặc quay ly tâm trong xét nghiệm) tách thành ba tầng nhìn thấy rõ: trên cùng là huyết tương vàng nhạt, giữa là lớp mỏng trắng của bạch cầu và tiểu cầu, dưới cùng là khối hồng cầu đỏ chiếm gần nửa ly — đúng tỉ lệ 55/1/44.",
    keywords: ["huyết tương", "hồng cầu", "hemoglobin", "bạch cầu", "tiểu cầu", "tủy xương đỏ", "hematocrit"],
    illustration: "blood",
    related: ["tong-quan", "mao-mach", "phoi"],
    quickCheck: [
      { q: "Thành phần nào của máu đảm nhiệm việc chở oxy?", a: "Hồng cầu, nhờ phân tử hemoglobin chứa sắt gắn được oxy." },
      { q: "Vì sao máu động mạch phổi lại nghèo oxy dù nằm trong động mạch?", a: "Vì động mạch được định nghĩa theo hướng dòng chảy (rời tim), không theo hàm lượng oxy. Động mạch phổi chở máu nghèo oxy từ tim phải lên phổi." },
      { q: "Tế bào máu được sinh ra ở đâu?", a: "Tủy xương đỏ (ở xương xốp như xương chậu, xương ức, đầu xương dài)." },
    ],
  },
  {
    id: "tim",
    chapter: "c2",
    order: 3,
    name: "Tim",
    short: "Tim là máy bơm cơ rỗng bốn buồng: hai tâm nhĩ nhận máu, hai tâm thất bơm máu đi, ngăn cách bởi vách và van một chiều.",
    color: "#c8323c",
    position: "Trong trung thất (khoang giữa hai phổi), sau xương ức, hơi lệch sang trái; đỉnh tim hướng xuống trái, cỡ khoảng nắm tay của chính người đó.",
    functions: [
      "Bơm máu vào vòng phổi (tâm thất phải) và vòng hệ thống (tâm thất trái).",
      "Duy trì dòng máu một chiều nhờ hệ thống van đóng mở theo chênh lệch áp suất.",
      "Tạo áp lực đủ lớn để máu đến được mọi cơ quan; tâm thất trái tạo áp lực cao nhất.",
    ],
    structure: [
      "<b>Bốn buồng</b>: tâm nhĩ phải, tâm nhĩ trái (thành mỏng, nhận máu) và tâm thất phải, tâm thất trái (thành dày, bơm máu). Hai nửa phải–trái ngăn cách bởi vách liên nhĩ và vách liên thất.",
      "<b>Bốn van</b>: van ba lá (nhĩ phải → thất phải), van hai lá hay van mũ mitral (nhĩ trái → thất trái), van động mạch phổi (thất phải → động mạch phổi), van động mạch chủ (thất trái → động mạch chủ).",
      "<b>Ba lớp thành tim</b>: nội tâm mạc (lót trong), cơ tim (lớp giữa, dày nhất), ngoại tâm mạc (bao ngoài). Túi màng ngoài tim bọc quanh giữ tim cố định và giảm ma sát.",
      "Thành tâm thất trái dày gấp khoảng 3 lần thất phải vì phải bơm máu đi toàn thân.",
    ],
    how: "Chu kỳ tim gồm thì tâm trương (tim giãn, máu từ tĩnh mạch đổ vào nhĩ rồi xuống thất) và thì tâm thu (nhĩ co nhẹ đẩy nốt máu xuống, thất co mạnh đẩy máu vào động mạch). Van nhĩ–thất đóng khi thất co tạo tiếng tim thứ nhất (T1); van động mạch đóng khi thất giãn tạo tiếng thứ hai (T2) — chính là tiếng 'thùm–chịch' nghe được.",
    example: "Nghe tim bằng ống nghe thấy 'thùm–chịch': 'thùm' là lúc hai van nhĩ–thất đóng lại khi thất bắt đầu co; 'chịch' là lúc van động mạch chủ và động mạch phổi đóng khi thất giãn ra. Một nhịp ≈ 0,8 giây ở người nghỉ ngơi, tương đương ~75 nhịp/phút.",
    keywords: ["tâm nhĩ", "tâm thất", "van ba lá", "van hai lá", "van động mạch chủ", "van động mạch phổi", "tâm thu", "tâm trương", "cơ tim"],
    illustration: "heart",
    related: ["he-dan-truyen", "dong-mach", "tinh-mach", "phoi"],
    quickCheck: [
      { q: "Buồng tim nào có thành cơ dày nhất? Vì sao?", a: "Tâm thất trái — vì phải tạo áp lực lớn bơm máu qua vòng hệ thống đi toàn cơ thể, xa hơn nhiều so với vòng phổi." },
      { q: "Van hai lá nằm giữa hai buồng nào?", a: "Giữa tâm nhĩ trái và tâm thất trái." },
      { q: "Tiếng tim T1 sinh ra do đâu?", a: "Do van ba lá và van hai lá (van nhĩ–thất) đóng lại khi tâm thất bắt đầu co." },
    ],
  },
  {
    id: "he-dan-truyen",
    chapter: "c2",
    order: 4,
    name: "Hệ dẫn truyền tim",
    short: "Mạng lưới tế bào cơ tim đặc biệt tự phát xung điện: nút xoang nhĩ khởi nhịp, tín hiệu lan qua nút nhĩ thất, bó His và sợi Purkinje.",
    color: "#d98e04",
    position: "Nằm ngay trong thành tim: nút xoang nhĩ ở thành nhĩ phải gần nơi tĩnh mạch chủ trên đổ vào; nút nhĩ thất ở vách liên nhĩ thấp; bó His chạy trong vách liên thất rồi tỏa sợi Purkinje khắp thành tâm thất.",
    functions: [
      "Tự phát nhịp đều đặn (tính tự động) — tim đập không cần lệnh từ não.",
      "Dẫn truyền xung theo trình tự để nhĩ co trước, thất co sau, phối hợp nhịp nhàng.",
      "Điều chỉnh tần số tim theo nhu cầu cơ thể (nhanh khi vận động, chậm khi nghỉ).",
    ],
    structure: [
      "<b>Nút xoang nhĩ (SA)</b>: 'nhạc trưởng' phát nhịp chính, tự phóng xung ~60–100 lần/phút.",
      "<b>Nút nhĩ thất (AV)</b>: trạm trung chuyển, làm chậm tín hiệu ~0,1 giây để nhĩ kịp đổ máu xuống thất.",
      "<b>Bó His</b>: 'dây cáp' duy nhất dẫn xung từ nhĩ xuống thất qua vách liên thất.",
      "<b>Hai nhánh bó His (trái, phải) và mạng sợi Purkinje</b>: phân phối xung cực nhanh khắp cơ thất, khiến hai thất co gần như đồng thời từ đỉnh lên đáy.",
    ],
    how: "Xung từ nút SA lan khắp hai nhĩ làm nhĩ co, đồng thời tới nút AV. Sau khoảng trễ ngắn, xung chạy xuống bó His → nhánh trái/phải → sợi Purkinje, kích hoạt hai thất co bóp đẩy máu vào động mạch. Hệ thần kinh tự chủ chỉ 'tăng/giảm ga': giao cảm làm tim nhanh hơn, phó giao cảm (dây X) làm chậm lại; nút SA vẫn tự phát nhịp ngay cả khi tách khỏi cơ thể (nếu được nuôi dưỡng).",
    example: "Điện tâm đồ (ECG) chính là bản ghi điện của hệ dẫn truyền: sóng P = nhĩ khử cực (nhĩ co), phức bộ QRS = thất khử cực (thất co), sóng T = thất tái cực (thất 'sạc lại'). Bác sĩ đọc ECG để biết nhịp có xuất phát đúng từ nút xoang hay không.",
    keywords: ["nút xoang nhĩ (SA)", "nút nhĩ thất (AV)", "bó His", "sợi Purkinje", "tính tự động", "ECG", "sóng P – QRS – sóng T"],
    illustration: "conduction",
    related: ["tim", "tong-quan"],
    quickCheck: [
      { q: "Cấu trúc nào khởi phát nhịp tim bình thường?", a: "Nút xoang nhĩ (nút SA) ở thành tâm nhĩ phải." },
      { q: "Vì sao nút nhĩ thất cần làm chậm tín hiệu một chút?", a: "Để tâm nhĩ kịp co xong, dồn trọn máu xuống tâm thất trước khi thất co." },
      { q: "Sóng P trên điện tâm đồ tương ứng với sự kiện nào?", a: "Khử cực tâm nhĩ — làn sóng điện lan qua hai nhĩ, kéo theo nhĩ co." },
    ],
  },
  {
    id: "dong-mach",
    chapter: "c3",
    order: 5,
    name: "Động mạch",
    short: "Ống dẫn máu rời tim với thành dày, đàn hồi và cơ trơn khỏe để chịu áp lực cao của mỗi nhịp bơm.",
    color: "#c8323c",
    position: "Từ tim tỏa đi khắp cơ thể: động mạch chủ là thân chính, tách ra các nhánh như động mạch cảnh (lên não), động mạch vành (nuôi tim), động mạch dưới đòn và cánh tay (tay), động mạch chậu và đùi (chân). Thường nằm sâu, được cơ và xương che chở.",
    functions: [
      "Dẫn máu từ tim đến các cơ quan với tốc độ và áp lực cao.",
      "Đàn hồi giãn ra khi tâm thu rồi co lại khi tâm trương, biến dòng phun ngắt quãng thành dòng chảy liên tục.",
      "Điều phối lượng máu đến từng vùng nhờ cơ trơn co/giãn thay đổi khẩu kính nhánh nhỏ.",
    ],
    structure: [
      "Thành động mạch có <b>ba lớp áo</b>: áo trong (nội mô trơn láng), áo giữa (dày nhất — cơ trơn và sợi đàn hồi), áo ngoài (mô liên kết neo mạch vào xung quanh).",
      "<b>Động mạch đàn hồi</b> (chủ, phổi): nhiều sợi đàn hồi, chịu và làm dịu áp lực xung.",
      "<b>Động mạch cơ</b> (đùi, quay…): nhiều cơ trơn, phân phối máu theo vùng.",
      "<b>Tiểu động mạch</b>: nhánh nhỏ nhất, là 'van vặn' quyết định lượng máu vào mao mạch và tạo phần lớn sức cản ngoại vi.",
      "Lòng mạch hẹp hơn tĩnh mạch cùng cỡ; không có van (trừ gốc các động mạch lớn rời tim).",
    ],
    how: "Mỗi lần thất trái co, một khối máu bị ép vào động mạch chủ làm thành mạch giãn; khi tim nghỉ, thành mạch đàn hồi co lại đẩy máu đi tiếp — nhờ vậy máu chảy đều ngay cả giữa hai nhịp. Tiểu động mạch co lại thì huyết áp tăng và mô phía sau nhận ít máu hơn; giãn ra thì ngược lại.",
    example: "Bắt mạch ở cổ tay (động mạch quay) hay cổ (động mạch cảnh) chính là cảm nhận làn sóng giãn mạch do mỗi nhịp thất co lan tới. Chỉ động mạch mới có mạch đập rõ như vậy — tĩnh mạch thì không, vì áp lực đã tiêu hao gần hết qua mao mạch.",
    keywords: ["động mạch chủ", "ba lớp áo", "áo giữa", "động mạch đàn hồi", "tiểu động mạch", "mạch đập", "huyết áp"],
    illustration: "artery",
    related: ["tim", "tinh-mach", "mao-mach", "he-thong"],
    quickCheck: [
      { q: "Lớp áo nào của động mạch dày nhất và vì sao?", a: "Áo giữa — chứa nhiều cơ trơn và sợi đàn hồi để chịu áp lực cao và điều chỉnh khẩu kính." },
      { q: "Động mạch nào nuôi chính quả tim?", a: "Động mạch vành (trái và phải), tách ra ngay gốc động mạch chủ." },
      { q: "Vì sao bắt được mạch đập ở động mạch quay cổ tay?", a: "Vì sóng áp lực do tâm thất trái co tống máu lan dọc thành động mạch đàn hồi tới tận cổ tay." },
    ],
  },
  {
    id: "tinh-mach",
    chapter: "c3",
    order: 6,
    name: "Tĩnh mạch",
    short: "Ống dẫn máu về tim: thành mỏng, lòng rộng, áp lực thấp và có van một chiều chống chảy ngược.",
    color: "#2b5fc7",
    position: "Khắp cơ thể, gồm hai mạng: tĩnh mạch nông (dưới da, thấy được ở mu bàn tay, khuỷu tay) và tĩnh mạch sâu (đi kèm động mạch). Các tĩnh mạch lớn nhất là tĩnh mạch chủ trên và chủ dưới đổ vào tâm nhĩ phải.",
    functions: [
      "Thu hồi máu từ mao mạch và đưa về tâm nhĩ phải (hoặc nhĩ trái với tĩnh mạch phổi).",
      "Làm 'kho chứa máu': chứa khoảng 60–70% tổng lượng máu cơ thể ở trạng thái nghỉ.",
      "Van tĩnh mạch cùng bơm cơ giúp đẩy máu ngược trọng lực từ chân về tim.",
    ],
    structure: [
      "Cũng có ba lớp áo như động mạch nhưng <b>mỏng hơn nhiều</b>, ít cơ trơn và đàn hồi; lòng rộng hơn nên cùng cỡ ngoài thì chứa được nhiều máu hơn.",
      "<b>Van tĩnh mạch</b>: các túi hình tổ chim én xếp thành cặp, chỉ mở về phía tim — nhiều nhất ở chi dưới nơi máu phải chảy ngược lên.",
      "Tĩnh mạch lớn (chủ trên, chủ dưới, phổi) dẫn máu trực tiếp vào tim.",
    ],
    how: "Áp lực trong tĩnh mạch rất thấp nên máu cần 'trợ lực': khi cơ bắp co (đi lại, vận động), chúng ép vào tĩnh mạch sâu đẩy máu đi; van khóa lại phía sau ngăn máu tụt xuống — gọi là <b>bơm cơ–van</b>. Hít vào cũng hạ áp lực lồng ngực, hút máu về tim (bơm hô hấp).",
    example: "Ngồi hoặc đứng bất động lâu trên chuyến bay dài, máu ứ ở chân gây phù và nặng chân — vì bơm cơ không hoạt động. Đi lại vài bước là hết. Suy van tĩnh mạch lâu ngày làm máu ứ, tĩnh mạch nông giãn ngoằn ngoèo thành chứng giãn tĩnh mạch chân.",
    keywords: ["tĩnh mạch chủ trên", "tĩnh mạch chủ dưới", "van tĩnh mạch", "bơm cơ", "tĩnh mạch nông – sâu", "kho chứa máu"],
    illustration: "vein",
    related: ["dong-mach", "mao-mach", "tim"],
    quickCheck: [
      { q: "Vì sao tĩnh mạch cần van còn động mạch thì không?", a: "Áp lực tĩnh mạch thấp, máu dễ chảy ngược (nhất là ở chân); van giữ dòng một chiều về tim. Động mạch có áp lực cao từ tim nên dòng luôn tiến." },
      { q: "Bơm cơ giúp máu tĩnh mạch về tim như thế nào?", a: "Cơ co ép vào tĩnh mạch đẩy máu đi, van phía sau đóng lại ngăn máu tụt ngược — mỗi bước đi là một lần 'bơm'." },
      { q: "Hai tĩnh mạch lớn nhất đổ máu vào buồng tim nào?", a: "Tĩnh mạch chủ trên và chủ dưới đổ vào tâm nhĩ phải." },
    ],
  },
  {
    id: "mao-mach",
    chapter: "c3",
    order: 7,
    name: "Mao mạch",
    short: "Mạch máu nhỏ nhất, thành chỉ một lớp tế bào — nơi duy nhất diễn ra trao đổi oxy, dưỡng chất và chất thải giữa máu và mô.",
    color: "#8e44ad",
    position: "Dày đặc trong mọi mô: cơ, não, phổi, ruột, da… Mạng mao mạch quanh phế nang phổi và quanh tế bào toàn thân là hai 'chợ trao đổi' lớn nhất. Ước tính tổng chiều dài mao mạch cơ thể lên tới hàng chục nghìn km.",
    functions: [
      "Trao đổi khí: nhả O₂ cho tế bào, nhận CO₂ (ở mô); nhận O₂, nhả CO₂ (ở phổi).",
      "Trao đổi dưỡng chất (glucose, acid amin…) và chất thải với dịch mô.",
      "Điều hòa lượng dịch ra–vào mô nhờ áp lực máu và áp lực thẩm thấu.",
    ],
    structure: [
      "Thành mao mạch chỉ gồm <b>một lớp tế bào nội mô</b> mỏng (~0,5–1 µm) nằm trên màng đáy — không có áo cơ, không áo ngoài.",
      "Đường kính ~5–10 µm, vừa đủ hồng cầu (7–8 µm) lách qua từng chiếc một, xếp hàng đơn.",
      "Nối tiểu động mạch với tiểu tĩnh mạch; nhiều mô có <b>cơ thắt tiền mao mạch</b> đóng/mở từng nhánh như cửa van phân phối.",
      "Ba kiểu thành: liên tục (cơ, não — kín nhất), có cửa sổ (thận, ruột — lọc/hấp thu nhanh), dạng xoang (gan, tủy xương — khe rộng cho tế bào đi qua).",
    ],
    how: "Ở đầu gần tiểu động mạch, áp lực máu cao đẩy nước và chất hòa tan lọt qua thành vào mô; ở đầu gần tiểu tĩnh mạch, áp lực thẩm thấu của protein huyết tương kéo phần lớn dịch trở lại. O₂ và CO₂ khuếch tán qua thành theo chênh lệch nồng độ. Dòng chảy chậm (≈0,3–1 mm/s) cho đủ thời gian trao đổi.",
    example: "Khi bạn tập tạ, cơ cần thêm oxy: cơ thắt tiền mao mạch giãn ra, mở thêm hàng loạt mao mạch vốn 'đóng cửa' lúc nghỉ — diện tích trao đổi tăng nhiều lần. Đó cũng là lý do da đỏ bừng khi nóng: mao mạch da giãn để tỏa nhiệt.",
    keywords: ["nội mô một lớp", "khuếch tán", "dịch mô", "cơ thắt tiền mao mạch", "giường mao mạch", "trao đổi chất"],
    illustration: "capillary",
    related: ["dong-mach", "tinh-mach", "mau", "phoi"],
    quickCheck: [
      { q: "Đặc điểm thành mao mạch nào khiến nó trao đổi chất hiệu quả?", a: "Thành chỉ một lớp tế bào nội mô cực mỏng — khoảng cách khuếch tán ngắn nhất có thể." },
      { q: "Vì sao hồng cầu phải đi 'hàng một' qua mao mạch?", a: "Lòng mao mạch (~5–10 µm) chỉ ngang hoặc nhỏ hơn hồng cầu, buộc chúng biến dạng lách qua từng chiếc — tiếp xúc sát thành để trao đổi khí tối đa." },
      { q: "Mao mạch nối hai loại mạch nào?", a: "Nối tiểu động mạch (đầu vào) với tiểu tĩnh mạch (đầu ra)." },
    ],
  },
  {
    id: "phoi",
    chapter: "c4",
    order: 8,
    name: "Phổi và tuần hoàn phổi",
    short: "Vòng tuần hoàn phổi (tiểu tuần hoàn) đưa máu nghèo oxy từ tim phải lên phổi nhận oxy rồi trả về tim trái.",
    color: "#1b7fbf",
    position: "Hai phổi nằm trong lồng ngực hai bên tim. Động mạch phổi tách từ tâm thất phải, chia nhánh vào hai phổi; bốn tĩnh mạch phổi từ phổi đổ về tâm nhĩ trái.",
    functions: [
      "Nạp oxy và thải CO₂ cho toàn bộ dòng máu trước khi máu đi nuôi cơ thể.",
      "Lọc các cục máu đông nhỏ và bong bóng khí khỏi dòng máu tĩnh mạch.",
      "Duy trì áp lực thấp (~25/8 mmHg) để dịch không tràn vào phế nang.",
    ],
    structure: [
      "Đường đi: <b>tâm thất phải → van động mạch phổi → thân động mạch phổi → động mạch phổi phải/trái → mao mạch quanh phế nang → tĩnh mạch phổi (4 chiếc) → tâm nhĩ trái</b>.",
      "<b>Phế nang</b>: ~300–500 triệu túi khí nhỏ, mỗi túi được mạng mao mạch đan quanh như lưới bọc quả nho.",
      "<b>Hàng rào phế nang–mao mạch</b>: thành phế nang + thành mao mạch ép sát, tổng dày chưa tới 1 µm — khí khuếch tán qua gần như tức thì.",
      "Điểm đặc biệt cần nhớ: <b>động mạch phổi chở máu nghèo oxy (màu xanh trên sơ đồ), tĩnh mạch phổi chở máu giàu oxy (màu đỏ)</b> — ngược với quy ước thường gặp.",
    ],
    how: "Máu nghèo oxy từ toàn thân về nhĩ phải, xuống thất phải, được bơm lên phổi. Tại mao mạch phế nang, CO₂ khuếch tán từ máu vào khí phế nang để thở ra, O₂ từ khí hít vào khuếch tán vào máu gắn hemoglobin. Máu đỏ tươi theo tĩnh mạch phổi về nhĩ trái — sẵn sàng cho vòng hệ thống. Hai vòng mắc nối tiếp: mọi giọt máu đều phải ghé phổi trước khi đi nuôi cơ thể.",
    example: "Khi hít vào một hơi sâu, hàng trăm triệu phế nang căng lên như chùm nho, mỗi 'quả nho' đổi màu máu chạy quanh nó từ đỏ thẫm sang đỏ tươi. Toàn bộ lượng máu cơ thể (~5 lít) đi qua 'trạm nạp khí' này mỗi phút.",
    keywords: ["tiểu tuần hoàn", "động mạch phổi", "tĩnh mạch phổi", "phế nang", "hàng rào phế nang–mao mạch", "trao đổi khí"],
    illustration: "pulmonary",
    related: ["tim", "mao-mach", "mau", "he-thong"],
    quickCheck: [
      { q: "Kể đúng thứ tự đường đi của vòng phổi.", a: "Tâm thất phải → động mạch phổi → mao mạch phổi (quanh phế nang) → tĩnh mạch phổi → tâm nhĩ trái." },
      { q: "Vì sao động mạch phổi được vẽ màu xanh trên sơ đồ?", a: "Vì nó chở máu nghèo oxy — màu trên sơ đồ biểu thị hàm lượng oxy, còn tên 'động mạch' chỉ hướng chảy rời tim." },
      { q: "Trao đổi khí ở phổi diễn ra qua cấu trúc nào?", a: "Hàng rào phế nang–mao mạch: thành phế nang và thành mao mạch ép sát nhau, dày dưới 1 µm." },
    ],
  },
  {
    id: "he-thong",
    chapter: "c4",
    order: 9,
    name: "Tuần hoàn hệ thống",
    short: "Vòng đại tuần hoàn: tâm thất trái bơm máu giàu oxy qua động mạch chủ đi nuôi toàn thân, máu nghèo oxy theo tĩnh mạch chủ về tim phải.",
    color: "#8e44ad",
    position: "Khắp cơ thể: động mạch chủ vòng từ tim lên cổ, xuống ngực–bụng, chia nhánh tới não, tay, tạng và chân; hệ tĩnh mạch chủ thu máu về từ nửa trên và nửa dưới cơ thể.",
    functions: [
      "Cung cấp oxy và dưỡng chất cho mọi cơ quan; thu hồi CO₂ và chất thải.",
      "Phân phối lại lưu lượng theo nhu cầu: cơ khi vận động, ruột sau bữa ăn, da khi nóng.",
      "Đưa máu từ ruột qua <b>tĩnh mạch cửa gan</b> để gan xử lý dưỡng chất và giải độc trước khi về tim.",
    ],
    structure: [
      "Đường đi tổng quát: <b>tâm thất trái → van động mạch chủ → động mạch chủ → động mạch nhỏ dần → mao mạch cơ quan → tĩnh mạch nhỏ → tĩnh mạch chủ trên/dưới → tâm nhĩ phải</b>.",
      "Các nhánh lớn của động mạch chủ: động mạch vành (nuôi tim), động mạch cảnh (não), động mạch dưới đòn → nách → cánh tay (tay), các nhánh tạng (thận, mạc treo ruột…), động mạch chậu → đùi (chân).",
      "<b>Hệ cửa gan</b> là ngoại lệ đặc biệt: máu từ ruột, lách, tụy không về tim ngay mà qua gan trước (mao mạch lần 2), rồi theo tĩnh mạch gan vào tĩnh mạch chủ dưới.",
      "Áp lực vòng này cao (~120/80 mmHg ở động mạch chủ) — lý do thất trái dày cơ nhất.",
    ],
    how: "Mỗi nhịp thất trái co tống ~70 ml máu vào động mạch chủ. Tùy nhu cầu, tiểu động mạch từng vùng co/giãn để 'chia phần' lưu lượng: khi chạy, cơ nhận phần lớn; sau bữa ăn, hệ tiêu hóa được ưu tiên. Máu sau khi trao đổi ở mao mạch theo tĩnh mạch nhỏ nhập dần vào tĩnh mạch lớn, cuối cùng đổ về nhĩ phải, khép kín vòng lặp về lại vòng phổi.",
    example: "Vết đứt ở tay chảy máu đỏ tươi phụt theo nhịp là máu động mạch (áp lực cao từ thất trái); máu rỉ đều đỏ thẫm là máu tĩnh mạch. Ấn chặt gần vết thương về phía tim với máu tĩnh mạch, phía xa tim với máu động mạch — nguyên tắc sơ cứu dựa trên hướng dòng chảy của vòng đại tuần hoàn. (Kiến thức nền, không thay thế hướng dẫn sơ cứu chuyên môn.)",
    keywords: ["đại tuần hoàn", "động mạch chủ", "tĩnh mạch chủ", "động mạch cảnh", "động mạch vành", "tĩnh mạch cửa gan", "huyết áp 120/80"],
    illustration: "systemic",
    related: ["dong-mach", "tinh-mach", "tim", "phoi"],
    quickCheck: [
      { q: "Vòng đại tuần hoàn bắt đầu và kết thúc ở buồng tim nào?", a: "Bắt đầu ở tâm thất trái, kết thúc ở tâm nhĩ phải." },
      { q: "Máu từ ruột về tim phải đi qua cơ quan nào trước? Qua mạch nào?", a: "Qua gan, bằng tĩnh mạch cửa gan — để gan xử lý dưỡng chất và giải độc trước." },
      { q: "Động mạch nào cấp máu cho não?", a: "Động mạch cảnh (cùng với hệ động mạch đốt sống thân nền)." },
    ],
  },
];

/* Chú thích ngắn dùng cho tooltip trên bản đồ.
   Mỗi id khớp với một nhóm <g id="struct-..."> trong SVG. */
const MAP_STRUCTURES = [
  { id: "tim", color: "#c8323c", name: "Tim", position: "Giữa lồng ngực, sau xương ức, hơi lệch trái.", func: "Máy bơm bốn buồng đẩy máu vào hai vòng tuần hoàn.", lesson: "tim" },
  { id: "phoi", color: "#1b7fbf", name: "Phổi", position: "Hai bên lồng ngực, ôm lấy tim.", func: "Nơi máu nhận oxy và thải CO₂ qua hàng rào phế nang–mao mạch.", lesson: "phoi" },
  { id: "dong-mach", color: "#c8323c", name: "Động mạch (hệ thống)", position: "Từ tim tỏa lên não, xuống tạng và ra tứ chi.", func: "Dẫn máu giàu oxy rời tim trái với áp lực cao.", lesson: "dong-mach" },
  { id: "tinh-mach", color: "#2b5fc7", name: "Tĩnh mạch (hệ thống)", position: "Song hành động mạch, thu máu từ các vùng cơ thể.", func: "Đưa máu nghèo oxy về tâm nhĩ phải qua tĩnh mạch chủ.", lesson: "tinh-mach" },
  { id: "mao-mach", color: "#8e44ad", name: "Mao mạch", position: "Đan dày trong não, tay, tạng và chân.", func: "Thành một lớp tế bào — nơi trao đổi oxy, dưỡng chất với mô.", lesson: "mao-mach" },
  { id: "tuan-hoan-phoi", color: "#1b7fbf", name: "Vòng phổi (tiểu tuần hoàn)", position: "Nối tim phải ↔ phổi ↔ tim trái.", func: "Đưa máu nghèo oxy lên phổi nạp khí rồi trả về tim trái.", lesson: "phoi" },
  { id: "tuan-hoan-he-thong", color: "#8e44ad", name: "Vòng hệ thống (đại tuần hoàn)", position: "Nối tim trái ↔ toàn thân ↔ tim phải.", func: "Phân phối máu giàu oxy nuôi cơ thể, thu máu nghèo oxy về tim.", lesson: "he-thong" },
  { id: "he-dan-truyen", color: "#d98e04", name: "Hệ dẫn truyền tim", position: "Trong thành tim: nút SA, nút AV, bó His, Purkinje.", func: "Tự phát và dẫn xung điện để tim co bóp đúng trình tự.", lesson: "he-dan-truyen" },
];

/* Tiện ích tra cứu dùng chung cho các trang */
const LessonData = {
  all: LESSONS,
  byId(id) { return LESSONS.find((l) => l.id === id) || null; },
  chapterOf(lesson) { return CHAPTERS.find((c) => c.id === lesson.chapter) || null; },
  ordered() { return [...LESSONS].sort((a, b) => a.order - b.order); },
  neighbors(id) {
    const list = this.ordered();
    const i = list.findIndex((l) => l.id === id);
    return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null };
  },
};