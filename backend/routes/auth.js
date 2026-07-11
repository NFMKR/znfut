import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import pool from '../db/connection.js';
import { generateCaptcha, verifyCaptcha, generateKeyPair, decryptLoginPayload } from '../utils/security.js';

const router = express.Router();

// 登录限流：1 小时内同一 IP 最多 100 次尝试
const loginLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 100,
  message: { error: '登录尝试次数过多，请 1 小时后再试' },
  standardHeaders: true,
  legacyHeaders: false,
});

// 获取图形验证码
router.get('/captcha', (req, res) => {
  const { id, image } = generateCaptcha();
  res.json({ captchaId: id, image });
});

// 获取 RSA 公钥
router.get('/public-key', (req, res) => {
  const { id, publicKey } = generateKeyPair();
  res.json({ keyId: id, publicKey });
});

// 登录：解密 + 验证码验证
router.post('/login', loginLimiter, async (req, res) => {
  try {
    const { keyId, captchaId, data } = req.body;

    if (!keyId || !captchaId || !data) {
      return res.status(400).json({ error: '缺少必要参数' });
    }

    // 1. 解密登录数据
    let payload;
    try {
      payload = decryptLoginPayload(keyId, data);
    } catch (err) {
      return res.status(400).json({ error: err.message || '登录数据解析失败' });
    }

    const { username, password, captcha } = payload;

    if (!username || !password || !captcha) {
      return res.status(400).json({ error: '缺少用户名、密码或验证码' });
    }

    // 2. 验证图形验证码
    if (!verifyCaptcha(captchaId, captcha)) {
      return res.status(400).json({ error: '验证码错误或已过期' });
    }

    // 3. 查询用户（参数化查询，防止 SQL 注入）
    const [rows] = await pool.execute(
      'SELECT * FROM admins WHERE username = ?',
      [username]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: '用户名或密码错误' });
    }

    const user = rows[0];

    // 4. 验证密码
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: '用户名或密码错误' });
    }

    // 5. 签发 JWT
    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({ token, username: user.username });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: '登录失败，请稍后重试' });
  }
});

export default router;
