# DataSec App

基于 Next.js 和 TypeScript 构建的现代化 Web 应用。

## 🚀 技术栈

- **Next.js 16** - React 框架 (App Router)
- **TypeScript** - 类型安全
- **React 19** - UI 库
- **Turbopack** - 高速打包工具

## 📋 前置要求

- Node.js 18.0 或更高版本
- npm 或 yarn

## 🛠️ 安装

```bash
# 安装依赖
npm install
```

## 🏃 运行

```bash
# 开发模式 (http://localhost:3000)
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 代码检查
npm run lint
```

## 📁 项目结构

```
datasec-app/
├── app/
│   ├── layout.tsx      # 根布局组件
│   ├── page.tsx        # 首页组件
│   └── globals.css     # 全局样式
├── next.config.js      # Next.js 配置
├── tsconfig.json       # TypeScript 配置
├── package.json        # 项目依赖和脚本
└── .gitignore          # Git 忽略规则
```

## 📝 开发指南

### 添加新页面

在 `app` 目录下创建新的文件夹和 `page.tsx` 文件:

```typescript
// app/about/page.tsx
export default function About() {
  return <h1>About Page</h1>
}
```

### 添加 API 路由

在 `app/api` 目录下创建 API 端点:

```typescript
// app/api/hello/route.ts
export async function GET() {
  return Response.json({ message: 'Hello World' })
}
```

## 🔗 相关链接

- [Next.js 文档](https://nextjs.org/docs)
- [React 文档](https://react.dev)
- [TypeScript 文档](https://www.typescriptlang.org/docs)

## 📄 许可证

ISC
