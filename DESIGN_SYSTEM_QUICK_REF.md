# 设计系统快速参考

> 完整文档请查看: [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)

---

## 🎨 颜色系统

### 主要颜色类名

```tsx
bg-primary text-primary-foreground      // 主色
bg-secondary text-secondary-foreground  // 次要色
bg-destructive text-destructive-foreground  // 危险色
bg-muted text-muted-foreground          // 弱化色
bg-accent text-accent-foreground        // 强调色
bg-card text-card-foreground            // 卡片
bg-popover text-popover-foreground      // 弹出层
```

### 暗色主题示例

```tsx
// Dashboard 风格
className="bg-slate-900 border-slate-700 text-white"
className="bg-slate-800 border-slate-700"
```

---

## 📏 间距速查

| 类名 | 像素值 | 常用场景 |
|------|--------|---------|
| `p-4` | 16px | 标准内边距 |
| `p-6` | 24px | Card 内边距 |
| `gap-4` | 16px | Grid/Flex 间距 |
| `gap-6` | 24px | 卡片间距 |
| `space-y-4` | 16px | 垂直间距 |

---

## 🔲 圆角规范

```tsx
rounded-sm   // 4px - 按钮、输入框
rounded-md   // 6px - 中型组件
rounded-lg   // 8px - 卡片、对话框
rounded-full // 圆形 - 头像
```

---

## 🌑 阴影等级

```tsx
shadow-sm    // Card 默认
shadow       // 悬浮效果
shadow-md    // 下拉菜单
shadow-lg    // 模态框
```

---

## 🔤 字体规范

### 字号

```tsx
text-xs    // 12px - 辅助文字
text-sm    // 14px - 正文、按钮
text-base  // 16px - 默认
text-lg    // 18px - 小标题
text-xl    // 20px - 中标题
text-2xl   // 24px - CardTitle
text-3xl   // 30px - 大标题
```

### 字重

```tsx
font-normal     // 400 - 正文
font-medium     // 500 - Label、按钮
font-semibold   // 600 - 标题
font-bold       // 700 - 主标题
```

---

## 🧩 可用组件

### 核心组件

| 组件 | 导入路径 | 说明 |
|------|---------|------|
| Button | `@/components/ui/button` | 按钮（6种变体） |
| Card | `@/components/ui/card` | 卡片容器 |
| Input | `@/components/ui/input` | 输入框 |
| Label | `@/components/ui/label` | 表单标签 |

### 新增组件 ⭐

| 组件 | 导入路径 | 说明 |
|------|---------|------|
| Sidebar | `@/components/ui/sidebar` | 侧边栏系统 |
| Sheet | `@/components/ui/sheet` | 抽屉组件 |
| Tooltip | `@/components/ui/tooltip` | 工具提示 |
| Separator | `@/components/ui/separator` | 分隔线 |
| Skeleton | `@/components/ui/skeleton` | 加载骨架屏 |

---

## 💡 常用代码片段

### Button 变体

```tsx
<Button variant="default">默认</Button>
<Button variant="secondary">次要</Button>
<Button variant="destructive">危险</Button>
<Button variant="outline">轮廓</Button>
<Button variant="ghost">幽灵</Button>
<Button variant="link">链接</Button>
```

### Card 结构

```tsx
<Card>
  <CardHeader>
    <CardTitle>标题</CardTitle>
    <CardDescription>描述</CardDescription>
  </CardHeader>
  <CardContent>内容</CardContent>
  <CardFooter>底部</CardFooter>
</Card>
```

### Sidebar 基础

```tsx
<SidebarProvider>
  <Sidebar>
    <SidebarHeader>Logo</SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>菜单</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>项</SidebarMenuButton>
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

---

## 🚀 页面路由

| 路由 | 文件 | 说明 |
|------|------|------|
| `/` | `app/page.tsx` | 首页 |
| `/demo1` | `app/demo1/page.tsx` | 组件展示 |
| `/demo2` | `app/demo2/page.tsx` | API Routes |
| `/dashboard` | `app/dashboard/page.tsx` | Sidebar 示例 |
| `/login` | `app/login/page.tsx` | 登录页面 |
| `/signup` | `app/signup/page.tsx` | 注册页面 |

---

## 📚 更多信息

- 📖 [完整设计系统文档](./DESIGN_SYSTEM.md)
- 🎨 [Tailwind CSS 文档](https://tailwindcss.com/docs)
- 🧩 [shadcn/ui 文档](https://ui.shadcn.com)
- ♿ [Radix UI 文档](https://www.radix-ui.com)
