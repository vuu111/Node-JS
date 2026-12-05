/**
 * ============================================================================
 * BÀI TẬP 01: XÂY DỰNG WEBSITE GIỚI THIỆU CÁ NHÂN (EXPRESS FRAMEWORK)
 * Môn học: NodeJS (Bài 4 — Xây dựng web với nền tảng Express)
 *
 * Sinh viên thực hiện : TRẦN HUỲNH VŨ
 * Mã sinh viên (MSSV) : CD-CNTT18B33
 * Lớp                 : CĐ-CNTT18B
 * Đơn vị đào tạo      : Khoa CNTT - Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
 * ============================================================================
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Phục vụ tập tin tĩnh (CSS) từ thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Hàm dựng khung giao diện HTML chung có menu điều hướng 5 trang
function renderPage({ title, activePath, badgeText = 'EXPRESS.JS • ONLINE', isError = false, contentHtml }) {
    const navItems = [
        { href: '/', label: 'Trang chủ' },
        { href: '/about', label: 'Giới thiệu' },
        { href: '/skills', label: 'Kỹ năng' },
        { href: '/hobbies', label: 'Sở thích' },
        { href: '/contact', label: 'Liên hệ' }
    ];

    const navHtml = navItems
        .map((item) => `<a href="${item.href}" class="${activePath === item.href ? 'active' : ''}">${item.label}</a>`)
        .join('');

    return `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | Trần Huỳnh Vũ</title>
    <link rel="stylesheet" href="/style.css">
</head>
<body>
    <header class="navbar">
        <a class="brand" href="/">TRẦN HUỲNH VŨ • PORTFOLIO</a>
        <nav class="nav-menu">${navHtml}</nav>
    </header>
    <main class="container">
        <section class="card">
            <span class="badge ${isError ? 'badge-error' : ''}">${badgeText}</span>
            ${contentHtml}
        </section>
    </main>
    <footer>
        © 2026 Trần Huỳnh Vũ (CD-CNTT18B33 • Lớp CĐ-CNTT18B) — Trường CĐ Kỹ thuật Công nghệ Nha Trang
    </footer>
</body>
</html>`;
}

// Route 1: Trang chủ (/)
app.get('/', (req, res) => {
    res.status(200).send(renderPage({
        title: 'Trang chủ',
        activePath: '/',
        badgeText: 'TRANG CHỦ • ROUTE /',
        contentHtml: `
            <h1>Xin chào! Mình là Trần Huỳnh Vũ</h1>
            <p class="lead">
                Sinh viên ngành Công nghệ Thông tin (MSSV: <strong>CD-CNTT18B33</strong>, Lớp: <strong>CĐ-CNTT18B</strong>)
                tại Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang. Đây là website giới thiệu cá nhân xây dựng bằng Express.js.
            </p>
            <div class="grid">
                <div class="box">
                    <h3>Hồ sơ nhanh</h3>
                    <ul>
                        <li>Họ và tên: Trần Huỳnh Vũ</li>
                        <li>MSSV: CD-CNTT18B33</li>
                        <li>Định hướng: Fullstack Web Developer</li>
                    </ul>
                </div>
                <div class="box">
                    <h3>Điều hướng nhanh</h3>
                    <ul>
                        <li><a href="/about" style="color:#38bdf8">Thông tin giới thiệu (/about)</a></li>
                        <li><a href="/skills" style="color:#38bdf8">Kỹ năng chuyên môn (/skills)</a></li>
                        <li><a href="/hobbies" style="color:#38bdf8">Sở thích cá nhân (/hobbies)</a></li>
                        <li><a href="/contact" style="color:#38bdf8">Thông tin liên hệ (/contact)</a></li>
                    </ul>
                </div>
            </div>
        `
    }));
});

// Route 2: Giới thiệu (/about)
app.get('/about', (req, res) => {
    res.status(200).send(renderPage({
        title: 'Giới thiệu',
        activePath: '/about',
        badgeText: 'GIỚI THIỆU • ROUTE /about',
        contentHtml: `
            <h1>Giới thiệu bản thân</h1>
            <p class="lead">
                Mình yêu thích lập trình Backend với Node.js, Express Framework và cơ sở dữ liệu NoSQL MongoDB,
                luôn chủ động học hỏi công nghệ mới để xây dựng các ứng dụng web sạch, nhanh và thân thiện người dùng.
            </p>
            <div class="grid">
                <div class="box">
                    <h3>Thông tin học tập</h3>
                    <ul>
                        <li>Trường: CĐ Kỹ thuật Công nghệ Nha Trang</li>
                        <li>Khoa: Công nghệ Thông tin</li>
                        <li>Lớp: CĐ-CNTT18B</li>
                    </ul>
                </div>
                <div class="box">
                    <h3>Mục tiêu nghề nghiệp</h3>
                    <ul>
                        <li>Thành thạo Node.js, Express & RESTful API</li>
                        <li>Triển khai ứng dụng thực tế trên Cloud</li>
                        <li>Tham gia dự án phần mềm chuyên nghiệp</li>
                    </ul>
                </div>
            </div>
        `
    }));
});

// Route 3: Kỹ năng (/skills)
app.get('/skills', (req, res) => {
    res.status(200).send(renderPage({
        title: 'Kỹ năng',
        activePath: '/skills',
        badgeText: 'KỸ NĂNG • ROUTE /skills',
        contentHtml: `
            <h1>Kỹ năng chuyên môn</h1>
            <p class="lead">Các ngôn ngữ, framework và công cụ mình đang học tập và thực hành:</p>
            <div class="grid">
                <div class="box">
                    <h3>Backend & API</h3>
                    <ul>
                        <li>Node.js (ES6+, CommonJS, File System, HTTP)</li>
                        <li>Express Framework (Routing, Middleware)</li>
                        <li>Template Engine: Handlebars (hbs) & Pug</li>
                    </ul>
                </div>
                <div class="box">
                    <h3>Database & Frontend</h3>
                    <ul>
                        <li>MongoDB (CRUD, Aggregate, $lookup)</li>
                        <li>HTML5, CSS3, Responsive Flexbox/Grid</li>
                        <li>Git & GitHub quản lý mã nguồn</li>
                    </ul>
                </div>
            </div>
        `
    }));
});

// Route 4: Sở thích (/hobbies)
app.get('/hobbies', (req, res) => {
    res.status(200).send(renderPage({
        title: 'Sở thích',
        activePath: '/hobbies',
        badgeText: 'SỞ THÍCH • ROUTE /hobbies',
        contentHtml: `
            <h1>Sở thích cá nhân</h1>
            <p class="lead">Ngoài giờ học tập và viết code, mình thường dành thời gian cho các hoạt động giúp cân bằng và sáng tạo:</p>
            <div class="grid">
                <div class="box">
                    <h3>Công nghệ & Sáng tạo</h3>
                    <ul>
                        <li>Khám phá thư viện mã nguồn mở trên GitHub</li>
                        <li>Thiết kế giao diện Web hiện đại</li>
                        <li>Đọc tài liệu kỹ thuật & tối ưu code</li>
                    </ul>
                </div>
                <div class="box">
                    <h3>Đời sống & Giải trí</h3>
                    <ul>
                        <li>Nghe nhạc thư giãn khi lập trình</li>
                        <li>Chơi thể thao rèn luyện sức khỏe</li>
                        <li>Giao lưu chia sẻ kinh nghiệm cùng bạn bè</li>
                    </ul>
                </div>
            </div>
        `
    }));
});

// Route 5: Liên hệ (/contact)
app.get('/contact', (req, res) => {
    res.status(200).send(renderPage({
        title: 'Liên hệ',
        activePath: '/contact',
        badgeText: 'LIÊN HỆ • ROUTE /contact',
        contentHtml: `
            <h1>Thông tin liên hệ</h1>
            <p class="lead">Kết nối với mình qua các kênh sau:</p>
            <div class="grid">
                <div class="box">
                    <h3>Thông tin trực tiếp</h3>
                    <ul>
                        <li>Sinh viên: Trần Huỳnh Vũ</li>
                        <li>MSSV: CD-CNTT18B33</li>
                        <li>Địa chỉ: Nha Trang, Khánh Hòa</li>
                    </ul>
                </div>
                <div class="box">
                    <h3>Mạng xã hội & GitHub</h3>
                    <ul>
                        <li>GitHub: <a href="https://github.com/vuu111/Node-JS" target="_blank" style="color:#38bdf8">github.com/vuu111/Node-JS</a></li>
                        <li>Email: vu.cdcntt18b33@example.edu.vn</li>
                    </ul>
                </div>
            </div>
        `
    }));
});

// Xử lý đường dẫn không tồn tại (HTTP 404)
function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

app.use((req, res) => {
    res.status(404).send(renderPage({
        title: '404 - Không tìm thấy trang',
        activePath: '',
        badgeText: 'HTTP 404 NOT FOUND',
        isError: true,
        contentHtml: `
            <h1>404 - Không tìm thấy đường dẫn!</h1>
            <p class="lead">Đường dẫn <code>${escapeHtml(req.originalUrl)}</code> không tồn tại trên website này.</p>
            <a class="btn" href="/">← Quay về Trang chủ</a>
        `
    }));
});

app.listen(PORT, () => {
    console.log(`[Bt01] Website gioi thieu ca nhan dang chay tai: http://localhost:${PORT}`);
});
