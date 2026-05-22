# 设计系统代码示例

## 暗色主题页面模板

```tsx
export default function MyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">标题</CardTitle>
          <CardDescription className="text-slate-400">
            描述文字
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-slate-400">内容区域</p>
        </CardContent>
      </Card>
    </div>
  )
}
```

---

## 统计卡片网格

```tsx
<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
  <Card className="bg-slate-800 border-slate-700">
    <CardHeader className="pb-2">
      <CardDescription className="text-slate-400">总用户数</CardDescription>
      <CardTitle className="text-3xl text-white">1,234</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-xs text-green-400">+12% 较上月</p>
    </CardContent>
  </Card>
  
  <Card className="bg-slate-800 border-slate-700">
    <CardHeader className="pb-2">
      <CardDescription className="text-slate-400">活跃会话</CardDescription>
      <CardTitle className="text-3xl text-white">567</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-xs text-green-400">+8% 较昨日</p>
    </CardContent>
  </Card>
  
  <Card className="bg-slate-800 border-slate-700">
    <CardHeader className="pb-2">
      <CardDescription className="text-slate-400">文档数量</CardDescription>
      <CardTitle className="text-3xl text-white">892</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-xs text-blue-400">+23 本周新增</p>
    </CardContent>
  </Card>
  
  <Card className="bg-slate-800 border-slate-700">
    <CardHeader className="pb-2">
      <CardDescription className="text-slate-400">系统状态</CardDescription>
      <CardTitle className="text-3xl text-white">正常</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-xs text-green-400">运行时间 99.9%</p>
    </CardContent>
  </Card>
</div>
```

---

## 表单布局

```tsx
<form className="space-y-4">
  <div className="space-y-2">
    <Label htmlFor="email" className="text-white">邮箱</Label>
    <Input 
      id="email" 
      type="email" 
      placeholder="name@example.com"
      className="bg-slate-900 border-slate-700 text-white"
    />
  </div>
  
  <div className="space-y-2">
    <Label htmlFor="password" className="text-white">密码</Label>
    <Input 
      id="password" 
      type="password"
      className="bg-slate-900 border-slate-700 text-white"
    />
  </div>
  
  <Button className="w-full" type="submit">提交</Button>
</form>
```

---

## 活动列表

```tsx
<div className="space-y-4">
  {[
    { action: "新用户注册", user: "张三", time: "2分钟前", type: "success" },
    { action: "文档更新", user: "李四", time: "15分钟前", type: "info" },
    { action: "权限修改", user: "王五", time: "1小时前", type: "warning" },
    { action: "系统备份完成", user: "系统", time: "2小时前", type: "success" },
  ].map((activity, index) => (
    <div key={index} className="flex items-center justify-between border-b border-slate-700 pb-3 last:border-0">
      <div className="flex items-center gap-3">
        <div className={`h-2 w-2 rounded-full ${
          activity.type === 'success' ? 'bg-green-500' :
          activity.type === 'warning' ? 'bg-yellow-500' :
          'bg-blue-500'
        }`} />
        <div>
          <p className="text-sm font-medium text-white">{activity.action}</p>
          <p className="text-xs text-slate-400">由 {activity.user} 执行</p>
        </div>
      </div>
      <span className="text-xs text-slate-500">{activity.time}</span>
    </div>
  ))}
</div>
```

---

## Sidebar 完整布局

```tsx
"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Home, Settings, Users, FileText, LogOut } from "lucide-react"

const menuItems = [
  { title: "概览", url: "/dashboard", icon: Home },
  { title: "用户管理", url: "/dashboard/users", icon: Users },
  { title: "文档", url: "/dashboard/documents", icon: FileText },
]

export default function DashboardLayout() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar className="border-r border-slate-700 bg-slate-900">
          <SidebarHeader className="border-b border-slate-700 p-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                <span className="text-lg font-bold text-white">D</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">DataSec</p>
                <p className="text-xs text-slate-400">管理后台</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-slate-400">主要功能</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <Link href={item.url} className="flex items-center gap-3">
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-slate-700 p-4">
            <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
              <LogOut className="mr-2 h-4 w-4" />
              退出登录
            </Button>
          </SidebarFooter>
        </Sidebar>

        <div className="flex flex-1 flex-col">
          <header className="flex h-16 items-center justify-between border-b border-slate-700 bg-slate-900 px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="text-slate-400 hover:text-white" />
              <h1 className="text-xl font-semibold text-white">仪表盘</h1>
            </div>
          </header>

          <main className="flex-1 overflow-auto p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* 页面内容 */}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
```

---

## 快速操作卡片

```tsx
<Card className="bg-slate-800 border-slate-700">
  <CardHeader>
    <CardTitle className="text-white">快速操作</CardTitle>
    <CardDescription className="text-slate-400">
      常用功能快捷入口
    </CardDescription>
  </CardHeader>
  <CardContent className="space-y-2">
    <Button className="w-full justify-start" variant="outline">
      <Users className="mr-2 h-4 w-4" />
      添加新用户
    </Button>
    <Button className="w-full justify-start" variant="outline">
      <FileText className="mr-2 h-4 w-4" />
      创建文档
    </Button>
    <Button className="w-full justify-start" variant="outline">
      <BarChart3 className="mr-2 h-4 w-4" />
      查看报表
    </Button>
  </CardContent>
</Card>
```

---

## 系统信息卡片

```tsx
<Card className="bg-slate-800 border-slate-700">
  <CardHeader>
    <CardTitle className="text-white">系统信息</CardTitle>
    <CardDescription className="text-slate-400">
      当前系统状态和版本信息
    </CardDescription>
  </CardHeader>
  <CardContent className="space-y-2 text-sm">
    <div className="flex justify-between">
      <span className="text-slate-400">版本</span>
      <span className="text-white">v1.0.0</span>
    </div>
    <div className="flex justify-between">
      <span className="text-slate-400">最后更新</span>
      <span className="text-white">2026-05-21</span>
    </div>
    <div className="flex justify-between">
      <span className="text-slate-400">数据库</span>
      <span className="text-green-400">已连接</span>
    </div>
    <div className="flex justify-between">
      <span className="text-slate-400">缓存状态</span>
      <span className="text-green-400">正常</span>
    </div>
  </CardContent>
</Card>
```
