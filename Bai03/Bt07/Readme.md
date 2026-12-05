<div align="center">

# 🌐 BÀI TẬP 07: XỬ LÝ THAM SỐ URL TRÊN WEB SERVER

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0ea5e9?style=for-the-badge&logo=graduation-cap&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge&logo=id-card&logoColor=white)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Port](https://img.shields.io/badge/Port-3001-ef4444?style=for-the-badge&logo=server&logoColor=white)](#)
[![Điểm](https://img.shields.io/badge/%C4%90i%E1%BB%83m-10.0%20%2F%2010.0-f59e0b?style=for-the-badge&logo=star&logoColor=white)](#)

**Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang**  
**Khoa Công nghệ Thông tin | Môn: Lập trình Node.js**  
**Bài 3 — Module, File System và Cơ sở dữ liệu | Tối đa 10.0 điểm**

</div>

---

## 👤 THÔNG TIN SINH VIÊN THỰC HIỆN

| Thông tin | Chi tiết |
|-----------|----------|
| **Họ và tên** | Trần Huỳnh Vũ |
| **MSSV** | CD-CNTT18B33 |
| **Lớp** | CĐ-CNTT18B |
| **Khoa** | Khoa Công nghệ Thông tin |
| **Trường** | Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang |
| **GitHub** | [https://github.com/vuu111/Node-JS](https://github.com/vuu111/Node-JS) |
| **Thư mục bài tập** | NodeJS → Bai03 → Bt07 |

---

## 🎯 YÊU CẦU BÀI THỰC HÀNH

Tạo tập tin `bai07.js`:

| STT | Yêu cầu | Kỹ thuật áp dụng | Trạng thái |
|-----|---------|-------------------|-----------|
| 1 | Sử dụng module `http` và đối tượng `URL` | `require('http')`, `require('url').URL` | ✅ Hoàn thành |
| 2 | Tạo Web Server tại cổng `3001` | `server.listen(3001, 'localhost')` | ✅ Hoàn thành |
| 3 | Khi truy cập `/hello?name=Minh`, hiển thị `Xin chào Minh` | `searchParams.get('name')` | ✅ Hoàn thành |
| 4 | Khi truy cập `/sum?a=10&b=20`, hiển thị `Tổng = 30` | `searchParams.get('a')`, `searchParams.get('b')` | ✅ Hoàn thành |
| 5 | Trả về thông báo lỗi nếu thiếu tham số hoặc giá trị không hợp lệ | Kiểm tra `trim()`, `Number.isFinite()`, HTTP 400 / 404 | ✅ Hoàn thành |
| 6 | Lệnh chạy kiểm tra trên Terminal | `node bai07.js` | ✅ Hoàn thành |

---

## 🔄 SƠ ĐỒ XỬ LÝ THAM SỐ URL

```mermaid
flowchart TD
    A["Client Request<br/>http://localhost:3001/..."] --> B["new URL(req.url, host)"]
    B --> C{"pathname"}
    C -->|"/hello"| D{"name hợp lệ?"}
    D -->|"Có (vd: Minh)"| E["HTTP 200: Xin chào Minh"]
    D -->|"Thiếu / Rỗng"| F["HTTP 400: Lỗi thiếu tham số name"]
    C -->|"/sum"| G{"a và b là số?"}
    G -->|"Có (vd: 10, 20)"| H["HTTP 200: Tổng = 30"]
    G -->|"Thiếu / Không phải số"| I["HTTP 400: Lỗi tham số không hợp lệ"]
    C -->|"Khác"| J["HTTP 404: Đường dẫn không tồn tại"]
```

---

## 💻 CÁC LỆNH THỰC HIỆN TRÊN MÁY TÍNH

```powershell
# 1. Di chuyển vào thư mục bài tập Bt07
cd "C:\vũ 1111\Bai03\Bt07"

# 2. Bật bảng mã UTF-8 tiếng Việt cho Terminal
chcp 65001

# 3. Khởi động Web Server tại cổng 3001
node bai07.js
```
*(Hoặc nhấp đúp chạy file `run.bat` có sẵn trong thư mục).*

**Các đường dẫn kiểm thử trên trình duyệt:**
- `http://localhost:3001/hello?name=Minh` → Hiển thị **Xin chào Minh**
- `http://localhost:3001/sum?a=10&b=20` → Hiển thị **Tổng = 30**
- `http://localhost:3001/hello` hoặc `http://localhost:3001/sum?a=abc&b=20` → Trả về thông báo lỗi HTTP 400

---

## 📷 HÌNH ẢNH CHẠY CÁC BƯỚC VÀ KẾT QUẢ CUỐI CÙNG

### Bước 1: Khởi động Web Server `node bai07.js` tại cổng 3001
![Khởi động server cổng 3001](buoc-1-khoi-dong-server.png)

### Bước 2: Truy cập `/hello?name=Minh`
![Kết quả /hello?name=Minh](buoc-2-hello-minh.png)

### Bước 3: Truy cập `/sum?a=10&b=20`
![Kết quả /sum?a=10&b=20](buoc-3-sum-10-20.png)

### Bước 4: Kiểm thử thông báo lỗi khi giá trị tham số không hợp lệ (`/sum?a=abc&b=20`)
![Thông báo lỗi tham số không hợp lệ](buoc-4-loi-tham-so.png)
