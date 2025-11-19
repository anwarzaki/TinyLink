const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: '.env.local' });
dotenv.config();

async function setup() {
    console.log('Checking environment variables...');

    if (!process.env.DATABASE_URL) {
        console.error('Error: DATABASE_URL is not defined.');
        console.error('Please ensure you have a .env.local file with DATABASE_URL set.');
        console.error('Example: DATABASE_URL=postgres://user:password@host:port/database');
        process.exit(1);
    }

    console.log('DATABASE_URL found (starts with):', process.env.DATABASE_URL.substring(0, 15) + '...');

    const pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
    });

    try {
        const schemaPath = path.join(__dirname, '../src/lib/schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        console.log('Running schema setup...');
        await pool.query(schemaSql);
        console.log('Schema setup completed successfully.');
    } catch (error) {
        console.error('Error setting up database:', error);
        console.error('Details:', error.message);
    } finally {
        await pool.end();
    }
}

setup();
