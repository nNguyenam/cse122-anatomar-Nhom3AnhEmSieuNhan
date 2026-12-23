/* ============================================================
 * AnatomAR — FLASHCARDS: Ôn nhanh tên & vị trí cơ quan bằng thẻ lật
 * ------------------------------------------------------------
 * - Bao phủ 6 nhóm hệ cơ quan: Tuần hoàn, Cơ, Xương, Hô hấp,
 *   Tiêu hóa, Thần kinh & Tiết niệu.
 * - Thẻ lật 3D mượt mà (click hoặc Space), phím tắt mũi tên,
 *   trộn thẻ, lọc "Chưa thuộc", lưu tiến độ theo tài khoản.
 * ============================================================ */

window.Flashcards = (function () {
  const esc = (s) => window.Views.esc(s);

  const DECKS = [
    { id: "all", label: "Tất cả thẻ", icon: "✨", color: "#38bdf8" },
    { id: "tuan-hoan", label: "Hệ tuần hoàn", icon: "🫀", color: "#ff4d5e" },
    { id: "co", label: "Hệ cơ", icon: "💪", color: "#fb923c" },
    { id: "xuong", label: "Hệ xương", icon: "🦴", color: "#cbd5e1" },
    { id: "ho-hap", label: "Hệ hô hấp", icon: "🫁", color: "#0ea5e9" },
    { id: "tieu-hoa", label: "Hệ tiêu hóa", icon: "🍽️", color: "#ec4899" },
    { id: "than-kinh", label: "Hệ thần kinh", icon: "🧠", color: "#fbbf24" },
    { id: "tiet-nieu", label: "Hệ tiết niệu", icon: "🩺", color: "#60a5fa" },
    { id: "da", label: "Hệ da", icon: "🖐", color: "#fb923c" },
    { id: "bach-huyet", label: "Bạch huyết & miễn dịch", icon: "🟢", color: "#34d399" },
    { id: "sinh-san", label: "Hệ sinh sản", icon: "🧬", color: "#e879a9" },
    { id: "noi-tiet", label: "Hệ nội tiết", icon: "🧬", color: "#c084fc" },
  ];

  const CARDS = [
    /* --- HỆ TUẦN HOÀN --- */
    { id: "fc-tim", deck: "tuan-hoan", lesson: "tim", title: "Tim (4 buồng)",
      hint: "Cơ quan trung tâm hệ tuần hoàn",
      pos: "Trong trung thất giữa hai phổi, sau xương ức, đỉnh tim hướng xuống dưới lệch sang trái (~2/3 nằm bên trái).",
      fn: "Nửa phải bơm máu nghèo O₂ lên phổi; nửa trái bơm máu giàu O₂ đi nuôi toàn cơ thể (~100.000 nhịp/ngày).",
      tip: "Tâm thất trái có thành cơ dày nhất (~3× thất phải) để thắng sức cản vòng hệ thống." },
    { id: "fc-van-2-3-la", deck: "tuan-hoan", lesson: "tim", title: "Van hai lá & Van ba lá",
      hint: "Các van nhĩ – thất bên trong tim",
      pos: "Van ba lá nằm giữa nhĩ phải – thất phải; van hai lá (mitral) nằm giữa nhĩ trái – thất trái.",
      fn: "Cho máu chảy một chiều từ tâm nhĩ xuống tâm thất và đóng kín khi thất co (tạo tiếng tim 'thùm').",
      tip: "Nhớ nhanh: Phải 3 (ba lá) – Trái 2 (hai lá)." },
    { id: "fc-nut-sa", deck: "tuan-hoan", lesson: "he-dan-truyen", title: "Nút xoang nhĩ (SA)",
      hint: "Cấu trúc khởi phát nhịp tim",
      pos: "Thành tâm nhĩ phải, sát nơi tĩnh mạch chủ trên đổ vào.",
      fn: "Máy tạo nhịp tự nhiên phát 60–100 xung/phút, truyền qua nút nhĩ thất (AV), bó His và sợi Purkinje.",
      tip: "Khử cực nhĩ từ nút SA tạo nên sóng P trên điện tâm đồ (ECG)." },
    { id: "fc-dm-chu", deck: "tuan-hoan", lesson: "dong-mach", title: "Động mạch chủ",
      hint: "Mạch máu lớn nhất cơ thể",
      pos: "Xuất phát từ tâm thất trái, uốn thành quai động mạch chủ rồi đi xuống thành ngực và ổ bụng.",
      fn: "Phân phối máu giàu O₂ áp lực cao (~120/80 mmHg) tới não, chi và toàn bộ nội tạng.",
      tip: "Áo giữa rất dày, giàu sợi đàn hồi giúp duy trì dòng máu liên tục cả khi tim giãn." },
    { id: "fc-dm-tm-phoi", deck: "tuan-hoan", lesson: "tuan-hoan-phoi", title: "Động mạch phổi & Tĩnh mạch phổi",
      hint: "Ngoại lệ về màu máu trong hai vòng tuần hoàn",
      pos: "ĐM phổi rời thất phải lên phổi; 4 TM phổi rời hai phổi đổ vào tâm nhĩ trái.",
      fn: "ĐM phổi chở máu NGHÈO O₂ lên phổi; TM phổi chở máu GIÀU O₂ về tim trái.",
      tip: "Động mạch = rời tim, Tĩnh mạch = về tim (không phân biệt theo giàu hay nghèo O₂)." },
    { id: "fc-mao-mach", deck: "tuan-hoan", lesson: "mao-mach", title: "Mao mạch",
      hint: "Mạch máu nhỏ nhất (5–10 µm)",
      pos: "Đan thành lưới dày đặc bên trong hầu hết các mô (não, phổi, cơ, ruột, thận…).",
      fn: "Trao đổi O₂, CO₂, dưỡng chất và chất thải giữa máu và tế bào qua thành chỉ 1 lớp tế bào nội mô.",
      tip: "Dòng máu chảy chậm nhất và hồng cầu phải xếp hàng một để lách qua." },

    /* --- HỆ CƠ --- */
    { id: "fc-uc-don-chum", deck: "co", lesson: "co-dau-co-than", title: "Cơ ức-đòn-chũm",
      hint: "Cơ nổi rõ hai bên cổ",
      pos: "Chạy chéo từ xương ức và xương đòn lên bám vào mỏm chũm xương thái dương (sau tai).",
      fn: "Co một bên giúp xoay mặt sang bên đối diện; co hai bên giúp cúi gập cổ.",
      tip: "Quay mặt sang phải → cơ ức-đòn-chũm bên trái căng nổi lên." },
    { id: "fc-co-hoanh", deck: "co", lesson: "co-dau-co-than", title: "Cơ hoành",
      hint: "Vòm cơ ngăn cách hai khoang lớn của thân mình",
      pos: "Nằm ngang như mái vòm ở đáy lồng ngực, ngăn cách khoang ngực và khoang bụng.",
      fn: "Cơ hô hấp chính: khi co hạ vòm xuống dưới, tăng thể tích lồng ngực kéo khí vào phổi.",
      tip: "Chiếm 70–80% công hít vào bình thường; có 3 lỗ cho TM chủ dưới, thực quản và ĐM chủ đi qua." },
    { id: "fc-thanh-bung", deck: "co", lesson: "co-dau-co-than", title: "4 cơ thành bụng trước-bên",
      hint: "Nhóm cơ bảo vệ ổ bụng và gập thân",
      pos: "Mặt trước và hai bên thành bụng: thẳng bụng (giữa), chéo bụng ngoài, chéo bụng trong và ngang bụng.",
      fn: "Bảo vệ nội tạng ổ bụng, gập–xoay cột sống và tăng áp lực ổ bụng khi ho, rặn, thở gắng sức.",
      tip: "Các dải gân ngang chia cơ thẳng bụng thành '6 múi'." },
    { id: "fc-co-lung", deck: "co", lesson: "co-dau-co-than", title: "Cơ thang & Cơ lưng rộng",
      hint: "Hai cơ nông rộng nhất vùng lưng",
      pos: "Cơ thang phủ từ gáy–cổ tới giữa lưng và xương bả vai; cơ lưng rộng phủ vùng lưng dưới lên nách.",
      fn: "Cơ thang nâng, hạ, khép xương bả vai; cơ lưng rộng kéo cánh tay xuống dưới và ra sau.",
      tip: "Cơ lưng rộng (latissimus dorsi) giúp thực hiện động tác kéo xà, bơi lội." },
    { id: "fc-chop-xoay", deck: "co", lesson: "co-chi-tren", title: "Cơ Delta & 4 cơ Chóp xoay vai",
      hint: "Nhóm cơ bao quanh khớp vai",
      pos: "Cơ delta phủ ngoài mỏm vai; 4 cơ chóp xoay (trên gai, dưới gai, tròn bé, dưới vai) ôm sát bao khớp vai.",
      fn: "Cơ delta dạng cánh tay sang ngang; 4 cơ chóp xoay giữ chỏm xương cánh tay không bị trật khỏi ổ chảo.",
      tip: "Ghi nhớ 4 cơ chóp xoay (SITS): Supraspinatus – Infraspinatus – Teres minor – Subscapularis." },
    { id: "fc-nhi-tam-dau", deck: "co", lesson: "co-chi-tren", title: "Cơ nhị đầu & Tam đầu cánh tay",
      hint: "Cặp cơ đối vận điển hình của cánh tay",
      pos: "Nhị đầu ở mặt trước cánh tay; Tam đầu (3 đầu) ở mặt sau cánh tay bám xuống mỏm khuỷu.",
      fn: "Nhị đầu gấp khuỷu và ngửa cẳng tay; Tam đầu duỗi thẳng khớp khuỷu.",
      tip: "Cơ chỉ kéo chứ không đẩy → trước gấp, sau duỗi." },
    { id: "fc-tu-dau-gan-kheo", deck: "co", lesson: "co-chi-duoi", title: "Cơ tứ đầu đùi & Nhóm gân kheo",
      hint: "Hai khối cơ lớn nhất vùng đùi",
      pos: "Tứ đầu đùi (4 đầu) ở mặt trước đùi bám qua xương bánh chè; Gân kheo (3 cơ) ở mặt sau đùi.",
      fn: "Tứ đầu đùi duỗi khớp gối (đứng lên, đá bóng); Gân kheo (nhị đầu đùi, bán gân, bán màng) gấp gối và duỗi hông.",
      tip: "Cơ may chạy chéo mặt trước đùi là cơ dài nhất cơ thể." },
    { id: "fc-achilles", deck: "co", lesson: "co-chi-duoi", title: "Cơ bụng chân, Cơ dép & Gân Achilles",
      hint: "Khối cơ vùng cẳng chân sau",
      pos: "Mặt sau cẳng chân, hai cơ hợp lại thành gân gót (Achilles) bám vào xương gót.",
      fn: "Gấp lòng bàn chân (kiễng gót, bật nhảy) và ép tĩnh mạch sâu đẩy máu về tim (bơm cơ vân).",
      tip: "Gân Achilles là gân dày và khỏe nhất cơ thể; đối vận phía trước là cơ chày trước." },

    /* --- HỆ XƯƠNG --- */
    { id: "fc-xuong-truc-treo", deck: "xuong", lesson: "xuong-tong-quan", title: "206 xương: Bộ trục (80) & Bộ treo (126)",
      hint: "Phân chia tổng thể bộ xương người lớn",
      pos: "Bộ trục dọc trung tâm (sọ, cột sống, ức, sườn); Bộ treo ở đai vai, chi trên, đai chậu, chi dưới.",
      fn: "Nâng đỡ, bảo vệ não–tim–phổi, dự trữ 99% canxi và tạo tế bào máu ở tủy xương đỏ.",
      tip: "80 + 126 = 206 xương (trẻ sơ sinh ~270 xương rồi cốt hóa hợp nhất dần)." },
    { id: "fc-cot-song", deck: "xuong", lesson: "xuong-dau-cot-song", title: "Cột sống (7C · 12T · 5L · 5S · 4Co)",
      hint: "Trục xương lưng gồm 33–34 đốt sống",
      pos: "Từ nền sọ (C1) chạy dọc lưng xuống xương cùng và xương cụt, tạo ống sống chứa tủy sống.",
      fn: "Chịu tải, giảm chấn qua 4 đường cong sinh lý chữ S và bảo vệ tủy sống.",
      tip: "Mẹo nhớ số đốt sống theo giờ ăn: 7h sáng (C7) – 12h trưa (T12) – 5h chiều (L5)." },
    { id: "fc-xuong-uc-suon", deck: "xuong", lesson: "xuong-dau-cot-song", title: "Xương ức & 12 đôi xương sườn",
      hint: "Khung xương bảo vệ khoang ngực",
      pos: "Xương ức (cán–thân–mũi kiếm) nằm giữa ngực trước; 12 đôi xương sườn vòng từ cột sống ngực.",
      fn: "Bảo vệ tim–phổi và di động mở rộng lồng ngực khi hít vào.",
      tip: "Đôi 1–7: sườn thật; Đôi 8–10: sườn giả; Đôi 11–12: sườn cụt." },
    { id: "fc-quay-tru", deck: "xuong", lesson: "xuong-chi-tren", title: "Xương quay & Xương trụ (Cẳng tay)",
      hint: "Hai xương song song vùng cẳng tay",
      pos: "Ở tư thế giải phẫu: xương quay nằm phía NGOÀI (ngón cái), xương trụ nằm phía TRONG (ngón út).",
      fn: "Xương trụ giữ bản lề khuỷu (mỏm khuỷu); xương quay xoay bắt chéo giúp sấp–ngửa bàn tay.",
      tip: "Ghi nhớ: 'Quay ngoài – Trụ trong' (bắt mạch quay ở cổ tay phía ngón cái)." },
    { id: "fc-xuong-chau-dui", deck: "xuong", lesson: "xuong-chi-duoi", title: "Xương chậu, Xương đùi & Bánh chè",
      hint: "Các xương chịu lực vùng hông – đùi",
      pos: "Xương chậu (cánh chậu–ngồi–mu) tạo ổ cối khớp với chỏm xương đùi; xương bánh chè nằm trước khớp gối.",
      fn: "Xương đùi dài và khỏe nhất cơ thể; bánh chè nằm trong gân tứ đầu đùi giúp tăng lực duỗi gối.",
      tip: "Khớp hông có ổ cối sâu nên rất vững, khó trật hơn khớp vai." },
    { id: "fc-chay-mac", deck: "xuong", lesson: "xuong-chi-duoi", title: "Xương chày & Xương mác (Cẳng chân)",
      hint: "Hai xương cẳng chân",
      pos: "Xương chày to ở phía TRONG (tạo mắt cá trong); xương mác mảnh ở phía NGOÀI (tạo mắt cá ngoài).",
      fn: "Xương chày chịu trọng lực chính từ xương đùi truyền xuống; xương mác giữ khớp cổ chân.",
      tip: "Cạnh sắc sờ thấy ngay dưới da phía trước ống quyển là bờ trước xương chày." },

    /* --- HỆ HÔ HẤP --- */
    { id: "fc-nap-thanh-mon", deck: "ho-hap", lesson: "ho-hap-duong-dan", title: "Thanh quản & Sụn nắp thanh môn",
      hint: "Ngã tư đường thở và đường ăn ở cổ",
      pos: "Nằm ở phía trước cổ, ngay trên khí quản và trước hạ hầu.",
      fn: "Tạo âm thanh qua dây thanh âm; sụn nắp thanh môn đậy kín đường thở khi nuốt để chống sặc.",
      tip: "Sụn giáp của thanh quản nhô ra trước ở nam giới gọi là 'trái táo Adam'." },
    { id: "fc-khi-quan", deck: "ho-hap", lesson: "ho-hap-duong-dan", title: "Khí quản & Ngã ba Carina",
      hint: "Ống dẫn khí chính vào lồng ngực",
      pos: "Dài 10–12 cm chạy trước thực quản, chia đôi tại carina thành phế quản gốc phải và trái.",
      fn: "Dẫn khí liên tục nhờ 16–20 vòng sụn chữ C hở sau; lông chuyển quét bụi bẩn lên trên.",
      tip: "Phế quản gốc phải to, ngắn và dốc hơn → dị vật đường thở dễ rơi vào bên phải." },
    { id: "fc-phoi-phe-nang", deck: "ho-hap", lesson: "ho-hap-phoi-co", title: "Phổi (P 3 thùy – T 2 thùy) & Phế nang",
      hint: "Cơ quan trao đổi khí trong lồng ngực",
      pos: "Hai bên trung thất trong khoang màng phổi áp suất âm, tựa đáy lên cơ hoành.",
      fn: "~300 triệu phế nang trao đổi O₂ và CO₂ qua màng hô hấp (~70 m²); surfactant giữ phế nang không xẹp.",
      tip: "Phổi trái chỉ có 2 thùy và có khuyết tim để nhường chỗ cho mỏm tim lệch trái." },

    /* --- HỆ TIÊU HÓA --- */
    { id: "fc-da-day", deck: "tieu-hoa", lesson: "tieu-hoa-ong", title: "Dạ dày (Tâm – Đáy – Thân – Môn vị)",
      hint: "Túi chứa hình chữ J của ống tiêu hóa",
      pos: "Vùng thượng vị và hạ sườn trái dưới cơ hoành, nối thực quản (tâm vị) với tá tràng (môn vị).",
      fn: "Tiết axit HCl (pH 1,5–2) diệt khuẩn, enzyme pepsin cắt protein và nhào trộn bằng 3 lớp cơ trơn.",
      tip: "Cơ thắt thực quản dưới ở tâm vị đóng giữ axit không trào ngược lên thực quản." },
    { id: "fc-ruot-non", deck: "tieu-hoa", lesson: "tieu-hoa-ruot", title: "Ruột non (Tá – Hỗng – Hồi tràng)",
      hint: "Đoạn dài nhất (~6 m) của ống tiêu hóa",
      pos: "Cuộn ở trung tâm ổ bụng, bắt đầu từ tá tràng chữ C ôm đầu tụy tới van hồi–manh tràng.",
      fn: "Hoàn tất tiêu hóa và hấp thu ~90% dưỡng chất nhờ nếp vòng, nhung mao và vi nhung mao (~250 m²).",
      tip: "Đường và axit amin vào mao mạch → tĩnh mạch cửa về gan; mỡ vào mạch dưỡng chấp bạch huyết." },
    { id: "fc-ruot-gia", deck: "tieu-hoa", lesson: "tieu-hoa-ruot", title: "Ruột già (Manh tràng – Kết tràng – Trực tràng)",
      hint: "Đóng khung chữ U ngược quanh ruột non (~1,5 m)",
      pos: "Từ hố chậu phải (manh tràng & ruột thừa) đi lên, sang ngang, xuống trái, sigma và trực tràng.",
      fn: "Tái hấp thu nước, điện giải, tổng hợp vitamin K nhờ hệ vi khuẩn và tạo phân bài xuất.",
      tip: "Điểm đau ruột thừa kinh điển nằm ở hố chậu phải (vùng manh tràng)." },
    { id: "fc-gan-mat-tuy", deck: "tieu-hoa", lesson: "tieu-hoa-tuyen", title: "Gan, Túi mật & Tuyến tụy",
      hint: "Các tuyến tiêu hóa lớn đổ dịch vào tá tràng",
      pos: "Gan ở hạ sườn phải dưới cơ hoành; túi mật áp mặt dưới gan; tụy nằm ngang sau dạ dày.",
      fn: "Gan khử độc và tạo mật; túi mật cô đặc mật (muối mật nhũ tương hóa mỡ); tụy tiết enzyme + insulin/glucagon.",
      tip: "Gan nhận máu từ 2 nguồn: ĐM gan riêng (O₂) và Tĩnh mạch cửa (dưỡng chất từ ruột)." },

    /* --- THẦN KINH & TIẾT NIỆU --- */
    { id: "fc-dai-nao", deck: "than-kinh-nieu", lesson: "than-kinh-trung-uong", title: "Đại não (4 thùy: Trán – Đỉnh – Thái dương – Chẩm)",
      hint: "Phần lớn nhất (~85%) của não bộ trong hộp sọ",
      pos: "Hai bán cầu đại não nối nhau qua thể chai, chiếm phần trên và trước hộp sọ.",
      fn: "Trán: vận động & tư duy; Đỉnh: cảm giác; Thái dương: thính giác & trí nhớ; Chẩm: thị giác.",
      tip: "Bó tháp bắt chéo ở hành não nên bán cầu trái điều khiển vận động nửa thân phải." },
    { id: "fc-tieu-than-nao", deck: "than-kinh-nieu", lesson: "than-kinh-trung-uong", title: "Tiểu não, Thân não & Tủy sống",
      hint: "Các trung khu giữ thăng bằng, sinh tồn và phản xạ",
      pos: "Tiểu não ở hố sọ sau dưới thùy chẩm; thân não (hành não) nối xuống tủy sống trong ống sống (tới L1–L2).",
      fn: "Tiểu não giữ thăng bằng; hành não điều hòa nhịp tim & thở; tủy sống chữ H thực hiện cung phản xạ.",
      tip: "Ngược với đại não, tủy sống có chất xám hình chữ H nằm ở BÊN TRONG." },
    { id: "fc-than-nephron", deck: "than-kinh-nieu", lesson: "tiet-nieu-than", title: "Thận, Nephron & Đường tiết niệu",
      hint: "Hệ thống lọc máu ~180 lít dịch/ngày",
      pos: "Hai thận sau phúc mạc ngang T12–L3 (phải thấp hơn trái do gan), nối niệu quản xuống bàng quang.",
      fn: "~1 triệu nephron mỗi thận lọc chất thải, tái hấp thu >99% nước/đường, điều hòa huyết áp & tiết erythropoietin.",
      tip: "Đường đi nước tiểu: Bể thận → Niệu quản → Bàng quang → Niệu đạo." },
  ];

  CARDS.forEach(c => {
    if (c.deck === "than-kinh-nieu") c.deck = c.lesson === "tiet-nieu-than" ? "tiet-nieu" : "than-kinh";
  });
  const deckForChapter = {c9:"than-kinh",c11:"tiet-nieu",c12:"da",c13:"bach-huyet",c14:"noi-tiet",c15:"sinh-san"};
  (window.Curriculum?.added || []).forEach(l => l.diagramParts.forEach(p => {
    CARDS.push({id:"fc-"+l.id+"-"+p.id,deck:deckForChapter[l.chapterId],lesson:l.id,title:p.name,
      hint:l.name,pos:p.pos,fn:p.fn,tip:l.example});
  }));
  let state = {
    deck: "all",
    lesson: null,
    onlyUnknown: false,
    order: CARDS.map((c) => c.id),
    index: 0,
    flipped: false,
    viewMode: "study", // "study" | "grid"
  };

  function filteredCards() {
    const known = window.Store.getFlashcardKnown();
    const byId = Object.fromEntries(CARDS.map((c) => [c.id, c]));
    return state.order
      .map((id) => byId[id])
      .filter((c) => {
        if (!c) return false;
        if (state.lesson && c.lesson !== state.lesson) return false;
        if (state.deck !== "all" && c.deck !== state.deck) return false;
        if (state.onlyUnknown && known[c.id]) return false;
        return true;
      });
  }

  function deckMeta(deckId) {
    return DECKS.find((d) => d.id === deckId) || DECKS[0];
  }

  function render(lessonId) {
    const selected = lessonId && window.Store.getLesson(lessonId) ? lessonId : null;
    if (state.lesson !== selected) {
      state.lesson = selected; state.deck = "all"; state.index = 0; state.flipped = false;
    }
    const known = window.Store.getFlashcardKnown();
    const knownCount = CARDS.filter((c) => known[c.id]).length;
    const list = filteredCards();
    if (state.index >= list.length) state.index = Math.max(0, list.length - 1);
    const card = list[state.index] || null;
    const cardKnown = card ? Boolean(known[card.id]) : false;
    const dMeta = card ? deckMeta(card.deck) : DECKS[0];

    return `
    <div class="page-head reveal visible">
      <span class="page-kicker">Ghi nhớ nhanh · Thẻ lật 3D</span>
      <div class="flex-between" style="gap:12px;flex-wrap:wrap;">
        <h1 class="page-title" style="margin-bottom:0;">Flashcard tên &amp; vị trí cơ quan</h1>
        <div class="row-actions">
          <button type="button" class="btn btn-ghost btn-sm ${state.viewMode === "study" ? "active" : ""}" data-fc-mode="study">🃏 Học thẻ lật</button>
          <button type="button" class="btn btn-ghost btn-sm ${state.viewMode === "grid" ? "active" : ""}" data-fc-mode="grid">📑 Xem toàn bộ (${list.length})</button>
        </div>
      </div>
      <p class="page-desc" style="margin-top:8px;">Ôn nhanh tên gọi, vị trí giải phẫu và chức năng cốt lõi của ${CARDS.length} cấu trúc thuộc toàn bộ các hệ cơ quan. Bấm vào thẻ (hoặc phím <code>Space</code>) để lật mặt sau.</p>

      <div style="max-width:460px;margin-top:12px;">
        <div class="flex-between small muted" style="margin-bottom:5px;">
          <span>Đã thuộc ${knownCount}/${CARDS.length} thẻ</span>
          <span>${Math.round((knownCount / CARDS.length) * 100)}%</span>
        </div>
        <div class="progress-track"><div class="progress-fill green" style="width:${(knownCount / CARDS.length) * 100}%"></div></div>
      </div>
    </div>

    ${state.lesson ? `<p><a class="btn btn-ghost btn-sm" href="#/flashcard">Xem tất cả bộ thẻ</a> Ôn theo bài: ${esc(window.Store.getLesson(state.lesson).name)}</p>` : ""}
    <div class="fc-decks reveal visible" role="tablist" aria-label="Chọn hệ cơ quan ôn tập" ${state.lesson ? "hidden" : ""}>
      ${DECKS.map((d) => {
        const count = d.id === "all" ? CARDS.length : CARDS.filter((c) => c.deck === d.id).length;
        return `<button type="button" class="btn btn-ghost btn-sm fc-deck-btn ${state.deck === d.id ? "active" : ""}" data-fc-deck="${d.id}" style="--dc:${d.color}">${d.icon} ${esc(d.label)} <span class="fc-count">${count}</span></button>`;
      }).join("")}
    </div>

    <div class="fc-toolbar card reveal visible">
      <div class="row-actions">
        <label class="switch-row" style="align-items:center;">
          <input type="checkbox" id="fcOnlyUnknown" ${state.onlyUnknown ? "checked" : ""} />
          <span>Chỉ hiện thẻ chưa thuộc</span>
        </label>
      </div>
      <div class="row-actions">
        <button type="button" class="btn btn-ghost btn-sm" id="fcShuffle">🔀 Trộn thứ tự</button>
        <button type="button" class="btn btn-danger-ghost btn-sm" id="fcReset">↺ Đặt lại tiến độ</button>
      </div>
    </div>

    ${state.viewMode === "grid" ? renderGrid(list, known) : renderStudy(list, card, cardKnown, dMeta)}`;
  }

  function renderStudy(list, card, cardKnown, dMeta) {
    if (!card) {
      return `
      <div class="card empty-state reveal visible">
        <span class="empty-icon">🎉</span>
        <p style="margin-bottom:12px;">Bạn đã đánh dấu thuộc tất cả thẻ trong bộ lọc này!</p>
        <button type="button" class="btn btn-primary btn-sm" id="fcShowAll">Hiện lại tất cả thẻ</button>
      </div>`;
    }
    return `
    <div class="fc-stage-wrap reveal visible">
      <div class="fc-meta-bar">
        <span class="chip" style="border-color:${dMeta.color};color:${dMeta.color}">${dMeta.icon} ${esc(dMeta.label)}</span>
        <span class="small muted">Thẻ <b>${state.index + 1}</b> / ${list.length} ${cardKnown ? '<span class="chip chip-green" style="margin-left:6px;">✓ Đã thuộc</span>' : ""}</span>
      </div>

      <div class="fc-card-scene">
        <div class="fc-card ${state.flipped ? "flipped" : ""}" id="fcCard" tabindex="0" role="button" aria-pressed="${state.flipped}" aria-label="Thẻ flashcard ${esc(card.title)} — bấm để lật">
          <div class="fc-face fc-front" style="--fcc:${dMeta.color}">
            <span class="fc-face-kicker">MẶT TRƯỚC · TÊN CẤU TRÚC</span>
            <h2 class="fc-title">${esc(card.title)}</h2>
            <p class="fc-hint">${esc(card.hint)}</p>
            <div class="fc-prompt-pill">👆 Bấm thẻ (hoặc phím Space) để xem vị trí &amp; chức năng</div>
          </div>

          <div class="fc-face fc-back" style="--fcc:${dMeta.color}">
            <span class="fc-face-kicker">MẶT SAU · VỊ TRÍ &amp; CHỨC NĂNG</span>
            <h3 class="fc-back-title">${esc(card.title)}</h3>
            <div class="fc-back-grid">
              <div class="fc-back-block">
                <b>📍 Vị trí giải phẫu</b>
                <p>${esc(card.pos)}</p>
              </div>
              <div class="fc-back-block">
                <b>⚙️ Chức năng chính</b>
                <p>${esc(card.fn)}</p>
              </div>
              <div class="fc-back-tip">
                <b>💡 Mẹo nhớ nhanh:</b> ${esc(card.tip)}
              </div>
            </div>
            <div class="fc-back-footer">
              <a class="btn btn-ghost btn-sm" href="#/bai-hoc/${esc(card.lesson)}" data-fc-stop>📖 Đọc bài học liên quan →</a>
            </div>
          </div>
        </div>
      </div>

      <div class="fc-controls">
        <button type="button" class="btn btn-ghost" id="fcPrev">← Trước</button>
        <button type="button" class="btn btn-blue" id="fcFlip">🔄 Lật thẻ</button>
        <button type="button" class="btn ${cardKnown ? "btn-ghost" : "btn-primary"}" id="fcToggleKnown">
          ${cardKnown ? "↺ Đánh dấu cần ôn" : "✓ Đã thuộc thẻ này"}
        </button>
        <button type="button" class="btn btn-ghost" id="fcNext">Tiếp →</button>
      </div>
      <p class="small muted text-center mt-1" style="text-align:center;">Phím tắt: <code>←</code> / <code>→</code> chuyển thẻ · <code>Space</code> lật thẻ · <code>K</code> đánh dấu đã thuộc</p>
    </div>`;
  }

  function renderGrid(list, known) {
    if (!list.length) {
      return `<div class="card empty-state reveal visible"><span class="empty-icon">🎉</span>Không còn thẻ nào chưa thuộc trong nhóm này.</div>`;
    }
    return `
    <div class="grid grid-3 reveal visible">
      ${list.map((c, idx) => {
        const dMeta = deckMeta(c.deck);
        const isKnown = Boolean(known[c.id]);
        return `
        <div class="card card-hover fc-mini-card ${isKnown ? "known" : ""}" style="--fcc:${dMeta.color}">
          <div class="flex-between" style="margin-bottom:8px;">
            <span class="chip" style="border-color:${dMeta.color};color:${dMeta.color};font-size:0.72rem;">${dMeta.icon} ${esc(dMeta.label)}</span>
            <button type="button" class="btn btn-ghost btn-sm" data-fc-open="${idx}">Học thẻ →</button>
          </div>
          <h3 style="font-size:1rem;margin-bottom:6px;">${esc(c.title)}</h3>
          <p class="small mb-1"><b>📍 Vị trí:</b> <span class="muted">${esc(c.pos)}</span></p>
          <p class="small mb-0"><b>⚙️ Chức năng:</b> <span class="muted">${esc(c.fn)}</span></p>
        </div>`;
      }).join("")}
    </div>`;
  }

  function onKeyDown(e) {
    if (!location.hash.startsWith("#/flashcard") || state.viewMode !== "study") return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement && document.activeElement.tagName)) return;
    const list = filteredCards();
    if (!list.length) return;
    if (e.code === "Space" || e.key === " ") {
      e.preventDefault();
      state.flipped = !state.flipped;
      const cardEl = document.getElementById("fcCard");
      if (cardEl) {
        cardEl.classList.toggle("flipped", state.flipped);
        cardEl.setAttribute("aria-pressed", String(state.flipped));
      }
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      state.index = (state.index + 1) % list.length;
      state.flipped = false;
      window.App.rerender();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      state.index = (state.index - 1 + list.length) % list.length;
      state.flipped = false;
      window.App.rerender();
    } else if (e.key.toLowerCase() === "k") {
      const c = list[state.index];
      if (!c) return;
      const known = window.Store.getFlashcardKnown();
      window.Store.setFlashcardKnown(c.id, !known[c.id]);
      window.App.rerender();
    }
  }

  function mount() {
    document.removeEventListener("keydown", onKeyDown);
    document.addEventListener("keydown", onKeyDown);

    document.querySelectorAll("[data-fc-mode]").forEach((b) => {
      b.addEventListener("click", () => {
        state.viewMode = b.dataset.fcMode;
        window.App.rerender();
      });
    });

    document.querySelectorAll("[data-fc-deck]").forEach((b) => {
      b.addEventListener("click", () => {
        state.deck = b.dataset.fcDeck;
        state.index = 0;
        state.flipped = false;
        window.App.rerender();
      });
    });

    const unk = document.getElementById("fcOnlyUnknown");
    if (unk) {
      unk.addEventListener("change", () => {
        state.onlyUnknown = unk.checked;
        state.index = 0;
        state.flipped = false;
        window.App.rerender();
      });
    }

    const showAllBtn = document.getElementById("fcShowAll");
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        state.onlyUnknown = false;
        state.index = 0;
        window.App.rerender();
      });
    }

    const shuf = document.getElementById("fcShuffle");
    if (shuf) {
      shuf.addEventListener("click", () => {
        const arr = state.order.slice();
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        state.order = arr;
        state.index = 0;
        state.flipped = false;
        window.App.toast("Đã trộn ngẫu nhiên bộ thẻ!");
        window.App.rerender();
      });
    }

    const resetBtn = document.getElementById("fcReset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (!confirm("Đặt lại toàn bộ trạng thái đã thuộc của Flashcard?")) return;
        window.Store.resetFlashcards();
        state.index = 0;
        state.flipped = false;
        window.App.toast("Đã đặt lại tiến độ Flashcard.", "warn");
        window.App.rerender();
      });
    }

    const cardEl = document.getElementById("fcCard");
    if (cardEl) {
      cardEl.addEventListener("click", (e) => {
        if (e.target.closest("[data-fc-stop]")) return;
        state.flipped = !state.flipped;
        cardEl.classList.toggle("flipped", state.flipped);
        cardEl.setAttribute("aria-pressed", String(state.flipped));
      });
    }

    const list = filteredCards();
    const prevBtn = document.getElementById("fcPrev");
    const nextBtn = document.getElementById("fcNext");
    const flipBtn = document.getElementById("fcFlip");
    const knownBtn = document.getElementById("fcToggleKnown");

    if (prevBtn && list.length) {
      prevBtn.addEventListener("click", () => {
        state.index = (state.index - 1 + list.length) % list.length;
        state.flipped = false;
        window.App.rerender();
      });
    }
    if (nextBtn && list.length) {
      nextBtn.addEventListener("click", () => {
        state.index = (state.index + 1) % list.length;
        state.flipped = false;
        window.App.rerender();
      });
    }
    if (flipBtn && cardEl) {
      flipBtn.addEventListener("click", () => {
        state.flipped = !state.flipped;
        cardEl.classList.toggle("flipped", state.flipped);
        cardEl.setAttribute("aria-pressed", String(state.flipped));
      });
    }
    if (knownBtn && list.length) {
      knownBtn.addEventListener("click", () => {
        const cur = list[state.index];
        const known = window.Store.getFlashcardKnown();
        const nextVal = !known[cur.id];
        window.Store.setFlashcardKnown(cur.id, nextVal);
        if (nextVal && state.index < list.length - 1) state.index++;
        state.flipped = false;
        window.App.rerender();
      });
    }

    document.querySelectorAll("[data-fc-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.index = Number(btn.dataset.fcOpen) || 0;
        state.viewMode = "study";
        state.flipped = false;
        window.App.rerender();
      });
    });
  }

  function cleanup() {
    document.removeEventListener("keydown", onKeyDown);
  }

  return { render, mount, cleanup, CARDS, DECKS };
})();
