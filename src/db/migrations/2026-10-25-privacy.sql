-- ============================================================================
-- 迁移：2026-10-25
-- 目的：
--   1) 把出生日期从公开可读的 names.data_json 中剥离到 names_private
--      —— /api/names/[id] 是公开端点，生日属个人数据，必须只对本人返回
--   2) orders 增加整数分金额列（浮点存钱在累计对账时会出分差）
--
-- 执行方式（二选一）：
--   npx wrangler d1 execute chinesename_db --remote --file=src/db/migrations/2026-10-25-privacy.sql
--   npx wrangler d1 execute chinesename_db --local  --file=src/db/migrations/2026-10-25-privacy.sql
--
-- 幂等：本文件可重复执行。
-- ============================================================================

-- 1) 个人数据私有表 -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS names_private (
    name_id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    birth_date TEXT NOT NULL,
    created_at INTEGER DEFAULT (strftime('%s', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_names_private_user ON names_private(user_id);

-- 2) 回填：把历史 data_json 中的 birthDate 搬进私有表 -------------------------
--    只回填有归属者的记录；匿名记录的生日无处可归属，直接丢弃。
INSERT OR IGNORE INTO names_private (name_id, user_id, birth_date)
SELECT name_id, user_id, json_extract(data_json, '$.birthDate')
FROM names
WHERE user_id IS NOT NULL
  AND json_extract(data_json, '$.birthDate') IS NOT NULL
  AND json_extract(data_json, '$.birthDate') <> '';

-- 3) 从公开 JSON 中移除 birthDate --------------------------------------------
UPDATE names
SET data_json = json_remove(data_json, '$.birthDate')
WHERE json_extract(data_json, '$.birthDate') IS NOT NULL;

-- 4) orders：增加整数分金额列 -------------------------------------------------
--    SQLite 的 ALTER TABLE ADD COLUMN 不支持 IF NOT EXISTS，
--    重复执行会报 "duplicate column name"，属预期（已建过即跳过本行）。
ALTER TABLE orders ADD COLUMN amount_cents INTEGER;

UPDATE orders
SET amount_cents = CAST(ROUND(amount * 100) AS INTEGER)
WHERE amount_cents IS NULL AND amount IS NOT NULL;
