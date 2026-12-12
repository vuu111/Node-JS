const mongoose = require('mongoose');
const { Task, PRIORITY_VALUES, STATUS_VALUES } = require('../models/taskModel');

/**
 * Kiểm tra định dạng MongoDB ObjectId hợp lệ (24 ký tự hex).
 */
function isValidObjectId(id) {
    return typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id) && mongoose.Types.ObjectId.isValid(id);
}

/**
 * Kiểm tra và chuẩn hóa dữ liệu công việc đầu vào cho POST / PUT.
 */
function validateTaskPayload(body, isUpdate = false) {
    const errors = [];
    const data = {};

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        errors.push('Dữ liệu gửi lên phải là một đối tượng JSON hợp lệ.');
        return { errors, data };
    }

    const allowedFields = ['title', 'description', 'dueDate', 'priority', 'status'];
    const hasUpdatableField = allowedFields.some((field) => Object.prototype.hasOwnProperty.call(body, field));

    if (isUpdate && !hasUpdatableField) {
        errors.push('Vui lòng cung cấp ít nhất một trường cần cập nhật (title, description, dueDate, priority, status).');
        return { errors, data };
    }

    // Kiểm tra title
    if (!isUpdate || body.title !== undefined) {
        if (typeof body.title !== 'string' || body.title.trim().length === 0) {
            errors.push('Tiêu đề công việc (title) không được để trống và phải là chuỗi ký tự.');
        } else if (body.title.trim().length > 200) {
            errors.push('Tiêu đề công việc (title) không được vượt quá 200 ký tự.');
        } else {
            data.title = body.title.trim();
        }
    }

    // Kiểm tra description
    if (body.description !== undefined) {
        if (typeof body.description !== 'string') {
            errors.push('Mô tả công việc (description) phải là chuỗi ký tự.');
        } else if (body.description.trim().length > 2000) {
            errors.push('Mô tả công việc (description) không được vượt quá 2000 ký tự.');
        } else {
            data.description = body.description.trim();
        }
    }

    // Kiểm tra dueDate
    if (body.dueDate !== undefined) {
        if (body.dueDate === null || body.dueDate === '') {
            data.dueDate = null;
        } else {
            const parsedDate = new Date(body.dueDate);
            if (Number.isNaN(parsedDate.getTime())) {
                errors.push('Thời hạn (dueDate) không hợp lệ. Vui lòng dùng định dạng YYYY-MM-DD hoặc ISO 8601.');
            } else {
                data.dueDate = parsedDate;
            }
        }
    }

    // Kiểm tra priority
    if (body.priority !== undefined) {
        if (typeof body.priority !== 'string' || !PRIORITY_VALUES.includes(body.priority.trim().toLowerCase())) {
            errors.push(`Mức độ ưu tiên (priority) không hợp lệ. Chỉ chấp nhận: ${PRIORITY_VALUES.join(', ')}.`);
        } else {
            data.priority = body.priority.trim().toLowerCase();
        }
    }

    // Kiểm tra status
    if (body.status !== undefined) {
        if (typeof body.status !== 'string' || !STATUS_VALUES.includes(body.status.trim().toLowerCase())) {
            errors.push(`Trạng thái (status) không hợp lệ. Chỉ chấp nhận: ${STATUS_VALUES.join(', ')}.`);
        } else {
            data.status = body.status.trim().toLowerCase();
        }
    }

    return { errors, data };
}

// GET /api/tasks (hỗ trợ lọc ?status=... và ?priority=...)
exports.getAllTasks = async (req, res, next) => {
    try {
        const filter = {};
        const errors = [];

        if (req.query.status !== undefined && req.query.status !== '') {
            const status = String(req.query.status).trim().toLowerCase();
            if (!STATUS_VALUES.includes(status)) {
                errors.push(`Tham số lọc status="${req.query.status}" không hợp lệ. Chỉ chấp nhận: ${STATUS_VALUES.join(', ')}.`);
            } else {
                filter.status = status;
            }
        }

        if (req.query.priority !== undefined && req.query.priority !== '') {
            const priority = String(req.query.priority).trim().toLowerCase();
            if (!PRIORITY_VALUES.includes(priority)) {
                errors.push(`Tham số lọc priority="${req.query.priority}" không hợp lệ. Chỉ chấp nhận: ${PRIORITY_VALUES.join(', ')}.`);
            } else {
                filter.priority = priority;
            }
        }

        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Tham số truy vấn không hợp lệ.',
                errors
            });
        }

        const tasks = await Task.find(filter).sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            message: 'Lấy danh sách công việc thành công.',
            count: tasks.length,
            filters: filter,
            data: tasks
        });
    } catch (error) {
        return next(error);
    }
};

// GET /api/tasks/:id
exports.getTaskById = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: `ID công việc "${id}" không đúng định dạng ObjectId hợp lệ.`
            });
        }

        const task = await Task.findById(id);
        if (!task) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy công việc có ID "${id}".`
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Lấy chi tiết công việc thành công.',
            data: task
        });
    } catch (error) {
        return next(error);
    }
};

// POST /api/tasks
exports.createTask = async (req, res, next) => {
    try {
        const { errors, data } = validateTaskPayload(req.body, false);
        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Dữ liệu tạo công việc không hợp lệ.',
                errors
            });
        }

        const newTask = await Task.create(data);
        return res.status(201).json({
            success: true,
            message: 'Thêm công việc mới thành công.',
            data: newTask
        });
    } catch (error) {
        return next(error);
    }
};

// PUT /api/tasks/:id
exports.updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: `ID công việc "${id}" không đúng định dạng ObjectId hợp lệ.`
            });
        }

        const { errors, data } = validateTaskPayload(req.body, true);
        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Dữ liệu cập nhật công việc không hợp lệ.',
                errors
            });
        }

        const updatedTask = await Task.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true
        });

        if (!updatedTask) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy công việc có ID "${id}" để cập nhật.`
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Cập nhật công việc thành công.',
            data: updatedTask
        });
    } catch (error) {
        return next(error);
    }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: `ID công việc "${id}" không đúng định dạng ObjectId hợp lệ.`
            });
        }

        const deletedTask = await Task.findByIdAndDelete(id);
        if (!deletedTask) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy công việc có ID "${id}" để xóa.`
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Xóa công việc thành công.',
            data: deletedTask
        });
    } catch (error) {
        return next(error);
    }
};
