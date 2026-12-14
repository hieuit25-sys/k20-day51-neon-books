// file này dùng dể kết nối đến database trên neon
import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

export default pool;