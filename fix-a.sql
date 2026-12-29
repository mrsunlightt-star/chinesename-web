-- 修复步骤 A：建 names_private 表（生产库漏跑 2026-10-25 迁移）
-- 用法：npx wrangler d1 execute chinesename_db --remote --file=fix-a.sql
-- 幂等：CREATE ... IF NOT EXISTS，可重复执行。

CREATE TABLE IF NOT EXISTS names_private (
    name_id TEXT PRIMARY KEY,                  -- 关联 names.name_id
    user_id TEXT NOT NULL,                     -- 归属者 Clerk User ID
    birth_date TEXT NOT NULL,                  -- YYYY-MM-DD
    created_at INTEGER DEFAULT (strftime('%s', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_names_private_user ON names_private(user_id);
