# 认证系统配置文档

## 📋 概述

本文档描述数据安全管理平台的认证系统集成方案，使用 **Neon Auth** + **Stack Auth SDK** 实现用户认证和授权。

**技术栈**：
- 认证服务：Neon Auth（基于 Stack Auth）
- SDK：@stackframe/stack v2.8.95
- 集成方式：Next.js App Router

---

## 🔧 配置步骤

### 1. 环境变量配置

在 `.env.local` 文件中添加以下配置：

```env
# Stack Auth 配置（从 Neon 控制台获取）
NEXT_PUBLIC_STACK_PROJECT_ID=your_project_id
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY=your_publishable_key
STACK_SECRET_SERVER_KEY=your_secret_key

# 数据库配置（已有）
DATABASE_URL=postgresql://...
```

**获取配置值**：
1. 登录 [Neon Console](https://console.neon.tech)
2. 进入项目 → Settings → Authentication
3. 复制 Project ID、Publishable Key 和 Secret Key

### 2. 核心文件说明

#### 2.1 服务端实例 (`lib/stack-server.ts`)

```typescript
import { StackServerApp } from '@stackframe/stack';

export const stackServerApp = new StackServerApp({
  tokenStore: 'nextjs-cookie',
});
```

**用途**：
- 在服务器组件中获取用户信息
- 在 API Route 中进行身份验证
- 服务端渲染时检查登录状态

#### 2.2 客户端实例 (`lib/stack-client.ts`)

```typescript
import { StackClientApp } from '@stackframe/stack';

export const stackClientApp = new StackClientApp({
  tokenStore: 'nextjs-cookie',
});
```

**用途**：
- 在客户端组件中显示登录/注册按钮
- 处理用户交互（登出、更新资料等）
- 实时响应用户状态变化

#### 2.3 Provider 组件 (`components/stack-auth-provider.tsx`)

```tsx
'use client';

import { StackProvider, StackTheme } from '@stackframe/stack';
import { stackClientApp } from '@/lib/stack-client';

export function StackAuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <StackProvider app={stackClientApp}>
      <StackTheme>{children}</StackTheme>
    </StackProvider>
  );
}
```

**用途**：
- 包装整个应用以提供认证上下文
- 自动管理用户会话状态
- 提供统一的 UI 主题

#### 2.4 根布局集成 (`app/layout.tsx`)

```tsx
import { StackAuthProvider } from '@/components/stack-auth-provider';

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <StackAuthProvider>{children}</StackAuthProvider>
      </body>
    </html>
  );
}
```

---

## 🔐 权限验证工具

### 1. 核心函数 (`lib/auth.ts`)

#### getCurrentUser()

获取当前认证用户及其角色信息。

```typescript
import { getCurrentUser } from '@/lib/auth';

const user = await getCurrentUser();
if (!user) {
  // 用户未登录
  return redirect('/login');
}

console.log(user.id);           // 用户 ID
console.log(user.role);         // 用户角色
console.log(user.displayName);  // 显示名称
```

**返回类型**：
```typescript
interface AuthenticatedUser {
  id: string;
  displayName: string | null;
  primaryEmail: string | null;
  role: 'admin' | 'security_admin' | 'user';
  department?: string | null;
}
```

#### requireAuth()

要求用户必须登录，否则抛出错误。

```typescript
import { requireAuth } from '@/lib/auth';

export async function GET() {
  try {
    const user = await requireAuth();
    // 用户已登录，继续处理
  } catch (error) {
    return new Response('Unauthorized', { status: 401 });
  }
}
```

#### requireRole()

要求用户具有指定角色或更高权限。

```typescript
import { requireRole } from '@/lib/auth';

export async function DELETE(request: Request) {
  try {
    // 仅管理员可删除
    const user = await requireRole('admin');
    // 执行删除操作
  } catch (error) {
    return new Response('Forbidden', { status: 403 });
  }
}
```

#### hasRole()

检查用户是否具有指定角色或更高权限（同步函数）。

```typescript
import { hasRole } from '@/lib/auth';

if (hasRole(user.role, 'security_admin')) {
  // 用户是安全管理员或管理员
}
```

**角色层级**：
- `admin` (3) > `security_admin` (2) > `user` (1)

#### upsertUserProfile()

创建或更新用户档案。

```typescript
import { upsertUserProfile } from '@/lib/auth';

await upsertUserProfile(userId, {
  role: 'security_admin',
  department: '技术部',
  phone: '13800138000',
});
```

---

## 📝 使用示例

### 示例 1：保护 API Route

```typescript
// app/api/assets/route.ts
import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { db } from '@/lib/db';
import { assets } from '@/lib/schema';

export async function GET() {
  // 验证用户登录
  const user = await requireAuth();
  
  // 查询资产列表
  const assetList = await db.query.assets.findMany();
  
  return NextResponse.json(assetList);
}

export async function POST(request: Request) {
  // 验证用户登录
  const user = await requireAuth();
  
  const data = await request.json();
  
  // 创建资产
  const newAsset = await db.insert(assets).values({
    ...data,
    ownerId: user.id,
  }).returning();
  
  return NextResponse.json(newAsset[0], { status: 201 });
}
```

### 示例 2：服务器组件中的权限控制

```tsx
// app/dashboard/page.tsx
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect('/login');
  }
  
  return (
    <div>
      <h1>欢迎, {user.displayName}</h1>
      <p>角色: {user.role}</p>
      <p>部门: {user.department}</p>
      
      {user.role === 'admin' && (
        <button>管理面板</button>
      )}
    </div>
  );
}
```

### 示例 3：客户端组件中的登录按钮

```tsx
'use client';

import { useUser } from '@stackframe/stack';

export function LoginButton() {
  const user = useUser();
  
  if (user) {
    return (
      <button onClick={() => user.signOut()}>
        登出 ({user.displayName})
      </button>
    );
  }
  
  return (
    <button onClick={() => user.signIn()}>
      登录
    </button>
  );
}
```

### 示例 4：基于角色的按钮显示

```tsx
'use client';

import { useUser } from '@stackframe/stack';
import { hasRole } from '@/lib/auth';

export function AssetActions({ assetId }: { assetId: number }) {
  const user = useUser();
  
  if (!user) return null;
  
  return (
    <div>
      {/* 所有用户都可以查看 */}
      <button>查看</button>
      
      {/* 安全管理员及以上可以编辑 */}
      {hasRole(user.role as any, 'security_admin') && (
        <button>编辑</button>
      )}
      
      {/* 仅管理员可以删除 */}
      {user.role === 'admin' && (
        <button>删除</button>
      )}
    </div>
  );
}
```

---

## 🚀 用户注册流程

### 1. 自动创建用户档案

当新用户注册时，Stack Auth 会自动在 `neon_auth.users_sync` 表中创建记录。我们需要监听此事件并在 `user_profiles` 表中创建对应的档案。

**方案 A：使用 Webhook（推荐）**

在 Neon 控制台配置 Webhook，当用户创建时调用你的 API：

```typescript
// app/api/webhooks/user-created/route.ts
import { NextResponse } from 'next/server';
import { upsertUserProfile } from '@/lib/auth';

export async function POST(request: Request) {
  const data = await request.json();
  
  // 验证 Webhook 签名（生产环境必需）
  
  await upsertUserProfile(data.user_id, {
    role: 'user', // 默认角色
  });
  
  return NextResponse.json({ success: true });
}
```

**方案 B：首次访问时创建**

在用户首次访问应用时检查并创建档案：

```typescript
import { getCurrentUser, upsertUserProfile } from '@/lib/auth';

const user = await getCurrentUser();
if (user) {
  // 检查是否存在档案，不存在则创建
  await upsertUserProfile(user.id, {
    role: 'user',
  });
}
```

---

## 🔒 安全最佳实践

### 1. API Route 权限验证

**始终在后端验证权限**，不要仅依赖前端隐藏按钮：

```typescript
// ❌ 错误：仅前端检查
export async function DELETE(request: Request) {
  const data = await request.json();
  await deleteAsset(data.id); // 任何人都可以调用
}

// ✅ 正确：后端验证
export async function DELETE(request: Request) {
  const user = await requireRole('admin'); // 后端验证
  const data = await request.json();
  await deleteAsset(data.id);
}
```

### 2. 敏感操作日志记录

记录所有敏感操作到 `access_logs` 表：

```typescript
import { db } from '@/lib/db';
import { accessLogs } from '@/lib/schema';

async function logAction(userId: string, assetId: number, action: string) {
  await db.insert(accessLogs).values({
    userId,
    assetId,
    actionType: action,
    ipAddress: request.headers.get('x-forwarded-for'),
    timestamp: new Date(),
  });
}
```

### 3. 防止越权访问

确保用户只能访问自己有权限的资源：

```typescript
// 检查资产所有者或用户角色
const asset = await db.query.assets.findFirst({
  where: eq(assets.id, assetId),
});

if (!asset) {
  throw new Error('Asset not found');
}

// 普通用户只能查看自己的资产
if (user.role === 'user' && asset.ownerId !== user.id) {
  throw new Error('Forbidden');
}
```

---

## 📊 与 Neon Auth 的集成

### 数据库关系

```
neon_auth.users_sync (系统管理，不可修改)
    ↓ 1:1
user_profiles (业务扩展表)
    ↓ 1:N
assets, access_logs, security_events
```

### 查询用户信息

```sql
-- 获取完整用户信息
SELECT 
  u.id,
  u.name,
  u.email,
  p.role,
  p.department
FROM neon_auth.users_sync u
LEFT JOIN user_profiles p ON u.id = p.user_id
WHERE u.deleted_at IS NULL;
```

---

## ⚠️ 注意事项

1. **不要修改 `neon_auth.users_sync` 表结构**
   - 该表由 Stack Auth SDK 自动管理
   - 通过外键关联而非直接修改

2. **环境变量安全性**
   - `STACK_SECRET_SERVER_KEY` 仅在服务端使用
   - 不要在客户端代码中暴露 Secret Key

3. **Token 存储**
   - 使用 `nextjs-cookie` 模式自动管理会话
   - Cookie 设置为 HttpOnly 和 Secure

4. **错误处理**
   - 捕获认证异常并返回适当的 HTTP 状态码
   - 401: 未认证（未登录）
   - 403: 未授权（权限不足）

---

## 🧪 测试认证功能

### 1. 本地测试

```bash
# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
# 点击登录按钮测试注册/登录流程
```

### 2. 创建测试用户

```typescript
// 脚本：创建测试用户并设置角色
import { upsertUserProfile } from '@/lib/auth';

// 创建管理员
await upsertUserProfile('usr_test_admin', {
  role: 'admin',
  department: '技术部',
});

// 创建安全管理员
await upsertUserProfile('usr_test_security', {
  role: 'security_admin',
  department: '安全部',
});

// 创建普通用户
await upsertUserProfile('usr_test_user', {
  role: 'user',
  department: '市场部',
});
```

---

## 📚 相关资源

- [Stack Auth 官方文档](https://docs.stack-auth.com)
- [Neon Auth 文档](https://neon.tech/docs/auth)
- [Next.js 认证最佳实践](https://nextjs.org/docs/authentication)

---

## 🚀 下一步

认证系统配置完成后，接下来将开发：
1. ✅ **数据库设计与迁移** - 已完成
2. ✅ **认证系统配置** - 已完成
3. ⏳ **用户权限管理模块** - RBAC 角色控制 + 中间件
4. ⏳ **数据资产中心模块** - CRUD API + 前端页面
5. ⏳ **访问行为记录模块** - 自动日志记录 + 查询导出
6. ⏳ **安全事件中心模块** - 事件管理 + 状态流转
7. ⏳ **首页态势看板模块** - 数据统计 + 可视化图表

---

**文档版本**: v1.0  
**最后更新**: 2026-05-22  
**维护者**: DataSec 开发团队
