-- D1 数据库表结构定义

-- 用户表
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,                       -- Clerk User ID (e.g. user_2...)
    email TEXT NOT NULL,                       -- 用户注册邮箱
    is_premium INTEGER DEFAULT 0,              -- 是否为会员 (0: 否, 1: 是)
    premium_until INTEGER,                     -- 会员有效期截止时间戳 (若为永久则为 NULL 或未来时间)
    created_at INTEGER DEFAULT (strftime('%s', 'now'))  -- 注册创建时间戳
);

-- 订单表
CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,                       -- PayPal Order ID
    user_id TEXT NOT NULL,                     -- 用户 ID (关联 users.id)
    amount REAL NOT NULL,                      -- 支付金额 (例如 1.99 或 4.99)
    currency TEXT NOT NULL,                    -- 币种 (例如 USD)
    status TEXT NOT NULL,                      -- 订单状态 (COMPLETED, PENDING, FAILED)
    created_at INTEGER DEFAULT (strftime('%s', 'now')), -- 创建时间戳
    updated_at INTEGER DEFAULT (strftime('%s', 'now'))  -- 状态更新时间戳
);

-- 名字生成历史表
CREATE TABLE IF NOT EXISTS names_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,      -- 自增主键
    user_id TEXT NOT NULL,                     -- 用户 ID
    english_name TEXT NOT NULL,                -- 用户输入的英文名
    gender TEXT NOT NULL,                      -- 选择的性别
    chinese_name TEXT NOT NULL,                -- 生成的中文名
    pinyin TEXT NOT NULL,                      -- 拼音
    meaning TEXT NOT NULL,                     -- 含义释义
    created_at INTEGER DEFAULT (strftime('%s', 'now')) -- 生成时间戳
);

-- 创建索引以加速用户历史与订单查询
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_history_user ON names_history(user_id);
