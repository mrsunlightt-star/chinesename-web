-- 修复步骤 B：把历史 data_json 里的 birthDate 搬进 names_private，再从公开 JSON 删除
-- 用法：npx wrangler d1 execute chinesename_db --remote --file=fix-b.sql
-- 幂等：INSERT OR IGNORE + UPDATE 条件已满足则为空操作。
--
-- 注意执行顺序：必须先 INSERT 再 UPDATE。反过来的话生日会先被删掉，
-- 私有表里就永远补不回来了。
--
-- 匿名记录（user_id IS NULL）的生日无处归属，按设计丢弃、不回填；
-- 但它同样要从 data_json 里剥离——公开端点不区分有没有 owner。

INSERT OR IGNORE INTO names_private (name_id, user_id, birth_date)
SELECT name_id, user_id, json_extract(data_json, '$.birthDate')
FROM names
WHERE user_id IS NOT NULL
  AND json_extract(data_json, '$.birthDate') IS NOT NULL
  AND json_extract(data_json, '$.birthDate') <> '';

UPDATE names
SET data_json = json_remove(data_json, '$.birthDate')
WHERE json_extract(data_json, '$.birthDate') IS NOT NULL;
