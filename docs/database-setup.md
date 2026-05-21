# 数据库配置指南

## 📋 概述

本项目使用 **Neon PostgreSQL** 作为数据库，配合 **Drizzle ORM** 进行类型安全的数据库操作。

## 🔧 技术栈

- **数据库**: Neon PostgreSQL (Serverless Postgres)
- **ORM**: Drizzle ORM
- **驱动**: @neondatabase/serverless
- **迁移工具**: drizzle-kit

---

## ⚙️ 配置步骤

### 1. 环境变量配置

在项目根目录创建 `.env.local` 文件：

```bash
# .env.local
DATABASE_URL=postgresql://neondb_owner:npg_r0AsnQYi9FgO@ep-wandering-math-ao6yrerc-pooler.c-2.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

⚠️ **重要**: `.env.local` 已添加到 `.gitignore`，不会被提交到 Git。

### 2. 数据库配置文件

#### lib/db.ts - 数据库连接
```typescript
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is not defined in environment variables');
}

// 创建 Neon SQL 客户端
export const sql = neon(databaseUrl);

// 创建 Drizzle ORM 实例
export const db = drizzle(sql);

// 测试连接函数
export async function testConnection() {
  try {
    const result = await sql`SELECT 
      version() as db_version,
      current_database() as database_name,
      current_user as current_user,
      now() as current_time`;
    
    return {
      success: true,
      message: 'Database connection successful',
      data: result[0],
    };
  } catch (error) {
    console.error('Database connection failed:', error);
    return {
      success: false,
      message: 'Database connection failed',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
```

#### lib/schema.ts - 数据表定义
```typescript
import { pgTable, serial, varchar, timestamp, boolean } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  role: varchar('role', { length: 50 }).default('user'),
  active: boolean('active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// TypeScript 类型导出
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
```

#### drizzle.config.ts - Drizzle 配置
```typescript
import { defineConfig } from 'drizzle-kit';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is not defined');
}

export default defineConfig({
  schema: './lib/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: databaseUrl,
  },
});
```

---

## 🗄️ 数据库 Schema

### users 表结构

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | SERIAL | PRIMARY KEY | 自增主键 |
| name | VARCHAR(255) | NOT NULL | 用户姓名 |
| email | VARCHAR(255) | NOT NULL, UNIQUE | 邮箱（唯一） |
| role | VARCHAR(50) | DEFAULT 'user' | 用户角色 |
| active | BOOLEAN | DEFAULT true | 是否激活 |
| created_at | TIMESTAMP | DEFAULT NOW() | 创建时间 |
| updated_at | TIMESTAMP | DEFAULT NOW() | 更新时间 |

---

## 🚀 数据库迁移

### 生成迁移文件

当修改 `lib/schema.ts` 后，运行：

```bash
npx drizzle-kit generate
```

这会在 `drizzle/` 目录下生成 SQL 迁移文件。

### 应用迁移到数据库

```bash
npx drizzle-kit push
```

这会直接将 schema 变更推送到数据库（开发环境推荐）。

### 生产环境迁移

对于生产环境，建议使用：

```bash
npx drizzle-kit migrate
```

这会按顺序执行迁移文件，确保数据安全。

---

## ✅ 验证连接

### 方法 1: 使用 API

启动开发服务器后访问：

```bash
curl http://localhost:3000/api/demo/db-test
```

预期响应：
```json
{
  "success": true,
  "message": "Database connection successful",
  "data": {
    "db_version": "PostgreSQL 17.10...",
    "database_name": "neondb",
    "current_user": "neondb_owner",
    "current_time": "2026-05-21 01:48:02.953746+00"
  },
  "timestamp": "2026-05-21T01:48:02.855Z"
}
```

### 方法 2: 使用前端页面

访问 http://localhost:3000/demo2，点击"测试连接"按钮。

### 方法 3: 直接查询数据库

```bash
psql "postgresql://neondb_owner:npg_r0AsnQYi9FgO@ep-wandering-math-ao6yrerc-pooler.c-2.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
```

---

## 📝 使用示例

### 1. 原生 SQL 查询

```typescript
import { sql } from '@/lib/db';

// 查询所有用户
const users = await sql`SELECT * FROM users`;

// 条件查询
const user = await sql`SELECT * FROM users WHERE id = ${userId}`;

// 插入数据
await sql`INSERT INTO users (name, email) VALUES (${name}, ${email})`;
```

### 2. Drizzle ORM 查询

```typescript
import { db } from '@/lib/db';
import { users } from '@/lib/schema';

// 查询所有用户
const allUsers = await db.select().from(users);

// 条件查询
const user = await db.select().from(users).where(eq(users.id, userId));

// 插入数据
await db.insert(users).values({
  name: '张三',
  email: 'zhangsan@example.com',
  role: 'user'
}).returning();

// 更新数据
await db.update(users)
  .set({ name: '李四' })
  .where(eq(users.id, userId))
  .returning();

// 删除数据
await db.delete(users).where(eq(users.id, userId));
```

### 3. 在 API Routes 中使用

```typescript
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { users } from '@/lib/schema';

export async function GET() {
  try {
    const allUsers = await db.select().from(users);
    
    return NextResponse.json({
      success: true,
      data: allUsers,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}
```

---

## 🔍 常见问题

### Q1: 连接失败怎么办？

**检查清单**:
1. ✅ 确认 `.env.local` 文件存在且包含 `DATABASE_URL`
2. ✅ 确认 DATABASE_URL 格式正确
3. ✅ 确认网络连接正常
4. ✅ 确认 Neon 项目处于活跃状态（免费套餐有休眠机制）

### Q2: 如何查看当前数据库中的表？

```sql
\dt  -- 列出所有表
\d users  -- 查看 users 表结构
```

### Q3: 如何重置数据库？

```bash
# 删除所有表（谨慎使用！）
npx drizzle-kit drop

# 重新创建
npx drizzle-kit push
```

### Q4: 如何处理数据库错误？

```typescript
try {
  // 数据库操作
} catch (error) {
  if (error instanceof Error) {
    if (error.message.includes('unique constraint')) {
      // 处理唯一约束冲突
    } else if (error.message.includes('connection')) {
      // 处理连接错误
    }
  }
}
```

---

## 🛡️ 最佳实践

### 1. 环境变量管理

- ✅ 永远不要将 `.env.local` 提交到 Git
- ✅ 使用 `.env.example` 作为模板
- ✅ 在生产环境中使用平台的环境变量功能

### 2. 连接池优化

Neon 已内置连接池，无需额外配置。如需自定义：

```typescript
export const sql = neon(databaseUrl, {
  fetch: (url, options) => {
    // 自定义 fetch 行为
    return fetch(url, options);
  }
});
```

### 3. 错误处理

始终包裹 try-catch：

```typescript
export async function getUser(id: number) {
  try {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  } catch (error) {
    console.error('Database error:', error);
    throw new Error('Failed to fetch user');
  }
}
```

### 4. 类型安全

充分利用 TypeScript：

```typescript
// 使用导出的类型
import type { User, NewUser } from '@/lib/schema';

const newUser: NewUser = {
  name: '张三',
  email: 'zhangsan@example.com',
};

const users: User[] = await db.select().from(users);
```

---

## 📊 性能优化

### 1. 索引

在 schema 中添加索引：

```typescript
import { index } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  // ... columns
}, (table) => ({
  emailIdx: index('email_idx').on(table.email),
  roleIdx: index('role_idx').on(table.role),
}));
```

### 2. 分页查询

```typescript
const page = 1;
const limit = 10;
const offset = (page - 1) * limit;

const users = await db.select()
  .from(users)
  .limit(limit)
  .offset(offset);
```

### 3. 选择特定字段

```typescript
// 只查询需要的字段，减少数据传输
const users = await db.select({
  id: users.id,
  name: users.name,
  email: users.email,
}).from(users);
```

---

## 🔗 相关资源

- [Neon 官方文档](https://neon.tech/docs)
- [Drizzle ORM 文档](https://orm.drizzle.team)
- [Drizzle Kit CLI](https://orm.drizzle.team/kit-docs/overview)
- [PostgreSQL 文档](https://www.postgresql.org/docs/)

---

## 📞 支持

如有问题，请查看：
1. Demo 2 页面: http://localhost:3000/demo2
2. API 测试文档: [docs/api-testing.md](./api-testing.md)
3. Demo 2 详细指南: [docs/demo2-guide.md](./demo2-guide.md)

---

**最后更新**: 2026-05-20  
**版本**: 1.0.0
