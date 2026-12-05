<div align="center">

# 🔗 BÀI TẬP 10: LIÊN KẾT HAI COLLECTION TRONG MONGODB

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0ea5e9?style=for-the-badge&logo=graduation-cap&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge&logo=id-card&logoColor=white)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![MongoDB](https://img.shields.io/badge/MongoDB-aggregate%20%2B%20%24lookup-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](#)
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
| **Thư mục bài tập** | NodeJS → Bai03 → Bt10 |

---

## 🎯 YÊU CẦU BÀI THỰC HÀNH

Tạo tập tin `bai10.js`:

| STT | Yêu cầu | Kỹ thuật áp dụng | Trạng thái |
|-----|---------|-------------------|-----------|
| 1 | Tạo collection `departments` gồm ít nhất 2 khoa (`makhoa`, `tenkhoa`) | `insertMany()` (3 khoa) | ✅ Hoàn thành |
| 2 | Tạo collection `students_join` gồm ít nhất 4 sinh viên (`masv`, `hoten`, `makhoa`) | `insertMany()` (5 sinh viên) | ✅ Hoàn thành |
| 3 | Liên kết sinh viên với khoa thông qua `makhoa` | `aggregate()` + `$lookup` + `$unwind` | ✅ Hoàn thành |
| 4 | Hiển thị danh sách sinh viên kèm cả mã khoa và tên khoa tương ứng | `$project` + bảng ASCII | ✅ Hoàn thành |
| 5 | Lệnh chạy kiểm tra trên Terminal | `node bai10.js` | ✅ Hoàn thành |

---

## 💻 CÁC LỆNH THỰC HIỆN TRÊN MÁY TÍNH

```powershell
# 1. Di chuyển vào thư mục bài tập Bt10
cd "C:\vũ 1111\Bai03\Bt10"

# 2. Bật bảng mã UTF-8 tiếng Việt cho Terminal
chcp 65001

# 3. Chạy chương trình liên kết 2 collection MongoDB
node bai10.js
```
*(Hoặc nhấp đúp chạy file `run.bat` có sẵn trong thư mục).*

---

## 📷 HÌNH ẢNH CHẠY CÁC BƯỚC VÀ KẾT QUẢ CUỐI CÙNG

### Bước 1: Thực thi `node bai10.js` (tạo `departments`, `students_join` và liên kết bằng `aggregate()` + `$lookup`)
![Kết quả chạy node bai10.js](buoc-1-chay-bai10.png)
