/* ============================================================
 * AnatomAR — DỮ LIỆU BÀI HỌC HỆ TUẦN HOÀN
 * ------------------------------------------------------------
 * Cách bổ sung bài học: thêm một đối tượng vào mảng LESSONS
 * theo đúng cấu trúc bên dưới, rồi gắn id vào một chương trong
 * CHAPTERS. Giao diện sẽ tự hiển thị, không cần sửa code khác.
 * Nội dung ở mức nhập môn cho sinh viên y năm đầu, không phải
 * lời khuyên chẩn đoán hay điều trị.
 * ============================================================ */

window.DATA_LESSONS = {
  /* Thứ tự học: tổng quan -> tim -> mạch máu & máu -> đường đi của máu -> ôn tập */
  chapters: [
    {
      id: "c1",
      title: "Chương 1 · Tổng quan hệ tuần hoàn",
      goal: "Hiểu hệ tuần hoàn gồm những gì và vì sao máu đi thành hai vòng.",
      lessons: ["tong-quan"],
    },
    {
      id: "c2",
      title: "Chương 2 · Trái tim và nhịp đập",
      goal: "Nhận biết 4 buồng tim, các van và hệ thống tạo nhịp của tim.",
      lessons: ["tim", "he-dan-truyen"],
    },
    {
      id: "c3",
      title: "Chương 3 · Mạch máu và máu",
      goal: "Phân biệt động mạch, tĩnh mạch, mao mạch và các thành phần của máu.",
      lessons: ["dong-mach", "tinh-mach", "mao-mach", "mau"],
    },
    {
      id: "c4",
      title: "Chương 4 · Đường đi của máu",
      goal: "Mô tả được vòng tuần hoàn phổi và vòng tuần hoàn hệ thống.",
      lessons: ["tuan-hoan-phoi", "tuan-hoan-he-thong"],
    },
    {
      id: "c5",
      title: "Chương 5 · Hệ cơ toàn thân",
      goal: "Nhận biết toàn bộ các nhóm cơ chính từ đầu–cổ, thân mình đến chi trên và chi dưới.",
      lessons: ["co-tong-quan", "co-dau-co-than", "co-chi-tren", "co-chi-duoi"],
    },
    {
      id: "c6",
      title: "Chương 6 · Hệ xương và khớp",
      goal: "Nắm vững 206 xương trên cơ thể người theo bộ xương trục và bộ xương treo.",
      lessons: ["xuong-tong-quan", "xuong-dau-cot-song", "xuong-chi-tren", "xuong-chi-duoi"],
    },
    {
      id: "c7",
      title: "Chương 7 · Hệ hô hấp",
      goal: "Hiểu cấu trúc đường dẫn khí, hai lá phổi, phế nang và cơ chế thông khí.",
      lessons: ["ho-hap-duong-dan", "ho-hap-phoi-co"],
    },
    {
      id: "c8",
      title: "Chương 8 · Hệ tiêu hóa",
      goal: "Theo dõi hành trình tiêu hóa qua miệng, thực quản, dạ dày, ruột và các tuyến gan–tụy.",
      lessons: ["tieu-hoa-ong", "tieu-hoa-ruot", "tieu-hoa-tuyen"],
    },
    {
      id: "c9",
      title: "Chương 9 · Hệ thần kinh và Tiết niệu",
      goal: "Nhận biết não bộ, tủy sống, đơn vị lọc nephron của thận và đường bài xuất.",
      lessons: ["than-kinh-trung-uong", "tiet-nieu-than"],
    },
    {
      id: "c10",
      title: "Chương 10 · Ôn tập và tự kiểm tra",
      goal: "Làm bài tổng hợp để củng cố toàn bộ kiến thức giải phẫu.",
      lessons: [],
      quizSetId: "on-tap",
    },
  ],

  lessons: [
    /* ---------------------------------------------------------- */
    {
      id: "tong-quan",
      chapterId: "c1",
      name: "Tổng quan hệ tuần hoàn",
      short: "Hệ thống vận chuyển của cơ thể: tim, mạch máu và máu cùng nhau đưa oxy và dưỡng chất tới từng tế bào.",
      icon: "overview",
      color: "#f43f5e",
      position:
        "Trải khắp cơ thể: tim nằm trong lồng ngực (trung thất, lệch nhẹ sang trái), mạch máu tỏa đi mọi cơ quan, máu chảy liên tục bên trong lòng mạch.",
      function:
        "Vận chuyển oxy, dưỡng chất, hormone đến tế bào; thu gom CO₂ và chất thải về phổi, thận, gan để thải bỏ; tham gia điều hòa thân nhiệt và bảo vệ cơ thể nhờ bạch cầu.",
      structure: [
        "Tim — chiếc bơm cơ rỗng, co bóp khoảng 100.000 lần mỗi ngày.",
        "Mạch máu — hệ ống kín gồm động mạch, mao mạch và tĩnh mạch, tổng chiều dài ước tính hàng chục nghìn km.",
        "Máu — khoảng 4,5–5,5 lít ở người trưởng thành, chiếm chừng 7–8% khối lượng cơ thể.",
      ],
      howItWorks:
        "Máu đi theo hai vòng nối tiếp qua tim. Vòng tuần hoàn phổi: tim phải → phổi (nhận oxy) → tim trái. Vòng tuần hoàn hệ thống: tim trái → các cơ quan (phát oxy) → tim phải. Hai vòng hoạt động đồng thời, mỗi nhịp tim đẩy máu vào cả hai vòng.",
      example:
        "Hãy hình dung hệ tuần hoàn như mạng lưới giao hàng: tim là tổng kho bơm hàng, động mạch là đường cao tốc đi giao, mao mạch là ngõ nhỏ tới từng nhà (tế bào), tĩnh mạch là đường thu hồi về kho.",
      keywords: ["hai vòng tuần hoàn", "hệ kín", "tim là bơm", "4,5–5,5 lít máu", "vận chuyển oxy"],
      related: ["tim", "tuan-hoan-phoi", "tuan-hoan-he-thong"],
      selfCheck: [
        {
          q: "Hệ tuần hoàn gồm ba thành phần chính nào?",
          a: ["Tim, mạch máu, máu", "Tim, phổi, máu", "Động mạch, tĩnh mạch, bạch huyết", "Tim, gan, thận"],
          c: 0,
          e: "Ba thành phần chính là tim (bơm), mạch máu (ống dẫn) và máu (dịch vận chuyển). Phổi, gan, thận là cơ quan mà hệ tuần hoàn phục vụ.",
        },
        {
          q: "Máu từ tim phải sẽ đi đâu trước tiên?",
          a: ["Đến phổi", "Đến não", "Đến gan", "Đến chân"],
          c: 0,
          e: "Tim phải bơm máu nghèo oxy vào vòng tuần hoàn phổi để nhận oxy trước khi về tim trái.",
        },
        {
          q: "Lượng máu ở người trưởng thành vào khoảng bao nhiêu?",
          a: ["4,5–5,5 lít", "1–2 lít", "10–12 lít", "20 lít"],
          c: 0,
          e: "Người trưởng thành có khoảng 4,5–5,5 lít máu, tương đương 7–8% khối lượng cơ thể.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "tim",
      chapterId: "c2",
      name: "Tim",
      short: "Chiếc bơm cơ bốn buồng, lớn chừng nắm tay, giữ cho máu chảy không ngừng theo một chiều duy nhất.",
      icon: "heart",
      color: "#ef4444",
      position:
        "Trong lồng ngực, giữa hai phổi (vùng trung thất), sau xương ức, đỉnh tim hướng xuống dưới và lệch sang trái. Khoảng 2/3 khối tim nằm bên trái đường giữa.",
      function:
        "Co bóp tạo lực đẩy máu: nửa phải bơm máu nghèo oxy lên phổi, nửa trái bơm máu giàu oxy đi toàn cơ thể. Các van bảo đảm máu chỉ chảy theo một chiều.",
      structure: [
        "4 buồng: tâm nhĩ phải, tâm thất phải (nửa phải, máu nghèo oxy); tâm nhĩ trái, tâm thất trái (nửa trái, máu giàu oxy).",
        "4 van: van ba lá (nhĩ phải → thất phải), van động mạch phổi (thất phải → động mạch phổi), van hai lá (nhĩ trái → thất trái), van động mạch chủ (thất trái → động mạch chủ).",
        "Thành tim có 3 lớp: nội tâm mạc (trong), cơ tim (giữa, dày nhất ở thất trái), ngoại tâm mạc (ngoài).",
        "Vách liên thất ngăn cách hai nửa tim, không cho máu giàu và nghèo oxy trộn nhau.",
      ],
      howItWorks:
        "Mỗi chu kỳ tim gồm thì tâm trương (tim giãn, máu đổ đầy các buồng) và thì tâm thu (tim co, đẩy máu ra động mạch). Nhịp nghỉ ở người lớn khoảng 60–100 lần/phút. Thất trái có thành cơ dày nhất vì phải tạo áp lực thắng sức cản của toàn bộ vòng tuần hoàn hệ thống.",
      example:
        "Nắm chặt nắm tay lại — đó gần đúng kích thước tim bạn. Khi nghe 'thùm–chặp' của tiếng tim, đó là tiếng đóng van: 'thùm' do van nhĩ–thất đóng, 'chặp' do van động mạch đóng.",
      keywords: ["4 buồng tim", "van một chiều", "thất trái dày nhất", "tâm thu – tâm trương", "60–100 lần/phút"],
      related: ["he-dan-truyen", "tuan-hoan-phoi", "tuan-hoan-he-thong", "dong-mach"],
      selfCheck: [
        {
          q: "Buồng tim nào có thành cơ dày nhất?",
          a: ["Tâm thất trái", "Tâm nhĩ trái", "Tâm thất phải", "Tâm nhĩ phải"],
          c: 0,
          e: "Thất trái bơm máu đi toàn cơ thể nên cần áp lực lớn nhất, vì vậy thành cơ dày nhất.",
        },
        {
          q: "Van nằm giữa tâm nhĩ trái và tâm thất trái là van nào?",
          a: ["Van hai lá", "Van ba lá", "Van động mạch chủ", "Van động mạch phổi"],
          c: 0,
          e: "Van hai lá (còn gọi van mitral) nằm giữa nhĩ trái và thất trái; van ba lá ở bên phải.",
        },
        {
          q: "Nửa tim phải chứa loại máu nào?",
          a: ["Máu nghèo oxy", "Máu giàu oxy", "Máu trộn lẫn", "Chỉ huyết tương"],
          c: 0,
          e: "Nửa phải nhận máu nghèo oxy từ cơ thể về và bơm lên phổi; nửa trái chứa máu giàu oxy.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "he-dan-truyen",
      chapterId: "c2",
      name: "Hệ dẫn truyền tim",
      short: "Mạng lưới 'dây điện' tự phát nhịp giúp tim co bóp đều đặn, đúng trình tự mà không cần não ra lệnh.",
      icon: "spark",
      color: "#f59e0b",
      position:
        "Nằm ngay trong thành tim: nút xoang nhĩ ở thành tâm nhĩ phải gần nơi đổ vào của tĩnh mạch chủ trên; nút nhĩ thất ở vách liên nhĩ thấp; bó His và các nhánh chạy dọc vách liên thất; sợi Purkinje tỏa trong thành tâm thất.",
      function:
        "Tự phát xung điện (tính tự động) và dẫn truyền xung theo trình tự: nhĩ co trước, thất co sau, để tim bơm máu hiệu quả. Nút xoang nhĩ là 'máy tạo nhịp' chính của tim.",
      structure: [
        "Nút xoang nhĩ (SA) — phát nhịp nhanh nhất, khoảng 60–100 xung/phút, quyết định nhịp tim.",
        "Nút nhĩ thất (AV) — trạm trung chuyển, làm chậm xung khoảng 0,1 giây để nhĩ kịp đẩy máu xuống thất.",
        "Bó His cùng nhánh phải và nhánh trái — đường dẫn xung xuống vách liên thất.",
        "Mạng sợi Purkinje — phân phối xung khắp cơ thất, giúp hai thất co gần như đồng thời từ dưới lên.",
      ],
      howItWorks:
        "Xung từ nút xoang nhĩ lan khắp hai nhĩ gây co nhĩ → tới nút nhĩ thất (bị 'giữ lại' một chút) → theo bó His, các nhánh và sợi Purkinje gây co thất. Vì nút xoang nhĩ tự phát nhịp nhanh nhất nên nó 'chỉ huy' toàn tim. Điện tâm đồ (ECG) ghi lại hoạt động điện này: sóng P (nhĩ khử cực), phức bộ QRS (thất khử cực), sóng T (thất tái cực).",
      example:
        "Ví như một dàn nhạc: nút xoang nhĩ là nhạc trưởng giữ nhịp, nút nhĩ thất là người đếm 'một nhịp nghỉ' cho nhóm violin (nhĩ) chơi xong, rồi cả dàn cello (thất) mới đồng loạt vào nhạc.",
      keywords: ["nút xoang nhĩ", "nút nhĩ thất", "bó His", "sợi Purkinje", "sóng P – QRS – T"],
      related: ["tim", "tong-quan"],
      selfCheck: [
        {
          q: "Cấu trúc nào là máy tạo nhịp tự nhiên của tim?",
          a: ["Nút xoang nhĩ (SA)", "Nút nhĩ thất (AV)", "Bó His", "Sợi Purkinje"],
          c: 0,
          e: "Nút xoang nhĩ tự phát xung nhanh nhất (60–100/phút) nên giữ vai trò chủ nhịp.",
        },
        {
          q: "Vì sao nút nhĩ thất dẫn truyền xung chậm lại?",
          a: [
            "Để nhĩ kịp co và đổ máu xuống thất trước khi thất co",
            "Để tiết kiệm năng lượng",
            "Để máu chảy ngược về tĩnh mạch",
            "Để phổi kịp trao đổi khí",
          ],
          c: 0,
          e: "Độ trễ ~0,1 giây ở nút AV giúp thì co nhĩ hoàn tất trước khi thất co, tránh hai buồng co cùng lúc.",
        },
        {
          q: "Phức bộ QRS trên điện tâm đồ tương ứng với điều gì?",
          a: ["Thất khử cực (chuẩn bị co thất)", "Nhĩ khử cực", "Thất tái cực", "Tim ngừng hoạt động"],
          c: 0,
          e: "Sóng P là nhĩ khử cực, QRS là thất khử cực, sóng T là thất tái cực.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "dong-mach",
      chapterId: "c3",
      name: "Động mạch",
      short: "Mạch máu đưa máu RỜI khỏi tim, thành dày và đàn hồi để chịu áp lực cao của từng nhịp bơm.",
      icon: "artery",
      color: "#ff5a5f",
      position:
        "Bắt đầu từ tim: động mạch chủ rời thất trái, động mạch phổi rời thất phải; các nhánh tỏa đi đầu, tay, tạng và chân. Nhiều động mạch nằm sâu trong cơ thể để được bảo vệ.",
      function:
        "Dẫn máu từ tim đến các cơ quan với áp lực cao; tính đàn hồi của thành mạch giúp duy trì dòng chảy liên tục ngay cả khi tim đang giãn (tạo nên mạch đập bắt được ở cổ tay, cổ).",
      structure: [
        "Thành mạch 3 lớp: áo trong (nội mô trơn láng), áo giữa (cơ trơn + sợi đàn hồi, dày nhất ở động mạch), áo ngoài (mô liên kết).",
        "Động mạch chủ — động mạch lớn nhất, đường kính khoảng 2,5 cm, nhiều sợi đàn hồi.",
        "Động mạch cỡ vừa (như động mạch quay) nhiều cơ trơn, điều tiết lượng máu đến từng vùng.",
        "Tiểu động mạch — nhánh nhỏ cuối cùng, 'van điều tiết' quyết định máu vào mao mạch nào.",
      ],
      howItWorks:
        "Mỗi lần thất co, máu bị đẩy vào động mạch làm thành mạch căng ra; khi thất giãn, thành mạch đàn hồi co lại đẩy máu tiếp tục đi — nhờ vậy dòng máu không đứt quãng. Lưu ý ngoại lệ quan trọng: động mạch phổi mang máu NGHÈO oxy (vì 'động mạch' định nghĩa theo chiều chảy rời tim, không theo màu máu).",
      example:
        "Bắt mạch ở cổ tay chính là cảm nhận sóng áp lực lan dọc thành động mạch quay mỗi khi tim co. Huyết áp '120/80' là áp lực trong động mạch lúc tim co / lúc tim giãn.",
      keywords: ["rời khỏi tim", "thành dày, đàn hồi", "áp lực cao", "động mạch chủ", "ngoại lệ động mạch phổi"],
      related: ["tinh-mach", "mao-mach", "tim", "tuan-hoan-he-thong"],
      selfCheck: [
        {
          q: "Động mạch được định nghĩa là mạch máu…",
          a: ["Đưa máu rời khỏi tim", "Luôn mang máu giàu oxy", "Đưa máu về tim", "Có van một chiều"],
          c: 0,
          e: "Định nghĩa dựa vào chiều chảy (rời tim), không dựa vào loại máu — động mạch phổi mang máu nghèo oxy.",
        },
        {
          q: "Lớp nào của thành động mạch dày nhất và tạo tính đàn hồi?",
          a: ["Áo giữa (cơ trơn + sợi đàn hồi)", "Áo trong", "Áo ngoài", "Lớp mỡ quanh mạch"],
          c: 0,
          e: "Áo giữa chứa cơ trơn và sợi đàn hồi, dày hơn hẳn so với tĩnh mạch, giúp chịu áp lực cao.",
        },
        {
          q: "Động mạch lớn nhất cơ thể là động mạch nào?",
          a: ["Động mạch chủ", "Động mạch phổi", "Động mạch cảnh", "Động mạch đùi"],
          c: 0,
          e: "Động mạch chủ rời thất trái, đường kính khoảng 2,5 cm, là gốc của mọi nhánh động mạch hệ thống.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "tinh-mach",
      chapterId: "c3",
      name: "Tĩnh mạch",
      short: "Mạch máu đưa máu TRỞ VỀ tim, thành mỏng, áp lực thấp và có van chống chảy ngược.",
      icon: "vein",
      color: "#4f7cff",
      position:
        "Đổ về tim: tĩnh mạch chủ trên nhận máu từ đầu – tay, tĩnh mạch chủ dưới nhận máu từ phần dưới cơ thể, cả hai đổ vào tâm nhĩ phải. Tĩnh mạch nằm cả sâu (đi kèm động mạch) và nông (thấy được dưới da).",
      function:
        "Thu hồi máu sau khi trao đổi chất ở mao mạch và đưa về tâm nhĩ phải; đồng thời là 'kho dự trữ máu' — phần lớn lượng máu cơ thể nằm trong hệ tĩnh mạch tại một thời điểm.",
      structure: [
        "Thành mạch cũng 3 lớp như động mạch nhưng mỏng hơn, ít cơ trơn và đàn hồi hơn, lòng mạch rộng hơn.",
        "Van tĩnh mạch — các nếp hình túi xếp theo cặp, đặc biệt nhiều ở chi dưới, chỉ cho máu chảy về tim.",
        "Tĩnh mạch chủ trên và chủ dưới — hai tĩnh mạch lớn nhất, đổ vào nhĩ phải.",
        "Tĩnh mạch phổi — ngoại lệ: mang máu GIÀU oxy từ phổi về nhĩ trái.",
      ],
      howItWorks:
        "Áp lực trong tĩnh mạch thấp nên máu cần 'trợ giúp' để về tim: van một chiều kết hợp bơm cơ vân (cơ bắp co ép tĩnh mạch khi vận động) và bơm hô hấp (thay đổi áp lực lồng ngực khi thở). Khi van suy yếu, máu ứ lại có thể gây giãn tĩnh mạch.",
      example:
        "Ngồi bất động lâu trên máy bay dễ mỏi và phù chân vì thiếu bơm cơ vân; đứng dậy đi lại giúp cơ chân 'bóp' tĩnh mạch đẩy máu về tim. Các đường tĩnh mạch nông ở mu bàn tay là nơi thường lấy máu xét nghiệm.",
      keywords: ["trở về tim", "van một chiều", "bơm cơ vân", "tĩnh mạch chủ", "ngoại lệ tĩnh mạch phổi"],
      related: ["dong-mach", "mao-mach", "tuan-hoan-he-thong", "tim"],
      selfCheck: [
        {
          q: "Tĩnh mạch là mạch máu…",
          a: ["Đưa máu trở về tim", "Luôn mang máu nghèo oxy", "Đưa máu rời khỏi tim", "Có thành dày nhất"],
          c: 0,
          e: "Tĩnh mạch định nghĩa theo chiều chảy về tim; tĩnh mạch phổi là ngoại lệ mang máu giàu oxy.",
        },
        {
          q: "Cơ chế nào giúp máu tĩnh mạch ở chân thắng trọng lực về tim?",
          a: [
            "Van một chiều + co cơ vân ép vào tĩnh mạch",
            "Tim hút máu trực tiếp từ chân",
            "Thành tĩnh mạch tự co bóp mạnh",
            "Máu tự chảy ngược lên do nhẹ hơn",
          ],
          c: 0,
          e: "Bơm cơ vân ép tĩnh mạch, van chỉ mở theo hướng về tim nên máu được đẩy dần lên trên.",
        },
        {
          q: "Hai tĩnh mạch chủ đổ máu vào buồng tim nào?",
          a: ["Tâm nhĩ phải", "Tâm thất phải", "Tâm nhĩ trái", "Tâm thất trái"],
          c: 0,
          e: "Tĩnh mạch chủ trên và dưới đều đổ máu nghèo oxy về tâm nhĩ phải.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "mao-mach",
      chapterId: "c3",
      name: "Mao mạch",
      short: "Những mạch máu siêu nhỏ nối động mạch với tĩnh mạch — nơi diễn ra mọi cuộc trao đổi chất với tế bào.",
      icon: "capillary",
      color: "#c084fc",
      position:
        "Dày đặc trong hầu hết mọi mô: cơ, da, phổi, não, ruột… Mỗi mô được đan một 'lưới' mao mạch; ước tính cơ thể có hàng tỷ mao mạch, tổng diện tích trao đổi rất lớn.",
      function:
        "Trao đổi khí (O₂, CO₂), dưỡng chất, nước và chất thải giữa máu và dịch quanh tế bào bằng khuếch tán; tại phổi là nơi máu nhận oxy, tại mô là nơi máu phát oxy.",
      structure: [
        "Thành chỉ MỘT lớp tế bào nội mô mỏng (~0,5 µm) — mỏng nhất trong các loại mạch, tối ưu cho khuếch tán.",
        "Lòng rất hẹp, đường kính khoảng 5–10 µm — hồng cầu phải đi hàng một, thậm chí biến dạng nhẹ để lách qua.",
        "Không có lớp cơ trơn hay van; tiểu động mạch trước nó điều tiết lượng máu vào lưới.",
        "Dòng chảy chậm nhất trong hệ mạch, tạo thời gian cho trao đổi chất.",
      ],
      howItWorks:
        "Ở đầu gần động mạch, áp lực đẩy nước và chất hòa tan ra khỏi lòng mạch; ở đầu gần tĩnh mạch, áp suất thẩm thấu kéo nước trở lại. O₂ và dưỡng chất khuếch tán từ máu sang tế bào, CO₂ và chất thải đi chiều ngược lại. Máu rời mao mạch đã trở thành máu nghèo oxy (trừ mao mạch phổi).",
      example:
        "Khi bạn bị đứt tay, máu rỉ ra từ các mao mạch dưới da. Sắc hồng của da môi và niêm mạc chính là màu máu trong lưới mao mạch nhìn xuyên qua lớp tế bào mỏng.",
      keywords: ["một lớp nội mô", "5–10 µm", "khuếch tán", "trao đổi chất", "dòng chảy chậm nhất"],
      related: ["dong-mach", "tinh-mach", "mau", "tuan-hoan-phoi"],
      selfCheck: [
        {
          q: "Thành mao mạch có cấu tạo thế nào?",
          a: ["Một lớp tế bào nội mô", "Ba lớp như động mạch", "Hai lớp cơ trơn", "Sụn mỏng"],
          c: 0,
          e: "Chỉ một lớp nội mô để chất khuếch tán qua dễ dàng — đó là lý do mao mạch là nơi trao đổi chất.",
        },
        {
          q: "Vì sao hồng cầu đi qua mao mạch theo hàng một?",
          a: [
            "Lòng mao mạch chỉ rộng 5–10 µm, gần bằng hồng cầu",
            "Vì có van chặn từng tế bào",
            "Vì hồng cầu dính vào nhau",
            "Vì máu trong mao mạch đã đông đặc",
          ],
          c: 0,
          e: "Đường kính mao mạch xấp xỉ kích thước hồng cầu (~7–8 µm) nên chúng phải xếp hàng một, giúp trao đổi khí hiệu quả.",
        },
        {
          q: "Quá trình chính xảy ra ở mao mạch mô là gì?",
          a: [
            "O₂ và dưỡng chất từ máu sang tế bào, CO₂ theo chiều ngược lại",
            "Máu được bơm tăng áp",
            "Hồng cầu được sinh ra",
            "Van mở cho máu chảy ngược",
          ],
          c: 0,
          e: "Mao mạch mô là nơi 'giao hàng': phát oxy, dưỡng chất và nhận CO₂, chất thải từ tế bào.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "mau",
      chapterId: "c3",
      name: "Máu",
      short: "Mô lỏng duy nhất của cơ thể: huyết tương chở hồng cầu, bạch cầu và tiểu cầu đi khắp nơi.",
      icon: "blood",
      color: "#fb7185",
      position:
        "Lưu thông trong toàn bộ hệ mạch kín; được tạo ra chủ yếu ở tủy xương (hồng cầu, bạch cầu, tiểu cầu) và được lọc, xử lý bởi gan, lách, thận.",
      function:
        "Vận chuyển khí và dưỡng chất (hồng cầu), bảo vệ chống nhiễm khuẩn (bạch cầu), cầm máu (tiểu cầu), chở hormone, phân phối nhiệt và giữ cân bằng nước – pH.",
      structure: [
        "Huyết tương (~55% thể tích) — dịch vàng nhạt, 90% là nước, còn lại protein (albumin, globulin, fibrinogen), muối, hormone, chất dinh dưỡng.",
        "Hồng cầu (~45%) — hình đĩa lõm hai mặt, không nhân, chứa hemoglobin gắn oxy; đời sống ~120 ngày.",
        "Bạch cầu (<1%) — có nhân, nhiều loại (bạch cầu trung tính, lympho…), là lực lượng miễn dịch.",
        "Tiểu cầu (<1%) — mảnh tế bào nhỏ từ tủy xương, kết tụ và khởi động đông máu khi mạch bị tổn thương.",
      ],
      howItWorks:
        "Hemoglobin trong hồng cầu gắn O₂ ở phổi (máu đỏ tươi) và nhả O₂ ở mô (máu đỏ thẫm). Khi mạch máu rách, tiểu cầu bám vào chỗ tổn thương tạo nút chặn, chuỗi yếu tố đông máu biến fibrinogen thành lưới fibrin giữ các tế bào máu lại thành cục đông. Nhóm máu ABO (A, B, AB, O) và Rh quyết định tương hợp khi truyền máu.",
      example:
        "Khi ly tâm một ống máu chống đông, máu tách thành hai tầng rõ: tầng dưới đỏ sẫm là hồng cầu (~45%), tầng trên vàng nhạt là huyết tương, ranh giới mỏng trắng ở giữa là bạch cầu và tiểu cầu.",
      keywords: ["huyết tương 55%", "hồng cầu – hemoglobin", "bạch cầu miễn dịch", "tiểu cầu đông máu", "120 ngày"],
      related: ["mao-mach", "tuan-hoan-phoi", "tong-quan"],
      selfCheck: [
        {
          q: "Thành phần nào của máu đảm nhiệm vận chuyển oxy?",
          a: ["Hồng cầu (hemoglobin)", "Bạch cầu", "Tiểu cầu", "Huyết tương"],
          c: 0,
          e: "Hemoglobin trong hồng cầu gắn và chở oxy; huyết tương chỉ hòa tan một lượng khí rất nhỏ.",
        },
        {
          q: "Tế bào máu nào tham gia trực tiếp vào quá trình đông máu?",
          a: ["Tiểu cầu", "Hồng cầu", "Bạch cầu lympho", "Tế bào nội mô"],
          c: 0,
          e: "Tiểu cầu kết tụ tạo nút chặn ban đầu và khởi động chuỗi đông máu tạo lưới fibrin.",
        },
        {
          q: "Hồng cầu trưởng thành có đặc điểm gì?",
          a: [
            "Không nhân, hình đĩa lõm hai mặt, sống ~120 ngày",
            "Có nhân lớn, sống vài năm",
            "Hình cầu, chứa nhiều lysosome",
            "Không chứa hemoglobin",
          ],
          c: 0,
          e: "Mất nhân giúp hồng cầu chứa được nhiều hemoglobin; hình đĩa lõm tăng diện tích trao đổi khí.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "tuan-hoan-phoi",
      chapterId: "c4",
      name: "Phổi và tuần hoàn phổi",
      short: "Vòng tuần hoàn ngắn: tim phải → phổi → tim trái, nơi máu 'nạp oxy' và thải CO₂.",
      icon: "lungs",
      color: "#38bdf8",
      position:
        "Hai phổi nằm trong lồng ngực hai bên tim. Động mạch phổi tách đôi dẫn máu vào hai phổi; mao mạch phổi bao quanh hàng trăm triệu phế nang; bốn tĩnh mạch phổi đưa máu về nhĩ trái.",
      function:
        "Trao đổi khí: máu nhả CO₂ vào phế nang để thở ra và nhận O₂ từ khí hít vào. Đây là vòng duy nhất mà động mạch mang máu nghèo oxy và tĩnh mạch mang máu giàu oxy.",
      structure: [
        "Thân động mạch phổi rời thất phải, chia thành động mạch phổi phải và trái.",
        "Lưới mao mạch phổi dày đặc quấn quanh phế nang — màng hô hấp mỏng giúp khí khuếch tán nhanh.",
        "Bốn tĩnh mạch phổi (hai mỗi bên) đổ máu giàu oxy vào tâm nhĩ trái.",
        "Phế nang — túi khí nhỏ, tổng diện tích trao đổi khí cỡ một sân quần vợt.",
      ],
      howItWorks:
        "Đường đi đầy đủ: Tâm thất phải → van động mạch phổi → thân động mạch phổi → động mạch phổi hai bên → mao mạch quanh phế nang (nhả CO₂, nhận O₂) → tiểu tĩnh mạch → 4 tĩnh mạch phổi → tâm nhĩ trái. Vòng phổi là hệ áp lực thấp (~25/8 mmHg) để bảo vệ màng hô hấp mỏng manh.",
      example:
        "Hãy nghĩ của vòng phổi như 'trạm sạc': máu 'hết pin oxy' từ cơ thể ghé phổi sạc đầy rồi quay lại nửa trái của tim để đi giao hàng tiếp. Đó là lý do máu trong động mạch phổi lại có màu đỏ thẫm.",
      keywords: ["tim phải → phổi → tim trái", "trao đổi khí", "phế nang", "áp lực thấp", "ngoại lệ màu máu"],
      related: ["tim", "mao-mach", "tuan-hoan-he-thong", "mau"],
      selfCheck: [
        {
          q: "Đường đi đúng của máu trong vòng tuần hoàn phổi là?",
          a: [
            "Thất phải → động mạch phổi → mao mạch phổi → tĩnh mạch phổi → nhĩ trái",
            "Thất trái → phổi → nhĩ phải",
            "Nhĩ phải → tĩnh mạch phổi → phổi → thất trái",
            "Thất phải → tĩnh mạch phổi → phổi → nhĩ trái",
          ],
          c: 0,
          e: "Máu rời thất phải theo động mạch phổi, trao đổi khí ở mao mạch phổi rồi về nhĩ trái qua tĩnh mạch phổi.",
        },
        {
          q: "Vì sao động mạch phổi mang máu nghèo oxy?",
          a: [
            "Vì nó đưa máu rời tim lên phổi để nhận oxy",
            "Vì phổi tiêu thụ hết oxy của máu",
            "Vì máu bị pha loãng trong phổi",
            "Đó là nhầm lẫn, động mạch phổi mang máu giàu oxy",
          ],
          c: 0,
          e: "'Động mạch' nghĩa là rời tim. Máu rời thất phải chưa qua phổi nên còn nghèo oxy.",
        },
        {
          q: "Vòng tuần hoàn phổi có áp lực thấp hơn vòng hệ thống để làm gì?",
          a: [
            "Bảo vệ màng hô hấp mỏng và tránh phù phổi",
            "Để tim phải nghỉ ngơi",
            "Vì phổi ở gần tim hơn",
            "Để máu chảy ngược dễ dàng",
          ],
          c: 0,
          e: "Mao mạch phổi rất mỏng; áp lực cao sẽ đẩy dịch vào phế nang gây phù phổi, nên vòng phổi duy trì áp lực thấp.",
        },
      ],
    },
    /* ---------------------------------------------------------- */
    {
      id: "tuan-hoan-he-thong",
      chapterId: "c4",
      name: "Tuần hoàn hệ thống",
      short: "Vòng tuần hoàn dài: tim trái → toàn cơ thể → tim phải, phát oxy và dưỡng chất cho mọi cơ quan.",
      icon: "body",
      color: "#34d399",
      position:
        "Từ động mạch chủ tỏa đi khắp cơ thể: mạch cảnh lên não, mạch vành nuôi tim, mạch tạng tới gan – ruột – thận, mạch chi tới tay chân; máu hồi lưu theo các tĩnh mạch về tĩnh mạch chủ.",
      function:
        "Cung cấp oxy, dưỡng chất, hormone cho mọi tế bào và thu gom CO₂, chất thải. Nhánh cửa (tĩnh mạch cửa gan) đưa dưỡng chất vừa hấp thu từ ruột qua gan xử lý trước khi về tim.",
      structure: [
        "Động mạch chủ: chủ lên → quai động mạch chủ → chủ ngực → chủ bụng, tách các nhánh dọc đường.",
        "Các giường mao mạch của cơ quan — nơi thực sự diễn ra trao đổi chất.",
        "Hệ tĩnh mạch: tĩnh mạch sâu đi kèm động mạch + tĩnh mạch nông dưới da, hợp về chủ trên/dưới.",
        "Hệ cửa gan — ngoại lệ: máu từ ruột qua mao mạch ruột → tĩnh mạch cửa → mao mạch gan (hai lưới mao mạch nối tiếp).",
      ],
      howItWorks:
        "Đường đi đầy đủ: Tâm thất trái → van động mạch chủ → động mạch chủ → các động mạch → tiểu động mạch → mao mạch cơ quan (phát O₂, nhận CO₂) → tiểu tĩnh mạch → tĩnh mạch → tĩnh mạch chủ trên/dưới → tâm nhĩ phải. Vòng hệ thống là hệ áp lực cao (~120/80 mmHg) vì phải thắng sức cản của mạng mạch khổng lồ.",
      example:
        "Một phân tử oxy từ phổi về tim trái, rồi chỉ mất chưa đầy một phút để theo động mạch cảnh lên não. Ngược lại, dưỡng chất từ bữa ăn không về tim ngay mà 'ghé' gan qua hệ cửa để kiểm tra và xử lý trước.",
      keywords: ["tim trái → cơ thể → tim phải", "động mạch chủ", "áp lực cao", "hệ cửa gan", "mao mạch cơ quan"],
      related: ["tuan-hoan-phoi", "dong-mach", "tinh-mach", "tim"],
      selfCheck: [
        {
          q: "Tuần hoàn hệ thống bắt đầu và kết thúc ở đâu?",
          a: [
            "Bắt đầu từ thất trái, kết thúc ở nhĩ phải",
            "Bắt đầu từ thất phải, kết thúc ở nhĩ trái",
            "Bắt đầu từ nhĩ trái, kết thúc ở thất phải",
            "Bắt đầu từ động mạch phổi, kết thúc ở phổi",
          ],
          c: 0,
          e: "Máu giàu oxy rời thất trái qua động mạch chủ đi cơ thể và trở về nhĩ phải qua hai tĩnh mạch chủ.",
        },
        {
          q: "Điểm đặc biệt của hệ cửa gan là gì?",
          a: [
            "Máu đi qua hai lưới mao mạch nối tiếp trước khi về tim",
            "Máu chảy ngược từ gan về ruột",
            "Không có mao mạch",
            "Máu không qua tim",
          ],
          c: 0,
          e: "Máu từ mao mạch ruột theo tĩnh mạch cửa tới lưới mao mạch (xoang) gan rồi mới về tim — gọi là hệ cửa.",
        },
        {
          q: "Vì sao vòng hệ thống cần áp lực cao hơn vòng phổi?",
          a: [
            "Phải thắng sức cản của mạng mạch dài đi khắp cơ thể",
            "Vì máu hệ thống đặc hơn",
            "Vì thất trái nhỏ hơn thất phải",
            "Vì tĩnh mạch có nhiều van",
          ],
          c: 0,
          e: "Đường đi dài, nhiều nhánh nhỏ tạo sức cản lớn; thất trái thành cơ dày để tạo áp lực đủ đẩy máu đi.",
        },
      ],
    },

    /* ==================== CHƯƠNG 5 · HỆ CƠ TOÀN THÂN ==================== */
    {
      id: "co-tong-quan",
      chapterId: "c5",
      name: "Tổng quan hệ cơ và phân loại cơ",
      short: "Hơn 600 cơ chiếm ~40% khối lượng cơ thể: phân biệt cơ vân, cơ trơn, cơ tim và cơ chế co kéo qua gân.",
      icon: "muscle",
      color: "#fb923c",
      position:
        "Phủ toàn bộ bộ xương (cơ vân), lót thành các tạng rỗng và mạch máu (cơ trơn), tạo thành thành tim (cơ tim). Hệ cơ toàn thân thường chia thành các vùng: Đầu & Cổ, Thân mình (Ngực – Bụng – Lưng), Chi trên (Vai – Cánh tay – Cẳng tay – Bàn tay) và Chi dưới (Hông – Đùi – Cẳng chân – Bàn chân).",
      function:
        "Tạo chuyển động của xương và khớp, duy trì tư thế đứng/ngồi, bảo vệ nội tạng ổ bụng, sinh nhiệt giữ ấm cơ thể (~85% nhiệt lượng khi vận động) và hỗ trợ đẩy máu tĩnh mạch về tim.",
      structure: [
        "Cơ vân (cơ xương) — có vân ngang, hoạt động theo ý muốn, gắn vào xương nhờ gân; chiếm đa số khối lượng cơ.",
        "Cơ trơn — không vân, hoạt động tự động (không ý muốn) ở thành dạ dày, ruột, phế quản, mạch máu.",
        "Cơ tim — có vân ngang nhưng hoạt động tự động nhịp nhàng suốt đời, nối nhau qua đĩa xen kẽ.",
        "Nguyên ủy (đầu bám ít di chuyển) và Bám tận (đầu bám kéo xương di chuyển khi cơ co).",
      ],
      howItWorks:
        "Khi xung thần kinh vận động tới sợi cơ, ion Ca²⁺ được giải phóng làm các sợi actin trượt lên sợi myosin (thuyết sợi trượt), khiến bụng cơ ngắn lại và phình to. Cơ luôn chỉ KÉO chứ không ĐẨY, nên thường xếp thành cặp đối vận (như cơ nhị đầu gấp khuỷu đối lập cơ tam đầu duỗi khuỷu).",
      example:
        "Khi bạn gập cẳng tay lên, cơ nhị đầu mặt trước cánh tay co lại (ngắn và cứng) kéo xương quay lên, đồng thời cơ tam đầu mặt sau giãn ra để nhường đường.",
      keywords: ["cơ vân – cơ trơn – cơ tim", "nguyên ủy & bám tận", "cặp cơ đối vận", "actin – myosin", "gân bám xương"],
      related: ["co-dau-co-than", "co-chi-tren", "co-chi-duoi", "xuong-tong-quan"],
      selfCheck: [
        {
          q: "Loại cơ nào hoạt động theo ý muốn và gắn vào xương qua gân?",
          a: ["Cơ vân (cơ xương)", "Cơ trơn", "Cơ tim", "Cơ nội tạng"],
          c: 0,
          e: "Cơ vân chịu sự điều khiển có ý thức từ vỏ não và tạo chuyển động khớp qua gân.",
        },
        {
          q: "Đặc điểm cơ bản trong cơ chế hoạt động của cơ là gì?",
          a: ["Cơ chỉ tạo lực kéo khi co, không tự đẩy", "Cơ vừa kéo vừa đẩy như piston", "Cơ chỉ hoạt động khi ngủ", "Cơ không cần năng lượng ATP"],
          c: 0,
          e: "Vì cơ chỉ co kéo nên mọi khớp đều có các nhóm cơ đối vận làm hai chiều ngược nhau.",
        },
        {
          q: "Đầu bám của cơ ở xương ít di chuyển hơn khi cơ co gọi là gì?",
          a: ["Nguyên ủy", "Bám tận", "Mạc cơ", "Bao hoạt dịch"],
          c: 0,
          e: "Nguyên ủy thường ở gần trục/gốc chi và cố định hơn; bám tận di chuyển về phía nguyên ủy khi cơ co.",
        },
      ],
    },
    {
      id: "co-dau-co-than",
      chapterId: "c5",
      name: "Cơ đầu – mặt – cổ và thân mình",
      short: "Từ cơ biểu cảm, cơ nhai, cơ ức-đòn-chũm đến cơ ngực, cơ bụng, cơ lưng và cơ hoành hô hấp.",
      icon: "muscle",
      color: "#f97316",
      position:
        "Vùng đầu–cổ gồm cơ bám da mặt, cơ nhai (cơ cắn, thái dương), cơ ức-đòn-chũm hai bên cổ và nhóm cơ bậc thang. Vùng thân mình chia thành mặt trước (ngực, thành bụng) và mặt sau (lưng nông và dựng sống sâu), ngăn cách ngực–bụng bởi cơ hoành.",
      function:
        "Biểu cảm khuôn mặt, nhai nuốt, xoay và gập cổ; vận động đai vai và cột sống; bảo vệ tạng bụng; đặc biệt cơ hoành và cơ liên sườn trực tiếp thực hiện động tác hít thở.",
      structure: [
        "Đầu & Cổ: cơ vòng mắt, vòng miệng, cơ cắn, cơ thái dương; cơ ức-đòn-chũm (xoay đầu sang bên đối diện, gập cổ); các cơ bậc thang.",
        "Ngực & Hô hấp: cơ ngực lớn, cơ ngực bé, cơ răng trước, các cơ liên sườn ngoài/trong và cơ hoành hình vòm.",
        "Thành bụng: cơ thẳng bụng (tạo '6 múi'), cơ chéo bụng ngoài, cơ chéo bụng trong và cơ ngang bụng giữ áp lực ổ bụng.",
        "Lưng: cơ thang (nâng/khép bả vai), cơ lưng rộng (kéo cánh tay xuống/ra sau), cơ nâng vai, cơ trám và khối cơ dựng sống.",
      ],
      howItWorks:
        "Khi hít vào bình thường, cơ hoành co hạ vòm xuống dưới tăng thể tích lồng ngực. Ở thành bụng, 4 lớp cơ xếp theo nhiều hướng sợi chéo nhau như tấm 'áo giáp' giữ chắc cột sống thắt lưng và hỗ trợ thở ra gắng sức. Cơ thang và cơ lưng rộng tạo lớp áo cơ lớn bao phủ gần toàn bộ lưng.",
      example:
        "Khi quay đầu nhìn sang phải, cơ ức-đòn-chũm bên TRÁI căng nổi rõ dưới da cổ. Khi gập người lên (sit-up), cơ thẳng bụng co mạnh nhất.",
      keywords: ["ức-đòn-chũm", "cơ ngực lớn", "cơ thẳng & chéo bụng", "cơ thang & lưng rộng", "cơ hoành"],
      related: ["co-tong-quan", "co-chi-tren", "ho-hap-phoi-co"],
      selfCheck: [
        {
          q: "Cơ nào tạo nên đường nổi chéo rõ ở hai bên cổ khi quay đầu?",
          a: ["Cơ ức-đòn-chũm", "Cơ thang", "Cơ ngực bé", "Cơ cánh tay quay"],
          c: 0,
          e: "Cơ ức-đòn-chũm bám từ xương ức và xương đòn lên mỏm chũm xương thái dương.",
        },
        {
          q: "Nhóm cơ thành bụng gồm bốn lớp chính nào?",
          a: [
            "Thẳng bụng, chéo bụng ngoài, chéo bụng trong, ngang bụng",
            "Ngực lớn, ngực bé, răng trước, cơ hoành",
            "Cơ thang, lưng rộng, cơ trám, dựng sống",
            "Cơ cắn, thái dương, cơ mút, cơ bám da cổ",
          ],
          c: 0,
          e: "Bốn cơ thành bụng trước-bên xếp nhiều hướng sợi giúp bảo vệ tạng và gập/xoay thân mình.",
        },
        {
          q: "Cơ hô hấp chính ngăn cách khoang ngực và khoang bụng là?",
          a: ["Cơ hoành", "Cơ thẳng bụng", "Cơ lưng rộng", "Cơ delta"],
          c: 0,
          e: "Cơ hoành hình vòm chiếm khoảng 70–80% công hít vào khi nghỉ.",
        },
      ],
    },
    {
      id: "co-chi-tren",
      chapterId: "c5",
      name: "Cơ vai và chi trên",
      short: "Từ cơ delta, chóp xoay vai tới cơ nhị đầu/tam đầu cánh tay và hệ thống cơ gấp–duỗi cẳng tay, bàn tay.",
      icon: "muscle",
      color: "#eab308",
      position:
        "Bao quanh đai vai (cơ delta, 4 cơ chóp xoay), cánh tay (mặt trước gồm cơ gấp, mặt sau gồm cơ duỗi), cẳng tay (nhóm gấp-sấp mặt trước, nhóm duỗi-ngửa mặt sau) và các cơ nội tại bàn tay (mô cái, mô út, cơ giun, cơ gian cốt).",
      function:
        "Giúp vai vận động linh hoạt nhất cơ thể (dạng, gấp, duỗi, xoay), gấp-duỗi khuỷu, sấp-ngửa cẳng tay và thực hiện các động tác tinh vi của bàn tay – ngón tay.",
      structure: [
        "Vai: cơ delta (dạng cánh tay hình mũ vai) và 4 cơ chóp xoay (trên gai, dưới gai, tròn bé, dưới vai) giữ chỏm xương cánh tay trong ổ chảo.",
        "Cánh tay trước (gấp): cơ nhị đầu cánh tay (2 đầu dài/ngắn), cơ cánh tay, cơ quạ-cánh tay.",
        "Cánh tay sau (duỗi): cơ tam đầu cánh tay (3 đầu dài, ngoài, trong) — cơ duỗi khuỷu chính.",
        "Cẳng tay & Bàn tay: cơ cánh tay quay, gấp cổ tay quay/trụ, sấp tròn, duỗi các ngón, cùng nhóm cơ mô cái – mô út giúp ngón cái đối chiếu.",
      ],
      howItWorks:
        "Bốn cơ chóp xoay ôm chặt khớp vai để tránh trật khớp khi cơ delta kéo mạnh đưa tay lên cao. Ở cẳng tay, phần lớn bụng cơ nằm gần khuỷu tay và thuôn thành các gân dài đi qua cổ tay vào ngón tay giúp bàn tay vừa khỏe vừa thon gọn để cầm nắm tinh tế.",
      example:
        "Khi vặn tua-vít (ngửa bàn tay) vừa gập khuỷu, cơ nhị đầu cánh tay tham gia rất mạnh. Ngược lại, động tác chống đẩy dùng cơ ngực lớn kết hợp cơ tam đầu mặt sau cánh tay để duỗi thẳng khuỷu.",
      keywords: ["cơ delta", "chóp xoay (4 cơ)", "nhị đầu cánh tay", "tam đầu cánh tay", "gấp – duỗi cẳng tay"],
      related: ["co-tong-quan", "co-chi-duoi", "xuong-chi-tren"],
      selfCheck: [
        {
          q: "Cơ nào nằm ở mặt sau cánh tay và đảm nhiệm duỗi khớp khuỷu?",
          a: ["Cơ tam đầu cánh tay", "Cơ nhị đầu cánh tay", "Cơ delta", "Cơ cánh tay"],
          c: 0,
          e: "Cơ tam đầu cánh tay chiếm toàn bộ vùng cánh tay sau, bám tận vào mỏm khuỷu xương trụ.",
        },
        {
          q: "Bộ 4 cơ chóp xoay (rotator cuff) gồm những cơ nào?",
          a: [
            "Trên gai, dưới gai, tròn bé, dưới vai",
            "Delta, ngực lớn, lưng rộng, cơ thang",
            "Nhị đầu, tam đầu, cánh tay, sấp tròn",
            "Cơ trám, nâng vai, răng trước, tròn lớn",
          ],
          c: 0,
          e: "4 cơ này bọc quanh khớp vai, giúp xoay và giữ vững chỏm xương cánh tay trong ổ chảo.",
        },
        {
          q: "Cơ nào tạo nên đường cong tròn ở mỏm vai và thực hiện dạng cánh tay?",
          a: ["Cơ delta", "Cơ nhị đầu", "Cơ cánh tay quay", "Cơ tròn bé"],
          c: 0,
          e: "Cơ delta gồm bó trước, giữa, sau phủ ngoài khớp vai; bó giữa dạng cánh tay từ 15° đến 90°.",
        },
      ],
    },
    {
      id: "co-chi-duoi",
      chapterId: "c5",
      name: "Cơ hông – mông và chi dưới",
      short: "Những khối cơ lớn và khỏe nhất cơ thể: cơ mông, tứ đầu đùi, gân kheo, cơ khép, chày trước và bắp chân.",
      icon: "muscle",
      color: "#84cc16",
      position:
        "Phân bố từ vùng chậu–mông (cơ thắt lưng chậu, cơ mông lớn/nhỡ/bé), đùi (3 khoang: trước, trong, sau), cẳng chân (khoang trước, ngoài, sau nông/sâu) tới các cơ gan bàn chân.",
      function:
        "Chịu toàn bộ trọng lượng cơ thể khi đứng, giữ thăng bằng khung chậu, tạo lực đẩy mạnh mẽ để đi bộ, chạy, nhảy, leo cầu thang và hỗ trợ bơm máu tĩnh mạch từ chân về tim.",
      structure: [
        "Hông & Mông: cơ thắt lưng-chậu (gấp hông mạnh nhất), cơ mông lớn (duỗi hông, đứng lên), cơ mông nhỡ & bé (giữ thăng bằng chậu khi đi bằng 1 chân).",
        "Đùi trước & trong: cơ tứ đầu đùi (4 đầu: thẳng đùi, rộng ngoài, rộng trong, rộng giữa — duỗi gối), cơ may (dài nhất cơ thể), nhóm cơ khép đùi (khép lớn/dài/ngắn, cơ thon).",
        "Đùi sau (nhóm gân kheo / hamstrings): cơ nhị đầu đùi, cơ bán gân, cơ bán màng — gấp gối và duỗi hông.",
        "Cẳng chân: cơ chày trước (gấp mu bàn chân để không vấp ngón), cơ mác dài/ngắn (nghiêng ngoài), cơ tam đầu cẳng chân (2 đầu bụng chân + cơ dép hợp thành gân gót Achilles).",
      ],
      howItWorks:
        "Trong một bước chạy: cơ thắt lưng chậu và thẳng đùi vung chân ra trước; khi gót chạm đất, cơ tứ đầu đùi hãm gối khỏi khuỵu; rồi cơ mông lớn và cơ bụng chân–cơ dép kéo qua gân Achilles bật cơ thể vọt tới trước. Gân Achilles là gân dày và khỏe nhất cơ thể.",
      example:
        "Khi bạn đứng dậy từ ghế, hai khối cơ làm việc vất vả nhất là cơ tứ đầu đùi (duỗi thẳng gối) và cơ mông lớn (duỗi thẳng khớp hông).",
      keywords: ["cơ mông lớn – nhỡ", "tứ đầu đùi (4 đầu)", "gân kheo (hamstrings)", "cơ khép đùi", "bụng chân & gân Achilles"],
      related: ["co-tong-quan", "co-chi-tren", "xuong-chi-duoi", "tinh-mach"],
      selfCheck: [
        {
          q: "Nhóm cơ mặt trước đùi có 4 đầu cơ hợp lại để duỗi khớp gối là?",
          a: ["Cơ tứ đầu đùi", "Nhóm cơ gân kheo", "Cơ tam đầu cẳng chân", "Nhóm cơ khép"],
          c: 0,
          e: "Tứ đầu đùi (thẳng đùi, rộng ngoài, rộng trong, rộng giữa) bám qua xương bánh chè xuống lồi củ chày.",
        },
        {
          q: "Ba cơ thuộc nhóm gân kheo (hamstrings) ở mặt sau đùi là?",
          a: [
            "Nhị đầu đùi, bán gân, bán màng",
            "Thẳng đùi, cơ may, cơ thon",
            "Mông lớn, mông nhỡ, mông bé",
            "Chày trước, bụng chân, cơ dép",
          ],
          c: 0,
          e: "Nhóm gân kheo nằm ở khoang sau đùi, vừa duỗi hông vừa gấp gối.",
        },
        {
          q: "Gân gót (Achilles) do nhóm cơ nào tạo thành?",
          a: ["Cơ bụng chân và cơ dép (tam đầu cẳng chân)", "Cơ chày trước", "Cơ mác dài", "Cơ tứ đầu đùi"],
          c: 0,
          e: "Cơ bụng chân (2 đầu) và cơ dép hợp thành gân gót bám vào xương gót để kiễng chân.",
        },
      ],
    },

    /* ==================== CHƯƠNG 6 · HỆ XƯƠNG VÀ KHỚP ==================== */
    {
      id: "xuong-tong-quan",
      chapterId: "c6",
      name: "Tổng quan 206 xương và các loại khớp",
      short: "Khung nâng đỡ 206 xương chia thành bộ xương trục (80) và bộ xương treo (126), cùng 3 nhóm khớp.",
      icon: "bone",
      color: "#cbd5e1",
      position:
        "Phân bố đối xứng qua đường giữa: bộ xương trục nằm dọc trung tâm (hộp sọ, xương móng, xương ức, xương sườn, cột sống) và bộ xương treo tạo thành đai vai, chi trên, đai chậu và chi dưới.",
      function:
        "Nâng đỡ hình dáng cơ thể, tạo đòn bẩy cho cơ bám vào để vận động, che chắn não–tủy–tim–phổi, dự trữ canxi/phospho (99% canxi cơ thể ở xương) và tạo máu tại tủy xương đỏ.",
      structure: [
        "206 xương ở người trưởng thành: 80 xương bộ xương trục + 126 xương bộ xương treo (trẻ sơ sinh có ~270 xương, sau hợp nhất dần).",
        "4 hình thái xương chính: xương dài (đùi, cánh tay), xương ngắn (cổ tay, cổ chân), xương dẹt (sọ, ức, sườn, bả vai) và xương bất định (đốt sống, xương chậu).",
        "Cấu tạo xương dài: đầu xương (xương xốp chứa tủy đỏ), thân xương (xương đặc + ống tủy vàng), màng xương nuôi dưỡng và sụn khớp.",
        "3 loại khớp: khớp bất động (khớp đường khâu sọ), khớp bán động (đĩa đệm cột sống, khớp mu), khớp động/hoạt dịch (vai, khuỷu, hông, gối — có bao khớp & dịch khớp).",
      ],
      howItWorks:
        "Xương là mô sống liên tục được tái tạo bởi tạo cốt bào (đắp xương mới) và hủy cốt bào (tiêu xương cũ). Ở các khớp hoạt dịch, sụn khớp trơn nhẵn kết hợp dịch khớp giảm ma sát giúp xương trượt êm hàng chục năm.",
      example:
        "Lồng ngực là ví dụ điển hình về 'áo giáp xương': 12 đôi xương sườn cong vòng từ cột sống tới xương ức tạo thành lồng bảo vệ tim và hai lá phổi.",
      keywords: ["206 xương", "xương trục (80) & xương treo (126)", "xương dài – ngắn – dẹt", "tủy xương tạo máu", "3 loại khớp"],
      related: ["xuong-dau-cot-song", "xuong-chi-tren", "xuong-chi-duoi", "co-tong-quan"],
      selfCheck: [
        {
          q: "Người trưởng thành có tổng cộng bao nhiêu xương?",
          a: ["206 xương", "126 xương", "270 xương", "300 xương"],
          c: 0,
          e: "Gồm 80 xương trục và 126 xương treo, tổng cộng 206 xương.",
        },
        {
          q: "Bộ xương trục gồm những phần nào?",
          a: [
            "Xương sọ, cột sống, xương ức, xương sườn (và xương móng, xương con tai)",
            "Xương đòn, bả vai, cánh tay, bàn tay",
            "Xương chậu, xương đùi, xương chày, bàn chân",
            "Chỉ riêng cột sống và xương chậu",
          ],
          c: 0,
          e: "Bộ xương trục (80 xương) tạo trục dọc trung tâm nâng đỡ và bảo vệ tạng sống còn.",
        },
        {
          q: "Loại khớp nào có khoang khớp và dịch khớp cho phép biên độ cử động rộng nhất?",
          a: ["Khớp hoạt dịch (khớp động)", "Khớp bất động (đường khâu)", "Khớp sợi", "Khớp bán động"],
          c: 0,
          e: "Các khớp chi (vai, khuỷu, gối, hông) đều là khớp hoạt dịch.",
        },
      ],
    },
    {
      id: "xuong-dau-cot-song",
      chapterId: "c6",
      name: "Xương sọ, cột sống và lồng ngực",
      short: "Hộp sọ (22 xương), cột sống 5 đoạn (C7–T12–L5–S5–Co4) và lồng ngực gồm xương ức cùng 12 đôi xương sườn.",
      icon: "bone",
      color: "#94a3b8",
      position:
        "Nằm dọc trục giữa cơ thể từ đỉnh đầu xuống đáy chậu: hộp sọ ở trên cùng, nối với 33–34 đốt sống xếp chồng tạo ống sống chứa tủy sống, phía ngực có 12 đôi xương sườn nối ra xương ức phía trước.",
      function:
        "Bao bọc và bảo vệ não bộ, các giác quan, tủy sống, tim và phổi; chịu lực nén thẳng đứng và giúp thân mình cúi, ngửa, nghiêng, xoay linh hoạt nhờ các đường cong sinh lý của cột sống.",
      structure: [
        "Hộp sọ (22 xương + 6 xương con tai + 1 xương móng): khối sọ não (1 trán, 2 đỉnh, 2 thái dương, 1 chẩm, 1 bướm, 1 sàng) và khối sọ mặt (hàm trên, hàm dưới khớp động duy nhất ở sọ, gò má, mũi…).",
        "Cột sống (5 đoạn): 7 đốt sống cổ (C1 đội – C2 trục), 12 đốt sống ngực (T1–T12 khớp với sườn), 5 đốt sống thắt lưng (L1–L5 thân lớn chịu lực), 5 đốt cùng hợp thành xương cùng (S1–S5) và 4–5 đốt cụt.",
        "Xương ức: gồm 3 phần từ trên xuống — cán ức, thân ức và mỏm mũi kiếm.",
        "12 đôi xương sườn: đôi 1–7 là sườn thật (gắn trực tiếp sụn vào xương ức), đôi 8–10 là sườn giả (nối gián tiếp qua sụn sườn 7), đôi 11–12 là sườn cụt.",
      ],
      howItWorks:
        "Cột sống nhìn nghiêng có 4 đường cong sinh lý hình chữ S (cổ ưỡn, ngực gù, thắt lưng ưỡn, cùng gù) hoạt động như chiếc lò xo giảm chấn khi bước đi. Giữa các thân đốt sống là đĩa đệm sụn xơ giúp phân tán lực và cho phép cột sống cử động.",
      example:
        "Đốt sống cổ C1 (đốt đội) không có thân đốt, đỡ thẳng nền sọ giúp bạn gật đầu; đốt C2 (đốt trục) có mỏm răng làm trục cho C1 xoay khi bạn lắc đầu 'không'.",
      keywords: ["hộp sọ não – mặt", "C7 · T12 · L5 · S5 · Co4", "đốt đội C1 – đốt trục C2", "xương ức", "12 đôi xương sườn"],
      related: ["xuong-tong-quan", "xuong-chi-tren", "than-kinh-trung-uong"],
      selfCheck: [
        {
          q: "Số lượng đốt sống ở các đoạn Cổ – Ngực – Thắt lưng lần lượt là?",
          a: ["7 cổ – 12 ngực – 5 thắt lưng", "5 cổ – 12 ngực – 7 thắt lưng", "7 cổ – 10 ngực – 5 thắt lưng", "8 cổ – 12 ngực – 4 thắt lưng"],
          c: 0,
          e: "Ghi nhớ nhanh bằng 'giờ ăn': 7h sáng (C7), 12h trưa (T12), 5h chiều (L5).",
        },
        {
          q: "Xương nào duy nhất của khối đầu mặt có khớp động cho phép nhai và nói?",
          a: ["Xương hàm dưới", "Xương hàm trên", "Xương trán", "Xương gò má"],
          c: 0,
          e: "Xương hàm dưới nối với xương thái dương qua khớp thái dương–hàm.",
        },
        {
          q: "Trong 12 đôi xương sườn, đôi nào được gọi là 'sườn cụt' (không nối ra xương ức)?",
          a: ["Đôi 11 và 12", "Đôi 1 và 2", "Đôi 6 và 7", "Đôi 8 và 9"],
          c: 0,
          e: "Đôi 11–12 đầu trước tự do trong thành bụng sau; đôi 1–7 sườn thật, đôi 8–10 sườn giả.",
        },
      ],
    },
    {
      id: "xuong-chi-tren",
      chapterId: "c6",
      name: "Đai vai và xương chi trên",
      short: "64 xương chi trên gồm xương đòn, bả vai, cánh tay, quay–trụ cẳng tay và 27 xương mỗi bàn tay.",
      icon: "bone",
      color: "#38bdf8",
      position:
        "Treo vào bộ xương trục qua khớp ức–đòn ở phía trước ngực, kéo dài từ vai qua cánh tay, khuỷu, cẳng tay đến cổ tay và các ngón tay (32 xương mỗi bên × 2 = 64 xương).",
      function:
        "Tạo tầm với rộng và độ linh hoạt tối đa cho đôi tay trong lao động, cầm nắm, viết, chạm; xương đòn đóng vai trò thanh chống giữ vai mở rộng sang ngang.",
      structure: [
        "Đai vai (2 xương mỗi bên): xương đòn (hình chữ S nằm ngang, dễ gãy ở 1/3 giữa) và xương bả vai (xương dẹt tam giác mặt sau lồng ngực, có ổ chảo và mỏm cùng vai).",
        "Cánh tay: 1 xương cánh tay — đầu trên có chỏm cầu khớp ổ chảo, đầu dưới có ròng rọc và chỏm con.",
        "Cẳng tay (2 xương song song): xương quay nằm phía NGOÀI (phía ngón cái) và xương trụ nằm phía TRONG (phía ngón út, đầu trên có mỏm khuỷu).",
        "Bàn tay (27 xương mỗi bên): 8 xương cổ tay xếp 2 hàng (thuyền, nguyệt, tháp, đậu; thang, thê, cả, móc), 5 xương đốt bàn tay và 14 xương đốt ngón tay (ngón cái 2 đốt, 4 ngón còn lại 3 đốt).",
      ],
      howItWorks:
        "Nhờ xương quay có thể bắt chéo qua xương trụ mà bạn xoay sấp hoặc ngửa bàn tay dễ dàng trong khi xương trụ vẫn làm bản lề ổn định ở khuỷu. Khớp vai là khớp chỏm cầu nông nên biên độ xoay rộng nhất cơ thể nhưng cũng dễ trật nhất.",
      example:
        "Quy tắc nhớ vị trí 2 xương cẳng tay ở tư thế giải phẫu (lòng bàn tay hướng ra trước): 'Quay ngoài – Trụ trong' (xương quay thẳng hàng với ngón cái).",
      keywords: ["xương đòn & bả vai", "xương cánh tay", "xương quay (ngoài) – trụ (trong)", "8 xương cổ tay", "27 xương bàn tay"],
      related: ["xuong-tong-quan", "xuong-chi-duoi", "co-chi-tren"],
      selfCheck: [
        {
          q: "Ở tư thế giải phẫu, xương nào ở cẳng tay nằm phía ngón cái (bên ngoài)?",
          a: ["Xương quay", "Xương trụ", "Xương cánh tay", "Xương mác"],
          c: 0,
          e: "Xương quay ở phía ngoài (ngón cái), bắt mạch quay ngay đầu dưới xương này ở cổ tay.",
        },
        {
          q: "Mỗi cổ tay người có bao nhiêu xương?",
          a: ["8 xương xếp làm 2 hàng", "5 xương", "7 xương", "14 xương"],
          c: 0,
          e: "Hàng gần: thuyền, nguyệt, tháp, đậu; hàng xa: thang, thê, cả, móc.",
        },
        {
          q: "Xương nào nối trực tiếp đai vai với bộ xương trục qua xương ức?",
          a: ["Xương đòn", "Xương bả vai", "Xương cánh tay", "Xương sườn 1"],
          c: 0,
          e: "Xương đòn là cầu xương duy nhất gắn chi trên vào bộ xương trục tại khớp ức–đòn.",
        },
      ],
    },
    {
      id: "xuong-chi-duoi",
      chapterId: "c6",
      name: "Đai chậu và xương chi dưới",
      short: "62 xương chi dưới gồm xương chậu vững chắc, xương đùi dài nhất cơ thể, xương bánh chè, chày–mác và 26 xương bàn chân.",
      icon: "bone",
      color: "#2dd4bf",
      position:
        "Nối với cột sống tại khớp cùng–chậu tạo thành khung chậu vững chắc, đi xuống qua khớp hông, đùi, khớp gối, cẳng chân đến cổ chân và vòm bàn chân (31 xương mỗi bên × 2 = 62 xương).",
      function:
        "Chịu trọng lực toàn cơ thể, truyền lực từ cột sống xuống hai chân, bảo vệ bàng quang và cơ quan sinh dục trong chậu hông, tạo bệ đẩy cho bước đi và giữ thăng bằng.",
      structure: [
        "Đai chậu: 2 xương chậu hai bên (mỗi xương do 3 phần hợp nhất: xương cánh chậu, xương ngồi, xương mu) hợp với xương cùng tạo khung chậu; có ổ cối sâu ôm chỏm xương đùi.",
        "Đùi & Gối: xương đùi (xương dài nhất, to và khỏe nhất cơ thể) và xương bánh chè (xương vừng lớn nhất nằm trong gân cơ tứ đầu đùi).",
        "Cẳng chân: xương chày nằm phía TRONG (lớn, chịu lực chính, tạo mắt cá trong) và xương mác nằm phía NGOÀI (mảnh hơn, tạo mắt cá ngoài).",
        "Bàn chân (26 xương mỗi bên): 7 xương cổ chân (sên, gót lớn nhất, ghe, hộp, 3 xương chêm), 5 xương đốt bàn chân và 14 xương đốt ngón chân.",
      ],
      howItWorks:
        "Khác với vai ưu tiên linh hoạt, khớp hông có ổ cối sâu ôm chặt chỏm xương đùi để ưu tiên độ vững. Khi đứng, trọng lực truyền qua xương chậu → xương đùi → xương chày (xương mác hầu như không chịu lực dọc mà là nơi bám cơ và giữ khớp cổ chân) → xương sên và vòm bàn chân.",
      example:
        "Phần cạnh sắc bạn sờ thấy ngay dưới da phía trước ống quyển chính là bờ trước xương chày. Hai cục xương hai bên cổ chân chính là mắt cá trong (xương chày) và mắt cá ngoài (xương mác).",
      keywords: ["xương chậu (chậu–ngồi–mu)", "xương đùi (dài nhất)", "xương bánh chè", "xương chày (trong) – mác (ngoài)", "7 xương cổ chân"],
      related: ["xuong-tong-quan", "xuong-chi-tren", "co-chi-duoi"],
      selfCheck: [
        {
          q: "Xương nào dài và khỏe nhất trên cơ thể người?",
          a: ["Xương đùi", "Xương chày", "Xương cánh tay", "Xương sống"],
          c: 0,
          e: "Xương đùi chiếm khoảng 1/4 chiều cao cơ thể và chịu tải lực cực lớn.",
        },
        {
          q: "Ở cẳng chân, xương nào chịu trọng lực chính và tạo nên mắt cá trong?",
          a: ["Xương chày", "Xương mác", "Xương sên", "Xương bánh chè"],
          c: 0,
          e: "Xương chày ở phía trong chịu lực từ xương đùi truyền xuống; xương mác mảnh ở phía ngoài tạo mắt cá ngoài.",
        },
        {
          q: "Mỗi xương chậu người lớn hợp nhất từ ba xương phôi thai nào?",
          a: [
            "Xương cánh chậu, xương ngồi, xương mu",
            "Xương đòn, xương ức, xương cùng",
            "Xương sên, xương gót, xương ghe",
            "Xương đùi, xương chày, xương mác",
          ],
          c: 0,
          e: "Ba xương gặp nhau tại ổ cối và cốt hóa thành một xương chậu duy nhất sau tuổi dậy thì.",
        },
      ],
    },

    /* ==================== CHƯƠNG 7 · HỆ HÔ HẤP ==================== */
    {
      id: "ho-hap-duong-dan",
      chapterId: "c7",
      name: "Đường dẫn khí trên và dưới",
      short: "Hành trình luồng khí qua mũi, hầu, thanh quản, khí quản và cây phế quản được làm ấm, ẩm và lọc sạch.",
      icon: "lungs",
      color: "#0ea5e9",
      position:
        "Đi từ vùng đầu–mặt (ổ mũi, hầu) xuống cổ trước (thanh quản, đoạn cổ khí quản), rồi vào trung thất trong lồng ngực nơi khí quản chia đôi thành hai phế quản gốc đi vào rốn phổi.",
      function:
        "Dẫn không khí vào–ra phế nang; đồng thời làm ấm (lên ~37°C), làm ẩm (100%) và lọc bụi/vi khuẩn nhờ lông chuyển và chất nhầy; thanh quản tạo âm thanh và bảo vệ đường thở khi nuốt.",
      structure: [
        "Đường hô hấp trên: Ổ mũi (3 xương xoăn mũi tạo xoáy khí, niêm mạc giàu mạch máu), các xoang cạnh mũi, Hầu (hầu mũi – hầu miệng – hầu thanh quản).",
        "Thanh quản: khung sụn (sụn giáp 'trái táo Adam', sụn nhẫn, sụn nắp thanh môn đậy đường thở khi nuốt) và hai dây thanh âm.",
        "Khí quản: ống dài ~10–12 cm gồm 16–20 vòng sụn chữ C (mở phía sau sát thực quản để thức ăn dễ nuốt qua).",
        "Cây phế quản: khí quản tách tại ngã ba (carina) thành phế quản gốc phải (to, ngắn, dốc hơn — dị vật dễ rơi vào đây) và trái → phế quản thùy → phân thùy → tiểu phế quản.",
      ],
      howItWorks:
        "Khi nuốt, thanh quản kéo lên và sụn nắp thanh môn gập xuống che lỗ thanh quản, đẩy thức ăn đi ra sau vào thực quản. Dọc niêm mạc khí–phế quản có 'thang cuốn lông chuyển' quét bụi bẩn cùng chất nhầy lên họng để tống ra ngoài.",
      example:
        "Khí quản có sụn hình chữ C chứ không phải vòng tròn kín là vì mặt sau áp sát thực quản: khi bạn nuốt miếng cơm lớn, thành thực quản có chỗ phình nhẹ ra trước.",
      keywords: ["ổ mũi & hầu", "thanh quản – nắp thanh môn", "khí quản sụn chữ C", "carina", "cây phế quản"],
      related: ["ho-hap-phoi-co", "tuan-hoan-phoi", "tieu-hoa-ong"],
      selfCheck: [
        {
          q: "Cấu trúc nào đậy nắp thanh quản để ngăn thức ăn rơi vào khí quản khi nuốt?",
          a: ["Sụn nắp thanh môn (epiglottis)", "Sụn nhẫn", "Ngã ba carina", "Xương xoăn mũi"],
          c: 0,
          e: "Sụn nắp thanh môn đóng như nắp van mỗi khi nuốt để hướng thức ăn vào thực quản.",
        },
        {
          q: "Vì sao dị vật đường thở thường dễ rơi vào phế quản gốc bên phải hơn bên trái?",
          a: [
            "Vì phế quản gốc phải to hơn, ngắn hơn và chạy dốc hơn",
            "Vì phổi phải không có phế quản",
            "Vì tim đẩy dị vật sang phải",
            "Vì phế quản trái bị đóng kín khi thở",
          ],
          c: 0,
          e: "Phế quản gốc phải gần như nối thẳng hướng khí quản nên dị vật dễ lọt vào.",
        },
        {
          q: "Khí quản được giữ luôn mở nhờ cấu trúc gì?",
          a: ["16–20 vòng sụn trong suốt hình chữ C", "Các van tĩnh mạch", "Cơ vân dày", "Xương sườn bọc quanh"],
          c: 0,
          e: "Các vòng sụn chữ C ngăn khí quản xẹp khi hít vào tạo áp suất âm.",
        },
      ],
    },
    {
      id: "ho-hap-phoi-co",
      chapterId: "c7",
      name: "Phổi, phế nang và cơ chế hô hấp",
      short: "Phổi phải 3 thùy – phổi trái 2 thùy, ~300 triệu phế nang trao đổi khí và nhịp thở của cơ hoành.",
      icon: "lungs",
      color: "#38bdf8",
      position:
        "Chiếm phần lớn khoang lồng ngực ở hai bên trung thất (tim nằm lệch trái trong khuyết tim của phổi trái), bọc ngoài bởi hai lá màng phổi và tựa đáy lên vòm cơ hoành.",
      function:
        "Thực hiện trao đổi khí O₂ và CO₂ qua màng phế nang – mao mạch (~70 m²) và điều hòa pH máu thông qua tốc độ thải CO₂.",
      structure: [
        "Phổi phải: lớn hơn một chút, có 3 thùy (trên, giữa, dưới) ngăn bởi 2 khe (khe ngang và khe chếch).",
        "Phổi trái: nhỏ hơn chút để nhường chỗ cho tim (khuyết tim), có 2 thùy (trên, dưới) ngăn bởi 1 khe chếch.",
        "Màng phổi: lá thành lót thành ngực, lá tạng bọc sát phổi; ở giữa là khoang màng phổi có áp suất âm và lớp dịch mỏng giúp phổi trượt êm và nở theo lồng ngực.",
        "Phế nang (~300–400 triệu túi khí): thành chỉ 1 lớp biểu mô dẹt áp sát mao mạch phổi; có chất diện hoạt (surfactant) giúp phế nang không bị xẹp.",
      ],
      howItWorks:
        "Hít vào là quá trình CHỦ ĐỘNG: cơ hoành co hạ xuống + cơ liên sườn ngoài kéo xương sườn lên → thể tích lồng ngực tăng → áp suất trong phổi giảm thấp hơn khí trời → không khí ùa vào. Thở ra bình thường là THỤ ĐỘNG: các cơ giãn ra, mô phổi đàn hồi thu lại đẩy khí ra ngoài.",
      example:
        "Khoang màng phổi giống như hai tấm kính ướt áp vào nhau: chúng trượt lên nhau rất dễ dàng nhưng kéo tách ra rất khó, nên khi lồng ngực giãn ra thì phổi buộc phải giãn theo.",
      keywords: ["phổi P 3 thùy – T 2 thùy", "màng phổi áp suất âm", "300 triệu phế nang", "surfactant", "cơ hoành & liên sườn"],
      related: ["ho-hap-duong-dan", "tuan-hoan-phoi", "co-dau-co-than"],
      selfCheck: [
        {
          q: "Số thùy của phổi phải và phổi trái lần lượt là?",
          a: ["Phổi phải 3 thùy, phổi trái 2 thùy", "Phổi phải 2 thùy, phổi trái 3 thùy", "Mỗi bên đều 3 thùy", "Mỗi bên đều 2 thùy"],
          c: 0,
          e: "Phổi trái chỉ có 2 thùy (trên, dưới) và có khuyết tim nhường chỗ cho tim.",
        },
        {
          q: "Trong động tác hít vào bình thường, thể tích lồng ngực tăng lên nhờ đâu?",
          a: [
            "Cơ hoành co hạ xuống và cơ liên sườn ngoài nâng xương sườn",
            "Cơ thẳng bụng co mạnh",
            "Phổi tự bơm khí từ tim",
            "Thanh quản đóng kín lại",
          ],
          c: 0,
          e: "Hít vào là quá trình chủ động nhờ co cơ hoành và cơ liên sườn ngoài.",
        },
        {
          q: "Vai trò của chất surfactant do tế bào phế nang tiết ra là gì?",
          a: ["Giảm sức căng bề mặt, chống xẹp phế nang", "Tiêu diệt vi khuẩn trong thực quản", "Vận chuyển oxy thay hồng cầu", "Làm cứng thành khí quản"],
          c: 0,
          e: "Thiếu surfactant (như ở trẻ sinh non) làm phế nang dễ xẹp gây suy hô hấp.",
        },
      ],
    },

    /* ==================== CHƯƠNG 8 · HỆ TIÊU HÓA ==================== */
    {
      id: "tieu-hoa-ong",
      chapterId: "c8",
      name: "Miệng, thực quản và dạ dày",
      short: "Khởi đầu ống tiêu hóa: nghiền cơ học, enzyme nước bọt, sóng nhu động thực quản và bể axit HCl của dạ dày.",
      icon: "digestive",
      color: "#f43f5e",
      position:
        "Đi từ khoang miệng (vùng đầu mặt) qua hầu và thực quản (chạy dọc trung thất sau khí quản, xuyên qua lỗ cơ hoành) xuống dạ dày nằm ở vùng thượng vị và hạ sườn trái trong ổ bụng.",
      function:
        "Tiếp nhận, cắt nghiền thức ăn; khởi đầu tiêu hóa tinh bột ở miệng; đẩy viên thức ăn xuống bụng bằng nhu động; tiết axit HCl diệt khuẩn và enzyme pepsin tiêu hóa bước đầu protein thành nhũ trấp.",
      structure: [
        "Khoang miệng: răng (32 răng vĩnh viễn cắt–nanh–nghiền), lưỡi (vị giác + nhào trộn) và 3 đôi tuyến nước bọt (mang tai, dưới hàm, dưới lưỡi — chứa enzyme amylase).",
        "Thực quản: ống cơ dài ~25 cm nối hầu với tâm vị dạ dày, có cơ thắt thực quản trên và dưới (chống trào ngược axit).",
        "Dạ dày (hình chữ J): 4 vùng chính — tâm vị (nơi thực quản đổ vào), đáy vị (vòm trên chứa khí), thân vị (phần lớn nhất) và hang–môn vị (đổ qua cơ thắt môn vị vào tá tràng).",
        "Thành dạ dày có 3 lớp cơ trơn (vòng, dọc, chéo) nhào trộn cực khỏe và lớp niêm mạc nhiều nếp gấp tiết chất nhầy bảo vệ, HCl và pepsinogen.",
      ],
      howItWorks:
        "Nhờ 3 lớp cơ trơn co bóp theo sóng, thức ăn ở dạ dày được nhào trộn với dịch vị (pH ~1,5–2) trong 2–4 giờ thành chất lỏng sệt gọi là nhũ trấp, sau đó cơ thắt môn vị mở từng đợt nhỏ đẩy vào tá tràng.",
      example:
        "Khi bạn nhai kỹ cơm trắng mà không nuốt ngay, bạn sẽ thấy vị ngọt nhẹ vì enzyme amylase trong nước bọt đã cắt tinh bột thành đường maltose ngay trong miệng.",
      keywords: ["3 đôi tuyến nước bọt", "nhu động thực quản", "tâm vị – đáy – thân – môn vị", "HCl & pepsin", "3 lớp cơ dạ dày"],
      related: ["tieu-hoa-ruot", "tieu-hoa-tuyen", "ho-hap-duong-dan"],
      selfCheck: [
        {
          q: "Thứ tự đúng các vùng của dạ dày từ trên xuống dưới là?",
          a: ["Tâm vị → Đáy vị → Thân vị → Hang & Môn vị", "Môn vị → Thân vị → Đáy vị → Tâm vị", "Đáy vị → Môn vị → Tâm vị → Thân vị", "Tá tràng → Tâm vị → Thân vị"],
          c: 0,
          e: "Thực quản đổ vào tâm vị; vòm phía trên là đáy vị; phần giữa là thân vị; cuối cùng là hang môn vị nối tá tràng.",
        },
        {
          q: "Enzyme amylase trong nước bọt bắt đầu phân giải chất nào?",
          a: ["Tinh bột (carbohydrate)", "Chất béo (lipid)", "Protein", "Axit nucleic"],
          c: 0,
          e: "Amylase nước bọt thủy phân tinh bột thành các chuỗi đường ngắn hơn ngay ở khoang miệng.",
        },
        {
          q: "Cấu trúc nào ngăn dịch axit dạ dày trào ngược lên thực quản?",
          a: ["Cơ thắt thực quản dưới (vùng tâm vị)", "Cơ thắt môn vị", "Van hồi–manh tràng", "Sụn nắp thanh môn"],
          c: 0,
          e: "Khi cơ thắt thực quản dưới giãn bất thường sẽ gây trào ngược dạ dày–thực quản (GERD).",
        },
      ],
    },
    {
      id: "tieu-hoa-ruot",
      chapterId: "c8",
      name: "Ruột non, ruột già và hấp thu",
      short: "Ruột non (~6 m) với hàng triệu nhung mao hấp thu gần hết dưỡng chất; ruột già (~1,5 m) thu hồi nước và tạo phân.",
      icon: "digestive",
      color: "#ec4899",
      position:
        "Cuộn gọn ở trung tâm ổ bụng (ruột non) và đóng khung xung quanh như hình chữ U ngược (ruột già: manh tràng ở hố chậu phải, lên, ngang, xuống, sigma và trực tràng ở vùng chậu).",
      function:
        "Ruột non hoàn tất tiêu hóa hóa học và hấp thu ~90% dưỡng chất vào máu và bạch huyết; ruột già tái hấp thu nước, điện giải, tổng hợp vitamin K/B nhờ hệ vi khuẩn cộng sinh và thải bã.",
      structure: [
        "Ruột non (~6 m, 3 đoạn): Tá tràng (hình chữ C ~25 cm, nhận dịch mật và dịch tụy), Hỗng tràng (hấp thu mạnh nhất) và Hồi tràng (nối ruột già qua van hồi–manh tràng).",
        "Bề mặt hấp thu ruột non tăng gấp ~600 lần nhờ 3 cấp độ: nếp vòng niêm mạc → nhung mao (villi, chứa mao mạch & mạch dưỡng chấp) → vi nhung mao ('bờ bàn chải').",
        "Ruột già (~1,5 m): Manh tràng (có ruột thừa bám vào), Kết tràng lên – ngang – xuống – sigma (có 3 dải cơ dọc và bướu kết tràng), Trực tràng và Ống hậu môn.",
      ],
      howItWorks:
        "Tại tá tràng, axit từ dạ dày được trung hòa bởi bicarbonat của dịch tụy, muối mật nhũ tương hóa mỡ và các enzyme cắt hoàn toàn tinh bột, đạm, béo. Đường đơn và axit amin đi qua mao mạch nhung mao vào tĩnh mạch cửa về gan; còn mỡ đi vào mạch dưỡng chấp (bạch huyết).",
      example:
        "Nếu trải phẳng toàn bộ nếp gấp, nhung mao và vi nhung mao của ruột non một người trưởng thành, diện tích bề mặt hấp thu có thể rộng tương đương một sân cầu lông/quần vợt (~200–250 m²).",
      keywords: ["tá – hỗng – hồi tràng", "nhung mao & vi nhung mao", "manh tràng & ruột thừa", "kết tràng 4 đoạn", "hấp thu nước & vitamin K"],
      related: ["tieu-hoa-ong", "tieu-hoa-tuyen", "tuan-hoan-he-thong"],
      selfCheck: [
        {
          q: "Ba đoạn của ruột non theo đúng thứ tự từ dạ dày đi xuống là?",
          a: ["Tá tràng → Hỗng tràng → Hồi tràng", "Hỗng tràng → Tá tràng → Hồi tràng", "Hồi tràng → Tá tràng → Hỗng tràng", "Manh tràng → Tá tràng → Kết tràng"],
          c: 0,
          e: "Tá tràng nối tiếp môn vị dạ dày, sau đó đến hỗng tràng và hồi tràng.",
        },
        {
          q: "Đoạn ruột nào đảm nhiệm phần lớn việc hấp thu dưỡng chất nhờ hệ thống nhung mao dày đặc?",
          a: ["Ruột non (đặc biệt hỗng tràng)", "Thực quản", "Dạ dày", "Trực tràng"],
          c: 0,
          e: "Hơn 90% chất dinh dưỡng và nước được hấp thu tại ruột non.",
        },
        {
          q: "Ruột thừa gắn vào phần nào của ruột già?",
          a: ["Manh tràng (hố chậu phải)", "Kết tràng ngang", "Kết tràng sigma", "Tá tràng"],
          c: 0,
          e: "Manh tràng là túi đầu tiên của ruột già ở hố chậu phải, nơi gắn ruột thừa.",
        },
      ],
    },
    {
      id: "tieu-hoa-tuyen",
      chapterId: "c8",
      name: "Gan, túi mật và tuyến tụy",
      short: "Nhà máy chuyển hóa lớn nhất cơ thể (gan), kho cô đặc mật (túi mật) và tuyến pha vừa tiết enzyme vừa tiết insulin (tụy).",
      icon: "liver",
      color: "#a855f7",
      position:
        "Gan nằm ngay dưới vòm cơ hoành bên phải (hạ sườn phải và thượng vị); túi mật áp sát mặt dưới gan; tuyến tụy nằm ngang sau dạ dày với đầu tụy ôm trong khung chữ C của tá tràng.",
      function:
        "Gan khử độc, tổng hợp protein huyết tương, dự trữ glycogen và tiết mật tiêu hóa mỡ; túi mật cô đặc và tống mật xuống tá tràng khi ăn bữa nhiều dầu mỡ; tụy tiết dịch tụy tiêu hóa cả 3 nhóm chất và hormone điều hòa đường huyết.",
      structure: [
        "Gan (~1,5 kg): thùy phải lớn, thùy trái nhỏ hơn ngăn bởi dây chằng liềm (cùng thùy vuông, thùy đuôi ở mặt tạng); nhận 2 nguồn máu (ĐM gan riêng + Tĩnh mạch cửa).",
        "Đường mật & Túi mật: tế bào gan tiết mật → ống gan phải/trái → ống gan chung ↔ ống túi mật (túi mật) → ống mật chủ đổ vào nhú tá lớn.",
        "Tụy (tuyến pha): phần ngoại tiết (98%, tiết amylase, lipase, trypsin và HCO₃⁻ vào tá tràng) và phần nội tiết (đảo tụy Langerhans tiết insulin hạ đường huyết, glucagon tăng đường huyết).",
      ],
      howItWorks:
        "Khi nhũ trấp giàu chất béo vào tá tràng, niêm mạc ruột tiết hormone kích thích túi mật co bóp tống mật qua ống mật chủ. Mật KHÔNG chứa enzyme tiêu hóa mà chứa muối mật để 'xé nhỏ' giọt mỡ lớn thành hạt li ti (nhũ tương hóa) giúp enzyme lipase của tụy dễ cắt.",
      example:
        "Gan giống như trạm hải quan kiểm soát mọi hàng hóa từ ruột non: đường dư được cất thành glycogen, chất độc (như rượu, thuốc) được biến đổi thành dạng vô hại rồi mới cho máu đi qua tĩnh mạch gan về tim.",
      keywords: ["gan 2 nguồn máu", "muối mật nhũ tương hóa", "túi mật", "tụy ngoại tiết & nội tiết", "insulin – glucagon"],
      related: ["tieu-hoa-ruot", "tieu-hoa-ong", "tuan-hoan-he-thong"],
      selfCheck: [
        {
          q: "Vai trò chính của dịch mật trong tiêu hóa là gì?",
          a: ["Nhũ tương hóa chất béo để enzyme lipase dễ phân giải", "Tiêu hóa tinh bột thành glucose", "Diệt vi khuẩn bằng HCl", "Tiết insulin vào máu"],
          c: 0,
          e: "Muối mật làm tăng diện tích tiếp xúc của giọt mỡ với nước và enzyme lipase.",
        },
        {
          q: "Vì sao tuyến tụy được gọi là 'tuyến pha'?",
          a: [
            "Vì vừa tiết dịch tụy vào tá tràng (ngoại tiết) vừa tiết insulin/glucagon vào máu (nội tiết)",
            "Vì nằm giữa gan và dạ dày",
            "Vì pha trộn máu động mạch và tĩnh mạch",
            "Vì chỉ hoạt động vào ban ngày",
          ],
          c: 0,
          e: "Đa số mô tụy tiết enzyme tiêu hóa qua ống tụy, còn các đảo tụy tiết hormone thẳng vào máu.",
        },
        {
          q: "Hai nguồn máu nuôi và đi qua gan là?",
          a: ["Động mạch gan riêng và tĩnh mạch cửa", "Động mạch chủ và tĩnh mạch phổi", "Động mạch thận và tĩnh mạch chủ", "Chỉ có động mạch gan"],
          c: 0,
          e: "Động mạch gan cung cấp oxy; tĩnh mạch cửa mang máu giàu dưỡng chất từ hệ tiêu hóa.",
        },
      ],
    },

    /* ==================== CHƯƠNG 9 · HỆ THẦN KINH VÀ TIẾT NIỆU ==================== */
    {
      id: "than-kinh-trung-uong",
      chapterId: "c9",
      name: "Não bộ, tủy sống và cung phản xạ",
      short: "Trung tâm chỉ huy với đại não 4 thùy, tiểu não giữ thăng bằng, thân não điều hòa tim–thở và tủy sống.",
      icon: "brain",
      color: "#fbbf24",
      position:
        "Hệ thần kinh trung ương nằm an toàn trong hộp sọ (não bộ) và ống sống (tủy sống kéo dài từ lỗ lớn xương chẩm tới ngang đốt sống L1–L2); từ đó tỏa ra 12 đôi dây sọ và 31 đôi dây thần kinh gai sống.",
      function:
        "Tiếp nhận thông tin giác quan, xử lý tư duy, trí nhớ, ngôn ngữ, điều khiển vận động có ý thức và tự động (nhịp tim, hô hấp, huyết áp) cũng như thực hiện các phản xạ bảo vệ nhanh.",
      structure: [
        "Đại não (~85% khối lượng não): hai bán cầu nối bởi thể chai; mỗi bán cầu chia 4 thùy — Trán (vận động, tư duy, nói), Đỉnh (cảm giác thân thể), Thái dương (thính giác, trí nhớ), Chẩm (thị giác).",
        "Gian não (đồi thị & vùng dưới đồi — điều hòa thân nhiệt, khát, ngủ, nội tiết), Thân não (trung não, cầu não, hành não — trung tâm sống còn điều hòa nhịp tim và thở).",
        "Tiểu não (nằm sau thân não): phối hợp động tác tinh tế, giữ thăng bằng và trương lực cơ.",
        "Tủy sống: chất xám hình chữ H ở trong (thân neuron), chất trắng ở ngoài; thực hiện cung phản xạ tủy (thụ thể → dây hướng tâm → trung khu tủy → dây ly tâm → cơ đáp ứng).",
      ],
      howItWorks:
        "Vỏ não điều khiển vận động nửa thân đối diện do các bó tháp bắt chéo ở hành não (bán cầu trái điều khiển tay chân phải). Khi bạn vô tình chạm tay vào vật nóng, cung phản xạ tủy co cơ rụt tay ngay lập tức trước khi tín hiệu kịp truyền lên vỏ não để bạn cảm thấy đau.",
      example:
        "Tổn thương vùng chẩm phía sau đầu có thể gây mờ hoặc mất thị lực dù mắt hoàn toàn khỏe mạnh, vì vỏ não thị giác nằm ở thùy chẩm.",
      keywords: ["4 thùy đại não", "tiểu não thăng bằng", "thân não (hành não)", "tủy sống chữ H", "cung phản xạ"],
      related: ["xuong-dau-cot-song", "he-dan-truyen", "tiet-nieu-than"],
      selfCheck: [
        {
          q: "Thùy nào của đại não xử lý chính thông tin thị giác?",
          a: ["Thùy chẩm", "Thùy trán", "Thùy thái dương", "Thùy đỉnh"],
          c: 0,
          e: "Thùy chẩm ở phía sau cùng của đại não là vùng vỏ não thị giác chính.",
        },
        {
          q: "Phần nào của não bộ phối hợp thăng bằng và độ mượt của động tác?",
          a: ["Tiểu não", "Hành não", "Thùy trán", "Tuyến yên"],
          c: 0,
          e: "Tiểu não nhận thông tin tư thế từ khớp/tai trong để điều chỉnh cử động nhịp nhàng.",
        },
        {
          q: "Trong tủy sống, chất xám và chất trắng sắp xếp thế nào?",
          a: ["Chất xám hình chữ H ở trong, chất trắng bao bên ngoài", "Chất trắng ở trong, chất xám ở ngoài", "Chỉ toàn chất xám", "Xếp ngẫu nhiên"],
          c: 0,
          e: "Ngược với đại não (vỏ xám ngoài, trắng trong), tủy sống có nhân chất xám hình chữ H ở trung tâm.",
        },
      ],
    },
    {
      id: "tiet-nieu-than",
      chapterId: "c9",
      name: "Thận, nephron và đường tiết niệu",
      short: "Hai quả thận lọc ~180 lít dịch mỗi ngày qua 2 triệu nephron để giữ cân bằng nước–muối và thải chất cặn.",
      icon: "kidney",
      color: "#14b8a6",
      position:
        "Hai thận hình hạt đậu nằm sau phúc mạc sát thành bụng sau, ngang mức T12–L3 (thận phải thường hơi thấp hơn thận trái vì có gan ở trên); nối xuống bàng quang trong tiểu khung qua hai ống niệu quản.",
      function:
        "Lọc máu loại bỏ urê, creatinin và thuốc; tái hấp thu nước, glucose, ion cần thiết; điều hòa huyết áp (hệ renin–angiotensin), pH máu và tiết hormone erythropoietin kích thích tủy xương tạo hồng cầu.",
      structure: [
        "Thận (~120–150 g mỗi bên): lớp vỏ thận (chứa cầu thận), lớp tủy thận (gồm các tháp thận hình nón hướng về nhú thận), đài thận nhỏ/lớn và bể thận.",
        "Nephron (~1 triệu đơn vị mỗi thận): Tiểu thể thận (búi mao mạch cầu thận + bao Bowman) → Ống lượn gần → Quai Henle → Ống lượn xa → Ống góp.",
        "Đường dẫn niệu: Niệu quản (2 ống dài ~25–30 cm có nhu động) → Bàng quang (túi cơ trơn chứa ~300–500 ml) → Niệu đạo.",
      ],
      howItWorks:
        "Mỗi ngày thận nhận 20–25% lưu lượng tim và lọc ra ~180 lít dịch lọc cầu thận, nhưng hơn 99% nước và toàn bộ glucose được ống thận tái hấp thu trở lại máu — chỉ còn ~1,5 lít nước tiểu cô đặc chảy xuống bể thận → niệu quản → bàng quang để bài xuất.",
      example:
        "Thận giống như nhà máy lọc nước thông minh: thay vì nhặt từng hạt bụi, nó lọc gần như toàn bộ phần dịch ra trước (180 L), rồi giữ lại những thứ tốt (nước, đường, muối) và chỉ bỏ đi ~1,5 L chất thải.",
      keywords: ["vỏ – tủy – bể thận", "1 triệu nephron", "cầu thận & bao Bowman", "tái hấp thu 99%", "niệu quản – bàng quang – niệu đạo"],
      related: ["tuan-hoan-he-thong", "mao-mach", "tieu-hoa-tuyen"],
      selfCheck: [
        {
          q: "Đơn vị cấu tạo và chức năng lọc máu cơ bản của thận là gì?",
          a: ["Nephron", "Phế nang", "Nhung mao", "Sarcomere"],
          c: 0,
          e: "Mỗi thận có khoảng 1 triệu nephron gồm cầu thận và hệ thống ống thận.",
        },
        {
          q: "Thứ tự đúng đường đi của nước tiểu từ thận ra ngoài cơ thể là?",
          a: ["Bể thận → Niệu quản → Bàng quang → Niệu đạo", "Bể thận → Niệu đạo → Bàng quang → Niệu quản", "Niệu quản → Bể thận → Bàng quang → Niệu đạo", "Bàng quang → Niệu quản → Bể thận → Niệu đạo"],
          c: 0,
          e: "Nước tiểu tập trung ở bể thận, theo hai niệu quản xuống bàng quang rồi ra ngoài qua niệu đạo.",
        },
        {
          q: "Vì sao thận phải thường nằm thấp hơn thận trái một chút?",
          a: ["Do gan lớn nằm ngay phía trên thận phải", "Do tim đè xuống thận phải", "Do thận phải nhỏ hơn một nửa", "Do dạ dày đẩy thận trái lên"],
          c: 0,
          e: "Thùy gan phải rất lớn ở hạ sườn phải khiến thận phải nằm thấp hơn thận trái khoảng 1–2 cm.",
        },
      ],
    },
  ],
};