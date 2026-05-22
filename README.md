# DataSec App - 数据安全管理平台

企业数据资产统一管理，敏感标记、访问行为记录、安全事件跟踪一体化看板。

## 🎯 项目概述

**定位**：实现数据资产管理 + 敏感数据梳理 + 访问行为记录 + 安全事件管理 + 安全态势看板。

**核心功能**：
- ✅ 数据资产 CRUD + 敏感等级标记
- ✅ 自动访问行为记录 + CSV 导出
- ✅ 安全事件管理 + 状态流转
- ✅ RBAC 权限控制（admin/security_admin/user）
- ✅ 首页态势看板 + 可视化图表

## 🚀 快速开始

详细指南请查看 [QUICKSTART.md](./QUICKSTART.md)

### 1. 安装依赖
```bash
npm install
npm install recharts  # 图表库
```

### 2. 配置环境变量
编辑 `.env.local`，配置 Neon 数据库和 Stack Auth。

### 3. 运行数据库迁移
```bash
npx drizzle-kit push
```

### 4. 启动开发服务器
```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本
```bash
npm run build
npm start
```

## 📁 项目结构

```
datasec-app/
├── app/
│   ├── api/                    # API Routes
│   │   ├── assets/            # 数据资产 API
│   │   ├── access-logs/       # 访问日志 API
│   │   ├── auth/              # 认证 API
│   │   ├── dashboard/         # 态势看板 API
│   │   ├── security-events/   # 安全事件 API
│   │   └── user-profiles/     # 用户档案 API
│   ├── layout.tsx             # 根布局
│   └── page.tsx               # 首页
├── components/
│   ├── ui/                    # shadcn/ui 组件
│   └── stack-auth-provider.tsx # Stack Auth Provider
├── lib/
│   ├── auth.ts                # 权限验证工具
│   ├── db.ts                  # 数据库连接
│   ├── schema.ts              # 数据库 Schema
│   ├── stack-client.ts        # Stack Auth 客户端
│   └── stack-server.ts        # Stack Auth 服务端
├── docs/                      # 文档目录
│   ├── database-schema.md     # 数据库设计
│   ├── auth-setup.md          # 认证系统配置
│   ├── api-user-profiles.md   # 用户权限管理 API
│   ├── api-assets.md          # 数据资产中心 API
│   ├── api-access-logs.md     # 访问行为记录 API
│   ├── api-security-events.md # 安全事件中心 API
│   ├── api-dashboard.md       # 首页态势看板 API
│   └── PROJECT_SUMMARY.md     # 项目总结
├── drizzle/                   # 数据库迁移文件
├── .env.local                 # 环境变量
├── QUICKSTART.md              # 快速启动指南
└── README.md                  # 项目说明
```

## 🎨 技术栈

### 核心框架
- **Next.js**: 16.2.6 (App Router)
- **React**: 19.2.6
- **TypeScript**: 6.0.3

### UI & 样式
- **Tailwind CSS**: 3.4.0
- **shadcn/ui**: 最新
- **Recharts**: 图表库

### 数据库 & ORM
- **Neon PostgreSQL**: Serverless PostgreSQL
- **Drizzle ORM**: TypeScript 优先的 ORM
- **@neondatabase/serverless**: Neon 官方驱动

### 认证系统
- **Neon Auth**: 内置认证服务
- **Stack Auth SDK**: @stackframe/stack v2.8.95

## 📦 可用脚本

| 命令 | 描述 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm start` | 启动生产服务器 |
| `npm run lint` | 运行 ESLint 检查 |
| `npx drizzle-kit generate` | 生成数据库迁移文件 |
| `npx drizzle-kit push` | 推送 schema 到数据库 |

## 🎯 核心功能模块

### 1. 认证与权限管理
- ✅ Neon Auth + Stack Auth SDK 集成
- ✅ RBAC 角色控制（admin/security_admin/user）
- ✅ 基于角色的菜单和按钮控制
- ✅ 前后端双重权限验证

### 2. 数据资产中心
- ✅ 资产 CRUD 操作
- ✅ 搜索和筛选（按文件名、分类、敏感等级、部门）
- ✅ 分页查询
- ✅ 敏感等级标记（高/中/低）
- ✅ 自动访问日志记录

### 3. 访问行为记录
- ✅ 自动记录所有操作（查看、下载、编辑、删除、上传、标记）
- ✅ 多维度筛选（用户、操作类型、时间范围）
- ✅ CSV 格式导出
- ✅ 关联资产信息

### 4. 安全事件中心
- ✅ 事件 CRUD 操作
- ✅ 状态流转（待处置 → 处置中 → 已处置 → 已关闭）
- ✅ 处置说明填写
- ✅ 按状态和等级筛选
- ✅ 自动记录处置人和处置时间

### 5. 首页态势看板
- ✅ 核心指标统计（资产总数、敏感数据量、今日访问次数、待处置事件）
- ✅ 敏感等级分布图表（饼图）
- ✅ 部门资产分布图表（柱状图）
- ✅ 最新访问记录（5 条）
- ✅ 最新安全事件（5 条）

## 📖 文档

- **[快速启动指南](./QUICKSTART.md)** - 5 分钟快速开始
- **[项目总结](./docs/PROJECT_SUMMARY.md)** - 完整功能说明和验收清单
- **[数据库设计](./docs/database-schema.md)** - 表结构和关系定义
- **[认证系统配置](./docs/auth-setup.md)** - Neon Auth + Stack Auth 集成
- **[用户权限管理 API](./docs/api-user-profiles.md)** - RBAC 角色控制
- **[数据资产中心 API](./docs/api-assets.md)** - 资产 CRUD + 敏感等级标记
- **[访问行为记录 API](./docs/api-access-logs.md)** - 日志查询 + CSV 导出
- **[安全事件中心 API](./docs/api-security-events.md)** - 事件管理 + 状态流转
- **[首页态势看板 API](./docs/api-dashboard.md)** - 数据统计 + 可视化图表

## 🌐 API 路由

### 认证与用户
- `GET /api/auth/me` - 获取当前用户信息
- `GET /api/user-profiles` - 获取所有用户档案（仅管理员）
- `POST /api/user-profiles` - 创建/更新用户档案（仅管理员）
- `GET /api/user-profiles/:userId` - 获取单个用户档案
- `PUT /api/user-profiles/:userId` - 更新用户档案（仅管理员）
- `DELETE /api/user-profiles/:userId` - 删除用户档案（仅管理员）

### 数据资产
- `GET /api/assets` - 获取资产列表
- `POST /api/assets` - 创建新资产
- `GET /api/assets/:id` - 获取单个资产详情
- `PUT /api/assets/:id` - 更新资产信息（安全管理员及以上）
- `DELETE /api/assets/:id` - 删除资产（仅管理员）
- `POST /api/assets/:id/mark` - 标记敏感等级（安全管理员及以上）

### 访问日志
- `GET /api/access-logs` - 获取访问日志列表（安全管理员及以上）
- `POST /api/access-logs` - 导出访问日志为 CSV（安全管理员及以上）

### 安全事件
- `GET /api/security-events` - 获取安全事件列表（安全管理员及以上）
- `POST /api/security-events` - 创建新安全事件（安全管理员及以上）
- `GET /api/security-events/:id` - 获取单个事件详情
- `PUT /api/security-events/:id` - 更新事件状态和处置说明
- `DELETE /api/security-events/:id` - 删除事件（仅管理员）

### 态势看板
- `GET /api/dashboard` - 获取态势看板数据

## 🎨 添加更多 shadcn/ui 组件

```bash
# 添加单个组件
npx shadcn@latest add [component-name]

# 常用组件示例
npx shadcn@latest add dialog	npx shadcn@latest add dropdown-menu
npx shadcn@latest add tabs
npx shadcn@latest add table
npx shadcn@latest add toast
npx shadcn@latest add select
npx shadcn@latest add checkbox
npx shadcn@latest add switch
```

查看所有可用组件：https://ui.shadcn.com/docs/components

## 🔒 安全最佳实践

### 1. 后端权限验证
所有 API Route 都在后端验证用户权限，不依赖前端隐藏按钮。

### 2. 自动日志记录
所有敏感操作自动记录到 `access_logs` 表，包括操作用户、时间、IP 地址等。

### 3. 角色层级控制
```
admin (3) > security_admin (2) > user (1)
```
高角色可以执行低角色的所有操作。

### 4. 数据隔离
普通用户只能查看和操作自己拥有的资产，无法越权访问他人数据。

## ⚠️ 注意事项

### Stack Auth 配置
- 必须在 Neon 控制台启用 Auth 功能
- 不要修改 `neon_auth.users_sync` 表结构
- 通过 `user_profiles` 表扩展用户信息

### 文件上传
当前实现仅创建资产记录，实际文件上传功能需要额外实现。

### 性能优化
- 为常用查询字段添加索引
- 使用分页避免一次性加载大量数据
- 缓存态势看板数据（5-10 分钟）

## 📚 学习资源

- [Next.js 官方文档](https://nextjs.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [shadcn/ui 文档](https://ui.shadcn.com)
- [Drizzle ORM 文档](https://orm.drizzle.team)
- [Neon 数据库文档](https://neon.tech/docs)
- [Stack Auth 文档](https://docs.stack-auth.com)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

ISC

---

**最后更新**: 2026-05-22  
**版本**: 1.0.0  
**状态**: ✅ 核心功能已完成
