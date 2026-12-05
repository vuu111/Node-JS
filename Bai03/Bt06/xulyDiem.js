/**
 * ============================================================================
 * MODULE XỬ LÝ ĐIỂM & XẾP LOẠI HỌC TẬP (xulyDiem.js)
 * Bài tập 06: Xây dựng Module tính kết quả học tập
 * Môn học: NodeJS (Bài 3 — Module, File System và cơ sở dữ liệu)
 *
 * Sinh viên thực hiện : TRẦN HUỲNH VŨ
 * Mã sinh viên (MSSV) : CD-CNTT18B33
 * Lớp                 : CĐ-CNTT18B
 * Đơn vị đào tạo      : Khoa CNTT - Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
 * ============================================================================
 */

/**
 * Tính điểm trung bình của 3 môn học.
 * @param {number} mon1 - Điểm môn thứ 1 (0 - 10)
 * @param {number} mon2 - Điểm môn thứ 2 (0 - 10)
 * @param {number} mon3 - Điểm môn thứ 3 (0 - 10)
 * @returns {number} Điểm trung bình làm tròn 2 chữ số thập phân
 */
function tinhDiemTrungBinh(mon1, mon2, mon3) {
    const danhSachDiem = [mon1, mon2, mon3];
    for (const d of danhSachDiem) {
        if (typeof d !== 'number' || Number.isNaN(d) || d < 0 || d > 10) {
            throw new Error(`Điểm không hợp lệ: ${d}. Điểm phải là số từ 0 đến 10.`);
        }
    }
    const dtb = (mon1 + mon2 + mon3) / 3;
    return Number(dtb.toFixed(2));
}

/**
 * Xếp loại học tập dựa trên điểm trung bình:
 * - Giỏi       : từ 8.0 trở lên
 * - Khá        : từ 6.5 đến dưới 8.0
 * - Trung bình : từ 5.0 đến dưới 6.5
 * - Yếu        : dưới 5.0
 * @param {number} diemTB - Điểm trung bình học tập
 * @returns {string} Chuỗi xếp loại học lực
 */
function xepLoaiHocTap(diemTB) {
    if (typeof diemTB !== 'number' || Number.isNaN(diemTB)) {
        throw new Error(`Điểm trung bình không hợp lệ: ${diemTB}`);
    }
    if (diemTB >= 8.0) return 'Giỏi';
    if (diemTB >= 6.5) return 'Khá';
    if (diemTB >= 5.0) return 'Trung bình';
    return 'Yếu';
}

// Xuất các hàm ra ngoài bằng module.exports theo chuẩn CommonJS
module.exports = {
    tinhDiemTrungBinh,
    xepLoaiHocTap
};
