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
    amount REAL NOT NULL,                      -- 支付金额 (历史列，兼容保留)
    amount_cents INTEGER,                      -- 支付金额（分）—— 账务以此为准，避免浮点误差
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

-- 名字持久化表（用于分享链接/SEO/用户回访）
-- 完整 GeneratedName 对象以 JSON 序列化存储,避免扁平化复杂嵌套结构
-- 注意: data_json 中**不得**包含 birthDate（个人数据），生日见 names_private
CREATE TABLE IF NOT EXISTS names (
    name_id TEXT PRIMARY KEY,                  -- 业务主键 (GeneratedName.id, 16 位随机十六进制)
    user_id TEXT,                              -- 生成者 ID (匿名用户为 NULL)
    english_name TEXT NOT NULL,                -- 用户输入的英文名 (用于 SEO/title)
    chinese_name TEXT NOT NULL,                -- 生成的中文名 (用于 SEO/title)
    pinyin TEXT NOT NULL,                      -- 拼音 (用于 SEO/description)
    data_json TEXT NOT NULL,                   -- 完整 GeneratedName JSON（不含生日）
    created_at INTEGER DEFAULT (strftime('%s', 'now')) -- 生成时间戳
);

-- 个人数据私有表（出生日期）
-- 与 names 分离的原因: /api/names/[id] 是公开可读端点,
-- 生日必须只在「归属者本人」请求时返回，且不能被边缘缓存命中他人。
CREATE TABLE IF NOT EXISTS names_private (
    name_id TEXT PRIMARY KEY,                  -- 关联 names.name_id
    user_id TEXT NOT NULL,                     -- 归属者 Clerk User ID
    birth_date TEXT NOT NULL,                  -- YYYY-MM-DD
    created_at INTEGER DEFAULT (strftime('%s', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_names_private_user ON names_private(user_id);

-- 创建索引以加速用户历史与订单查询
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_history_user ON names_history(user_id);
CREATE INDEX IF NOT EXISTS idx_names_created ON names(created_at);

-- 名字生成限流表（按客户端 IP + 日期维度，用于非会员每日限额）
CREATE TABLE IF NOT EXISTS generation_limits (
    ip TEXT NOT NULL,                         -- 客户端 IP 标识
    date_key TEXT NOT NULL,                   -- 日期键 (YYYY-MM-DD，UTC)
    count INTEGER DEFAULT 0,                  -- 当日已生成次数
    PRIMARY KEY (ip, date_key)
);

-- 名字收藏表（账户中心「我的收藏」数据来源）
-- (user_id, name_id) 联合主键天然防止重复收藏;name_id 关联 names.name_id
CREATE TABLE IF NOT EXISTS favorites (
    user_id TEXT NOT NULL,                     -- Clerk User ID
    name_id TEXT NOT NULL,                     -- 收藏的名字 ID (关联 names.name_id)
    created_at INTEGER DEFAULT (strftime('%s', 'now')), -- 收藏时间戳
    PRIMARY KEY (user_id, name_id)
);

-- 创建索引以加速账户中心按时间倒序拉取收藏列表
CREATE INDEX IF NOT EXISTS idx_favorites_user ON favorites(user_id, created_at);

-- TTS 接口限流表（按客户端 IP + 分钟维度，防止滥用 Google Translate 端点）
CREATE TABLE IF NOT EXISTS tts_limits (
    ip TEXT NOT NULL,                         -- 客户端 IP 标识
    minute_key TEXT NOT NULL,                 -- 分钟键 (YYYY-MM-DDTHH-MM，UTC)
    count INTEGER DEFAULT 0,                  -- 当分钟已请求次数
    PRIMARY KEY (ip, minute_key)
);
