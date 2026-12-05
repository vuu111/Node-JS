/**
 * ============================================================================
 * BÀI TẬP 04: XÂY DỰNG ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP (EXPRESS + HANDLEBARS)
 * Môn học: NodeJS (Bài 4 — Xây dựng web với nền tảng Express)
 *
 * Sinh viên thực hiện : TRẦN HUỲNH VŨ
 * Mã sinh viên (MSSV) : CD-CNTT18B33
 * Lớp                 : CĐ-CNTT18B
 * ============================================================================
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Template Engine Handlebars (hbs)
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Middleware phân tích dữ liệu form POST (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

function xepLoaiHocTap(diemTB) {
    if (diemTB >= 8.0) return 'Giỏi';
    if (diemTB >= 6.5) return 'Khá';
    if (diemTB >= 5.0) return 'Trung bình';
    return 'Yếu';
}

function parseDiem(raw, label) {
    if (raw === undefined || String(raw).trim() === '') {
        const err = new Error(`Thiếu ${label}. Vui lòng nhập đầy đủ.`);
        err.statusCode = 400;
        throw err;
    }
    const num = Number(raw);
    if (!Number.isFinite(num) || num < 0 || num > 10) {
        const err = new Error(`${label} không hợp lệ ("${raw}"). Điểm phải là số từ 0 đến 10.`);
        err.statusCode = 400;
        throw err;
    }
    return num;
}

// GET /: Hiển thị biểu mẫu nhập điểm
app.get('/', (req, res) => {
    res.status(200).render('index', {
        title: 'Nhập điểm học tập',
        form: { hoTen: 'Trần Huỳnh Vũ', diemTX: '9.0', diemGK: '8.5', diemCK: '9.5' }
    });
});

// POST /tinh-diem: Tiếp nhận dữ liệu, kiểm tra hợp lệ, tính ĐTB (20% / 30% / 50%)
app.post('/tinh-diem', (req, res, next) => {
    try {
        const hoTen = String(req.body.hoTen || '').trim();
        if (!hoTen) {
            const err = new Error('Họ và tên sinh viên không được để trống.');
            err.statusCode = 400;
            throw err;
        }

        const diemTX = parseDiem(req.body.diemTX, 'điểm thường xuyên');
        const diemGK = parseDiem(req.body.diemGK, 'điểm giữa kỳ');
        const diemCK = parseDiem(req.body.diemCK, 'điểm cuối kỳ');

        // Trọng số 20%, 30%, 50%
        const diemTB = Number((diemTX * 0.2 + diemGK * 0.3 + diemCK * 0.5).toFixed(2));
        const xepLoai = xepLoaiHocTap(diemTB);

        res.status(200).render('index', {
            title: 'Kết quả học tập',
            form: { hoTen, diemTX, diemGK, diemCK },
            result: {
                hoTen,
                diemTX: diemTX.toFixed(1),
                diemGK: diemGK.toFixed(1),
                diemCK: diemCK.toFixed(1),
                diemTB: diemTB.toFixed(2),
                xepLoai
            }
        });
    } catch (err) {
        next(err);
    }
});

// Middleware xử lý đường dẫn không tồn tại (404)
app.use((req, res, next) => {
    const err = new Error(`Không tìm thấy đường dẫn: ${req.originalUrl}`);
    err.statusCode = 404;
    next(err);
});

// Middleware xử lý lỗi tập trung (Validation & Server Error)
app.use((err, req, res, next) => {
    const status = err.statusCode || 500;
    res.status(status).render('index', {
        title: `Lỗi ${status}`,
        form: req.body || {},
        errorMessage: err.message || 'Đã xảy ra lỗi xử lý trên máy chủ.'
    });
});

app.listen(PORT, () => {
    console.log(`[Bt04] Ung dung tinh diem hoc tap (Handlebars) dang chay tai: http://localhost:${PORT}`);
});
