"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { AppShell } from "@/components/admin/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Database, Activity, AlertTriangle } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts"

const chartTooltipStyle = {
  backgroundColor: 'hsl(var(--popover))',
  border: '1px solid hsl(var(--border))',
  borderRadius: '8px',
  color: 'hsl(var(--popover-foreground))',
}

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
  const [unauthorized, setUnauthorized] = useState(false);

  // 获取态势看板数据
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch('/api/dashboard', { credentials: 'include' });
        if (response.status === 401) {
          setUnauthorized(true);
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

  if (unauthorized) {
    return (
      <AppShell title="仪表盘">
        <div className="flex min-h-[400px] items-center justify-center">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>会话已过期</CardTitle>
              <CardDescription>请重新登录后继续访问仪表盘。</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/login?redirect=/dashboard">重新登录</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="仪表盘" loading={loading}>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* 统计卡片 */}
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>资产总数</CardDescription>
                  <CardTitle className="text-3xl">{dashboardData?.metrics.totalAssets || 0}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-blue-400">数据资产总量</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>敏感数据量</CardDescription>
                  <CardTitle className="text-3xl">{dashboardData?.metrics.sensitiveAssets || 0}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-red-400">高敏感资产数量</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>今日访问次数</CardDescription>
                  <CardTitle className="text-3xl">{dashboardData?.metrics.todayAccessCount || 0}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-green-400">今日累计访问</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>待处置事件</CardDescription>
                  <CardTitle className="text-3xl">{dashboardData?.metrics.pendingEvents || 0}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-yellow-400">需要处理的安全事件</p>
                </CardContent>
              </Card>
            </div>

            {/* 图表区域 */}
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {/* 敏感等级分布 */}
              <Card>
                <CardHeader>
                  <CardTitle>敏感等级分布</CardTitle>
                  <CardDescription>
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
                        <Tooltip contentStyle={chartTooltipStyle} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* 部门资产分布 */}
              <Card>
                <CardHeader>
                  <CardTitle>部门资产分布</CardTitle>
                  <CardDescription>
                    各部门数据资产数量统计
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={dashboardData?.charts.departmentDistribution || []}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                        <XAxis dataKey="department" className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                        <YAxis className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                        <Tooltip contentStyle={chartTooltipStyle} />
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
              <Card>
                <CardHeader>
                  <CardTitle>最新访问记录</CardTitle>
                  <CardDescription>
                    最近的数据资产访问活动
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(dashboardData?.recent.accessLogs || []).length === 0 ? (
                      <p className="text-muted-foreground text-center py-4">暂无访问记录</p>
                    ) : (
                      (dashboardData?.recent.accessLogs || []).map((log) => (
                        <div key={log.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                          <div className="flex items-center gap-3">
                            <div className="h-2 w-2 rounded-full bg-primary" />
                            <div>
                              <p className="text-sm font-medium">
                                {getActionLabel(log.actionType)} - {log.asset?.fileName || '未知资产'}
                              </p>
                              <p className="text-xs text-muted-foreground">用户: {log.userId}</p>
                            </div>
                          </div>
                          <span className="text-xs text-muted-foreground">{formatDateTime(log.timestamp)}</span>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* 最新安全事件 */}
              <Card>
                <CardHeader>
                  <CardTitle>最新安全事件</CardTitle>
                  <CardDescription>
                    最近的安全事件和告警
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(dashboardData?.recent.events || []).length === 0 ? (
                      <p className="text-muted-foreground text-center py-4">暂无安全事件</p>
                    ) : (
                      (dashboardData?.recent.events || []).map((event) => (
                        <div key={event.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                          <div className="flex items-center gap-3">
                            <AlertTriangle className="h-4 w-4 text-amber-500" />
                            <div>
                              <p className="text-sm font-medium">{event.title}</p>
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
                          <span className="text-xs text-muted-foreground">{formatDateTime(event.createdAt)}</span>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 快速操作 */}
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>快速操作</CardTitle>
                  <CardDescription>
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

              <Card>
                <CardHeader>
                  <CardTitle>系统信息</CardTitle>
                  <CardDescription>
                    当前系统状态和版本信息
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">版本</span>
                    <span>v1.0.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">最后更新</span>
                    <span>2026-05-21</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">数据库</span>
                    <span className="text-green-600">已连接</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">缓存状态</span>
                    <span className="text-green-600">正常</span>
                  </div>
                </CardContent>
              </Card>
            </div>
    </AppShell>
  )
}
