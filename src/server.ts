import express, { Request, Response } from "express";
import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const pool = new Pool({
    connectionString: process.env.DATABASE_URL || ""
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

app.post("/users",async(req: Request, res: Response) => 
{const{name,email,password} = req.body;
 const result = await pool.query(
    `INSERT INTO users (name,email,password) VALUES($1,$2,$3) RETURNING *`,
    [name,email,password]
 )
 res.status(201).json({ message: "User created successfully", data: result.rows[0] });
})

app.get("/", (req:Request, res: Response) => {
    res.status(200).json({ message: "Hello World", path: req.path });
}
);


app.listen(3000, async () => {
  await initDB();
  console.log("Server is running on port 3000");
});