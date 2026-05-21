# Demo 1: Tailwind CSS 与 shadcn/ui 组件展示

## 📋 概述

本 Demo 展示了如何在 Next.js 项目中同时使用 **Tailwind CSS** 和 **shadcn/ui**，并通过实际示例对比两者的特点和使用场景。

## 🎯 学习目标

1. 了解 Tailwind CSS 原生组件的构建方式
2. 掌握 shadcn/ui 预构建组件的使用方法
3. 理解两者的优势和适用场景
4. 学会在实际项目中结合使用两者

## 🚀 访问方式

启动开发服务器后，访问以下路由：

```
http://localhost:3000/demo1
```

## 📦 技术栈

- **Next.js**: 16.2.6 (Turbopack)
- **React**: 19.2.6
- **TypeScript**: 6.0.3
- **Tailwind CSS**: 3.4.0
- **shadcn/ui**: 最新版本

## 🎨 组件分类说明

### 1️⃣ Tailwind CSS 原生组件示例

#### 按钮样式
使用纯 Tailwind CSS 类创建的按钮，展示了不同颜色和状态：

```tsx
// 主要按钮
<button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
  Primary
</button>

// 轮廓按钮
<button className="px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition-colors">
  Outline
</button>
```

**特点：**
- ✅ 完全自定义样式
- ✅ 无需导入组件
- ✅ 直接使用实用类
- ⚠️ 需要手动添加所有状态（hover、focus等）

#### 卡片组件
使用 Tailwind CSS 构建的卡片布局：

```tsx
<div className="bg-white rounded-lg shadow-lg overflow-hidden">
  <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-32"></div>
  <div className="p-4">
    <h4 className="font-bold text-gray-800 mb-2">Title</h4>
    <p className="text-gray-600 text-sm">Description</p>
  </div>
</div>
```

#### 表单元素
原生 HTML 元素配合 Tailwind CSS 样式：

```tsx
<input 
  type="text" 
  placeholder="输入框"
  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
```

#### 徽章（Badge）
使用 Tailwind CSS 创建的标签徽章：

```tsx
<span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
  Blue
</span>
```

---

### 2️⃣ shadcn/ui 组件示例

#### Button 组件
导入并使用 shadcn/ui 的 Button 组件：

```tsx
import { Button } from "@/components/ui/button"

// 默认按钮
<Button>Default</Button>

// 不同变体
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

// 不同尺寸
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon">🔔</Button>
```

**特点：**
- ✅ 内置可访问性支持
- ✅ 多种预设变体
- ✅ 键盘导航支持
- ✅ 一致的设计语言

#### Card 组件
可组合的卡片结构：

```tsx
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>标题</CardTitle>
    <CardDescription>描述</CardDescription>
  </CardHeader>
  <CardContent>
    <p>内容区域</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

#### Input 组件
增强的输入框组件：

```tsx
import { Input } from "@/components/ui/input"

<Input 
  type="email" 
  placeholder="name@example.com"
  className="bg-slate-900 border-slate-700 text-white"
/>
```

#### Label 组件
语义化标签组件：

```tsx
import { Label } from "@/components/ui/label"

<Label htmlFor="email">Email</Label>
```

---

## 🔍 核心对比

| 特性 | Tailwind CSS | shadcn/ui |
|------|-------------|-----------|
| **学习曲线** | 低（只需记类名） | 中（需了解组件 API） |
| **灵活性** | 极高 | 高（可通过 props 定制） |
| **可访问性** | 需手动实现 | 内置支持（基于 Radix UI） |
| **开发速度** | 中等 | 快（预构建组件） |
| **包体积** | 小（仅使用的类） | 较大（包含完整组件） |
| **一致性** | 需自行维护 | 自动保证 |
| **键盘导航** | 需手动实现 | 内置支持 |
| **主题切换** | 需手动配置 | 内置支持 |

---

## 💡 最佳实践建议

### 何时使用 Tailwind CSS？
1. **简单布局和样式** - 快速调整间距、颜色、字体等
2. **高度定制化设计** - 需要完全控制每个细节
3. **一次性组件** - 不会复用的独特设计
4. **响应式设计** - 利用 `md:`, `lg:` 等断点前缀

### 何时使用 shadcn/ui？
1. **复杂交互组件** - 对话框、下拉菜单、标签页等
2. **表单元素** - 需要验证和错误处理
3. **需要可访问性** - 符合 WCAG 标准的应用
4. **团队协作** - 保持组件一致性
5. **快速原型** - 减少重复代码

### 结合使用示例
```tsx
// 使用 shadcn/ui 组件 + Tailwind CSS 布局
<Card className="max-w-md mx-auto mt-8">  {/* Tailwind: 布局和间距 */}
  <CardHeader>
    <CardTitle>标题</CardTitle>  {/* shadcn/ui: 结构化组件 */}
  </CardHeader>
  <CardContent>
    <Button className="w-full bg-custom-color">  {/* 混合使用 */}
      提交
    </Button>
  </CardContent>
</Card>
```

---

## 🛠️ 项目结构

```
app/
├── demo1/
│   └── page.tsx          # Demo 1 页面组件
├── globals.css           # 全局样式（包含 Tailwind 指令）
├── layout.tsx            # 根布局
└── page.tsx              # 首页

components/
└── ui/
    ├── button.tsx        # shadcn/ui Button 组件
    ├── card.tsx          # shadcn/ui Card 组件
    ├── input.tsx         # shadcn/ui Input 组件
    └── label.tsx         # shadcn/ui Label 组件

lib/
└── utils.ts              # 工具函数（cn 类名合并）

tailwind.config.ts        # Tailwind CSS 配置
postcss.config.mjs        # PostCSS 配置
components.json           # shadcn/ui 配置
```

---

## 📝 关键代码位置

### 1. Tailwind CSS 配置
文件：`tailwind.config.ts`
- 定义了 CSS 变量映射
- 配置了暗色模式
- 设置了内容扫描路径

### 2. 全局样式
文件：`app/globals.css`
- 导入 Tailwind 基础样式
- 定义 CSS 变量（亮色/暗色主题）
- 设置默认样式

### 3. shadcn/ui 组件
目录：`components/ui/`
- 所有 UI 组件集中管理
- 每个组件独立可复用
- 支持 TypeScript 类型

### 4. 工具函数
文件：`lib/utils.ts`
- `cn()` 函数用于合并类名
- 智能处理条件类和覆盖

---

## 🎓 学习资源

### Tailwind CSS
- 官方文档：https://tailwindcss.com/docs
- 实用类参考：https://tailwindcss.com/docs/utility-first
- 自定义主题：https://tailwindcss.com/docs/theme

### shadcn/ui
- 官方文档：https://ui.shadcn.com
- 组件库：https://ui.shadcn.com/docs/components
- 安装指南：https://ui.shadcn.com/docs/installation

### Next.js
- 官方文档：https://nextjs.org/docs
- 路由系统：https://nextjs.org/docs/app/building-your-application/routing

---

## 🔧 添加更多 shadcn/ui 组件

如需添加其他组件，运行：

```bash
npx shadcn@latest add [component-name]
```

例如：
```bash
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add tabs
npx shadcn@latest add table
npx shadcn@latest add toast
```

---

## ✨ 总结

本 Demo 展示了：
1. ✅ Tailwind CSS 的原生使用方式
2. ✅ shadcn/ui 组件的导入和使用
3. ✅ 两者的优缺点对比
4. ✅ 实际项目中的最佳实践

通过本 Demo，您可以：
- 快速验证 Tailwind CSS 和 shadcn/ui 的效果
- 理解何时选择哪种方案
- 掌握在项目中结合使用两者的技巧

---

**最后更新**: 2026-05-20  
**版本**: 1.0.0
