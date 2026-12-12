const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

let memoryServer = null;

/**
 * Kết nối tới MongoDB bằng Mongoose.
 * - Ưu tiên biến môi trường MONGODB_URI (dùng cho MongoDB Atlas / Render).
 * - Khi chạy localhost chưa bật dịch vụ mongod, tự động khởi động MongoDB cục bộ (mongodb-memory-server).
 */
async function connectDB() {
    const envUri = (process.env.MONGODB_URI || '').trim();
    const localUri = 'mongodb://127.0.0.1:27017/quanlycv';

    if (envUri && !envUri.includes('127.0.0.1') && !envUri.includes('localhost')) {
        await mongoose.connect(envUri, { serverSelectionTimeoutMS: 8000 });
        console.log('[DB] Da ket noi thanh cong toi MongoDB Cloud (MONGODB_URI).');
        return { mode: 'atlas', uri: envUri };
    }

    const targetUri = envUri || localUri;
    try {
        await mongoose.connect(targetUri, { serverSelectionTimeoutMS: 2000 });
        console.log(`[DB] Da ket noi thanh cong toi MongoDB tai: ${targetUri}`);
        return { mode: 'local', uri: targetUri };
    } catch (localErr) {
        console.log('[DB] Khong phat hien mongod tai cong 27017. Dang kich hoat MongoDB cuc bo (mongodb-memory-server)...');
        const { MongoMemoryServer } = require('mongodb-memory-server');

        const dbPath = path.resolve(__dirname, '../data/db');
        if (!fs.existsSync(dbPath)) {
            fs.mkdirSync(dbPath, { recursive: true });
        }

        const cachedBinary = path.resolve(__dirname, '../../../node_modules/.cache/mongodb-memory-server/mongod-x64-win32-8.2.6.exe');
        const binaryOptions = fs.existsSync(cachedBinary) ? { systemBinary: cachedBinary } : undefined;

        try {
            memoryServer = await MongoMemoryServer.create({
                instance: { dbName: 'quanlycv', dbPath },
                binary: binaryOptions
            });
        } catch (persistErr) {
            memoryServer = await MongoMemoryServer.create({
                instance: { dbName: 'quanlycv' },
                binary: binaryOptions
            });
        }

        const memUri = memoryServer.getUri('quanlycv');
        await mongoose.connect(memUri);
        console.log(`[DB] Da ket noi thanh cong toi MongoDB cuc bo: ${memUri}`);
        return { mode: 'memory-server', uri: memUri };
    }
}

async function disconnectDB() {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }
    if (memoryServer) {
        await memoryServer.stop();
        memoryServer = null;
    }
}

module.exports = {
    connectDB,
    disconnectDB
};
