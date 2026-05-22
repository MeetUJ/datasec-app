# Better Auth 快速参考

## 🔑 环境变量配置

```env
BETTER_AUTH_SECRET=<运行 openssl rand -base64 32 生成>
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
DATABASE_URL=postgresql://...
```

## 📦 安装

```bash
npm install
npx drizzle-kit generate
npx drizzle-kit push
npm run dev
```

## 🔐 常用 API

### 注册
```bash
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "Password123!",
  "name": "User Name"
}
```

### 登录
```bash
POST /api/auth/sign-in/email
{
  "email": "user@example.com",
  "password": "Password123!"
}
```

### 获取当前用户
```bash
GET /api/auth/me
```

### 登出
```bash
POST /api/auth/sign-out
```

## 💻 代码示例

### 服务端获取用户
```typescript
import { getCurrentUser } from '@/lib/permissions';

const user = await getCurrentUser();
if (!user) redirect('/login');
```

### API Route 验证权限
```typescript
import { requireAuth, hasRole } from '@/lib/permissions';

const user = await requireAuth();
if (!hasRole(user.role, 'admin')) {
  return new NextResponse('Forbidden', { status: 403 });
}
```

### 客户端使用
```typescript
import { useSession, signIn, signOut } from '@/lib/auth-client';

const { data: session } = useSession();
```

## 📊 数据库表

- `users` - 用户表
- `sessions` - 会话表
- `accounts` - OAuth 账户
- `verifications` - 验证令牌
- `user_profiles` - 用户档案（扩展）

## 🔗 文档

- [完整迁移指南](./BETTER_AUTH_MIGRATION.md)
- [迁移完成总结](./MIGRATION_COMPLETE.md)
- [Better Auth 官方文档](https://www.better-auth.com)
