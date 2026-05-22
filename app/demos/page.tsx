import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function DemosPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-12">
          <Link href="/">
            <Button variant="ghost" className="text-white hover:bg-slate-700 mb-4">
              ← 返回首页
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">
            📚 Demo 集合
          </h1>
          <p className="text-xl text-slate-400">
            DataSec App 功能演示和测试页面
          </p>
        </div>

        {/* Demo 卡片网格 */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Demo 1: 组件展示 */}
          <Card className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-colors">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <span className="text-2xl">🎨</span>
                Demo 1: 组件展示
              </CardTitle>
              <CardDescription className="text-slate-400">
                Tailwind CSS 和 shadcn/ui 组件效果验证
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="text-slate-300 space-y-2 text-sm">
                <li>✅ Tailwind CSS 原生组件</li>
                <li>✅ shadcn/ui 预构建组件</li>
                <li>✅ 按钮、表单、卡片等样式对比</li>
                <li>✅ 响应式布局示例</li>
              </ul>
              <Link href="/demo1">
                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  查看 Demo 1 →
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Demo 2: 数据库集成 */}
          <Card className="bg-slate-800 border-slate-700 hover:border-green-500 transition-colors">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <span className="text-2xl">🗄️</span>
                Demo 2: 数据库集成
              </CardTitle>
              <CardDescription className="text-slate-400">
                Neon PostgreSQL + Drizzle ORM 完整示例
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="text-slate-300 space-y-2 text-sm">
                <li>✅ 数据库连接测试</li>
                <li>✅ 原生 SQL 查询</li>
                <li>✅ Drizzle ORM 操作</li>
                <li>✅ CRUD 完整示例</li>
              </ul>
              <Link href="/demo2">
                <Button className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700">
                  查看 Demo 2 →
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Dashboard: Sidebar 示例 */}
          <Card className="bg-slate-800 border-slate-700 hover:border-orange-500 transition-colors">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <span className="text-2xl">📊</span>
                Dashboard: Sidebar 示例
              </CardTitle>
              <CardDescription className="text-slate-400">
                shadcn/ui Sidebar 组件演示
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="text-slate-300 space-y-2 text-sm">
                <li>✅ 侧边栏导航</li>
                <li>✅ 折叠/展开功能</li>
                <li>✅ 响应式设计</li>
                <li>✅ 多级菜单支持</li>
              </ul>
              <Link href="/dashboard">
                <Button className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
                  查看 Dashboard →
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* API Routes 文档 */}
          <Card className="bg-slate-800 border-slate-700 hover:border-pink-500 transition-colors">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <span className="text-2xl">🔌</span>
                API Routes 列表
              </CardTitle>
              <CardDescription className="text-slate-400">
                所有可用的 API 端点文档
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="text-slate-300 space-y-2 text-sm">
                <li>✅ 认证相关 API</li>
                <li>✅ 资产管理 API</li>
                <li>✅ 访问日志 API</li>
                <li>✅ 安全事件 API</li>
              </ul>
              <Link href="/docs/api-index">
                <Button className="w-full bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700">
                  查看 API 文档 →
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* 快速测试区域 */}
        <Card className="mt-8 bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">⚡ 快速测试</CardTitle>
            <CardDescription className="text-slate-400">
              直接测试 API 端点（需要登录）
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <a 
                href="/api/auth/me" 
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-900 rounded-lg border border-slate-700 hover:border-blue-500 transition-colors block"
              >
                <p className="text-white font-semibold mb-1">GET /api/auth/me</p>
                <p className="text-slate-400 text-xs">获取当前用户信息</p>
              </a>
              
              <a 
                href="/api/demo/db-test" 
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-900 rounded-lg border border-slate-700 hover:border-green-500 transition-colors block"
              >
                <p className="text-white font-semibold mb-1">GET /api/demo/db-test</p>
                <p className="text-slate-400 text-xs">测试数据库连接</p>
              </a>
              
              <a 
                href="/api/dashboard" 
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-900 rounded-lg border border-slate-700 hover:border-purple-500 transition-colors block"
              >
                <p className="text-white font-semibold mb-1">GET /api/dashboard</p>
                <p className="text-slate-400 text-xs">获取态势看板数据</p>
              </a>
            </div>
          </CardContent>
        </Card>

        {/* 说明 */}
        <div className="mt-8 text-center">
          <p className="text-slate-400 text-sm">
            💡 提示：部分功能需要先登录才能使用
          </p>
        </div>
      </div>
    </main>
  )
}
