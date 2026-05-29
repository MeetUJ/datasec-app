-- 添加 username 字段到 users 表
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "username" varchar(50);

-- 添加唯一约束（允许 NULL 值）
CREATE UNIQUE INDEX IF NOT EXISTS "users_username_unique" ON "users" ("username") WHERE username IS NOT NULL;
