# shadcn/ui 组件详细文档

## Button 组件

### 变体 (Variant)

```tsx
<Button variant="default">     // 主按钮（深色背景）
<Button variant="secondary">   // 次要按钮（浅色背景）
<Button variant="destructive"> // 危险按钮（红色）
<Button variant="outline">     // 轮廓按钮（边框）
<Button variant="ghost">       // 幽灵按钮（无边框）
<Button variant="link">        // 链接样式
```

### 尺寸 (Size)

```tsx
<Button size="sm">     // 小 (h-9)
<Button size="default"> // 默认 (h-10)
<Button size="lg">     // 大 (h-11)
<Button size="icon">   // 图标按钮 (h-10 w-10)
```

### 完整示例

```tsx
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

// 带图标的按钮
<Button>
  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
  Loading
</Button>

// 禁用状态
<Button disabled>Disabled</Button>

// 作为子组件
<Button asChild>
  <Link href="/dashboard">Go to Dashboard</Link>
</Button>
```

---

## Card 组件

### 子组件结构

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>卡片标题</CardTitle>
    <CardDescription>卡片描述</CardDescription>
  </CardHeader>
  <CardContent>
    <p>卡片内容</p>
  </CardContent>
  <CardFooter>
    <Button>操作按钮</Button>
  </CardFooter>
</Card>
```

### 样式规范

| 组件 | ClassName |
|------|-----------|
| Card | `rounded-lg border bg-card text-card-foreground shadow-sm` |
| CardHeader | `flex flex-col space-y-1.5 p-6` |
| CardTitle | `text-2xl font-semibold leading-none tracking-tight` |
| CardDescription | `text-sm text-muted-foreground` |
| CardContent | `p-6 pt-0` |
| CardFooter | `flex items-center p-6 pt-0` |

---

## Input 组件

```tsx
import { Input } from "@/components/ui/input"

// 基本用法
<Input type="email" placeholder="Enter email" />

// 带 Label
<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" />
</div>

// 禁用状态
<Input disabled />

// 文件上传
<Input type="file" />
```

---

## Sidebar 组件

### 完整结构

```tsx
"use client"

import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"

export default function Layout() {
  return (
    <SidebarProvider>
      <Sidebar className="border-r border-slate-700 bg-slate-900">
        <SidebarHeader>
          {/* Logo 和品牌 */}
        </SidebarHeader>
        
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>菜单组</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/dashboard">
                      <HomeIcon className="mr-2 h-4 w-4" />
                      仪表盘
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        
        <SidebarFooter>
          {/* Footer 内容 */}
        </SidebarFooter>
      </Sidebar>
      
      <main>
        <SidebarTrigger />
        {/* 页面内容 */}
      </main>
    </SidebarProvider>
  )
}
```

### 关键特性

- ✅ 可折叠（Ctrl+B 快捷键）
- ✅ 移动端响应式（自动使用 Sheet）
- ✅ Cookie 持久化状态
- ✅ 多种变体和尺寸

---

## Sheet 组件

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

## Tooltip 组件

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

## Separator 组件

```tsx
import { Separator } from "@/components/ui/separator"

<div>
  <p>内容 1</p>
  <Separator />
  <p>内容 2</p>
</div>
```

---

## Skeleton 组件

```tsx
import { Skeleton } from "@/components/ui/skeleton"

<Skeleton className="h-4 w-[250px]" />
```

---

## 添加新组件

```bash
# 安装 shadcn/ui 组件
yes | npx shadcn@latest add component-name

# 常用组件
yes | npx shadcn@latest add dialog        # 对话框
yes | npx shadcn@latest add dropdown-menu # 下拉菜单
yes | npx shadcn@latest add table         # 表格
yes | npx shadcn@latest add tabs          # 标签页
yes | npx shadcn@latest add toast         # 通知
yes | npx shadcn@latest add avatar        # 头像
yes | npx shadcn@latest add badge         # 徽章
yes | npx shadcn@latest add checkbox      # 复选框
yes | npx shadcn@latest add switch        # 开关
yes | npx shadcn@latest add select        # 选择器
```
