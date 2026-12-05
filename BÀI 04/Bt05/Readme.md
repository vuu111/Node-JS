# 📚 BÀI TẬP 05: WEBSITE QUẢN LÝ THƯ VIỆN THEO MÔ HÌNH MVC

* **Sinh viên:** Trần Huỳnh Vũ | **MSSV:** CD-CNTT18B33 | **Lớp:** CĐ-CNTT18B

---

## PHẦN 1: CHẠY VÀ KIỂM THỬ TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1. Cấu trúc MVC & các lệnh thực hiện
```text
Bt05/
├── Models/bookModel.js          # Mảng 10 quyển sách mẫu & CRUD + tìm kiếm
├── Controllers/bookController.js# Kiểm tra hợp lệ & xử lý luồng MVC
├── Routes/bookRoutes.js         # Định tuyến Express (/books, /search, /add, /edit, /delete)
├── Views/                       # Template Engine Handlebars (layout, books, detail, form, error)
├── public/style.css             # Giao diện HTML/CSS
└── app.js                       # Khởi tạo Express, Logger & Error Middleware
```

```powershell
cd "C:\vũ 1111\Bai04\Bt05"
npm install
node app.js
```

### 2. Ảnh chạy các bước và kết quả cuối cùng trên localhost
| Danh sách 10 quyển sách (`/books`) | Chi tiết sách (`/books/S001`) | Thêm sách mới (`/books/add`) |
|:---:|:---:|:---:|
| ![Danh sách](buoc-1-danh-sach.png) | ![Chi tiết](buoc-2-chi-tiet.png) | ![Thêm sách](buoc-3-them-sach.png) |

---

## PHẦN 2: TRIỂN KHAI FREE HOST, KIỂM THỬ BẠN HỌC & ĐƯỜNG LINK

### 1. Cách triển khai trên Render.com
1. Push thư mục `Bai04/Bt05` lên GitHub `https://github.com/vuu111/Node-JS`.
2. Trên Render chọn **New Web Service**, cấu hình **Root Directory:** `Bai04/Bt05`, **Build:** `npm install`, **Start:** `npm start`.

### 2. Chia sẻ kiểm thử cho 3 bạn học & ghi nhận cải tiến
*(Sau khi có link live, gửi link cho 3 bạn kiểm thử và điền phản hồi thực tế vào bảng bên dưới)*:

| STT | Bạn kiểm thử | Nội dung phản hồi | Cải tiến đã thực hiện |
|---|---|---|---|
| 1 | *(Bạn 1)* | | |
| 2 | *(Bạn 2)* | | |
| 3 | *(Bạn 3)* | | |

### 3. Đường link ứng dụng đã triển khai
- **URL ứng dụng Live:** *(Cập nhật sau khi Deploy trên Render: `https://<ten-service>.onrender.com/books`)*
