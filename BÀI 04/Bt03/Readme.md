# 📊 BÀI TẬP 03: XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP (EXPRESS MIDDLEWARE)

* **Sinh viên:** Trần Huỳnh Vũ | **MSSV:** CD-CNTT18B33 | **Lớp:** CĐ-CNTT18B

---

## PHẦN 1: CHẠY VÀ KIỂM THỬ TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1. Các lệnh thực hiện
```powershell
cd "C:\vũ 1111\Bai04\Bt03"
npm install
node app.js
```

**Chức năng & Middleware đã xây dựng:**
- Các trang: `/`, `/news`, `/admin`, `/stats`.
- `accessLoggerMiddleware`: Ghi nhật ký thời gian, phương thức HTTP, đường dẫn và mã trạng thái (`200`, `403`, `404`).
- `requestCounterMiddleware`: Đếm tổng số lượng yêu cầu và lượt truy cập từng route.
- `adminAuthMiddleware`: Kiểm soát truy cập `/admin` bằng mã giả lập `cntt18b` (`?token=cntt18b`, sai/thiếu trả HTTP `403`).

### 2. Ảnh chạy các bước và kết quả cuối cùng trên localhost
| Thống kê (`/stats`) | Chặn `/admin` (HTTP 403) | Đăng nhập `/admin?token=cntt18b` (HTTP 200) |
|:---:|:---:|:---:|
| ![Stats](buoc-1-stats.png) | ![403](buoc-2-admin-403.png) | ![200](buoc-3-admin-200.png) |

---

## PHẦN 2: TRIỂN KHAI FREE HOST & QUAN SÁT SERVER LOGS

### 1. Cách triển khai trên Render.com & quan sát Server Logs
1. Push `Bai04/Bt03` lên GitHub `https://github.com/vuu111/Node-JS`.
2. Tạo Web Service trên Render với **Root Directory:** `Bai04/Bt03`, **Build:** `npm install`, **Start:** `npm start`.
3. Sau khi deploy, mở tab **Logs** trên Dashboard Render và truy cập các đường dẫn `/`, `/news`, `/admin`, `/admin?token=cntt18b`, `/abc` để quan sát dòng nhật ký `[ACCESS LOG] ... -> HTTP 200 / 403 / 404` xuất hiện theo thời gian thực.

### 2. Đường link ứng dụng đã triển khai
- **URL ứng dụng Live:** *(Cập nhật sau khi Deploy trên Render: `https://<ten-service>.onrender.com`)*
