/**
 * ============================================================================
 * BÀI TẬP 08: QUẢN LÝ TẬP TIN VỚI FILE SYSTEM (FS MODULE)
 * Môn học: NodeJS (Bài 3 — Module, File System và cơ sở dữ liệu)
 *
 * Sinh viên thực hiện : TRẦN HUỲNH VŨ
 * Mã sinh viên (MSSV) : CD-CNTT18B33
 * Lớp                 : CĐ-CNTT18B
 * Đơn vị đào tạo      : Khoa CNTT - Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
 * ============================================================================
 * YÊU CẦU ĐỀ BÀI:
 * 1. Sử dụng module fs tạo thư mục data và tập tin ghichu.txt.
 * 2. Ghi vào tập tin ít nhất 3 dòng nội dung.
 * 3. Đổi tên tập tin thành ghichu_moi.txt bằng fs.rename().
 * 4. Đọc và hiển thị nội dung sau khi đổi tên.
 * 5. Tạo tập tin tam.txt, sau đó xóa bằng fs.unlink().
 * 6. Hiển thị thông báo kết quả từng thao tác.
 * 7. Lệnh chạy: node bai08.js
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const ghiChuPath = path.join(dataDir, 'ghichu.txt');
const ghiChuMoiPath = path.join(dataDir, 'ghichu_moi.txt');
const tamPath = path.join(dataDir, 'tam.txt');

console.log("\n===========================================================================================");
console.log("           BÀI TẬP 08: QUẢN LÝ TẬP TIN VỚI FILE SYSTEM (MODULE FS - NODE.JS)               ");
console.log("   Sinh viên thực hiện : TRẦN HUỲNH VŨ                                                     ");
console.log("   Mã số sinh viên     : CD-CNTT18B33                                                      ");
console.log("   Lớp                 : CĐ-CNTT18B                                                        ");
console.log("   Trường              : Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang                      ");
console.log("===========================================================================================\n");

// Bước 1: Tạo thư mục data bằng fs.mkdir()
fs.mkdir(dataDir, { recursive: true }, (err) => {
    if (err) {
        console.error("[LỖI BƯỚC 1] Không thể tạo thư mục data:", err.message);
        return;
    }
    console.log(`[BƯỚC 1] ✔ Đã tạo (hoặc xác nhận tồn tại) thư mục: ${dataDir}`);

    // Bước 2: Tạo tập tin ghichu.txt và ghi ít nhất 3 dòng nội dung bằng fs.writeFile()
    const noiDungGhiChu = [
        "Dòng 1: Sinh viên thực hiện: Trần Huỳnh Vũ (MSSV: CD-CNTT18B33)",
        "Dòng 2: Lớp CĐ-CNTT18B - Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang",
        "Dòng 3: Thực hành quản lý thư mục và tập tin với module fs trong Node.js",
        "Dòng 4: Thao tác hoàn tất: tạo thư mục, ghi file, đổi tên, đọc và xóa file tạm"
    ].join('\r\n') + '\r\n';

    fs.writeFile(ghiChuPath, noiDungGhiChu, 'utf-8', (err) => {
        if (err) {
            console.error("[LỖI BƯỚC 2] Không thể tạo và ghi ghichu.txt:", err.message);
            return;
        }
        console.log(`[BƯỚC 2] ✔ Đã tạo tập tin 'ghichu.txt' và ghi 4 dòng nội dung thành công.`);

        // Bước 3: Đổi tên tập tin ghichu.txt thành ghichu_moi.txt bằng fs.rename()
        fs.rename(ghiChuPath, ghiChuMoiPath, (err) => {
            if (err) {
                console.error("[LỖI BƯỚC 3] Không thể đổi tên tập tin:", err.message);
                return;
            }
            console.log(`[BƯỚC 3] ✔ Đã đổi tên 'ghichu.txt' -> 'ghichu_moi.txt' bằng fs.rename() thành công.`);

            // Bước 4: Đọc và hiển thị nội dung sau khi đổi tên bằng fs.readFile()
            fs.readFile(ghiChuMoiPath, 'utf-8', (err, data) => {
                if (err) {
                    console.error("[LỖI BƯỚC 4] Không thể đọc tập tin ghichu_moi.txt:", err.message);
                    return;
                }
                console.log(`[BƯỚC 4] ✔ Đọc nội dung tập tin 'ghichu_moi.txt' thành công:`);
                console.log("+-----------------------------------------------------------------------------------------+");
                console.log("| NỘI DUNG TẬP TIN data/ghichu_moi.txt                                                    |");
                console.log("+-----------------------------------------------------------------------------------------+");
                data.trim().split(/\r?\n/).forEach((line) => {
                    console.log(`| ${line.padEnd(87)} |`);
                });
                console.log("+-----------------------------------------------------------------------------------------+");

                // Bước 5: Tạo tập tin tam.txt bằng fs.writeFile(), sau đó xóa bằng fs.unlink()
                fs.writeFile(tamPath, 'Đây là tập tin tạm thời dùng để kiểm thử fs.unlink().\r\n', 'utf-8', (err) => {
                    if (err) {
                        console.error("[LỖI BƯỚC 5a] Không thể tạo tập tin tam.txt:", err.message);
                        return;
                    }
                    console.log(`\n[BƯỚC 5] ✔ Đã tạo tập tin tạm 'data/tam.txt' thành công.`);

                    fs.unlink(tamPath, (err) => {
                        if (err) {
                            console.error("[LỖI BƯỚC 5b] Không thể xóa tập tin tam.txt:", err.message);
                            return;
                        }
                        console.log(`[BƯỚC 6] ✔ Đã xóa tập tin 'data/tam.txt' bằng fs.unlink() thành công.`);

                        // Kiểm tra danh sách tập tin hiện còn trong thư mục data
                        fs.readdir(dataDir, (err, files) => {
                            if (err) {
                                console.error("[LỖI] Không thể kiểm tra thư mục data:", err.message);
                                return;
                            }
                            console.log("\n======================== BÁO CÁO KẾT QUẢ BÀI 08 ========================");
                            console.log(`* Thư mục làm việc       : ${dataDir}`);
                            console.log(`* Tập tin còn trong data : ${files.join(', ')}`);
                            console.log(`* Kiểm tra tam.txt       : ${fs.existsSync(tamPath) ? 'Vẫn còn' : 'Đã bị xóa hoàn toàn'}`);
                            console.log("========================================================================\n");
                        });
                    });
                });
            });
        });
    });
});
