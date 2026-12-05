# 🌐 BÀI TẬP 01: XÂY DỰNG WEBSITE GIỚI THIỆU CÁ NHÂN (EXPRESS)

* **Sinh viên:** Trần Huỳnh Vũ | **MSSV:** CD-CNTT18B33 | **Lớp:** CĐ-CNTT18B
* **Khoa CNTT — Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang**

---

## PHẦN 1: CHẠY VÀ KIỂM THỬ TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1. Các lệnh thực hiện
```powershell
cd "C:\vũ 1111\Bai04\Bt01"
npm install
node app.js
```
*(Hoặc chạy nhanh bằng `run.bat`).*

**Các Route kiểm thử:**
- `http://localhost:3000/` (Trang chủ)
- `http://localhost:3000/about` (Giới thiệu)
- `http://localhost:3000/skills` (Kỹ năng)
- `http://localhost:3000/hobbies` (Sở thích)
- `http://localhost:3000/contact` (Liên hệ)
- `http://localhost:3000/khong-ton-tai` (Trang lỗi HTTP 404)

### 2. Ảnh chạy các bước và kết quả cuối cùng trên localhost
| Trang chủ (`/`) | Trang kỹ năng (`/skills`) | Trang lỗi 404 |
|:---:|:---:|:---:|
| ![Trang chủ](buoc-1-trang-chu.png) | ![Kỹ năng](buoc-2-skills.png) | ![404](buoc-3-404.png) |

---

## PHẦN 2: KHẢO SÁT 3 DỊCH VỤ FREE HOSTING & CÁCH TRIỂN KHAI

### 1. Khảo sát 3 dịch vụ Hosting miễn phí hỗ trợ Node.js
| Dịch vụ | Gói miễn phí | Hỗ trợ Express liên tục | Triển khai từ GitHub | Ghi chú |
|---|---|---|---|---|
| **Render.com** *(Được chọn)* | Free Web Service (750 giờ/tháng) | Có (tự ngủ sau 15 phút không truy cập) | Tự động (Auto-deploy khi `git push`) | Rất ổn định, có Dashboard xem Server Logs trực quan. |
| **Koyeb** | Free Nano instance | Có | Tự động từ GitHub repo | Hỗ trợ Docker/Buildpack tốt, cần xác minh thẻ khi mở rộng. |
| **Railway** | Free Trial $5 credit | Có | Tự động từ GitHub repo | Giao diện trực quan, hết credit miễn phí sẽ tạm dừng. |

### 2. Hướng dẫn triển khai lên Render.com (Free Host được chọn)
1. Đẩy mã nguồn lên GitHub repo `https://github.com/vuu111/Node-JS`.
2. Đăng nhập [https://dashboard.render.com](https://dashboard.render.com) → chọn **New +** → **Web Service**.
3. Kết nối repository `vuu111/Node-JS` và cấu hình:
   - **Root Directory:** `Bai04/Bt01`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start` *(chạy `node app.js` với `process.env.PORT`)*
4. Nhấn **Create Web Service** và đợi trạng thái chuyển sang **Live**.

### 3. Đường link ứng dụng đã triển khai
- **URL ứng dụng Live:** *(Cập nhật sau khi bấm Deploy trên Render: `https://<ten-service>.onrender.com`)*
