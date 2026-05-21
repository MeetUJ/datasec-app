import { NextResponse } from 'next/server'

/**
 * GET /api/demo/users/[id]
 * 根据 ID 获取单个用户 API
 * 
 * 这是一个动态路由示例，展示如何处理 URL 参数
 */

// 模拟用户数据库
const usersDB = [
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
]

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const userId = parseInt(id);

  // 验证 ID 是否为有效数字
  if (isNaN(userId)) {
    return NextResponse.json(
      {
        success: false,
        error: '无效的用户 ID',
      },
      { status: 400 }
    )
  }

  // 查找用户
  const user = usersDB.find((u) => u.id === userId)

  // 用户不存在
  if (!user) {
    return NextResponse.json(
      {
        success: false,
        error: '用户不存在',
      },
      { status: 404 }
    )
  }

  // 返回用户数据
  return NextResponse.json({
    success: true,
    data: user,
  })
}
