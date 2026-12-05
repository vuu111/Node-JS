<div align="center">

# 📁 BÀI TẬP 08: QUẢN LÝ TẬP TIN VỚI FILE SYSTEM

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0ea5e9?style=for-the-badge&logo=graduation-cap&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge&logo=id-card&logoColor=white)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![FS Module](https://img.shields.io/badge/Node.js-fs%20Module-339933?style=for-the-badge&logo=node.js&logoColor=white)](#)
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
| **Thư mục bài tập** | NodeJS → Bai03 → Bt08 |

---

## 🎯 YÊU CẦU BÀI THỰC HÀNH

Tạo tập tin `bai08.js`:

| STT | Yêu cầu | Hàm sử dụng | Trạng thái |
|-----|---------|-------------|-----------|
| 1 | Tạo thư mục `data` và tập tin `ghichu.txt` | `fs.mkdir()`, `fs.writeFile()` | ✅ Hoàn thành |
| 2 | Ghi vào tập tin ít nhất 3 dòng nội dung | `fs.writeFile(..., 'utf-8')` | ✅ Hoàn thành |
| 3 | Đổi tên tập tin thành `ghichu_moi.txt` | `fs.rename()` | ✅ Hoàn thành |
| 4 | Đọc và hiển thị nội dung sau khi đổi tên | `fs.readFile()` | ✅ Hoàn thành |
| 5 | Tạo tập tin `tam.txt`, sau đó xóa | `fs.writeFile()`, `fs.unlink()` | ✅ Hoàn thành |
| 6 | Hiển thị thông báo kết quả từng thao tác & chạy `node bai08.js` | `console.log()` | ✅ Hoàn thành |

---

## 💻 CÁC LỆNH THỰC HIỆN TRÊN MÁY TÍNH

```powershell
# 1. Di chuyển vào thư mục bài tập Bt08
cd "C:\vũ 1111\Bai03\Bt08"

# 2. Bật bảng mã UTF-8 tiếng Việt cho Terminal
chcp 65001

# 3. Chạy chương trình quản lý tập tin
node bai08.js
```
*(Hoặc nhấp đúp chạy file `run.bat` có sẵn trong thư mục).*

---

## 📷 HÌNH ẢNH CHẠY CÁC BƯỚC VÀ KẾT QUẢ CUỐI CÙNG

### Bước 1: Thực thi `node bai08.js` và kiểm tra kết quả từng thao tác
![Kết quả chạy node bai08.js](buoc-1-chay-bai08.png)
