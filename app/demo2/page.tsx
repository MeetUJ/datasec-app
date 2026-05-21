'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

// 用户数据类型定义
interface User {
  id: number
  name: string
  email: string
  role: string
  createdAt: string
}

// API 响应类型定义
interface ApiResponse {
  success: boolean
  data?: User | User[]
  count?: number
  message?: string
  error?: string
  timestamp?: string
}

export default function Demo2Page() {
  // ==================== 状态管理 ====================
  
  // 用户列表状态
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  // 单个用户查询状态
  const [userId, setUserId] = useState('')
  const [singleUser, setSingleUser] = useState<User | null>(null)
  
  // 创建用户表单状态
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'user',
  })
  const [createResult, setCreateResult] = useState<ApiResponse | null>(null)

  // ==================== API 调用函数 ====================

  /**
   * 获取用户列表
   * 调用 GET /api/demo/users
   */
  const fetchUsers = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch('/api/demo/users')
      const data: ApiResponse = await response.json()
      
      if (data.success && data.data) {
        setUsers(data.data as User[])
      } else {
        setError(data.error || '获取用户列表失败')
      }
    } catch (err) {
      setError('网络请求失败')
      console.error('Fetch users error:', err)
    } finally {
      setLoading(false)
    }
  }

  /**
   * 根据 ID 获取单个用户
   * 调用 GET /api/demo/users/[id]
   */
  const fetchUserById = async () => {
    if (!userId) {
      setError('请输入用户 ID')
      return
    }

    setLoading(true)
    setError(null)
    setSingleUser(null)
    
    try {
      const response = await fetch(`/api/demo/users/${userId}`)
      const data: ApiResponse = await response.json()
      
      if (data.success && data.data) {
        setSingleUser(data.data as User)
      } else {
        setError(data.error || '用户不存在')
      }
    } catch (err) {
      setError('网络请求失败')
      console.error('Fetch user by ID error:', err)
    } finally {
      setLoading(false)
    }
  }

  /**
   * 创建新用户
   * 调用 POST /api/demo/users/create
   */
  const createUser = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setCreateResult(null)
    
    try {
      const response = await fetch('/api/demo/users/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      const data: ApiResponse = await response.json()
      setCreateResult(data)
      
      // 如果创建成功，清空表单
      if (data.success) {
        setFormData({ name: '', email: '', role: 'user' })
      }
    } catch (err) {
      setError('网络请求失败')
      console.error('Create user error:', err)
    } finally {
      setLoading(false)
    }
  }

  // ==================== 渲染辅助函数 ====================

  /**
   * 格式化日期显示
   */
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  /**
   * 根据角色返回不同的徽章颜色
   */
  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800'
      case 'moderator':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        {/* 页面标题 */}
        <Navbar 
          title="Demo 2: Next.js API Routes" 
          backText="← 返回首页"
        />
        <p className="text-slate-400 mb-8">
          展示 Next.js API Routes 的完整使用示例（GET、POST、动态路由）
        </p>

        <div className="grid gap-8">
          {/* ==================== API 1: 获取用户列表 ==================== */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">📋 API 1: 获取用户列表</CardTitle>
              <CardDescription className="text-slate-400">
                GET /api/demo/users - 获取所有用户数据
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={fetchUsers} 
                disabled={loading}
                className="mb-4"
              >
                {loading ? '加载中...' : '获取用户列表'}
              </Button>

              {/* 错误提示 */}
              {error && (
                <div className="mb-4 p-3 bg-red-900/50 border border-red-700 rounded-md text-red-200">
                  ❌ {error}
                </div>
              )}

              {/* 用户列表展示 */}
              {users.length > 0 && (
                <div className="space-y-3">
                  <p className="text-slate-400 text-sm">共 {users.length} 个用户</p>
                  <div className="grid gap-3">
                    {users.map((user) => (
                      <div 
                        key={user.id}
                        className="p-4 bg-slate-900 rounded-lg border border-slate-700"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-white font-semibold">{user.name}</h4>
                            <p className="text-slate-400 text-sm">{user.email}</p>
                          </div>
                          <div className="text-right">
                            <span className={`px-3 py-1 rounded-full text-xs ${getRoleBadgeColor(user.role)}`}>
                              {user.role}
                            </span>
                            <p className="text-slate-500 text-xs mt-1">
                              {formatDate(user.createdAt)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* ==================== API 2: 根据 ID 查询用户 ==================== */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">🔍 API 2: 查询单个用户</CardTitle>
              <CardDescription className="text-slate-400">
                GET /api/demo/users/[id] - 动态路由示例（尝试输入 1、2、3）
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3 mb-4">
                <Input
                  type="number"
                  placeholder="输入用户 ID (1-3)"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="bg-slate-900 border-slate-700 text-white"
                />
                <Button 
                  onClick={fetchUserById} 
                  disabled={loading}
                >
                  {loading ? '查询中...' : '查询'}
                </Button>
              </div>

              {/* 单个用户展示 */}
              {singleUser && (
                <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold">{singleUser.name}</h4>
                      <p className="text-slate-400 text-sm">{singleUser.email}</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs ${getRoleBadgeColor(singleUser.role)}`}>
                        {singleUser.role}
                      </span>
                      <p className="text-slate-500 text-xs mt-1">
                        ID: {singleUser.id}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* ==================== API 3: 创建用户 ==================== */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">➕ API 3: 创建新用户</CardTitle>
              <CardDescription className="text-slate-400">
                POST /api/demo/users/create - POST 请求示例（包含数据验证）
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={createUser} className="space-y-4">
                {/* 姓名输入 */}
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

                {/* 邮箱输入 */}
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

                {/* 角色选择 */}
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

                {/* 提交按钮 */}
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full"
                >
                  {loading ? '创建中...' : '创建用户'}
                </Button>
              </form>

              {/* 创建结果展示 */}
              {createResult && (
                <div className={`mt-4 p-4 rounded-lg border ${
                  createResult.success 
                    ? 'bg-green-900/50 border-green-700 text-green-200' 
                    : 'bg-red-900/50 border-red-700 text-red-200'
                }`}>
                  {createResult.success ? (
                    <div>
                      <p className="font-semibold">✅ {createResult.message}</p>
                      {createResult.data && (
                        <div className="mt-2 text-sm">
                          <p>ID: {(createResult.data as User).id}</p>
                          <p>姓名: {(createResult.data as User).name}</p>
                          <p>邮箱: {(createResult.data as User).email}</p>
                          <p>角色: {(createResult.data as User).role}</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p>❌ {createResult.error}</p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* ==================== API 说明文档 ==================== */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">📖 API 文档说明</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                {/* API 1 说明 */}
                <div className="p-4 bg-slate-900 rounded-lg">
                  <h4 className="text-blue-400 font-semibold mb-2">GET /api/demo/users</h4>
                  <p className="text-slate-400 text-sm mb-2">获取所有用户列表</p>
                  <div className="text-xs text-slate-500">
                    <p><strong>参数:</strong> 无</p>
                    <p><strong>返回:</strong> 用户数组</p>
                  </div>
                </div>

                {/* API 2 说明 */}
                <div className="p-4 bg-slate-900 rounded-lg">
                  <h4 className="text-green-400 font-semibold mb-2">GET /api/demo/users/[id]</h4>
                  <p className="text-slate-400 text-sm mb-2">根据 ID 获取单个用户</p>
                  <div className="text-xs text-slate-500">
                    <p><strong>参数:</strong> id (URL 参数)</p>
                    <p><strong>返回:</strong> 单个用户对象</p>
                  </div>
                </div>

                {/* API 3 说明 */}
                <div className="p-4 bg-slate-900 rounded-lg">
                  <h4 className="text-purple-400 font-semibold mb-2">POST /api/demo/users/create</h4>
                  <p className="text-slate-400 text-sm mb-2">创建新用户</p>
                  <div className="text-xs text-slate-500">
                    <p><strong>参数:</strong> name, email, role</p>
                    <p><strong>返回:</strong> 创建的用户对象</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-700">
                <h4 className="text-white font-semibold mb-2">💡 关键特性</h4>
                <ul className="text-slate-400 text-sm space-y-1">
                  <li>✅ RESTful API 设计</li>
                  <li>✅ TypeScript 类型安全</li>
                  <li>✅ 数据验证和错误处理</li>
                  <li>✅ 动态路由支持</li>
                  <li>✅ HTTP 状态码规范</li>
                  <li>✅ 统一的响应格式</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
