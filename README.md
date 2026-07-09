整体结构如下：

- backend/ ：Express + MySQL 后端 API，含 JWT 鉴权
- admin/ ：独立 Vite + React 后台管理
- 前台页面已改为从接口读取数据，接口异常时保留原有静态内容兜底
- 根目录已配置 PM2 部署文件
主要文件：

- 后端入口： backend/server.js
- 数据库连接与脚本： backend/db/
- JWT 中间件： backend/middleware/auth.js
- 各业务路由： backend/routes/
- 后台前端入口： admin/src/App.tsx
- 后台页面： admin/src/pages/
- 前台数据 Hook： src/hooks/useApiData.ts
- PM2 配置： ecosystem.config.cjs
数据库已按你最新提供的信息配置在 backend/.env 中（zhongnengweilai / mYpEyPB5ZZ4rfBwW）。

## 快速启动
1. 安装依赖（已执行过）：
2. 初始化数据库并写入默认数据：
3. 本地开发运行：
```
# 终端 1：前台官网（http://localhost:6014）
npm run dev

# 终端 2：后端 API（http://localhost:6015）
npm run dev:backend

# 终端 3：后台管理（http://localhost:6016/admin/）
npm run dev:admin
```
4. 生产构建并用 PM2 启动：
```
npm run build          # 前台 -> backend/public
npm run build:admin    # 后台 -> backend/admin
npm run pm2:start      # 需要先全局安装 pm2：npm i -g pm2
```
## 后台登录
- 地址： http://localhost:6015/admin （生产）或 http://localhost:6016/admin （开发）
- 默认账号： admin / admin123
- 登录后可在左侧菜单管理：横幅、产品分类、产品、新闻、发展历程。
## 已实现的功能
- 产品分类与产品条目的增删改查
- 首页横幅的替换（key 为 home ）
- 最新动态的增删改查 + sort_order 排序
- 关于我们发展历程的增删改查 + sort_order 排序
- 前台 Hero、产品页、新闻、发展历程均从 /api 读取，接口无数据或异常时显示原有静态内容
## 注意事项
- 生产前请修改 backend/.env 中的 JWT_SECRET 。
- 数据库 .env 已加入 .gitignore ，不会提交。
- 当前 CORS 为允许全部，正式上线时建议在后端按实际域名限制。