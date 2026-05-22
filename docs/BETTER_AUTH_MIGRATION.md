# Better Auth 迁移指南

## 📋 概述

本文档说明如何从 Stack Auth (Neon Auth) 迁移到 Better Auth。

**迁移原因**：
- Better Auth 完全开源，可自部署
- 不依赖任何第三方服务
- 支持任意 PostgreSQL 数据库（包括自部署）
- TypeScript 优先，类型安全
- 更现代化的 API 设计

---

## ✅ 已完成的迁移工作

### 1. 依赖更新
- ✅ 移除 `@stackframe/stack`
- ✅ 添加 `better-auth@^1.4.0`

### 2. 数据库 Schema 更新
- ✅ 添加 Better Auth 要求的表：
  - `users` - 用户表
  - `sessions` - 会话表
  - `accounts` - 账户表（OAuth）
  - `verifications` - 验证令牌表
- ✅ 更新外键引用，从 `neon_auth.users_sync` 改为 `users` 表

### 3. 认证配置
- ✅ 创建 `lib/auth.ts` - Better Auth 服务端配置
- ✅ 创建 `lib/permissions.ts` - 权限验证工具
- ✅ 创建 `lib/auth-client.ts` - 客户端工具

### 4. API Route 更新
- ✅ 创建 `/api/auth/[...all]/route.ts` - Better Auth API 端点
- ✅ 更新所有 API Route 的导入路径（从 `@/lib/auth` 改为 `@/lib/permissions`）

### 5. 前端更新
- ✅ 移除 `StackAuthProvider`
- ✅ 简化 `app/layout.tsx`

### 6. 文件清理
- ✅ 删除 `lib/stack-server.ts`
- ✅ 删除 `lib/stack-client.ts`
- ✅ 删除 `components/stack-auth-provider.tsx`

---

## 🔧 后续操作步骤

### 步骤 1：安装依赖

```bash
cd /Applications/Git/datasec-app
npm install
```

这将安装 `better-auth` 并移除 `@stackframe/stack`。

### 步骤 2：配置环境变量

编辑 `.env.local` 文件：

```env
# 数据库配置（保持不变）
DATABASE_URL=postgresql://user:password@localhost:5432/datasec

# Better Auth 配置（新增）
BETTER_AUTH_SECRET=your-secret-key-here
BETTER_AUTH_URL=http://localhost:3000

# 应用 URL（新增）
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**生成 Secret Key**：
```bash
openssl rand -base64 32
```

复制生成的字符串作为 `BETTER_AUTH_SECRET` 的值。

### 步骤 3：运行数据库迁移

```bash
npx drizzle-kit generate
npx drizzle-kit push
```

这将创建 Better Auth 要求的新表（users, sessions, accounts, verifications）。

### 步骤 4：测试认证功能

启动开发服务器：
```bash
npm run dev
```

访问 http://localhost:3000/api/auth/me

如果返回 401，说明认证系统正常工作（未登录状态）。

### 步骤 5：创建测试用户

使用 curl 或 Postman 注册新用户：

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123456!",
    "name": "Test User"
  }'
```

然后登录获取会话：

```bash
curl -X POST http://localhost:3000/api/auth/sign-in/email \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123456!"
  }'
```

### 步骤 6：设置用户角色

登录后，为用户分配角色：

```bash
# 先获取当前用户 ID
curl http://localhost:3000/api/auth/me \
  -H "Cookie: better-auth.session_token=YOUR_TOKEN"

# 然后创建用户档案并设置角色
curl -X POST http://localhost:3000/api/user-profiles \
  -H "Content-Type: application/json" \
  -H "Cookie: better-auth.session_token=YOUR_TOKEN" \
  -d '{
    "userId": "USER_ID_FROM_PREVIOUS_STEP",
    "role": "admin",
    "department": "技术部"
  }'
```

---

## 📝 代码使用示例

### 服务端组件中获取用户

```tsx
// app/dashboard/page.tsx
import { getCurrentUser } from '@/lib/permissions';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect('/login');
  }
  
  return (
    <div>
      <h1>欢迎, {user.name}</h1>
      <p>角色: {user.role}</p>
      <p>邮箱: {user.email}</p>
    </div>
  );
}
```

### API Route 中验证权限

```typescript
// app/api/assets/route.ts
import { NextResponse } from 'next/server';
import { requireAuth, hasRole } from '@/lib/permissions';

export async function GET() {
  try {
    const user = await requireAuth();
    
    // 检查角色
    if (!hasRole(user.role, 'security_admin')) {
      return new NextResponse('Forbidden', { status: 403 });
    }
    
    // 业务逻辑...
  } catch (error) {
    return new NextResponse('Unauthorized', { status: 401 });
  }
}
```

### 客户端组件中使用认证

```tsx
'use client';

import { useSession, signIn, signOut } from '@/lib/auth-client';

export function LoginButton() {
  const { data: session } = useSession();
  
  if (session) {
    return (
      <div>
        <span>{session.user.name}</span>
        <button onClick={() => signOut()}>登出</button>
      </div>
    );
  }
  
  return (
    <button onClick={() => signIn({
      email: 'test@example.com',
      password: 'Test123456!'
    })}>
      登录
    </button>
  );
}
```

---

## 🔄 主要变化对比

| 项目 | Stack Auth | Better Auth |
|------|-----------|-------------|
| **包名** | `@stackframe/stack` | `better-auth` |
| **服务端实例** | `StackServerApp` | `betterAuth()` |
| **客户端实例** | `StackClientApp` | `createAuthClient()` |
| **Provider** | 需要 `StackAuthProvider` | 不需要 Provider |
| **获取用户** | `stackServerApp.getUser()` | `auth.api.getSession()` |
| **API Route** | 内置 | `/api/auth/[...all]` |
| **数据库表** | `neon_auth.users_sync` | `users`, `sessions`, `accounts` |
| **自部署支持** | ❌ 不支持 | ✅ 完全支持 |

---

## ⚠️ 注意事项

### 1. 数据迁移

如果你已有 Stack Auth 的用户数据，需要迁移到新的表结构：

```sql
-- 示例：从 neon_auth.users_sync 迁移到 users 表
INSERT INTO users (id, name, email, email_verified, created_at, updated_at)
SELECT 
  id,
  name,
  email,
  CASE WHEN email IS NOT NULL THEN true ELSE false END,
  NOW(),
  NOW()
FROM neon_auth.users_sync
WHERE deleted_at IS NULL;
```

### 2. 会话管理

Better Auth 使用 cookie 存储会话令牌，确保：
- 生产环境使用 HTTPS
- 配置正确的 `trustedOrigins`

### 3. 密码策略

Better Auth 默认密码要求：
- 最少 8 个字符
- 至少包含一个大写字母
- 至少包含一个小写字母
- 至少包含一个数字

可以在配置中自定义：

```typescript
emailAndPassword: {
  enabled: true,
  minPasswordLength: 8,
  maxPasswordLength: 128,
}
```

### 4. 邮箱验证

生产环境建议启用邮箱验证：

```typescript
emailAndPassword: {
  enabled: true,
  requireEmailVerification: true,
},
emailVerification: {
  sendOnSignUp: true,
  // 配置邮件发送
}
```

---

## 🐛 常见问题

### Q1: 登录后无法获取用户信息？

**A**: 检查以下几点：
1. 确认 `BETTER_AUTH_SECRET` 已正确配置
2. 确认浏览器允许 cookie
3. 检查控制台是否有错误信息

### Q2: 数据库迁移失败？

**A**: 
1. 确认数据库连接正常
2. 检查是否已有同名表
3. 查看 Drizzle ORM 的错误信息

### Q3: 如何重置密码？

**A**: Better Auth 提供忘记密码功能：

```typescript
await authClient.forgetPassword({
  email: 'user@example.com',
  redirectTo: '/reset-password'
});
```

### Q4: 如何添加 OAuth 登录？

**A**: 在 `lib/auth.ts` 中添加 provider：

```typescript
import { github } from 'better-auth/providers';

export const auth = betterAuth({
  // ... 其他配置
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    },
  },
});
```

---

## 📚 相关资源

- [Better Auth 官方文档](https://www.better-auth.com)
- [Better Auth GitHub](https://github.com/better-auth/better-auth)
- [Drizzle ORM 文档](https://orm.drizzle.team)

---

## ✅ 迁移检查清单

- [ ] 安装新依赖 (`npm install`)
- [ ] 配置环境变量
- [ ] 运行数据库迁移
- [ ] 测试用户注册
- [ ] 测试用户登录
- [ ] 测试获取用户信息
- [ ] 测试权限验证
- [ ] 测试所有 API Route
- [ ] 更新前端登录/注册页面
- [ ] 迁移现有用户数据（如果有）
- [ ] 删除旧的 Stack Auth 配置
- [ ] 更新文档

---

**迁移完成日期**: 2026-05-22  
**维护者**: DataSec 开发团队
