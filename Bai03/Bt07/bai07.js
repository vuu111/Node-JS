/**
 * ============================================================================
 * BÀI TẬP 07: XỬ LÝ THAM SỐ URL TRÊN WEB SERVER (PORT 3001)
 * Môn học: NodeJS (Bài 3 — Module, File System và cơ sở dữ liệu)
 *
 * Sinh viên thực hiện : TRẦN HUỲNH VŨ
 * Mã sinh viên (MSSV) : CD-CNTT18B33
 * Lớp                 : CĐ-CNTT18B
 * Đơn vị đào tạo      : Khoa CNTT - Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
 * ============================================================================
 * YÊU CẦU ĐỀ BÀI:
 * 1. Sử dụng module http và đối tượng URL.
 * 2. Tạo Web Server tại cổng 3001.
 * 3. Khi truy cập /hello?name=Minh, hiển thị Xin chào Minh.
 * 4. Khi truy cập /sum?a=10&b=20, hiển thị Tổng = 30.
 * 5. Trả về thông báo lỗi nếu thiếu tham số hoặc giá trị không hợp lệ.
 * 6. Lệnh chạy: node bai07.js
 * ============================================================================
 */

const http = require('http');
const { URL } = require('url');

const PORT = 3001;
const HOST = 'localhost';

/**
 * Thoát ký tự đặc biệt HTML để tránh lỗi hiển thị hoặc XSS khi render tham số URL.
 * @param {string} value
 * @returns {string}
 */
function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * Kiểm tra chuỗi có phải số hợp lệ (không rỗng, không phải NaN/Infinity).
 * @param {string | null} raw
 * @returns {number | null}
 */
function parseValidNumber(raw) {
    if (raw === null) return null;
    const trimmed = raw.trim();
    if (trimmed === '') return null;
    const num = Number(trimmed);
    return Number.isFinite(num) ? num : null;
}

/**
 * Định dạng số gọn gàng (tránh dư số 0 hoặc sai số dấu phẩy động quá dài).
 * @param {number} num
 * @returns {string}
 */
function formatNumber(num) {
    return Number.isInteger(num) ? String(num) : String(Number(num.toFixed(6)));
}

const CSS_THEME = `
    :root {
        --bg-main: #060913;
        --card-bg: rgba(15, 23, 42, 0.82);
        --card-border: rgba(56, 189, 248, 0.25);
        --cyan: #38bdf8;
        --emerald: #10b981;
        --amber: #f59e0b;
        --rose: #ef4444;
        --text-white: #f8fafc;
        --text-dim: #94a3b8;
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
        min-height: 100vh;
        background-color: var(--bg-main);
        background-image:
            radial-gradient(at 0% 0%, rgba(14, 165, 233, 0.18) 0px, transparent 50%),
            radial-gradient(at 100% 100%, rgba(99, 102, 241, 0.16) 0px, transparent 50%);
        color: var(--text-white);
        font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
        padding: 28px 16px;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .container {
        width: 100%;
        max-width: 900px;
        display: flex;
        flex-direction: column;
        gap: 18px;
    }
    .nav-bar {
        background: var(--card-bg);
        border: 1px solid var(--card-border);
        border-radius: 16px;
        padding: 14px 22px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
    }
    .brand {
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 700;
        font-size: 15px;
    }
    .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--emerald);
        box-shadow: 0 0 10px var(--emerald);
    }
    .nav-links {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }
    .nav-link {
        color: var(--text-dim);
        text-decoration: none;
        padding: 7px 13px;
        border-radius: 10px;
        font-size: 13px;
        font-weight: 600;
        border: 1px solid rgba(148, 163, 184, 0.2);
        background: rgba(30, 41, 59, 0.55);
        transition: all 0.2s ease;
    }
    .nav-link:hover, .nav-link.active {
        color: #ffffff;
        border-color: var(--cyan);
        background: rgba(14, 165, 233, 0.2);
    }
    .card {
        background: var(--card-bg);
        border: 1px solid var(--card-border);
        border-radius: 20px;
        padding: 30px;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
    }
    .card-error {
        border-color: rgba(239, 68, 68, 0.45);
    }
    .badge {
        display: inline-block;
        padding: 5px 12px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 700;
        margin-bottom: 14px;
        letter-spacing: 0.4px;
    }
    .badge-ok {
        background: rgba(16, 185, 129, 0.16);
        color: #34d399;
        border: 1px solid rgba(16, 185, 129, 0.35);
    }
    .badge-err {
        background: rgba(239, 68, 68, 0.16);
        color: #fca5a5;
        border: 1px solid rgba(239, 68, 68, 0.4);
    }
    h1 {
        font-size: 32px;
        font-weight: 800;
        margin-bottom: 10px;
        color: #ffffff;
    }
    .subtext {
        color: var(--text-dim);
        font-size: 15px;
        line-height: 1.6;
        margin-bottom: 20px;
    }
    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 16px;
        margin-top: 12px;
    }
    .box {
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(148, 163, 184, 0.2);
        border-radius: 14px;
        padding: 18px;
    }
    .box h3 {
        font-size: 15px;
        color: var(--cyan);
        margin-bottom: 10px;
    }
    .mono {
        font-family: Consolas, 'Courier New', monospace;
        background: rgba(2, 6, 23, 0.75);
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 13px;
        color: #e2e8f0;
        border: 1px solid rgba(148, 163, 184, 0.2);
        display: block;
        margin: 8px 0 12px;
        word-break: break-all;
    }
    .form-row {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 10px;
    }
    input {
        flex: 1;
        min-width: 90px;
        padding: 9px 12px;
        border-radius: 9px;
        border: 1px solid rgba(148, 163, 184, 0.3);
        background: rgba(2, 6, 23, 0.75);
        color: #ffffff;
        font-size: 14px;
    }
    button {
        padding: 9px 16px;
        border: none;
        border-radius: 9px;
        background: linear-gradient(135deg, #0ea5e9, #6366f1);
        color: #ffffff;
        font-weight: 700;
        cursor: pointer;
    }
    .btn-link {
        display: inline-block;
        margin-top: 8px;
        color: var(--cyan);
        text-decoration: none;
        font-size: 13px;
        font-weight: 600;
    }
    .footer {
        text-align: center;
        color: #64748b;
        font-size: 13px;
    }
`;

function renderLayout({ title, activePath, isError = false, statusBadge, heading, bodyHtml }) {
    return `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)}</title>
    <style>${CSS_THEME}</style>
</head>
<body>
    <div class="container">
        <nav class="nav-bar">
            <div class="brand">
                <span class="dot"></span>
                <span>NODE.JS URL SERVER • PORT ${PORT}</span>
            </div>
            <div class="nav-links">
                <a class="nav-link ${activePath === '/' ? 'active' : ''}" href="/">Trang chủ</a>
                <a class="nav-link ${activePath === '/hello' ? 'active' : ''}" href="/hello?name=Minh">/hello?name=Minh</a>
                <a class="nav-link ${activePath === '/sum' ? 'active' : ''}" href="/sum?a=10&b=20">/sum?a=10&b=20</a>
                <a class="nav-link" href="/hello">Test thiếu name</a>
                <a class="nav-link" href="/sum?a=abc&b=20">Test lỗi sum</a>
            </div>
        </nav>

        <main class="card ${isError ? 'card-error' : ''}">
            <span class="badge ${isError ? 'badge-err' : 'badge-ok'}">${escapeHtml(statusBadge)}</span>
            <h1>${heading}</h1>
            ${bodyHtml}
        </main>

        <footer class="footer">
            Sinh viên: Trần Huỳnh Vũ • MSSV: CD-CNTT18B33 • Lớp: CĐ-CNTT18B • Bài 07 (Port ${PORT})
        </footer>
    </div>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
    // Phân tích URL bằng đối tượng URL chuẩn của Node.js
    const parsedUrl = new URL(req.url, `http://${req.headers.host || `${HOST}:${PORT}`}`);
    const pathname = parsedUrl.pathname;
    const searchParams = parsedUrl.searchParams;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    // ------------------------------------------------------------------------
    // ROUTE 1: TRANG CHỦ (/) - Bảng điều khiển & thử nghiệm nhanh các tham số
    // ------------------------------------------------------------------------
    if (pathname === '/' || pathname === '/index.html') {
        console.log(`[${new Date().toLocaleTimeString('vi-VN')}] [200] GET ${req.url}`);
        res.statusCode = 200;
        return res.end(renderLayout({
            title: 'Bài 07 - Xử lý tham số URL trên Web Server',
            activePath: '/',
            statusBadge: 'HTTP 200 OK • SẴN SÀNG XỬ LÝ THAM SỐ URL',
            heading: 'Xử lý tham số URL trên Web Server (Port 3001)',
            bodyHtml: `
                <p class="subtext">
                    Web Server sử dụng module <strong>http</strong> và đối tượng <strong>URL</strong> để đọc query string từ đường dẫn.
                </p>
                <div class="grid">
                    <div class="box">
                        <h3>1. Route /hello</h3>
                        <span class="mono">/hello?name=Minh</span>
                        <form class="form-row" action="/hello" method="GET">
                            <input type="text" name="name" value="Minh" placeholder="Nhập tên..." />
                            <button type="submit">Chạy /hello</button>
                        </form>
                    </div>
                    <div class="box">
                        <h3>2. Route /sum</h3>
                        <span class="mono">/sum?a=10&amp;b=20</span>
                        <form class="form-row" action="/sum" method="GET">
                            <input type="text" name="a" value="10" placeholder="Số a" />
                            <input type="text" name="b" value="20" placeholder="Số b" />
                            <button type="submit">Tính Tổng</button>
                        </form>
                    </div>
                </div>
            `
        }));
    }

    // ------------------------------------------------------------------------
    // ROUTE 2: /hello?name=Minh -> Hiển thị "Xin chào Minh"
    // ------------------------------------------------------------------------
    if (pathname === '/hello') {
        const rawName = searchParams.get('name');
        const trimmedName = rawName !== null ? rawName.trim() : '';

        if (trimmedName === '') {
            console.log(`[${new Date().toLocaleTimeString('vi-VN')}] [400] GET ${req.url} -> Thiếu hoặc rỗng tham số name`);
            res.statusCode = 400;
            return res.end(renderLayout({
                title: 'Lỗi 400 - Thiếu tham số name',
                activePath: '/hello',
                isError: true,
                statusBadge: 'HTTP 400 BAD REQUEST • LỖI THAM SỐ',
                heading: 'Lỗi: Thiếu tham số name hoặc giá trị không hợp lệ!',
                bodyHtml: `
                    <p class="subtext">
                        Đường dẫn <strong>/hello</strong> yêu cầu tham số <code>name</code> khác rỗng.
                    </p>
                    <span class="mono">Ví dụ hợp lệ: http://localhost:${PORT}/hello?name=Minh</span>
                    <a class="btn-link" href="/hello?name=Minh">➜ Thử ngay /hello?name=Minh</a>
                `
            }));
        }

        const safeName = escapeHtml(trimmedName);
        console.log(`[${new Date().toLocaleTimeString('vi-VN')}] [200] GET ${req.url} -> Xin chào ${trimmedName}`);
        res.statusCode = 200;
        return res.end(renderLayout({
            title: `Xin chào ${safeName} | Bài 07`,
            activePath: '/hello',
            statusBadge: 'HTTP 200 OK • ROUTE /hello',
            heading: `Xin chào ${safeName}`,
            bodyHtml: `
                <p class="subtext">
                    Server đã đọc thành công tham số <strong>name = "${safeName}"</strong> từ đối tượng <code>URL.searchParams</code>.
                </p>
                <span class="mono">URL yêu cầu: ${escapeHtml(req.url)}</span>
                <a class="btn-link" href="/">← Quay về trang chủ</a>
            `
        }));
    }

    // ------------------------------------------------------------------------
    // ROUTE 3: /sum?a=10&b=20 -> Hiển thị "Tổng = 30"
    // ------------------------------------------------------------------------
    if (pathname === '/sum') {
        const rawA = searchParams.get('a');
        const rawB = searchParams.get('b');
        const numA = parseValidNumber(rawA);
        const numB = parseValidNumber(rawB);

        if (rawA === null || rawB === null || rawA.trim() === '' || rawB.trim() === '') {
            console.log(`[${new Date().toLocaleTimeString('vi-VN')}] [400] GET ${req.url} -> Thiếu tham số a hoặc b`);
            res.statusCode = 400;
            return res.end(renderLayout({
                title: 'Lỗi 400 - Thiếu tham số a hoặc b',
                activePath: '/sum',
                isError: true,
                statusBadge: 'HTTP 400 BAD REQUEST • THIẾU THAM SỐ',
                heading: 'Lỗi: Thiếu tham số a hoặc b!',
                bodyHtml: `
                    <p class="subtext">
                        Đường dẫn <strong>/sum</strong> yêu cầu đầy đủ cả hai tham số số <code>a</code> và <code>b</code>.
                    </p>
                    <span class="mono">Ví dụ hợp lệ: http://localhost:${PORT}/sum?a=10&amp;b=20</span>
                    <a class="btn-link" href="/sum?a=10&b=20">➜ Thử ngay /sum?a=10&amp;b=20</a>
                `
            }));
        }

        if (numA === null || numB === null) {
            console.log(`[${new Date().toLocaleTimeString('vi-VN')}] [400] GET ${req.url} -> Giá trị không phải số hợp lệ`);
            res.statusCode = 400;
            return res.end(renderLayout({
                title: 'Lỗi 400 - Giá trị tham số không hợp lệ',
                activePath: '/sum',
                isError: true,
                statusBadge: 'HTTP 400 BAD REQUEST • GIÁ TRỊ KHÔNG HỢP LỆ',
                heading: 'Lỗi: Giá trị tham số a hoặc b không hợp lệ!',
                bodyHtml: `
                    <p class="subtext">
                        Tham số nhận được: <code>a = "${escapeHtml(rawA)}"</code>, <code>b = "${escapeHtml(rawB)}"</code>. Cả hai phải là giá trị số hợp lệ.
                    </p>
                    <span class="mono">Ví dụ hợp lệ: http://localhost:${PORT}/sum?a=10&amp;b=20</span>
                    <a class="btn-link" href="/sum?a=10&b=20">➜ Thử ngay /sum?a=10&amp;b=20</a>
                `
            }));
        }

        const tong = numA + numB;
        const tongStr = formatNumber(tong);
        console.log(`[${new Date().toLocaleTimeString('vi-VN')}] [200] GET ${req.url} -> Tổng = ${tongStr}`);
        res.statusCode = 200;
        return res.end(renderLayout({
            title: `Tổng = ${tongStr} | Bài 07`,
            activePath: '/sum',
            statusBadge: 'HTTP 200 OK • ROUTE /sum',
            heading: `Tổng = ${tongStr}`,
            bodyHtml: `
                <p class="subtext">
                    Phép tính thực hiện: <strong>${formatNumber(numA)} + ${formatNumber(numB)} = ${tongStr}</strong>
                </p>
                <span class="mono">URL yêu cầu: ${escapeHtml(req.url)}</span>
                <a class="btn-link" href="/">← Quay về trang chủ</a>
            `
        }));
    }

    // ------------------------------------------------------------------------
    // ROUTE 404: Đường dẫn không tồn tại
    // ------------------------------------------------------------------------
    console.log(`[${new Date().toLocaleTimeString('vi-VN')}] [404] GET ${req.url} -> Không tìm thấy đường dẫn`);
    res.statusCode = 404;
    return res.end(renderLayout({
        title: '404 - Không tìm thấy đường dẫn',
        activePath: '',
        isError: true,
        statusBadge: 'HTTP 404 NOT FOUND',
        heading: 'Lỗi 404: Đường dẫn không tồn tại!',
        bodyHtml: `
            <p class="subtext">
                Đường dẫn <code>${escapeHtml(pathname)}</code> không được hỗ trợ trên máy chủ này.
            </p>
            <span class="mono">Các đường dẫn hỗ trợ: / , /hello?name=Minh , /sum?a=10&amp;b=20</span>
            <a class="btn-link" href="/">← Quay về trang chủ</a>
        `
    }));
});

server.listen(PORT, () => {
    console.log("\n=====================================================================================");
    console.log("          BÀI TẬP 07: XỬ LÝ THAM SỐ URL TRÊN WEB SERVER (NODE.JS PORT 3001)          ");
    console.log("   Sinh viên thực hiện : TRẦN HUỲNH VŨ                                               ");
    console.log("   Mã số sinh viên     : CD-CNTT18B33                                                ");
    console.log("   Lớp                 : CĐ-CNTT18B                                                  ");
    console.log("   Trường              : Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang                ");
    console.log("=====================================================================================");
    console.log(`[SERVER] Đang lắng nghe tại: http://${HOST}:${PORT}`);
    console.log(`[ROUTE ] Trang chủ         : http://${HOST}:${PORT}/`);
    console.log(`[ROUTE ] Xin chào          : http://${HOST}:${PORT}/hello?name=Minh`);
    console.log(`[ROUTE ] Tính tổng         : http://${HOST}:${PORT}/sum?a=10&b=20`);
    console.log("Nhấn Ctrl + C để dừng máy chủ.\n");
});
