/**
 * Model: Quản lý dữ liệu sách trong thư viện (ít nhất 10 quyển sách)
 * Mỗi quyển sách gồm: ma, ten, tacGia, theLoai, namXuatBan, soLuong
 */

const books = [
    { ma: 'S001', ten: 'Lập trình Node.js căn bản đến nâng cao', tacGia: 'Nguyễn Văn Minh', theLoai: 'Công nghệ thông tin', namXuatBan: 2024, soLuong: 12 },
    { ma: 'S002', ten: 'Express Framework thực chiến', tacGia: 'Trần Quốc Bảo', theLoai: 'Công nghệ thông tin', namXuatBan: 2025, soLuong: 8 },
    { ma: 'S003', ten: 'Cơ sở dữ liệu NoSQL MongoDB', tacGia: 'Lê Hoàng Nam', theLoai: 'Cơ sở dữ liệu', namXuatBan: 2023, soLuong: 10 },
    { ma: 'S004', ten: 'JavaScript ES6 Hiện Đại', tacGia: 'Phạm Thị Lan', theLoai: 'Lập trình Web', namXuatBan: 2024, soLuong: 15 },
    { ma: 'S005', ten: 'Clean Code - Mã nguồn sạch', tacGia: 'Robert C. Martin', theLoai: 'Kỹ thuật phần mềm', namXuatBan: 2020, soLuong: 6 },
    { ma: 'S006', ten: 'Cấu trúc dữ liệu và Giải thuật', tacGia: 'Đỗ Xuân Lôi', theLoai: 'Khoa học máy tính', namXuatBan: 2022, soLuong: 9 },
    { ma: 'S007', ten: 'Mạng máy tính cơ bản', tacGia: 'Nguyễn Hồng Sơn', theLoai: 'Hệ thống mạng', namXuatBan: 2021, soLuong: 7 },
    { ma: 'S008', ten: 'Thiết kế giao diện HTML5 & CSS3', tacGia: 'Vũ Ngọc Anh', theLoai: 'Lập trình Web', namXuatBan: 2024, soLuong: 14 },
    { ma: 'S009', ten: 'Nhập môn Trí tuệ nhân tạo', tacGia: 'Hoàng Kiếm', theLoai: 'Trí tuệ nhân tạo', namXuatBan: 2025, soLuong: 5 },
    { ma: 'S010', ten: 'An toàn thông tin mạng', tacGia: 'Bùi Thu Lâm', theLoai: 'Bảo mật', namXuatBan: 2023, soLuong: 11 }
];

function getAll() {
    return books;
}

function findByMa(ma) {
    const key = String(ma || '').trim().toUpperCase();
    return books.find((b) => b.ma.toUpperCase() === key) || null;
}

function search(keyword) {
    const q = String(keyword || '').trim().toLowerCase();
    if (!q) return books;
    return books.filter((b) =>
        b.ma.toLowerCase().includes(q) ||
        b.ten.toLowerCase().includes(q) ||
        b.tacGia.toLowerCase().includes(q) ||
        b.theLoai.toLowerCase().includes(q)
    );
}

function create(book) {
    books.push(book);
    return book;
}

function update(ma, updatedFields) {
    const existing = findByMa(ma);
    if (!existing) return null;
    existing.ten = updatedFields.ten;
    existing.tacGia = updatedFields.tacGia;
    existing.theLoai = updatedFields.theLoai;
    existing.namXuatBan = updatedFields.namXuatBan;
    existing.soLuong = updatedFields.soLuong;
    return existing;
}

function remove(ma) {
    const key = String(ma || '').trim().toUpperCase();
    const idx = books.findIndex((b) => b.ma.toUpperCase() === key);
    if (idx === -1) return false;
    books.splice(idx, 1);
    return true;
}

module.exports = {
    getAll,
    findByMa,
    search,
    create,
    update,
    remove
};
