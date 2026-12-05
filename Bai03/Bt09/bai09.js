/**
 * ============================================================================
 * BÀI TẬP 09: XÓA DỮ LIỆU CÓ ĐIỀU KIỆN TRONG MONGODB
 * Môn học: NodeJS (Bài 3 — Module, File System và cơ sở dữ liệu)
 *
 * Sinh viên thực hiện : TRẦN HUỲNH VŨ
 * Mã sinh viên (MSSV) : CD-CNTT18B33
 * Lớp                 : CĐ-CNTT18B
 * Đơn vị đào tạo      : Khoa CNTT - Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
 * ============================================================================
 * YÊU CẦU ĐỀ BÀI:
 * 1. Kết nối database qlsinhvien, sử dụng collection riêng students_test.
 * 2. Thêm ít nhất 5 sinh viên mẫu có masv, hoten, tuoi, diem.
 * 3. Dùng deleteOne() xóa một sinh viên theo mã sinh viên.
 * 4. Dùng deleteMany() xóa các sinh viên có điểm dưới 5.
 * 5. Hiển thị số bản ghi đã xóa và danh sách còn lại bằng find().
 * 6. Lệnh chạy: node bai09.js
 * ============================================================================
 */

const { MongoClient } = require('mongodb');
const path = require('path');
const fs = require('fs');

const MONGO_URI = 'mongodb://127.0.0.1:27017';
const DB_NAME = 'qlsinhvien';
const COLLECTION_NAME = 'students_test';

function inBangSinhVien(tieuDe, danhSach) {
    const line = "+-----+----------------+----------------------+------+------+--------------------------+";
    console.log(line);
    console.log(`| ${tieuDe.padEnd(line.length - 4)} |`);
    console.log(line);
    console.log("| STT | Mã Sinh Viên   | Họ và Tên            | Tuổi | Điểm | MongoDB _id              |");
    console.log(line);

    danhSach.forEach((sv, idx) => {
        const stt = String(idx + 1).padStart(2);
        const ma = (sv.masv || '').padEnd(14);
        const ten = (sv.hoten || '').padEnd(20);
        const tuoi = String(sv.tuoi || '').padStart(3);
        const diem = (Number(sv.diem) || 0).toFixed(1).padStart(4);
        const idStr = String(sv._id || '').substring(0, 24).padEnd(24);
        console.log(`|  ${stt} | ${ma} | ${ten} |  ${tuoi} | ${diem} | ${idStr} |`);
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
    console.log("\n==========================================================================================");
    console.log("           BÀI TẬP 09: XÓA DỮ LIỆU CÓ ĐIỀU KIỆN TRONG MONGODB (NODE.JS)                   ");
    console.log("   Sinh viên thực hiện : TRẦN HUỲNH VŨ                                                    ");
    console.log("   Mã số sinh viên     : CD-CNTT18B33                                                     ");
    console.log("   Lớp                 : CĐ-CNTT18B                                                       ");
    console.log("   Trường              : Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang                     ");
    console.log("==========================================================================================\n");

    let client = null;
    let embeddedServer = null;

    try {
        const conn = await connectToMongo();
        client = conn.client;
        embeddedServer = conn.embeddedServer;

        const db = client.db(DB_NAME);
        const collection = db.collection(COLLECTION_NAME);
        console.log(`[DATABASE] Đang sử dụng database '${DB_NAME}', collection '${COLLECTION_NAME}'.`);

        // Làm sạch collection students_test trước khi chèn dữ liệu mẫu mới
        await collection.deleteMany({});

        // 1. Thêm 6 sinh viên mẫu có masv, hoten, tuoi, diem
        const danhSachMau = [
            { masv: "CD-CNTT18B33", hoten: "Trần Huỳnh Vũ", tuoi: 20, diem: 9.5 },
            { masv: "SV002", hoten: "Nguyễn Văn An", tuoi: 20, diem: 4.2 },
            { masv: "SV003", hoten: "Lê Thị Thảo Bình", tuoi: 19, diem: 7.8 },
            { masv: "SV004", hoten: "Phạm Quốc Cường", tuoi: 21, diem: 3.8 },
            { masv: "SV005", hoten: "Đặng Minh Đức", tuoi: 20, diem: 8.2 },
            { masv: "SV006", hoten: "Hoàng Gia Bảo", tuoi: 19, diem: 6.8 }
        ];

        console.log(`\n[THAO TÁC 1] Thêm ${danhSachMau.length} sinh viên mẫu vào collection '${COLLECTION_NAME}'...`);
        const kqThem = await collection.insertMany(danhSachMau);
        console.log(`✔ Đã thêm thành công ${kqThem.insertedCount} sinh viên.`);

        const danhSachBanDau = await collection.find({}).toArray();
        inBangSinhVien("DANH SÁCH SINH VIÊN BAN ĐẦU TRONG 'students_test'", danhSachBanDau);

        // 2. Dùng deleteOne() xóa 1 sinh viên theo mã sinh viên (SV005)
        const maCanXoa = "SV005";
        console.log(`\n[THAO TÁC 2] Thực hiện deleteOne({ masv: '${maCanXoa}' })...`);
        const kqXoaMot = await collection.deleteOne({ masv: maCanXoa });
        console.log(`✔ Số bản ghi đã xóa bằng deleteOne(): ${kqXoaMot.deletedCount} (Mã SV: ${maCanXoa})`);

        // 3. Dùng deleteMany() xóa các sinh viên có điểm dưới 5 (diem < 5)
        console.log(`\n[THAO TÁC 3] Thực hiện deleteMany({ diem: { $lt: 5 } }) để xóa sinh viên điểm < 5...`);
        const kqXoaNhieu = await collection.deleteMany({ diem: { $lt: 5 } });
        console.log(`✔ Số bản ghi đã xóa bằng deleteMany(): ${kqXoaNhieu.deletedCount} (Sinh viên có điểm < 5)`);

        // 4. Hiển thị tổng số bản ghi đã xóa và danh sách còn lại bằng find()
        const tongDaXoa = kqXoaMot.deletedCount + kqXoaNhieu.deletedCount;
        const danhSachConLai = await collection.find({}).toArray();

        console.log(`\n[THAO TÁC 4] Truy vấn danh sách còn lại bằng find():`);
        inBangSinhVien("DANH SÁCH SINH VIÊN CÒN LẠI SAU KHI XÓA", danhSachConLai);

        const totalTime = Date.now() - timeStart;
        console.log("\n======================== BÁO CÁO KẾT QUẢ BÀI 09 ========================");
        console.log(`* Số bản ghi thêm ban đầu : ${kqThem.insertedCount}`);
        console.log(`* Đã xóa qua deleteOne()  : ${kqXoaMot.deletedCount} bản ghi (masv: '${maCanXoa}')`);
        console.log(`* Đã xóa qua deleteMany() : ${kqXoaNhieu.deletedCount} bản ghi (diem < 5)`);
        console.log(`* Tổng số bản ghi đã xóa  : ${tongDaXoa} bản ghi`);
        console.log(`* Số bản ghi còn lại      : ${danhSachConLai.length} bản ghi`);
        console.log(`* Thời gian xử lý         : ${totalTime} ms`);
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
