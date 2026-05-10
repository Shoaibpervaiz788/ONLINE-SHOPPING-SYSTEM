const pool = require('./backend/config/db');
async function check() {
    try {
        const [rows] = await pool.query('SHOW TABLES');
        console.log('Tables in DB:', rows);
        const [users] = await pool.query('SELECT COUNT(*) as count FROM Users');
        console.log('User count:', users[0].count);
        process.exit(0);
    } catch (err) {
        console.error('DB Check Error:', err.message);
        process.exit(1);
    }
}
check();
