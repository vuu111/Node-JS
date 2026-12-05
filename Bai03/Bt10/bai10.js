/**
 * ============================================================================
 * BÀI TẬP 10: LIÊN KẾT HAI COLLECTION TRONG MONGODB ($LOOKUP)
 * Môn học: NodeJS (Bài 3 — Module, File System và cơ sở dữ liệu)
 *
 * Sinh viên thực hiện : TRẦN HUỲNH VŨ
 * Mã sinh viên (MSSV) : CD-CNTT18B33
 * Lớp                 : CĐ-CNTT18B
 * Đơn vị đào tạo      : Khoa CNTT - Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
 * ============================================================================
 * YÊU CẦU ĐỀ BÀI:
 * 1. Tạo collection departments gồm ít nhất 2 khoa, mỗi khoa có makhoa, tenkhoa.
 * 2. Tạo collection students_join gồm ít nhất 4 sinh viên, mỗi sinh viên có masv, hoten, makhoa.
 * 3. Sử dụng aggregate() kết hợp $lookup để liên kết sinh viên với khoa thông qua makhoa.
 * 4. Hiển thị danh sách sinh viên kèm tên khoa tương ứng.
 * 5. Đảm bảo kết quả không chỉ hiển thị mã khoa mà còn có tên khoa.
 * 6. Lệnh chạy: node bai10.js
 * ============================================================================
 */

const { MongoClient } = require('mongodb');
const path = require('path');
const fs = require('fs');

const MONGO_URI = 'mongodb://127.0.0.1:27017';
const DB_NAME = 'qlsinhvien';
const COL_DEPARTMENTS = 'departments';
const COL_STUDENTS_JOIN = 'students_join';

function inBangKhoa(danhSachKhoa) {
    const line = "+-----+----------+----------------------------------+";
    console.log(line);
    console.log(`| ${"DANH SÁCH CÁC KHOA (COLLECTION 'departments')".padEnd(line.length - 4)} |`);
    console.log(line);
    console.log("| STT | Mã Khoa  | Tên Khoa                         |");
    console.log(line);
    danhSachKhoa.forEach((k, idx) => {
        console.log(`|  ${String(idx + 1).padStart(2)} | ${k.makhoa.padEnd(8)} | ${k.tenkhoa.padEnd(32)} |`);
    });
    console.log(line);
}

function inBangLienKet(danhSachLienKet) {
    const line = "+-----+----------------+----------------------+----------+----------------------------------+";
    console.log(line);
    console.log(`| ${"KẾT QUẢ LIÊN KẾT SINH VIÊN VÀ KHOA BẰNG aggregate() + $lookup".padEnd(line.length - 4)} |`);
    console.log(line);
    console.log("| STT | Mã Sinh Viên   | Họ và Tên            | Mã Khoa  | Tên Khoa Tương Ứng               |");
    console.log(line);
    danhSachLienKet.forEach((row, idx) => {
        const stt = String(idx + 1).padStart(2);
        const masv = (row.masv || '').padEnd(14);
        const hoten = (row.hoten || '').padEnd(20);
        const makhoa = (row.makhoa || '').padEnd(8);
        const tenkhoa = (row.tenkhoa || 'Chưa phân khoa').padEnd(32);
        console.log(`|  ${stt} | ${masv} | ${hoten} | ${makhoa} | ${tenkhoa} |`);
    });
    console.log(line);
}

async function connectToMongo() {
    let client = new MongoClient(MONGO_URI, { serverSelectionTimeoutMS: 1500 });
    let embeddedServer = null;

    try {
        await client.connect();
        console.log(`[✓ KẾT NỐI] Đã kết nối thành công tới dịch vụ MongoDB tại: ${MONGO_URI}`);
    } catch (err) {
        console.log(`[⚡ TỰ ĐỘNG] Kích hoạt Engine MongoDB lưu trữ cục bộ tại cổng 27017...`);
        const { MongoMemoryServer } = require('mongodb-memory-server');
        const dbPath = path.resolve(__dirname, '../data/db');
        if (!fs.existsSync(dbPath)) fs.mkdirSync(dbPath, { recursive: true });

        embeddedServer = await MongoMemoryServer.create({
            instance: { port: 27017, dbPath: dbPath }
        });
        client = new MongoClient(MONGO_URI);
        await client.connect();
        console.log(`[✓ KẾT NỐI] Đã kích hoạt và kết nối Engine MongoDB cục bộ: ${MONGO_URI}`);
    }

    return { client, embeddedServer };
}

async function main() {
    const timeStart = Date.now();
    console.log("\n=================================================================================================");
    console.log("           BÀI TẬP 10: LIÊN KẾT HAI COLLECTION TRONG MONGODB ($LOOKUP - NODE.JS)                 ");
    console.log("   Sinh viên thực hiện : TRẦN HUỲNH VŨ                                                           ");
    console.log("   Mã số sinh viên     : CD-CNTT18B33                                                            ");
    console.log("   Lớp                 : CĐ-CNTT18B                                                              ");
    console.log("   Trường              : Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang                            ");
    console.log("=================================================================================================\n");

    let client = null;
    let embeddedServer = null;

    try {
        const conn = await connectToMongo();
        client = conn.client;
        embeddedServer = conn.embeddedServer;

        const db = client.db(DB_NAME);
        const departmentsCol = db.collection(COL_DEPARTMENTS);
        const studentsJoinCol = db.collection(COL_STUDENTS_JOIN);
        console.log(`[DATABASE] Đang sử dụng database '${DB_NAME}'.`);

        // Làm sạch 2 collection trước khi khởi tạo dữ liệu mẫu
        await departmentsCol.deleteMany({});
        await studentsJoinCol.deleteMany({});

        // 1. Tạo collection departments gồm 3 khoa (makhoa, tenkhoa)
        const danhSachKhoa = [
            { makhoa: "CNTT", tenkhoa: "Công nghệ Thông tin" },
            { makhoa: "KT", tenkhoa: "Kế toán - Tài chính" },
            { makhoa: "CK", tenkhoa: "Cơ khí - Tự động hóa" }
        ];
        console.log(`\n[THAO TÁC 1] Tạo dữ liệu cho collection '${COL_DEPARTMENTS}' (${danhSachKhoa.length} khoa)...`);
        await departmentsCol.insertMany(danhSachKhoa);
        inBangKhoa(danhSachKhoa);

        // 2. Tạo collection students_join gồm 5 sinh viên (masv, hoten, makhoa)
        const danhSachSinhVien = [
            { masv: "CD-CNTT18B33", hoten: "Trần Huỳnh Vũ", makhoa: "CNTT" },
            { masv: "SV002", hoten: "Lê Thị Thảo Bình", makhoa: "CNTT" },
            { masv: "SV003", hoten: "Nguyễn Văn An", makhoa: "KT" },
            { masv: "SV004", hoten: "Phạm Quốc Cường", makhoa: "CK" },
            { masv: "SV005", hoten: "Đặng Minh Đức", makhoa: "CNTT" }
        ];
        console.log(`\n[THAO TÁC 2] Tạo dữ liệu cho collection '${COL_STUDENTS_JOIN}' (${danhSachSinhVien.length} sinh viên)...`);
        await studentsJoinCol.insertMany(danhSachSinhVien);
        console.log(`✔ Đã thêm thành công ${danhSachSinhVien.length} sinh viên vào '${COL_STUDENTS_JOIN}'.`);

        // 3. Sử dụng aggregate() kết hợp $lookup để liên kết students_join với departments qua makhoa
        console.log(`\n[THAO TÁC 3] Thực thi aggregate() + $lookup liên kết '${COL_STUDENTS_JOIN}' <-> '${COL_DEPARTMENTS}' qua 'makhoa':\n`);
        const ketQuaLienKet = await studentsJoinCol.aggregate([
            {
                $lookup: {
                    from: COL_DEPARTMENTS,
                    localField: 'makhoa',
                    foreignField: 'makhoa',
                    as: 'thongTinKhoa'
                }
            },
            {
                $unwind: {
                    path: '$thongTinKhoa',
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project: {
                    _id: 0,
                    masv: 1,
                    hoten: 1,
                    makhoa: 1,
                    tenkhoa: '$thongTinKhoa.tenkhoa'
                }
            }
        ]).toArray();

        // 4. Hiển thị danh sách sinh viên kèm mã khoa và tên khoa tương ứng
        inBangLienKet(ketQuaLienKet);

        console.log("\n--- CHI TIẾT DANH SÁCH SINH VIÊN KÈM TÊN KHOA ---");
        ketQuaLienKet.forEach((item, idx) => {
            console.log(`${idx + 1}. [${item.masv}] ${item.hoten.padEnd(20)} | Mã khoa: ${item.makhoa.padEnd(4)} | Tên khoa: ${item.tenkhoa}`);
        });

        const totalTime = Date.now() - timeStart;
        console.log("\n======================== BÁO CÁO KẾT QUẢ BÀI 10 ========================");
        console.log(`* Số khoa trong 'departments'    : ${danhSachKhoa.length} khoa`);
        console.log(`* Số SV trong 'students_join'    : ${danhSachSinhVien.length} sinh viên`);
        console.log(`* Số bản ghi sau $lookup         : ${ketQuaLienKet.length} bản ghi (đủ Mã khoa & Tên khoa)`);
        console.log(`* Thời gian xử lý                : ${totalTime} ms`);
        console.log("========================================================================\n");

    } catch (error) {
        console.error("❌ ĐÃ XẢY RA LỖI:", error);
    } finally {
        if (client) {
            await client.close();
            console.log("[KẾT THÚC] Đã đóng kết nối MongoDB an toàn.");
        }
        if (embeddedServer) {
            await embeddedServer.stop();
        }
    }
}

main();
