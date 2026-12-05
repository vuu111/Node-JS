/**
 * ============================================================================
 * BÀI TẬP 06: XÂY DỰNG MODULE TÍNH KẾT QUẢ HỌC TẬP
 * Môn học: NodeJS (Bài 3 — Module, File System và cơ sở dữ liệu)
 *
 * Sinh viên thực hiện : TRẦN HUỲNH VŨ
 * Mã sinh viên (MSSV) : CD-CNTT18B33
 * Lớp                 : CĐ-CNTT18B
 * Đơn vị đào tạo      : Khoa CNTT - Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
 * ============================================================================
 * YÊU CẦU ĐỀ BÀI:
 * 1. Tạo hai tập tin bai06.js và xulyDiem.js.
 * 2. Trong xulyDiem.js, xây dựng các hàm tính điểm trung bình của 3 môn và
 *    xếp loại học tập: Giỏi (từ 8), Khá (từ 6,5), Trung bình (từ 5), Yếu (dưới 5).
 * 3. Xuất các hàm bằng module.exports.
 * 4. Trong bai06.js, sử dụng require() để gọi các hàm.
 * 5. Tạo dữ liệu 3 sinh viên, hiển thị họ tên, điểm trung bình và xếp loại trên Terminal.
 * 6. Lệnh chạy: node bai06.js
 * ============================================================================
 */

// Sử dụng require() để nạp các hàm từ module ./xulyDiem.js
const { tinhDiemTrungBinh, xepLoaiHocTap } = require('./xulyDiem');

// Tạo dữ liệu 3 sinh viên với điểm 3 môn học
const danhSachSinhVien = [
    {
        maSV: 'CD-CNTT18B33',
        hoTen: 'Trần Huỳnh Vũ',
        mon1: 9.0,
        mon2: 8.5,
        mon3: 9.5
    },
    {
        maSV: 'SV002',
        hoTen: 'Lê Thị Thảo Bình',
        mon1: 7.0,
        mon2: 6.5,
        mon3: 7.5
    },
    {
        maSV: 'SV003',
        hoTen: 'Nguyễn Văn An',
        mon1: 4.5,
        mon2: 4.0,
        mon3: 5.0
    }
];

// Tính điểm trung bình và xếp loại cho từng sinh viên bằng module xulyDiem
const ketQuaHocTap = danhSachSinhVien.map((sv) => {
    const diemTB = tinhDiemTrungBinh(sv.mon1, sv.mon2, sv.mon3);
    const xepLoai = xepLoaiHocTap(diemTB);
    return {
        ...sv,
        diemTB,
        xepLoai
    };
});

// Hiển thị tiêu đề chương trình trên Terminal
console.log("\n===========================================================================================");
console.log("          BÀI TẬP 06: XÂY DỰNG MODULE TÍNH KẾT QUẢ HỌC TẬP (NODE.JS COMMONJS)              ");
console.log("   Sinh viên thực hiện : TRẦN HUỲNH VŨ                                                     ");
console.log("   Mã số sinh viên     : CD-CNTT18B33                                                      ");
console.log("   Lớp                 : CĐ-CNTT18B                                                        ");
console.log("   Trường              : Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang                      ");
console.log("===========================================================================================\n");

console.log("[THÔNG TIN] Đã nạp thành công module './xulyDiem.js' bằng require().\n");

// In bảng kết quả học tập chuẩn ASCII
const duongKe = "+-----+----------------+----------------------+-------+-------+-------+----------+------------+";
const tieuDeBang = "BẢNG TỔNG HỢP KẾT QUẢ HỌC TẬP CỦA 3 SINH VIÊN (TÍNH TỪ MODULE xulyDiem.js)".padEnd(duongKe.length - 4);
console.log(duongKe);
console.log(`| ${tieuDeBang} |`);
console.log(duongKe);
console.log("| STT | Mã Sinh Viên   | Họ và Tên            | Môn 1 | Môn 2 | Môn 3 | Điểm TB  | Xếp Loại   |");
console.log(duongKe);

ketQuaHocTap.forEach((sv, idx) => {
    const stt = String(idx + 1).padStart(2);
    const ma = sv.maSV.padEnd(14);
    const ten = sv.hoTen.padEnd(20);
    const m1 = sv.mon1.toFixed(1).padStart(5);
    const m2 = sv.mon2.toFixed(1).padStart(5);
    const m3 = sv.mon3.toFixed(1).padStart(5);
    const dtb = sv.diemTB.toFixed(2).padStart(8);
    const loai = sv.xepLoai.padEnd(10);
    console.log(`|  ${stt} | ${ma} | ${ten} | ${m1} | ${m2} | ${m3} | ${dtb} | ${loai} |`);
});

console.log(duongKe);

// In danh sách tóm tắt theo đúng yêu cầu: họ tên, điểm trung bình, xếp loại
console.log("\n--- CHI TIẾT KẾT QUẢ HỌC TẬP TỪNG SINH VIÊN ---");
ketQuaHocTap.forEach((sv, idx) => {
    console.log(
        `${idx + 1}. Họ và tên: ${sv.hoTen.padEnd(20)} | Điểm trung bình: ${sv.diemTB.toFixed(2)} | Xếp loại: ${sv.xepLoai}`
    );
});

// Thống kê nhanh
const tongDTB = ketQuaHocTap.reduce((acc, sv) => acc + sv.diemTB, 0);
const dtbChung = (tongDTB / ketQuaHocTap.length).toFixed(2);
console.log("\n--- THỐNG KÊ CHUNG ---");
console.log(`* Tổng số sinh viên       : ${ketQuaHocTap.length}`);
console.log(`* Điểm trung bình cả nhóm : ${dtbChung}`);
console.log("* Thang xếp loại áp dụng  : Giỏi (>= 8.0) | Khá (>= 6.5) | Trung bình (>= 5.0) | Yếu (< 5.0)\n");
