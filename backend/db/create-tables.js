import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from './connection.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function createTables() {
  const sql = fs.readFileSync(path.join(__dirname, 'init.sql'), 'utf-8');
  const statements = sql
    .split(';')
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  for (const statement of statements) {
    await pool.execute(statement);
  }

  console.log('数据表初始化完成');
  await pool.end();
}

createTables().catch((err) => {
  console.error('初始化失败:', err.message);
  process.exit(1);
});
