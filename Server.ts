import express from "express";
import { Pool } from "pg";
import dotenv from "dotenv";
import path from "path";

const app = express();
const port = 5000;

dotenv.config({ path: path.join(process.cwd(), ".env") });
app.use(express.json());

// PostgreSQL pool
const pool = new Pool({
  connectionString: `${process.env.CONNECTIONSTRING}`,
});


const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      age INT,
      phone VARCHAR(15),
      created_at TIMESTAMP DEFAULT now(),
      updated_at TIMESTAMP DEFAULT now()
    );
  `);
   await pool.query(`CREATE TABLE IF NOT EXISTS todos (
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      completed BOOLEAN DEFAULT false,
      due_date TIMESTAMP,
      created_at TIMESTAMP DEFAULT now(),
      updated_at TIMESTAMP DEFAULT now()
      );`);
};

initDB();

app.get("/", (req, res) => {
  res.send("Hello World! this is me Forhad Hossain");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
