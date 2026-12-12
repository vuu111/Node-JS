/**
 * ============================================================================
 * BÀI THỰC HÀNH 05: HỆ THỐNG API QUẢN LÝ CÔNG VIỆC HẰNG NGÀY (QUANLYCV)
 * Môn học: NodeJS — Xây dựng RESTful API với Express & MongoDB
 *
 * Sinh viên thực hiện : TRẦN HUỲNH VŨ
 * Mã sinh viên (MSSV) : CD-CNTT18B33
 * Lớp                 : CĐ-CNTT18B
 * ============================================================================
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const { connectDB, disconnectDB } = require('./config/db');
const { seedSampleTasksIfEmpty } = require('./models/taskModel');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware ghi nhật ký request API
app.use((req, res, next) => {
    res.on('finish', () => {
        console.log(`[API LOG] ${new Date().toLocaleTimeString('vi-VN')} | ${req.method} ${req.originalUrl} -> HTTP ${res.statusCode}`);
    });
    next();
});

// Middleware xử lý CORS & JSON
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Route kiểm tra trạng thái API (Health Check)
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Hệ thống API Quản lý Công việc (QuanlyCV) đang hoạt động bình thường.',
        endpoints: [
            'GET    /api/tasks',
            'GET    /api/tasks/:id',
            'POST   /api/tasks',
            'PUT    /api/tasks/:id',
            'DELETE /api/tasks/:id',
            'GET    /api/tasks?status=completed',
            'GET    /api/tasks?priority=high'
        ]
    });
});

// Gắn bộ định tuyến API chính
app.use('/api/tasks', taskRoutes);

// Xử lý lỗi cú pháp JSON không hợp lệ từ body request (HTTP 400)
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            success: false,
            message: 'Dữ liệu JSON gửi lên sai cú pháp.',
            error: err.message
        });
    }
    return next(err);
});

// Middleware xử lý đường dẫn không tồn tại (HTTP 404)
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Đường dẫn "${req.method} ${req.originalUrl}" không tồn tại trên hệ thống.`
    });
});

// Middleware xử lý lỗi hệ thống tập trung (HTTP 500 hoặc Validation/Cast error)
app.use((err, req, res, next) => {
    console.error('[SERVER ERROR]', err);

    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({
            success: false,
            message: 'Dữ liệu không hợp lệ.',
            errors
        });
    }

    if (err.name === 'CastError') {
        return res.status(400).json({
            success: false,
            message: `Giá trị "${err.value}" không đúng định dạng cho trường "${err.path}".`
        });
    }

    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({
        success: false,
        message: statusCode === 500 ? 'Đã xảy ra lỗi máy chủ nội bộ.' : err.message,
        error: process.env.NODE_ENV === 'production' ? undefined : err.message
    });
});

let serverInstance = null;

async function startServer() {
    await connectDB();
    await seedSampleTasksIfEmpty();

    return new Promise((resolve) => {
        serverInstance = app.listen(PORT, () => {
            console.log(`====================================================================`);
            console.log(`[QuanlyCV] API Quan ly Cong viec dang chay tai: http://localhost:${PORT}`);
            console.log(`[QuanlyCV] Endpoint chinh: http://localhost:${PORT}/api/tasks`);
            console.log(`====================================================================`);
            resolve(serverInstance);
        });
    });
}

if (require.main === module) {
    startServer().catch((err) => {
        console.error('[FATAL] Khong the khoi dong server:', err);
        process.exit(1);
    });

    const shutdown = async () => {
        console.log('\n[SHUTDOWN] Dang dong server va ngat ket noi MongoDB...');
        if (serverInstance) {
            await new Promise((resolve) => serverInstance.close(resolve));
        }
        await disconnectDB();
        process.exit(0);
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
}

module.exports = { app, startServer };
