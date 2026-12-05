# 🎓 BÀI TẬP 04: ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP (EXPRESS + HANDLEBARS)

* **Sinh viên:** Trần Huỳnh Vũ | **MSSV:** CD-CNTT18B33 | **Lớp:** CĐ-CNTT18B

---

## PHẦN 1: CHẠY VÀ KIỂM THỬ TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1. Các lệnh thực hiện
```powershell
cd "C:\vũ 1111\Bai04\Bt04"
npm install
node app.js
```

**Kỹ thuật áp dụng:**
- Template Engine **Handlebars (`hbs`)** tại [views/index.hbs](views/index.hbs).
- Biểu mẫu nhập họ tên, điểm thường xuyên (`20%`), điểm giữa kỳ (`30%`), điểm cuối kỳ (`50%`) gửi bằng `POST /tinh-diem`.
- Tính điểm trung bình theo đúng trọng số và xếp loại học tập (`Giỏi`, `Khá`, `Trung bình`, `Yếu`).
- Kiểm tra dữ liệu đầu vào (`0–10`, không rỗng) và sử dụng **Middleware xử lý lỗi tập trung**.

### 2. Ảnh chạy các bước và kết quả cuối cùng trên localhost
| Biểu mẫu nhập điểm (`GET /`) | Kết quả tính điểm (`POST /tinh-diem`) |
|:---:|:---:|
| ![Form](buoc-1-form.png) | ![Kết quả](buoc-2-ket-qua.png) |

---

## PHẦN 2: TRIỂN KHAI FREE HOST & CẬP NHẬT QUA GITHUB

### 1. Cách triển khai & cập nhật tự động trên Render.com
1. Tạo Web Service trên Render trỏ tới repo `vuu111/Node-JS` (**Root Directory:** `Bai04/Bt04`, **Build:** `npm install`, **Start:** `npm start`).
2. Bật **Auto-Deploy** theo nhánh `main`.
3. Để thực hiện cập nhật ứng dụng trên hosting: chỉnh sửa code ở máy (ví dụ cập nhật giao diện hoặc công thức trong `views/index.hbs` / `app.js`), chạy `git commit` và `git push origin main` → Render tự động kéo commit mới và redeploy phiên bản cập nhật.

### 2. Đường link ứng dụng đã triển khai
- **URL ứng dụng Live:** *(Cập nhật sau khi Deploy trên Render: `https://<ten-service>.onrender.com`)*
