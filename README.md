# AnatomAR

**AnatomAR** là website học giải phẫu người tương tác dành cho sinh viên y khoa. Dự án kết hợp nội dung bài học trực quan với mô hình 3D để người học có thể quan sát, xoay, phóng to và khám phá hệ tuần hoàn cùng các cơ quan chính.

## Tính năng

- Khám phá cơ thể người và hệ tuần hoàn bằng mô hình 3D.
- Thư viện mô hình 3D cho tim, phổi, não, gan, thận và dạ dày.
- Bài học minh họa về hệ tuần hoàn và các cấu trúc giải phẫu.
- Bản đồ tuần hoàn với chú giải mạch giàu oxy và nghèo oxy.
- Tìm kiếm mô hình, xem thông tin chi tiết và lọc nội dung.
- Giao diện responsive, hỗ trợ sử dụng trên máy tính và thiết bị di động.
- Đăng nhập demo cho luồng sinh viên và giảng viên.

## Công nghệ

- HTML5, CSS3 và JavaScript thuần.
- [Three.js](https://threejs.org/) để hiển thị mô hình 3D.
- Node.js để chạy máy chủ tĩnh và các API demo.
- Mô hình 3D định dạng GLB/GLTF.

## Chạy dự án

### Yêu cầu

- Node.js 14 trở lên.

### Cài đặt và khởi chạy

```bash
git clone https://github.com/nNguyenam/cse122-anatomar-Nhom3AnhEmSieuNhan.git
cd cse122-anatomar-Nhom3AnhEmSieuNhan
npm start
```

Sau đó mở [http://localhost:3000](http://localhost:3000) bằng trình duyệt.

Nếu chỉ cần chạy máy chủ tệp tĩnh bằng Python:

```bash
npm run serve:py
```

Mặc định trang sẽ chạy tại [http://localhost:8080](http://localhost:8080).

## Tài khoản demo

| Vai trò | Tài khoản | Mật khẩu |
|---|---|---|
| Sinh viên | `sv@anatomar.vn` | `123456` |
| Giảng viên | `gv@anatomar.vn` | `123456` |

Đây là tài khoản mẫu được tạo sẵn cho mục đích trình diễn, không dùng cho môi trường thực tế.

## Cấu trúc chính

```text
.
├── assets/          # Hình ảnh và mô hình 3D
├── css/             # Stylesheet của ứng dụng
├── js/              # Logic giao diện, dữ liệu và trình xem 3D
├── index.html       # Điểm vào của website
├── server.js        # Máy chủ Node.js
├── package.json     # Cấu hình npm
└── CREDITS.md       # Nguồn tài nguyên và giấy phép
```

## Lưu ý về tài nguyên

Các mô hình, thư viện và tài nguyên bên ngoài được sử dụng trong dự án có giấy phép và nguồn gốc khác nhau. Vui lòng xem [CREDITS.md](CREDITS.md) trước khi tái phân phối hoặc sử dụng cho mục đích thương mại. Mã nguồn dự án được cấp phép theo [LICENSE](LICENSE).

## Nhóm phát triển

**Nhom 3 - Anh Em Siêu Nhân**  
Dự án học phần CSE122.

Maintainer: [@Striker-cyber331](https://github.com/Striker-cyber331)
