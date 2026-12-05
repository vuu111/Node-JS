<div align="center">

# 📦 BÀI TẬP 06: XÂY DỰNG MODULE TÍNH KẾT QUẢ HỌC TẬP

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0ea5e9?style=for-the-badge&logo=graduation-cap&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge&logo=id-card&logoColor=white)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Module](https://img.shields.io/badge/Node.js-CommonJS%20Module-339933?style=for-the-badge&logo=node.js&logoColor=white)](#)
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
| **Thư mục bài tập** | NodeJS → Bai03 → Bt06 |

---

## 🎯 YÊU CẦU BÀI THỰC HÀNH

Tạo hai tập tin `bai06.js` và `xulyDiem.js`:

| STT | Yêu cầu | Kỹ thuật áp dụng | Trạng thái |
|-----|---------|-------------------|-----------|
| 1 | Trong `xulyDiem.js`, xây dựng hàm tính điểm trung bình 3 môn | `tinhDiemTrungBinh(mon1, mon2, mon3)` | ✅ Hoàn thành |
| 2 | Xây dựng hàm xếp loại: Giỏi (>= 8), Khá (>= 6.5), Trung bình (>= 5), Yếu (< 5) | `xepLoaiHocTap(diemTB)` | ✅ Hoàn thành |
| 3 | Xuất các hàm từ module `xulyDiem.js` | `module.exports = { ... }` | ✅ Hoàn thành |
| 4 | Trong `bai06.js`, nạp và gọi các hàm bằng `require()` | `require('./xulyDiem')` | ✅ Hoàn thành |
| 5 | Tạo dữ liệu 3 sinh viên, hiển thị họ tên, điểm trung bình, xếp loại | `.map()` + `console.log()` | ✅ Hoàn thành |
| 6 | Lệnh chạy kiểm tra trên Terminal | `node bai06.js` | ✅ Hoàn thành |

---

## 🔄 SƠ ĐỒ HOẠT ĐỘNG MODULE COMMONJS

```mermaid
flowchart LR
    A["xulyDiem.js<br/>tinhDiemTrungBinh()<br/>xepLoaiHocTap()"] -->|"module.exports"| B["bai06.js<br/>require('./xulyDiem')"]
    B --> C["Dữ liệu 3 sinh viên<br/>(Điểm 3 môn)"]
    C --> D["Tính ĐTB & Xếp loại"]
    D --> E["Xuất bảng kết quả<br/>trên Terminal"]
```

---

## 💻 CÁC LỆNH THỰC HIỆN TRÊN MÁY TÍNH

```powershell
# 1. Di chuyển vào thư mục bài tập Bt06
cd "C:\vũ 1111\Bai03\Bt06"

# 2. Bật bảng mã UTF-8 tiếng Việt cho Terminal
chcp 65001

# 3. Chạy chương trình chính
node bai06.js
```
*(Hoặc nhấp đúp chạy file `run.bat` có sẵn trong thư mục).*

---

## 📷 HÌNH ẢNH CHẠY CÁC BƯỚC VÀ KẾT QUẢ CUỐI CÙNG

### Bước 1: Thực thi lệnh `node bai06.js` và xem kết quả trên Terminal

![Kết quả chạy node bai06.js](buoc-1-chay-bai06.png)

---

## 📊 KẾT QUẢ XUẤT RA TERMINAL

```text
===========================================================================================
          BÀI TẬP 06: XÂY DỰNG MODULE TÍNH KẾT QUẢ HỌC TẬP (NODE.JS COMMONJS)              
   Sinh viên thực hiện : TRẦN HUỲNH VŨ                                                     
   Mã số sinh viên     : CD-CNTT18B33                                                      
   Lớp                 : CĐ-CNTT18B                                                        
   Trường              : Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang                      
===========================================================================================

[THÔNG TIN] Đã nạp thành công module './xulyDiem.js' bằng require().

+-----+----------------+----------------------+-------+-------+-------+----------+------------+
| BẢNG TỔNG HỢP KẾT QUẢ HỌC TẬP CỦA 3 SINH VIÊN (TÍNH TỪ MODULE xulyDiem.js)                  |
+-----+----------------+----------------------+-------+-------+-------+----------+------------+
| STT | Mã Sinh Viên   | Họ và Tên            | Môn 1 | Môn 2 | Môn 3 | Điểm TB  | Xếp Loại   |
+-----+----------------+----------------------+-------+-------+-------+----------+------------+
|   1 | CD-CNTT18B33   | Trần Huỳnh Vũ        |   9.0 |   8.5 |   9.5 |     9.00 | Giỏi       |
|   2 | SV002          | Lê Thị Thảo Bình     |   7.0 |   6.5 |   7.5 |     7.00 | Khá        |
|   3 | SV003          | Nguyễn Văn An        |   4.5 |   4.0 |   5.0 |     4.50 | Yếu        |
+-----+----------------+----------------------+-------+-------+-------+----------+------------+

--- CHI TIẾT KẾT QUẢ HỌC TẬP TỪNG SINH VIÊN ---
1. Họ và tên: Trần Huỳnh Vũ        | Điểm trung bình: 9.00 | Xếp loại: Giỏi
2. Họ và tên: Lê Thị Thảo Bình     | Điểm trung bình: 7.00 | Xếp loại: Khá
3. Họ và tên: Nguyễn Văn An        | Điểm trung bình: 4.50 | Xếp loại: Yếu

--- THỐNG KÊ CHUNG ---
* Tổng số sinh viên       : 3
* Điểm trung bình cả nhóm : 6.83
* Thang xếp loại áp dụng  : Giỏi (>= 8.0) | Khá (>= 6.5) | Trung bình (>= 5.0) | Yếu (< 5.0)
```
