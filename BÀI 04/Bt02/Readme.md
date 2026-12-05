# 🛒 BÀI TẬP 02: XÂY DỰNG WEBSITE TRA CỨU SẢN PHẨM (EXPRESS)

* **Sinh viên:** Trần Huỳnh Vũ | **MSSV:** CD-CNTT18B33 | **Lớp:** CĐ-CNTT18B

---

## PHẦN 1: CHẠY VÀ KIỂM THỬ TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1. Các lệnh thực hiện
```powershell
cd "C:\vũ 1111\Bai04\Bt02"
npm install
node app.js
```

**Các Route đã triển khai (12 sản phẩm mẫu gồm mã, tên, giá, danh mục):**
- `GET /products` — Hiển thị danh sách 12 sản phẩm
- `GET /products/:id` — Xem chi tiết sản phẩm (vd `/products/SP01`, trả HTTP 404 nếu không tồn tại)
- `GET /search?name=...` — Tìm kiếm sản phẩm theo tên (vd `/search?name=Laptop`)
- `GET /filter?maxPrice=...` — Lọc sản phẩm theo giá tối đa (vd `/filter?maxPrice=3000000`)

### 2. Ảnh chạy các bước và kết quả cuối cùng trên localhost
| Danh sách (`/products`) | Chi tiết (`/products/SP01`) |
|:---:|:---:|
| ![Danh sách](buoc-1-products.png) | ![Chi tiết](buoc-2-detail.png) |

| Tìm kiếm (`/search?name=Laptop`) | Lọc giá (`/filter?maxPrice=3000000`) |
|:---:|:---:|
| ![Tìm kiếm](buoc-3-search.png) | ![Lọc giá](buoc-4-filter.png) |

---

## PHẦN 2: CÁCH TRIỂN KHAI TRÊN FREE HOST & ĐƯỜNG LINK ỨNG DỤNG

### 1. Cách triển khai trên Render.com
1. Push thư mục `Bai04/Bt02` lên GitHub `https://github.com/vuu111/Node-JS`.
2. Trên Render chọn **New Web Service**, kết nối repo `vuu111/Node-JS`:
   - **Root Directory:** `Bai04/Bt02`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Chờ build thành công và kiểm tra trực tiếp `/products`, `/products/SP01`, `/search?name=Laptop`, `/filter?maxPrice=3000000`.

### 2. Đường link ứng dụng đã triển khai
- **URL ứng dụng Live:** *(Cập nhật sau khi Deploy trên Render: `https://<ten-service>.onrender.com/products`)*
