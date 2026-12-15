// CRUD, parameterized query (truy vấn có tham số), cách xử lý dữ liệu trả về từ db và tái sử dụng trong các route
// viết các câu lệnh trong pool.query() để tránh SQL Injection

import pool from './db.js';

async function runQueries() {
    try {
        //1. Lấy toàn bộ sách, sắp xếp theo id.
        console.log('\n1. Lấy toàn bộ sách:');
        
        const getAllBooks = await pool.query(`
            select * 
            from books 
            order by id ASC
            `);
        
            console.table(getAllBooks.rows);

        //2. Lấy thông tin sách có số trang >= 200, sắp xếp theo số trang giảm dần
        console.log('\n2. Lấy thông tin sách có số trang >= 200:');
        
        const getInfoBook = await pool.query(`
            select title, pages 
            from books
            where pages >= 200
            order by pages DESC
            `);
        console.log('Thông tin sách có số trang >= 200:', getInfoBook.rows);
        console.table(getInfoBook.rows);

        //3. Tìm sách có tên chứa từ khóa lấy từ process.argv[2] (mặc định sql nếu không truyền), không phân biệt hoa thường. Từ khóa phải đi qua tham số $1, không nối vào chuỗi SQL
        console.log('\n3. Tìm sách có tên chứa từ khoá: ');
        
        const keyword = process.argv[2] || 'sql';
        
        const searchBooks = await pool.query(`
            select *
            from books
            where title ILIKE $1
            `, [`%${keyword}%`]);
        console.log('Kết quả tìm kiếm:', searchBooks.rows);
        console.table(searchBooks.rows);

        //4.
        console.log('\n4. Thêm một sách mới vào database:');

        const newBook = {
            title: 'Node.js for Beginners',
            author: 'John Doe',
            pages: 410
        };

        const insertBook = await pool.query(`
            insert into books (title, author, pages)
            values ($1, $2, $3)
            RETURNING *;
            `, [newBook.title, newBook.author, newBook.pages]);

        console.log('Sách mới được thêm vào:', insertBook.rows[0]);

        const insertedBookId = insertBook.rows[0].id; // Lấy id của sách vừa thêm vào


        //5.
        try {
            //todo
        } catch (err) {
            //todo
        }

        console.log('Đã hoàn thành truy vấn và xử lý dữ liệu từ database.');
    } catch (err) {
        console.log('Lỗi khi chạy truy vấn:', err);
    } finally {
        await pool.end();
    }
}

runQueries();