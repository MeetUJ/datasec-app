---
name: design-system
description: DataSec App 设计系统规范。当创建 UI 组件、编写样式或设计页面布局时使用。包含颜色系统、间距、圆角、字体规范和 shadcn/ui 组件清单。
---

# DataSec App 设计规范

本项目使用 Tailwind CSS + shadcn/ui，遵循暗色主题设计风格。

## 何时阅读详细规范

创建或修改 UI 组件时，请根据场景参考对应文档：

### 颜色和样式
- 查看 [颜色系统](#颜色系统) 了解可用的 HSL 变量
- 查看 [间距系统](#间距系统) 了解标准间距值
- 查看 [圆角规范](#圆角规范) 了解圆角等级
- 查看 [字体规范](#字体规范) 了解字号和字重

### 组件使用
- 查看 [可用组件](#可用组件) 了解已安装的 shadcn/ui 组件
- 完整组件 API 和示例：[components.md](./components.md)
- 常用代码片段：[examples.md](./examples.md)

---

## 🎨 颜色系统

### 暗色主题常用颜色

```tsx
// 背景层级
bg-slate-900    // 主背景（最深）
bg-slate-800    // 卡片背景
bg-slate-700    // 边框/分隔线

// 文字颜色
text-white      // 主要文字
text-slate-400  // 次要文字/描述
text-slate-500  // 弱化文字
text-blue-400   // 链接/强调色
text-green-400  // 成功状态
text-yellow-400 // 警告状态
text-red-400    // 错误状态
```

### HSL CSS 变量

```tsx
bg-primary text-primary-foreground      // 主色调
bg-secondary text-secondary-foreground  // 次要色
bg-destructive text-destructive-foreground  // 危险操作
bg-muted text-muted-foreground          // 弱化显示
bg-card text-card-foreground            // 卡片背景
```

---

## 📏 间距系统

### 标准间距

| 类名 | px | 使用场景 |
|------|----|---------|
| `p-4` | 16px | **标准内边距** |
| `p-6` | 24px | **Card 内边距** |
| `gap-4` | 16px | Grid/Flex 标准间距 |
| `gap-6` | 24px | 卡片网格间距 |
| `space-y-4` | 16px | 垂直元素间距 |

### 组件间距

```tsx
// Card
<CardContent className="p-6">  // 24px
<CardHeader className="space-y-1.5">  // 6px

// Button
className="px-4 py-2"  // 16px × 8px

// Input
className="px-3 py-2"  // 12px × 8px
```

---

## 🔲 圆角规范

| 类名 | px | 使用场景 |
|------|----|---------|
| `rounded-sm` | 4px | Button, Input |
| `rounded-md` | 6px | 中型组件 |
| `rounded-lg` | 8px | **Card**, Dialog |
| `rounded-full` | - | Avatar, Badge |

---

## 🌑 阴影系统

| 类名 | 使用场景 |
|------|---------|
| `shadow-sm` | **Card 默认** |
| `shadow` | Hover 效果 |
| `shadow-md` | Dropdown, Popover |
| `shadow-lg` | Modal, Dialog |

---

## 🔤 字体规范

### 字号

| 类名 | px | 使用场景 |
|------|----|---------|
| `text-xs` | 12px | 辅助文字 |
| `text-sm` | 14px | **正文、Button、Input** |
| `text-2xl` | 24px | **CardTitle** |
| `text-4xl` | 36px | 页面标题 |

### 字重

| 类名 | 值 | 使用场景 |
|------|-----|---------|
| `font-normal` | 400 | 正文 |
| `font-medium` | 500 | **Label、Button** |
| `font-semibold` | 600 | **CardTitle** |

---

## 🧩 可用组件

### 已安装组件

| 类型 | 组件 |
|------|------|
| **核心** | Button, Card, Input, Label |
| **布局** | Sidebar, Sheet |
| **交互** | Tooltip, Separator, Skeleton |

### 添加新组件

```bash
yes | npx shadcn@latest add component-name

# 常用组件
yes | npx shadcn@latest add dialog        # 对话框
yes | npx shadcn@latest add dropdown-menu # 下拉菜单
yes | npx shadcn@latest add table         # 表格
yes | npx shadcn@latest add tabs          # 标签页
yes | npx shadcn@latest add toast         # 通知
```

### 详细文档

完整的组件 API、变体、尺寸和示例请查看：
- 📖 [组件详细文档](./components.md)
- 💡 [代码示例集合](./examples.md)

---

## 🎯 设计原则

1. **一致性** - 使用统一的间距、圆角、颜色
2. **可访问性** - 足够的对比度、焦点状态、键盘导航
3. **响应式** - 移动优先、Tailwind 断点
4. **简洁性** - Tailwind 工具类、shadcn/ui 组件

---

## 🚫 常见错误

### ❌ 不要这样做

```tsx
className="bg-[#1a1a1a]"     // 自定义颜色
className="p-5 m-3 gap-7"    // 不一致间距
className="rounded-[7px]"    // 非标准圆角
<div className="button-style">Click</div>  // 不使用组件
```

### ✅ 应该这样做

```tsx
className="bg-slate-900"     // 设计系统颜色
className="p-4 m-4 gap-4"    // 标准间距
className="rounded-md"       // 标准圆角
<Button>Click</Button>       // 使用 shadcn/ui 组件
```

---

## 📚 参考资源

- 📖 [完整设计系统文档](../../DESIGN_SYSTEM.md)
- 📋 [快速参考](../../DESIGN_SYSTEM_QUICK_REF.md)
- 🎨 [Tailwind CSS 文档](https://tailwindcss.com/docs)
- 🧩 [shadcn/ui 文档](https://ui.shadcn.com)
