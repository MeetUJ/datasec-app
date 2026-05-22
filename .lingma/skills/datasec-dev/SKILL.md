---
name: datasec-dev
description: DataSec App 项目开发规范。当开发新功能、创建 API Route、操作数据库或编写业务逻辑时使用。包含 Next.js App Router、Drizzle ORM、API 设计规范。
---

# DataSec App 开发规范

本项目使用 Next.js 16 + TypeScript + Drizzle ORM + Neon PostgreSQL。

## 何时阅读详细规范

开发新功能时，请根据场景参考对应文档：

### 创建新页面
- 在 `app/` 下创建路由文件夹
- 添加 `page.tsx` 文件
- 需要客户端交互时添加 `'use client'`
- 参考：[DESIGN_SYSTEM.md](../design-system/SKILL.md) 了解 UI 规范

### 创建 API Route
- 在 `app/api/` 下创建路由文件夹
- 添加 `route.ts` 文件
- 导出 HTTP 方法（GET, POST, PUT, DELETE）
- 统一响应格式：`{ success: boolean, data?: any, error?: string }`
- 必须包含 try-catch 错误处理

### 数据库操作
- 在 `lib/schema.ts` 中定义表结构
- 使用 Drizzle ORM 进行 CRUD 操作
- 运行 `npx drizzle-kit generate` 生成迁移
- 运行 `npx drizzle-kit push` 推送到数据库

## 快速参考

### API Route 模板

```typescript
// app/api/resource/route.ts
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { table } from '@/lib/schema'

export async function GET() {
  try {
    const data = await db.select().from(table)
    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    if (!body.requiredField) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const result = await db.insert(table).values(body).returning()
    
    return NextResponse.json({
      success: true,
      data: result[0],
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create' },
      { status: 500 }
    )
  }
}
```

### 数据库操作示例

```typescript
import { db } from '@/lib/db'
import { users, type NewUser } from '@/lib/schema'
import { eq } from 'drizzle-orm'

// 查询所有
const allUsers = await db.select().from(users)

// 条件查询
const user = await db
  .select()
  .from(users)
  .where(eq(users.id, userId))
  .limit(1)

// 插入
const newUser: NewUser = { name: "John", email: "john@example.com" }
await db.insert(users).values(newUser)

// 更新
await db
  .update(users)
  .set({ name: "New Name" })
  .where(eq(users.id, userId))

// 删除
await db
  .delete(users)
  .where(eq(users.id, userId))
```

### 动态路由参数（Next.js 16）

```typescript
// app/api/users/[id]/route.ts
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params  // 必须 await
  const userId = parseInt(id)
  // ...
}
```

## 常用命令

```bash
# 开发服务器
npm run dev

# 数据库迁移
npx drizzle-kit generate
npx drizzle-kit push

# 测试 API
curl http://localhost:3000/api/demo/db-test
```

## 重要约定

1. **TypeScript 类型** - 始终定义明确的类型，避免使用 `any`
2. **错误处理** - API Route 必须包含 try-catch
3. **响应格式** - 统一使用 `{ success, data?, error? }`
4. **环境变量** - 敏感信息存储在 `.env.local`，不要提交到 Git
5. **中文注释** - 所有代码必须包含详细的中文注释

## 项目结构

```
app/
├── api/           # API Routes
├── dashboard/     # Dashboard 页面
├── demo1/         # Demo 1
├── demo2/         # Demo 2
├── login/         # 登录
├── signup/        # 注册
└── page.tsx       # 首页

lib/
├── db.ts          # 数据库连接
├── schema.ts      # Schema 定义
└── utils.ts       # 工具函数

components/ui/     # shadcn/ui 组件
```

## 相关资源

- 🎨 [UI 设计规范](../design-system/SKILL.md) - 颜色、间距、组件等
- 📖 [完整设计系统文档](../../DESIGN_SYSTEM.md)
- 💡 [代码示例](../design-system/examples.md)

