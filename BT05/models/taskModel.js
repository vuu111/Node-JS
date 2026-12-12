const mongoose = require('mongoose');

const PRIORITY_VALUES = ['low', 'medium', 'high'];
const STATUS_VALUES = ['pending', 'in_progress', 'completed'];

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Tiêu đề công việc (title) là bắt buộc.'],
            trim: true,
            minlength: [1, 'Tiêu đề công việc không được để trống.'],
            maxlength: [200, 'Tiêu đề công việc không được vượt quá 200 ký tự.']
        },
        description: {
            type: String,
            default: '',
            trim: true,
            maxlength: [2000, 'Mô tả công việc không được vượt quá 2000 ký tự.']
        },
        dueDate: {
            type: Date,
            default: null
        },
        priority: {
            type: String,
            enum: {
                values: PRIORITY_VALUES,
                message: 'Mức độ ưu tiên (priority) chỉ chấp nhận: low, medium, high.'
            },
            default: 'medium'
        },
        status: {
            type: String,
            enum: {
                values: STATUS_VALUES,
                message: 'Trạng thái (status) chỉ chấp nhận: pending, in_progress, completed.'
            },
            default: 'pending'
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

const Task = mongoose.model('Task', taskSchema);

/**
 * Khởi tạo dữ liệu mẫu ban đầu nếu collection tasks đang trống.
 */
async function seedSampleTasksIfEmpty() {
    const count = await Task.countDocuments();
    if (count > 0) return;

    const sampleTasks = [
        {
            title: 'Hoàn thành API Quản lý Công việc Bài 05',
            description: 'Xây dựng đầy đủ CRUD API với Express, Mongoose, chuẩn JSON và kiểm thử bằng Postman.',
            dueDate: new Date('2026-12-15T17:00:00.000Z'),
            priority: 'high',
            status: 'completed'
        },
        {
            title: 'Ôn tập kiến thức MongoDB & Mongoose Schema',
            description: 'Thực hành validation, ObjectId, query filter theo status và priority.',
            dueDate: new Date('2026-12-16T10:00:00.000Z'),
            priority: 'high',
            status: 'in_progress'
        },
        {
            title: 'Kiểm thử toàn bộ endpoint bằng Postman',
            description: 'Test các mã trạng thái 200, 201, 400, 404 bao gồm trường hợp dữ liệu không hợp lệ.',
            dueDate: new Date('2026-12-17T14:30:00.000Z'),
            priority: 'medium',
            status: 'pending'
        },
        {
            title: 'Viết tài liệu hướng dẫn README.md & Deploy Render',
            description: 'Chụp ảnh chạy localhost, hướng dẫn triển khai free host kèm link ứng dụng live.',
            dueDate: new Date('2026-12-18T09:00:00.000Z'),
            priority: 'medium',
            status: 'completed'
        },
        {
            title: 'Sao lưu mã nguồn lên GitHub Node-JS',
            description: 'Kiểm tra cấu trúc thư mục Bai05/QuanlyCV trước khi push lên GitHub.',
            dueDate: new Date('2026-12-19T20:00:00.000Z'),
            priority: 'low',
            status: 'pending'
        }
    ];

    await Task.insertMany(sampleTasks);
    console.log(`[SEED] Da tao san ${sampleTasks.length} cong viec mau trong MongoDB.`);
}

module.exports = {
    Task,
    PRIORITY_VALUES,
    STATUS_VALUES,
    seedSampleTasksIfEmpty
};
