# AnatomAR — Học giải phẫu các hệ cơ quan

**AnomAR** là website học giải phẫu người bằng tiếng Việt, được phát triển trong khuôn khổ đồ án học phần CSE122. Website kết hợp bài học theo hệ cơ quan, mô hình 3D, sơ đồ SVG tương tác và công cụ ôn tập để hỗ trợ người học quan sát vị trí, cấu tạo và chức năng của các cơ quan.

## 1. Mục tiêu

- Giúp người học tiếp cận kiến thức giải phẫu qua hình ảnh và thao tác trực tiếp.
- Tổ chức bài học theo từng hệ cơ quan, liên kết kiến thức với mô hình và sơ đồ.
- Hỗ trợ ôn tập bằng Flashcard và trắc nghiệm, theo dõi tiến độ học tập.
- Cung cấp công cụ để giảng viên biên soạn học liệu và quản trị viên quản lý dữ liệu website.

## 2. Nội dung học tập

Chương trình hiện có 11 hệ cơ quan và 43 bài học, bao gồm

| Hệ cơ quan | Nội dung tiêu biểu |
|---|---|
| Tuần hoàn | Tim, máu, động mạch, tĩnh mạch và các vòng tuần hoàn |
| Cơ | Các nhóm cơ và vai trò vận động |
| Xương và khớp | Bộ xương trục, bộ xương chi và các khớp |
| Hô hấp | Đường dẫn khí, phổi và phế nang |
| Tiêu hóa | Ống tiêu hóa và các tuyến tiêu hóa |
| Thần kinh | Não, tủy sống, thần kinh ngoại biên, mắt và tai |
| Tiết niệu | Thận, nephron và đường dẫn nước tiểu |
| Da | Các lớp da, phần phụ và chức năng bảo vệ |
| Bạch huyết và miễn dịch | Hệ bạch huyết, cơ quan lympho và đáp ứng miễn dịch |
| Nội tiết | Tuyến nội tiết, hormone và cơ chế phản hồi |
| Sinh sản | Hệ sinh sản nam, nữ và chu kỳ sinh sản |

Số lượng có thể thay đổi khi giảng viên hoặc quản trị viên cập nhật danh mục học liệu.

## 3. Chức năng theo vai trò

### Khách

- Xem trang chủ và giới thiệu khóa học.
- Khám phá mô hình cơ thể người và Tim 3D.
- Xem danh sách hệ cơ quan và chuyển đến trang đăng nhập khi muốn học.
- Gửi đề xuất học liệu để giảng viên hoặc quản trị viên xem xét.

### Sinh viên

- Đọc bài học theo hệ cơ quan, xem mô hình và sơ đồ liên quan.
- Xoay, phóng to, thu nhỏ và quan sát các lớp của mô hình 3D.
- Chuyển giữa mô hình 3D và sơ đồ SVG cơ thể người; chọn cấu trúc để xem thông tin khi dữ liệu tương tác có sẵn.
- Làm bài trắc nghiệm, xem kết quả và ôn tập bằng Flashcard.
- Theo dõi bài đã đọc, kết quả luyện tập và thẻ đã thuộc.
- Xem nhận xét của giảng viên và tùy chỉnh giao diện cá nhân.

### Giảng viên

- Truy cập các mục học tập chung.
- Xem tiến độ sinh viên trong dữ liệu hiện có và gửi đánh giá.
- Biên soạn câu hỏi trắc nghiệm, thông tin cơ quan và liên kết học liệu.
- Dựng và chỉnh sửa sơ đồ SVG cho bài học.

### Quản trị viên

- Truy cập các mục học tập chung.
- Quản lý tài khoản và cấu hình danh mục hệ cơ quan, cơ quan, mô hình.
- Theo dõi và quản lý dữ liệu học liệu qua bảng điều khiển.
- Xem các đề xuất học liệu được gửi đến hệ thống.

## 4. Trải nghiệm tương tác

- **Cơ thể người** hỗ trợ bật hoặc tắt các lớp cơ, xương, tuần hoàn, nội tạng và thần kinh theo dữ liệu mô hình. Khi cần chọn cơ quan nằm sâu, hãy ẩn lớp bên ngoài đang che khuất.
- **Thư viện 3D** cung cấp các mô hình cơ quan riêng lẻ. Khả năng chọn từng cấu trúc phụ thuộc vào tên và hình học của mô hình.
- **Sơ đồ SVG** minh họa cấu trúc và quá trình ở mức khái niệm, hỗ trợ lựa chọn và xem chú thích.
- **Chatbot** hỗ trợ tìm câu trả lời và đường dẫn bài học dựa trên nội dung và từ khóa có sẵn trong dự án.
- **Giao diện** thích ứng với kích thước màn hình, có tùy chọn sáng/tối, màu và phông chữ theo tài khoản.

## 5. Công nghệ

| Thành phần | Vai trò |
|---|---|
| HTML5, CSS3 | Khung trang, giao diện và bố cục thích ứng |
| JavaScript | Điều hướng, hiển thị học liệu và tương tác |
| Three.js | Hiển thị và điều khiển mô hình 3D |
| GLTFLoader, Draco, meshoptimizer | Đọc và giải mã các định dạng mô hình được hỗ trợ |
| SVG | Sơ đồ giải phẫu tương tác |
| Node.js | Máy chủ tệp tĩnh và API lưu danh mục, đề xuất |
| JSON, localStorage | Lưu danh mục và dữ liệu cục bộ theo phạm vi sử dụng |

## 6. Chạy dự án trên máy

### Yêu cầu

- Node.js từ phiên bản 14 trở lên theo cấu hình dự án.
- Trình duyệt hiện đại có hỗ trợ WebGL để xem mô hình 3D.

### Khởi chạy

Nếu chưa có mã nguồn, có thể tải ZIP từ GitHub hoặc sao chép repository

```bash
git clone https://github.com/nNguyenam/cse122-anatomar-Nhom3AnhEmSieuNhan.git
cd cse122-anatomar-Nhom3AnhEmSieuNhan
```

Mở terminal tại thư mục chứa `package.json` rồi chạy

```bash
npm start
```

Truy cập **http://localhost:8080**. Dự án hiện không yêu cầu cài thêm gói npm hay chạy bước build. Nếu cổng 8080 đang được sử dụng, có thể đặt biến môi trường `PORT` trước khi khởi chạy.

Trên PowerShell

```powershell
$env:PORT = "3000"
npm start
```

Sau đó mở **http://localhost:3000**.

### Chế độ tệp tĩnh

Có thể dùng máy chủ tệp tĩnh để xem giao diện. Trên Windows có Python

```powershell
npm run serve:py
```

Mở **http://localhost:8080**. Chế độ này không chạy API Node.js. Nên dùng `npm start` khi cần lưu danh mục hoặc tiếp nhận đề xuất qua máy chủ.

## 7. Đăng nhập và dữ liệu

Trang đăng nhập có lựa chọn đăng nhập nhanh cho sinh viên, giảng viên và quản trị viên để khám phá các giao diện theo vai trò trong bản học tập.

- Tài khoản, phiên đăng nhập, tiến độ và tùy chọn giao diện hiện được lưu trong trình duyệt bằng `localStorage`.
- Dữ liệu cá nhân lưu trên một trình duyệt không tự đồng bộ sang thiết bị khác.
- Khi chạy máy chủ Node.js, thay đổi danh mục qua API được lưu vào `db.json` và đề xuất học liệu được lưu trong `.data/suggestions.json`.
- Đây là bản phục vụ học tập và trình diễn. Khi triển khai cho người dùng thật, cần xây dựng cơ chế xác thực và lưu trữ phù hợp trước khi sử dụng dữ liệu cá nhân.

## 8. Cấu trúc thư mục

```text
.
├── index.html                  # Khung trang và thứ tự nạp script
├── server.js                   # Máy chủ Node.js
├── package.json                # Cấu hình và lệnh npm
├── db.json                     # Danh mục học liệu
├── assets/
│   └── models/                 # Mô hình GLB và tệp nhúng đi kèm
├── css/                        # Giao diện và bố cục responsive
├── js/
│   ├── data/                   # Bài học, chương trình, câu hỏi và module dữ liệu máy chủ
│   ├── visitor/                # Trang chủ, đăng nhập và đăng ký
│   ├── student/                # Trắc nghiệm và Flashcard
│   ├── teacher/                # Bảng điều khiển giảng viên
│   ├── admin/                  # Bảng điều khiển quản trị
│   ├── shared/                 # Giao diện chung, 3D, SVG và chatbot
│   ├── vendor/                 # Thư viện 3D và bộ giải mã
│   └── main.js                 # Khởi động và điều hướng
├── scripts/                    # Công cụ chuẩn bị học liệu
├── tests/                      # Các kiểm tra tự động
├── CREDITS.md                  # Ghi công tài nguyên và giấy phép
├── LICENSE                     # Giấy phép mã nguồn dự án
└── README.md                   # Tài liệu này
```

## 9. Cập nhật học liệu

- Dữ liệu bài học và chương trình nằm trong `js/data/lessons.js` và `js/data/curriculum.js`.
- Câu hỏi mẫu nằm trong `js/data/questions.js`, Flashcard được tổ chức trong `js/student/flashcards.js`.
- Sơ đồ học tập bổ sung nằm trong `js/shared/study-diagrams.js`.
- Mô hình 3D được lưu trong `assets/models/`. Khi thay mô hình, cần kiểm tra tên tệp, đường dẫn khai báo và giấy phép.
- Giảng viên và quản trị viên có thể dùng giao diện biên soạn để cập nhật các nội dung được hỗ trợ.

Lệnh sau tạo lại `db.json` từ dữ liệu nguồn

```bash
node scripts/build-catalog.cjs
```

**Lưu ý:** Lệnh có thể ghi đè danh mục hiện tại. Hãy sao lưu các thay đổi cần giữ trước khi chạy.

## 10. Kiểm tra dự án

Từ thư mục gốc, có thể chạy các kiểm tra có sẵn

```bash
node tests/curriculum-smoke.cjs
node tests/atlas-smoke.cjs
node tests/catalog-smoke.cjs
node tests/workspaces-smoke.cjs
node tests/suggestions-smoke.cjs
```

Các kiểm tra bao gồm dữ liệu chương trình, nhãn cơ thể, danh mục, khu vực theo vai trò và đề xuất học liệu.

## 11. Triển khai

### GitHub Pages

1. Đưa `index.html`, `assets/`, `css/`, `js/` và các tệp dữ liệu cần thiết lên repository.
2. Vào **Settings → Pages** và chọn nguồn triển khai phù hợp với nhánh chứa website.
3. Mở địa chỉ GitHub Pages được cung cấp và kiểm tra đường dẫn mô hình.

GitHub Pages chỉ phục vụ tệp tĩnh. Các API của `server.js` cần môi trường chạy Node.js riêng. Tính năng lưu cục bộ có thể hoạt động khác với chế độ chạy máy chủ.

### Máy chủ Node.js

Triển khai các tệp dự án lên môi trường hỗ trợ Node.js, chạy `npm start` và cấu hình cổng bằng biến `PORT` nếu nền tảng yêu cầu. Máy chủ cần quyền ghi vào vị trí lưu danh mục và đề xuất nếu sử dụng các chức năng này.

## 12. Nguồn và giấy phép

- Xem [CREDITS.md](CREDITS.md) để biết nguồn, tác giả và giấy phép của từng mô hình và thư viện.
- Tài liệu [OpenStax Anatomy and Physiology](https://openstax.org/details/books/anatomy-and-physiology) là một nguồn tham khảo kiến thức giải phẫu.
- Xem [LICENSE](LICENSE) để biết điều kiện sử dụng mã nguồn dự án. Tài sản bên thứ ba có thể có điều kiện riêng, bao gồm giới hạn phi thương mại.

Nội dung và mô hình phục vụ học tập. Sơ đồ có thể được giản lược và không nhất thiết đúng tỷ lệ giải phẫu. Website không cung cấp chẩn đoán hoặc hướng dẫn điều trị.

## 13. Nhóm phát triển

**Nhóm 3 — Anh Em Siêu Nhân**  
Đồ án học phần CSE122.

## Thiết kế Figma và thành viên nhóm

[Thiết kế Figma của nhóm AnomAR](https://www.figma.com/design/LDS4VUv9RcGGIAbaUzTdv4/Untitled?node-id=2-7098&t=rjikUtKrkrVInfFC-1)

| STT | Thành viên |
|---|---|
| 1 | Nguyễn Hoàng Nam |
| 2 | Nguyễn Đức Nguyên |
| 3 | Nguyễn Công Sơn |

## Trello

[Xem bảng Trello của nhóm](https://trello.com/b/Cuq3ZxGV/anatomar-btl-cse122)
