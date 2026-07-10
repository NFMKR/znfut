import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 后台管理前端（构建产物）直接挂在根路径
app.use(express.static(path.join(__dirname, 'admin')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin', 'index.html'));
});

const PORT = process.env.ADMIN_PORT || 6016;
app.listen(PORT, () => {
  console.log(`Admin server running on http://localhost:${PORT}/`);
});
