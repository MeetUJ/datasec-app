"use client"

import * as React from "react"
import Link from "next/link"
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
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, Settings, Users, FileText, BarChart3, HelpCircle, LogOut, Bell, Search } from "lucide-react"

// 菜单数据
const menuItems = [
  {
    title: "概览",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "用户管理",
    url: "/dashboard/users",
    icon: Users,
  },
  {
    title: "文档",
    url: "/dashboard/documents",
    icon: FileText,
  },
  {
    title: "数据分析",
    url: "/dashboard/analytics",
    icon: BarChart3,
  },
]

const secondaryItems = [
  {
    title: "设置",
    url: "/dashboard/settings",
    icon: Settings,
  },
  {
    title: "帮助",
    url: "/dashboard/help",
    icon: HelpCircle,
  },
]

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        {/* 侧边栏 */}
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
            {/* 主菜单 */}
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

            {/* 次要菜单 */}
            <SidebarGroup>
              <SidebarGroupLabel className="text-slate-400">其他</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {secondaryItems.map((item) => (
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

        {/* 主内容区 */}
        <div className="flex flex-1 flex-col">
          {/* 顶部导航栏 */}
          <header className="flex h-16 items-center justify-between border-b border-slate-700 bg-slate-900 px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="text-slate-400 hover:text-white" />
              <h1 className="text-xl font-semibold text-white">仪表盘</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                <Bell className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
                  <span className="text-sm font-medium text-white">管</span>
                </div>
                <span className="text-sm text-white">管理员</span>
              </div>
            </div>
          </header>

          {/* 页面内容 */}
          <main className="flex-1 overflow-auto p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* 统计卡片 */}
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

            {/* 最近活动 */}
            <Card className="mt-6 bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">最近活动</CardTitle>
                <CardDescription className="text-slate-400">
                  查看系统的最新活动和更新
                </CardDescription>
              </CardHeader>
              <CardContent>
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
              </CardContent>
            </Card>

            {/* 快速操作 */}
            <div className="mt-6 grid gap-6 md:grid-cols-2">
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
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
