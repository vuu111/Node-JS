const assert = require('assert');
const { startServer } = require('../app');
const { disconnectDB } = require('../config/db');

async function runTests() {
    let server;
    const port = process.env.PORT || 3000;
    const baseUrl = `http://127.0.0.1:${port}/api/tasks`;

    try {
        server = await startServer();

        console.log('\n--- BAT DAU KIEM THU TOAN BO API QUANLYCV ---\n');

        // 1. GET /api/tasks
        let res = await fetch(baseUrl);
        let body = await res.json();
        assert.strictEqual(res.status, 200);
        assert.strictEqual(body.success, true);
        assert(Array.isArray(body.data) && body.data.length >= 1);
        console.log(`[PASS] 1. GET /api/tasks -> HTTP ${res.status} (${body.count} cong viec)`);

        // 2. POST /api/tasks (Valid)
        res = await fetch(baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: 'Kiểm thử API tự động với Postman & Node.js',
                description: 'Xác minh đầy đủ CRUD và mã trạng thái HTTP',
                dueDate: '2026-12-25T10:00:00.000Z',
                priority: 'high',
                status: 'pending'
            })
        });
        body = await res.json();
        assert.strictEqual(res.status, 201);
        assert.strictEqual(body.success, true);
        const createdId = body.data._id;
        assert(createdId);
        console.log(`[PASS] 2. POST /api/tasks -> HTTP ${res.status} (ID: ${createdId})`);

        // 3. GET /api/tasks/:id (Valid)
        res = await fetch(`${baseUrl}/${createdId}`);
        body = await res.json();
        assert.strictEqual(res.status, 200);
        assert.strictEqual(body.data._id, createdId);
        console.log(`[PASS] 3. GET /api/tasks/:id -> HTTP ${res.status}`);

        // 4. PUT /api/tasks/:id (Valid)
        res = await fetch(`${baseUrl}/${createdId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: 'Kiểm thử API tự động (Đã hoàn thành)',
                status: 'completed',
                priority: 'high'
            })
        });
        body = await res.json();
        assert.strictEqual(res.status, 200);
        assert.strictEqual(body.data.status, 'completed');
        console.log(`[PASS] 4. PUT /api/tasks/:id -> HTTP ${res.status} (status=completed)`);

        // 5. GET /api/tasks?status=completed
        res = await fetch(`${baseUrl}?status=completed`);
        body = await res.json();
        assert.strictEqual(res.status, 200);
        assert(body.data.length >= 1);
        assert(body.data.every((t) => t.status === 'completed'));
        console.log(`[PASS] 5. GET /api/tasks?status=completed -> HTTP ${res.status} (${body.count} cong viec)`);

        // 6. GET /api/tasks?priority=high
        res = await fetch(`${baseUrl}?priority=high`);
        body = await res.json();
        assert.strictEqual(res.status, 200);
        assert(body.data.length >= 1);
        assert(body.data.every((t) => t.priority === 'high'));
        console.log(`[PASS] 6. GET /api/tasks?priority=high -> HTTP ${res.status} (${body.count} cong viec)`);

        // 7. POST /api/tasks (Invalid data -> 400)
        res = await fetch(baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: '   ',
                dueDate: 'not-a-date',
                priority: 'urgent',
                status: 'unknown'
            })
        });
        body = await res.json();
        assert.strictEqual(res.status, 400);
        assert.strictEqual(body.success, false);
        assert(Array.isArray(body.errors) && body.errors.length >= 3);
        console.log(`[PASS] 7. POST /api/tasks (du lieu khong hop le) -> HTTP ${res.status}`);

        // 8. POST /api/tasks (Malformed JSON -> 400)
        res = await fetch(baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: '{ "title": "broken json", '
        });
        body = await res.json();
        assert.strictEqual(res.status, 400);
        assert.strictEqual(body.success, false);
        console.log(`[PASS] 8. POST /api/tasks (JSON sai cu phap) -> HTTP ${res.status}`);

        // 9. GET /api/tasks/:id (Invalid ObjectId -> 400)
        res = await fetch(`${baseUrl}/abc123`);
        body = await res.json();
        assert.strictEqual(res.status, 400);
        assert.strictEqual(body.success, false);
        console.log(`[PASS] 9. GET /api/tasks/:id (ID sai dinh dang) -> HTTP ${res.status}`);

        // 10. GET /api/tasks/:id (Non-existent ObjectId -> 404)
        res = await fetch(`${baseUrl}/65a1b2c3d4e5f60000000000`);
        body = await res.json();
        assert.strictEqual(res.status, 404);
        assert.strictEqual(body.success, false);
        console.log(`[PASS] 10. GET /api/tasks/:id (ID khong ton tai) -> HTTP ${res.status}`);

        // 11. PUT /api/tasks/:id (Empty/Invalid payload -> 400)
        res = await fetch(`${baseUrl}/${createdId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ priority: 'invalid_level' })
        });
        body = await res.json();
        assert.strictEqual(res.status, 400);
        assert.strictEqual(body.success, false);
        console.log(`[PASS] 11. PUT /api/tasks/:id (du lieu khong hop le) -> HTTP ${res.status}`);

        // 12. GET /api/tasks?status=invalid (Invalid query filter -> 400)
        res = await fetch(`${baseUrl}?status=invalid`);
        body = await res.json();
        assert.strictEqual(res.status, 400);
        assert.strictEqual(body.success, false);
        console.log(`[PASS] 12. GET /api/tasks?status=invalid -> HTTP ${res.status}`);

        // 13. DELETE /api/tasks/:id (Valid -> 200)
        res = await fetch(`${baseUrl}/${createdId}`, { method: 'DELETE' });
        body = await res.json();
        assert.strictEqual(res.status, 200);
        assert.strictEqual(body.success, true);
        console.log(`[PASS] 13. DELETE /api/tasks/:id -> HTTP ${res.status}`);

        // 14. DELETE /api/tasks/:id (Already deleted -> 404)
        res = await fetch(`${baseUrl}/${createdId}`, { method: 'DELETE' });
        body = await res.json();
        assert.strictEqual(res.status, 404);
        assert.strictEqual(body.success, false);
        console.log(`[PASS] 14. DELETE /api/tasks/:id (da xoa truoc do) -> HTTP ${res.status}`);

        // 15. Unknown route -> 404
        res = await fetch(`http://127.0.0.1:${port}/api/unknown`);
        body = await res.json();
        assert.strictEqual(res.status, 404);
        assert.strictEqual(body.success, false);
        console.log(`[PASS] 15. GET /api/unknown -> HTTP ${res.status}`);

        console.log('\n=== TAT CA 15 TEST CASE DEU PASS 100%! ===\n');
    } finally {
        if (server) {
            await new Promise((resolve) => server.close(resolve));
        }
        await disconnectDB();
    }
}

runTests().catch((err) => {
    console.error('[FAIL] Loi khi chay kiem thu API:', err);
    process.exit(1);
});
