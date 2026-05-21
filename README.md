# DataSec App - Next.js + Tailwind CSS + shadcn/ui

一个基于 Next.js 16、TypeScript、Tailwind CSS 和 shadcn/ui 构建的现代化 Web 应用。

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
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
├── app/                      # Next.js App Router
│   ├── demo1/               # Demo 1: 组件展示页面
│   │   └── page.tsx         # Demo 1 主页面
│   ├── globals.css          # 全局样式（Tailwind CSS）
│   ├── layout.tsx           # 根布局
│   └── page.tsx             # 首页
├── components/              # React 组件
│   └── ui/                  # shadcn/ui 组件
│       ├── button.tsx       # 按钮组件
│       ├── card.tsx         # 卡片组件
│       ├── input.tsx        # 输入框组件
│       └── label.tsx        # 标签组件
├── docs/                    # 文档
│   ├── demo1-guide.md       # Demo 1 详细说明文档
│   ├── demo2-guide.md       # Demo 2 API Routes 指南
│   └── database-setup.md    # 数据库配置指南
├── lib/                     # 工具函数
│   ├── utils.ts             # cn() 类名合并函数
│   ├── db.ts                # 数据库连接配置
│   └── schema.ts            # 数据库 Schema 定义
├── public/                  # 静态资源
├── components.json          # shadcn/ui 配置
├── tailwind.config.ts       # Tailwind CSS 配置
├── postcss.config.mjs       # PostCSS 配置
├── tsconfig.json            # TypeScript 配置
└── package.json             # 项目依赖
```

## 🎨 技术栈

### 核心框架
- **Next.js**: 16.2.6 (Turbopack)
- **React**: 19.2.6
- **TypeScript**: 6.0.3

### 样式系统
- **Tailwind CSS**: 3.4.0 - 实用优先的 CSS 框架
- **shadcn/ui**: 最新 - 基于 Radix UI 的可访问性组件库

### 数据库
- **Neon PostgreSQL**: Serverless PostgreSQL 数据库
- **Drizzle ORM**: TypeScript 优先的 ORM
- **@neondatabase/serverless**: Neon 官方驱动

### 工具库
- **class-variance-authority**: 组件变体管理
- **clsx** & **tailwind-merge**: 类名合并
- **lucide-react**: 图标库
- **@radix-ui/react-slot**: 可组合组件原语
- **@radix-ui/react-label**: 无障碍标签组件

## 📦 可用脚本

| 命令 | 描述 |
|------|------|
| `npm run dev` | 启动开发服务器（Turbopack） |
| `npm run build` | 构建生产版本 |
| `npm start` | 启动生产服务器 |
| `npm run lint` | 运行 ESLint 检查 |
| `npx drizzle-kit generate` | 生成数据库迁移文件 |
| `npx drizzle-kit push` | 推送 schema 到数据库 |
| `npx drizzle-kit migrate` | 执行数据库迁移 |

## 🎯 功能特性

### ✅ 已实现
1. **完整的 Tailwind CSS 配置**
   - 自定义主题颜色
   - CSS 变量支持
   - 暗色模式支持

2. **shadcn/ui 组件集成**
   - Button（多种变体和尺寸）
   - Card（可组合结构）
   - Input（增强输入框）
   - Label（语义化标签）

3. **Demo 页面**
   - `/demo1` - Tailwind CSS vs shadcn/ui 对比展示
   - `/demo2` - Next.js API Routes + 数据库完整示例
   - 详细注释说明
   - 实际使用示例

4. **数据库集成**
   - Neon PostgreSQL（Serverless）
   - Drizzle ORM（类型安全）
   - 数据库迁移工具
   - 连接测试和验证

5. **开发体验优化**
   - TypeScript 类型安全
   - Turbopack 快速编译
   - 热模块替换（HMR）

## 📖 文档

- **[Demo 1 指南](docs/demo1-guide.md)** - Tailwind CSS vs shadcn/ui 详细使用说明
- **[Demo 2 指南](docs/demo2-guide.md)** - Next.js API Routes 完整教程
- **[数据库配置](docs/database-setup.md)** - Neon PostgreSQL + Drizzle ORM 配置指南
- **[API 测试](docs/api-testing.md)** - API 端点快速测试指南

## 🌐 路由

| 路径 | 描述 |
|------|------|
| `/` | 首页 - 组件快速预览 |
| `/demo1` | Demo 1 - Tailwind CSS 与 shadcn/ui 完整对比 |
| `/demo2` | Demo 2 - Next.js API Routes 完整示例 |

## 🎨 添加更多 shadcn/ui 组件

```bash
# 添加单个组件
npx shadcn@latest add [component-name]

# 常用组件示例
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add tabs
npx shadcn@latest add table
npx shadcn@latest add toast
npx shadcn@latest add select
npx shadcn@latest add checkbox
npx shadcn@latest add switch
```

查看所有可用组件：https://ui.shadcn.com/docs/components

## 🔧 配置说明

### Tailwind CSS 配置
编辑 `tailwind.config.ts` 来自定义主题：

```typescript
theme: {
  extend: {
    colors: {
      // 自定义颜色
      'custom-blue': '#123456',
    },
    spacing: {
      // 自定义间距
      '128': '32rem',
    },
  },
}
```

### 全局样式
编辑 `app/globals.css` 修改 CSS 变量：

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* ... 更多变量 */
}
```

## 💡 最佳实践

### 1. 组件选择
- **简单样式** → 使用 Tailwind CSS 实用类
- **复杂交互** → 使用 shadcn/ui 组件
- **混合使用** → shadcn/ui 组件 + Tailwind CSS 布局类

### 2. 代码组织
- 将复用组件放在 `components/` 目录
- shadcn/ui 组件统一放在 `components/ui/`
- 页面组件放在 `app/` 目录下的对应路由

### 3. 样式管理
- 优先使用 Tailwind CSS 类
- 复杂样式提取为组件
- 使用 `cn()` 函数合并条件类

## 🐛 常见问题

### Q: 如何切换暗色模式？
A: 在根元素添加 `dark` 类即可：
```tsx
<html className="dark">
```

### Q: 如何自定义组件样式？
A: 使用 `className` prop：
```tsx
<Button className="bg-custom-color hover:bg-custom-hover">
  Custom Button
</Button>
```

### Q: Tailwind CSS 类不生效？
A: 确保类名在 `tailwind.config.ts` 的 `content` 路径中被扫描到。

## 📚 学习资源

- [Next.js 官方文档](https://nextjs.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [shadcn/ui 文档](https://ui.shadcn.com)
- [Radix UI 文档](https://www.radix-ui.com)
- [TypeScript 文档](https://www.typescriptlang.org/docs)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

ISC

---

**最后更新**: 2026-05-20  
**版本**: 1.0.0
