import pool from './connection.js';

async function migrate() {
  try {
    const [columns] = await pool.execute(
      "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'products' AND COLUMN_NAME = 'image'"
    );

    if (columns.length === 0) {
      await pool.execute('ALTER TABLE products ADD COLUMN image VARCHAR(500) AFTER name');
      console.log('已添加 products.image 字段');
    } else {
      console.log('products.image 字段已存在，跳过');
    }
  } catch (err) {
    console.error('迁移失败:', err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

migrate();
