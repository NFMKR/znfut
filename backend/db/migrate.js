import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from './connection.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function runSqlFile(filePath) {
  const sql = await fs.readFile(filePath, 'utf8');
  const statements = sql
    .split(';')
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  for (const statement of statements) {
    await pool.query(statement);
  }
}

// 列存在检查 + ALTER，兼容所有 MySQL 版本
async function addColumnIfNotExists(table, column, definition) {
  const [rows] = await pool.query(
    `SELECT 1 FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
    [table, column]
  );
  if (rows.length === 0) {
    await pool.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
    console.log(`  + ${table}.${column} 已添加`);
  }
}

// 多语言支持：为内容表添加 translations 字段
async function migrateAddTranslations() {
  console.log('执行迁移: 添加 translations 字段');
  await addColumnIfNotExists('banners', 'translations', 'TEXT NULL');
  await addColumnIfNotExists('news', 'translations', 'TEXT NULL');
  await addColumnIfNotExists('products', 'translations', 'TEXT NULL');
  await addColumnIfNotExists('core_business', 'translations', 'TEXT NULL');
  await addColumnIfNotExists('milestones', 'translations', 'TEXT NULL');
}

async function migrate() {
  // 1. 主初始化脚本
  await runSqlFile(path.join(__dirname, 'init.sql'));
  console.log('数据库表结构已初始化完成');

  // 2. 增量迁移（按文件名排序执行纯 SQL）
  const migrationsDir = path.join(__dirname, 'migrations');
  try {
    const files = await fs.readdir(migrationsDir);
    const sqlFiles = files.filter((f) => f.endsWith('.sql')).sort();
    for (const file of sqlFiles) {
      await runSqlFile(path.join(migrationsDir, file));
      console.log(`已执行迁移: ${file}`);
    }
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }

  // 3. 代码级迁移（兼容性操作）
  await migrateAddTranslations();

  process.exit(0);
}

migrate().catch((err) => {
  console.error('初始化失败:', err.message);
  process.exit(1);
});
