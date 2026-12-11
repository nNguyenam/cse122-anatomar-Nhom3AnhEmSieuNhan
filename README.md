# AnatomAR — Học giải phẫu hệ tuần hoàn

Website học giải phẫu dành cho sinh viên y khoa mới bắt đầu, tập trung vào trang **“Học theo hệ cơ quan” — hệ tuần hoàn**. Bài tập lớn môn **CSE122 – Web cơ bản**.

Học qua 9 bài học có minh họa SVG tự vẽ, bản đồ tương tác 2 khung nhìn (hình cơ thể + sơ đồ tuần hoàn kép) với tooltip/pan/zoom/bàn phím, 96 câu trắc nghiệm chấm ngay kèm giải thích, theo dõi tiến độ và khu vực giảng viên demo.

> **Lưu ý:** Học liệu ở mức nhập môn, phục vụ học tập — **không dùng để chẩn đoán hay điều trị**. Màu động mạch đỏ / tĩnh mạch xanh là quy ước hỗ trợ quan sát, không phải màu mô thực tế.

## Công nghệ

- **HTML ngữ nghĩa + CSS + JavaScript thuần** (ES6), nhiều trang tĩnh.
- **Không framework, không thư viện ngoài, không CDN, không API trả phí** — chạy offline.
- **Không cần build**: không có bước biên dịch, không `node_modules`.
- Dữ liệu demo (tài khoản, tiến độ, lịch sử, câu hỏi bổ sung) lưu trong **`localStorage`** của trình duyệt.
- Font hệ thống (Georgia + Segoe UI); toàn bộ hình ảnh là **SVG tự vẽ trong mã nguồn**.

## Cấu trúc thư mục

```
AnatomAR/
├── index.html              Trang chủ
├── learn.html              Học theo hệ cơ quan (5 chương · 9 bài)
├── lesson.html             Chi tiết bài học (?id=…)
├── map.html                Bản đồ tuần hoàn tương tác
├── practice.html           Luyện tập trắc nghiệm (?set=…)
├── progress.html           Tiến độ & lịch sử luyện tập
├── auth.html               Đăng nhập / đăng ký (demo)
├── teacher.html            Khu vực giảng viên (demo)
├── about.html              Giới thiệu, hướng dẫn, nguồn, giải thích kỹ thuật
├── css/
│   └── style.css           Toàn bộ giao diện + responsive
├── js/
│   ├── data/
│   │   ├── lessons.js      Chương, 9 bài học, chú thích bản đồ
│   │   ├── questions.js    Ngân hàng 96 câu + QuestionBank
│   │   └── illustrations.js 9 sơ đồ SVG bài học
│   ├── storage.js          Store: tài khoản demo, tiến độ, lịch sử (localStorage)
│   ├── app.js              Nav/footer chung, toast, icon SVG, tiện ích
│   ├── map.js              Bản đồ tương tác + bảng điều khiển
│   ├── practice.js         Engine trắc nghiệm (trộn, chấm, tổng kết)
│   └── learn.js / lesson.js / progress.js / teacher.js / auth.js / home.js
├── server.js               Máy chủ tĩnh tối giản (Node, không phụ thuộc) — tùy chọn
├── package.json            Chỉ có lệnh `npm start`, KHÔNG có dependencies
├── .env.example            Mẫu biến môi trường (PORT, tùy chọn)
├── .gitignore
├── LICENSE                 MIT + ghi chú học liệu
└── README.md
```

## Yêu cầu môi trường

- **Bắt buộc:** một trình duyệt hiện đại (Chrome, Edge, Firefox, Safari…). Không cần cài gì thêm.
- **Tùy chọn** (để chạy server cục bộ): Node.js ≥ 14 **hoặc** Python 3. Không có bước build.

## Cài đặt & chạy

Dự án **không có phụ thuộc** — không cần `npm install`.

**Cách 1 — mở trực tiếp (nhanh nhất):** nhấp đúp `index.html`.

**Cách 2 — Node (khuyến nghị):**

```bash
cd AnatomAR
npm start          # = node server.js → http://localhost:8000
```

Đổi cổng: đặt biến `PORT` (vd `PORT=8080 npm start`) hoặc sao chép `.env.example` thành `.env` rồi sửa `PORT`. Tệp `.env` thật đã được `.gitignore` loại trừ.

**Cách 3 — Python:**

```bash
cd AnatomAR
python -m http.server 8000
```

**Cách 4 — bất kỳ server tĩnh nào:** `npx serve .`

Mở `http://localhost:8000` (hoặc cổng bạn chọn).

**Build / kiểm tra:** không có bước build. Có thể kiểm tra nhanh cú pháp JS bằng `node --check js/app.js` (tương tự cho các tệp khác); `server.js` đã được kiểm tra chạy thật.

## Tài khoản demo

| Vai trò | Email | Mật khẩu |
|---|---|---|
| Sinh viên | `sinhvien@anatomar.vn` | `123456` |
| Giảng viên | `giangvien@anatomar.vn` | `123456` |

Có thể tự đăng ký tài khoản mới trong trang **Đăng nhập**. Không đăng nhập vẫn học và làm bài được (chế độ khách).

### Giới hạn của phần demo (đọc kỹ)

- Tài khoản, mật khẩu (dạng thô, **không mã hóa**), tiến độ, lịch sử và câu hỏi bổ sung chỉ lưu trong `localStorage` của **một trình duyệt trên một máy**; xóa dữ liệu duyệt web là mất, không đồng bộ thiết bị.
- Phân quyền giảng viên kiểm tra phía client chỉ để minh họa luồng, **không phải bảo mật**.
- “Kết quả lớp học” trong khu giảng viên gồm dữ liệu mẫu được ghi nhãn rõ.
- **Không dùng mật khẩu thật** cho tài khoản demo.
- Muốn thành sản phẩm thật: cần backend + cơ sở dữ liệu, băm mật khẩu (bcrypt), phiên/token, phân quyền phía máy chủ. Điểm thay thế duy nhất là `js/storage.js` — thay các hàm của nó bằng lời gọi API.

## Đưa dự án lên GitHub (các bước bạn tự thực hiện)

Trong thư mục `AnatomAR`:

```bash
git init
git add .
git commit -m "AnatomAR — website học giải phẫu hệ tuần hoàn (CSE122)"
git branch -M main
```

Tạo repository trống trên GitHub (không kèm README/license để tránh xung đột), tên gợi ý `AnatomAR`, rồi:

```bash
git remote add origin https://github.com/<ten-cua-ban>/AnatomAR.git
git push -u origin main
```

(`.gitignore` đã loại trừ `node_modules`, `.env`, log, tệp tạm, tệp IDE.)

### Triển khai GitHub Pages (miễn phí, phù hợp site tĩnh này)

1. Vào repository → **Settings → Pages**.
2. Mục **Build and deployment** → Source: **Deploy from a branch**.
3. Branch: **`main`**, thư mục: **`/ (root)`** → Save.
4. Chờ 1–2 phút, site xuất hiện tại: `https://<ten-cua-ban>.github.io/AnatomAR/`.

**Không cần cấu hình thêm**: mọi liên kết và tài nguyên trong site đều là đường dẫn tương đối nên chạy đúng cả ở thư mục gốc tên miền lẫn đường dẫn con `/AnatomAR/` của GitHub Pages. Không cần biến môi trường, không cần build, không cần máy chủ backend.

Lưu ý: trên GitHub Pages, dữ liệu demo vẫn lưu trong trình duyệt của từng người xem (localStorage), không chia sẻ giữa người dùng — đúng bản chất demo.

Nền tảng thay thế tương đương (cùng cách kéo-thả thư mục, không cần build): Netlify Drop, Cloudflare Pages, Vercel (chọn framework “Other”, không đặt lệnh build).

## Nguồn học liệu & tài nguyên

- **Hình ảnh:** 100% SVG tự vẽ trong `js/data/illustrations.js` và `js/map.js` — không dùng ảnh bên ngoài, không vấn đề bản quyền.
- **Nội dung chữ:** nhóm tự biên soạn tiếng Việt mức nhập môn từ kiến thức giải phẫu–sinh lý tuần hoàn phổ biến trong giáo trình y khoa năm đầu; không trích nguyên văn nguồn nào.
- **Trang tham khảo:** [RASA Human Atlas](https://www.rasa.org.vn/vi/human-atlas?body=male&systems=skeletal%2Cmuscular) — chỉ tham khảo cách tổ chức module/chú giải màu/disclaimer, **không sao chép** dữ liệu, hình học hay nội dung chữ.
- **Font & thư viện:** chỉ font hệ thống và JavaScript thuần.
- Giấy phép mã nguồn: **MIT** (xem `LICENSE`, kèm ghi chú học liệu).

## Mở rộng

- Thêm bài học: thêm object vào `LESSONS` + gắn vào `CHAPTERS` (`js/data/lessons.js`).
- Thêm câu hỏi: thêm object vào `QUESTIONS` (`js/data/questions.js`) hoặc dùng form trong khu giảng viên.
- Thêm hệ cơ quan khác, chế độ điền nhãn kéo thả trên SVG, backend thật — xem mục “Đề xuất mở rộng” trong `about.html`.