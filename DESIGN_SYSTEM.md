# 设计系统文档 (Design System)

> **项目**: DataSec App  
> **技术栈**: Next.js + TypeScript + Tailwind CSS + shadcn/ui  
> **最后更新**: 2026-05-21  
> **版本**: 2.0.0 (已添加 Sidebar 等新组件)

---

## 📋 目录

1. [颜色系统](#颜色系统)
2. [间距系统](#间距系统)
3. [圆角规范](#圆角规范)
4. [阴影系统](#阴影系统)
5. [字体规范](#字体规范)
6. [可用组件列表](#可用组件列表)
7. [设计原则](#设计原则)

---

## 🎨 颜色系统

### CSS 变量（HSL 格式）

本项目使用 HSL（色相、饱和度、亮度）格式定义颜色，支持亮色和暗色主题切换。

#### 基础颜色变量

| 变量名 | 亮色模式 | 暗色模式 | 用途 |
|--------|---------|---------|------|
| `--background` | `0 0% 100%` | `222.2 84% 4.9%` | 页面背景色 |
| `--foreground` | `222.2 84% 4.9%` | `210 40% 98%` | 主要文字颜色 |

#### 主题颜色

| 颜色 | 变量 | 亮色模式 | 暗色模式 | 说明 |
|------|------|---------|---------|------|
| **Primary** | `--primary` | `222.2 47.4% 11.2%` | `210 40% 98%` | 主色调（深蓝/浅灰） |
| | `--primary-foreground` | `210 40% 98%` | `222.2 47.4% 11.2%` | 主色前景色 |
| **Secondary** | `--secondary` | `210 40% 96.1%` | `217.2 32.6% 17.5%` | 次要色调 |
| | `--secondary-foreground` | `222.2 47.4% 11.2%` | `210 40% 98%` | 次要色前景色 |
| **Accent** | `--accent` | `210 40% 96.1%` | `217.2 32.6% 17.5%` | 强调色 |
| | `--accent-foreground` | `222.2 47.4% 11.2%` | `210 40% 98%` | 强调色前景色 |
| **Destructive** | `--destructive` | `0 84.2% 60.2%` | `0 62.8% 30.6%` | 危险操作（红色） |
| | `--destructive-foreground` | `210 40% 98%` | `210 40% 98%` | 危险色前景色 |
| **Muted** | `--muted` | `210 40% 96.1%` | `217.2 32.6% 17.5%` | 弱化背景 |
| | `--muted-foreground` | `215.4 16.3% 46.9%` | `215 20.2% 65.1%` | 弱化文字 |

#### UI 元素颜色

| 元素 | 变量 | 亮色模式 | 暗色模式 | 用途 |
|------|------|---------|---------|------|
| **Border** | `--border` | `214.3 31.8% 91.4%` | `217.2 32.6% 17.5%` | 边框颜色 |
| **Input** | `--input` | `214.3 31.8% 91.4%` | `217.2 32.6% 17.5%` | 输入框边框 |
| **Ring** | `--ring` | `222.2 84% 4.9%` | `212.7 26.8% 83.9%` | 焦点环颜色 |

#### 组件颜色

| 组件 | 变量 | 亮色模式 | 暗色模式 |
|------|------|---------|---------|
| **Card** | `--card` | `0 0% 100%` | `222.2 84% 4.9%` |
| | `--card-foreground` | `222.2 84% 4.9%` | `210 40% 98%` |
| **Popover** | `--popover` | `0 0% 100%` | `222.2 84% 4.9%` |
| | `--popover-foreground` | `222.2 84% 4.9%` | `210 40% 98%` |

### Tailwind CSS 类名映射

```typescript
// 在 tailwind.config.ts 中配置
colors: {
  border: "hsl(var(--border))",
  input: "hsl(var(--input))",
  ring: "hsl(var(--ring))",
  background: "hsl(var(--background))",
  foreground: "hsl(var(--foreground))",
  primary: {
    DEFAULT: "hsl(var(--primary))",
    foreground: "hsl(var(--primary-foreground))",
  },
  secondary: {
    DEFAULT: "hsl(var(--secondary))",
    foreground: "hsl(var(--secondary-foreground))",
  },
  destructive: {
    DEFAULT: "hsl(var(--destructive))",
    foreground: "hsl(var(--destructive-foreground))",
  },
  muted: {
    DEFAULT: "hsl(var(--muted))",
    foreground: "hsl(var(--muted-foreground))",
  },
  accent: {
    DEFAULT: "hsl(var(--accent))",
    foreground: "hsl(var(--accent-foreground))",
  },
  popover: {
    DEFAULT: "hsl(var(--popover))",
    foreground: "hsl(var(--popover-foreground))",
  },
  card: {
    DEFAULT: "hsl(var(--card))",
    foreground: "hsl(var(--card-foreground))",
  },
}
```

### 使用示例

```tsx
// 使用 Tailwind 类名
<div className="bg-primary text-primary-foreground">
  Primary Button
</div>

<div className="bg-secondary text-secondary-foreground">
  Secondary Button
</div>

<div className="text-muted-foreground">
  Muted Text
</div>
```

---

## 📏 间距系统

### Tailwind 默认间距

本项目使用 Tailwind CSS 默认的间距系统（基于 rem）：

| 类名 | 值 | 像素值 |
|------|-----|--------|
| `p-0` / `m-0` | `0` | 0px |
| `p-1` / `m-1` | `0.25rem` | 4px |
| `p-2` / `m-2` | `0.5rem` | 8px |
| `p-3` / `m-3` | `0.75rem` | 12px |
| `p-4` / `m-4` | `1rem` | 16px |
| `p-5` / `m-5` | `1.25rem` | 20px |
| `p-6` / `m-6` | `1.5rem` | 24px |
| `p-8` / `m-8` | `2rem` | 32px |
| `p-10` / `m-10` | `2.5rem` | 40px |
| `p-12` / `m-12` | `3rem` | 48px |

### 组件内间距规范

#### Card 组件
- **CardHeader/CardContent/CardFooter**: `p-6` (24px)
- **内部元素间距**: `space-y-1.5` (6px)

#### Button 组件
- **Default**: `px-4 py-2` (16px × 8px)
- **Small**: `px-3` (12px)
- **Large**: `px-8` (32px)

#### Input 组件
- **内边距**: `px-3 py-2` (12px × 8px)

### 布局间距建议

```tsx
// 卡片间距
<div className="grid gap-6">...</div>

// 元素间距
<div className="space-y-4">...</div>

// Flex 间距
<div className="flex gap-3">...</div>

// 页面内边距
<main className="p-8">...</main>
```

---

## 🔲 圆角规范

### CSS 变量

```css
:root {
  --radius: 0.5rem; /* 8px - 基础圆角 */
}
```

### Tailwind 配置

```typescript
borderRadius: {
  lg: "var(--radius)",      // 8px - 大圆角
  md: "calc(var(--radius) - 2px)",  // 6px - 中等圆角
  sm: "calc(var(--radius) - 4px)",  // 4px - 小圆角
}
```

### 圆角规格表

| 类名 | 值 | 像素值 | 使用场景 |
|------|-----|--------|---------|
| `rounded-sm` | `calc(0.5rem - 4px)` | 4px | 按钮、输入框 |
| `rounded-md` | `calc(0.5rem - 2px)` | 6px | 中型组件 |
| `rounded-lg` | `var(--radius)` | 8px | 卡片、对话框 |
| `rounded-full` | `9999px` | - | 头像、徽章 |

### 组件圆角应用

```tsx
// Button - rounded-md (6px)
<Button>Default Button</Button>

// Card - rounded-lg (8px)
<Card>Card Content</Card>

// Input - rounded-md (6px)
<Input placeholder="Enter text" />
```

---

## 🌑 阴影系统

### 可用阴影类

| 类名 | 说明 | 使用场景 |
|------|------|---------|
| `shadow-sm` | 小阴影 | Card 组件默认 |
| `shadow` | 中等阴影 | 悬浮效果 |
| `shadow-md` | 中大阴影 | 下拉菜单 |
| `shadow-lg` | 大阴影 | 模态框 |
| `shadow-xl` | 超大阴影 | 通知提示 |
| `shadow-none` | 无阴影 | 扁平设计 |

### 组件阴影应用

```tsx
// Card 默认使用 shadow-sm
<Card className="shadow-sm">...</Card>

// 悬浮时增加阴影
<Card className="hover:shadow-md transition-shadow">...</Card>
```

---

## 🔤 字体规范

### 字体族

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 
             Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
```

**特点**:
- ✅ 系统字体优先（性能最优）
- ✅ 跨平台一致性
- ✅ 无需加载外部字体文件

### 字体大小

| 类名 | 值 | 像素值 | 使用场景 |
|------|-----|--------|---------|
| `text-xs` | `0.75rem` | 12px | 辅助文字、标签 |
| `text-sm` | `0.875rem` | 14px | 正文、按钮文字 |
| `text-base` | `1rem` | 16px | 默认正文 |
| `text-lg` | `1.125rem` | 18px | 小标题 |
| `text-xl` | `1.25rem` | 20px | 中等标题 |
| `text-2xl` | `1.5rem` | 24px | CardTitle |
| `text-3xl` | `1.875rem` | 30px | 大标题 |
| `text-4xl` | `2.25rem` | 36px | 页面标题 |
| `text-5xl` | `3rem` | 48px | 英雄区标题 |

### 字重

| 类名 | 值 | 使用场景 |
|------|-----|---------|
| `font-normal` | 400 | 正文 |
| `font-medium` | 500 | Label、按钮 |
| `font-semibold` | 600 | CardTitle、强调文字 |
| `font-bold` | 700 | 主标题 |

### 行高

| 类名 | 值 | 使用场景 |
|------|-----|---------|
| `leading-none` | 1 | CardTitle |
| `leading-tight` | 1.25 | 紧凑文本 |
| `leading-normal` | 1.5 | 正文默认 |
| `leading-relaxed` | 1.625 | 长段落 |

### 字间距

| 类名 | 值 | 使用场景 |
|------|-----|---------|
| `tracking-tight` | `-0.025em` | CardTitle |
| `tracking-normal` | `0` | 默认 |
| `tracking-wide` | `0.025em` | 大写文字 |

### 组件字体规范

#### Button
```tsx
"text-sm font-medium"  // 14px, 500
```

#### Label
```tsx
"text-sm font-medium leading-none"  // 14px, 500, 行高1
```

#### CardTitle
```tsx
"text-2xl font-semibold leading-none tracking-tight"
// 24px, 600, 行高1, 紧凑字间距
```

#### CardDescription
```tsx
"text-sm text-muted-foreground"  // 14px, 弱化颜色
```

#### Input
```tsx
"text-sm"  // 14px
```

---

## 🧩 可用组件列表

### 已安装组件

#### 1. Button (按钮)

**文件**: `components/ui/button.tsx`

**变体 (Variant)**:
- `default` - 主按钮（深色背景）
- `secondary` - 次要按钮（浅色背景）
- `destructive` - 危险按钮（红色）
- `outline` - 轮廓按钮（边框）
- `ghost` - 幽灵按钮（无边框）
- `link` - 链接样式

**尺寸 (Size)**:
- `sm` - 小 (h-9)
- `default` - 默认 (h-10)
- `lg` - 大 (h-11)
- `icon` - 图标按钮 (h-10 w-10)

**使用示例**:
```tsx
<Button variant="default" size="lg">
  Click Me
</Button>

<Button variant="outline" size="sm">
  Outline
</Button>

<Button variant="ghost" size="icon">
  🔔
</Button>
```

**特性**:
- ✅ 支持 `asChild` prop（可组合性）
- ✅ 自动处理禁用状态
- ✅ 焦点环辅助功能
- ✅ 平滑过渡动画

---

#### 2. Card (卡片)

**文件**: `components/ui/card.tsx`

**子组件**:
- `Card` - 卡片容器
- `CardHeader` - 卡片头部
- `CardTitle` - 卡片标题
- `CardDescription` - 卡片描述
- `CardContent` - 卡片内容
- `CardFooter` - 卡片底部

**使用示例**:
```tsx
<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

**样式规范**:
- 圆角: `rounded-lg` (8px)
- 边框: `border`
- 背景: `bg-card`
- 阴影: `shadow-sm`
- 内边距: `p-6` (24px)

---

#### 3. Input (输入框)

**文件**: `components/ui/input.tsx`

**特性**:
- ✅ 全宽设计 (`w-full`)
- ✅ 高度: `h-10` (40px)
- ✅ 圆角: `rounded-md` (6px)
- ✅ 焦点环辅助功能
- ✅ 禁用状态支持
- ✅ 文件上传样式优化

**使用示例**:
```tsx
<Input 
  type="email" 
  placeholder="Enter email"
  className="bg-slate-900 border-slate-700"
/>
```

**状态样式**:
- 默认: 边框 + 背景
- Focus: 2px 焦点环
- Disabled: 不允许光标 + 50% 透明度
- Placeholder: 弱化文字颜色

---

#### 4. Label (标签)

**文件**: `components/ui/label.tsx`

**特性**:
- ✅ 基于 Radix UI Label
- ✅ 字体: `text-sm font-medium`
- ✅ 行高: `leading-none`
- ✅ 关联禁用状态

**使用示例**:
```tsx
<Label htmlFor="email">Email Address</Label>
<Input id="email" type="email" />
```

**无障碍**:
- 自动关联表单控件
- 支持键盘导航
- 屏幕阅读器友好

---

#### 5. Sidebar (侧边栏) ⭐ 新增

**文件**: `components/ui/sidebar.tsx`

**子组件**:
- `Sidebar` - 侧边栏容器
- `SidebarProvider` - 提供者（必需）
- `SidebarHeader` - 头部区域
- `SidebarContent` - 内容区域
- `SidebarFooter` - 底部区域
- `SidebarGroup` - 分组容器
- `SidebarGroupLabel` - 分组标签
- `SidebarGroupContent` - 分组内容
- `SidebarMenu` - 菜单容器
- `SidebarMenuItem` - 菜单项
- `SidebarMenuButton` - 菜单按钮
- `SidebarTrigger` - 触发按钮（展开/收起）

**使用示例**:
```tsx
import { SidebarProvider, Sidebar, SidebarTrigger } from "@/components/ui/sidebar"

<SidebarProvider>
  <Sidebar>
    <SidebarHeader>Logo</SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>菜单</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>菜单项</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter>Footer</SidebarFooter>
  </Sidebar>
  <SidebarTrigger />
</SidebarProvider>
```

**特性**:
- ✅ 可折叠侧边栏
- ✅ 移动端响应式（使用 Sheet 组件）
- ✅ Cookie 持久化状态
- ✅ 键盘快捷键支持（Ctrl+B）
- ✅ 多种变体和尺寸

---

#### 6. Sheet (抽屉) ⭐ 新增

**文件**: `components/ui/sheet.tsx`

**用途**: 用于移动端侧边栏、对话框等场景

**使用示例**:
```tsx
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

<Sheet>
  <SheetTrigger>打开</SheetTrigger>
  <SheetContent>
    <p>抽屉内容</p>
  </SheetContent>
</Sheet>
```

---

#### 7. Tooltip (工具提示) ⭐ 新增

**文件**: `components/ui/tooltip.tsx`

**使用示例**:
```tsx
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger>悬停我</TooltipTrigger>
    <TooltipContent>
      <p>提示信息</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>
```

---

#### 8. Separator (分隔线) ⭐ 新增

**文件**: `components/ui/separator.tsx`

**使用示例**:
```tsx
import { Separator } from "@/components/ui/separator"

<div>
  <p>内容 1</p>
  <Separator />
  <p>内容 2</p>
</div>
```

---

#### 9. Skeleton (加载骨架屏) ⭐ 新增

**文件**: `components/ui/skeleton.tsx`

**使用示例**:
```tsx
import { Skeleton } from "@/components/ui/skeleton"

<Skeleton className="h-4 w-[250px]" />
```

---

### 组件设计模式

#### 1. 组合式 API
所有组件都支持 `className` prop，允许自定义样式：

```tsx
<Button className="custom-class">
  Custom Button
</Button>
```

#### 2. Forward Ref
所有组件都使用 `React.forwardRef`，支持 ref 转发：

```tsx
const inputRef = useRef<HTMLInputElement>(null);
<Input ref={inputRef} />
```

#### 3. 类型安全
所有组件都有完整的 TypeScript 类型定义：

```tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | ...
  size?: "sm" | "default" | ...
  asChild?: boolean
}
```

#### 4. 类名合并
使用 `cn()` 工具函数智能合并类名：

```tsx
import { cn } from "@/lib/utils"

className={cn("base-class", customClass)}
```

---

## 🎯 设计原则

### 1. 可访问性优先 (Accessibility First)

- ✅ 所有交互元素都有焦点状态
- ✅ 足够的颜色对比度
- ✅ 键盘导航支持
- ✅ 屏幕阅读器兼容

### 2. 一致性 (Consistency)

- ✅ 统一的圆角规范
- ✅ 一致的间距系统
- ✅ 标准化的颜色语义
- ✅ 可复用的组件 API

### 3. 灵活性 (Flexibility)

- ✅ 支持主题切换（亮色/暗色）
- ✅ 组件可通过 className 定制
- ✅ 变体和尺寸组合
- ✅ 组合式设计模式

### 4. 简洁性 (Simplicity)

- ✅ 系统字体（无需加载）
- ✅ 最小化依赖
- ✅ 直观的 API
- ✅ 清晰的视觉层次

### 5. 响应式 (Responsive)

- ✅ 移动优先设计
- ✅ 灵活的布局系统
- ✅ 自适应组件尺寸
- ✅ 断点友好

---

## 🛠️ 开发指南

### 添加新组件

1. **创建组件文件**
```bash
components/ui/new-component.tsx
```

2. **遵循命名规范**
- 使用 PascalCase
- 导出组件和类型
- 添加 displayName

3. **使用 cva 定义变体**
```tsx
import { cva } from "class-variance-authority"

const variants = cva("base-class", {
  variants: {
    variant: { ... },
    size: { ... }
  }
})
```

4. **添加 TypeScript 类型**
```tsx
interface Props extends React.HTMLAttributes<HTMLElement> {
  variant?: VariantType
}
```

### 自定义样式

```tsx
// 覆盖默认样式
<Button className="bg-custom hover:bg-custom-hover">
  Custom
</Button>

// 扩展变体
buttonVariants({ variant: "custom", size: "lg" })
```

### 主题定制

修改 `app/globals.css` 中的 CSS 变量：

```css
:root {
  --primary: 200 50% 50%;  /* 自定义主色 */
  --radius: 1rem;          /* 自定义圆角 */
}
```

---

## 📚 参考资源

- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [shadcn/ui 文档](https://ui.shadcn.com)
- [Radix UI 文档](https://www.radix-ui.com)
- [CVA 文档](https://cva.style/docs)

---

**维护者**: DataSec App Team  
**版本**: 2.0.0  
**最后更新**: 2026-05-21

---

## 🆕 更新日志

### v2.0.0 (2026-05-21)
- ✅ 新增 Sidebar 组件系统
- ✅ 新增 Sheet 抽屉组件
- ✅ 新增 Tooltip 工具提示
- ✅ 新增 Separator 分隔线
- ✅ 新增 Skeleton 加载骨架屏
- ✅ 新增 use-mobile Hook
- ✅ 创建 Dashboard 示例页面
- ✅ 创建 Login/Signup 页面

### v1.0.0 (2026-05-21)
- ✅ 初始设计系统文档
- ✅ 基础颜色系统
- ✅ 间距和圆角规范
- ✅ 字体规范
- ✅ Button、Card、Input、Label 组件文档
