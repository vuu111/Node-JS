/**
 * ============================================================================
 * BÀI TẬP 03: XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP (EXPRESS MIDDLEWARE)
 * Môn học: NodeJS (Bài 4 — Xây dựng web với nền tảng Express)
 *
 * Sinh viên thực hiện : TRẦN HUỲNH VŨ
 * Mã sinh viên (MSSV) : CD-CNTT18B33
 * Lớp                 : CĐ-CNTT18B
 * ============================================================================
 */

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_ACCESS_CODE = process.env.ADMIN_KEY || 'cntt18b';
const SERVER_START = Date.now();

// Bộ nhớ tạm lưu thống kê và nhật ký truy cập
const stats = {
    totalRequests: 0,
    byStatus: { 200: 0, 403: 0, 404: 0 },
    byPath: {},
    logs: []
};

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// 1. Middleware đếm số lượng yêu cầu gửi đến máy chủ
function requestCounterMiddleware(req, res, next) {
    stats.totalRequests += 1;
    stats.byPath[req.path] = (stats.byPath[req.path] || 0) + 1;
    next();
}

// 2. Middleware ghi nhật ký (thời gian, phương thức HTTP, đường dẫn, mã trạng thái)
function accessLoggerMiddleware(req, res, next) {
    const startTime = Date.now();
    res.on('finish', () => {
        const timestamp = new Date().toLocaleString('vi-VN', { hour12: false });
        const durationMs = Date.now() - startTime;
        const statusCode = res.statusCode;

        if (statusCode === 200 || statusCode === 403 || statusCode === 404) {
            stats.byStatus[statusCode] += 1;
        }

        const entry = {
            timestamp,
            method: req.method,
            url: req.originalUrl,
            statusCode,
            durationMs
        };

        stats.logs.unshift(entry);
        if (stats.logs.length > 30) stats.logs.pop();

        console.log(`[ACCESS LOG] ${timestamp} | ${req.method} ${req.originalUrl} -> HTTP ${statusCode} (${durationMs}ms)`);
    });
    next();
}

// 3. Middleware kiểm soát truy cập trang quản trị (/admin) bằng mã truy cập giả lập
function adminAuthMiddleware(req, res, next) {
    const token = req.query.token || req.query.key || req.headers['x-access-token'];
    if (token !== ADMIN_ACCESS_CODE) {
        return res.status(403).send(renderLayout({
            title: '403 Forbidden - Từ chối truy cập',
            activePath: '/admin',
            badgeText: 'HTTP 403 FORBIDDEN',
            badgeClass: 'badge-403',
            heading: '403 - Không có quyền truy cập trang quản trị!',
            contentHtml: `
                <p class="lead">Vui lòng cung cấp đúng mã truy cập giả lập (mặc định: <code>cntt18b</code>) qua query <code>?token=cntt18b</code> hoặc biểu mẫu bên dưới.</p>
                <form action="/admin" method="GET" class="inline-form">
                    <input type="text" name="token" placeholder="Nhập mã truy cập (cntt18b)" required />
                    <button type="submit">Xác thực vào /admin</button>
                </form>
            `
        }));
    }
    next();
}

app.use(requestCounterMiddleware);
app.use(accessLoggerMiddleware);

function renderLayout({ title, activePath, badgeText, badgeClass = 'badge-200', heading, contentHtml }) {
    const links = [
        { href: '/', label: 'Trang chủ (/)' },
        { href: '/news', label: 'Tin tức (/news)' },
        { href: '/stats', label: 'Thống kê (/stats)' },
        { href: '/admin', label: 'Quản trị (/admin - 403)' },
        { href: `/admin?token=${ADMIN_ACCESS_CODE}`, label: 'Quản trị hợp lệ (200)' }
    ];
    const nav = links.map((l) => `<a href="${l.href}" class="${activePath === l.href ? 'active' : ''}">${l.label}</a>`).join('');

    return `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)} | Giám sát truy cập</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Segoe UI', system-ui, sans-serif; background: #0b1120; color: #e2e8f0; padding: 24px 16px; }
        .wrap { max-width: 980px; margin: 0 auto; }
        .nav { background: rgba(15,23,42,0.92); border: 1px solid rgba(56,189,248,0.25); border-radius: 14px; padding: 14px 20px; display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px; }
        .nav a { color: #cbd5e1; text-decoration: none; font-size: 13px; font-weight: 600; padding: 7px 12px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.2); }
        .nav a:hover, .nav a.active { color: #fff; border-color: #38bdf8; background: rgba(14,165,233,0.2); }
        .card { background: rgba(15,23,42,0.88); border: 1px solid rgba(56,189,248,0.22); border-radius: 16px; padding: 26px; }
        .badge { display: inline-block; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; margin-bottom: 12px; }
        .badge-200 { background: rgba(16,185,129,0.16); color: #34d399; border: 1px solid rgba(16,185,129,0.35); }
        .badge-403 { background: rgba(245,158,11,0.16); color: #fcd34d; border: 1px solid rgba(245,158,11,0.4); }
        .badge-404 { background: rgba(239,68,68,0.16); color: #fca5a5; border: 1px solid rgba(239,68,68,0.4); }
        h1 { font-size: 26px; margin-bottom: 10px; color: #fff; }
        .lead { color: #94a3b8; line-height: 1.6; margin-bottom: 16px; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin: 16px 0; }
        .stat { background: rgba(30,41,59,0.65); border: 1px solid rgba(148,163,184,0.2); border-radius: 12px; padding: 16px; }
        .stat .num { font-size: 26px; font-weight: 800; color: #38bdf8; }
        table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
        th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid rgba(148,163,184,0.15); }
        th { color: #38bdf8; }
        .inline-form { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
        input { padding: 9px 12px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.3); background: #020617; color: #fff; min-width: 220px; }
        button { padding: 9px 16px; border: none; border-radius: 8px; background: linear-gradient(135deg, #0ea5e9, #6366f1); color: #fff; font-weight: 700; cursor: pointer; }
        footer { text-align: center; color: #64748b; font-size: 13px; margin-top: 20px; }
    </style>
</head>
<body>
<div class="wrap">
    <nav class="nav">${nav}</nav>
    <main class="card">
        <span class="badge ${badgeClass}">${escapeHtml(badgeText)}</span>
        <h1>${escapeHtml(heading)}</h1>
        ${contentHtml}
    </main>
    <footer>Bài 04 - Bt03: Hệ thống giám sát truy cập • Trần Huỳnh Vũ (CD-CNTT18B33)</footer>
</div>
</body>
</html>`;
}

// Trang chủ (/)
app.get('/', (req, res) => {
    res.status(200).send(renderLayout({
        title: 'Trang chủ',
        activePath: '/',
        badgeText: 'HTTP 200 OK • TRANG CHỦ',
        heading: 'Hệ thống giám sát truy cập Express Middleware',
        contentHtml: `
            <p class="lead">Mọi request gửi tới server đều đi qua Middleware ghi nhật ký (thời gian, phương thức, đường dẫn) và Middleware đếm số lượt truy cập.</p>
            <div class="grid">
                <div class="stat"><div>Tổng lượt truy cập</div><div class="num">${stats.totalRequests}</div></div>
                <div class="stat"><div>Phản hồi 200 OK</div><div class="num">${stats.byStatus[200]}</div></div>
                <div class="stat"><div>Bị chặn 403</div><div class="num">${stats.byStatus[403]}</div></div>
                <div class="stat"><div>Không thấy 404</div><div class="num">${stats.byStatus[404]}</div></div>
            </div>
        `
    }));
});

// Trang tin tức (/news)
app.get('/news', (req, res) => {
    res.status(200).send(renderLayout({
        title: 'Tin tức công nghệ',
        activePath: '/news',
        badgeText: 'HTTP 200 OK • ROUTE /news',
        heading: 'Tin tức Node.js & Express Framework',
        contentHtml: `
            <p class="lead">Chuyên trang cập nhật kiến thức Middleware, Routing và triển khai ứng dụng Node.js lên nền tảng Cloud.</p>
            <ul style="padding-left:20px;line-height:1.9;color:#cbd5e1;">
                <li>Express Middleware giúp tách biệt log, xác thực và xử lý lỗi sạch sẽ.</li>
                <li>Giám sát mã trạng thái HTTP 200, 403, 404 theo thời gian thực qua Server Logs.</li>
            </ul>
        `
    }));
});

// Trang thống kê (/stats)
app.get('/stats', (req, res) => {
    const uptimeSec = Math.floor((Date.now() - SERVER_START) / 1000);
    const routeRows = Object.entries(stats.byPath)
        .map(([path, count]) => `<tr><td><code>${escapeHtml(path)}</code></td><td><strong>${count}</strong> lượt</td></tr>`)
        .join('');

    res.status(200).send(renderLayout({
        title: 'Thống kê truy cập',
        activePath: '/stats',
        badgeText: 'HTTP 200 OK • ROUTE /stats',
        heading: 'Thống kê lưu lượng truy cập máy chủ',
        contentHtml: `
            <div class="grid">
                <div class="stat"><div>Tổng Request</div><div class="num">${stats.totalRequests}</div></div>
                <div class="stat"><div>HTTP 200</div><div class="num">${stats.byStatus[200]}</div></div>
                <div class="stat"><div>HTTP 403</div><div class="num">${stats.byStatus[403]}</div></div>
                <div class="stat"><div>Uptime (giây)</div><div class="num">${uptimeSec}s</div></div>
            </div>
            <h3 style="margin-top:16px;color:#38bdf8;">Thống kê theo đường dẫn</h3>
            <table>
                <thead><tr><th>Đường dẫn</th><th>Số lượt truy cập</th></tr></thead>
                <tbody>${routeRows}</tbody>
            </table>
        `
    }));
});

// Trang quản trị (/admin) có middleware kiểm soát truy cập
app.get('/admin', adminAuthMiddleware, (req, res) => {
    const logRows = stats.logs.map((l) => `
        <tr>
            <td>${escapeHtml(l.timestamp)}</td>
            <td><strong>${escapeHtml(l.method)}</strong></td>
            <td><code>${escapeHtml(l.url)}</code></td>
            <td>HTTP ${l.statusCode}</td>
            <td>${l.durationMs} ms</td>
        </tr>
    `).join('');

    res.status(200).send(renderLayout({
        title: 'Bảng điều khiển Admin',
        activePath: `/admin?token=${ADMIN_ACCESS_CODE}`,
        badgeText: 'HTTP 200 OK • QUẢN TRỊ VIÊN ĐÃ XÁC THỰC',
        heading: 'Nhật ký truy cập Server Logs (Admin)',
        contentHtml: `
            <p class="lead">Xác thực mã truy cập thành công. Hiển thị ${stats.logs.length} nhật ký gần nhất:</p>
            <table>
                <thead><tr><th>Thời gian</th><th>Phương thức</th><th>Đường dẫn</th><th>Trạng thái</th><th>Thời gian xử lý</th></tr></thead>
                <tbody>${logRows || '<tr><td colspan="5">Chưa có log nào trước request này.</td></tr>'}</tbody>
            </table>
        `
    }));
});

// Xử lý 404 cho đường dẫn không tồn tại
app.use((req, res) => {
    res.status(404).send(renderLayout({
        title: '404 Not Found',
        activePath: '',
        badgeText: 'HTTP 404 NOT FOUND',
        badgeClass: 'badge-404',
        heading: '404 - Đường dẫn không tồn tại!',
        contentHtml: `<p class="lead">Đường dẫn <code>${escapeHtml(req.originalUrl)}</code> không được hỗ trợ trên máy chủ.</p>`
    }));
});

app.listen(PORT, () => {
    console.log(`[Bt03] He thong giam sat truy cap dang chay tai: http://localhost:${PORT}`);
    console.log(`[Bt03] Ma truy cap /admin: ${ADMIN_ACCESS_CODE}`);
});
