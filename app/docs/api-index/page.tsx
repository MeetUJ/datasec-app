import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function ApiIndexPage() {
  const apiRoutes = [
    {
      category: '认证相关',
      icon: '🔐',
      routes: [
        { method: 'GET', path: '/api/auth/me', description: '获取当前用户信息' },
        { method: 'POST', path: '/api/auth/register', description: '用户注册' },
        { method: 'POST', path: '/api/auth/sign-in/email', description: '邮箱登录' },
        { method: 'POST', path: '/api/auth/sign-out', description: '登出' },
      ]
    },
    {
      category: '用户管理',
      icon: '👥',
      routes: [
        { method: 'GET', path: '/api/user-profiles', description: '获取用户列表' },
        { method: 'POST', path: '/api/user-profiles', description: '创建/更新用户档案' },
        { method: 'PUT', path: '/api/user-profiles/[userId]', description: '更新用户角色' },
      ]
    },
    {
      category: '数据资产',
      icon: '📦',
      routes: [
        { method: 'GET', path: '/api/assets', description: '获取资产列表（支持筛选、分页）' },
        { method: 'POST', path: '/api/assets', description: '创建新资产' },
        { method: 'GET', path: '/api/assets/[id]', description: '获取单个资产详情' },
        { method: 'PUT', path: '/api/assets/[id]', description: '更新资产信息' },
        { method: 'DELETE', path: '/api/assets/[id]', description: '删除资产' },
        { method: 'PUT', path: '/api/assets/[id]/mark', description: '标记资产敏感等级' },
      ]
    },
    {
      category: '访问日志',
      icon: '📋',
      routes: [
        { method: 'GET', path: '/api/access-logs', description: '获取访问日志（支持筛选、导出）' },
      ]
    },
    {
      category: '安全事件',
      icon: '⚠️',
      routes: [
        { method: 'GET', path: '/api/security-events', description: '获取安全事件列表' },
        { method: 'POST', path: '/api/security-events', description: '创建安全事件' },
        { method: 'GET', path: '/api/security-events/[id]', description: '获取单个事件详情' },
        { method: 'PUT', path: '/api/security-events/[id]', description: '更新事件状态' },
        { method: 'DELETE', path: '/api/security-events/[id]', description: '删除事件' },
      ]
    },
    {
      category: '态势看板',
      icon: '📊',
      routes: [
        { method: 'GET', path: '/api/dashboard', description: '获取态势看板统计数据' },
      ]
    },
    {
      category: 'Demo 测试',
      icon: '🧪',
      routes: [
        { method: 'GET', path: '/api/demo/db-test', description: '测试数据库连接' },
        { method: 'GET', path: '/api/demo/users', description: '获取模拟用户列表' },
        { method: 'GET', path: '/api/demo/users-orm', description: '使用 ORM 获取用户列表' },
        { method: 'POST', path: '/api/demo/users-orm', description: '使用 ORM 创建用户' },
      ]
    },
  ]

  return (
    <main className="min-h-screen bg-muted/30 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <Link href="/demos">
            <Button variant="ghost" className="mb-4">
              ← 返回 Demo 集合
            </Button>
          </Link>
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            🔌 API Routes 文档
          </h1>
          <p className="text-xl text-muted-foreground">
            DataSec App 所有 API 端点完整列表
          </p>
        </div>

        <div className="space-y-6">
          {apiRoutes.map((category, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">{category.icon}</span>
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {category.routes.map((route, routeIndex) => (
                    <div 
                      key={routeIndex}
                      className="p-4 bg-muted/50 rounded-lg border hover:border-primary transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className={`px-2 py-1 rounded text-xs font-mono font-semibold ${
                              route.method === 'GET' ? 'bg-green-100 text-green-800' :
                              route.method === 'POST' ? 'bg-blue-100 text-blue-800' :
                              route.method === 'PUT' ? 'bg-amber-100 text-amber-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {route.method}
                            </span>
                            <code className="text-sm">{route.path}</code>
                          </div>
                          <p className="text-muted-foreground text-sm">{route.description}</p>
                        </div>
                        <a
                          href={route.path.replace(/\[.*?\]/g, '1')}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 border rounded text-xs text-muted-foreground hover:bg-accent transition-colors"
                        >
                          测试 →
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>📖 使用说明</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-muted-foreground space-y-2">
              <p><strong className="text-foreground">认证要求：</strong>大部分 API 需要先登录才能访问，会在请求头或 Cookie 中验证会话。</p>
              <p><strong className="text-foreground">权限控制：</strong>部分 API 需要特定角色（admin、security_admin）才能访问。</p>
              <p><strong className="text-foreground">响应格式：</strong>所有 API 返回 JSON 格式数据，包含 success、data、message 等字段。</p>
              <p><strong className="text-foreground">错误处理：</strong>失败时返回相应的 HTTP 状态码和错误信息。</p>
            </div>
            
            <div className="pt-4 border-t">
              <p className="text-muted-foreground text-sm">
                💡 提示：点击「测试」按钮会在新标签页打开 API，浏览器会自动携带 Cookie 进行认证。
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
