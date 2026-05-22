# 快速启动指南

## 🚀 5 分钟快速开始

### 前置要求

- Node.js 18+ 
- npm 或 yarn
- Neon 数据库账号（已启用 Auth）

---

## 步骤 1：安装依赖

```bash
cd /Applications/Git/datasec-app
npm install
npm install recharts
```

---

## 步骤 2：配置环境变量

编辑 `.env.local` 文件：

```env
# Neon 数据库连接（已有）
DATABASE_URL=postgresql://neondb_owner:npg_r0AsnQYi9FgO@ep-wandering-math-ao6yrerc-pooler.c-2.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require

# Stack Auth 配置（需要从 Neon 控制台获取）
NEXT_PUBLIC_STACK_PROJECT_ID=your_project_id
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY=your_publishable_key
STACK_SECRET_SERVER_KEY=your_secret_key
```

**获取 Stack Auth 配置**：
1. 登录 [Neon Console](https://console.neon.tech)
2. 进入项目 → Settings → Authentication
3. 复制 Project ID、Publishable Key 和 Secret Key

---

## 步骤 3：运行数据库迁移

```bash
npx drizzle-kit push
```

这将创建以下表：
- `user_profiles` - 用户档案
- `assets` - 数据资产
- `access_logs` - 访问日志
- `security_events` - 安全事件

以及 5 个枚举类型。

---

## 步骤 4：启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

---

## 📝 测试 API

### 1. 注册/登录用户

访问 http://localhost:3000，使用 Stack Auth 提供的登录组件注册用户。

### 2. 创建用户档案（管理员）

```bash
# 先获取当前用户信息
curl http://localhost:3000/api/auth/me

# 然后设置角色为 admin
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "usr_your_user_id",
    "role": "admin",
    "department": "技术部"
  }' \
  http://localhost:3000/api/user-profiles
```

### 3. 创建测试资产

```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "fileName": "测试财务报表.xlsx",
    "category": "财务",
    "sensitivityLevel": "high",
    "department": "财务部",
    "description": "2026年度财务报表"
  }' \
  http://localhost:3000/api/assets
```

### 4. 查看资产列表

```bash
curl http://localhost:3000/api/assets
```

### 5. 创建安全事件

```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "未授权访问",
    "severityLevel": "high",
    "title": "检测到异常访问",
    "description": "用户尝试访问高敏感资产"
  }' \
  http://localhost:3000/api/security-events
```

### 6. 查看态势看板数据

```bash
curl http://localhost:3000/api/dashboard
```

---

## 🎯 核心功能验证清单

### ✅ 认证与权限
- [ ] 用户可以注册和登录
- [ ] 可以设置用户角色（admin/security_admin/user）
- [ ] 不同角色看到不同的菜单和功能

### ✅ 数据资产管理
- [ ] 可以创建资产
- [ ] 可以查看资产列表
- [ ] 可以搜索和筛选资产
- [ ] 可以编辑资产（安全管理员及以上）
- [ ] 可以删除资产（仅管理员）
- [ ] 可以标记敏感等级（安全管理员及以上）

### ✅ 访问行为记录
- [ ] 所有操作自动记录到日志
- [ ] 可以查询访问日志（安全管理员及以上）
- [ ] 可以导出日志为 CSV

### ✅ 安全事件管理
- [ ] 可以创建安全事件（安全管理员及以上）
- [ ] 可以查看事件列表
- [ ] 可以更新事件状态
- [ ] 可以填写处置说明

### ✅ 态势看板
- [ ] 显示核心指标（资产总数、敏感数据量等）
- [ ] 显示敏感等级分布图表
- [ ] 显示部门资产分布图表
- [ ] 显示最新访问记录
- [ ] 显示最新安全事件

---

## 🔧 常见问题

### Q1: 如何获取 Stack Auth 配置？

**A**: 登录 Neon Console → 项目 → Settings → Authentication，复制配置值。

### Q2: 数据库迁移失败怎么办？

**A**: 检查 `DATABASE_URL` 是否正确，确保 Neon 数据库可访问。

### Q3: 如何重置数据库？

**A**: 
```bash
# 警告：这将删除所有数据！
npx drizzle-kit drop
npx drizzle-kit push
```

### Q4: 如何查看数据库表结构？

**A**: 使用数据库客户端连接 Neon，或查看 `docs/database-schema.md` 文档。

### Q5: 态势看板图表不显示？

**A**: 确保已安装 recharts：
```bash
npm install recharts
```

---

## 📚 下一步

完成快速启动后，建议阅读：

1. [项目总结文档](./PROJECT_SUMMARY.md) - 了解完整功能
2. [数据库设计文档](./database-schema.md) - 理解数据结构
3. [各模块 API 文档](.) - 学习如何使用 API

---

## 💡 开发提示

### 添加新功能

1. 在 `lib/schema.ts` 中定义新表
2. 运行 `npx drizzle-kit generate` 生成迁移
3. 运行 `npx drizzle-kit push` 应用迁移
4. 在 `app/api/` 中创建 API Route
5. 编写前端页面调用 API

### 调试技巧

```typescript
// 在 API Route 中添加日志
console.log('Request data:', await request.json());

// 查看数据库查询
const result = await db.query.assets.findMany();
console.log('Query result:', result);
```

### 性能优化

- 为常用查询字段添加索引
- 使用分页避免一次性加载大量数据
- 缓存态势看板数据（5-10 分钟）

---

## 🆘 需要帮助？

- 查看 `docs/` 目录下的详细文档
- 检查浏览器控制台的错误信息
- 查看服务器终端的输出日志

---

**祝开发顺利！🎉**
