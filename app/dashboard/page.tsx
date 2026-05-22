"use client"

import * as React from "react"
import { useEffect, useState } from "react"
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
import { Badge } from "@/components/ui/badge"
import { Home, Settings, Users, FileText, BarChart3, HelpCircle, LogOut, Bell, Search, Shield, Database, Activity, AlertTriangle } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts"

// 菜单数据
const menuItems = [
  {
    title: "概览",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "数据资产",
    url: "/assets",
    icon: Database,
  },
  {
    title: "访问日志",
    url: "/access-logs",
    icon: Activity,
  },
  {
    title: "安全事件",
    url: "/security-events",
    icon: Shield,
  },
  {
    title: "用户管理",
    url: "/dashboard/users",
    icon: Users,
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

// 定义数据类型（与 /api/dashboard 响应一致）
interface DashboardData {
  metrics: {
    totalAssets: number;
    sensitiveAssets: number;
    todayAccessCount: number;
    pendingEvents: number;
  };
  charts: {
    sensitivityDistribution: Array<{ level: string; count: number }>;
    departmentDistribution: Array<{ department: string | null; count: number }>;
  };
  recent: {
    accessLogs: Array<{
      id: number;
      userId: string;
      assetId: number | null;
      actionType: string;
      timestamp: string;
      asset?: {
        fileName: string;
      };
    }>;
    events: Array<{
      id: number;
      eventType: string;
      severityLevel: string;
      status: string;
      title: string;
      createdAt: string;
    }>;
  };
}

export default function DashboardPage() {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  // 获取态势看板数据
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch('/api/dashboard', { credentials: 'include' });
        if (response.status === 401) {
          window.location.href = '/login?redirect=/dashboard';
          return;
        }
        if (!response.ok) {
          throw new Error('Failed to fetch dashboard data');
        }
        const data = await response.json();
        setDashboardData(data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // 敏感等级分布图表颜色
  const COLORS = ['#ef4444', '#f59e0b', '#10b981'];

  const sensitivityLevelLabels: Record<string, string> = {
    high: '高',
    medium: '中',
    low: '低',
  };

  // 格式化日期时间
  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('zh-CN');
  };

  // 获取操作类型显示文本
  const getActionLabel = (action: string) => {
    const labels: Record<string, string> = {
      view: '查看',
      download: '下载',
      edit: '编辑',
      delete: '删除',
      upload: '上传',
      mark: '标记',
    };
    return labels[action] || action;
  };

  // 获取严重等级标签颜色
  const getSeverityBadgeColor = (level: string) => {
    switch (level) {
      case 'critical':
        return 'destructive';
      case 'high':
        return 'default';
      case 'medium':
        return 'secondary';
      case 'low':
        return 'outline';
      default:
        return 'outline';
    }
  };

  // 获取严重等级显示文本
  const getSeverityLabel = (level: string) => {
    const labels: Record<string, string> = {
      critical: '严重',
      high: '高',
      medium: '中',
      low: '低',
    };
    return labels[level] || level;
  };

  // 获取状态标签颜色
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'destructive';
      case 'processing':
        return 'default';
      case 'resolved':
        return 'secondary';
      case 'closed':
        return 'outline';
      default:
        return 'outline';
    }
  };

  // 获取状态显示文本
  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: '待处置',
      processing: '处置中',
      resolved: '已处置',
      closed: '已关闭',
    };
    return labels[status] || status;
  };

  if (loading) {
    return (
      <SidebarProvider>
        <div className="flex min-h-screen w-full items-center justify-center bg-slate-900">
          <p className="text-white">加载中...</p>
        </div>
      </SidebarProvider>
    );
  }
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
                  <CardDescription className="text-slate-400">资产总数</CardDescription>
                  <CardTitle className="text-3xl text-white">{dashboardData?.metrics.totalAssets || 0}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-blue-400">数据资产总量</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader className="pb-2">
                  <CardDescription className="text-slate-400">敏感数据量</CardDescription>
                  <CardTitle className="text-3xl text-white">{dashboardData?.metrics.sensitiveAssets || 0}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-red-400">高敏感资产数量</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader className="pb-2">
                  <CardDescription className="text-slate-400">今日访问次数</CardDescription>
                  <CardTitle className="text-3xl text-white">{dashboardData?.metrics.todayAccessCount || 0}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-green-400">今日累计访问</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader className="pb-2">
                  <CardDescription className="text-slate-400">待处置事件</CardDescription>
                  <CardTitle className="text-3xl text-white">{dashboardData?.metrics.pendingEvents || 0}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-yellow-400">需要处理的安全事件</p>
                </CardContent>
              </Card>
            </div>

            {/* 图表区域 */}
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {/* 敏感等级分布 */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">敏感等级分布</CardTitle>
                  <CardDescription className="text-slate-400">
                    数据资产按敏感等级分类
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={dashboardData?.charts.sensitivityDistribution || []}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) =>
                            `${sensitivityLevelLabels[name as string] || name} ${((percent ?? 0) * 100).toFixed(0)}%`
                          }
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="count"
                          nameKey="level"
                        >
                          {(dashboardData?.charts.sensitivityDistribution || []).map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                          itemStyle={{ color: '#fff' }}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* 部门资产分布 */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">部门资产分布</CardTitle>
                  <CardDescription className="text-slate-400">
                    各部门数据资产数量统计
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={dashboardData?.charts.departmentDistribution || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis 
                          dataKey="department" 
                          stroke="#94a3b8"
                          tick={{ fill: '#94a3b8' }}
                        />
                        <YAxis 
                          stroke="#94a3b8"
                          tick={{ fill: '#94a3b8' }}
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                          itemStyle={{ color: '#fff' }}
                        />
                        <Bar dataKey="count" fill="#3b82f6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 最近活动 */}
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {/* 最新访问记录 */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">最新访问记录</CardTitle>
                  <CardDescription className="text-slate-400">
                    最近的数据资产访问活动
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(dashboardData?.recent.accessLogs || []).length === 0 ? (
                      <p className="text-slate-400 text-center py-4">暂无访问记录</p>
                    ) : (
                      (dashboardData?.recent.accessLogs || []).map((log) => (
                        <div key={log.id} className="flex items-center justify-between border-b border-slate-700 pb-3 last:border-0">
                          <div className="flex items-center gap-3">
                            <div className="h-2 w-2 rounded-full bg-blue-500" />
                            <div>
                              <p className="text-sm font-medium text-white">
                                {getActionLabel(log.actionType)} - {log.asset?.fileName || '未知资产'}
                              </p>
                              <p className="text-xs text-slate-400">用户: {log.userId}</p>
                            </div>
                          </div>
                          <span className="text-xs text-slate-500">{formatDateTime(log.timestamp)}</span>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* 最新安全事件 */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">最新安全事件</CardTitle>
                  <CardDescription className="text-slate-400">
                    最近的安全事件和告警
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(dashboardData?.recent.events || []).length === 0 ? (
                      <p className="text-slate-400 text-center py-4">暂无安全事件</p>
                    ) : (
                      (dashboardData?.recent.events || []).map((event) => (
                        <div key={event.id} className="flex items-center justify-between border-b border-slate-700 pb-3 last:border-0">
                          <div className="flex items-center gap-3">
                            <AlertTriangle className="h-4 w-4 text-yellow-500" />
                            <div>
                              <p className="text-sm font-medium text-white">{event.title}</p>
                              <div className="flex gap-2 mt-1">
                                <Badge variant={getSeverityBadgeColor(event.severityLevel)} className="text-xs">
                                  {getSeverityLabel(event.severityLevel)}
                                </Badge>
                                <Badge variant={getStatusBadgeColor(event.status)} className="text-xs">
                                  {getStatusLabel(event.status)}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <span className="text-xs text-slate-500">{formatDateTime(event.createdAt)}</span>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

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
                  <Link href="/assets">
                    <Button className="w-full justify-start" variant="outline">
                      <Database className="mr-2 h-4 w-4" />
                      管理数据资产
                    </Button>
                  </Link>
                  <Link href="/security-events">
                    <Button className="w-full justify-start" variant="outline">
                      <Shield className="mr-2 h-4 w-4" />
                      查看安全事件
                    </Button>
                  </Link>
                  <Link href="/access-logs">
                    <Button className="w-full justify-start" variant="outline">
                      <Activity className="mr-2 h-4 w-4" />
                      访问日志查询
                    </Button>
                  </Link>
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
