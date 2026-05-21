import { NextResponse } from 'next/server'

/**
 * GET /api/demo/users
 * 获取用户列表 API
 * 
 * 这是一个简单的 API 端点示例，返回模拟的用户数据
 * 在实际项目中，这里可以连接数据库获取真实数据
 */
export async function GET() {
  // 模拟用户数据
  const users = [
    {
      id: 1,
      name: '张三',
      email: 'zhangsan@example.com',
      role: 'admin',
      createdAt: '2024-01-15T08:30:00Z',
    },
    {
      id: 2,
      name: '李四',
      email: 'lisi@example.com',
      role: 'user',
      createdAt: '2024-02-20T10:15:00Z',
    },
    {
      id: 3,
      name: '王五',
      email: 'wangwu@example.com',
      role: 'user',
      createdAt: '2024-03-10T14:45:00Z',
    },
    {
      id: 4,
      name: '赵六',
      email: 'zhaoliu@example.com',
      role: 'moderator',
      createdAt: '2024-04-05T09:20:00Z',
    },
    {
      id: 5,
      name: '孙七',
      email: 'sunqi@example.com',
      role: 'user',
      createdAt: '2024-05-12T16:00:00Z',
    },
  ]

  // 返回 JSON 响应
  return NextResponse.json({
    success: true,
    data: users,
    count: users.length,
    timestamp: new Date().toISOString(),
  })
}
