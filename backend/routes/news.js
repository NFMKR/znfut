import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import pool from '../db/connection.js';
import { applyTranslations } from '../utils/translation.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM news WHERE is_active = 1 ORDER BY sort_order ASC, id ASC'
    );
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

router.post('/', requireAuth, async (req, res) => {
  try {
    const { date, category = '公司动态', title, desc, img, sort_order = 0, is_active = true, translations } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO news (`date`, category, title, `desc`, img, translations, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [date || '', category, title, desc || '', img || '', JSON.stringify(translations || {}), sort_order, is_active ? 1 : 0]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { date, category = '公司动态', title, desc, img, sort_order, is_active, translations } = req.body;
    await pool.execute(
      'UPDATE news SET `date` = ?, category = ?, title = ?, `desc` = ?, img = ?, translations = ?, sort_order = ?, is_active = ? WHERE id = ?',
      [date || '', category, title, desc || '', img || '', JSON.stringify(translations || {}), sort_order ?? 0, is_active ? 1 : 0, req.params.id]
    );
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await pool.execute('DELETE FROM news WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
