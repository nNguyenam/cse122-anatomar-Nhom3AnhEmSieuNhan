# CREDITS — Ghi công & nguồn tài sản bên ngoài

AnatomAR sử dụng một số tài sản không do dự án tự tạo. Danh sách dưới đây liệt kê **từng tệp**,
**nguồn**, **giấy phép** và **cách dự án đã biến đổi** nó, để giảng viên và người đọc sau này
kiểm tra được.

---

## 1. Thư viện mã nguồn

| Thành phần | Phiên bản | Tác giả / Nguồn | Giấy phép | Cách dùng trong dự án |
|---|---|---|---|---|
| Three.js (`js/vendor/three.min.js`) | r128 | mrdoob và cộng sự — <https://threejs.org> | MIT | Lưu cục bộ làm bản dự phòng. Ưu tiên nạp qua CDN jsDelivr (`engine3d.js` → `loadVendor`), chỉ rơi về `js/vendor/` khi CDN lỗi hoặc mất mạng. |
| OrbitControls (`js/vendor/OrbitControls.js`) | r128 | baicaichenbao và cộng sự (three.js examples) | MIT | Xoay / zoom / pan cho mọi viewer 3D, có chặn vùng nhìn tối thiểu–tối đa. |
| GLTFLoader (`js/vendor/GLTFLoader.js`) | r128 | donmccurdy và cộng sự (three.js examples) | MIT | Nạp 9 tệp `.glb` trong `assets/models/`. |
| Font Be Vietnam Pro | — | Google Fonts (Owen Earl, EkType) | SIL Open Font License 1.1 | Nạp qua CDN `<link>` trong `index.html`; có stack font dự phòng khi ngoại tuyến. Không lưu tệp font trong repo. |

---

## 2. Mesh cơ thể người nguồn mở — `anatomy.glb`, `skeleton.glb`

| | |
|---|---|
| **Tệp** | `assets/models/anatomy.glb` (~25,1 MB, 467 cơ/gân), `assets/models/skeleton.glb` (~9,8 MB, 201 xương) |
| **Nguồn gốc** | [BodyParts3D](https://lifesciencedb.jp/bp3d/) — © The Database Center for Life Science (DBCLS), giấy phép [CC BY-SA 2.1 JP](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en) · [Z-Anatomy](https://www.z-anatomy.com/) — Gauthier Kervyn, giấy phép [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| **Chuyển thể** | Pipeline [BodyExplorer](https://github.com/JohanBellander/BodyExplorer) — MIT |
| **Sử dụng** | `js/shared/body3d.js` (trang `#/co-the-3d`) và `js/shared/map.js` (hình người mờ làm nền bản đồ) |
| **Biến đổi** | Chỉ đổi vật liệu (bán trong, màu, độ bóng) và bật/tắt theo lớp. Tên mesh gốc được giữ nguyên để tra metadata cơ trong `js/data/body3d.js`. |
| **Nghĩa vụ** | Đây là tác phẩm phái sinh theo giấy phép CC **ShareAlike** → nếu bạn phân phối lại hai tệp này, phải ghi công và giữ cùng nhóm giấy phép CC BY-SA. |
| **Lưu ý trung thực** | BodyParts3D dựng từ dữ liệu thể tích y khoa; đây là **mô hình giải phẫu giáo dục**, không phải scan của một bệnh nhân cụ thể. |

---

## 3. Bộ model "Model GP" — 7 tệp `.glb` do nhóm dự án cung cấp

| | |
|---|---|
| **Tệp** | `heart.glb` (~3,3 MB) · `lungs.glb` (~7,6 MB) · `brain.glb` (~3,2 MB) · `liver.glb` (~3,9 MB) · `kidney.glb` (~8,1 MB) · `stomach.glb` (~3,7 MB) · `cardiovascular.glb` (~47,4 MB, 676 mesh) |
| **Nguồn** | Nhóm dự án tự tải từ thư viện model ngoài (bộ mang tên **"Model GP"**) và cung cấp cho website. |
| **Giấy phép** | ⚠️ **Chưa được văn bản kèm theo xác nhận trong repo này.** Trước khi công khai rộng rãi, phải kiểm tra điều khoản của thư viện đã tải. Kế hoạch an toàn: xem `LICENSE`, mục "Khuyến nghị cho đồ án nộp trường". |
| **Sử dụng** | `#/tim-3d` và card 3D bài `#/bai-hoc/tim` (`heart.glb`) · chế độ **"Mạch máu thật"** trên `#/ban-do` (`cardiovascular.glb`) · trang **`#/co-quan-3d`** (cả 7 tệp) · mọi tệp khai báo tập trung trong bảng `SPECS` của `js/shared/models3d.js` |
| **Biến đổi** | **Không sửa lưới tam giác của tệp gốc.** Code chỉ: căn tỉ lệ/vị trí về khung nhìn; đổi màu – độ bóng – độ trong của vật liệu; bật/tắt mesh theo bộ lọc; vẽ thêm điểm nóng và hạt mô phỏng dòng máu **đè lên trên**. |
| **Tô lại màu** | `cardiovascular.glb` gốc tô theo **loại mạch** (động mạch phổi đỏ, tĩnh mạch phổi tím). Website recolour theo **hàm lượng oxy** (đỏ = giàu oxy, xanh = nghèo oxy) để khớp chú giải; sự khác biệt này được ghi ngay trong chú giải trang Bản đồ. |
| **Điểm nóng** | Chỉ gắn khi tệp có **tên node thật** chứng minh vị trí (`Right_atrium`, `Aortic_arch`, `Portal_vein`, `Renal_artery`…). Với model chỉ có 1 mesh tên `Object_n` (não, gan, thận, dạ dày, phổi), trang Thư viện cơ quan 3D hiển thị mô hình + mô tả chữ, **không tự bịa tọa độ cấu trúc**. |

---

## 4. Mô hình do dự án tự dựng bằng code (procedural)

Toàn bộ hình khối sau viết tay trong `js/shared/engine3d.js`, `illustrations3d.js`,
`heart3d.js`, `map.js` bằng geometry của Three.js — **thuộc quyền sở hữu của dự án**,
phỏng theo tài liệu tham khảo giải phẫu phổ thông, mang tính **sơ đồ giáo dục**:

- 8 minh họa bài học: thành động mạch, thành tĩnh mạch + van, mao mạch, thành phần máu,
  phổi & tuần hoàn phổi, vòng tuần hoàn, hệ dẫn truyền tim, sơ đồ hai vòng;
- mô hình tim dự phòng (dùng khi `heart.glb` không tải được — giao diện **đổi nhãn** thành
  "Mô hình sơ đồ dựng bằng Three.js" để không đánh lừa người xem);
- hạt mô phỏng dòng máu, điểm nóng, bảng chú giải.

---

## 5. Nội dung học liệu

Kiến thức giải phẫu – sinh lý hệ tuần hoàn biên soạn ở mức nhập môn cho sinh viên y năm nhất,
dựa trên kiến thức giáo trình chuẩn và tài liệu tham khảo liệt kê trong trang **Giới thiệu**
của website. Học liệu phục vụ **học tập**, **không** phải lời khuyên chẩn đoán hay điều trị.

---

## 6. Tài khoản demo

`sv@anatomar.vn` / `123456` (sinh viên) và `gv@anatomar.vn` / `123456` (giảng viên) là tài khoản
**mẫu cố ý đặt sẵn** trong `js/shared/store.js` để trình diễn luồng đăng nhập. Chúng **không phải**
thông tin đăng nhập thật, không liên kết tới tài khoản hay dữ liệu cá nhân nào. Toàn bộ dữ liệu
người dùng nằm trong `localStorage` của trình duyệt đang dùng.


## Đối chiếu vị trí giải phẫu

- [OpenStax Anatomy and Physiology](https://openstax.org/details/books/anatomy-and-physiology) cung cấp kiến thức vị trí và liên quan giải phẫu cho các thẻ nội tạng.
- [Z-Anatomy](https://www.z-anatomy.com/) và [mô hình đối chiếu](https://github.com/Liyucheng1997/242_lab-human-anatomy) được dùng để đối chiếu tên và hình học. Z-Anatomy được phân phối theo CC BY-SA 4.0. Xem [giấy phép](https://creativecommons.org/licenses/by-sa/4.0/).
- Nhãn được suy ra bằng đối chiếu hình học và có thể thiếu ở một số điểm. Các nhãn chưa khớp chỉ hiển thị vùng chung. Cần chuyên gia giải phẫu kiểm tra trước khi dùng làm tài liệu lâm sàng.

## Mô hình và bài học sinh sản, giác quan

- [MALE REPRODUCTIVE SYSTEM](https://sketchfab.com/3d-models/male-reproductive-system-17bdcd1c2e9046d1abde72eff5c2cd0d) của prabhatsharma8030, CC BY 4.0.
- [Female Reproductive System](https://sketchfab.com/3d-models/female-reproductive-system-c4d5e725198d4a1997c641d548bb20ce) của stanfordedtechteam, CC BY 4.0. Bản web giảm kết cấu PNG xuống tối đa 384 px.
- [OpenStax Anatomy and Physiology](https://openstax.org/details/books/anatomy-and-physiology) chương giác quan và hệ sinh sản là nguồn tham khảo nội dung. Sơ đồ SVG được vẽ ở mức khái niệm.


## Bổ sung — Ghi công mô hình và thành phần hiện tại

Danh sách bổ sung cho các tệp trong assets/models. Tên tác giả, nguồn và giấy phép dưới đây được đọc từ metadata nhúng trong từng tệp GLB; cần đối chiếu trang nguồn khi phân phối lại.

| Tệp | Tên mô hình và nguồn | Tác giả | Giấy phép |
|---|---|---|---|
| `alveoli.glb` | [Alveoli Model](https://sketchfab.com/3d-models/alveoli-model-bb1526fdcd204973ba5128b948eefc26) | odesypt <https://sketchfab.com/odesypt> | [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) |
| `arthrology.glb` | [Arthrology](https://sketchfab.com/3d-models/arthrology-a890d801336047d683d56d8bc676e894) | Z-Anatomy <https://sketchfab.com/Z-Anatomy> | [CC-BY-SA-4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `brain.glb` | [Brain](https://sketchfab.com/3d-models/brain-735ca31a3b22433281e6fa9606792faa) | maheshshinde777 <https://sketchfab.com/maheshshinde777> | [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) |
| `cardiovascular.glb` | [Reworked Cardiovascular System](https://sketchfab.com/3d-models/reworked-cardiovascular-system-430bb49dc4724fe48d86edd34af69597) | DendiExpress <https://sketchfab.com/dendiexpress> | [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) |
| `endocrine_system.glb` | [Endocrine System](https://sketchfab.com/3d-models/endocrine-system-b10f70cacb6946da851e5696291398a5) | brianj.seely <https://sketchfab.com/brianj.seely> | [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) |
| `female_reproductive_system.glb` | [Female Reproductive System](https://sketchfab.com/3d-models/female-reproductive-system-c4d5e725198d4a1997c641d548bb20ce) | stanfordedtechteam <https://sketchfab.com/stanfordedtechteam> | [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) |
| `female_reproductive_web.glb` | [Female Reproductive System](https://sketchfab.com/3d-models/female-reproductive-system-c4d5e725198d4a1997c641d548bb20ce) | stanfordedtechteam <https://sketchfab.com/stanfordedtechteam> | [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) |
| `heart.glb` | [heart](https://sketchfab.com/3d-models/heart-764e3bbc71664221bb123eef5c47fee8) | rbproduction160 <https://sketchfab.com/rbproduction160> | [CC-BY-NC-4.0](https://creativecommons.org/licenses/by-nc/4.0/) |
| `integumentary_system_1_uga.glb` | [Integumentary System 1 UGA](https://sketchfab.com/3d-models/integumentary-system-1-uga-5e623a0383824496bb6b61289b2eb4f2) | MorganMeeks <https://sketchfab.com/MorganMeeks> | [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) |
| `kidney.glb` | [Kidney](https://sketchfab.com/3d-models/kidney-3aef2741ea754fb486451292b87e159a) | lissiecowley <https://sketchfab.com/lissiecowley> | [CC-BY-NC-4.0](https://creativecommons.org/licenses/by-nc/4.0/) |
| `liver.glb` | [Liver](https://sketchfab.com/3d-models/liver-d0bce1a8e16a4b69b5b235e4248b2d19) | Errin Roy <https://sketchfab.com/errinroy> | [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) |
| `lungs.glb` | [Realistic Human Lungs](https://sketchfab.com/3d-models/realistic-human-lungs-ce09f4099a68467880f46e61eb9a3531) | neshallads <https://sketchfab.com/neshallads> | [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) |
| `lymphatic_system_an_overview.glb` | [Lymphatic_system_an_overview](https://sketchfab.com/3d-models/lymphatic-system-an-overview-7d152f1d196a424480c9f7269252e0cf) | paolo.voci <https://sketchfab.com/paolo.voci> | [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) |
| `male_reproductive_system.glb` | [MALE REPRODUCTIVE SYSTEM](https://sketchfab.com/3d-models/male-reproductive-system-17bdcd1c2e9046d1abde72eff5c2cd0d) | prabhatsharma8030 <https://sketchfab.com/prabhatsharma8030> | [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) |
| `myology.glb` | [Myology](https://sketchfab.com/3d-models/myology-31b40fd809b14665b93773936d67c52c) | Z-Anatomy <https://sketchfab.com/Z-Anatomy> | [CC-BY-SA-4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `neurology.glb` | [Neurology](https://sketchfab.com/3d-models/neurology-3bfe9ac6efd84555a311f8ea50dd174d) | Z-Anatomy <https://sketchfab.com/Z-Anatomy> | [CC-BY-SA-4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `pancreas.glb` | [Pancreas](https://sketchfab.com/3d-models/pancreas-393c64c5d3644a5ea9a598354ce6e749) | CAPTAAINRO <https://sketchfab.com/CAPTAAINRO> | [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) |
| `splanchnology.glb` | [Splanchnology](https://sketchfab.com/3d-models/splanchnology-5cfafb312f504815aa3fec55735607a6) | Z-Anatomy <https://sketchfab.com/Z-Anatomy> | [CC-BY-SA-4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `stomach.glb` | [Realistic Human Stomach](https://sketchfab.com/3d-models/realistic-human-stomach-e0f1952de7204654ba469c3e887a029b) | neshallads <https://sketchfab.com/neshallads> | [CC-BY-NC-4.0](https://creativecommons.org/licenses/by-nc/4.0/) |

### Điều kiện sử dụng mô hình

- CC BY 4.0 yêu cầu ghi công, liên kết giấy phép và nêu các thay đổi nếu có. CC BY-SA 4.0 còn yêu cầu áp dụng giấy phép tương thích cho phần tác phẩm chuyển thể được chia sẻ.
- heart.glb, kidney.glb và stomach.glb có giấy phép CC BY-NC 4.0 theo metadata. Cần xem xét điều kiện phi thương mại trước khi sử dụng hoặc phân phối.
- female_reproductive_web.glb là bản tối ưu từ female_reproductive_system.glb; kết cấu PNG được giảm xuống tối đa 384 px.
- Các mô hình phục vụ học tập. Nhãn và vị trí tương tác có thể mang tính xấp xỉ, cần kiểm tra chuyên môn khi dùng trong bối cảnh lâm sàng.

### Thư viện giải mã mô hình

- [Google Draco](https://github.com/google/draco) — Apache License 2.0. Bộ giải mã nằm trong js/vendor/draco; xem js/vendor/draco/DRACO-LICENSE.txt.
- [meshoptimizer](https://github.com/zeux/meshoptimizer) của Arseny Kapoulkine — MIT. Bộ giải mã js/vendor/meshopt_decoder.js hỗ trợ mô hình nén; xem js/vendor/meshoptimizer-LICENSE.md.

### Thành phần học tập của website

- Sơ đồ SVG và dữ liệu tương tác cơ thể: js/shared/study-diagrams.js, body-atlas.js, body-picking.js và các thành phần liên quan. Đây là sơ đồ phục vụ học tập, có thể giản lược cấu trúc.
- Bài học, câu hỏi và flashcard được tổ chức trong các mô-đun dữ liệu của website. Chatbot và giao diện đề xuất học liệu nằm tại js/shared/chatbot.js và js/shared/suggestions.js.
- Nguồn tham khảo kiến thức đã nêu ở trên gồm [OpenStax Anatomy and Physiology](https://openstax.org/details/books/anatomy-and-physiology) và [Z-Anatomy](https://www.z-anatomy.com/). Giấy phép của nội dung bên ngoài cần được kiểm tra theo từng tài sản.







                                                                                                         Nguyễn Hoàng Nam - Nguyễn Đức Nguyên - Nguyễn Công Sơn
