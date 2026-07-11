import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import pool from '../db/connection.js';
import { applyTranslations } from '../utils/translation.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM about_sections WHERE is_active = 1 ORDER BY section_key ASC, sort_order ASC, id ASC'
    );
    res.json(applyTranslations(rows, req.query.lang));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const { section_key, item_key, title, content, value, image, sort_order = 0, is_active = true, translations } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO about_sections (section_key, item_key, title, content, value, image, translations, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [section_key, item_key || '', title || '', content || '', value || '', image || '', JSON.stringify(translations || {}), sort_order, is_active ? 1 : 0]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { section_key, item_key, title, content, value, image, sort_order, is_active, translations } = req.body;
    await pool.execute(
      'UPDATE about_sections SET section_key = ?, item_key = ?, title = ?, content = ?, value = ?, image = ?, translations = ?, sort_order = ?, is_active = ? WHERE id = ?',
      [section_key, item_key || '', title || '', content || '', value || '', image || '', JSON.stringify(translations || {}), sort_order ?? 0, is_active ? 1 : 0, req.params.id]
    );
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await pool.execute('DELETE FROM about_sections WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
