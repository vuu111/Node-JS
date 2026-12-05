/**
 * ============================================================================
 * BÀI TẬP 05: WEBSITE QUẢN LÝ THƯ VIỆN THEO MÔ HÌNH MVC
 * Môn học: NodeJS (Bài 4 — Xây dựng web với nền tảng Express)
 *
 * Sinh viên thực hiện : TRẦN HUỲNH VŨ
 * Mã sinh viên (MSSV) : CD-CNTT18B33
 * Lớp                 : CĐ-CNTT18B
 * ============================================================================
 */

const express = require('express');
const path = require('path');
const bookRoutes = require('./Routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình View Engine Handlebars (hbs)
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'Views'));

// Middleware phục vụ file tĩnh & đọc dữ liệu form POST
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Middleware ghi nhật ký truy cập
app.use((req, res, next) => {
    res.on('finish', () => {
        console.log(`[LIBRARY LOG] ${new Date().toLocaleTimeString('vi-VN')} | ${req.method} ${req.originalUrl} -> HTTP ${res.statusCode}`);
    });
    next();
});

// Gắn bộ định tuyến MVC
app.use('/', bookRoutes);

// Middleware xử lý 404
app.use((req, res, next) => {
    const err = new Error(`Đường dẫn "${req.originalUrl}" không tồn tại.`);
    err.statusCode = 404;
    next(err);
});

// Middleware xử lý lỗi tập trung
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).render('error', {
        title: `Lỗi ${statusCode}`,
        statusCode,
        message: err.message || 'Đã xảy ra lỗi hệ thống.'
    });
});

app.listen(PORT, () => {
    console.log(`[Bt05] Website quan ly thu vien (MVC) dang chay tai: http://localhost:${PORT}/books`);
});
