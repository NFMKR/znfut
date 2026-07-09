-- 需要 root 或具备 GRANT 权限的账号执行
-- 用于在服务器/宝塔面板中先创建数据库和业务用户

CREATE DATABASE IF NOT EXISTS zhongnengweilai
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'zhongnengweilai'@'%' IDENTIFIED BY 'mYpEyPB5ZZ4rfBwW';
GRANT ALL PRIVILEGES ON zhongnengweilai.* TO 'zhongnengweilai'@'%';
FLUSH PRIVILEGES;
