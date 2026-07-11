import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import pool from '../db/connection.js';
import { applyTranslations } from '../utils/translation.js';

const router = express.Router();

function generateSlug(title) {
  if (!title) return 'rd-' + Date.now();
  return title
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'rd-' + Date.now();
}

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM rd_sections WHERE is_active = 1 ORDER BY sort_order ASC, id ASC'
    );
    res.json(applyTranslations(rows, req.query.lang));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:slug', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM rd_sections WHERE slug = ? AND is_active = 1 LIMIT 1',
      [req.params.slug]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.json(applyTranslations(rows, req.query.lang)[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const { slug, title, subtitle, content, image, icon, sort_order = 0, is_active = true, translations } = req.body;
    const finalSlug = slug?.trim() || generateSlug(title);
    const [result] = await pool.execute(
      'INSERT INTO rd_sections (slug, title, subtitle, content, image, icon, translations, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [finalSlug, title, subtitle || '', content || '', image || '', icon || '', JSON.stringify(translations || {}), sort_order, is_active ? 1 : 0]
    );
    res.status(201).json({ id: result.insertId, ...req.body, slug: finalSlug });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { slug, title, subtitle, content, image, icon, sort_order, is_active, translations } = req.body;
    const [existing] = await pool.execute('SELECT slug FROM rd_sections WHERE id = ?', [req.params.id]);
    const finalSlug = slug?.trim() || existing[0]?.slug || generateSlug(title);
    await pool.execute(
      'UPDATE rd_sections SET slug = ?, title = ?, subtitle = ?, content = ?, image = ?, icon = ?, translations = ?, sort_order = ?, is_active = ? WHERE id = ?',
      [finalSlug, title, subtitle || '', content || '', image || '', icon || '', JSON.stringify(translations || {}), sort_order ?? 0, is_active ? 1 : 0, req.params.id]
    );
    res.json({ id: Number(req.params.id), ...req.body, slug: finalSlug });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await pool.execute('DELETE FROM rd_sections WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
