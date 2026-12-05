<div align="center">

# 🗑️ BÀI TẬP 09: XÓA DỮ LIỆU CÓ ĐIỀU KIỆN TRONG MONGODB

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0ea5e9?style=for-the-badge&logo=graduation-cap&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge&logo=id-card&logoColor=white)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![MongoDB](https://img.shields.io/badge/MongoDB-deleteOne%20%26%20deleteMany-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](#)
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
| **Thư mục bài tập** | NodeJS → Bai03 → Bt09 |

---

## 🎯 YÊU CẦU BÀI THỰC HÀNH

Tạo tập tin `bai09.js`:

| STT | Yêu cầu | Phương thức / Toán tử | Trạng thái |
|-----|---------|----------------------|-----------|
| 1 | Kết nối database `qlsinhvien`, dùng collection riêng `students_test` | `MongoClient`, `db.collection('students_test')` | ✅ Hoàn thành |
| 2 | Thêm ít nhất 5 sinh viên mẫu (`masv`, `hoten`, `tuoi`, `diem`) | `collection.insertMany()` | ✅ Hoàn thành |
| 3 | Xóa một sinh viên theo mã sinh viên (`SV005`) | `collection.deleteOne({ masv: 'SV005' })` | ✅ Hoàn thành |
| 4 | Xóa các sinh viên có điểm dưới 5 | `collection.deleteMany({ diem: { $lt: 5 } })` | ✅ Hoàn thành |
| 5 | Hiển thị số bản ghi đã xóa và danh sách còn lại | `deletedCount`, `collection.find({}).toArray()` | ✅ Hoàn thành |
| 6 | Lệnh chạy kiểm tra trên Terminal | `node bai09.js` | ✅ Hoàn thành |

---

## 💻 CÁC LỆNH THỰC HIỆN TRÊN MÁY TÍNH

```powershell
# 1. Di chuyển vào thư mục bài tập Bt09
cd "C:\vũ 1111\Bai03\Bt09"

# 2. Bật bảng mã UTF-8 tiếng Việt cho Terminal
chcp 65001

# 3. Chạy chương trình xóa dữ liệu MongoDB
node bai09.js
```
*(Hoặc nhấp đúp chạy file `run.bat` có sẵn trong thư mục).*

---

## 📷 HÌNH ẢNH CHẠY CÁC BƯỚC VÀ KẾT QUẢ CUỐI CÙNG

### Bước 1: Thực thi `node bai09.js` (thêm mẫu, `deleteOne`, `deleteMany`, hiển thị danh sách còn lại)
![Kết quả chạy node bai09.js](buoc-1-chay-bai09.png)
