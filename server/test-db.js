const mysql = require('mysql2/promise');

async function testConnection() {
    try {
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: 'password',
            database: 'luct_reporting_system'
        });

        console.log('✅ Connected to MySQL database');
        
        // Check tables
        const [tables] = await connection.execute('SHOW TABLES');
        console.log('📋 Available tables:');
        tables.forEach(table => {
            console.log(`   - ${table.Tables_in_luct_reporting}`);
        });
        
        // Check users table structure
        const [columns] = await connection.execute('DESCRIBE users');
        console.log('📊 Users table columns:');
        columns.forEach(col => {
            console.log(`   ${col.Field} (${col.Type})`);
        });
        
        // Check existing users
        const [users] = await connection.execute('SELECT id, name, email, role FROM users');
        console.log('👥 Existing users:');
        users.forEach(user => {
            console.log(`   ${user.id}: ${user.name} (${user.email}) - ${user.role}`);
        });
        
        await connection.end();
        
    } catch (error) {
        console.error('❌ Connection failed:', error.message);
    }
}

testConnection();