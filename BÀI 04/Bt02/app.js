/**
 * ============================================================================
 * BÀI TẬP 02: XÂY DỰNG WEBSITE TRA CỨU SẢN PHẨM (EXPRESS FRAMEWORK)
 * Môn học: NodeJS (Bài 4 — Xây dựng web với nền tảng Express)
 *
 * Sinh viên thực hiện : TRẦN HUỲNH VŨ
 * Mã sinh viên (MSSV) : CD-CNTT18B33
 * Lớp                 : CĐ-CNTT18B
 * ============================================================================
 */

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Mảng dữ liệu 12 sản phẩm (mã, tên, giá, danh mục)
const products = [
    { id: 'SP01', name: 'Laptop Dell Inspiron 15', price: 15500000, category: 'Laptop', description: 'Intel Core i5 Gen 13, RAM 16GB, SSD 512GB.' },
    { id: 'SP02', name: 'MacBook Air M2 2024', price: 24900000, category: 'Laptop', description: 'Chip Apple M2, màn hình Liquid Retina 13.6 inch.' },
    { id: 'SP03', name: 'Chuột Logitech G102', price: 420000, category: 'Phụ kiện', description: 'Chuột gaming RGB 8000 DPI siêu nhạy.' },
    { id: 'SP04', name: 'Bàn phím cơ Keychron K2', price: 1850000, category: 'Phụ kiện', description: 'Bàn phím cơ không dây Bluetooth 75%.' },
    { id: 'SP05', name: 'Màn hình LG UltraGear 24 inch', price: 3900000, category: 'Màn hình', description: 'Tấm nền IPS 144Hz Full HD chuẩn màu sRGB.' },
    { id: 'SP06', name: 'Tai nghe Sony WH-1000XM5', price: 7800000, category: 'Âm thanh', description: 'Chống ồn chủ động hàng đầu, pin 30 giờ.' },
    { id: 'SP07', name: 'Ổ cứng SSD Samsung 980 1TB', price: 2150000, category: 'Linh kiện', description: 'NVMe PCIe Gen 3 tốc độ đọc 3500MB/s.' },
    { id: 'SP08', name: 'Điện thoại iPhone 15 128GB', price: 19500000, category: 'Điện thoại', description: 'Chip A16 Bionic, cổng USB-C, Dynamic Island.' },
    { id: 'SP09', name: 'Điện thoại Samsung Galaxy S24', price: 17900000, category: 'Điện thoại', description: 'Màn hình Dynamic AMOLED 2X 120Hz, Galaxy AI.' },
    { id: 'SP10', name: 'Loa Bluetooth JBL Flip 6', price: 2690000, category: 'Âm thanh', description: 'Kháng nước IP67, âm bass mạnh mẽ.' },
    { id: 'SP11', name: 'USB Kingston 64GB 3.2', price: 190000, category: 'Phụ kiện', description: 'Nhỏ gọn, truyền dữ liệu tốc độ cao USB 3.2.' },
    { id: 'SP12', name: 'Webcam Logitech C920 HD Pro', price: 1650000, category: 'Phụ kiện', description: 'Quay Full HD 1080p sắc nét cho học trực tuyến.' }
];

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatVND(price) {
    return Number(price).toLocaleString('vi-VN') + ' ₫';
}

function renderLayout({ title, heading, subtitle = '', contentHtml }) {
    return `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)} | Tra cứu sản phẩm</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Segoe UI', system-ui, sans-serif; background: #0b1120; color: #e2e8f0; padding: 24px 16px; }
        .wrap { max-width: 1020px; margin: 0 auto; }
        .topbar { background: rgba(15,23,42,0.9); border: 1px solid rgba(56,189,248,0.25); border-radius: 14px; padding: 14px 20px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; }
        .topbar a { color: #38bdf8; text-decoration: none; font-weight: 700; margin-right: 14px; font-size: 14px; }
        .forms { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 14px; margin-bottom: 20px; }
        .form-box { background: rgba(15,23,42,0.85); border: 1px solid rgba(148,163,184,0.2); border-radius: 12px; padding: 14px; display: flex; gap: 8px; }
        input { flex: 1; padding: 9px 12px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.3); background: #020617; color: #fff; font-size: 14px; }
        button { padding: 9px 15px; border: none; border-radius: 8px; background: linear-gradient(135deg, #0ea5e9, #6366f1); color: #fff; font-weight: 700; cursor: pointer; }
        .card { background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.22); border-radius: 16px; padding: 24px; }
        h1 { font-size: 26px; margin-bottom: 6px; color: #fff; }
        .sub { color: #94a3b8; font-size: 14px; margin-bottom: 18px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { text-align: left; padding: 12px 10px; border-bottom: 1px solid rgba(148,163,184,0.16); font-size: 14px; }
        th { color: #38bdf8; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; }
        .tag { display: inline-block; padding: 3px 10px; border-radius: 999px; background: rgba(56,189,248,0.15); color: #7dd3fc; font-size: 12px; font-weight: 600; }
        .price { color: #34d399; font-weight: 700; }
        .btn-sm { display: inline-block; padding: 6px 12px; border-radius: 8px; background: rgba(14,165,233,0.2); border: 1px solid rgba(56,189,248,0.4); color: #e0f2fe; text-decoration: none; font-size: 13px; font-weight: 600; }
        .empty { padding: 24px; text-align: center; background: rgba(239,68,68,0.12); border: 1px solid rgba(239,68,68,0.35); border-radius: 12px; color: #fca5a5; }
        footer { text-align: center; color: #64748b; font-size: 13px; margin-top: 20px; }
    </style>
</head>
<body>
<div class="wrap">
    <div class="topbar">
        <div>
            <a href="/products">📦 Danh sách sản phẩm (/products)</a>
            <a href="/search?name=Laptop">🔍 Tìm "Laptop"</a>
            <a href="/filter?maxPrice=3000000">💰 Giá ≤ 3.000.000₫</a>
        </div>
        <span style="color:#94a3b8;font-size:13px;">Trần Huỳnh Vũ • CD-CNTT18B33</span>
    </div>

    <div class="forms">
        <form class="form-box" action="/search" method="GET">
            <input type="text" name="name" placeholder="Tìm theo tên sản phẩm..." />
            <button type="submit">Tìm kiếm</button>
        </form>
        <form class="form-box" action="/filter" method="GET">
            <input type="number" name="maxPrice" min="0" placeholder="Giá tối đa (VD: 5000000)" />
            <button type="submit">Lọc theo giá</button>
        </form>
    </div>

    <div class="card">
        <h1>${escapeHtml(heading)}</h1>
        ${subtitle ? `<p class="sub">${escapeHtml(subtitle)}</p>` : ''}
        ${contentHtml}
    </div>

    <footer>Bài 04 - Bt02: Website Tra cứu Sản phẩm với Express Framework</footer>
</div>
</body>
</html>`;
}

function renderProductTable(list) {
    if (list.length === 0) {
        return `<div class="empty"><strong>Không tìm thấy sản phẩm nào phù hợp!</strong><br/><br/><a class="btn-sm" href="/products">← Xem toàn bộ sản phẩm</a></div>`;
    }
    const rows = list.map((p) => `
        <tr>
            <td><strong>${escapeHtml(p.id)}</strong></td>
            <td>${escapeHtml(p.name)}</td>
            <td><span class="tag">${escapeHtml(p.category)}</span></td>
            <td class="price">${formatVND(p.price)}</td>
            <td><a class="btn-sm" href="/products/${encodeURIComponent(p.id)}">Chi tiết</a></td>
        </tr>
    `).join('');

    return `<table>
        <thead>
            <tr><th>Mã SP</th><th>Tên sản phẩm</th><th>Danh mục</th><th>Giá bán</th><th>Thao tác</th></tr>
        </thead>
        <tbody>${rows}</tbody>
    </table>`;
}

// Trang chủ chuyển hướng sang /products
app.get('/', (req, res) => {
    res.redirect('/products');
});

// Route 1: Danh sách sản phẩm (/products)
app.get('/products', (req, res) => {
    res.status(200).send(renderLayout({
        title: 'Danh sách sản phẩm',
        heading: `Danh sách sản phẩm (${products.length} mặt hàng)`,
        subtitle: 'Dữ liệu mẫu gồm mã, tên, giá và danh mục sản phẩm.',
        contentHtml: renderProductTable(products)
    }));
});

// Route 2: Xem chi tiết sản phẩm (/products/:id)
app.get('/products/:id', (req, res) => {
    const targetId = String(req.params.id || '').trim().toUpperCase();
    const product = products.find((p) => p.id.toUpperCase() === targetId);

    if (!product) {
        return res.status(404).send(renderLayout({
            title: 'Không tìm thấy sản phẩm',
            heading: `Không tìm thấy sản phẩm mã "${targetId}"`,
            contentHtml: `<div class="empty">Sản phẩm có mã <strong>${escapeHtml(targetId)}</strong> không tồn tại trong hệ thống.<br/><br/><a class="btn-sm" href="/products">← Quay lại danh sách</a></div>`
        }));
    }

    res.status(200).send(renderLayout({
        title: product.name,
        heading: product.name,
        subtitle: `Thông tin chi tiết sản phẩm mã ${product.id}`,
        contentHtml: `
            <div style="line-height:1.9; font-size:15px;">
                <p><strong>Mã sản phẩm:</strong> ${escapeHtml(product.id)}</p>
                <p><strong>Danh mục:</strong> <span class="tag">${escapeHtml(product.category)}</span></p>
                <p><strong>Giá niêm yết:</strong> <span class="price">${formatVND(product.price)}</span></p>
                <p><strong>Mô tả:</strong> ${escapeHtml(product.description)}</p>
                <br/>
                <a class="btn-sm" href="/products">← Quay lại danh sách sản phẩm</a>
            </div>
        `
    }));
});

// Route 3: Tìm kiếm theo tên (/search?name=...)
app.get('/search', (req, res) => {
    const keyword = String(req.query.name || '').trim();
    if (!keyword) {
        return res.status(400).send(renderLayout({
            title: 'Thiếu từ khóa tìm kiếm',
            heading: 'Vui lòng nhập từ khóa tên sản phẩm',
            contentHtml: `<div class="empty">Tham số <code>name</code> đang trống. Ví dụ hợp lệ: <code>/search?name=Laptop</code><br/><br/><a class="btn-sm" href="/products">← Quay lại danh sách</a></div>`
        }));
    }

    const matched = products.filter((p) => p.name.toLowerCase().includes(keyword.toLowerCase()));
    res.status(matched.length ? 200 : 404).send(renderLayout({
        title: `Tìm kiếm: ${keyword}`,
        heading: `Kết quả tìm kiếm cho "${keyword}" (${matched.length} sản phẩm)`,
        subtitle: `Đường dẫn: /search?name=${keyword}`,
        contentHtml: renderProductTable(matched)
    }));
});

// Route 4: Lọc sản phẩm theo giá (/filter?maxPrice=...)
app.get('/filter', (req, res) => {
    const rawMax = req.query.maxPrice;
    const maxPrice = rawMax !== undefined && String(rawMax).trim() !== '' ? Number(rawMax) : NaN;

    if (!Number.isFinite(maxPrice) || maxPrice < 0) {
        return res.status(400).send(renderLayout({
            title: 'Giá lọc không hợp lệ',
            heading: 'Tham số maxPrice không hợp lệ',
            contentHtml: `<div class="empty">Vui lòng truyền <code>maxPrice</code> là số >= 0. Ví dụ: <code>/filter?maxPrice=3000000</code><br/><br/><a class="btn-sm" href="/products">← Quay lại danh sách</a></div>`
        }));
    }

    const filtered = products.filter((p) => p.price <= maxPrice);
    res.status(filtered.length ? 200 : 404).send(renderLayout({
        title: `Lọc giá <= ${formatVND(maxPrice)}`,
        heading: `Sản phẩm có giá ≤ ${formatVND(maxPrice)} (${filtered.length} sản phẩm)`,
        subtitle: `Đường dẫn: /filter?maxPrice=${maxPrice}`,
        contentHtml: renderProductTable(filtered)
    }));
});

// 404 chung cho các đường dẫn không hợp lệ
app.use((req, res) => {
    res.status(404).send(renderLayout({
        title: '404 - Không tìm thấy trang',
        heading: '404 - Đường dẫn không tồn tại',
        contentHtml: `<div class="empty">Không tìm thấy đường dẫn <code>${escapeHtml(req.originalUrl)}</code>.<br/><br/><a class="btn-sm" href="/products">← Về danh sách sản phẩm</a></div>`
    }));
});

app.listen(PORT, () => {
    console.log(`[Bt02] Website tra cuu san pham dang chay tai: http://localhost:${PORT}/products`);
});
