import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import pool from '../db/connection.js';
import { applyTranslations } from '../utils/translation.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    let sql = `
      SELECT
        p.id,
        p.core_business_id,
        cb.title AS category,
        p.name,
        p.image,
        p.desc,
        p.translations,
        p.sort_order,
        p.created_at,
        p.updated_at
      FROM products p
      LEFT JOIN core_business cb ON cb.id = p.core_business_id
    `;
    const params = [];

    if (category) {
      sql += ' WHERE cb.title = ?';
      params.push(category);
    }

    sql += ' ORDER BY p.sort_order ASC, p.id ASC';
    const [rows] = await pool.execute(sql, params);
    // 后台管理请求（无 lang 参数）返回原始数据；官网请求带 lang 应用翻译
    if (req.query.lang) {
      res.json(applyTranslations(rows, req.query.lang));
    } else {
      res.json(rows);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `
      SELECT
        p.id,
        p.core_business_id,
        cb.title AS category,
        p.name,
        p.image,
        p.desc,
        p.translations,
        p.sort_order,
        p.created_at,
        p.updated_at
      FROM products p
      LEFT JOIN core_business cb ON cb.id = p.core_business_id
      WHERE p.id = ?
      `,
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: '产品不存在' });
    }
    const row = rows[0];
    if (req.query.lang) {
      res.json(applyTranslations([row], req.query.lang)[0]);
    } else {
      res.json(row);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const { core_business_id, name, image, desc, sort_order = 0, translations } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO products (core_business_id, name, image, `desc`, translations, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
      [core_business_id, name, image || '', desc || '', JSON.stringify(translations || {}), sort_order]
    );
    res.status(201).json({
      id: result.insertId,
      core_business_id,
      name,
      image,
      desc,
      translations,
      sort_order,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { core_business_id, name, image, desc, sort_order, translations } = req.body;
    await pool.execute(
      'UPDATE products SET core_business_id = ?, name = ?, image = ?, `desc` = ?, translations = ?, sort_order = ? WHERE id = ?',
      [core_business_id, name, image || '', desc || '', JSON.stringify(translations || {}), sort_order ?? 0, req.params.id]
    );
    res.json({
      id: Number(req.params.id),
      core_business_id,
      name,
      image,
      desc,
      translations,
      sort_order,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await pool.execute('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
