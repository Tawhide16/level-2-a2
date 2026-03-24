import { Pool } from "pg";

const pool = new Pool({
    connectionString: "postgres://neondb_owner:npg_d6klz8PbjQti@ep-restless-tree-ajvgj57x-pooler.c-3.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
});

const initDB = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password text,
        age INT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
        )`);
        console.log("Database connected")
}