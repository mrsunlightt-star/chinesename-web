-- 修复步骤 C：orders 补 amount_cents 列并回填
-- 用法：npx wrangler d1 execute chinesename_db --remote --file=fix-c.sql
--
-- 不是幂等的：SQLite 的 ALTER TABLE ADD COLUMN 不支持 IF NOT EXISTS，
-- 重跑会报 "duplicate column name: amount_cents"，那说明已经加过了，
-- 属预期，直接跳过本文件即可。

ALTER TABLE orders ADD COLUMN amount_cents INTEGER;

UPDATE orders
SET amount_cents = CAST(ROUND(amount * 100) AS INTEGER)
WHERE amount_cents IS NULL AND amount IS NOT NULL;
