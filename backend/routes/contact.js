import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import pool from '../db/connection.js';

const router = express.Router();

const rateLimitStore = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

function getClientIp(req) {
  return req.ip || 
         req.connection.remoteAddress || 
         req.socket.remoteAddress || 
         (req.connection.socket ? req.connection.socket.remoteAddress : null);
}

function isRateLimited(clientIp) {
  const now = Date.now();
  const requests = rateLimitStore.get(clientIp) || [];
  const validRequests = requests.filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
  
  if (validRequests.length >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  
  validRequests.push(now);
  rateLimitStore.set(clientIp, validRequests);
  return false;
}

router.post('/', async (req, res) => {
  try {
    const { name, email, company, content } = req.body;

    if (!name || !email || !content) {
      return res.status(400).json({ error: '姓名、邮箱和留言内容不能为空' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: '请输入有效的邮箱地址' });
    }

    if (content.length > 2000) {
      return res.status(400).json({ error: '留言内容不能超过2000个字符' });
    }

    const clientIp = getClientIp(req);

    if (isRateLimited(clientIp)) {
      return res.status(429).json({
        error: '提交过于频繁，请稍后再试'
      });
    }

    const [result] = await pool.execute(
      'INSERT INTO contact_messages (name, email, company, content, ip_address) VALUES (?, ?, ?, ?, ?)',
      [name, email, company || '', content, clientIp || '']
    );

    res.status(201).json({ 
      success: true, 
      message: '留言提交成功，我们会尽快回复您！',
      id: result.insertId 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', requireAuth, async (req, res) => {
  try {
    const { page = 1, pageSize = 20, is_read } = req.query;
    
    let query = 'SELECT * FROM contact_messages';
    let params = [];

    if (is_read !== undefined) {
      query += ' WHERE is_read = ?';
      params.push(is_read === 'true' ? 1 : 0);
    }

    query += ' ORDER BY created_at DESC';

    const limit = Math.max(1, Math.min(Number(pageSize), 100));
    const offset = Math.max(0, (Number(page) - 1) * limit);
    query += ' LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const [rows] = await pool.query(query, params);
    
    const [countResult] = await pool.execute(
      'SELECT COUNT(*) as total FROM contact_messages' + (is_read !== undefined ? ' WHERE is_read = ?' : ''),
      is_read !== undefined ? [is_read === 'true' ? 1 : 0] : []
    );

    res.json({
      data: rows,
      total: countResult[0].total,
      page: Number(page),
      pageSize: Number(pageSize)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/count', requireAuth, async (req, res) => {
  try {
    const [result] = await pool.execute(
      'SELECT COUNT(*) as total, SUM(CASE WHEN is_read = 0 THEN 1 ELSE 0 END) as unread FROM contact_messages'
    );
    res.json(result[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { is_read } = req.body;
    
    if (is_read === undefined) {
      return res.status(400).json({ error: '需要提供is_read参数' });
    }

    await pool.execute(
      'UPDATE contact_messages SET is_read = ? WHERE id = ?',
      [is_read ? 1 : 0, req.params.id]
    );

    res.json({ success: true, id: Number(req.params.id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await pool.execute('DELETE FROM contact_messages WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
