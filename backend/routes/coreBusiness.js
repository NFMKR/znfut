import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import pool from '../db/connection.js';
import { applyTranslations } from '../utils/translation.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, title, subtitle, image, translations, sort_order, is_active, created_at, updated_at FROM core_business WHERE is_active = 1 ORDER BY sort_order ASC, id ASC'
    );

    // 官网请求带 lang 参数时，加载关联产品并应用翻译
    if (req.query.lang) {
      const businessList = applyTranslations(rows, req.query.lang);
      for (const biz of businessList) {
        const [products] = await pool.execute(
          'SELECT id, name, image, `desc`, translations, sort_order FROM products WHERE core_business_id = ? ORDER BY sort_order ASC, id ASC',
          [biz.id]
        );
        biz.products = applyTranslations(products, req.query.lang);
      }
      return res.json(businessList);
    }

    // 后台管理返回原始数据（包含 translations 字段供编辑）
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const { title, subtitle, image, sort_order = 0, is_active = 1, translations } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO core_business (title, subtitle, image, translations, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?)',
      [title, subtitle || '', image || '', JSON.stringify(translations || {}), sort_order, is_active ? 1 : 0]
    );
    res.status(201).json({
      id: result.insertId,
      title,
      subtitle,
      image,
      translations,
      sort_order,
      is_active: is_active ? 1 : 0,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { title, subtitle, image, sort_order, is_active, translations } = req.body;
    await pool.execute(
      'UPDATE core_business SET title = ?, subtitle = ?, image = ?, translations = ?, sort_order = ?, is_active = ? WHERE id = ?',
      [title, subtitle || '', image || '', JSON.stringify(translations || {}), sort_order ?? 0, is_active ? 1 : 0, req.params.id]
    );
    res.json({
      id: Number(req.params.id),
      title,
      subtitle,
      image,
      translations,
      sort_order,
      is_active: is_active ? 1 : 0,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await pool.execute('DELETE FROM core_business WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
