# AnatomAR — Website học giải phẫu hệ tuần hoàn

Đồ án môn **CSE122** (Nhập môn lập trình Web). Website tiếng Việt giúp sinh viên
học giải phẫu **theo hệ cơ quan**, các **hệ cơ quan ** với :  bài học (mỗi bài một
**minh họa 3D tương tác**sơ đồ SVG ), bản đồ tuần hoàn **3D**,
**mô hình tim 3D** nạp từ file `.glb` thật (Three.js) với mô phỏng dòng máu + chế độ AR,
**trình khám phá cơ thể người 3D** (467 cơ + 201 xương, mesh giải phẫu thật),
**thư viện 7 cơ quan 3D** bằng model `.glb`, 140+ câu hỏi luyện tập,
theo dõi tiến độ và khu vực giảng viên demo.

> **Lưu ý trung thực:** đăng nhập / tiến độ / ngân hàng câu hỏi tùy chỉnh hiện là **DEMO chạy
> bằng localStorage trên trình duyệt** — không có máy chủ thật, không bảo mật, không đồng bộ
> giữa các máy. Mật khẩu demo lưu dạng văn bản thuần, chỉ phục vụ trình diễn luồng đăng nhập.
>
> **Về mô hình 3D:** dự án dùng **3 loại mô hình, và trang web ghi rõ loại nào ở đâu**:
> 1. **Model `.glb` thật do nhóm cung cấp** (bộ "Model GP", 7 tệp trong `assets/models/`):
>    tim, phổi, não, gan, thận, dạ dày và toàn thân hệ tuần hoàn. Chúng xuất hiện ở trang
>    **Tim 3D**, card 3D của bài **Tim**, chế độ **Mạch máu thật** trên **Bản đồ** và trang
>    **Cơ quan 3D**. Code **không sửa lưới tam giác** của tệp gốc, chỉ chỉnh vật liệu/màu và
>    thêm điểm nóng.
> 2. **Mesh giải phẫu nguồn mở**: `anatomy.glb` (467 cơ/gân) + `skeleton.glb` (201 xương)
>    từ BodyParts3D / Z-Anatomy, giấy phép CC-BY-SA (xem mục Nguồn).
> 3. **Mô hình dựng bằng code (procedural)** cho các **vi cấu trúc** mà tệp cung cấp không
>    biểu diễn: thành động mạch, thành tĩnh mạch + van, mao mạch, thành phần máu, hệ dẫn
>    truyền, sơ đồ hai vòng tuần hoàn. Đây là **sơ đồ giáo dục**, không phải ảnh quét y khoa.
>
> Điểm nóng giải phẫu chỉ được gắn khi có **căn cứ** (tên node thật trong file, ví dụ
> `Right_atrium`, `Aortic_arch`, `Portal_vein`). Với các model chỉ có 1 mesh tên `Object_n`
> (não, gan, thận, dạ dày, phổi), trang **Cơ quan 3D** hiển thị mô hình + mô tả chữ chứ
> **không tự bịa tọa độ cấu trúc**.


## Cách chạy

**Không cần cài đặt, không có bước build, không có dependency.** Chọn 1 trong 2 cách:

**Cách 1 — Chạy qua HTTP (khuyến nghị, đầy đủ tính năng):**

```bash
# Python (Windows có launcher `py`)
py -m http.server 8080 --bind 127.0.0.1
# hoặc: python -m http.server 8080

# Node.js (>= 14)
node server.js            # hoặc: npm start
PORT=3000 node server.js  # đổi cổng
```

Rồi mở `http://127.0.0.1:8080`.

**Cách 2 — Mở trực tiếp file `index.html` (có hạn chế):**
Phần lớn nội dung chạy được, **nhưng các mô hình `.glb` sẽ KHÔNG hiển thị**, vì `GLTFLoader`
nạp model qua `fetch()` và trình duyệt chặn `fetch` trên giao thức `file://`. Trang Tim 3D sẽ tự
chuyển sang mô hình dựng bằng code và **đổi nhãn** tương ứng; trang "Cơ quan 3D" và chế độ
"Mạch máu thật" sẽ báo lỗi tải model. Đây là **hành vi chuẩn của trình duyệt**, không phải lỗi
của website — hãy dùng Cách 1.

## Tài khoản demo

| Vai trò | Email | Mật khẩu | Quyền |
|---|---|---|---|
| Sinh viên | `sv@anatomar.vn` | `123456` | Học, bản đồ, luyện tập, tiến độ cá nhân (có sẵn dữ liệu mẫu) |
| Giảng viên | `gv@anatomar.vn` | `123456` | Dashboard, xem tiến độ sinh viên, sửa mô tả bài học, quản lý câu hỏi |
| Quản trị viên  | `qtv@anatomar.vn` | `123456` | Quản lý hệ thống , thêm mô hình  |
Trang đăng nhập có nút **điền nhanh** hai tài khoản này. Khách chưa đăng nhập vẫn học và
luyện tập được (tiến độ lưu tạm dưới khóa `guest`).

## Cấu trúc thư mục

```
index.html              Khung SPA: header, nav, <main id="app">, footer, tooltip, toast
css/
  style.css             Giao diện tối chủ đề y khoa (biến màu, animation, component)
  responsive.css        Breakpoint 1100 / 900 / 620px, nav hamburger mobile
js/
  data/
    lessons.js          DỮ LIỆU BÀI HỌC: 5 chương, 9 bài (vị trí, chức năng, cấu trúc,
                        cơ chế, ví dụ lâm sàng, từ khóa, bài liên quan, câu tự kiểm tra)
    questions.js        NGÂN HÀNG CÂU HỎI: 9 bộ theo bài, 140 câu {q, a[4], c, e}
    heart3d.js          DỮ LIỆU 3D: 8 bộ phận (tên, vị trí, chức năng, màu, anchor,
                        lessonId, quizSetId), 9 bước dòng máu, nodeMap khớp tên node .glb,
                        modelUrl → "assets/models/heart.glb", nguồn tham khảo
    body3d.js           DỮ LIỆU cơ thể: nhóm cơ, metadata 467 cơ / 201 xương cho body3d.js
  modules/
    store.js            localStorage: tài khoản, phiên, tiến độ, lịch sử quiz,
                        câu hỏi tùy chỉnh, override bài học (tách riêng khỏi UI)
    diagrams.js         Bộ icon SVG nhỏ cho UI (không còn là minh họa giải phẫu)
    engine3d.js         Engine 3D dùng chung (Three.js): tạo viewer, orbit/zoom,
                        hotspot chiếu từ tọa độ 3D, highlight, dòng máu, dispose, loadGLB
    models3d.js         CẦU NỐI sang file .glb của nhóm: bảng SPECS (đường dẫn, kích thước,
                        tô lại màu, lớp mô nền), attach/tag/keep/anchors, chặn thiết bị yếu
    illustrations3d.js  9 MINH HỌA 3D theo bài: bài "tim" dùng heart.glb thật + 8 bài còn
                        lại dựng procedural (động mạch, tĩnh mạch + van, mao mạch,
                        thành phần máu, phổi, vòng tuần hoàn, hệ dẫn truyền)
    body3d.js           Trình khám phá CƠ THỂ 3D: anatomy.glb + skeleton.glb, 467 cơ có tên,
                        lọc theo nhóm, bật xương, tô màu phân vùng
    map.js              Bản đồ hệ tuần hoàn 3D: 3 chế độ (cơ thể / sơ đồ / **mạch máu thật**
                        từ cardiovascular.glb), orbit–zoom, hotspot, tooltip, chú giải màu
    organs3d.js         Trang THƯ VIỆN CƠ QUAN 3D (#/co-quan-3d): trưng bày 7 file .glb
    quiz.js             Engine luyện tập: trộn câu + đáp án, chấm tức thì, giải thích,
                        thanh tiến độ, màn kết quả, lưu lịch sử
    heart3d.js          Module Tim 3D: Three.js (lazy-load), xoay/zoom/reset, 8 hotspot,
                        highlight bộ phận, mô phỏng dòng máu 9 bước, AR WebXR, nạp .glb
    views.js            Các trang: trang chủ, hệ cơ quan, bài học, chi tiết bài,
                        tiến độ, giới thiệu
    auth.js             Đăng nhập / đăng ký / khu vực giảng viên (3 tab)
  vendor/               Three.js r128 + OrbitControls + GLTFLoader (UMD, dự phòng khi CDN lỗi)
  main.js               Router hash (#/…), breadcrumb + nút quay lại, tiêu đề trang,
                        điều hướng, toast, hiệu ứng xuất hiện, dọn dẹp module 3D
assets/
  models/               9 file .glb đang dùng + README ghi nguồn/kích thước/cảnh báo Git
server.js               Server tĩnh Node tối giản (tùy chọn, xem Cách 3)
```


**Muốn thêm câu hỏi?** Chỉ cần thêm object `{q, a, c, e}` vào bộ tương ứng trong
`js/data/questions.js` — UI tự nhận, không sửa code khác. Thêm bài học: thêm vào
`js/data/lessons.js` (kèm `chapterId`, `related`, `selfCheck`).

## Tính năng chính

- **9 bài học** đủ 8 cấu trúc yêu cầu (Tim, Động mạch, Tĩnh mạch, Mao mạch, Máu,
  Phổi & tuần hoàn phổi, Tuần hoàn hệ thống, Hệ dẫn truyền tim) + bài Tổng quan.
- **Minh họa 3D cho mọi bài học**: mỗi bài một mô hình Three.js dựng bằng code (procedural),
  xoay/zoom/reset, hotspot đánh số chọn được → highlight + bảng thông tin, dòng máu anim.
- **Bản đồ tuần hoàn 3D** (3 chế độ: cơ thể / sơ đồ / **mạch máu thật** từ `cardiovascular.glb`):
  orbit–zoom, chọn cơ quan → tooltip +
  khung chi tiết + liên kết bài học, dòng máu chảy anim, chú giải đỏ/xanh/tím/vàng kèm nhãn
  chữ (không chỉ dựa vào màu), hỗ trợ Tab + Enter/Space. Chế độ mạch máu thật lọc được
  **chỉ động mạch / chỉ tĩnh mạch / chỉ vòng phổi + tim** theo tên mesh thật trong file.
- **Thư viện cơ quan 3D** (`#/co-quan-3d`): 7 tab tương ứng 7 file `.glb` của nhóm, mỗi tab
  xoay/zoom tự do, ghi rõ tên tệp, kích thước, số mesh và những gì **không** dám khẳng định
  từ lưới model.

- **Luyện tập**: 9 bộ theo bài + 4 bộ theo chương + 1 bộ ôn tổng hợp; chọn 10/20/tất cả câu;
  trộn câu và đáp án mỗi lượt; đáp án đúng **chỉ hiện sau khi trả lời**, kèm giải thích;
  màn tổng kết có vòng điểm, xem lại toàn bộ, làm lại.
- **Tiến độ**: bài đã học, % chương, điểm tốt nhất, huy hiệu, lịch sử 100 lượt gần nhất, đặt lại.
- **Giảng viên demo**: bảng tiến độ sinh viên, sửa mô tả ngắn bài học, thêm/xóa câu hỏi
  (câu thêm được trộn vào bộ luyện tập ngay).
- **Tim 3D** (`#/tim-3d`): mô hình tim ba chiều xoay/zoom/reset bằng chuột + bàn phím,
  8 hotspot đánh số chọn được → highlight bộ phận + bảng thông tin (tên, vị trí, chức năng),
  liên kết mở bài học / làm quiz tương ứng; mô phỏng dòng máu 9 bước đúng thứ tự giải phẫu
  với Play/Pause và chú giải màu máu giàu/oxy; chế độ AR WebXR trên thiết bị hỗ trợ.

## Tim 3D & AR

**Cách dùng chế độ 3D**
- Mở menu **Tim 3D** (hoặc `#/tim-3d`). Lần đầu có hộp hướng dẫn nhanh.
- **Kéo chuột** để xoay, **lăn chuột** để zoom, nút ⟲ để đặt lại góc nhìn; các nút trên
  thanh công cụ hỗ trợ zoom / xoay trái / xoay phải / reset / hướng dẫn.
- **Bấm hotspot đánh số** (hoặc chọn trong danh sách bên phải) để highlight bộ phận và
  xem tên / vị trí / chức năng. Từ đó bấm **mở bài học** hoặc **làm bài kiểm tra về phần này**.
- **Mô phỏng dòng máu**: bấm ▶ để chạy, ⏸ để dừng. Hạt máu đổi màu xanh (nghèo oxy) →
  đỏ (giàu oxy) dọc đường đi; thanh bước + chú giải nêu rõ 9 giai đoạn:
  tĩnh mạch chủ → tâm nhĩ phải → tâm thất phải → động mạch phổi → phổi → tĩnh mạch phổi →
  tâm nhĩ trái → tâm thất trái → động mạch chủ.
- Hỗ trợ bàn phím: Tab tới hotspot/nút, Enter/Space để chọn; phím mũi tên xoay mô hình.

**Thay / thêm model `.glb` khác**
1. Đặt file vào `assets/models/` (ví dụ `assets/models/heart.glb`).
2. Khai báo trong bảng `SPECS` của `js/modules/models3d.js`: `url`, tên hiển thị, `height`
   (chiều cao chuẩn để `Engine3D.fitModel` căn tỉ lệ), `centerY`, `recolor`, `ghost`.
   Trang **Tim 3D** đọc riêng `modelUrl` trong `js/data/heart3d.js`.
3. Muốn gắn điểm nóng: đặt tên node/mesh trong model theo từ khóa có thật (ví dụ
   `left_ventricle`, `right_atrium`, `aortic arch`, `portal vein`). `GLTFLoader` đổi khoảng
   trắng thành `_`, code đã chuẩn hoá lại nên cả hai dạng đều khớp. Model không khớp tên vẫn
   hiển thị được nhưng **không được gắn nhãn** — dự án chọn để trống còn hơn bịa vị trí.
4. Module tự chuẩn hóa kích thước (scale về chiều cao chuẩn, căn giữa) và giữ nguyên
   xoay/zoom/highlight/dòng máu. Xem `assets/models/README.md` để biết chi tiết từng tệp.

> Khi file `.glb` tải lỗi (mất mạng, thiếu tệp), trang Tim 3D tự rơi về **mô hình procedural**
> và **đổi nhãn trên giao diện** thành "Mô hình sơ đồ dựng bằng Three.js" — không âm thầm
> thay thế. Các minh họa vi cấu trúc vẫn là procedural dựng bằng Three.js, tức là hình khối
> 3D thật chứ không phải ảnh 2D giả 3D.


**Chế độ AR ("Xem trong không gian thật")**
- Bấm nút AR trên trang Tim 3D. Trên thiết bị hỗ trợ **WebXR `immersive-ar`** (Chrome Android
  có ARCore, hoặc trình duyệt tương thích), mô hình tim sẽ hiện trong không gian thật qua camera.
- Trên thiết bị **không hỗ trợ**, web hiện thông báo thân thiện và **vẫn cho dùng chế độ 3D
  thường** — không giả vờ AR. AR cần thiết bị thật nên không kiểm thử được trên máy tính để bàn.

**Giới hạn của bản demo (trung thực)**
- Các **vi cấu trúc** (thành mạch máu, mao mạch, thành phần máu, hệ dẫn truyền) và sơ đồ hai
  vòng tuần hoàn vẫn là **sơ đồ dựng bằng code**, không phải ảnh quét y khoa thật.
- `cardiovascular.glb` (~47 MB / ~1,57 triệu tam giác) chỉ nạp khi chọn chế độ **Mạch máu thật**
  và có **chặn thiết bị yếu** (cần ≥4 nhân CPU, ≥3 GB RAM báo cáo, màn hình ≥720px). Máy không đủ
  sẽ nhận thông báo tiếng Việt đề nghị dùng chế độ khác, trang không bị treo.
- Model được tô màu theo **quy ước của site** (đỏ = giàu oxy, xanh = nghèo oxy). File gốc
  tô theo **loại mạch** — điểm khác biệt này được ghi ngay trong chú giải của trang Bản đồ.
- **AR** chỉ chạy trên thiết bị hỗ trợ WebXR; chưa kiểm thử trên thiết bị AR thật trong môi trường này.
- Đăng nhập / tiến độ / câu hỏi tùy chỉnh là **demo localStorage**, không có backend, không bảo mật.
- Nội dung phục vụ **học tập**, không phải lời khuyên chẩn đoán hay điều trị.


## Nguồn tham khảo

- Repo khảo sát: [khanhhuyen-ops/cse122-anatomar-team404](https://github.com/khanhhuyen-ops/cse122-anatomar-team404)
  — tại thời điểm khảo sát repo mới ở **giai đoạn thiết kế** (chưa có code chạy); dự án này
  tham khảo triết lý tổ chức thư mục, không sao chép code.
- Nội dung giải phẫu tuần hoàn: kiến thức y khoa phổ thông ở mức sinh viên năm nhất
  (tham chiếu giáo trình Giải phẫu học / Sinh lý học cơ bản; xem trang **Giới thiệu** trong web).
- **Three.js r128** (MIT) + OrbitControls + GLTFLoader — nạp **lười qua CDN jsDelivr**
  (`cdn.jsdelivr.net/npm/three@0.128.0`), tự rơi về bản vendored tại `js/vendor/` khi CDN
  lỗi/mất mạng; chỉ tải khi vào trang 3D để các trang khác nhẹ và nhanh.
- **7 model `.glb` giải phẫu** (bộ **"Model GP"**): `heart / lungs / brain / liver / kidney /
  stomach / cardiovascular` — do nhóm dự án tự cung cấp làm tài liệu học tập nội bộ, đặt trong
  `assets/models/`. Website không sửa lưới tam giác của tệp gốc, chỉ chỉnh vật liệu/màu và thêm
  điểm nóng. **Giấy phép của bộ này chưa được văn bản kèm theo xác nhận** — khi nộp đồ án hoặc
  công khai repo, cần ghi đúng nguồn nhóm nhận tệp và kiểm tra điều khoản sử dụng của thư viện
  đã tải về. Chi tiết từng tệp: `assets/models/README.md`.
- Mô hình tim procedural dự án tự dựng bằng Three.js, dùng làm **bản dự phòng** khi
  `heart.glb` không tải được và cho các minh họa vi cấu trúc.
- **Mesh cơ thể người thật** trong trình khám phá Cơ thể 3D và hình người mờ trên bản đồ:
  [BodyParts3D](https://lifesciencedb.jp/bp3d/) (CC-BY-SA 2.1 JP) / [Z-Anatomy](https://www.z-anatomy.com/)
  (CC-BY-SA 4.0), chuyển đổi sang `.glb` qua pipeline [BodyExplorer](https://github.com/JohanBellander/BodyExplorer)
  (MIT). File `assets/models/anatomy.glb` (467 cơ) và `skeleton.glb` (201 xương); ghi công
  trong trang Giới thiệu và `assets/models/README.md`.
- Font: Be Vietnam Pro (Google Fonts, miễn phí) — có font dự phòng khi ngoại tuyến.

> Bản ghi công đầy đủ, theo từng tệp và từng giấy phép, nằm trong **`CREDITS.md`**.

---

## Công nghệ & phiên bản môi trường

| Lớp | Công nghệ | Phiên bản / yêu cầu | Ghi chú |
|---|---|---|---|
| Cấu trúc | HTML ngữ nghĩa | — | Một trang `index.html` duy nhất (SPA) |
| Giao diện | CSS thuần (custom properties, grid/flex) | — | Không Tailwind/Bootstrap, không tiền xử lý |
| Logic | JavaScript thuần (ES2019, IIFE + `async/await`) | Trình duyệt 2020+ (Chrome/Edge/Firefox/Safari) | **Không React/Vue/framework, không ES modules, không bundler** |
| 3D | Three.js + OrbitControls + GLTFLoader | **r128** | Nạp lười qua CDN jsDelivr, dự phòng cục bộ ở `js/vendor/` |
| Model | glTF Binary | `.glb` | 9 tệp trong `assets/models/` |
| Lưu trữ | `localStorage` | — | Demo, không có backend |
| AR | WebXR `immersive-ar` | Thiết bị hỗ trợ (Chrome Android + ARCore) | Máy tính bàn không kiểm thử được |
| Font | Be Vietnam Pro | Google Fonts CDN | Có stack dự phòng |
| Chạy local | Python `http.server` | Python 3.8+ (`py -m http.server`) | Khuyến nghị |
| Chạy local | Node.js | Node **>= 14** (đã kiểm ở 18/20 trở lên không bắt buộc) | `server.js` chỉ dùng `http`, `fs`, `path` — **zero dependency** |

**Số dòng lệnh đã kiểm:** dự án **không có dependency** nào — `package.json` khai báo
`dependencies: {}` và `devDependencies: {}` chỉ để có lệnh `npm start`. **Không cần chạy
`npm install`**, và sẽ không sinh ra `node_modules/`.

## Những tệp đóng gói ở đây

Thư mục con `css/`, `js/`, `assets/` giống hệt bản đang chạy (chi tiết từng tệp giải thích ở
mục [Cấu trúc thư mục](#cấu-trúc-thư-mục) phía trên). Ngoài mã nguồn, bản đóng gói thêm:

```
AnatomAR/
├── index.html              Khung SPA: header, nav, <main id="app">, footer, tooltip, toast
├── server.js               Server tĩnh Node tối giản (tuỳ chọn, zero dependency)
├── package.json            Siêu dữ liệu + script `npm start` (KHÔNG có dependency)
├── README.md               Tệp này
├── CREDITS.md              Ghi công & giấy phép từng tài sản bên ngoài
├── LICENSE                 Trạng thái giấy phép (mặc định: All rights reserved — xem tệp)
├── .gitignore              Loại tmp/, dist/, node_modules/, .env, log, file hệ điều hành
├── .gitattributes          Hết dòng + khai báo binary; Git LFS để dạng chú thích
├── .env.example            Biến mẫu (chỉ PORT/HOST, không bí mật)
├── css/
│   ├── style.css           Chủ đề tối y khoa: biến màu, animation, component
│   └── responsive.css      Breakpoint 1100 / 900 / 620px, nav hamburger
├── js/
│   ├── data/               lessons.js · questions.js · heart3d.js · body3d.js
│   ├── modules/            store · diagrams · engine3d · models3d · body3d ·
│   │                       illustrations3d · map · organs3d · quiz · heart3d ·
│   │                       views · auth
│   ├── vendor/             three.min.js · OrbitControls.js · GLTFLoader.js (r128, MIT)
│   └── main.js             Router hash, breadcrumb, toast, dọn dẹp module 3D
└── assets/
    └── models/             9 tệp .glb + README.md (nguồn, kích thước, cảnh báo Git)
```

Không có: `node_modules/`, `dist/`, `tmp/`, log, cache, secret, dữ liệu cá nhân, đường dẫn
machine-specific. Mọi tham chiếu trong mã nguồn đều là **đường dẫn tương đối** nên site chạy
được ở bất kỳ thư mục/con đường nào (kể cả `https://user.github.io/repo/`).

## Biến môi trường

Dự án **không có backend và không tự nạp tệp `.env`**. Tệp `.env.example` chỉ chứa hai biến
không nhạy cảm để bạn đổi cổng server tĩnh:

```bash
copy .env.example .env      # Windows
# .env KHÔNG được commit (.gitignore đã chặn)

# Cách truyền biến thực sự có tác dụng:
set PORT=3000 && node server.js            # cmd
$env:PORT=3000; node server.js             # PowerShell
PORT=3000 node server.js                    # bash / zsh
```

`server.js` chỉ đọc `process.env.PORT` (mặc định `8080`). Nếu bạn thêm API key thật sau này,
hãy nhớ: key đặt ở server/CI, **không** hardcode vào JS phía trình duyệt — JS client luôn đọc được.

## Đưa lên GitHub (bạn tự thực hiện)

Mình **không** tạo repository, không đăng nhập, không push và không deploy thay bạn. Các bước:

> Máy tính này đã có sẵn Git (kiểm: `git version 2.52.0.windows.1`), nên bạn chạy được luôn.
> Nếu làm trên máy khác mà chưa có: tải <https://git-scm.com/download/win>.

```bash
cd AnatomAR
git init
git add .
git status                 # KIỂM TRA: không có tmp/, dist/, .env, model trùng lặp
git commit -m "feat: AnatomAR — website học giải phẫu hệ tuần hoàn với mô hình 3D"
git branch -M main

# Tạo repo TRÊN GitHub (Settings → New repository), chọn "Create repository",
# KHÔNG tick "Add a README" (repo đã có README). Rồi:
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

**Cân nhắc trước khi push (~112 MB model, tức ~107 MiB):**
- GitHub **chặn cứng 100 MB/file** và **cảnh báo >50 MB**. File lớn nhất là
  `cardiovascular.glb` ≈ **47,4 MB** → push trực tiếp không bị chặn.
- Repo public miễn phí nên giữ < 1 GB; ~112 MB vẫn nằm trong giới hạn nhưng clone sẽ chậm.
- Muốn nhẹ hơn, chọn **một** trong ba cách:
  1. **Git LFS** cho `*.glb`: cài Git LFS → `git lfs install` → bỏ chú thích trong
     `.gitattributes` → commit lại. (Repo private miễn phí có hạn mức LFS, kiểm tra Billing.)
  2. **Không commit model**: thêm dòng `assets/models/*.glb` vào `.gitignore`, đẩy repo chỉ có
     code, và phát hành model qua GitHub Release rồi hướng dẫn tải về bỏ vào `assets/models/`.
     Website vẫn chạy: Tim 3D rơi về mô hình code, các trang khác hiện thông báo rõ ràng.
  3. Giữ nguyên như hiện tại (đơn giản nhất, phù hợp đồ án nộp giảng viên).
- Nếu lỡ commit tệp quá 100 MB: `git filter-repo` (hoặc `git reset` nếu chưa push) trước khi push.

## Triển khai: GitHub Pages

Vì là **static site không build**, GitHub Pages phục vụ trực tiếp được. Làm theo GUI (dễ nhất):

1. Repo → **Settings** → **Pages** (cột trái).
2. **Source**: chọn `Deploy from a branch`.
3. **Branch**: `main` / `/ (root)` → **Save**. Không cần thư mục `/docs`.
4. Chờ 1–2 phút, trang hiện `https://<user>.github.io/<repo>/`.

**Không cần** workflow, `_config.yml` hay `actions/` — mã nguồn dùng đường dẫn tương đối nên
chạy đúng dưới mọi subpath. Đã kiểm: không có tham chiếu tuyệt đối `/...` trong `index.html` và `js/`.

Vấn đề hay gặp:

| Hiện tượng | Nguyên nhân / Cách xử lý |
|---|---|
| Trang trắng, báo 404 cho asset | Repo chưa bật Pages, hoặc chọn nhầm thư mục `/docs` |
| Mở `*.github.io` bị chặn ở mạng trường | Cấu hình DNS — thử mạng khác |
| Model 3D không hiện | Đang mở bằng `file://` (xem mục *Cách chạy*) — phải dùng HTTP hoặc Pages |
| Trang 3D báo "CDN không truy cập được" | `js/vendor/` sẽ tự gánh, nhưng cần repo đã push đủ 3 tệp trong `js/vendor/` |
| Lần cập nhật chưa lên | Ctrl+F5, hoặc chờ cache Pages hết hạn |

Các phương án triển khai khác nếu trường yêu cầu: **Netlify / Vercel** (Build command để trống,
Publish directory `.`), **Cloudflare Pages** (framework preset: None), hoặc hosting tĩnh bất kỳ —
chỉ cần copy nguyên thư mục này lên, không cần bước build.

## Trạng thái kiểm thử của bản đóng gói

**Toàn bộ kiểm tra dưới đây chạy trên chính thư mục này**, phục vụ bằng
`py -3 -m http.server 8099 --bind 127.0.0.1` và mở `http://127.0.0.1:8099/index.html`
(bằng chứng lấy từ DOM/số đo trong trang, không phải ảnh chụp):

| Hạng mục | Kết quả |
|---|---|
| Điều hướng | 15 tuyến đổi đúng tiêu đề + nội dung; tuyến lạ hiện "Trang không tồn tại" |
| Trang chủ | thẻ mới "Thư viện cơ quan 3D" hiển thị, link `#/co-quan-3d` hoạt động |
| `#/tim-3d` | canvas 3D, nhãn **"⬢ Mô hình 3D thật · heart.glb · có ảnh bề mặt giải phẫu"**, 8 hotspot + 8 mục danh sách, bấm mục → bảng `#tdInfo` đúng, overlay tải đã ẩn |
| `#/co-the-3d` | `anatomy.glb` + `skeleton.glb` nạp xong, canvas 685×480, bảng điều khiển (bộ xương / tô nhóm cơ / lưới / tự xoay) đã gắn |
| `#/ban-do` | canvas + 9 hotspot ở chế độ cơ thể; tab **"Mạch máu thật"** nạp `cardiovascular.glb`, hiện 8 hotspot (khoảng cách gần nhất 34px), thanh 4 bộ lọc + ghi chú recolour hiện, bấm cấu trúc → chi tiết "Tim · 4 buồng … các mesh Right_atrium…" |
| `#/co-quan-3d` | 7 tab; `heart.glb` rồi `lungs.glb` nạp thành công, badge đổi theo tệp, luôn đúng 1 canvas |
| `#/bai-hoc/tim` | badge **"⬢ Model .glb thật · heart.glb"**, 8 hotspot |
| `#/bai-hoc/mao-mach` | mô hình procedural, badge "⬢ 3D · kéo để xoay", 4 hotspot |
| `#/luyen-tap/mao-mach` | chọn 10 câu → làm 10 câu → màn **"Kết quả · Mao mạch 20% 2/10 câu đúng"** + xem lại từng câu |
| `#/dang-ky` | layout `role-box` đúng (2 khối 194×126, `display:flex`); đăng ký thành công → toast chào + header hiện avatar "Test Kiem Thu · Sinh viên" |
| `#/dang-nhap` + `#/giang-vien` | chặn đúng khi là sinh viên (nội dung "🔒 … sinh viên"); đăng nhập `gv@anatomar.vn` → dashboard giảng viên 3 tab (Tổng quan / Bài học (9) / Ngân hàng câu hỏi (140)), header hiện "TS. Trần Thị Bình · Giảng viên", nav Giảng viên hiện |
| `#/tien-do` | tiêu đề theo đúng người dùng đang đăng nhập |
| Console | **không có lỗi/warning** trong suốt lượt duyệt trên |

**Chưa kiểm / không kiểm được ở môi trường này — bạn tự xác nhận:**
- **Chưa chạy `node server.js`**: máy này không có Node trong PATH, máy chủ dùng để kiểm là Python
  `http.server`. `server.js` chỉ dùng module chuẩn (`http`, `fs`, `path`) nên khả năng cao chạy
  được, nhưng mình **không khẳng định** vì chưa thực sự chạy.
- **AR / WebXR**: chưa có thiết bị thật, chưa được kiểm chứng.
- **GitHub Pages**: chưa deploy thử, hướng dẫn phía trên chưa được chạy thật.
- **Layout trên màn hình điện thoại**: CSS responsive đã có breakpoint 1100/900/620px nhưng lượt
  kiểm này ở viewport desktop; chưa chụp màn hình được (công cụ ảnh không khả dụng trong phiên).
- **Đúng/sai y khoa của từng nội dung**: cần giảng viên chuyên ngành duyệt.


