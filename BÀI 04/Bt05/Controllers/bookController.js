const bookModel = require('../Models/bookModel');

/**
 * Kiểm tra tính hợp lệ dữ liệu sách đầu vào.
 */
function validateBookPayload(body, isCreate) {
    const ma = String(body.ma || '').trim().toUpperCase();
    const ten = String(body.ten || '').trim();
    const tacGia = String(body.tacGia || '').trim();
    const theLoai = String(body.theLoai || '').trim();
    const namXuatBan = Number(body.namXuatBan);
    const soLuong = Number(body.soLuong);

    const errors = [];
    if (isCreate && !ma) errors.push('Mã sách không được để trống.');
    if (!ten) errors.push('Tên sách không được để trống.');
    if (!tacGia) errors.push('Tác giả không được để trống.');
    if (!theLoai) errors.push('Thể loại không được để trống.');

    const currentYear = new Date().getFullYear();
    if (!Number.isInteger(namXuatBan) || namXuatBan < 1900 || namXuatBan > currentYear + 1) {
        errors.push(`Năm xuất bản phải là số nguyên từ 1900 đến ${currentYear + 1}.`);
    }
    if (!Number.isInteger(soLuong) || soLuong < 0) {
        errors.push('Số lượng phải là số nguyên >= 0.');
    }

    return {
        errors,
        data: { ma, ten, tacGia, theLoai, namXuatBan, soLuong }
    };
}

// Danh sách sách & tìm kiếm
exports.listBooks = (req, res) => {
    const keyword = String(req.query.q || '').trim();
    const list = keyword ? bookModel.search(keyword) : bookModel.getAll();
    res.status(200).render('books', {
        title: 'Danh sách sách thư viện',
        books: list,
        keyword,
        totalCount: list.length
    });
};

// Xem chi tiết sách
exports.detailBook = (req, res, next) => {
    const book = bookModel.findByMa(req.params.ma);
    if (!book) {
        const err = new Error(`Không tìm thấy quyển sách có mã "${req.params.ma}".`);
        err.statusCode = 404;
        return next(err);
    }
    res.status(200).render('detail', {
        title: book.ten,
        book
    });
};

// Hiển thị form thêm sách
exports.showAddForm = (req, res) => {
    res.status(200).render('form', {
        title: 'Thêm sách mới',
        isEdit: false,
        actionUrl: '/books/add',
        book: {}
    });
};

// Xử lý thêm sách mới
exports.addBook = (req, res) => {
    const { errors, data } = validateBookPayload(req.body, true);
    if (data.ma && bookModel.findByMa(data.ma)) {
        errors.push(`Mã sách "${data.ma}" đã tồn tại trong thư viện.`);
    }

    if (errors.length > 0) {
        return res.status(400).render('form', {
            title: 'Thêm sách mới',
            isEdit: false,
            actionUrl: '/books/add',
            book: req.body,
            errorMessage: errors.join(' ')
        });
    }

    bookModel.create(data);
    res.redirect('/books');
};

// Hiển thị form sửa sách
exports.showEditForm = (req, res, next) => {
    const book = bookModel.findByMa(req.params.ma);
    if (!book) {
        const err = new Error(`Không tìm thấy quyển sách có mã "${req.params.ma}" để chỉnh sửa.`);
        err.statusCode = 404;
        return next(err);
    }
    res.status(200).render('form', {
        title: `Chỉnh sửa sách ${book.ma}`,
        isEdit: true,
        actionUrl: `/books/${encodeURIComponent(book.ma)}/edit`,
        book
    });
};

// Xử lý cập nhật sách
exports.editBook = (req, res, next) => {
    const existing = bookModel.findByMa(req.params.ma);
    if (!existing) {
        const err = new Error(`Không tìm thấy quyển sách có mã "${req.params.ma}".`);
        err.statusCode = 404;
        return next(err);
    }

    const { errors, data } = validateBookPayload(req.body, false);
    if (errors.length > 0) {
        return res.status(400).render('form', {
            title: `Chỉnh sửa sách ${existing.ma}`,
            isEdit: true,
            actionUrl: `/books/${encodeURIComponent(existing.ma)}/edit`,
            book: { ...req.body, ma: existing.ma },
            errorMessage: errors.join(' ')
        });
    }

    bookModel.update(existing.ma, data);
    res.redirect('/books');
};

// Xóa sách
exports.deleteBook = (req, res, next) => {
    const deleted = bookModel.remove(req.params.ma);
    if (!deleted) {
        const err = new Error(`Không tìm thấy quyển sách có mã "${req.params.ma}" để xóa.`);
        err.statusCode = 404;
        return next(err);
    }
    res.redirect('/books');
};
