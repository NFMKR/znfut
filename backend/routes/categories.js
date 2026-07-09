import express from 'express';
import pool from '../db/connection.js';
import { applyTranslations } from '../utils/translation.js';

const router = express.Router();

// 官网核心业务：由 core_business 表聚合关联产品数量
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT
        cb.id,
        cb.title,
        cb.subtitle AS \`desc\`,
        cb.image AS img,
        cb.translations,
        COUNT(p.id) AS product_count
      FROM core_business cb
      LEFT JOIN products p ON p.core_business_id = cb.id
      WHERE cb.is_active = 1
      GROUP BY cb.id, cb.title, cb.subtitle, cb.image, cb.translations
      ORDER BY cb.sort_order ASC, cb.id ASC`
    );
    res.json(applyTranslations(rows, req.query.lang));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
