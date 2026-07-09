import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import pool from '../db/connection.js';
import { applyTranslations } from '../utils/translation.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM milestones ORDER BY sort_order ASC, id ASC'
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
    const { year, text, sort_order = 0, translations } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO milestones (`year`, `text`, translations, sort_order) VALUES (?, ?, ?, ?)',
      [year, text, JSON.stringify(translations || {}), sort_order]
    );
    res.status(201).json({ id: result.insertId, year, text, translations, sort_order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { year, text, sort_order, translations } = req.body;
    await pool.execute(
      'UPDATE milestones SET `year` = ?, `text` = ?, translations = ?, sort_order = ? WHERE id = ?',
      [year, text, JSON.stringify(translations || {}), sort_order ?? 0, req.params.id]
    );
    res.json({ id: Number(req.params.id), year, text, translations, sort_order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await pool.execute('DELETE FROM milestones WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
