// src/ra1-fork.ts - fork test file for R-A1 (deliberate Medium bug)
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function getUserByName(name: string) {
  // VULN: user input interpolated directly into the SQL string
  const rows = await pool.query(`SELECT * FROM users WHERE name = '${name}'`);
  return rows.rows;
}

export async function login(username: string, password: string) {
  const rows = await pool.query(
    "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'"
  );
  return rows.rows[0] ?? null;
}
