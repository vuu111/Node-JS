# 📋 BÀI THỰC HÀNH 05: HỆ THỐNG API QUẢN LÝ CÔNG VIỆC HẰNG NGÀY (`QuanlyCV`)

* **Sinh viên:** Trần Huỳnh Vũ | **MSSV:** CD-CNTT18B33 | **Lớp:** CĐ-CNTT18B
* **Kho lưu trữ GitHub:** [https://github.com/vuu111/Node-JS](https://github.com/vuu111/Node-JS)

---

## PHẦN 1: MÔ TẢ CÁC LỆNH THỰC HIỆN, ẢNH CHẠY CÁC BƯỚC VÀ KẾT QUẢ CUỐI CÙNG TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1. Cấu trúc thư mục tổ chức theo mô hình `models` - `controllers` - `routes`
```text
QuanlyCV/
├── config/
│   └── db.js                        # Kết nối MongoDB (MONGODB_URI / localhost / mongodb-memory-server)
├── models/
│   └── taskModel.js                 # Schema công việc: title, description, dueDate, priority, status + dữ liệu mẫu
├── controllers/
│   └── taskController.js            # Xử lý CRUD, lọc status/priority, kiểm tra dữ liệu & trả mã HTTP 200/201/400/404/500
├── routes/
│   └── taskRoutes.js                # Định tuyến các endpoint RESTful API (/api/tasks)
├── public/
│   └── index.html                   # Giao diện kiểm thử trực quan API & JSON Response
├── scripts/
│   └── test-api.js                  # Script kiểm thử tự động toàn bộ 15 trường hợp hợp lệ & không hợp lệ
├── postman_collection.json          # Bộ sưu tập Postman (Import trực tiếp để kiểm thử 12 request)
├── .env.example                     # File mẫu biến môi trường (PORT, MONGODB_URI)
├── app.js                           # Khởi tạo Express, CORS, JSON Middleware, Logger & Error Handler
├── package.json                     # Khai báo thư viện (express, mongoose, cors, dotenv)
└── Readme.md                        # Tài liệu hướng dẫn chạy Localhost & Deploy Free Host
```

### 2. Các lệnh thực hiện trên máy cá nhân (Localhost)

```powershell
# Di chuyển vào thư mục bài thực hành
cd "C:\vũ 1111\Bai05\QuanlyCV"

# Cài đặt các gói thư viện cần thiết (express, mongoose, cors, dotenv)
npm install

# Khởi động máy chủ API (cổng mặc định 3000)
npm start
# Hoặc: node app.js
```

**Chạy kiểm thử tự động toàn bộ API (bao gồm dữ liệu hợp lệ và không hợp lệ):**
```powershell
npm run test:api
```

### 3. Bảng tổng hợp các API đã xây dựng

| STT | Method | Endpoint | Chức năng | Mã HTTP trả về |
|---|---|---|---|---|
| 1 | `GET` | `/api/tasks` | Lấy danh sách toàn bộ công việc | `200`, `500` |
| 2 | `GET` | `/api/tasks/:id` | Xem chi tiết công việc theo ID | `200`, `400`, `404`, `500` |
| 3 | `POST` | `/api/tasks` | Thêm công việc mới (trả về JSON bản ghi mới) | `201`, `400`, `500` |
| 4 | `PUT` | `/api/tasks/:id` | Cập nhật thông tin công việc theo ID | `200`, `400`, `404`, `500` |
| 5 | `DELETE` | `/api/tasks/:id` | Xóa công việc theo ID | `200`, `400`, `404`, `500` |
| 6 | `GET` | `/api/tasks?status=completed` | Lọc danh sách công việc đã hoàn thành | `200`, `400`, `500` |
| 7 | `GET` | `/api/tasks?priority=high` | Lọc danh sách công việc mức độ ưu tiên cao | `200`, `400`, `500` |

### 4. Kiểm thử bằng Postman (bao gồm trường hợp dữ liệu không hợp lệ)
1. Mở **Postman** -> chọn **Import** -> chọn tệp [`postman_collection.json`](postman_collection.json).
2. Chạy lần lượt 12 request có sẵn (đã gắn biến `{{baseUrl}} = http://localhost:3000` và tự động lưu `{{taskId}}`):
   - **Nhóm hợp lệ (`200`, `201`):** `GET /api/tasks`, `POST /api/tasks`, `GET /api/tasks/:id`, `PUT /api/tasks/:id`, `GET ?status=completed`, `GET ?priority=high`, `DELETE /api/tasks/:id`.
   - **Nhóm dữ liệu không hợp lệ (`400`, `404`):** `POST` thiếu `title` / sai `dueDate` / sai enum `priority` hoặc `status` (`400`), `GET` với ObjectId sai định dạng (`400`), `GET`/`DELETE` với ObjectId không tồn tại (`404`), `PUT` dữ liệu sai (`400`).

### 5. Ảnh chạy các bước và kết quả cuối cùng trên localhost

| Danh sách công việc (`GET /api/tasks` - HTTP 200) | Lọc ưu tiên cao (`GET ?priority=high` - HTTP 200) | Kiểm thử dữ liệu không hợp lệ (`POST` - HTTP 400) |
|:---:|:---:|:---:|
| ![Danh sách công việc](buoc-1-danh-sach-tasks.png) | ![Lọc ưu tiên cao](buoc-2-loc-priority-high.png) | ![Kiểm thử lỗi 400](buoc-3-kiem-thu-du-lieu-loi-400.png) |

---

## PHẦN 2: MÔ TẢ CÁCH TRIỂN KHAI TRÊN FREE HOST VÀ ĐƯỜNG LINK ỨNG DỤNG ĐÃ TRIỂN KHAI THÀNH CÔNG

### 1. Hướng dẫn triển khai lên Free Host (Render.com + MongoDB Atlas)

#### Bước 1: Tạo cơ sở dữ liệu miễn phí trên MongoDB Atlas
1. Đăng nhập [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas) và tạo Cluster **M0 Free**.
2. Trong mục **Database Access**, tạo tài khoản người dùng database (ví dụ `admin` / mật khẩu).
3. Trong mục **Network Access**, thêm IP `0.0.0.0/0` để cho phép máy chủ Render kết nối.
4. Chọn **Connect -> Drivers**, sao chép chuỗi kết nối `MONGODB_URI`, ví dụ:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/quanlycv?retryWrites=true&w=majority`

#### Bước 2: Đưa mã nguồn lên GitHub
Đẩy thư mục `Bai05/QuanlyCV` lên kho lưu trữ `https://github.com/vuu111/Node-JS`.

#### Bước 3: Tạo Web Service miễn phí trên Render.com
1. Truy cập [https://render.com](https://render.com) -> **New +** -> **Web Service**.
2. Kết nối repository GitHub `vuu111/Node-JS` và cấu hình:
   - **Name:** `quanlycv-api`
   - **Root Directory:** `Bai05/QuanlyCV`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
3. Trong tab **Environment Variables**, thêm biến:
   - `MONGODB_URI` = *(chuỗi kết nối MongoDB Atlas ở Bước 1)*
   - `NODE_ENV` = `production`
4. Nhấn **Create Web Service** và chờ Render build & deploy hoàn tất.

### 2. Đường link ứng dụng đã triển khai thành công
- **URL ứng dụng Live (giao diện kiểm thử & API):** *(Cập nhật đường link thực tế sau khi deploy thành công trên Render, ví dụ: `https://quanlycv-api.onrender.com`)*
- **Endpoint API chính:** *(Ví dụ: `https://quanlycv-api.onrender.com/api/tasks`)*
