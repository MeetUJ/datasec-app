'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

// 类型定义
interface DbInfo {
  db_version: string
  database_name: string
  current_user: string
  current_time: string
}

interface User {
  id: number
  name: string
  email: string
  role: string
  active: boolean
  created_at: string
  updated_at: string
}

export default function Demo2Page() {
  // ==================== 数据库连接测试状态 ====================
  const [dbInfo, setDbInfo] = useState<DbInfo | null>(null)
  const [dbLoading, setDbLoading] = useState(false)
  const [dbError, setDbError] = useState<string | null>(null)

  // ==================== SQL 查询状态 ====================
  const [users, setUsers] = useState<User[]>([])
  const [usersLoading, setUsersLoading] = useState(false)
  const [usersError, setUsersError] = useState<string | null>(null)

  // ==================== ORM 查询状态 ====================
  const [ormUsers, setOrmUsers] = useState<User[]>([])
  const [ormLoading, setOrmLoading] = useState(false)
  const [ormError, setOrmError] = useState<string | null>(null)

  // ==================== 创建用户表单状态 ====================
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'user',
  })
  const [createResult, setCreateResult] = useState<any>(null)
  const [createLoading, setCreateLoading] = useState(false)

  // ==================== API 调用函数 ====================

  /**
   * 测试数据库连接
   */
  const testDatabaseConnection = async () => {
    setDbLoading(true)
    setDbError(null)
    setDbInfo(null)

    try {
      const response = await fetch('/api/demo/db-test')
      const data = await response.json()

      if (data.success) {
        setDbInfo(data.data)
      } else {
        setDbError(data.error || 'Connection failed')
      }
    } catch (error) {
      setDbError('Network request failed')
      console.error('Test connection error:', error)
    } finally {
      setDbLoading(false)
    }
  }

  /**
   * 使用原生 SQL 获取用户列表
   */
  const fetchUsers = async () => {
    setUsersLoading(true)
    setUsersError(null)

    try {
      const response = await fetch('/api/demo/users')
      const data = await response.json()

      if (data.success) {
        setUsers(data.data)
      } else {
        setUsersError(data.error || 'Failed to fetch users')
      }
    } catch (error) {
      setUsersError('Network request failed')
      console.error('Fetch users error:', error)
    } finally {
      setUsersLoading(false)
    }
  }

  /**
   * 使用 Drizzle ORM 获取用户列表
   */
  const fetchOrmUsers = async () => {
    setOrmLoading(true)
    setOrmError(null)

    try {
      const response = await fetch('/api/demo/users-orm')
      const data = await response.json()

      if (data.success) {
        setOrmUsers(data.data)
      } else {
        setOrmError(data.error || 'Failed to fetch users')
      }
    } catch (error) {
      setOrmError('Network request failed')
      console.error('Fetch ORM users error:', error)
    } finally {
      setOrmLoading(false)
    }
  }

  /**
   * 使用 Drizzle ORM 创建用户
   */
  const createUser = async (e: React.FormEvent) => {
    e.preventDefault()
    setCreateLoading(true)
    setCreateResult(null)

    try {
      const response = await fetch('/api/demo/users-orm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()
      setCreateResult(data)

      // 如果成功，清空表单并刷新用户列表
      if (data.success) {
        setFormData({ name: '', email: '', role: 'user' })
        fetchOrmUsers()
      }
    } catch (error) {
      setCreateResult({ success: false, error: 'Network request failed' })
      console.error('Create user error:', error)
    } finally {
      setCreateLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        {/* 页面标题 */}
        <Navbar 
          title="Demo 2: 数据库集成" 
          backText="← 返回首页"
        />
        <p className="text-slate-400 mb-8">
          Neon PostgreSQL + Drizzle ORM 完整示例（连接测试、SQL 查询、ORM 操作）
        </p>

        <div className="grid gap-8">
          {/* ==================== 数据库连接测试 ==================== */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">🔌 数据库连接测试</CardTitle>
              <CardDescription className="text-slate-400">
                测试与 Neon PostgreSQL 数据库的连接状态
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={testDatabaseConnection} 
                disabled={dbLoading}
                className="mb-4"
              >
                {dbLoading ? '连接中...' : '测试连接'}
              </Button>

              {/* 错误提示 */}
              {dbError && (
                <div className="p-4 bg-red-900/50 border border-red-700 rounded-md text-red-200">
                  ❌ {dbError}
                </div>
              )}

              {/* 数据库信息展示 */}
              {dbInfo && (
                <div className="p-4 bg-green-900/50 border border-green-700 rounded-md space-y-2">
                  <p className="text-green-200 font-semibold">✅ 连接成功！</p>
                  <div className="text-slate-300 text-sm space-y-1">
                    <p><strong>数据库名称:</strong> {dbInfo.database_name}</p>
                    <p><strong>当前用户:</strong> {dbInfo.current_user}</p>
                    <p><strong>数据库版本:</strong> {dbInfo.db_version}</p>
                    <p><strong>当前时间:</strong> {new Date(dbInfo.current_time).toLocaleString('zh-CN')}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* ==================== 原生 SQL 查询 ==================== */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">📊 原生 SQL 查询</CardTitle>
              <CardDescription className="text-slate-400">
                使用 Neon 原生 SQL 客户端查询用户数据
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={fetchUsers} 
                disabled={usersLoading}
                className="mb-4"
              >
                {usersLoading ? '查询中...' : '获取用户列表'}
              </Button>

              {usersError && (
                <div className="p-4 bg-red-900/50 border border-red-700 rounded-md text-red-200">
                  ❌ {usersError}
                </div>
              )}

              {users.length > 0 && (
                <div className="space-y-2">
                  <p className="text-slate-400 text-sm">共 {users.length} 个用户</p>
                  <div className="grid gap-2">
                    {users.map((user) => (
                      <div 
                        key={user.id}
                        className="p-3 bg-slate-900 rounded-lg border border-slate-700 flex justify-between items-center"
                      >
                        <div>
                          <p className="text-white font-medium">{user.name}</p>
                          <p className="text-slate-400 text-sm">{user.email}</p>
                        </div>
                        <span className="px-3 py-1 bg-blue-900/50 text-blue-200 rounded-full text-xs">
                          {user.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* ==================== Drizzle ORM 操作 ==================== */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">⚡ Drizzle ORM 操作</CardTitle>
              <CardDescription className="text-slate-400">
                使用 Drizzle ORM 进行类型安全的数据库操作
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 查询用户 */}
              <div>
                <Button 
                  onClick={fetchOrmUsers} 
                  disabled={ormLoading}
                  className="mb-4"
                >
                  {ormLoading ? '查询中...' : '获取用户 (ORM)'}
                </Button>

                {ormError && (
                  <div className="p-4 bg-red-900/50 border border-red-700 rounded-md text-red-200 mb-4">
                    ❌ {ormError}
                  </div>
                )}

                {ormUsers.length > 0 && (
                  <div className="space-y-2 mb-6">
                    <p className="text-slate-400 text-sm">共 {ormUsers.length} 个用户</p>
                    <div className="grid gap-2">
                      {ormUsers.map((user) => (
                        <div 
                          key={user.id}
                          className="p-3 bg-slate-900 rounded-lg border border-slate-700 flex justify-between items-center"
                        >
                          <div>
                            <p className="text-white font-medium">{user.name}</p>
                            <p className="text-slate-400 text-sm">{user.email}</p>
                          </div>
                          <div className="text-right">
                            <span className="px-3 py-1 bg-purple-900/50 text-purple-200 rounded-full text-xs">
                              {user.role}
                            </span>
                            <p className="text-slate-500 text-xs mt-1">
                              ID: {user.id}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 创建用户表单 */}
              <div className="border-t border-slate-700 pt-6">
                <h4 className="text-white font-semibold mb-4">创建新用户</h4>
                <form onSubmit={createUser} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white">姓名 *</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="请输入姓名"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="bg-slate-900 border-slate-700 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">邮箱 *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="请输入邮箱"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="bg-slate-900 border-slate-700 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role" className="text-white">角色</Label>
                    <select
                      id="role"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="user">User</option>
                      <option value="moderator">Moderator</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={createLoading}
                    className="w-full"
                  >
                    {createLoading ? '创建中...' : '创建用户'}
                  </Button>
                </form>

                {/* 创建结果 */}
                {createResult && (
                  <div className={`mt-4 p-4 rounded-md border ${
                    createResult.success 
                      ? 'bg-green-900/50 border-green-700 text-green-200' 
                      : 'bg-red-900/50 border-red-700 text-red-200'
                  }`}>
                    {createResult.success ? (
                      <div>
                        <p className="font-semibold">✅ {createResult.message}</p>
                        {createResult.data && (
                          <div className="mt-2 text-sm">
                            <p>ID: {createResult.data.id}</p>
                            <p>姓名: {createResult.data.name}</p>
                            <p>邮箱: {createResult.data.email}</p>
                            <p>角色: {createResult.data.role}</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p>❌ {createResult.error || createResult.message}</p>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* ==================== 技术说明 ==================== */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">📖 技术说明</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-900 rounded-lg">
                  <h4 className="text-blue-400 font-semibold mb-2">Neon PostgreSQL</h4>
                  <ul className="text-slate-300 text-sm space-y-1">
                    <li>✅ Serverless PostgreSQL</li>
                    <li>✅ 自动扩缩容</li>
                    <li>✅ 分支功能</li>
                    <li>✅ 按使用量付费</li>
                  </ul>
                </div>

                <div className="p-4 bg-slate-900 rounded-lg">
                  <h4 className="text-purple-400 font-semibold mb-2">Drizzle ORM</h4>
                  <ul className="text-slate-300 text-sm space-y-1">
                    <li>✅ TypeScript 优先</li>
                    <li>✅ 类型安全查询</li>
                    <li>✅ 轻量级</li>
                    <li>✅ 支持迁移</li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-700">
                <h4 className="text-white font-semibold mb-2">🔑 关键特性</h4>
                <ul className="text-slate-400 text-sm space-y-1">
                  <li>• 环境变量管理数据库连接</li>
                  <li>• 连接池优化性能</li>
                  <li>• 类型安全的数据库操作</li>
                  <li>• 统一的错误处理</li>
                  <li>• RESTful API 设计</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
