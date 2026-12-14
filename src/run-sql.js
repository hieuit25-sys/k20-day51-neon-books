// file này dùng để chạy các câu lệnh SQL trong file setup.sql để tạo bảng books trong database trên neon
import fs from 'fs';
import path from 'path';
import pool from './db.js';
import { fileURLToPath } from 'url';

// lấy đường dẫn thư mục hiện tại /src
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runSetup() {
    try {
        const sqlPath = path.join(__dirname, 'setup.sql');
        const sql = fs.readFileSync(sqlPath, 'utf-8');

        console.log('Đường dẫn file:', sqlPath);
        console.log('Nội dung sql:', sql);
        // gửi lên neon
        await pool.query(sql);
        console.log('Chạy setup.sql thành công.');

        // kiểm tra các bảng hiện có trong schema public
        const checkTablesQuery = await pool.query(`
        select table_name
        from information_schema.tables
        where table_schema = 'public'    
        `);
        console.log('Các bảng hiện có trong schema public:', checkTablesQuery.rows);
    } catch (err) {
        console.error('Lỗi khi chạy setup.sql:', err);
    } finally {
        await pool.end();
    }
}

runSetup();