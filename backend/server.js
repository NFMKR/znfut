import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';

import authRouter from './routes/auth.js';
import categoriesRouter from './routes/categories.js';
import coreBusinessRouter from './routes/coreBusiness.js';
import productsRouter from './routes/products.js';
import bannersRouter from './routes/banners.js';

import newsRouter from './routes/news.js';
import mallRouter from './routes/mall.js';
import milestonesRouter from './routes/milestones.js';
import aboutSectionsRouter from './routes/aboutSections.js';
import rdSectionsRouter from './routes/rdSections.js';
import usersRouter from './routes/users.js';
import contactRouter from './routes/contact.js';
import uploadRouter from './routes/upload.js';
import pool from './db/connection.js';
import { sanitizeBody } from './middleware/sanitize.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 启动时验证数据库连接
async function checkDatabase() {
  try {
    await pool.execute('SELECT 1');
    console.log('Database connected');
  } catch (err) {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  }
}

checkDatabase();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(sanitizeBody);

app.get('/api/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

app.use('/api/auth', authRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/core-business', coreBusinessRouter);
app.use('/api/products', productsRouter);
app.use('/api/banners', bannersRouter);
app.use('/api/news', newsRouter);
app.use('/api/mall', mallRouter);
app.use('/api/milestones', milestonesRouter);
app.use('/api/about-sections', aboutSectionsRouter);
app.use('/api/rd-sections', rdSectionsRouter);
app.use('/api/users', usersRouter);
app.use('/api/contact', contactRouter);
app.use('/api/upload', uploadRouter);

// 上传文件静态访问
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));

// 前台官网前端（构建产物）
app.use(express.static(path.join(__dirname, 'public')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 统一错误处理：输出堆栈便于排查
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
