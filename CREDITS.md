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

## 6. Tham khảo cấu trúc

- Repo nhóm [khanhhuyen-ops/cse122-anatomar-team404](https://github.com/khanhhuyen-ops/cse122-anatomar-team404)
  — tham khảo **triết lý tổ chức thư mục** ở giai đoạn thiết kế; dự án không sao chép code.

---

## 7. Tài khoản demo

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
